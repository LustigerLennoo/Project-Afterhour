import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp, wrapAngle } from '../core/util.js';

export const VEHICLE_SPECS = {
  sedan: {
    label: 'Sedan', maxSpeed: 36, accel: 12, brake: 24, grip: 7.6, steer: 2.1, mass: 1300, health: 900,
    width: 1.9, len: 4.7, height: 1.4, value: 18000, seats: 4, cls: 'Sedan'
  },
  sports: {
    label: 'Sports', maxSpeed: 51, accel: 19, brake: 29, grip: 8.8, steer: 2.45, mass: 1150, health: 700,
    width: 1.95, len: 4.5, height: 1.22, value: 96000, seats: 2, cls: 'Sports'
  },
  muscle: {
    label: 'Muscle', maxSpeed: 43, accel: 17, brake: 24, grip: 6.4, steer: 2.3, mass: 1450, health: 950,
    width: 2.02, len: 4.85, height: 1.35, value: 54000, seats: 2, cls: 'Muscle'
  },
  suv: {
    label: 'SUV', maxSpeed: 34, accel: 11.5, brake: 21, grip: 6.2, steer: 2.0, mass: 1900, health: 1250,
    width: 2.06, len: 4.95, height: 1.82, value: 46000, seats: 5, cls: 'SUV'
  },
  van: {
    label: 'Van', maxSpeed: 29, accel: 9, brake: 18, grip: 5.6, steer: 1.9, mass: 2100, health: 1350,
    width: 2.1, len: 5.4, height: 2.15, value: 32000, seats: 2, cls: 'Van'
  },
  truck: {
    label: 'Truck', maxSpeed: 27, accel: 7.5, brake: 16, grip: 5.1, steer: 1.7, mass: 3400, health: 1800,
    width: 2.35, len: 6.4, height: 2.6, value: 60000, seats: 2, cls: 'Truck'
  },
  bus: {
    label: 'Bus', maxSpeed: 23, accel: 5.5, brake: 14, grip: 5.0, steer: 1.4, mass: 5200, health: 2400,
    width: 2.5, len: 11, height: 3.0, value: 120000, seats: 20, cls: 'Bus'
  },
  police: {
    label: 'Police Cruiser', maxSpeed: 42, accel: 15.5, brake: 27, grip: 8.6, steer: 2.35, mass: 1500, health: 1100,
    width: 1.95, len: 4.8, height: 1.45, value: 0, seats: 4, cls: 'Emergency'
  },
  taxi: {
    label: 'Taxi', maxSpeed: 34, accel: 12, brake: 22, grip: 7.2, steer: 2.1, mass: 1350, health: 900,
    width: 1.9, len: 4.7, height: 1.42, value: 21000, seats: 4, cls: 'Sedan'
  },
  bike: {
    label: 'Motorcycle', maxSpeed: 45, accel: 21, brake: 27, grip: 9.2, steer: 2.7, mass: 260, health: 420,
    width: 0.78, len: 2.2, height: 1.3, value: 28000, seats: 1, cls: 'Motorcycle'
  }
};

const PAINTS = {
  sedan: ['#c8ccd2', '#1c2530', '#7d1f24', '#2b4b6b', '#e6e2d8', '#495055', '#5b6b5f', '#8b6f3d', '#3c2f4f'],
  sports: ['#d6452f', '#e6b33a', '#1f2a36', '#e8e8e6', '#22508a', '#57a05a', '#b04a8a', '#e0752c', '#25c0c8'],
  muscle: ['#a83a2c', '#2c3b2a', '#e0d9c4', '#1a1c20', '#5f3a7a', '#c07c24', '#38546e'],
  suv: ['#2c343d', '#d4d0c6', '#3f5141', '#6a4a35', '#1f2226', '#7c8791'],
  van: ['#d8d5cc', '#3a444c', '#8a3e33', '#2c4a5a', '#6b6f5f'],
  truck: ['#5e6b73', '#8c3a2c', '#b8b3a4', '#2f4550'],
  bus: ['#c9a23b', '#3c6f8f', '#b84a3a'],
  police: ['#e8e9ea'],
  taxi: ['#e3b62a'],
  bike: ['#1b1d21', '#b5342c', '#2e5e8c', '#d8d5cc']
};

