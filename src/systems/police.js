import * as THREE from 'three';
import { clamp, rand, pick, randInt, wrapAngle, chance, TAU } from '../core/util.js';
import { HALF, CELL, GRID } from '../world/city.js';

export class PoliceSystem {
  constructor(game) {
    this.game = game;
    this.wanted = 0;
    this.units = [];
    this.lastKnown = { x: 0, z: 0 };
    this.seenTimer = 0;
    this.decayTimer = 0;
    this.searching = false;
    this.crimeCooldown = 0;
    this.footSpawnTimer = 2;
    this.carSpawnTimer = 1;
    this.roadblockTimer = 18;
    this.heli = null;
    this.sirenPoll = 0;
    this.unitTimer = 0;
    this.maxFoot = 9;
  }

  reportCrime(severity, x, z) {
    if (this.game.godMode) return;
    if (this.crimeCooldown > 0 && severity <= 0.6) return;
    this.crimeCooldown = 1.1;
    const before = this.wanted;
    this.wanted = clamp(this.wanted + severity, 0, 5);
    this.lastKnown = { x, z };
    this.seenTimer = Math.max(this.seenTimer, 4.5);
    this.searching = false;
    this.decayTimer = 0;
    if (this.wanted > before) {
      this.game.hud?.wantedFlash();
      this.game.audio.sirenBeep();
      if (this.wanted >= 3 && before < 3) this.game.toast('Units are setting up roadblocks', 'bad');
      if (this.wanted >= 4 && before < 4) this.game.toast('Air support inbound', 'bad');
    }
  }

  spotPlayer() {
    const p = this.game.player;
    this.lastKnown = { x: p.pos.x, z: p.pos.z };
    this.seenTimer = Math.max(this.seenTimer, 3.6);
    this.searching = false;
    this.decayTimer = 0;
  }

  setWanted(n) {
    this.wanted = clamp(n, 0, 5);
    if (n === 0) this.clear(true);
    else {
      this.seenTimer = 4;
      this.searching = false;
    }
  }

  clear(silent = false) {
    this.wanted = 0;
    this.searching = false;
    this.decayTimer = 0;
    this.seenTimer = 0;
    for (const u of this.units) {
      if (u.car && !u.car.occupied) this.game.removeVehicle(u.car);
    }
    this.units.length = 0;
    this.game.peds.clearCops();
    if (this.heli) {
      this.heli.group.removeFromParent();
      this.heli = null;
    }
    this.game.audio.setSiren(false, 0);
    if (!silent) this.game.toast('You lost the police', 'good');
  }

  _spawnUnit() {
    const p = this.game.player;
    const pt = this.game.city.randomRoadPoint(p.pos.x, p.pos.z, 80, 210);
    if (!pt) return;
    if (this.game.city.blocked(pt.x, pt.z, 2)) return;
    if (this.units.some((u) => Math.hypot(u.car.pos.x - pt.x, u.car.pos.z - pt.z) < 12)) return;
    let i;
    let j;
    let dir;
    let x = pt.x;
    let z = pt.z;
    if (pt.vertical) {
      i = Math.round((pt.line + HALF) / CELL);
      const base = clamp(Math.floor((pt.z + HALF) / CELL), 0, GRID - 1);
      const sign = p.pos.z > pt.z ? 1 : -1;
      dir = { x: 0, z: sign };
      j = clamp(sign > 0 ? base + 1 : base, 1, GRID - 1);
      x = pt.line - sign * 4.7;
    } else {
      j = Math.round((pt.line + HALF) / CELL);
      const base = clamp(Math.floor((pt.x + HALF) / CELL), 0, GRID - 1);
      const sign = p.pos.x > pt.x ? 1 : -1;
      dir = { x: sign, z: 0 };
      i = clamp(sign > 0 ? base + 1 : base, 1, GRID - 1);
      z = pt.line + sign * 4.7;
    }
    const heading = Math.atan2(dir.x, dir.z);
    const car = this.game.spawnVehicle({ type: 'police', x, z, heading, cop: true });
    car.sirenOn = true;
    car.setLights(this.game.environment.night > 0.3);
    car.tDir = dir;
    car.tNode = { i, j };
    const unit = { car, deployed: false, idle: 0, stuck: 0, reverse: 0, navDone: false };
    this.units.push(unit);
  }

