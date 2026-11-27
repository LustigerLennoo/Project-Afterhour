import * as THREE from 'three';
import { CharacterRig, SKIN_TONES, CLOTHING_COLORS, HAIR_COLORS } from '../entities/character.js';
import { GRID, CELL, HALF, ROAD, BLOCK } from '../world/city.js';
import { clamp, rand, randInt, pick, chance, wrapAngle, damp } from '../core/util.js';

const COP_LOOK = {
  shirt: '#24334f', jacket: '#1f2c45', pants: '#1b2233', shoes: '#101216', belt: '#0c0e12',
  cap: '#1b2740', vest: '#22314a', badge: '#d8b044'
};
const THUG_LOOK = {
  jacket: '#2a2229', shirt: '#1a161b', pants: '#22242a', shoes: '#121316', hood: '#262029', belt: '#0d0e10'
};

class Ped {
  constructor(system, opts = {}) {
    this.system = system;
    this.game = system.game;
    this.city = system.game.city;
    this.faction = opts.faction || 'civ';
    this.pos = new THREE.Vector3(opts.x || 0, 0, opts.z || 0);
    this.heading = opts.heading ?? rand(0, 6.28);
    this.speed = 0;
    this.state = 'wander';
    this.health = opts.health ?? (this.faction === 'cop' ? 120 : 100);
    this.maxHealth = this.health;
    this.dead = false;
    this.deadTimer = 0;
    this.armed = opts.armed || (this.faction === 'cop' ? 'pistol' : null);
    this.damage = opts.damage ?? (this.faction === 'cop' ? 9 : 11);
    this.accuracy = opts.accuracy ?? (this.faction === 'cop' ? 0.42 : 0.34);
    this.fireRate = opts.fireRate ?? rand(0.7, 1.25);
    this.fireTimer = rand(0.2, 1.2);
    this.reaction = rand(0.1, 0.3);
    this.loot = opts.loot ?? 0;
    this.name = opts.name || 'Civilian';
    this.isBoss = !!opts.boss;
    this.route = [];
    this.routeIdx = 0;
    this.idleTimer = 0;
    this.thinkTimer = rand(0, 0.4);
    this.hasLos = false;
    this.losTimer = 0;
    this.threat = null;
    this.fleeTimer = 0;
    this.cowerTimer = 0;
    this.strafeDir = chance(0.5) ? 1 : -1;
    this.strafeTimer = rand(1, 3);
    this.lastKnown = null;
    this.attackTimer = 0;
    this.home = new THREE.Vector3(this.pos.x, 0, this.pos.z);
    this.hitCooldown = 0;

    let opts2;
    if (this.faction === 'cop') {
      opts2 = { ...COP_LOOK };
    } else if (this.faction === 'thug') {
      opts2 = { ...THUG_LOOK, skin: pick(SKIN_TONES), shirt: pick(['#2a2229', '#3a2222', '#20262c']) };
    } else {
      opts2 = {
        skin: pick(SKIN_TONES),
        shirt: pick(CLOTHING_COLORS),
        pants: pick(CLOTHING_COLORS),
        hair: pick(HAIR_COLORS),
        cap: chance(0.18) ? pick(CLOTHING_COLORS) : null,
        bag: chance(0.2) ? '#2b2b2b' : null,
        longHair: chance(0.3),
        scale: rand(0.94, 1.05)
      };
    }
    this.rig = new CharacterRig(opts2);
    this.rig.setPosition(this.pos.x, this.pos.z);
    this.rig.setHeading(this.heading);
    this.game.scene.add(this.rig.group);
    this.pickRoute();
  }