const geoCache = new Map();
const glassMat = new THREE.MeshStandardMaterial({ color: 0x0c151d, roughness: 0.08, metalness: 0.85 });
const trimMat = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.55, metalness: 0.35 });
const tireMat = new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.93 });
const rimMat = new THREE.MeshStandardMaterial({ color: 0x8b9297, roughness: 0.28, metalness: 0.95 });
const headMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e4, emissive: 0xfff4d6, emissiveIntensity: 0.35, roughness: 0.2 });
const tailMatBase = () => new THREE.MeshStandardMaterial({ color: 0x8c1f1f, emissive: 0xff2a1c, emissiveIntensity: 0.25, roughness: 0.3 });

function extrudeProfile(points, width, bevel = 0.045) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 1,
    steps: 1,
    curveSegments: 2
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

const SEDAN_LOWER = [[-2.32, 0.34], [-2.35, 0.66], [-1.7, 0.74], [-1.02, 0.84], [1.0, 0.85], [1.86, 0.75], [2.3, 0.7], [2.33, 0.32]];
const SEDAN_CABIN = [[-0.98, 0.8], [-0.36, 1.27], [0.62, 1.29], [1.14, 0.82]];
const SPORT_LOWER = [[-2.25, 0.3], [-2.3, 0.55], [-1.5, 0.66], [-0.85, 0.76], [0.9, 0.77], [1.8, 0.68], [2.25, 0.6], [2.28, 0.28]];
const SPORT_CABIN = [[-0.85, 0.72], [-0.25, 1.12], [0.55, 1.14], [0.92, 0.74]];
const MUSCLE_LOWER = [[-2.4, 0.34], [-2.44, 0.7], [-1.5, 0.8], [-0.9, 0.9], [1.1, 0.9], [2.0, 0.8], [2.4, 0.72], [2.43, 0.32]];
const MUSCLE_CABIN = [[-1.0, 0.86], [-0.3, 1.32], [0.75, 1.33], [1.2, 0.88]];
const SUV_LOWER = [[-2.4, 0.38], [-2.44, 0.82], [-1.6, 0.9], [-1.2, 0.98], [1.2, 0.98], [1.9, 0.9], [2.42, 0.86], [2.44, 0.36]];