  _nextPursuitDir(car, tx, tz) {
    const dirs = [
      { x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }
    ].filter((d) => {
      const ni = car.tNode.i + d.x;
      const nj = car.tNode.j + d.z;
      if (ni < 1 || ni > GRID - 1 || nj < 1 || nj > GRID - 1) return false;
      if (d.x === -car.tDir.x && d.z === -car.tDir.z) return false;
      return true;
    });
    if (!dirs.length) return { x: -car.tDir.x, z: -car.tDir.z };
    let best = dirs[0];
    let bestScore = Infinity;
    const nodeX = -HALF + car.tNode.i * CELL;
    const nodeZ = -HALF + car.tNode.j * CELL;
    for (const d of dirs) {
      const nx = nodeX + d.x * CELL;
      const nz = nodeZ + d.z * CELL;
      let score = Math.abs(nx - tx) + Math.abs(nz - tz);
      if (d.x === car.tDir.x && d.z === car.tDir.z) score -= 22;
      if (score < bestScore) {
        bestScore = score;
        best = d;
      }
    }
    return best;
  }

  _deployUnit(unit) {
    if (unit.deployed) return;
    unit.deployed = true;
    const car = unit.car;
    const ep = car.exitPoint();
    const a = this.game.peds.spawnCop(ep.x, ep.z);
    const right = { x: Math.cos(car.heading), z: -Math.sin(car.heading) };
    const b = this.game.peds.spawnCop(car.pos.x - right.x * 2.2, car.pos.z - right.z * 2.2);
    for (const cop of [a, b]) {
      if (!cop) continue;
      cop.pos.x += rand(-0.5, 0.5);
      cop.pos.z += rand(-0.5, 0.5);
      cop.rig.setPosition(cop.pos.x, cop.pos.z);
    }
  }

  _spawnFootCop() {
    const p = this.game.player;
    for (let i = 0; i < 34; i++) {
      const ang = Math.random() * TAU;
      const dist = rand(50, 120);
      const x = p.pos.x + Math.cos(ang) * dist;
      const z = p.pos.z + Math.sin(ang) * dist;
      if (Math.abs(x) > HALF + 60 || Math.abs(z) > HALF + 60) continue;
      if (this.game.city.blocked(x, z, 0.6)) continue;
      this.game.peds.spawnCop(x, z);
      return;
    }
  }

  _spawnRoadblock() {
    const p = this.game.player;
    const pt = this.game.city.randomRoadPoint(p.pos.x, p.pos.z, 80, 150);
    if (!pt) return;
    const cross = pt.vertical ? Math.PI / 2 : 0;
    for (let i = 0; i < 2; i++) {
      const x = pt.x + (pt.vertical ? 0 : i * 4 - 2);
      const z = pt.z + (pt.vertical ? i * 4 - 2 : 0);
      if (this.game.city.blocked(x, z, 2)) continue;
      const car = this.game.spawnVehicle({ type: 'police', x, z, heading: cross, cop: true, parked: true });
      car.sirenOn = true;
      car.vx = 0;
      car.vz = 0;
      this.units.push({ car, deployed: true, parked: true, idle: 0, stuck: 0, reverse: 0 });
      for (let k = 0; k < 2; k++) {
        const cop = this.game.peds.spawnCop(x + rand(-3, 3), z + rand(-3, 3));
        if (cop) cop.hasLos = true;
      }
    }
    this.game.toast('Roadblock ahead', 'bad');
  }

