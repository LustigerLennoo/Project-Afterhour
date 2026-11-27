import * as THREE from 'three';
import { clamp, rand, chance } from '../core/util.js';

export const WEAPONS = {
  fists: {
    id: 'fists', name: 'Unarmed', type: 'Melee', damage: 18, rate: 0.42, range: 2.4,
    spread: 0, mag: 0, auto: false, sound: 'melee', icon: '✊', short: 'FISTS'
  },
  pistol: {
    id: 'pistol', name: '9mm Sidearm', type: 'Pistol', damage: 26, rate: 0.26, range: 70,
    spread: 0.012, mag: 12, auto: false, sound: 'pistol', icon: '⌐', short: 'PISTOL', reloadTime: 1.1
  },
  smg: {
    id: 'smg', name: 'VX-9 SMG', type: 'Submachine Gun', damage: 15, rate: 0.075, range: 60,
    spread: 0.035, mag: 30, auto: true, sound: 'smg', icon: '⌐', short: 'SMG', reloadTime: 1.35
  },
  shotgun: {
    id: 'shotgun', name: 'Marlin 12', type: 'Shotgun', damage: 13, pellets: 8, rate: 0.85, range: 32,
    spread: 0.09, mag: 8, auto: false, sound: 'shotgun', icon: '⌐', short: 'SHOTGUN', reloadTime: 1.9
  },
  rifle: {
    id: 'rifle', name: 'AR-7 Carbine', type: 'Rifle', damage: 33, rate: 0.15, range: 150,
    spread: 0.008, mag: 25, auto: true, sound: 'rifle', icon: '⌐', short: 'RIFLE', reloadTime: 1.7
  }
};

const WEAPON_ORDER = ['fists', 'pistol', 'smg', 'shotgun', 'rifle'];

function raySphere(origin, dir, center, radius) {
  const ox = origin.x - center.x;
  const oy = origin.y - center.y;
  const oz = origin.z - center.z;
  const b = ox * dir.x + oy * dir.y + oz * dir.z;
  const c = ox * ox + oy * oy + oz * oz - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const t = -b - Math.sqrt(disc);
  return t > 0 ? t : null;
}

export class CombatSystem {
  constructor(game) {
    this.game = game;
    this.current = 'pistol';
    this.cooldown = 0;
    this.reloadTimer = 0;
    this.reloadTotal = 0;
    this.meleeAnim = 0;
    this.shotsFired = 0;
    this.inventory = {
      fists: { owned: true, ammo: 0, reserve: 0 },
      pistol: { owned: true, ammo: 12, reserve: 48 },
      smg: { owned: false, ammo: 0, reserve: 0 },
      shotgun: { owned: false, ammo: 0, reserve: 0 },
      rifle: { owned: false, ammo: 0, reserve: 0 }
    };
    this.lastShotAt = 0;
    this.hitFlash = 0;
  }

  get weapon() {
    return WEAPONS[this.current];
  }

  get state() {
    return this.inventory[this.current];
  }

  get ammoText() {
    const w = this.weapon;
    if (w.id === 'fists') return { ammo: '—', reserve: '', reloading: false };
    const s = this.state;
    if (this.reloadTimer > 0) return { ammo: '···', reserve: s.reserve, reloading: true };
    return { ammo: s.ammo, reserve: s.reserve, reloading: false };
  }

  hasWeapon(id) {
    return this.inventory[id]?.owned;
  }

  giveWeapon(id, ammo = 0, reserve = 0) {
    const s = this.inventory[id];
    if (!s) return;
    s.owned = true;
    if (ammo) s.ammo = Math.min(WEAPONS[id].mag * 3, s.ammo + ammo);
    if (reserve) s.reserve += reserve;
    this.equip(id);
  }

  equip(id) {
    if (!this.inventory[id]?.owned) return false;
    this.current = id;
    this.reloadTimer = 0;
    this.cooldown = 0.15;
    this.game.hud?.setWeapon();
    this.game.audio.ui('click');
    return true;
  }