function withColor(geo, color) {
  const g = geo.clone();
  const count = g.attributes.position.count;
  const arr = new Float32Array(count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function buildCommon(type, paint, spec) {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);
  const paintMat = new THREE.MeshStandardMaterial({
    color: paint,
    roughness: type === 'sports' ? 0.24 : 0.34,
    metalness: 0.72
  });
  const darkPaint = new THREE.MeshStandardMaterial({ color: 0x191b1e, roughness: 0.45, metalness: 0.5 });

  const addDetail = (mesh) => {
    mesh.castShadow = true;
    bodyGroup.add(mesh);
    return mesh;
  };

  let bodyGeo;
  let cabinGeo;
  if (type === 'suv') {
    bodyGeo = extrudeProfile(SUV_LOWER, spec.width * 0.96);
    cabinGeo = extrudeProfile([[-1.22, 0.94], [-1.1, 1.62], [1.02, 1.64], [1.16, 0.96]], spec.width * 0.88);
    addDetail(new THREE.Mesh(bodyGeo, paintMat));
    addDetail(new THREE.Mesh(cabinGeo, glassMat));
    const roof = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.8, 0.1, 2.0), paintMat));
    roof.position.set(0, 1.63, -0.05);
    const rack = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.7, 0.08, 0.1), trimMat));
    rack.position.set(0, 1.7, -0.9);
    const rack2 = rack.clone();
    rack2.position.z = 0.85;
    bodyGroup.add(rack2);
  } else if (type === 'van') {
    const body = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width, 1.45, spec.len * 0.94), paintMat));
    body.position.y = 1.12;
    const lower = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 1.01, 0.42, spec.len * 0.95), trimMat));
    lower.position.y = 0.5;
    const glass = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.9, 0.52, 0.06), glassMat));
    glass.position.set(0, 1.48, spec.len * 0.47 - 0.04);
    const sideGlass = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.99, 0.45, 1.3), glassMat));
    sideGlass.position.set(0, 1.45, 0.9);
    const windshield = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.96, 0.85, 0.08), glassMat));
    windshield.position.set(0, 1.2, spec.len * 0.47 - 0.02);
    windshield.rotation.x = 0.18;
  } else if (type === 'truck') {
    const chassis = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.92, 0.28, spec.len), trimMat));
    chassis.position.y = 0.52;
    const cab = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width, 1.9, 2.3), paintMat));
    cab.position.set(0, 1.5, spec.len / 2 - 1.25);
    const glass = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.92, 0.75, 0.08), glassMat));
    glass.position.set(0, 1.85, spec.len / 2 - 0.12);
    const cargo = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 1.02, 2.3, spec.len * 0.62), new THREE.MeshStandardMaterial({ color: 0xb9b6ac, roughness: 0.8, metalness: 0.15 })));
    cargo.position.set(0, 1.72, -spec.len * 0.17);
  } else if (type === 'bus') {
    const body = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width, spec.height * 0.9, spec.len), paintMat));
    body.position.y = 1.6;
    const roof = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 1.01, 0.28, spec.len), new THREE.MeshStandardMaterial({ color: 0xe4e1d6, roughness: 0.6 })));
    roof.position.y = 2.98;
    const windows = [];
    const winGeo = new THREE.BoxGeometry(0.06, 0.62, 1.0);
    for (let i = 0; i < 8; i++) {
      for (const side of [-1, 1]) {
        const w = winGeo.clone();
        w.translate(side * (spec.width / 2 + 0.01), 2.05, -3.6 + i * 1.02);
        windows.push(w);
      }
    }
    addDetail(new THREE.Mesh(mergeGeometries(windows), glassMat));
    const front = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.9, 1.0, 0.08), glassMat));
    front.position.set(0, 2.0, spec.len / 2 + 0.01);
  } else if (type === 'bike') {
    const frame = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 1.45), paintMat));
    frame.position.y = 0.72;
    const tank = addDetail(new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), paintMat));
    tank.scale.set(0.9, 0.75, 1.3);
    tank.position.set(0, 0.94, 0.1);
    const seat = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.72), trimMat));
    seat.position.set(0, 0.96, -0.55);
    const bars = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.06), trimMat));
    bars.position.set(0, 1.16, 0.6);
    const fork = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), rimMat));
    fork.position.set(0, 0.72, 0.78);
    fork.rotation.x = 0.25;
    // rider silhouette
    const riderMat = new THREE.MeshStandardMaterial({ color: 0x24282e, roughness: 0.8 });
    const torso = addDetail(new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.38, 4, 8), riderMat));
    torso.position.set(0, 1.32, -0.25);
    torso.rotation.x = 0.35;
    const helmet = addDetail(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.25, metalness: 0.5 })));
    helmet.position.set(0, 1.72, -0.08);
    const legGeo = new THREE.BoxGeometry(0.14, 0.6, 0.16);
    for (const side of [-1, 1]) {
      const leg = addDetail(new THREE.Mesh(legGeo, riderMat));
      leg.position.set(side * 0.28, 0.66, -0.18);
      leg.rotation.x = 0.4;
    }
  } else {
    let lower;
    let cabin;
    let cabinW = 0.86;
    let wheelZ = [1.45, -1.42];
    let wheelR = 0.37;
    if (type === 'sports') {
      lower = SPORT_LOWER;
      cabin = SPORT_CABIN;
      wheelZ = [1.38, -1.36];
      wheelR = 0.35;
    } else if (type === 'muscle') {
      lower = MUSCLE_LOWER;
      cabin = MUSCLE_CABIN;
      wheelZ = [1.5, -1.5];
      wheelR = 0.38;
    } else {
      lower = SEDAN_LOWER;
      cabin = SEDAN_CABIN;
      wheelZ = [1.45, -1.42];
      wheelR = 0.37;
    }
    bodyGeo = extrudeProfile(lower, spec.width * 0.98);
    cabinGeo = extrudeProfile(cabin, spec.width * cabinW);
    addDetail(new THREE.Mesh(bodyGeo, paintMat));
    addDetail(new THREE.Mesh(cabinGeo, glassMat));
    const roof = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.8, 0.075, 1.02), paintMat));
    roof.position.set(0, 1.3, -0.13);

    // bumpers + grille
    const bumperF = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.94, 0.2, 0.18), trimMat));
    bumperF.position.set(0, 0.42, spec.len / 2 - 0.02);
    const bumperR = bumperF.clone();
    bumperR.position.z = -spec.len / 2 + 0.02;
    bodyGroup.add(bumperR);
    const grille = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.55, 0.16, 0.06), trimMat));
    grille.position.set(0, 0.62, spec.len / 2 + 0.015);

    // mirrors
    for (const side of [-1, 1]) {
      const mirror = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.12), paintMat));
      mirror.position.set(side * (spec.width / 2 + 0.07), 0.98, 0.72);
    }

    if (type === 'sports') {
      const spoiler = addDetail(new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.82, 0.05, 0.34), trimMat));
      spoiler.position.set(0, 1.06, -1.94);
      const s1 = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.1), trimMat));
      s1.position.set(-0.6, 0.95, -1.94);
      const s2 = s1.clone();
      s2.position.x = 0.6;
      bodyGroup.add(s2);
    }
    if (type === 'police') {
      const doorL = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.5, 1.3), new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.4, metalness: 0.5 })));
      doorL.position.set(-spec.width / 2 - 0.01, 0.62, 0.05);
      const doorR = doorL.clone();
      doorR.position.x = spec.width / 2 + 0.01;
      bodyGroup.add(doorR);
      const lightbar = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.62, 0.08, 0.26), trimMat);
      lightbar.add(base);
      this.sirenRed = new THREE.MeshStandardMaterial({ color: 0x8a1010, emissive: 0xff1a1a, emissiveIntensity: 0 });
      this.sirenBlue = new THREE.MeshStandardMaterial({ color: 0x0f2a8a, emissive: 0x2a6bff, emissiveIntensity: 0 });
      const r = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.26, 0.14, 0.24), this.sirenRed);
      r.position.x = -spec.width * 0.18;
      const b = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.26, 0.14, 0.24), this.sirenBlue);
      b.position.x = spec.width * 0.18;
      lightbar.add(r, b);
      lightbar.position.set(0, 1.4, -0.1);
      bodyGroup.add(lightbar);
      this.lightbar = lightbar;
    }
    if (type === 'taxi') {
      const sign = addDetail(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.16, 0.24), new THREE.MeshStandardMaterial({ color: 0xf2efe2, emissive: 0xffd88a, emissiveIntensity: 0.8 })));
      sign.position.set(0, 1.42, -0.1);
    }

    this._wheelSpec = { z: wheelZ, r: wheelR };
  }

  // wheels
  if (!this._wheelSpec) {
    const zs = type === 'bike' ? [0.78, -0.78] : type === 'bus' ? [3.6, -3.0] : type === 'truck' ? [2.1, -2.0] : [spec.len / 2 - 0.85, -spec.len / 2 + 0.9];
    this._wheelSpec = { z: zs, r: type === 'bus' ? 0.52 : type === 'truck' ? 0.5 : type === 'bike' ? 0.34 : 0.37 };
  }
  const wr = this._wheelSpec.r;
  const wheelGeos = [];
  const tireGeo = new THREE.CylinderGeometry(wr, wr, type === 'bike' ? 0.16 : 0.26, 14);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(wr * 0.55, wr * 0.55, type === 'bike' ? 0.17 : 0.27, 8);
  rimGeo.rotateZ(Math.PI / 2);
  for (const z of this._wheelSpec.z) {
    for (const side of [-1, 1]) {
      const x = side * (spec.width / 2 - (type === 'bike' ? 0.0 : 0.06));
      const tg = tireGeo.clone();
      tg.translate(x, wr, z);
      wheelGeos.push(withColor(tg, '#141518'));
      const rg = rimGeo.clone();
      rg.translate(x, wr, z);
      wheelGeos.push(withColor(rg, '#8b9297'));
    }
  }
  const wheelsMesh = new THREE.Mesh(mergeGeometries(wheelGeos), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.35 }));
  wheelsMesh.castShadow = true;
  group.add(wheelsMesh);
  this.wheels = wheelsMesh;

  // lights
  const lightGeo = new THREE.BoxGeometry(0.36, 0.14, 0.05);
  const headParts = [];
  const tailParts = [];
  const hy = type === 'bus' ? 0.9 : type === 'truck' ? 0.8 : 0.62;
  const hz = spec.len / 2 - 0.01;
  for (const side of [-1, 1]) {
    const hg = lightGeo.clone();
    hg.translate(side * spec.width * 0.32, hy, hz);
    headParts.push(hg);
    const tg = lightGeo.clone();
    tg.scale(0.9, 0.85, 1);
    tg.translate(side * spec.width * 0.34, hy + 0.03, -hz);
    tailParts.push(tg);
  }
  const heads = new THREE.Mesh(mergeGeometries(headParts), headMat);
  const tailMaterial = tailMatBase();
  const tails = new THREE.Mesh(mergeGeometries(tailParts), tailMaterial);
  group.add(heads, tails);
  this.headMat = headMat;
  this.tailMat = tailMaterial;
  this.bodyGroup = bodyGroup;
  this.paintMat = paintMat;
  this.group = group;
  return group;
}