  pickRoute() {
    const i = clamp(Math.floor((this.pos.x + HALF) / CELL), 0, GRID - 1);
    const j = clamp(Math.floor((this.pos.z + HALF) / CELL), 0, GRID - 1);
    const b = this.city.blocks[i * GRID + j];
    if (!b) return;
    const inset = 3;
    const pts = [
      { x: b.x0 + inset, z: b.z0 + inset },
      { x: b.x0 + BLOCK - inset, z: b.z0 + inset },
      { x: b.x0 + BLOCK - inset, z: b.z0 + BLOCK - inset },
      { x: b.x0 + inset, z: b.z0 + BLOCK - inset }
    ];
    const start = randInt(0, 3);
    this.route = [];
    for (let k = 0; k < 4; k++) {
      const p = pts[(start + k) % 4];
      if (this.city.blocked(p.x, p.z, 0.5)) continue;
      this.route.push(p);
    }
    if (!this.route.length) this.route.push({ x: b.x0 + BLOCK / 2, z: b.z0 + BLOCK / 2 });
    this.routeIdx = 0;
    this.state = this.state === 'flee' ? 'flee' : 'wander';
  }

  moveToward(tx, tz, speed, dt) {
    const dx = tx - this.pos.x;
    const dz = tz - this.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.15) {
      this.speed = damp(this.speed, 0, 8, dt);
      return;
    }
    const want = Math.atan2(dx, dz);
    this.heading = this.heading + wrapAngle(want - this.heading) * clamp(dt * 7, 0, 1);
    const sp = Math.min(speed, dist * 4);
    this.speed = damp(this.speed, sp, 6, dt);
    this.pos.x += Math.sin(this.heading) * this.speed * dt;
    this.pos.z += Math.cos(this.heading) * this.speed * dt;
    const hit = this.city.resolveCircle(this.pos, 0.34);
    const b = this.city.bounds;
    this.pos.x = clamp(this.pos.x, b.min, b.max);
    this.pos.z = clamp(this.pos.z, b.min, b.max);
    if (hit.hit) this.speed *= 0.4;
  }

  fleeFrom(x, z, dt) {
    const dx = this.pos.x - x;
    const dz = this.pos.z - z;
    const d = Math.hypot(dx, dz) || 1;
    let tx = this.pos.x + (dx / d) * 30 + rand(-6, 6);
    let tz = this.pos.z + (dz / d) * 30 + rand(-6, 6);
    const b = this.city.bounds;
    tx = clamp(tx, b.min + 4, b.max - 4);
    tz = clamp(tz, b.min + 4, b.max - 4);
    this.moveToward(tx, tz, 5.6, dt);
  }

  updateCiv(dt) {
    if (this.state === 'flee') {
      this.fleeTimer -= dt;
      const t = this.threat || { x: 0, z: 0 };
      this.fleeFrom(t.x, t.z, dt);
      if (this.fleeTimer <= 0) {
        this.state = 'wander';
        this.pickRoute();
      }
      return;
    }
    if (this.state === 'cower') {
      this.cowerTimer -= dt;
      this.speed = damp(this.speed, 0, 10, dt);
      if (this.cowerTimer <= 0) this.state = 'wander';
      return;
    }
    if (this.state === 'idle') {
      this.speed = damp(this.speed, 0, 10, dt);
      this.idleTimer -= dt;
      if (this.idleTimer <= 0) {
        this.state = 'wander';
        this.pickRoute();
      }
      return;
    }
    const target = this.route[this.routeIdx];
    if (!target) {
      this.pickRoute();
      return;
    }
    this.moveToward(target.x, target.z, 1.35 + (this.faction === 'civ' ? rand(-0.2, 0.35) : 0), dt);
    if (Math.hypot(this.pos.x - target.x, this.pos.z - target.z) < 1.4) {
      this.routeIdx++;
      if (this.routeIdx >= this.route.length) {
        this.pickRoute();
        if (chance(0.45)) {
          this.state = 'idle';
          this.idleTimer = rand(1.5, 5.5);
        }
      }
    }
  }

  updateHostile(dt) {
    const player = this.game.player;
    if (player.dead) {
      this.speed = damp(this.speed, 0, 8, dt);
      return;
    }
    const px = player.inVehicle ? player.inVehicle.pos.x : player.pos.x;
    const pz = player.inVehicle ? player.inVehicle.pos.z : player.pos.z;
    const dist = Math.hypot(this.pos.x - px, this.pos.z - pz);

    this.fireTimer -= dt;
    this.losTimer -= dt;
    if (this.losTimer <= 0) {
      this.losTimer = 0.28 + Math.random() * 0.12;
      this.hasLos = dist < 55 && !this.city.lineBlocked(this.pos.x, this.pos.z, px, pz);
    }
    if (this.hasLos) {
      this.lastKnown = { x: px, z: pz };
      if (this.faction === 'cop') this.game.police.spotPlayer?.();
    }
    if (this.faction === 'cop' && this.game.police.searching) {
      const lk = this.game.police.lastKnown;
      const ld = Math.hypot(this.pos.x - lk.x, this.pos.z - lk.z);
      this.aim = false;
      if (ld > 12) this.moveToward(lk.x, lk.z, 3.4, dt);
      else {
        this.speed = damp(this.speed, 0, 8, dt);
        this.heading += dt * 0.45;
      }
      return;
    }

    if (dist > 50 && !this.hasLos) {
      this.speed = damp(this.speed, 0, 8, dt);
      return;
    }

    const aimX = this.hasLos ? px : (this.lastKnown?.x ?? px);
    const aimZ = this.hasLos ? pz : (this.lastKnown?.z ?? pz);
    let wantHeading = Math.atan2(aimX - this.pos.x, aimZ - this.pos.z);
    this.heading = this.heading + wrapAngle(wantHeading - this.heading) * clamp(dt * 9, 0, 1);

    const melee = !this.armed || this.armed === 'fists';
    let moveSpeed = 0;
    if (melee) {
      if (dist > 1.8) moveSpeed = 3.6;
      else if (this.fireTimer <= 0) {
        this.fireTimer = 1.1;
        this.attackTimer = 0.3;
        if (this.game.player.takeDamage) this.game.player.takeDamage(this.damage, this);
        this.game.audio.shot('melee');
        this.rig.hit();
      }
    } else {
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        this.strafeTimer = rand(1.2, 3.2);
        this.strafeDir *= -1;
      }
      if (dist > 22) moveSpeed = 3.3;
      else if (dist < 9) moveSpeed = -2.2;
      else moveSpeed = 0.6;
      if (this.hasLos && this.fireTimer <= 0 && dist < 45) {
        this.fireTimer = this.fireRate * rand(0.85, 1.25);
        this.game.combat.npcShoot(this, {
          x: px, z: pz, damage: this.damage, accuracy: this.accuracy, weapon: this.armed
        });
      }
    }

    if (moveSpeed !== 0) {
      const strafe = this.strafeDir * Math.cos(this.heading) * (melee ? 0 : 0.7);
      const fw = Math.sign(moveSpeed);
      const tx = this.pos.x + Math.sin(this.heading) * moveSpeed * dt + strafe * dt;
      const tz = this.pos.z + Math.cos(this.heading) * moveSpeed * dt + -Math.sin(this.heading) * this.strafeDir * 0.6 * dt;
      this.pos.x += (tx - this.pos.x);
      this.pos.z += (tz - this.pos.z);
      const hit = this.city.resolveCircle(this.pos, 0.35);
      if (hit.hit) {
        this.strafeDir *= -1;
        this.pos.x += Math.sin(this.heading) * 0.4;
        this.pos.z += Math.cos(this.heading) * 0.4;
      }
      this.speed = damp(this.speed, Math.abs(moveSpeed), 8, dt);
    } else {
      this.speed = damp(this.speed, 0, 10, dt);
    }
    this.aim = this.hasLos && !melee;
  }

  takeDamage(amount, source) {
    if (this.dead) return;
    this.health -= amount;
    this.rig.hit();
    this.game.effects.blood(this.pos.x, 1.5, this.pos.z, null);
    if (this.faction === 'civ') {
      this.state = 'flee';
      this.threat = source?.pos ? { x: source.pos.x, z: source.pos.z } : { x: this.game.player.pos.x, z: this.game.player.pos.z };
      this.fleeTimer = rand(8, 14);
    } else if (this.faction === 'cop') {
      this.hasLos = true;
    }
    if (this.health <= 0) {
      this.die(source);
    }
  }

  die(source) {
    this.dead = true;
    this.deathTimer = 0;
    this.rig.dead = true;
    this.rig.group.visible = true;
    this.speed = 0;
    this.game.effects.blood(this.pos.x, 1.2, this.pos.z, null);
    this.game.audio.shot('melee');
    if (this.loot > 0) {
      this.game.addMoney(this.loot, `${this.name} dropped`);
    }
    this.game.onPedKilled(this, source);
  }

  dispose() {
    this.rig.group.removeFromParent();
  }
}

