import * as THREE from 'three';
import { CharacterRig } from './character.js';
import { clamp, damp, dampAngle, lerp, wrapAngle } from '../core/util.js';

export const OUTFITS = {
  rex: {
    label: 'Rex — Signature',
    shirt: '#2f3a33', jacket: '#33403a', pants: '#24282d', skin: '#c99a72', hair: '#2a1f18',
    shoes: '#17191c', belt: '#111316', coat: '#1f2724'
  },
  rex_dark: {
    label: 'Nightshift',
    shirt: '#1c2126', jacket: '#20262c', pants: '#1a1d22', skin: '#c99a72', hair: '#221a14',
    shoes: '#101214', belt: '#0d0f11', coat: '#14181c'
  },
  rex_white: {
    label: 'Harbor White',
    shirt: '#d9d5c9', jacket: '#e4e0d4', pants: '#3a4350', skin: '#c99a72', hair: '#2a1f18',
    shoes: '#25282d', belt: '#2a2c30', coat: '#c9c4b6'
  },
  rex_red: {
    label: 'Redline',
    shirt: '#7a2626', jacket: '#8c2d2a', pants: '#22262c', skin: '#c99a72', hair: '#2a1f18',
    shoes: '#131517', belt: '#0e0f11', coat: '#5c1f1f'
  }
};

export class Player {
  constructor(game) {
    this.game = game;
    this.city = game.city;
    this.isPlayer = true;
    this.pos = new THREE.Vector3(-351, 0, -39);
    this.vel = new THREE.Vector2(0, 0);
    this.vy = 0;
    this.heading = Math.PI * 0.5;
    this.camYaw = Math.PI * 0.5;
    this.camPitch = 0.22;
    this.health = 100;
    this.maxHealth = 100;
    this.armor = 0;
    this.stamina = 100;
    this.dead = false;
    this.crouched = false;
    this.aiming = false;
    this.inVehicle = null;
    this.onGround = true;
    this.lastDamage = -99;
    this.footAccum = 0;
    this.cameraShake = 0;
    this.outfit = 'rex';
    this.radioLook = 0;
    this.lookIdle = 0;
    this.rig = null;
    this.buildRig();
    this.syncRig();
  }

  buildRig() {
    if (this.rig) {
      this.rig.group.removeFromParent();
    }
    const base = OUTFITS[this.outfit] || OUTFITS.rex;
    this.rig = new CharacterRig({
      shirt: base.shirt, jacket: base.jacket, pants: base.pants, skin: base.skin,
      hair: base.hair, shoes: base.shoes, belt: base.belt, coat: base.coat, scale: 1.0
    });
    this.game.scene.add(this.rig.group);
    this.syncRig();
  }

  setOutfit(id) {
    if (!OUTFITS[id]) return;
    this.outfit = id;
    this.buildRig();
  }

  syncRig() {
    if (!this.rig) return;
    this.rig.setPosition(this.pos.x, this.pos.z, this.pos.y);
    this.rig.setHeading(this.heading);
    this.rig.group.visible = !this.inVehicle && !this.dead;
  }

