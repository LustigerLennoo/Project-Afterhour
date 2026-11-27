import * as THREE from 'three';
import { rand } from '../core/util.js';

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / max(0.15, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    if (a < 0.008) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

class ParticleLayer {
  constructor(scene, max, additive) {
    this.max = max;
    this.items = [];
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max);
    this.alpha = new Float32Array(max);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.geo = geo;
    scene.add(this.points);
    this.cursor = 0;
  }

  emit(p) {
    let slot;
    if (this.items.length < this.max) {
      slot = this.items.length;
      this.items.push(p);
    } else {
      slot = this.cursor;
      this.cursor = (this.cursor + 1) % this.max;
      this.items[slot] = p;
    }
    this.pos[slot * 3] = p.x;
    this.pos[slot * 3 + 1] = p.y;
    this.pos[slot * 3 + 2] = p.z;
    this.col[slot * 3] = p.c.r;
    this.col[slot * 3 + 1] = p.c.g;
    this.col[slot * 3 + 2] = p.c.b;
    this.size[slot] = p.size;
    this.alpha[slot] = p.life / p.maxLife;
    return slot;
  }

  update(dt, gravity = 0) {
    for (let i = 0; i < this.items.length; i++) {
      const p = this.items[i];
      if (!p) continue;
      if (p.alpha <= 0) {
        this.alpha[i] = 0;
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        this.alpha[i] = 0;
        p.alpha = 0;
        continue;
      }
      p.vy -= (p.gravity ?? gravity) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vx *= 1 - (p.drag ?? 1.2) * dt;
      p.vz *= 1 - (p.drag ?? 1.2) * dt;
      if (p.floor && p.y < 0.05) {
        p.y = 0.05;
        p.vy *= -0.2;
        p.vx *= 0.6;
        p.vz *= 0.6;
      }
      this.pos[i * 3] = p.x;
      this.pos[i * 3 + 1] = p.y;
      this.pos[i * 3 + 2] = p.z;
      this.size[i] = p.size * (p.grow ? 1 + (1 - p.life / p.maxLife) * p.grow : 1);
      this.alpha[i] = Math.max(0, p.life / p.maxLife) * (p.alphaMul ?? 1);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
  }
}

export class Effects {
  constructor(scene, game) {
    this.scene = scene;
    this.game = game;
    this.glow = new ParticleLayer(scene, 900, true);
    this.smoke = new ParticleLayer(scene, 700, false);
    this.tracers = [];
    this.lights = [];
    this._makeTracers();
    this._makeLights();
    this.time = 0;
  }

  _makeTracers() {
    for (let i = 0; i < 14; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const mat = new THREE.LineBasicMaterial({
        color: 0xffd9a0,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      line.visible = false;
      line.renderOrder = 4;
      this.scene.add(line);
      this.tracers.push({ line, life: 0 });
    }
    this.tracerIdx = 0;
  }

  tracer(from, to, color = 0xffd9a0) {
    const t = this.tracers[this.tracerIdx++ % this.tracers.length];
    const pos = t.line.geometry.attributes.position;
    pos.setXYZ(0, from.x, from.y, from.z);
    pos.setXYZ(1, to.x, to.y, to.z);
    pos.needsUpdate = true;
    t.line.material.color.setHex(color);
    t.line.material.opacity = 0.85;
    t.line.visible = true;
    t.life = 0.09;
  }

  _makeLights() {
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xffa050, 0, 40, 2);
      l.visible = false;
      this.scene.add(l);
      this.lights.push({ light: l, life: 0, max: 1 });
    }
    this.lightIdx = 0;
  }

  flashLight(pos, color, intensity, range = 30, dur = 0.5) {
    const l = this.lights[this.lightIdx++ % this.lights.length];
    l.light.position.set(pos.x, pos.y + 1.5, pos.z);
    l.light.color.setHex(color);
    l.light.intensity = intensity;
    l.light.distance = range;
    l.light.visible = true;
    l.life = dur;
    l.max = dur;
  }

  emitPoints(layer, x, y, z, opts = {}) {
    layer.emit({
      x, y, z,
      vx: opts.vx ?? rand(-2, 2),
      vy: opts.vy ?? rand(0.5, 3),
      vz: opts.vz ?? rand(-2, 2),
      c: new THREE.Color(opts.color ?? 0xffffff),
      size: opts.size ?? 0.25,
      life: opts.life ?? 0.6,
      maxLife: opts.life ?? 0.6,
      gravity: opts.gravity,
      drag: opts.drag,
      grow: opts.grow,
      alphaMul: opts.alpha ?? 1,
      floor: opts.floor
    });
  }

  muzzle(pos, dir) {
    for (let i = 0; i < 5; i++) {
      this.emitPoints(this.glow, pos.x, pos.y, pos.z, {
        vx: dir.x * rand(1, 6) + rand(-0.8, 0.8),
        vy: dir.y * rand(1, 6) + rand(-0.5, 1.2),
        vz: dir.z * rand(1, 6) + rand(-0.8, 0.8),
        color: i < 2 ? 0xfff4cf : 0xffb347,
        size: rand(0.12, 0.32),
        life: rand(0.04, 0.12),
        gravity: 0,
        drag: 4
      });
    }
    this.flashLight(pos, 0xffb060, 9, 10, 0.09);
  }

  spark(x, y, z, normal) {
    for (let i = 0; i < 7; i++) {
      this.emitPoints(this.glow, x, y, z, {
        vx: (normal?.x ?? 0) * 3 + rand(-4, 4),
        vy: (normal?.y ?? 0.4) * 3 + rand(0.5, 5),
        vz: (normal?.z ?? 0) * 3 + rand(-4, 4),
        color: i % 3 === 0 ? 0xfff0b0 : 0xff9a3c,
        size: rand(0.07, 0.18),
        life: rand(0.2, 0.55),
        gravity: 16,
        drag: 0.5,
        floor: true
      });
    }
  }

  blood(x, y, z, dir) {
    for (let i = 0; i < 9; i++) {
      this.emitPoints(this.smoke, x, y, z, {
        vx: (dir?.x ?? 0) * 2 + rand(-2.5, 2.5),
        vy: rand(0.5, 3.5),
        vz: (dir?.z ?? 0) * 2 + rand(-2.5, 2.5),
        color: i % 2 ? 0x8f1414 : 0x5e0d0d,
        size: rand(0.1, 0.26),
        life: rand(0.35, 0.8),
        gravity: 13,
        drag: 1,
        floor: true,
        alpha: 0.9
      });
    }
  }

  impactDust(x, y, z) {
    for (let i = 0; i < 4; i++) {
      this.emitPoints(this.smoke, x, y, z, {
        vx: rand(-1.5, 1.5), vy: rand(0.2, 1.4), vz: rand(-1.5, 1.5),
        color: 0x9b958a, size: rand(0.25, 0.6), life: rand(0.4, 0.9),
        gravity: -0.2, drag: 2, grow: 1.2, alpha: 0.5
      });
    }
  }

  vehicleSmoke(pos, heavy = false) {
    this.emitPoints(this.smoke, pos.x + rand(-0.6, 0.6), pos.y + 0.9, pos.z + rand(-0.6, 0.6), {
      vx: rand(-0.5, 0.5), vy: rand(0.8, 2.2), vz: rand(-0.5, 0.5),
      color: heavy ? 0x2a2a2a : 0x6a6a6a,
      size: rand(0.5, 1.1), life: rand(1, 2.2), gravity: -0.4, drag: 0.7, grow: 2.4, alpha: 0.45
    });
    if (heavy) {
      this.emitPoints(this.glow, pos.x + rand(-0.4, 0.4), pos.y + 0.7, pos.z + rand(-0.4, 0.4), {
        vx: rand(-0.3, 0.3), vy: rand(1, 2.5), vz: rand(-0.3, 0.3),
        color: 0xff7a1e, size: rand(0.35, 0.8), life: rand(0.3, 0.7), gravity: -0.5, grow: 1.4
      });
    }
  }

  explosion(pos) {
    for (let i = 0; i < 40; i++) {
      this.emitPoints(this.glow, pos.x, pos.y + 0.8, pos.z, {
        vx: rand(-9, 9), vy: rand(1, 12), vz: rand(-9, 9),
        color: i % 3 === 0 ? 0xfff0c0 : i % 3 === 1 ? 0xff9a2e : 0xd8431a,
        size: rand(0.5, 1.8), life: rand(0.25, 0.8), gravity: 2, drag: 1.4, grow: 1.5
      });
    }
    for (let i = 0; i < 26; i++) {
      this.emitPoints(this.smoke, pos.x, pos.y + 1.2, pos.z, {
        vx: rand(-4, 4), vy: rand(1, 6), vz: rand(-4, 4),
        color: i % 4 ? 0x24211f : 0x4a4238,
        size: rand(1.5, 3.6), life: rand(1.6, 3.4), gravity: -1.2, drag: 0.8, grow: 2.6, alpha: 0.55
      });
    }
    this.flashLight(pos, 0xff8830, 120, 70, 0.7);
  }

  update(dt) {
    this.time += dt;
    this.glow.update(dt);
    this.smoke.update(dt, -0.6);
    for (const t of this.tracers) {
      if (t.life > 0) {
        t.life -= dt;
        t.line.material.opacity = Math.max(0, t.life / 0.09) * 0.8;
        if (t.life <= 0) t.line.visible = false;
      }
    }
    for (const l of this.lights) {
      if (l.life > 0) {
        l.life -= dt;
        l.light.intensity *= Math.max(0, 1 - dt * 6);
        if (l.life <= 0) {
          l.light.visible = false;
          l.light.intensity = 0;
        }
      }
    }
  }
}
