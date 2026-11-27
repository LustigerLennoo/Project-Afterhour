import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, damp, lerp, rand } from '../core/util.js';

export const SKIN_TONES = ['#f0c8a0', '#d9a878', '#b9825a', '#8d5a3b', '#6a422c', '#ebd0b4', '#a87450'];
export const CLOTHING_COLORS = [
  '#2b313b', '#6d2f33', '#2f4a5a', '#7b6a4c', '#3e5a3a', '#5a3b63', '#b8b2a4', '#1d2026',
  '#8f4a2b', '#40506b', '#6e7d8a', '#2f6b5e', '#a33838', '#d0b45a', '#3a3d44', '#e2e0d8'
];
export const HAIR_COLORS = ['#241a12', '#3a281a', '#513725', '#151313', '#6b5943', '#a08a68', '#8c3a2a'];

const capsuleCache = new Map();
const baseGeoms = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sphere: new THREE.SphereGeometry(1, 12, 10),
  capCyl: new THREE.CylinderGeometry(1, 1, 1, 10)
};

function capsule(radius, length) {
  const key = `${radius}-${length}`;
  if (!capsuleCache.has(key)) capsuleCache.set(key, new THREE.CapsuleGeometry(radius, length, 4, 8));
  return capsuleCache.get(key);
}

const material = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.78,
  metalness: 0.04
});