  cycle(dir = 1) {
    const owned = WEAPON_ORDER.filter((id) => this.inventory[id].owned);
    if (owned.length <= 1) return;
    let idx = owned.indexOf(this.current);
    idx = (idx + dir + owned.length) % owned.length;
    this.equip(owned[idx]);
  }

  startReload() {
    const w = this.weapon;
    if (w.id === 'fists' || this.reloadTimer > 0) return;
    const s = this.state;
    if (s.ammo >= w.mag || s.reserve <= 0) return;
    this.reloadTimer = w.reloadTime;
    this.reloadTotal = w.reloadTime;
    this.game.audio.reload();
  }

  update(dt, input) {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt * 4);
    if (this.reloadTimer > 0) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        const w = this.weapon;
        const s = this.state;
        const need = w.mag - s.ammo;
        const take = Math.min(need, s.reserve);
        s.ammo += take;
        s.reserve -= take;
        this.game.hud?.setWeapon();
      }
    }

    if (this.game.cutscene || this.game.uiBlocking || this.game.player.dead) return;

    // quick select
    const keys = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'];
    for (let i = 0; i < keys.length; i++) {
      if (input.wasPressed(keys[i])) this.equip(WEAPON_ORDER[i]);
    }
    if (input.wasPressed('KeyQ')) this.cycle(1);
    if (input.wasPressed('KeyR')) this.startReload();
    if (input.mouse.wheel && !this.game.wheelOpen) {
      this.cycle(input.mouse.wheel > 0 ? 1 : -1);
    }

    if (this.game.player.inVehicle) return;

    if (this.cooldown <= 0 && input.fireHeld) {
      if (this.weapon.auto) this.fire();
      else if (input.mouse.leftPressed) this.fire();
    }
  }

  fire() {
    const w = this.weapon;
    const player = this.game.player;
    const s = this.state;
    if (w.id === 'fists') {
      this.melee();
      this.cooldown = w.rate;
      return;
    }
    if (s.ammo <= 0) {
      this.game.audio.ui('error');
      this.startReload();
      this.cooldown = 0.3;
      return;
    }
    s.ammo--;
    this.cooldown = w.rate;
    this.shotsFired++;
    this.game.audio.shot(w.sound);

    const ray = player.getAimRay();
    const dir = ray.dir.clone();
    const spread = w.spread * (player.aiming ? 0.55 : 1.7) * (player.speed > 5 ? 1.35 : 1);
    dir.x += rand(-spread, spread);
    dir.y += rand(-spread, spread) * 0.7;
    dir.z += rand(-spread, spread);
    dir.normalize();

    const muzzle = new THREE.Vector3(player.pos.x, 1.4, player.pos.z).add(dir.clone().multiplyScalar(0.9));
    this.game.effects.muzzle(muzzle, dir);
    this.game.cameraShake = Math.max(this.game.cameraShake, 0.08);
    player.camPitch = clamp(player.camPitch - 0.004, -0.3, 1.05);

    const pellets = w.pellets || 1;
    for (let i = 0; i < pellets; i++) {
      const d = dir.clone();
      if (pellets > 1) {
        d.x += rand(-spread, spread);
        d.y += rand(-spread, spread) * 0.6;
        d.z += rand(-spread, spread);
        d.normalize();
      }
      const hit = this.castRay(ray.origin, d, w.range, player);
      this.applyHit(hit, d, w, muzzle);
    }
    this.alertWitnesses();
    this.game.hud?.setWeapon();
  }

  melee() {
    const player = this.game.player;
    const origin = player.pos;
    const dir = player.getAimRay().dir;
    let best = null;
    let bestD = 3.2;
    for (const ped of this.game.peds.peds) {
      if (ped.dead) continue;
      const dx = ped.pos.x - origin.x;
      const dz = ped.pos.z - origin.z;
      const d = Math.hypot(dx, dz);
      if (d > bestD) continue;
      const dot = (dx / d) * dir.x + (dz / d) * dir.z;
      if (dot < 0.2) continue;
      best = ped;
      bestD = d;
    }
    player.rig.armR.rotation.x = -2.0;
    this.game.audio.shot('melee');
    this.game.cameraShake = Math.max(this.game.cameraShake, 0.1);
    if (best) {
      best.takeDamage(WEAPONS.fists.damage, player);
      this.game.effects.blood(best.pos.x, 1.4, best.pos.z, dir);
      this.game.hud?.hitmarker();
      this.game.audio.hitmark();
      this.game.peds.panic(best.pos.x, best.pos.z, 18);
      if (best.faction === 'civ' || best.faction === 'cop') {
        this.game.police.reportCrime(0.8, origin.x, origin.z);
      } else {
        let witness = false;
        for (const p of this.game.peds.peds) {
          if (!p.dead && p.faction === 'civ' && Math.hypot(p.pos.x - origin.x, p.pos.z - origin.z) < 24) { witness = true; break; }
        }
        if (witness) this.game.police.reportCrime(0.4, origin.x, origin.z);
      }
    }
  }

  castRay(origin, dir, range, shooter) {
    let bestT = range;
    let best = null;
    for (const ped of this.game.peds.peds) {
      if (ped.dead) continue;
      const c = { x: ped.pos.x, y: 1.05, z: ped.pos.z };
      const t = raySphere(origin, dir, c, ped.isBoss ? 0.8 : 0.58);
      if (t !== null && t < bestT) {
        bestT = t;
        best = { type: 'ped', ped, t };
      }
    }
    for (const v of this.game.vehicles) {
      if (v === shooter.inVehicle) continue;
      const t = raySphere(origin, dir, { x: v.pos.x, y: 0.75, z: v.pos.z }, Math.max(1.15, v.spec.width * 0.74));
      if (t !== null && t < bestT) {
        bestT = t;
        best = { type: 'vehicle', vehicle: v, t };
      }
    }
    // building intersection
    const steps = Math.min(80, Math.ceil(bestT / 1.4));
    for (let i = 1; i <= steps; i++) {
      const t = (i / steps) * bestT;
      const x = origin.x + dir.x * t;
      const z = origin.z + dir.z * t;
      if (this.game.city.isSolidPoint(x, z)) {
        bestT = t;
        best = { type: 'wall', t };
        break;
      }
    }
    return { ...(best || { type: 'miss', t: bestT }), point: origin.clone().add(dir.clone().multiplyScalar(bestT)) };
  }

  applyHit(hit, dir, weapon, muzzle) {
    if (hit.type === 'ped') {
      hit.ped.takeDamage(weapon.damage * rand(0.9, 1.12), this.game.player);
      this.game.effects.blood(hit.point.x, hit.point.y, hit.point.z, dir);
      this.game.hud?.hitmarker();
      this.game.audio.hitmark();
      this.game.effects.tracer(muzzle, hit.point);
      if (hit.ped.faction === 'cop' && !hit.ped.dead) {
        this.game.police.reportCrime(1, this.game.player.pos.x, this.game.player.pos.z);
      }
      if (hit.ped.dead && (hit.ped.faction === 'civ' || hit.ped.faction === 'cop')) {
        this.game.police.reportCrime(1.5, this.game.player.pos.x, this.game.player.pos.z);
      }
    } else if (hit.type === 'vehicle') {
      hit.vehicle.takeDamage(weapon.damage * 1.4, this.game.player);
      this.game.effects.spark(hit.point.x, hit.point.y, hit.point.z, { x: -dir.x, y: 0.5, z: -dir.z });
      this.game.effects.tracer(muzzle, hit.point);
      this.game.audio.carHit(0.5);
      if (hit.vehicle.isPolice) this.game.police.reportCrime(1.2, this.game.player.pos.x, this.game.player.pos.z);
    } else if (hit.type === 'wall') {
      this.game.effects.spark(hit.point.x, hit.point.y, hit.point.z, { x: -dir.x, y: 0.4, z: -dir.z });
      this.game.effects.tracer(muzzle, hit.point);
    } else {
      this.game.effects.tracer(muzzle, hit.point);
    }
  }

  npcShoot(ped, target) {
    const player = this.game.player;
    const from = new THREE.Vector3(ped.pos.x, 1.42, ped.pos.z);
    const toPos = player.inVehicle
      ? new THREE.Vector3(player.inVehicle.pos.x, 1.0, player.inVehicle.pos.z)
      : new THREE.Vector3(player.pos.x, 1.15, player.pos.z);
    const dist = from.distanceTo(toPos);
    if (dist > 70) return;
    const dir = toPos.clone().sub(from).normalize();
    const muzzle = from.clone().add(dir.clone().multiplyScalar(0.5));
    const w = WEAPONS[target.weapon] || WEAPONS.pistol;

    if (this.game.city.lineBlocked(from.x, from.z, toPos.x, toPos.z)) {
      return;
    }

    if (dist < 90) this.game.audio.shot(w.sound);
    this.game.effects.muzzle(muzzle, dir);

    const accuracy = target.accuracy * clamp(1.25 - dist / 80, 0.25, 1);
    const hit = chance(accuracy);
    const end = toPos.clone();
    if (!hit) {
      end.x += rand(-1.6, 1.6);
      end.y += rand(-0.8, 1.4);
      end.z += rand(-1.6, 1.6);
    }
    this.game.effects.tracer(muzzle, end, 0xffb070);

    if (hit) {
      if (player.inVehicle) {
        player.inVehicle.takeDamage(target.damage * 1.6, null);
        this.game.effects.spark(toPos.x, 1.3, toPos.z, { x: -dir.x, y: 0.4, z: -dir.z });
        if (chance(0.35)) player.takeDamage(target.damage * 0.25, ped);
      } else {
        player.takeDamage(target.damage * rand(0.85, 1.25), ped);
        this.game.effects.blood(toPos.x, 1.2, toPos.z, dir);
      }
    } else {
      this.game.effects.spark(end.x, end.y, end.z, { x: -dir.x, y: 0.4, z: -dir.z });
    }
    this.game.peds.panic(ped.pos.x, ped.pos.z, 22);
  }

  alertWitnesses() {
    let witnessed = false;
    for (const p of this.game.peds.peds) {
      if (p.dead || p.faction !== 'civ') continue;
      const d = Math.hypot(p.pos.x - this.game.player.pos.x, p.pos.z - this.game.player.pos.z);
      if (d < 38) {
        witnessed = true;
        p.state = 'flee';
        p.threat = { x: this.game.player.pos.x, z: this.game.player.pos.z };
        p.fleeTimer = rand(7, 12);
      }
    }
    if (witnessed) this.game.police.reportCrime(0.6, this.game.player.pos.x, this.game.player.pos.z);
  }

  addAmmoAll() {
    for (const id of WEAPON_ORDER) {
      const w = WEAPONS[id];
      const s = this.inventory[id];
      if (!s.owned || id === 'fists') continue;
      s.reserve += w.mag * 3;
    }
  }

  reset() {
    this.current = 'pistol';
    this.reloadTimer = 0;
    this.inventory = {
      fists: { owned: true, ammo: 0, reserve: 0 },
      pistol: { owned: true, ammo: 12, reserve: 48 },
      smg: { owned: false, ammo: 0, reserve: 0 },
      shotgun: { owned: false, ammo: 0, reserve: 0 },
      rifle: { owned: false, ammo: 0, reserve: 0 }
    };
  }
}