  _makeHeli() {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1c2630, roughness: 0.45, metalness: 0.6 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0d1116, roughness: 0.5, metalness: 0.4 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.7, 4.6), bodyMat);
    group.add(body);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.0, 1.2), bodyMat);
    nose.position.set(0, -0.2, 2.6);
    group.add(nose);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 0.9), new THREE.MeshStandardMaterial({ color: 0x0b1a22, roughness: 0.1, metalness: 0.9 }));
    glass.position.set(0, 0.3, 2.5);
    group.add(glass);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.4, 3.4), bodyMat);
    tail.position.set(0, 0.3, -3.4);
    group.add(tail);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.8), dark);
    fin.position.set(0, 1.1, -4.2);
    group.add(fin);
    const rotor = new THREE.Mesh(new THREE.BoxGeometry(9, 0.06, 0.5), dark);
    rotor.position.set(0, 1.0, 0);
    group.add(rotor);
    const rotor2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 9), dark);
    rotor2.position.set(0, 1.0, 0);
    group.add(rotor2);
    for (const side of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 2.6), dark);
      skid.position.set(side * 1.1, -1.0, 0.2);
      group.add(skid);
    }
    const searchLight = new THREE.SpotLight(0xcfe6ff, 140, 160, 0.16, 0.55, 1.2);
    searchLight.position.set(0, -0.6, 2);
    const target = new THREE.Object3D();
    group.add(searchLight, target);
    searchLight.target = target;
    group.position.set(0, 55, 0);
    this.game.scene.add(group);
    this.heli = { group, rotor, rotor2, light: searchLight, target, angle: 0 };
  }

  update(dt) {
    const p = this.game.player;
    this.crimeCooldown = Math.max(0, this.crimeCooldown - dt);
    this.unitTimer += dt;
    if (this.wanted <= 0) {
      if (this.units.length || this.heli) this.clear(true);
      return;
    }
    this.lastKnown = { x: p.pos.x, z: p.pos.z };

    // sight check
    let seen = false;
    if (!p.dead) {
      for (const ped of this.game.peds.peds) {
        if (ped.dead || ped.faction !== 'cop') continue;
        const d = Math.hypot(ped.pos.x - p.pos.x, ped.pos.z - p.pos.z);
        if (d < 65 && !this.game.city.lineBlocked(ped.pos.x, ped.pos.z, p.pos.x, p.pos.z)) {
          seen = true;
          break;
        }
      }
      if (!seen) {
        for (const u of this.units) {
          if (u.car.destroyed) continue;
          const d = Math.hypot(u.car.pos.x - p.pos.x, u.car.pos.z - p.pos.z);
          if (d < 45 && !this.game.city.lineBlocked(u.car.pos.x, u.car.pos.z, p.pos.x, p.pos.z)) {
            seen = true;
            break;
          }
        }
      }
    }
    if (seen) {
      this.seenTimer = 4;
      this.searching = false;
      this.decayTimer = 0;
    } else {
      this.seenTimer -= dt;
      if (this.seenTimer <= 0) {
        this.searching = true;
        this.decayTimer += dt;
        const limit = 9 + this.wanted * 2.5;
        if (this.decayTimer > limit) {
          this.wanted = Math.max(0, this.wanted - 1);
          this.decayTimer = 0;
          this.game.toast(this.wanted > 0 ? 'Wanted level reduced' : 'You lost the police', 'good');
          if (this.wanted === 0) {
            this.clear(true);
            return;
          }
        }
      }
    }

    // spawn foot cops
    const copCount = this.game.peds.peds.filter((q) => q.faction === 'cop' && !q.dead).length;
    const desiredFoot = Math.min(this.maxFoot, 1 + this.wanted * 2);
    this.footSpawnTimer -= dt;
    if (copCount < desiredFoot && this.footSpawnTimer <= 0) {
      this.footSpawnTimer = 2.6;
      this._spawnFootCop();
    }

    // manage units
    const activeUnits = this.units.filter((u) => !u.car.occupied);
    this.carSpawnTimer -= dt;
    const desiredCars = Math.min(4, this.wanted + (this.wanted >= 3 ? 1 : 0));
    if (activeUnits.length < desiredCars && this.carSpawnTimer <= 0) {
      this.carSpawnTimer = 3.2;
      this._spawnUnit();
    }

    for (let i = this.units.length - 1; i >= 0; i--) {
      const u = this.units[i];
      const car = u.car;
      if (car.occupied) {
        this.units.splice(i, 1);
        continue;
      }
      if (car.destroyed) {
        this.units.splice(i, 1);
        continue;
      }
      if (u.parked) {
        car.update(dt, { throttle: 0, steer: 0, brake: true });
        continue;
      }
      if (u.deployed) {
        car.update(dt, { throttle: 0, steer: 0, brake: true });
        continue;
      }
      const dx = p.pos.x - car.pos.x;
      const dz = p.pos.z - car.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 340) {
        this.units.splice(i, 1);
        this.game.removeVehicle(car);
        continue;
      }
      const targetX = this.searching ? this.lastKnown.x : p.pos.x;
      const targetZ = this.searching ? this.lastKnown.z : p.pos.z;
      const desiredHeading = Math.atan2(targetX - car.pos.x, targetZ - car.pos.z);
      const diff = wrapAngle(desiredHeading - car.heading);

      if (!u.deployed && dist < 26 && this.game.city.lineBlocked(car.pos.x, car.pos.z, p.pos.x, p.pos.z) === false) {
        car.update(dt, { throttle: 0, steer: 0, brake: true });
        if (Math.abs(car.signedSpeed) < 3) this._deployUnit(u);
        continue;
      }

      // road-following pursuit when far, direct approach when close
      let steer;
      let throttle = 1;
      let brake = false;
      let aimX = targetX;
      let aimZ = targetZ;
      const canSee = !this.game.city.lineBlocked(car.pos.x, car.pos.z, p.pos.x, p.pos.z);
      if (dist > 55 || !canSee) {
        if (!car.tNode) {
          car.tNode = { i: clamp(Math.round((car.pos.x + HALF) / CELL), 1, GRID - 1), j: clamp(Math.round((car.pos.z + HALF) / CELL), 1, GRID - 1) };
          car.tDir = { x: 1, z: 0 };
        }
        const d = car.tDir;
        const right = { x: -d.z, z: d.x };
        const nodeX = -HALF + car.tNode.i * CELL;
        const nodeZ = -HALF + car.tNode.j * CELL;
        const laneX = nodeX + right.x * 4.7;
        const laneZ = nodeZ + right.z * 4.7;
        if (Math.hypot(laneX - car.pos.x, laneZ - car.pos.z) < 7.5) {
          const nd = this._nextPursuitDir(car, targetX, targetZ);
          car.tDir = nd;
          car.tNode = { i: car.tNode.i + nd.x, j: car.tNode.j + nd.z };
        }
        aimX = laneX;
        aimZ = laneZ;
        const aimDiff = wrapAngle(Math.atan2(aimX - car.pos.x, aimZ - car.pos.z) - car.heading);
        steer = clamp(aimDiff * 1.9, -1, 1);
        if (Math.abs(aimDiff) > 0.9) throttle = 0.35;
      } else {
        steer = clamp(diff * 1.9, -1, 1);
      }
      if (dist < 22) {
        throttle = 0;
        brake = true;
      } else if (dist < 34 && canSee) {
        throttle = Math.min(throttle, 0.4);
      }
      if (car.tStuck === undefined) car.tStuck = 0;
      if (u.reverse > 0) {
        u.reverse -= dt;
        throttle = -1;
        brake = false;
        steer = -steer;
      } else if (Math.abs(car.signedSpeed) < 1.2) {
        u.stuck += dt;
        if (u.stuck > 1.8) {
          u.stuck = 0;
          u.reverse = 1.2;
        }
      } else {
        u.stuck = 0;
      }
      car.update(dt, { throttle, steer, brake });
      car.sirenOn = true;
    }

    // roadblocks
    if (this.wanted >= 3) {
      this.roadblockTimer -= dt;
      if (this.roadblockTimer <= 0) {
        this.roadblockTimer = 26;
        this._spawnRoadblock();
      }
    }

    // helicopter
    if (this.wanted >= 4) {
      if (!this.heli) this._makeHeli();
      const h = this.heli;
      h.angle += dt * 0.32;
      const r = 62;
      const tx = p.pos.x + Math.cos(h.angle) * r;
      const tz = p.pos.z + Math.sin(h.angle) * r;
      h.group.position.x += (tx - h.group.position.x) * Math.min(1, dt * 1.6);
      h.group.position.z += (tz - h.group.position.z) * Math.min(1, dt * 1.6);
      h.group.position.y += (52 - h.group.position.y) * Math.min(1, dt * 1.5);
      h.group.lookAt(p.pos.x, 0, p.pos.z);
      h.rotor.rotation.y += dt * 40;
      h.rotor2.rotation.y += dt * 40;
      h.target.position.set(p.pos.x, 0, p.pos.z);
    } else if (this.heli) {
      this.heli.group.removeFromParent();
      this.heli = null;
    }

    // siren proximity
    this.sirenPoll -= dt;
    if (this.sirenPoll <= 0) {
      this.sirenPoll = 0.5;
      let nearest = 999;
      for (const u of this.units) {
        nearest = Math.min(nearest, Math.hypot(u.car.pos.x - p.pos.x, u.car.pos.z - p.pos.z));
      }
      for (const ped of this.game.peds.peds) {
        if (ped.faction === 'cop' && !ped.dead) nearest = Math.min(nearest, Math.hypot(ped.pos.x - p.pos.x, ped.pos.z - p.pos.z));
      }
      this.game.audio.setSiren(this.wanted > 0 && !this.searching, clamp(1 - nearest / 140, 0.05, 1));
    }

    this.game.hud?.setWanted(this.wanted, this.searching);
  }
}
