import * as THREE from 'three';
import { randomVehicleType } from '../entities/vehicle.js';
import { GRID, CELL, HALF, ROAD } from '../world/city.js';
import { clamp, rand, randInt, pick, wrapAngle } from '../core/util.js';

const LANE = 4.7;

export class TrafficSystem {
  constructor(game, count = 24) {
    this.game = game;
    this.cars = [];
    this.count = count;
    this.spawnTimer = 0;
    this.time = 0;
    this.nodePos = (i, j) => ({ x: -HALF + i * CELL, z: -HALF + j * CELL });
    for (let i = 0; i < count; i++) {
      this.spawnCar(this.game.player.pos.x, this.game.player.pos.z, 28, 150, true);
    }
  }

  lightGreen(i, j, dir) {
    const ns = Math.abs(dir.z) > 0.5;
    const phase = (this.game.time * 0.62 + i * 1.73 + j * 2.31) % 17;
    return ns ? phase < 7.4 : phase > 8.6 && phase < 16.1;
  }

  spawnCar(nearX = 0, nearZ = 0, minDist = 55, maxDist = 220, initial = false) {
    const city = this.game.city;
    for (let attempt = 0; attempt < 40; attempt++) {
      const i = randInt(1, GRID - 2);
      const j = randInt(1, GRID - 2);
      const dirs = [
        { x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }
      ].filter((d) => {
        const ni = i + d.x;
        const nj = j + d.z;
        return ni > 0 && ni < GRID && nj > 0 && nj < GRID;
      });
      if (!dirs.length) continue;
      const d = pick(dirs);
      const t = rand(0.2, 0.88);
      const right = { x: -d.z, z: d.x };
      const x = -HALF + i * CELL + d.x * CELL * t + right.x * LANE;
      const z = -HALF + j * CELL + d.z * CELL * t + right.z * LANE;
      const dist = Math.hypot(x - nearX, z - nearZ);
      if (dist > maxDist) continue;
      if (!initial && dist < minDist) continue;
      if (city.blocked(x, z, 2.2)) continue;
      let tooClose = false;
      for (const other of this.cars) {
        if (Math.hypot(other.pos.x - x, other.pos.z - z) < 11) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;
      const type = randomVehicleType();
      const v = this.game.spawnVehicle({
        type, x, z, heading: Math.atan2(d.x, d.z), traffic: true
      });
      v.tNode = { i: i + d.x, j: j + d.z };
      v.tDir = d;
      v.tDesired = 12.5;
      v.tStuck = 0;
      this.cars.push(v);
      return v;
    }
    return null;
  }

  pickNextDir(i, j, dir, car) {
    const options = [
      { x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }
    ].filter((d) => {
      if (d.x === -dir.x && d.z === -dir.z) return false;
      const ni = i + d.x;
      const nj = j + d.z;
      return ni > 0 && ni < GRID && nj > 0 && nj < GRID;
    });
    if (!options.length) return { x: -dir.x, z: -dir.z };
    const straight = options.find((d) => d.x === dir.x && d.z === dir.z);
    if (straight && Math.random() < 0.58) return straight;
    if (Math.random() < 0.5 && straight) return straight;
    return pick(options);
  }

  removeCar(car) {
    const idx = this.cars.indexOf(car);
    if (idx >= 0) this.cars.splice(idx, 1);
    this.game.removeVehicle(car);
  }

  update(dt) {
    this.time += dt;
    this.spawnTimer -= dt;
    const player = this.game.player;
    const px = player.pos.x;
    const pz = player.pos.z;

    if (this.spawnTimer <= 0) {
      this.spawnTimer = this.cars.length < this.count * 0.7 ? 0.45 : 0.8;
      if (this.cars.length < this.count) {
        this.spawnCar(px, pz, 38, 165);
        if (this.cars.length < this.count * 0.6) this.spawnCar(px, pz, 38, 165);
      }
    }

    for (let ci = this.cars.length - 1; ci >= 0; ci--) {
      const car = this.cars[ci];
      if (car.occupied) {
        this.cars.splice(ci, 1);
        continue;
      }
      if (car.destroyed) {
        if (Math.hypot(car.pos.x - px, car.pos.z - pz) > 120) {
          this.cars.splice(ci, 1);
          this.game.removeVehicle(car);
        }
        continue;
      }
      const distP = Math.hypot(car.pos.x - px, car.pos.z - pz);
      if (distP > 265) {
        this.cars.splice(ci, 1);
        this.game.removeVehicle(car);
        continue;
      }

      const node = this.nodePos(car.tNode.i, car.tNode.j);
      const d = car.tDir;
      const right = { x: -d.z, z: d.x };
      const tx = node.x + right.x * LANE;
      const tz = node.z + right.z * LANE;
      const toTarget = Math.hypot(tx - car.pos.x, tz - car.pos.z);
      const toNode = Math.hypot(node.x - car.pos.x, node.z - car.pos.z);

      if (toTarget < 5.5 || (toNode < 4 && toTarget < 9)) {
        const ni = car.tNode.i;
        const nj = car.tNode.j;
        const nd = this.pickNextDir(ni, nj, d, car);
        car.tDir = nd;
        car.tNode = { i: ni + nd.x, j: nj + nd.z };
      }

      const fwd = { x: Math.sin(car.heading), z: Math.cos(car.heading) };
      const diff = wrapAngle(Math.atan2(tx - car.pos.x, tz - car.pos.z) - car.heading);
      let steer = clamp(diff * 1.7, -1, 1);
      const speed = car.signedSpeed;

      let desired = 12.5 + Math.sin(ci * 2.1) * 1.2;
      if (car.spec.cls === 'Bus' || car.spec.cls === 'Truck') desired = 9.5;
      if (toNode < 34) desired = Math.min(desired, 8.2);
      if (Math.abs(diff) > 0.5) desired = Math.min(desired, 6);

      // traffic signal
      if (toNode > ROAD * 0.45 && toNode < 25 && !this.lightGreen(car.tNode.i, car.tNode.j, d)) {
        desired = 0;
      }

      // vehicle ahead
      let aheadGap = 999;
      let aheadSpeed = 0;
      const obstacles = this.cars;
      for (let k = 0; k < obstacles.length; k++) {
        const o = obstacles[k];
        if (o === car || o.destroyed) continue;
        const rx = o.pos.x - car.pos.x;
        const rz = o.pos.z - car.pos.z;
        const ahead = rx * fwd.x + rz * fwd.z;
        const side = Math.abs(rx * Math.cos(car.heading) - rz * Math.sin(car.heading));
        if (ahead > 0 && ahead < 15 && side < 2.6) {
          if (ahead < aheadGap) {
            aheadGap = ahead;
            aheadSpeed = Math.max(0, o.signedSpeed);
          }
        }
      }
      const pv = player.inVehicle;
      if (pv && pv !== car) {
        const rx = pv.pos.x - car.pos.x;
        const rz = pv.pos.z - car.pos.z;
        const ahead = rx * fwd.x + rz * fwd.z;
        const side = Math.abs(rx * Math.cos(car.heading) - rz * Math.sin(car.heading));
        if (ahead > 0 && ahead < 15 && side < 3.2 && ahead < aheadGap) {
          aheadGap = ahead;
          aheadSpeed = Math.max(0, pv.signedSpeed);
        }
      }
      if (aheadGap < 13) {
        desired = Math.min(desired, Math.max(0, aheadSpeed - 0.8));
        if (aheadGap < 6.5) desired = 0;
      }

      // simple pedestrian avoidance
      if (this.game.peds && (ci + Math.floor(this.time * 2)) % 3 === 0) {
        const ped = this.game.peds.pedAhead(car, fwd);
        if (ped) desired = Math.min(desired, 0);
      }

      let throttle = 0;
      let brake = false;
      if (desired < 0.6) {
        throttle = 0;
        brake = speed > 0.2;
        if (speed < 0.2) car.vx = car.vz = 0;
      } else if (speed < desired - 0.5) {
        throttle = 0.9;
      } else if (speed > desired + 0.6) {
        throttle = 0;
        brake = true;
      } else {
        throttle = 0.25;
      }

      // unstick
      if (speed < 0.6 && desired > 1) {
        car.tStuck = (car.tStuck || 0) + dt;
        if (car.tStuck > 3.5) {
          car.tStuck = 0;
          car.tReverse = 1.1;
        }
      } else {
        car.tStuck = 0;
      }
      if (car.tReverse > 0) {
        car.tReverse -= dt;
        throttle = -1;
        brake = false;
        steer = -steer;
      }

      car.update(dt, { throttle, steer, brake, handbrake: false });
    }
  }
}