export class Vehicle {
  constructor(game, opts = {}) {
    this.game = game;
    this.city = game.city;
    this.type = opts.type || 'sedan';
    this.spec = VEHICLE_SPECS[this.type] || VEHICLE_SPECS.sedan;
    this.color = opts.color || PAINTS[this.type]?.[Math.floor(Math.random() * (PAINTS[this.type]?.length || 1))] || '#c8ccd2';
    this.isPolice = this.type === 'police';
    this.isTaxi = this.type === 'taxi';
    this.pos = new THREE.Vector3(opts.x || 0, 0, opts.z || 0);
    this.heading = opts.heading || 0;
    this.vx = 0;
    this.vz = 0;
    this.steerInput = 0;
    this.throttle = 0;
    this.brake = false;
    this.handbrake = false;
    this.health = this.spec.health;
    this.maxHealth = this.spec.health;
    this.destroyed = false;
    this.driver = null;
    this.aiDriver = !!opts.ai;
    this.isTraffic = !!opts.traffic;
    this.copCar = !!opts.cop;
    this.parked = opts.parked ?? false;
    this.occupied = false;
    this.lastImpact = 0;
    this.smokeTimer = 0;
    this.sirenPhase = Math.random() * 10;
    this.sirenOn = false;
    this.lightsOn = false;
    this.name = this.spec.label;
    this.kmh = 0;
    this.target = null;
    this.aiState = 'drive';
    this.stuckT = 0;
    this.reverseT = 0;
    this.lane = opts.lane || 0;
    this.node = opts.node || null;
    this.dir = opts.dir || { x: 0, z: 1 };
    this.lightHold = 0;

    const mesh = buildCommon.call(this, this.type, this.color, this.spec);
    this.mesh = mesh;
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.heading;
    let shadowBudget = 2;
    this.mesh.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = shadowBudget-- > 0;
        o.receiveShadow = false;
      }
    });
    if (game.scene) game.scene.add(mesh);
    if (opts.scale) this.mesh.scale.setScalar(opts.scale);
    this.radius = this.spec.width * 0.52;
  }

  get forward() {
    return { x: Math.sin(this.heading), z: Math.cos(this.heading) };
  }

  get speed() {
    return Math.hypot(this.vx, this.vz);
  }

  get signedSpeed() {
    const f = this.forward;
    return this.vx * f.x + this.vz * f.z;
  }

  place(x, z, heading = this.heading) {
    this.pos.set(x, 0, z);
    this.heading = heading;
    this.vx = 0;
    this.vz = 0;
    this.sync();
  }

  sync() {
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.heading;
    const s = this.signedSpeed;
    this.kmh = Math.round(Math.abs(s) * 3.6);
    if (!this.destroyed) {
      const roll = clamp(-this.steerInput * Math.min(Math.abs(s) / this.spec.maxSpeed, 1) * 0.07, -0.09, 0.09);
      const pitch = clamp(-this.throttle * 0.015 + (this.brake ? 0.02 : 0), -0.04, 0.04);
      this.bodyGroup.rotation.z = lerp(this.bodyGroup.rotation.z, roll, 0.15);
      this.bodyGroup.rotation.x = lerp(this.bodyGroup.rotation.x, pitch, 0.15);
      if (this.type === 'bike') {
        this.mesh.rotation.z = lerp(this.mesh.rotation.z, -this.steerInput * Math.min(Math.abs(s) / 30, 1) * 0.35, 0.12);
      }
    }
  }

  toggleSiren(on = !this.sirenOn) {
    this.sirenOn = on;
    if (!on) {
      if (this.sirenRed) this.sirenRed.emissiveIntensity = 0;
      if (this.sirenBlue) this.sirenBlue.emissiveIntensity = 0;
    }
  }

  setLights(on) {
    this.lightsOn = on;
    if (this.headMat) this.headMat.emissiveIntensity = on ? 1.6 : 0.1;
  }

  update(dt, controls = {}) {
    const spec = this.spec;
    if (this.destroyed) {
      this.vx *= 0.96;
      this.vz *= 0.96;
      this.pos.x += this.vx * dt;
      this.pos.z += this.vz * dt;
      this.sync();
      return;
    }
    const throttle = clamp(controls.throttle ?? this.throttle, -1, 1);
    const steer = clamp(controls.steer ?? 0, -1, 1);
    const brake = controls.brake ?? this.brake;
    const handbrake = controls.handbrake ?? this.handbrake;
    this.throttle = throttle;
    this.steerInput = lerp(this.steerInput, steer, 1 - Math.exp(-12 * dt));

    const f = this.forward;
    const right = { x: Math.cos(this.heading), z: -Math.sin(this.heading) };
    let vLong = this.vx * f.x + this.vz * f.z;
    let vLat = this.vx * right.x + this.vz * right.z;

    // engine
    const limit = spec.maxSpeed * (1 - this.damagePenalty());
    if (throttle > 0.01) {
      const power = spec.accel * throttle;
      vLong += power * dt * (1 - clamp(vLong / (limit * 1.05), 0, 1) * 0.72);
    } else if (throttle < -0.01) {
      if (vLong > 0.6) vLong += spec.brake * throttle * dt;
      else vLong += spec.accel * 0.55 * throttle * dt;
      vLong = Math.max(vLong, -11);
    }
    if (brake) {
      if (vLong > 0.2) vLong -= spec.brake * dt;
      else if (vLong > -11) vLong -= spec.accel * 0.5 * dt;
    }
    // drag + rolling resistance
    const drag = 0.22 + (handbrake ? 1.1 : 0);
    vLong *= 1 - drag * dt;
    vLong -= Math.sign(vLong) * Math.min(Math.abs(vLong), (handbrake ? 7 : 1.4) * dt);
    if (Math.abs(vLong) < 0.035 && !throttle) vLong = 0;

    // lateral grip
    const grip = handbrake ? spec.grip * 0.22 : spec.grip * (1 - this.damagePenalty() * 0.6);
    vLat *= Math.exp(-grip * dt);

    // steering
    const speedAbs = Math.abs(vLong);
    const speedFactor = clamp(speedAbs / 6, 0, 1);
    const turnRate = this.steerInput * spec.steer * speedFactor * (0.35 + 0.65 * clamp(6 / Math.max(speedAbs, 1), 0.4, 1.2));
    this.heading = wrapAngle(this.heading + turnRate * dt * (vLong < -0.6 ? -1 : 1) * 1.35);

    // reconstruct velocity in new basis, then apply grip toward new heading
    const f2 = this.forward;
    const r2 = { x: Math.cos(this.heading), z: -Math.sin(this.heading) };
    let nLong = vLong;
    let nLat = vLat;
    this.vx = f2.x * nLong + r2.x * nLat;
    this.vz = f2.z * nLong + r2.z * nLat;

    // world motion
    this.pos.x += this.vx * dt;
    this.pos.z += this.vz * dt;

    // collisions with buildings (two circles)
    let impact = 0;
    const half = spec.len * 0.3;
    for (const sign of [1, -1]) {
      const off = half * sign;
      const px = this.pos.x + f2.x * off;
      const pz = this.pos.z + f2.z * off;
      const beforeX = px;
      const beforeZ = pz;
      const tmp = { x: px, z: pz };
      const hit = this.city.resolveCircle(tmp, this.radius);
      if (hit.hit) {
        const pushX = tmp.x - beforeX;
        const pushZ = tmp.z - beforeZ;
        this.pos.x += pushX;
        this.pos.z += pushZ;
        const n = Math.hypot(pushX, pushZ);
        if (n > 1e-5) {
          const nx = pushX / n;
          const nz = pushZ / n;
          const vn = this.vx * nx + this.vz * nz;
          if (vn < 0) {
            impact = Math.max(impact, -vn);
            this.vx -= nx * vn * 1.45;
            this.vz -= nz * vn * 1.45;
            this.vx *= 0.86;
            this.vz *= 0.86;
          }
        }
      }
    }

    // world bounds
    const b = this.city.bounds;
    if (this.pos.x < b.min || this.pos.x > b.max || this.pos.z < b.min || this.pos.z > b.max) {
      this.pos.x = clamp(this.pos.x, b.min, b.max);
      this.pos.z = clamp(this.pos.z, b.min, b.max);
      this.vx *= -0.3;
      this.vz *= -0.3;
      impact = Math.max(impact, 4);
    }

    if (impact > 1.5) {
      this.lastImpact = impact;
      const dmg = impact * (this.spec.mass / 1300) * 5.5;
      this.takeDamage(dmg, null, true);
      if (this.driver && this.driver.isPlayer) {
        this.game.audio.carHit(impact / 10);
        this.game.cameraShake = Math.min(0.7, (this.game.cameraShake || 0) + impact * 0.02);
      }
    }

    // lights
    if (this.sirenOn && this.sirenRed) {
      this.sirenPhase += dt * 9;
      const a = Math.sin(this.sirenPhase);
      this.sirenRed.emissiveIntensity = a > 0 ? 4.2 : 0;
      this.sirenBlue.emissiveIntensity = a > 0 ? 0 : 4.2;
    }
    if (this.tailMat) this.tailMat.emissiveIntensity = brake || this.throttle < -0.1 ? 2.6 : 0.25;

    this.sync();
  }

  damagePenalty() {
    return clamp(1 - this.health / this.maxHealth, 0, 1) * 0.28;
  }

  takeDamage(amount, source, collision = false) {
    if (this.destroyed) return;
    this.health -= amount;
    if (this.health <= 0) {
      this.health = 0;
      this.destroyed = true;
      this.game.onVehicleDestroyed?.(this);
    }
  }

  repair() {
    this.health = this.maxHealth;
    this.destroyed = false;
    this.mesh.visible = true;
    if (this.bodyGroup) {
      this.bodyGroup.rotation.set(0, 0, 0);
      this.bodyGroup.scale.setScalar(1);
    }
  }

  destroyMesh() {
    this.mesh.removeFromParent();
    this.mesh.traverse((o) => {
      if (o.isMesh && o.geometry && !geoCache.has(o.geometry)) {
        o.geometry.dispose?.();
      }
    });
  }

  /** nearest free door position */
  exitPoint() {
    const right = { x: Math.cos(this.heading), z: -Math.sin(this.heading) };
    const f = this.forward;
    for (const [side, along] of [[1, 0.1], [-1, 0.1], [1, -0.6], [-1, -0.6]]) {
      const x = this.pos.x + right.x * (this.spec.width / 2 + 0.85) * side - f.x * along;
      const z = this.pos.z + right.z * (this.spec.width / 2 + 0.85) * side - f.z * along;
      if (!this.city.blocked(x, z, 0.45)) return { x, z };
    }
    return { x: this.pos.x, z: this.pos.z + 2 };
  }
}

export function randomVehicleType() {
  const r = Math.random();
  if (r < 0.46) return 'sedan';
  if (r < 0.58) return 'suv';
  if (r < 0.68) return 'taxi';
  if (r < 0.76) return 'muscle';
  if (r < 0.82) return 'van';
  if (r < 0.86) return 'truck';
  if (r < 0.9) return 'sports';
  if (r < 0.94) return 'bus';
  return 'sedan';
}