export class PedSystem {
  constructor(game, target = 36) {
    this.game = game;
    this.city = game.city;
    this.peds = [];
    this.targetCivs = target;
    this.spawnTimer = 0;
    this.hitTimer = 0;
    for (let i = 0; i < Math.min(24, target); i++) {
      this.spawnCivilian(game.player.pos.x, game.player.pos.z, true);
    }
  }

  spawnCivilian(nearX, nearZ, initial = false) {
    for (let tries = 0; tries < 30; tries++) {
      const i = randInt(0, GRID - 1);
      const j = randInt(0, GRID - 1);
      const b = this.city.blocks[i * GRID + j];
      if (!b) continue;
      const edge = randInt(0, 3);
      let x;
      let z;
      if (edge === 0) { x = b.x0 + rand(4, BLOCK - 4); z = b.z0 + 1.8; }
      else if (edge === 1) { x = b.x0 + rand(4, BLOCK - 4); z = b.z0 + BLOCK - 1.8; }
      else if (edge === 2) { x = b.x0 + 1.8; z = b.z0 + rand(4, BLOCK - 4); }
      else { x = b.x0 + BLOCK - 1.8; z = b.z0 + rand(4, BLOCK - 4); }
      const d = Math.hypot(x - nearX, z - nearZ);
      if (initial) {
        if (d > 145) continue;
      } else if (d < 45 || d > 160) continue;
      if (this.city.blocked(x, z, 0.5)) continue;
      let close = false;
      for (const p of this.peds) {
        if (Math.hypot(p.pos.x - x, p.pos.z - z) < 2.2) {
          close = true;
          break;
        }
      }
      if (close) continue;
      const ped = new Ped(this, { faction: 'civ', x, z, heading: rand(0, 6.28) });
      this.peds.push(ped);
      return ped;
    }
    return null;
  }