  spawn(x, z, heading = this.heading) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0);
    this.vy = 0;
    this.heading = heading;
    this.camYaw = heading;
    this.camPitch = 0.22;
    this.dead = false;
    this.rig.dead = false;
    this.rig.deathT = 0;
    this.rig.group.rotation.set(0, 0, 0);
    this.rig.body.rotation.set(0, 0, 0);
    this.rig.body.position.set(0, 0, 0);
    this.health = this.maxHealth;
    this.crouched = false;
    this.inVehicle = null;
    this.rig.group.visible = true;
    this.syncRig();
  }

  get speed() {
    return this.vel.length();
  }

  update(dt, input) {
    if (this.inVehicle) {
      this.rig.group.visible = false;
      this.updateCamera(dt, input);
      return;
    }
    this.rig.group.visible = !this.dead;
    if (this.dead) {
      this.rig.update(dt, { speed: 0, aim: false });
      this.updateCamera(dt, input);
      return;
    }

    const move = input.moveVec;
    this.aiming = input.aimHeld && !input.sprint;
    const sprintWanted = input.sprint && move.y > 0.4 && !this.aiming && this.stamina > 1 && !this.crouched;
    if (input.wasPressed('KeyC') && !this.game.cutscene) {
      this.crouched = !this.crouched;
    }

    const targetSpeed = this.crouched ? 2.1 : this.aiming ? 3.4 : sprintWanted ? 10.8 : 6.3;
    const fwdX = Math.sin(this.camYaw);
    const fwdZ = Math.cos(this.camYaw);
    const rightX = Math.cos(this.camYaw);
    const rightZ = -Math.sin(this.camYaw);
    const wantX = (fwdX * move.y + rightX * move.x) * targetSpeed;
    const wantZ = (fwdZ * move.y + rightZ * move.x) * targetSpeed;

    const accel = this.onGround ? 14 : 4;
    this.vel.x = damp(this.vel.x, wantX, accel, dt);
    this.vel.y = damp(this.vel.y, wantZ, accel, dt);
    const sp = this.vel.length();
    if (sp < 0.05) this.vel.set(0, 0);

    // jump
    if (input.wasPressed('Space') && this.onGround && !this.game.cutscene) {
      this.vy = 5.6;
      this.onGround = false;
      this.game.audio.step(false, 'concrete');
    }
    this.vy -= 20 * dt;
    this.pos.y += this.vy * dt;
    if (this.pos.y <= 0) {
      if (!this.onGround && this.vy < -4) {
        this.game.cameraShake = Math.max(this.game.cameraShake, 0.12);
        this.game.audio.step(false, 'concrete');
      }
      this.pos.y = 0;
      this.vy = 0;
      this.onGround = true;
    }

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.y * dt;
    const hit = this.city.resolveCircle(this.pos, 0.42);
    if (hit.hit) {
      if (hit.nx && hit.nz) {
        // stop velocity into the wall
        const into = this.vel.x * hit.nx + this.vel.y * hit.nz;
        if (into < 0) {
          this.vel.x -= hit.nx * into;
          this.vel.y -= hit.nz * into;
        }
      }
    }
    const b = this.city.bounds;
    this.pos.x = clamp(this.pos.x, b.min, b.max);
    this.pos.z = clamp(this.pos.z, b.min, b.max);

    // stamina
    if (sprintWanted && sp > 6) this.stamina = Math.max(0, this.stamina - dt * 17);
    else this.stamina = Math.min(100, this.stamina + dt * (this.crouched ? 22 : 13));

    // heading
    if (this.aiming) {
      this.heading = dampAngle(this.heading, this.camYaw, 14, dt);
    } else if (sp > 0.6) {
      const wantHeading = Math.atan2(this.vel.x, this.vel.y);
      this.heading = dampAngle(this.heading, wantHeading, 10, dt);
    }

    // footsteps
    this.footAccum += sp * dt;
    const stepDist = sp > 7.5 ? 2.1 : 1.45;
    if (this.footAccum > stepDist && this.onGround) {
      this.footAccum = 0;
      const d = this.city.districtAt(this.pos.x, this.pos.z);
      this.game.audio.step(sp > 7.5, d === 'park' || d === 'residential' ? 'grass' : 'concrete');
    }

    // health regen
    if (this.health < 55 && this.game.time - this.lastDamage > 9) {
      this.health = Math.min(55, this.health + dt * 3.5);
    }

    this.rig.update(dt, {
      speed: sp,
      aim: this.aiming,
      crouch: this.crouched
    });
    this.syncRig();
    this.updateCamera(dt, input);
  }

  updateCamera(dt, input) {
    const cam = this.game.camera;
    if (this.game.cutscene) return;
    const lookScale = 1;
    if (!this.inVehicle) {
      this.camYaw += (input.lookX || 0) * lookScale;
      this.camPitch = clamp(this.camPitch + (input.lookY || 0) * lookScale, -0.32, 1.05);
    } else {
      this.camYaw += (input.lookX || 0) * lookScale * 0.9;
      this.camPitch = clamp(this.camPitch + (input.lookY || 0) * lookScale, 0.0, 0.62);
      const v = this.inVehicle;
      if (Math.abs(input.lookX || 0) < 0.0001 && Math.abs(input.lookY || 0) < 0.0001) {
        this.lookIdle += dt;
      } else {
        this.lookIdle = 0;
      }
      if (this.lookIdle > 1.4 && v.signedSpeed > 2) {
        this.camYaw = dampAngle(this.camYaw, v.heading, 2.2, dt);
      }
    }

    let target;
    let dist;
    let basePitch;
    let shoulder = 0;
    if (this.inVehicle) {
      const v = this.inVehicle;
      target = new THREE.Vector3(v.pos.x, v.pos.y + 1.55, v.pos.z);
      dist = 8.2 + Math.min(3, Math.abs(v.signedSpeed) * 0.09);
      basePitch = clamp(this.camPitch, 0.02, 0.6);
    } else {
      target = new THREE.Vector3(this.pos.x, this.pos.y + 1.45, this.pos.z);
      dist = this.aiming ? 3.1 : 5.7;
      basePitch = this.camPitch;
      shoulder = this.aiming ? 0.72 : 0;
    }

    const yaw = this.camYaw;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const horiz = Math.cos(basePitch) * dist;
    const rightX = cosY;
    const rightZ = -sinY;
    let cx = target.x - sinY * horiz + rightX * shoulder;
    let cz = target.z - cosY * horiz + rightZ * shoulder;
    let cy = target.y + 0.35 + Math.sin(basePitch) * dist;

    // camera collision
    let pull = 1;
    for (let i = 1; i <= 7; i++) {
      const t = i / 7;
      const px = target.x + (cx - target.x) * t;
      const pz = target.z + (cz - target.z) * t;
      if (this.city.isSolidPoint(px, pz)) {
        pull = Math.max(0.25, (i - 1) / 7);
        break;
      }
    }
    if (pull < 1) {
      cx = target.x + (cx - target.x) * pull;
      cz = target.z + (cz - target.z) * pull;
      cy = target.y + 0.3 + (cy - target.y) * Math.max(0.4, pull);
    }
    cy = Math.max(0.55, cy);

    const rawShake = Number.isFinite(this.game.cameraShake) ? this.game.cameraShake : 0;
    const shake = this.game.settings?.shake === false ? 0 : rawShake;
    if (shake > 0.001) {
      cx += (Math.random() - 0.5) * shake * 0.8;
      cy += (Math.random() - 0.5) * shake * 0.8;
      cz += (Math.random() - 0.5) * shake * 0.8;
    }
    cam.position.set(cx, cy, cz);
    const look = new THREE.Vector3(
      target.x + rightX * shoulder,
      target.y + 0.15,
      target.z + rightZ * shoulder
    );
    cam.lookAt(look);
    if (shake > 0.001) {
      cam.rotation.z += (Math.random() - 0.5) * shake * 0.03;
    }
    this.game.cameraShake = Math.max(0, shake - dt * 2.4);
  }

  getAimRay() {
    const cam = this.game.camera;
    const dir = new THREE.Vector3();
    cam.getWorldDirection(dir);
    const origin = cam.position.clone().add(dir.clone().multiplyScalar(0.8));
    return { origin, dir };
  }

  get chest() {
    return new THREE.Vector3(this.pos.x, this.pos.y + 1.15, this.pos.z);
  }

  takeDamage(amount, source) {
    if (this.dead || this.game.godMode) return;
    let n = amount;
    if (this.armor > 0) {
      const absorbed = Math.min(this.armor, n * 0.72);
      this.armor -= absorbed;
      n -= absorbed;
    }
    this.health -= n;
    this.lastDamage = this.game.time;
    this.game.cameraShake = Math.min(0.5, this.game.cameraShake + 0.12 + n * 0.003);
    this.game.hud.damageFlash(n);
    this.rig.hit();
    this.game.audio.hitmark();
    if (this.health <= 0) {
      this.health = 0;
      this.die();
    }
  }

  heal(n) {
    this.health = clamp(this.health + n, 0, this.maxHealth);
  }

  addArmor(n) {
    this.armor = clamp(this.armor + n, 0, 100);
  }

  die() {
    this.dead = true;
    this.rig.dead = true;
    this.rig.group.visible = true;
    this.vel.set(0, 0);
    this.game.onPlayerDeath();
  }
}