function tinted(geo, color) {
  const g = geo.clone();
  const n = g.attributes.position.count;
  const c = new THREE.Color(color);
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function piece(geo, color, opts = {}) {
  const g = tinted(geo, color);
  if (opts.scale) {
    const s = opts.scale;
    g.scale(s[0] ?? 1, s[1] ?? 1, s[2] ?? 1);
  }
  if (opts.rot) g.rotateX(opts.rot[0] || 0);
  if (opts.rot) g.rotateY(opts.rot[1] || 0);
  if (opts.rot) g.rotateZ(opts.rot[2] || 0);
  if (opts.pos) g.translate(opts.pos[0] || 0, opts.pos[1] || 0, opts.pos[2] || 0);
  return g;
}

export class CharacterRig {
  constructor(opts = {}) {
    const skin = opts.skin || SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)];
    const shirt = opts.shirt || CLOTHING_COLORS[Math.floor(Math.random() * CLOTHING_COLORS.length)];
    const jacket = opts.jacket || shirt;
    const pants = opts.pants || CLOTHING_COLORS[Math.floor(Math.random() * CLOTHING_COLORS.length)];
    const hair = opts.hair || HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)];
    const shoes = opts.shoes || '#1a1c20';
    const scale = opts.scale ?? rand(0.93, 1.06);
    this.opts = opts;
    this.colors = { skin, shirt: jacket, pants, hair, shoes };

    const group = new THREE.Group();
    this.group = group;
    const body = new THREE.Group();
    body.scale.setScalar(scale);
    this.body = body;
    group.add(body);

    const hips = new THREE.Group();
    hips.position.y = 0.9;
    body.add(hips);
    this.hips = hips;

    const staticParts = [];
    staticParts.push(piece(capsule(0.2, 0.34), jacket, { scale: [1.28, 1, 0.86], pos: [0, 0.28, 0] }));
    staticParts.push(piece(baseGeoms.box, opts.coat || shirt, { scale: [0.44, 0.1, 0.35], pos: [0, 0.55, 0] }));
    if (opts.belt !== false) {
      staticParts.push(piece(baseGeoms.box, opts.belt || '#191b1e', { scale: [0.5, 0.075, 0.34], pos: [0, 0.02, 0] }));
    }
    staticParts.push(piece(capsule(0.062, 0.06), skin, { pos: [0, 0.64, 0] }));
    staticParts.push(piece(baseGeoms.sphere, skin, { scale: [0.135, 0.155, 0.13], pos: [0, 0.8, 0] }));
    // ears
    staticParts.push(piece(baseGeoms.sphere, skin, { scale: [0.03, 0.05, 0.03], pos: [-0.135, 0.8, 0] }));
    staticParts.push(piece(baseGeoms.sphere, skin, { scale: [0.03, 0.05, 0.03], pos: [0.135, 0.8, 0] }));
    // eyes
    staticParts.push(piece(baseGeoms.box, '#16130f', { scale: [0.032, 0.016, 0.01], pos: [-0.05, 0.815, 0.128] }));
    staticParts.push(piece(baseGeoms.box, '#16130f', { scale: [0.032, 0.016, 0.01], pos: [0.05, 0.815, 0.128] }));
    // hair
    staticParts.push(piece(baseGeoms.sphere, hair, { scale: [0.145, 0.12, 0.142], pos: [0, 0.845, 0] }));
    if (opts.longHair) {
      staticParts.push(piece(baseGeoms.sphere, hair, { scale: [0.13, 0.15, 0.08], pos: [0, 0.72, -0.1] }));
    }
    if (opts.cap) {
      staticParts.push(piece(baseGeoms.capCyl, opts.cap, { scale: [0.152, 0.04, 0.152], pos: [0, 0.9, 0] }));
      staticParts.push(piece(baseGeoms.box, opts.cap, { scale: [0.2, 0.022, 0.16], pos: [0, 0.885, 0.15] }));
    }
    if (opts.hood) {
      staticParts.push(piece(baseGeoms.sphere, opts.hood, { scale: [0.165, 0.15, 0.16], pos: [0, 0.84, -0.01] }));
    }
    if (opts.bag) {
      staticParts.push(piece(baseGeoms.box, opts.bag, { scale: [0.3, 0.32, 0.15], pos: [0, 0.42, -0.22] }));
    }
    if (opts.vest) {
      staticParts.push(piece(baseGeoms.box, opts.vest, { scale: [0.46, 0.36, 0.36], pos: [0, 0.34, 0] }));
    }
    if (opts.badge) {
      staticParts.push(piece(baseGeoms.box, opts.badge, { scale: [0.09, 0.05, 0.01], pos: [0.2, 0.44, 0.17] }));
    }

    const staticMesh = new THREE.Mesh(mergeGeometries(staticParts), material);
    staticMesh.castShadow = true;
    staticMesh.receiveShadow = false;
    hips.add(staticMesh);
    this.staticMesh = staticMesh;

    // arms
    const armParts = [
      piece(capsule(0.062, 0.34), jacket, { pos: [0, -0.2, 0] }),
      piece(baseGeoms.sphere, skin, { scale: [0.065, 0.065, 0.065], pos: [0, -0.43, 0] })
    ];
    const armGeo = mergeGeometries(armParts);
    const makeArm = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.285, 0.52, 0);
      const mesh = new THREE.Mesh(armGeo, material);
      mesh.castShadow = true;
      pivot.add(mesh);
      hips.add(pivot);
      return pivot;
    };
    this.armL = makeArm(-1);
    this.armR = makeArm(1);

    // legs
    const legParts = [
      piece(capsule(0.086, 0.68), pants, { pos: [0, -0.36, 0] }),
      piece(baseGeoms.box, shoes, { scale: [0.15, 0.09, 0.27], pos: [0, -0.8, 0.04] })
    ];
    const legGeo = mergeGeometries(legParts);
    const makeLeg = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.115, 0, 0);
      const mesh = new THREE.Mesh(legGeo, material);
      mesh.castShadow = true;
      pivot.add(mesh);
      hips.add(pivot);
      return pivot;
    };
    this.legL = makeLeg(-1);
    this.legR = makeLeg(1);

    this.phase = Math.random() * 10;
    this.crouch = 0;
    this.aim = 0;
    this.dead = false;
    this.deathT = 0;
    this.hitT = 0;
    this.time = Math.random() * 5;
    this.speed = 0;
    this.material = material;
  }

  setPosition(x, z, y = 0) {
    this.group.position.set(x, y, z);
  }

  setHeading(yaw) {
    this.group.rotation.y = yaw;
  }

  hit() {
    this.hitT = 1;
  }

  update(dt, state = {}) {
    const speed = state.speed ?? this.speed;
    this.speed = speed;
    this.crouch = damp(this.crouch, state.crouch ? 1 : 0, 12, dt);
    this.aim = damp(this.aim, state.aim ? 1 : 0, 10, dt);
    this.time += dt;
    if (this.hitT > 0) this.hitT = Math.max(0, this.hitT - dt * 3.5);

    if (this.dead) {
      this.deathT = Math.min(1, this.deathT + dt * 2.4);
      const t = this.deathT;
      const ease = 1 - Math.pow(1 - t, 3);
      this.body.rotation.x = ease * (Math.PI / 2 - 0.08);
      this.body.position.y = -ease * 0.1;
      this.armL.rotation.z = -0.55 * ease;
      this.armR.rotation.z = 0.4 * ease;
      this.armL.rotation.x = -0.5 * ease;
      this.armR.rotation.x = -0.3 * ease;
      this.legL.rotation.x = -0.15 * ease;
      this.legR.rotation.x = 0.28 * ease;
      return;
    }

    const moving = speed > 0.25;
    const stride = clamp(speed / 6.5, 0, 1.4);
    this.phase += dt * (moving ? 4.2 + speed * 1.15 : 1.2);
    const swing = moving ? Math.sin(this.phase) * 0.68 * stride : 0;
    const swing2 = moving ? Math.sin(this.phase + Math.PI) * 0.68 * stride : 0;
    const crouch = this.crouch;
    const aim = this.aim;

    this.legL.rotation.x = lerp(swing, 0.55, crouch);
    this.legR.rotation.x = lerp(swing2, -0.2, crouch);
    this.legL.rotation.z = 0.02;
    this.legR.rotation.z = -0.02;

    this.armL.rotation.x = lerp(swing2 * 0.85, -1.3, aim);
    this.armR.rotation.x = lerp(swing * 0.85, -1.45, aim);
    this.armL.rotation.z = lerp(0.05, 0.34, aim);
    this.armR.rotation.z = lerp(-0.05, -0.2, aim);

    this.hips.position.y = 0.9 - crouch * 0.27 + (moving ? Math.abs(Math.sin(this.phase)) * 0.035 : Math.sin(this.time * 1.7) * 0.008);
    this.hips.rotation.y = aim * 0.16;
    this.hips.rotation.x = lerp(0.07 * stride * (moving ? 1 : 0), 0.22, crouch);

    if (this.hitT > 0) {
      const k = this.hitT;
      this.hips.rotation.x += Math.sin(k * 30) * 0.1 * k;
      this.hips.position.x = Math.sin(k * 26) * 0.03 * k;
    } else {
      this.hips.position.x = 0;
    }
  }

  dispose() {
    this.group.removeFromParent();
  }
}

export function createCharacter(opts) {
  return new CharacterRig(opts);
}