  spawnEnemy(x, z, opts = {}) {
    const ped = new Ped(this, {
      faction: opts.faction || 'thug',
      x, z,
      health: opts.health ?? 100,
      armed: opts.armed ?? 'pistol',
      damage: opts.damage ?? 10,
      accuracy: opts.accuracy ?? 0.32,
      fireRate: opts.fireRate ?? rand(0.75, 1.3),
      loot: opts.loot ?? randInt(50, 250),
      boss: opts.boss,
      name: opts.name || 'Crew Member'
    });
    if (opts.boss) {
      ped.health = opts.health ?? 500;
      ped.maxHealth = ped.health;
      ped.rig.group.scale.setScalar(1.08);
    }
    ped.home.set(x, 0, z);
    this.peds.push(ped);
    return ped;
  }

  spawnCop(x, z, opts = {}) {
    const ped = new Ped(this, {
      faction: 'cop', x, z,
      health: opts.health ?? 120,
      armed: 'pistol',
      damage: opts.damage ?? 9,
      accuracy: opts.accuracy ?? 0.42,
      loot: 0,
      name: 'N.B.P.D. Officer'
    });
    this.peds.push(ped);
    return ped;
  }

  panic(x, z, radius = 30) {
    for (const p of this.peds) {
      if (p.dead || p.faction !== 'civ') continue;
      if (Math.hypot(p.pos.x - x, p.pos.z - z) < radius) {
        p.threat = { x, z };
        if (chance(0.72)) {
          p.state = 'flee';
          p.fleeTimer = rand(7, 14);
        } else {
          p.state = 'cower';
          p.cowerTimer = rand(4, 8);
        }
      }
    }
  }

  pedAhead(car, fwd) {
    for (const p of this.peds) {
      if (p.dead) continue;
      const rx = p.pos.x - car.pos.x;
      const rz = p.pos.z - car.pos.z;
      const ahead = rx * fwd.x + rz * fwd.z;
      const side = Math.abs(rx * Math.cos(car.heading) - rz * Math.sin(car.heading));
      if (ahead > 0 && ahead < 8 && side < 2.2) return p;
    }
    return null;
  }

  update(dt) {
    const player = this.game.player;
    this.spawnTimer -= dt;
    this.hitTimer -= dt;

    let civs = 0;
    for (const p of this.peds) if (!p.dead && p.faction === 'civ') civs++;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = 0.3;
      if (civs < this.targetCivs) this.spawnCivilian(player.pos.x, player.pos.z);
    }

    for (let i = this.peds.length - 1; i >= 0; i--) {
      const p = this.peds[i];
      const far = Math.hypot(p.pos.x - player.pos.x, p.pos.z - player.pos.z);
      if (p.dead) {
        p.deathTimer += dt;
        p.rig.update(dt, { speed: 0 });
        if (p.deathTimer > 28 && p.faction === 'civ') {
          p.dispose();
          this.peds.splice(i, 1);
          continue;
        }
      } else {
        if (p.faction === 'civ') {
          p.updateCiv(dt);
        } else {
          p.updateHostile(dt);
        }
        p.rig.setPosition(p.pos.x, p.pos.z, p.pos.y || 0);
        p.rig.setHeading(p.heading);
        p.rig.update(dt, { speed: p.speed, aim: !!p.aim });
      }

      if (p.faction === 'civ' && far > 230) {
        p.dispose();
        this.peds.splice(i, 1);
        continue;
      }
      if (p.faction === 'cop' && !p.dead && far > 170 && this.game.police.wanted === 0) {
        p.dispose();
        this.peds.splice(i, 1);
      }
    }

    // vehicles vs pedestrians
    if (this.hitTimer <= 0) {
      this.hitTimer = 0.12;
      for (const v of this.game.vehicles) {
        if (v.destroyed) continue;
        const sp = v.signedSpeed;
        if (Math.abs(sp) < 5) continue;
        for (const p of this.peds) {
          if (p.dead) continue;
          const fwd = v.forward;
          const rx = p.pos.x - v.pos.x;
          const rz = p.pos.z - v.pos.z;
          const along = rx * fwd.x + rz * fwd.z;
          const side = Math.abs(rx * Math.cos(v.heading) - rz * Math.sin(v.heading));
          if (Math.abs(along) < v.spec.len / 2 + 0.3 && side < v.spec.width / 2 + 0.35) {
            const isPlayer = v.driver && v.driver.isPlayer;
            p.takeDamage(Math.abs(sp) * 16, isPlayer ? this.game.player : null);
            p.rig.hit();
            this.game.effects.spark(p.pos.x, 1.0, p.pos.z, { x: fwd.x, y: 0.6, z: fwd.z });
            this.game.audio.carHit(1.2);
            p.pos.x += fwd.x * 2.2;
            p.pos.z += fwd.z * 2.2;
            if (isPlayer && !p.dead) {
              this.game.police.reportCrime(1, player.pos.x, player.pos.z);
              this.game.toast('Hit and run witnessed', 'bad');
            }
            break;
          }
        }
      }
    }
  }

  clearHostiles() {
    for (let i = this.peds.length - 1; i >= 0; i--) {
      const p = this.peds[i];
      if (p.faction === 'thug' || p.faction === 'cop') {
        p.dispose();
        this.peds.splice(i, 1);
      }
    }
  }

  clearCops() {
    for (let i = this.peds.length - 1; i >= 0; i--) {
      const p = this.peds[i];
      if (p.faction === 'cop') {
        p.dispose();
        this.peds.splice(i, 1);
      }
    }
  }
}
