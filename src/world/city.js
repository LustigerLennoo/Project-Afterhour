import * as THREE from 'three';
import { clamp, rand, pick, mulberry32 } from '../core/util.js';

export const GRID = 13;
export const BLOCK = 84;
export const ROAD = 20;
export const CELL = BLOCK + ROAD;
export const SIZE = GRID * CELL;
export const HALF = SIZE / 2;
export const GROUND_EXT = SIZE + 260;
export const GHALF = GROUND_EXT / 2;

export const DISTRICT_INFO = {
  downtown: { name: 'FINANCIAL DISTRICT', short: 'DOWNTOWN' },
  commercial: { name: 'MIDTOWN', short: 'MIDTOWN' },
  residential: { name: 'PALMER HEIGHTS', short: 'PALMER HEIGHTS' },
  industrial: { name: 'KESTREL YARDS', short: 'KESTREL YARDS' },
  port: { name: 'DOCKSIDE', short: 'DOCKSIDE' },
  beach: { name: 'CORAL STRAND', short: 'CORAL STRAND' },
  park: { name: 'VERDANT PARK', short: 'VERDANT PARK' },
  outside: { name: 'NOVARA BAY', short: 'NOVARA BAY' }
};

const PALETTES = {
  downtown: ['#5f7b8f', '#6d8ba0', '#4b6274', '#7d94a4', '#566f83', '#8aa0ad', '#3f5567', '#71828c'],
  commercial: ['#8a7c6b', '#9c8f80', '#6d6a64', '#a3978a', '#797f83', '#8b8378', '#5f6469'],
  residential: ['#c6b294', '#b39a7c', '#a68e76', '#d3c1a6', '#9c8d7c', '#baa88f', '#e0d3bd', '#8f8272'],
  industrial: ['#77797a', '#888a86', '#656a6c', '#92908a', '#5c6163', '#7c7f7a'],
  port: ['#70767c', '#626a70', '#7b8085', '#586066'],
  beach: ['#d8ccba', '#c6b7a3', '#e3d9ca', '#bdab97', '#cfc2b0', '#e8e0d3'],
  park: ['#9b8f7d']
};

const LOT_COLORS = {
  downtown: '#6c7075',
  commercial: '#6f716f',
  residential: '#46543d',
  industrial: '#4f5355',
  port: '#55595b',
  beach: '#c3b393',
  park: '#4a6340'
};

const SIDEWALK = '#8d8f8c';

const BUILDING_VERT = /* glsl */ `
  attribute vec3 aDims;
  attribute vec3 aColor;
  attribute float aSeed;
  varying vec3 vLocal;
  varying vec3 vNrm;
  varying vec3 vWpos;
  varying vec3 vColor;
  varying vec3 vDims;
  varying float vSeed;
  void main() {
    vLocal = position * aDims;
    vColor = aColor;
    vDims = aDims;
    vSeed = aSeed;
    vNrm = normalize(mat3(instanceMatrix) * normal);
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWpos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const BUILDING_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform vec3 uSkyColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNight;
  uniform float uWet;
  uniform float uTime;
  varying vec3 vLocal;
  varying vec3 vNrm;
  varying vec3 vWpos;
  varying vec3 vColor;
  varying vec3 vDims;
  varying float vSeed;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 n = normalize(vNrm);
    vec3 base = vColor;
    vec3 col;
    vec3 emissive = vec3(0.0);
    float roughness = 0.82;

    if (n.y > 0.55) {
      float g = hash21(floor(vWpos.xz * 0.35));
      base *= 0.55 + g * 0.28;
      col = base * (uAmbient * 1.05 + uSunColor * max(uSunDir.y, 0.0) * 0.7);
      // roof trim / vents
      float edge = smoothstep(0.42, 0.5, max(abs(vLocal.x) / max(vDims.x * 0.5, 0.001), abs(vLocal.z) / max(vDims.z * 0.5, 0.001)));
      col += base * edge * 0.18;
    } else {
      float isX = step(0.5, abs(n.x));
      float hcoord = mix(vLocal.x, vLocal.z, isX);
      float width = mix(vDims.x, vDims.z, isX);
      float u = hcoord + width * 0.5;
      float y = vLocal.y + vDims.y * 0.5;

      // per-face glass variation
      float faceSeed = hash21(floor(vec2(u * 0.5, vWpos.x + vWpos.z)));
      vec3 glass = mix(base, uSkyColor, 0.55) * 0.72;
      glass = mix(glass, vec3(0.05, 0.10, 0.14), 0.35);

      float cw = 3.1;
      float ch = 3.6;
      vec2 cell = floor(vec2(u / cw, y / ch));
      vec2 f = fract(vec2(u / cw, y / ch));
      float wx = smoothstep(0.11, 0.19, f.x) * (1.0 - smoothstep(0.81, 0.89, f.x));
      float wy = smoothstep(0.2, 0.28, f.y) * (1.0 - smoothstep(0.74, 0.82, f.y));
      float win = wx * wy;
      if (y < 3.4) win *= smoothstep(1.3, 2.4, y);
      if (y > vDims.y - 2.4) win = 0.0;

      float r = hash21(cell + vSeed * 31.7);
      float lit = step(0.52, r);
      float flick = 0.82 + 0.18 * sin(uTime * 1.7 + r * 47.0 + vSeed * 9.0);
      float warm = hash21(cell + 7.1 + vSeed);
      vec3 litCol = mix(vec3(1.0, 0.72, 0.40), vec3(0.72, 0.86, 1.0), step(0.7, warm));
      emissive += litCol * win * lit * uNight * (1.5 + warm * 0.9) * flick;

      base = mix(base, glass, win * 0.9);
      float diff = max(dot(n, uSunDir), 0.0);
      float ao = mix(0.55, 1.0, smoothstep(0.0, 14.0, y));
      col = base * (uAmbient * ao + uSunColor * diff * 0.9);

      // specular glints on glass
      vec3 viewDir = normalize(cameraPosition - vWpos);
      vec3 h = normalize(uSunDir + viewDir);
      float spec = pow(max(dot(n, h), 0.0), 48.0);
      col += uSunColor * spec * (0.12 + win * 1.1);
      // sky reflection on glass
      col += uSkyColor * win * 0.16;
      // wet streaks
      col *= 1.0 - uWet * 0.18 * smoothstep(0.3, 0.9, 1.0 - abs(n.y));
      roughness = mix(0.9, 0.12, win);
      col += uSunColor * pow(max(dot(n, normalize(vec3(-uSunDir.x, 0.28, -uSunDir.z))), 0.0), 6.0) * win * 0.05;
    }

    float depth = length(cameraPosition - vWpos);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
    col = mix(col, uFogColor, clamp(fog, 0.0, 0.94));
    gl_FragColor = vec4(col + emissive, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const WATER_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vWpos;
  varying vec3 vNrm;
  void main() {
    vec3 p = position;
    float w1 = sin(p.x * 0.035 + uTime * 0.8) * 0.22;
    float w2 = sin(p.z * 0.052 - uTime * 0.65) * 0.18;
    float w3 = sin((p.x + p.z) * 0.09 + uTime * 1.25) * 0.08;
    p.y += w1 + w2 + w3;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWpos = wp.xyz;
    vNrm = normalize(mat3(modelMatrix) * vec3(
      -cos(p.x * 0.035 + uTime * 0.8) * 0.035 * 0.22 * 3.0,
      1.0,
      -cos(p.z * 0.052 - uTime * 0.65) * 0.052 * 0.18 * 3.0
    ));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNight;
  varying vec3 vWpos;
  varying vec3 vNrm;

  void main() {
    vec3 n = normalize(vNrm);
    float ripple = sin(vWpos.x * 1.4 + uTime * 2.4) * 0.02 + sin(vWpos.z * 1.9 - uTime * 1.9) * 0.02;
    n = normalize(n + vec3(ripple, 0.0, ripple));
    vec3 view = normalize(cameraPosition - vWpos);
    float fres = pow(1.0 - max(dot(view, n), 0.0), 3.0);
    vec3 deep = mix(vec3(0.022, 0.075, 0.10), vec3(0.05, 0.16, 0.19), fres);
    deep = mix(deep, uSkyColor * 0.55, fres * 0.7);
    float spec = pow(max(dot(reflect(-uSunDir, n), view), 0.0), 240.0);
    vec3 col = deep + uSunColor * spec * 2.2;
    col += uSunColor * pow(max(dot(n, uSunDir), 0.0), 4.0) * 0.06;
    col *= (0.35 + (1.0 - uNight) * 0.75);
    float depth = length(cameraPosition - vWpos);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
    col = mix(col, uFogColor, clamp(fog, 0.0, 0.95));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export class City {
  constructor(scene, opts = {}) {
    this.scene = scene;
    this.maxAniso = opts.maxAniso || 8;
    this.rng = mulberry32(0x1f0cae);
    this.group = new THREE.Group();
    this.group.name = 'city';
    scene.add(this.group);
    this.colliders = [];
    this.cells = new Map();
    this.buildings = [];
    this.blocks = [];
    this.lampPositions = [];
    this.dockBoxes = [];
    this.waterMeshes = [];
    this.time = 0;
    this.night = 0;

    this.uniforms = {
      uSunDir: { value: new THREE.Vector3(0.4, 0.75, 0.3).normalize() },
      uSunColor: { value: new THREE.Color(0xfff1d8) },
      uAmbient: { value: new THREE.Color(0x3a4a5c) },
      uSkyColor: { value: new THREE.Color(0x8fb6d4) },
      uFogColor: { value: new THREE.Color(0x9db3c4) },
      uFogDensity: { value: 0.0019 },
      uNight: { value: 0 },
      uWet: { value: 0 },
      uTime: { value: 0 }
    };

    this._buildGround();
    this._buildBuildings();
    this._buildTrees();
    this._buildStreetDetails();
    this._buildContainers();
    this._buildDocks();
    this._buildBeach();
    this._buildWater();
    this._buildBackdrop();
    this._buildMinimapCache();
  }

  /* ------------------------------------------------------------------ */
  /*  terrain + procedural street map                                     */
  /* ------------------------------------------------------------------ */

  _drawMap(res) {
    const ext = GROUND_EXT;
    const pxPerUnit = res / ext;
    const X = (v) => (v + ext / 2) * pxPerUnit;
    const W = (v) => v * pxPerUnit;
    const c = document.createElement('canvas');
    c.width = res;
    c.height = res;
    const g = c.getContext('2d');
    const rnd = mulberry32(998877);

    // base terrain
    g.fillStyle = '#39412f';
    g.fillRect(0, 0, res, res);

    // south beach
    g.fillStyle = '#c9b994';
    g.fillRect(0, X(HALF), res, res - X(HALF));
    g.fillStyle = '#bfae89';
    g.fillRect(0, X(HALF + 78), res, res - X(HALF + 78));
    g.fillStyle = '#d3c4a1';
    g.fillRect(0, X(HALF + 6), res, W(64));

    // east docks apron
    g.fillStyle = '#4b4e50';
    g.fillRect(X(HALF), 0, res - X(HALF), res);
    g.fillStyle = '#3f4244';
    for (let i = 0; i < 40; i++) {
      const z = X(-HALF + rnd() * SIZE);
      g.fillRect(X(HALF + 4), z, W(116), W(2));
    }

    // city asphalt
    g.fillStyle = '#3b3d3f';
    g.fillRect(X(-HALF), X(-HALF), W(SIZE), W(SIZE));

    // blocks
    for (const b of this.blocks) {
      const x0 = b.x0;
      const z0 = b.z0;
      // sidewalk plate
      g.fillStyle = SIDEWALK;
      g.fillRect(X(x0), X(z0), W(BLOCK), W(BLOCK));
      // lot interior
      const inset = 4;
      g.fillStyle = LOT_COLORS[b.district] || '#5e625c';
      g.fillRect(X(x0 + inset), X(z0 + inset), W(BLOCK - inset * 2), W(BLOCK - inset * 2));

      // lot detailing
      if (b.district === 'residential') {
        for (let i = 0; i < 3; i++) {
          const lx = x0 + 6 + rnd() * (BLOCK - 30);
          const lz = z0 + 6 + rnd() * (BLOCK - 30);
          g.fillStyle = 'rgba(30,44,24,0.55)';
          g.fillRect(X(lx), X(lz), W(10 + rnd() * 10), W(8 + rnd() * 8));
        }
      } else if (b.district === 'park') {
        g.fillStyle = '#7a6b52';
        g.fillRect(X(x0 + 4), X(z0 + BLOCK / 2 - 2.5), W(BLOCK - 8), W(5));
        g.fillRect(X(x0 + BLOCK / 2 - 2.5), X(z0 + 4), W(5), W(BLOCK - 8));
        g.fillStyle = '#83a065';
        g.beginPath();
        g.arc(X(x0 + BLOCK * 0.7), X(z0 + BLOCK * 0.3), W(8), 0, Math.PI * 2);
        g.fill();
      } else if (b.district === 'beach') {
        for (let i = 0; i < 4; i++) {
          g.fillStyle = 'rgba(255,255,255,0.1)';
          g.fillRect(X(x0 + 10 + rnd() * 50), X(z0 + 10 + rnd() * 50), W(6), W(1));
        }
      } else if (b.district === 'commercial' || b.district === 'industrial' || b.district === 'port') {
        // parking stalls
        if (rnd() < 0.55) {
          g.strokeStyle = 'rgba(230,230,220,0.28)';
          g.lineWidth = 1;
          const bx = x0 + 8 + rnd() * 30;
          const bz = z0 + 8 + rnd() * 30;
          for (let i = 0; i < 6; i++) {
            g.beginPath();
            g.moveTo(X(bx + i * 4), X(bz));
            g.lineTo(X(bx + i * 4), X(bz + 12));
            g.stroke();
          }
        }
      }
    }

    // major roads
    const drawRoadBand = (vertical, pos) => {
      g.fillStyle = '#313335';
      if (vertical) g.fillRect(X(pos - ROAD / 2), X(-HALF), W(ROAD), W(SIZE));
      else g.fillRect(X(-HALF), X(pos - ROAD / 2), W(SIZE), W(ROAD));
    };
    for (let i = 0; i <= GRID; i++) {
      drawRoadBand(true, -HALF + i * CELL);
      drawRoadBand(false, -HALF + i * CELL);
    }

    // asphalt texture noise + patches
    g.save();
    g.beginPath();
    g.rect(X(-HALF), X(-HALF), W(SIZE), W(SIZE));
    g.clip();
    for (let i = 0; i < 520; i++) {
      const x = X(-HALF + rnd() * SIZE);
      const z = X(-HALF + rnd() * SIZE);
      g.fillStyle = `rgba(${20 + rnd() * 40},${20 + rnd() * 40},${20 + rnd() * 40},${0.05 + rnd() * 0.14})`;
      g.beginPath();
      g.ellipse(x, z, W(2 + rnd() * 8), W(1 + rnd() * 5), rnd() * 3.14, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    // lane markings
    g.lineCap = 'butt';
    for (let i = 0; i <= GRID; i++) {
      const roadPos = -HALF + i * CELL;
      // vertical road markings
      for (let j = 0; j < GRID; j++) {
        const z0 = -HALF + j * CELL + ROAD;
        const z1 = -HALF + (j + 1) * CELL - ROAD;
        g.strokeStyle = 'rgba(232,214,140,0.85)';
        g.lineWidth = Math.max(1, W(0.22));
        g.setLineDash([W(3.6), W(4.4)]);
        g.beginPath();
        g.moveTo(X(roadPos), X(z0));
        g.lineTo(X(roadPos), X(z1));
        g.stroke();
        g.setLineDash([]);
        g.strokeStyle = 'rgba(220,224,226,0.42)';
        g.lineWidth = Math.max(1, W(0.18));
        g.beginPath();
        g.moveTo(X(roadPos - 8.6), X(z0)); g.lineTo(X(roadPos - 8.6), X(z1));
        g.moveTo(X(roadPos + 8.6), X(z0)); g.lineTo(X(roadPos + 8.6), X(z1));
        g.stroke();
      }
      // horizontal
      for (let j = 0; j < GRID; j++) {
        const x0 = -HALF + j * CELL + ROAD;
        const x1 = -HALF + (j + 1) * CELL - ROAD;
        g.strokeStyle = 'rgba(232,214,140,0.85)';
        g.lineWidth = Math.max(1, W(0.22));
        g.setLineDash([W(3.6), W(4.4)]);
        g.beginPath();
        g.moveTo(X(x0), X(roadPos));
        g.lineTo(X(x1), X(roadPos));
        g.stroke();
        g.setLineDash([]);
        g.strokeStyle = 'rgba(220,224,226,0.42)';
        g.lineWidth = Math.max(1, W(0.18));
        g.beginPath();
        g.moveTo(X(x0), X(roadPos - 8.6)); g.lineTo(X(x1), X(roadPos - 8.6));
        g.moveTo(X(x0), X(roadPos + 8.6)); g.lineTo(X(x1), X(roadPos + 8.6));
        g.stroke();
      }
    }

    // crosswalks + curbs at intersections
    g.setLineDash([]);
    for (let i = 0; i <= GRID; i++) {
      for (let j = 0; j <= GRID; j++) {
        const cx = -HALF + i * CELL;
        const cz = -HALF + j * CELL;
        g.fillStyle = 'rgba(233,236,238,0.62)';
        for (let k = -4; k <= 4; k++) {
          const stripe = 0.9;
          // north & south crosswalks
          g.fillRect(X(cx + k * 1.9), X(cz - ROAD / 2 - 3.4), W(stripe), W(2.6));
          g.fillRect(X(cx + k * 1.9), X(cz + ROAD / 2 + 0.8), W(stripe), W(2.6));
          // east & west
          g.fillRect(X(cx - ROAD / 2 - 3.4), X(cz + k * 1.9), W(2.6), W(stripe));
          g.fillRect(X(cx + ROAD / 2 + 0.8), X(cz + k * 1.9), W(2.6), W(stripe));
        }
        // curb corners
        g.fillStyle = '#a7a9a5';
        const cw = ROAD / 2 + 4;
        g.fillRect(X(cx - cw), X(cz - cw), W(2.2), W(2.2));
        g.fillRect(X(cx + cw - 2.2), X(cz - cw), W(2.2), W(2.2));
        g.fillRect(X(cx - cw), X(cz + cw - 2.2), W(2.2), W(2.2));
        g.fillRect(X(cx + cw - 2.2), X(cz + cw - 2.2), W(2.2), W(2.2));
      }
    }

    // manholes
    for (let i = 0; i < 120; i++) {
      const onV = rnd() < 0.5;
      const line = Math.floor(rnd() * (GRID + 1));
      const along = -HALF + rnd() * SIZE;
      const off = (rnd() - 0.5) * 8;
      const x = onV ? -HALF + line * CELL + off : along;
      const z = onV ? along : -HALF + line * CELL + off;
      g.fillStyle = 'rgba(18,18,18,0.55)';
      g.beginPath();
      g.arc(X(x), X(z), W(0.7), 0, 6.28);
      g.fill();
    }

    return c;
  }

  _buildGround() {
    // blocks metadata needs to exist before map draw
    for (let i = 0; i < GRID; i++) {
      for (let j = 0; j < GRID; j++) {
        this.blocks.push({
          i, j,
          x0: -HALF + i * CELL + ROAD / 2,
          z0: -HALF + j * CELL + ROAD / 2,
          district: blockDistrict(i, j)
        });
      }
    }

    const mapCanvas = this._drawMap(4096);
    this.mapCanvas = mapCanvas;
    const tex = new THREE.CanvasTexture(mapCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAniso;
    tex.needsUpdate = true;
    this.mapTexture = tex;

    const geo = new THREE.PlaneGeometry(GROUND_EXT, GROUND_EXT);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.94,
      metalness: 0.04,
      color: 0xffffff
    });
    const ground = new THREE.Mesh(geo, mat);
    ground.position.y = 0;
    ground.receiveShadow = true;
    ground.name = 'ground';
    this.group.add(ground);
    this.ground = ground;
  }

  /* ------------------------------------------------------------------ */
  /*  buildings                                                        */
  /* ------------------------------------------------------------------ */

  _buildBuildings() {
    const buildings = [];
    const roofs = [];
    const roofUnits = [];
    const rnd = this.rng;

    const add = (x, z, w, d, h, color, district, roof = false) => {
      buildings.push({ x, z, w, d, h, color, district, roof });
      this.addCollider(x, z, w, d, h);
      if (roof) {
        roofs.push({ x, z, w: w * 1.42, d: d * 1.42, h: Math.min(3.2, w * 0.28), y: h, color });
      } else if (h > 12) {
        const n = 1 + Math.floor(rnd() * 3);
        for (let k = 0; k < n; k++) {
          const uw = 2 + rnd() * 3.5;
          const ud = 2 + rnd() * 3.5;
          roofUnits.push({
            x: x + (rnd() - 0.5) * (w - uw - 2),
            z: z + (rnd() - 0.5) * (d - ud - 2),
            w: uw, d: ud, h: 1 + rnd() * 1.6, y: h
          });
        }
      }
    };

    for (const b of this.blocks) {
      const d = b.district;
      if (d === 'park') continue;
      const cx = b.x0 + BLOCK / 2;
      const cz = b.z0 + BLOCK / 2;
      const lotMinX = b.x0 + 5;
      const lotMaxX = b.x0 + BLOCK - 5;
      const lotMinZ = b.z0 + 5;
      const lotMaxZ = b.z0 + BLOCK - 5;
      const lotW = lotMaxX - lotMinX;
      const lotD = lotMaxZ - lotMinZ;

      if (d === 'downtown') {
        const dist = Math.hypot(cx, cz);
        const core = 1 - clamp(dist / (HALF * 0.95), 0, 1);
        const h1 = 42 + core * 105 + rnd() * 30;
        const w1 = 42 + rnd() * 20;
        const d1 = 42 + rnd() * 20;
        add(cx + (rnd() - 0.5) * 6, cz + (rnd() - 0.5) * 6, w1, d1, h1, pick(PALETTES.downtown), d);
        if (rnd() < 0.62) {
          const w2 = 20 + rnd() * 14;
          const d2 = 20 + rnd() * 14;
          const side = rnd() < 0.5 ? -1 : 1;
          const h2 = 22 + core * 40 + rnd() * 18;
          add(
            cx + side * (lotW / 2 - w2 / 2 - 1),
            cz - (lotD / 2 - d2 / 2 - 1),
            w2, d2, h2, pick(PALETTES.downtown), d
          );
        }
      } else if (d === 'commercial') {
        for (let li = 0; li < 2; li++) {
          for (let lj = 0; lj < 2; lj++) {
            if (rnd() < 0.14) continue;
            const lw = lotW / 2 - 2;
            const ld = lotD / 2 - 2;
            const w = lw * (0.62 + rnd() * 0.32);
            const dd = ld * (0.62 + rnd() * 0.32);
            const h = 9 + rnd() * 26 + (rnd() < 0.2 ? 20 : 0);
            const x = lotMinX + lw * li + lw / 2 + (rnd() - 0.5) * (lw - w);
            const z = lotMinZ + ld * lj + ld / 2 + (rnd() - 0.5) * (ld - dd);
            add(x, z, w, dd, h, pick(PALETTES.commercial), d);
          }
        }
      } else if (d === 'residential') {
        const count = 3;
        const lw = lotW / count;
        const ld = lotD / count;
        for (let li = 0; li < count; li++) {
          for (let lj = 0; lj < count; lj++) {
            if (rnd() < 0.22) continue;
            const w = lw * (0.55 + rnd() * 0.24);
            const dd = ld * (0.55 + rnd() * 0.24);
            const h = 5.2 + rnd() * 4.4;
            const x = lotMinX + lw * li + lw / 2 + (rnd() - 0.5) * (lw - w - 3);
            const z = lotMinZ + ld * lj + ld / 2 + (rnd() - 0.5) * (ld - dd - 3);
            add(x, z, w, dd, h, pick(PALETTES.residential), d, true);
          }
        }
      } else if (d === 'industrial') {
        const w = 56 + rnd() * 8;
        const dd = 44 + rnd() * 10;
        const h = 9 + rnd() * 6;
        add(cx - 4, cz - 4, w, dd, h, pick(PALETTES.industrial), d);
        if (rnd() < 0.7) {
          add(cx + 20, cz + 22, 12, 10, 15 + rnd() * 8, '#7c7e7d', d);
        }
      } else if (d === 'port') {
        if (rnd() < 0.55) {
          add(cx, cz, 52 + rnd() * 10, 34 + rnd() * 8, 8 + rnd() * 5, pick(PALETTES.port), d);
        }
        // container stacks handled separately, mark block
        b.containerYard = rnd() < 0.8;
      } else if (d === 'beach') {
        if (b.j === 10) {
          // hotel row
          const w = 40 + rnd() * 16;
          const dd = 34 + rnd() * 12;
          const h = 22 + rnd() * 38;
          add(cx + (rnd() - 0.5) * 10, cz - 8, w, dd, h, pick(PALETTES.beach), d);
        } else {
          for (let n = 0; n < 2; n++) {
            const w = 18 + rnd() * 12;
            const dd = 16 + rnd() * 10;
            add(lotMinX + 14 + rnd() * (lotW - 30), lotMinZ + 14 + rnd() * (lotD - 30), w, dd, 5 + rnd() * 8, pick(PALETTES.beach), d);
          }
        }
      }
    }

    this.buildings = buildings;

    const geo = new THREE.BoxGeometry(1, 1, 1);
    const dims = new Float32Array(buildings.length * 3);
    const colors = new Float32Array(buildings.length * 3);
    const seeds = new Float32Array(buildings.length);
    const color = new THREE.Color();
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: BUILDING_VERT,
      fragmentShader: BUILDING_FRAG
    });
    this.buildingMat = mat;
    const mesh = new THREE.InstancedMesh(geo, mat, buildings.length);
    mesh.frustumCulled = false;
    const m = new THREE.Matrix4();
    buildings.forEach((b, i) => {
      m.makeTranslation(b.x, b.h / 2, b.z);
      mesh.setMatrixAt(i, m);
      dims[i * 3] = b.w;
      dims[i * 3 + 1] = b.h;
      dims[i * 3 + 2] = b.d;
      color.set(b.color);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      seeds[i] = this.rng() * 10;
    });
    geo.setAttribute('aDims', new THREE.InstancedBufferAttribute(dims, 3));
    geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(colors, 3));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    this.group.add(mesh);
    this.buildingMesh = mesh;

    // roofs
    if (roofs.length) {
      const rgeo = new THREE.ConeGeometry(0.5, 1, 4, 1);
      rgeo.rotateY(Math.PI / 4);
      const rmat = new THREE.MeshStandardMaterial({ color: 0x5a4a42, roughness: 0.92, metalness: 0.0 });
      const rmesh = new THREE.InstancedMesh(rgeo, rmat, roofs.length);
      rmesh.frustumCulled = false;
      rmesh.castShadow = true;
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3();
      const p = new THREE.Vector3();
      roofs.forEach((r, i) => {
        p.set(r.x, r.y + r.h / 2, r.z);
        s.set(r.w, r.h, r.d);
        m.compose(p, q, s);
        rmesh.setMatrixAt(i, m);
      });
      this.group.add(rmesh);
    }

    // rooftop units
    if (roofUnits.length) {
      const ugeo = new THREE.BoxGeometry(1, 1, 1);
      const umat = new THREE.MeshStandardMaterial({ color: 0x8d9295, roughness: 0.8, metalness: 0.25 });
      const ume = new THREE.InstancedMesh(ugeo, umat, roofUnits.length);
      ume.frustumCulled = false;
      roofUnits.forEach((u, i) => {
        m.makeScale(u.w, u.h, u.d);
        m.setPosition(u.x, u.y + u.h / 2, u.z);
        ume.setMatrixAt(i, m);
      });
      this.group.add(ume);
    }
  }

  /* ------------------------------------------------------------------ */
  /*  nature + street furniture                                         */
  /* ------------------------------------------------------------------ */

  _buildTrees() {
    const trees = [];
    const rnd = this.rng;

    for (const b of this.blocks) {
      if (b.district === 'park') {
        for (let i = 0; i < 16; i++) {
          trees.push({
            x: b.x0 + 8 + rnd() * (BLOCK - 16),
            z: b.z0 + 8 + rnd() * (BLOCK - 16),
            s: 0.8 + rnd() * 0.9,
            park: true
          });
        }
      } else if (b.district === 'residential') {
        for (let i = 0; i < 4; i++) {
          trees.push({
            x: b.x0 + 8 + rnd() * (BLOCK - 16),
            z: b.z0 + 8 + rnd() * (BLOCK - 16),
            s: 0.75 + rnd() * 0.7
          });
        }
      } else if (b.district === 'beach') {
        trees.push({
          x: b.x0 + 6 + rnd() * (BLOCK - 12),
          z: b.z0 + BLOCK - 9,
          s: 1.1 + rnd() * 0.5,
          palm: true
        });
      } else if (b.district === 'commercial' && rnd() < 0.35) {
        trees.push({ x: b.x0 + 7, z: b.z0 + 7, s: 0.7 + rnd() * 0.5 });
      }
    }
    // margin forest
    for (let i = 0; i < 220; i++) {
      const side = Math.floor(rnd() * 4);
      let x;
      let z;
      if (side === 0) { x = -GHALF + rnd() * 80; z = -GHALF + rnd() * GROUND_EXT; }
      else if (side === 1) { x = -GHALF + rnd() * GROUND_EXT; z = -GHALF + rnd() * 80; }
      else if (side === 2) { x = GHALF - rnd() * 60; z = -GHALF + rnd() * GROUND_EXT; }
      else { x = -GHALF + rnd() * GROUND_EXT; z = GHALF - rnd() * 60; }
      trees.push({ x, z, s: 0.9 + rnd() * 1.1, wild: true });
    }
    // beach palms
    for (let i = 0; i < 46; i++) {
      trees.push({
        x: -HALF + rnd() * SIZE,
        z: HALF + 12 + rnd() * 90,
        s: 1.2 + rnd() * 0.7,
        palm: true
      });
    }
    // park palms by beachside
    this.trees = trees;

    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 1, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4433, roughness: 0.95 });
    const trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
    trunkMesh.frustumCulled = false;
    const leafGeo = new THREE.IcosahedronGeometry(1, 1);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, flatShading: true });
    const leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, trees.length);
    leafMesh.frustumCulled = false;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const col = new THREE.Color();
    trees.forEach((t, i) => {
      const trunkH = (t.palm ? 6.5 : 3.6) * t.s;
      p.set(t.x, trunkH / 2, t.z);
      s.set(t.s * (t.palm ? 0.7 : 1), trunkH, t.s * (t.palm ? 0.7 : 1));
      m.compose(p, q, s);
      trunkMesh.setMatrixAt(i, m);

      const crown = t.palm ? 1.9 : 2.3;
      p.set(t.x, trunkH + crown * 0.35, t.z);
      s.set(t.s * crown * (t.palm ? 0.95 : 1), t.s * crown * (t.palm ? 0.55 : 1), t.s * crown * (t.palm ? 0.95 : 1));
      m.compose(p, q, s);
      leafMesh.setMatrixAt(i, m);
      col.setHSL(t.palm ? 0.24 : 0.28 + Math.random() * 0.05, t.palm ? 0.45 : 0.35 + Math.random() * 0.15, t.palm ? 0.34 : 0.22 + Math.random() * 0.1);
      leafMesh.setColorAt(i, col);
    });
    trunkMesh.castShadow = true;
    leafMesh.castShadow = true;
    this.group.add(trunkMesh, leafMesh);
  }

  _buildStreetDetails() {
    const rnd = this.rng;
    const lampPos = [];
    for (let i = 0; i <= GRID; i++) {
      for (let j = 0; j <= GRID; j++) {
        const cx = -HALF + i * CELL;
        const cz = -HALF + j * CELL;
        const corners = [
          [-1, -1], [1, -1], [-1, 1], [1, 1]
        ];
        const c = corners[(i + j) % 4];
        lampPos.push({ x: cx + c[0] * 13.5, z: cz + c[1] * 13.5 });
      }
    }
    // beach + dock lamps
    for (let i = 0; i < 26; i++) lampPos.push({ x: -HALF + i * (SIZE / 25), z: HALF + 26 });
    for (let i = 0; i < 16; i++) lampPos.push({ x: HALF + 20, z: -HALF + i * (SIZE / 15) });
    this.lampPositions = lampPos;

    const poleGeo = new THREE.CylinderGeometry(0.09, 0.14, 6.4, 6);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2f3438, roughness: 0.6, metalness: 0.7 });
    const poles = new THREE.InstancedMesh(poleGeo, poleMat, lampPos.length);
    poles.frustumCulled = false;

    const headGeo = new THREE.BoxGeometry(0.55, 0.16, 1.1);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x2f3438,
      emissive: 0xffcf8f,
      emissiveIntensity: 0,
      roughness: 0.4
    });
    this.lampMat = headMat;
    const heads = new THREE.InstancedMesh(headGeo, headMat, lampPos.length);
    heads.frustumCulled = false;

    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3(1, 1, 1);
    const p = new THREE.Vector3();
    lampPos.forEach((l, i) => {
      p.set(l.x, 3.2, l.z);
      m.compose(p, q, s);
      poles.setMatrixAt(i, m);
      p.set(l.x + 0.7, 6.35, l.z);
      m.compose(p, q, s);
      heads.setMatrixAt(i, m);
    });
    this.group.add(poles, heads);

    // light pools (additive discs)
    const poolTexCanvas = document.createElement('canvas');
    poolTexCanvas.width = poolTexCanvas.height = 128;
    const pg = poolTexCanvas.getContext('2d');
    const grad = pg.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,205,140,0.9)');
    grad.addColorStop(0.35, 'rgba(255,190,120,0.35)');
    grad.addColorStop(1, 'rgba(255,170,90,0)');
    pg.fillStyle = grad;
    pg.fillRect(0, 0, 128, 128);
    const poolTex = new THREE.CanvasTexture(poolTexCanvas);
    const poolGeo = new THREE.PlaneGeometry(16, 16);
    poolGeo.rotateX(-Math.PI / 2);
    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffd6a0
    });
    const pools = new THREE.InstancedMesh(poolGeo, poolMat, lampPos.length);
    pools.frustumCulled = false;
    pools.renderOrder = 3;
    lampPos.forEach((l, i) => {
      p.set(l.x, 0.08, l.z);
      m.compose(p, q, s);
      pools.setMatrixAt(i, m);
    });
    this.group.add(pools);
    this.poolMat = poolMat;

    // hydrants, bins, benches
    const hydrants = [];
    const bins = [];
    const benches = [];
    for (const b of this.blocks) {
      if (rnd() < 0.4) hydrants.push({ x: b.x0 + 2.2, z: b.z0 + 2.2 });
      if (rnd() < 0.55) bins.push({ x: b.x0 + BLOCK - 2.4, z: b.z0 + 2.4 });
      if (b.district === 'park' || b.district === 'beach') {
        for (let k = 0; k < 3; k++) benches.push({ x: b.x0 + 10 + rnd() * (BLOCK - 20), z: b.z0 + 10 + rnd() * (BLOCK - 20), r: rnd() * 3.14 });
      }
    }
    const hg = new THREE.CylinderGeometry(0.22, 0.26, 0.7, 8);
    const hm = new THREE.MeshStandardMaterial({ color: 0xb43a2f, roughness: 0.7, metalness: 0.4 });
    const hMesh = new THREE.InstancedMesh(hg, hm, hydrants.length);
    hMesh.frustumCulled = false;
    hydrants.forEach((h, i) => {
      m.makeTranslation(h.x, 0.35, h.z);
      hMesh.setMatrixAt(i, m);
    });
    this.group.add(hMesh);

    const bg = new THREE.CylinderGeometry(0.32, 0.28, 0.9, 8);
    const bm = new THREE.MeshStandardMaterial({ color: 0x3d4a44, roughness: 0.85 });
    const bMesh = new THREE.InstancedMesh(bg, bm, bins.length);
    bMesh.frustumCulled = false;
    bins.forEach((h, i) => {
      m.makeTranslation(h.x, 0.45, h.z);
      bMesh.setMatrixAt(i, m);
    });
    this.group.add(bMesh);

    const bg2 = new THREE.BoxGeometry(1.9, 0.12, 0.55);
    const bm2 = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.9 });
    const bench = new THREE.InstancedMesh(bg2, bm2, benches.length);
    bench.frustumCulled = false;
    const qy = new THREE.Quaternion();
    benches.forEach((h, i) => {
      qy.setFromAxisAngle(new THREE.Vector3(0, 1, 0), h.r);
      p.set(h.x, 0.45, h.z);
      m.compose(p, qy, s);
      bench.setMatrixAt(i, m);
    });
    this.group.add(bench);
  }

  _buildContainers() {
    const rnd = this.rng;
    const containers = [];
    for (const b of this.blocks) {
      if (!b.containerYard) continue;
      if (rnd() < 0.35) continue;
      const cols = 3;
      const rows = 4;
      for (let ci = 0; ci < cols; ci++) {
        for (let rj = 0; rj < rows; rj++) {
          if (rnd() < 0.2) continue;
          const x = b.x0 + 16 + ci * 18 + rnd() * 2;
          const z = b.z0 + 10 + rj * 16 + rnd() * 2;
          const stack = 1 + Math.floor(rnd() * 3);
          containers.push({
            x, z, stack,
            color: pick(['#a63e32', '#2f5f8a', '#3f6b45', '#b47a2e', '#6b6f74', '#7d3f5a', '#3a7a7a'])
          });
          this.addCollider(x, z, 12.2, 2.8, stack * 2.65);
        }
      }
    }
    // dock containers
    for (let i = 0; i < 26; i++) {
      const x = HALF + 24 + (i % 5) * 16 + rnd() * 2;
      const z = -HALF + 40 + Math.floor(i / 5) * 14;
      const stack = 1 + Math.floor(rnd() * 3);
      containers.push({ x, z, stack, color: pick(['#a63e32', '#2f5f8a', '#3f6b45', '#b47a2e', '#6b6f74']) });
      this.addCollider(x, z, 12.2, 2.8, stack * 2.65);
    }
    this.containers = containers;

    const geo = new THREE.BoxGeometry(12, 2.6, 2.6);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.3 });
    const mesh = new THREE.InstancedMesh(geo, mat, containers.length);
    const m = new THREE.Matrix4();
    const col = new THREE.Color();
    containers.forEach((c, i) => {
      m.makeTranslation(c.x, c.stack * 2.62, c.z);
      mesh.setMatrixAt(i, m);
      col.set(c.color);
      mesh.setColorAt(i, col);
    });
    mesh.frustumCulled = false;
    mesh.castShadow = true;
    this.group.add(mesh);
  }

  _buildDocks() {
    const rnd = this.rng;
    const mat = new THREE.MeshStandardMaterial({ color: 0x63686b, roughness: 0.9 });
    const apron = new THREE.Mesh(new THREE.BoxGeometry(120, 0.5, 900), mat);
    apron.position.set(HALF + 58, 0.25, 0);
    apron.receiveShadow = true;
    this.group.add(apron);
    this.addCollider(HALF + 118, 0, 6, 900, 1.0);

    // bollards
    const bg = new THREE.CylinderGeometry(0.4, 0.45, 1.0, 8);
    const bm = new THREE.MeshStandardMaterial({ color: 0x2c3032, roughness: 0.7, metalness: 0.6 });
    const bmesh = new THREE.InstancedMesh(bg, bm, 30);
    bmesh.frustumCulled = false;
    const m = new THREE.Matrix4();
    for (let i = 0; i < 30; i++) {
      m.makeTranslation(HALF + 112, 0.5, -HALF + 24 + i * 44);
      bmesh.setMatrixAt(i, m);
    }
    this.group.add(bmesh);

    // cranes
    const craneMat = new THREE.MeshStandardMaterial({ color: 0xc4a32f, roughness: 0.6, metalness: 0.5 });
    for (let c = 0; c < 3; c++) {
      const crane = new THREE.Group();
      const legGeo = new THREE.BoxGeometry(1.6, 40, 1.6);
      const legs = [[-5, -5], [5, -5], [-5, 5], [5, 5]];
      for (const [lx, lz] of legs) {
        const leg = new THREE.Mesh(legGeo, craneMat);
        leg.position.set(lx, 20, lz);
        leg.castShadow = true;
        crane.add(leg);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(70, 2, 2.4), craneMat);
      beam.position.set(6, 41, 0);
      beam.castShadow = true;
      crane.add(beam);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 5), new THREE.MeshStandardMaterial({ color: 0x2c3842, roughness: 0.5, metalness: 0.6 }));
      cab.position.set(-2, 36, 0);
      crane.add(cab);
      const cable = new THREE.Mesh(new THREE.BoxGeometry(0.14, 22, 0.14), new THREE.MeshStandardMaterial({ color: 0x222222 }));
      cable.position.set(28, 29, 0);
      crane.add(cable);
      const hook = new THREE.Mesh(new THREE.BoxGeometry(3, 1.2, 3), new THREE.MeshStandardMaterial({ color: 0xdd4b2c, metalness: 0.5, roughness: 0.5 }));
      hook.position.set(28, 17, 0);
      crane.add(hook);
      crane.position.set(HALF + 74, 0, -HALF + 200 + c * 260);
      this.group.add(crane);
      this.addCollider(HALF + 74, -HALF + 200 + c * 260, 12, 12, 40);
    }

    // warehouse lights on the apron
    for (let i = 0; i < 6; i++) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 12, 6), new THREE.MeshStandardMaterial({ color: 0x33383b, metalness: 0.6, roughness: 0.5 }));
      pole.position.set(HALF + 106, 6, -HALF + 60 + i * 180);
      const head = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 3.2), new THREE.MeshStandardMaterial({ color: 0x2a2e31, emissive: 0xffd9a0, emissiveIntensity: 1.4 }));
      head.position.set(HALF + 104, 12, -HALF + 60 + i * 180);
      this.group.add(pole, head);
    }
  }

  _buildBeach() {
    const rnd = this.rng;
    // boardwalk
    const bwMat = new THREE.MeshStandardMaterial({ color: 0x8b6d4e, roughness: 0.9 });
    const bw = new THREE.Mesh(new THREE.BoxGeometry(SIZE + 160, 0.22, 7), bwMat);
    bw.position.set(0, 0.11, HALF + 16);
    bw.receiveShadow = true;
    this.group.add(bw);
    // railing posts
    const postGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.1, 5);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x6f5742, roughness: 0.8 });
    const posts = new THREE.InstancedMesh(postGeo, postMat, 90);
    posts.frustumCulled = false;
    const m = new THREE.Matrix4();
    for (let i = 0; i < 90; i++) {
      m.makeTranslation(-HALF - 70 + i * (SIZE + 140) / 89, 0.65, HALF + 19.4);
      posts.setMatrixAt(i, m);
    }
    this.group.add(posts);

    // umbrellas
    const umbPos = [];
    for (let i = 0; i < 34; i++) {
      umbPos.push({ x: -HALF + 30 + rnd() * (SIZE - 60), z: HALF + 34 + rnd() * 56 });
    }
    const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.8, 5);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xd8d3c8, roughness: 0.6 });
    const poles = new THREE.InstancedMesh(poleGeo, poleMat, umbPos.length);
    poles.frustumCulled = false;
    const coneGeo = new THREE.ConeGeometry(2.1, 1.0, 8);
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide });
    const cones = new THREE.InstancedMesh(coneGeo, coneMat, umbPos.length);
    cones.frustumCulled = false;
    const col = new THREE.Color();
    umbPos.forEach((u, i) => {
      m.makeTranslation(u.x, 1.4, u.z);
      poles.setMatrixAt(i, m);
      m.makeTranslation(u.x, 3.0, u.z);
      cones.setMatrixAt(i, m);
      col.setHSL(rnd(), 0.6, 0.6);
      cones.setColorAt(i, col);
    });
    this.group.add(poles, cones);

    // pier into the ocean
    const pierMat = new THREE.MeshStandardMaterial({ color: 0x6b5b45, roughness: 0.95 });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(14, 0.5, 160), pierMat);
    pier.position.set(150, 0.4, HALF + 130);
    this.group.add(pier);

    // lifeguard towers
    const lgMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb0, roughness: 0.85 });
    for (let i = 0; i < 3; i++) {
      const t = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(5, 3.2, 5), lgMat);
      base.position.y = 1.6;
      t.add(base);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.6, 4), new THREE.MeshStandardMaterial({ color: 0xb2533e, roughness: 0.8 }));
      roof.position.y = 4.0;
      roof.rotation.y = Math.PI / 4;
      t.add(roof);
      t.position.set(-HALF + 180 + i * 380, 0, HALF + 60);
      this.group.add(t);
    }
  }

  _buildWater() {
    const makeWater = (w, d, x, z) => {
      const geo = new THREE.PlaneGeometry(w, d, 48, 48);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: WATER_VERT,
        fragmentShader: WATER_FRAG
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0.02, z);
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.waterMeshes.push(mesh);
    };
    const edge = HALF + 124;
    makeWater(7000, 4000, 0, edge + 2000);
    makeWater(4000, 7000, edge + 2000, 0);
  }

  _buildBackdrop() {
    const rnd = this.rng;
    const mat = new THREE.MeshStandardMaterial({ color: 0x5c6b6a, roughness: 1, flatShading: true });
    const mat2 = new THREE.MeshStandardMaterial({ color: 0x4b5c5e, roughness: 1, flatShading: true });
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + rnd() * 0.1;
      const r = 2200 + rnd() * 900;
      const h = 200 + rnd() * 380;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(400 + rnd() * 400, h, 5), rnd() < 0.5 ? mat : mat2);
      cone.position.set(Math.cos(a) * r, h / 2 - 20, Math.sin(a) * r);
      cone.rotation.y = rnd() * 3;
      this.group.add(cone);
    }
  }

  _buildMinimapCache() {
    const make = (res) => {
      const c = document.createElement('canvas');
      c.width = c.height = res;
      const g = c.getContext('2d');
      g.drawImage(this.mapCanvas, 0, 0, res, res);
      return c;
    };
    this.miniMapCanvas = make(768);
    this.bigMapCanvas = make(1600);
  }

  /* ------------------------------------------------------------------ */
  /*  collision                                                         */
  /* ------------------------------------------------------------------ */

  addCollider(x, z, w, d, h = 10) {
    const box = { x, z, w, d, h, minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 };
    this.colliders.push(box);
    const cs = 32;
    const i0 = Math.floor(box.minX / cs);
    const i1 = Math.floor(box.maxX / cs);
    const j0 = Math.floor(box.minZ / cs);
    const j1 = Math.floor(box.maxZ / cs);
    for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        const key = i + ',' + j;
        let arr = this.cells.get(key);
        if (!arr) {
          arr = [];
          this.cells.set(key, arr);
        }
        arr.push(box);
      }
    }
    return box;
  }

  nearbyBoxes(x, z, r, out = []) {
    out.length = 0;
    const cs = 32;
    const i0 = Math.floor((x - r) / cs);
    const i1 = Math.floor((x + r) / cs);
    const j0 = Math.floor((z - r) / cs);
    const j1 = Math.floor((z + r) / cs);
    for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        const arr = this.cells.get(i + ',' + j);
        if (arr) for (const b of arr) if (!out.includes(b)) out.push(b);
      }
    }
    return out;
  }

  /**
   * Push a circle out of building/container boxes.
   * returns { hit, nx, nz, box }
   */
  resolveCircle(pos, radius) {
    let hit = false;
    let nx = 0;
    let nz = 0;
    let hitBox = null;
    const boxes = this.nearbyBoxes(pos.x, pos.z, radius + 2, this._tmpBoxes || (this._tmpBoxes = []));
    for (let iter = 0; iter < 2; iter++) {
      for (const b of boxes) {
        const cx = clamp(pos.x, b.minX, b.maxX);
        const cz = clamp(pos.z, b.minZ, b.maxZ);
        let dx = pos.x - cx;
        let dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= radius * radius) continue;
        hit = true;
        hitBox = b;
        if (d2 < 1e-6) {
          // inside: push along smallest axis
          const left = pos.x - b.minX;
          const right = b.maxX - pos.x;
          const up = pos.z - b.minZ;
          const down = b.maxZ - pos.z;
          const m = Math.min(left, right, up, down);
          if (m === left) pos.x = b.minX - radius;
          else if (m === right) pos.x = b.maxX + radius;
          else if (m === up) pos.z = b.minZ - radius;
          else pos.z = b.maxZ + radius;
          nx = m === left ? -1 : m === right ? 1 : 0;
          nz = m === up ? -1 : m === down ? 1 : 0;
        } else {
          const dist = Math.sqrt(d2);
          const push = radius - dist;
          nx = dx / dist;
          nz = dz / dist;
          pos.x += nx * push;
          pos.z += nz * push;
        }
      }
    }
    return { hit, nx, nz, box: hitBox };
  }

  blocked(x, z, r = 0.4) {
    const boxes = this.nearbyBoxes(x, z, r + 0.2, this._tmpBoxes2 || (this._tmpBoxes2 = []));
    for (const b of boxes) {
      const cx = clamp(x, b.minX, b.maxX);
      const cz = clamp(z, b.minZ, b.maxZ);
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < r * r) return true;
    }
    return false;
  }

  /** sampled segment vs solids (good enough for LOS and bullets) */
  lineBlocked(ax, az, bx, bz) {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    const steps = Math.min(90, Math.max(2, Math.ceil(len / 2.5)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = ax + dx * t;
      const z = az + dz * t;
      if (this.isSolidPoint(x, z)) return true;
    }
    return false;
  }

  isSolidPoint(x, z) {
    const boxes = this.nearbyBoxes(x, z, 0.1, this._tmpBoxes3 || (this._tmpBoxes3 = []));
    for (const b of boxes) {
      if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ) return true;
    }
    return false;
  }

  /** closest solid height + hit point for ground raycasts */
  raycast(x, z) {
    let best = null;
    const boxes = this.nearbyBoxes(x, z, 0.1, this._tmpBoxes4 || (this._tmpBoxes4 = []));
    for (const b of boxes) {
      if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ) {
        if (!best || b.h > best.h) best = b;
      }
    }
    return best;
  }

  /* ------------------------------------------------------------------ */
  /*  queries                                                           */
  /* ------------------------------------------------------------------ */

  districtAt(x, z) {
    if (z > HALF + 6) return 'beach';
    if (x > HALF + 6) return 'port';
    if (Math.abs(x) > HALF || Math.abs(z) > HALF) return 'outside';
    const i = clamp(Math.floor((x + HALF) / CELL), 0, GRID - 1);
    const j = clamp(Math.floor((z + HALF) / CELL), 0, GRID - 1);
    const bx = this.blocks[i * GRID + j];
    return bx ? bx.district : 'outside';
  }

  districtName(x, z) {
    const d = this.districtAt(x, z);
    return (DISTRICT_INFO[d] || DISTRICT_INFO.outside).name;
  }

  isOnRoad(x, z, pad = 0) {
    const rx = ((x + HALF) % CELL + CELL) % CELL;
    const rz = ((z + HALF) % CELL + CELL) % CELL;
    const nearEdgeX = Math.min(rx, CELL - rx) < ROAD / 2 + pad;
    const nearEdgeZ = Math.min(rz, CELL - rz) < ROAD / 2 + pad;
    return nearEdgeX || nearEdgeZ;
  }

  randomRoadPoint(nearX = 0, nearZ = 0, minDist = 0, maxDist = 120) {
    for (let tries = 0; tries < 40; tries++) {
      const vertical = Math.random() < 0.5;
      const line = -HALF + Math.floor(Math.random() * (GRID + 1)) * CELL;
      const along = -HALF + Math.random() * SIZE;
      const x = vertical ? line : along;
      const z = vertical ? along : line;
      if (Math.hypot(x - nearX, z - nearZ) < minDist) continue;
      if (maxDist && Math.hypot(x - nearX, z - nearZ) > maxDist) continue;
      const lane = Math.random() < 0.5 ? -4.5 : 4.5;
      return { x: vertical ? x + lane : x, z: vertical ? z : z + lane, vertical, line };
    }
    const line = -HALF + Math.floor(GRID / 2) * CELL;
    return { x: line, z: 0, vertical: true, line };
  }

  sidewalkPoint(nearX = 0, nearZ = 0) {
    for (let tries = 0; tries < 30; tries++) {
      const b = pick(this.blocks);
      if (b.district === 'park' && Math.random() < 0.5) continue;
      const edge = Math.floor(Math.random() * 4);
      let x;
      let z;
      if (edge === 0) { x = b.x0 + Math.random() * BLOCK; z = b.z0 + 1.6; }
      else if (edge === 1) { x = b.x0 + Math.random() * BLOCK; z = b.z0 + BLOCK - 1.6; }
      else if (edge === 2) { x = b.x0 + 1.6; z = b.z0 + Math.random() * BLOCK; }
      else { x = b.x0 + BLOCK - 1.6; z = b.z0 + Math.random() * BLOCK; }
      if (Math.hypot(x - nearX, z - nearZ) < 40) continue;
      return { x, z, block: b };
    }
    return { x: 0, z: 0, block: this.blocks[0] };
  }

  get bounds() {
    return { min: -HALF - 112, max: HALF + 112 };
  }

  setVehicleEnv(night, wet) {
    this.night = night;
    this.lampMat.emissiveIntensity = 0.15 + night * 3.4;
    this.poolMat.opacity = Math.max(0, night) * 0.42;
  }

  update(dt, elapsed) {
    this.time = elapsed;
    this.uniforms.uTime.value = elapsed;
  }
}

export function blockDistrict(i, j) {
  if (j >= 10) return 'beach';
  if (i >= 10) return 'port';
  if (i >= 4 && i <= 6 && j >= 2 && j <= 3) return 'park';
  if (i >= 4 && i <= 9 && j >= 4 && j <= 9) return 'downtown';
  if (i <= 3) return 'residential';
  if (j <= 1) return 'industrial';
  return 'commercial';
}

export function blockCenter(i, j) {
  return {
    x: -HALF + i * CELL + CELL / 2,
    z: -HALF + j * CELL + CELL / 2
  };
}

export function roadIntersection(i, j) {
  return { x: -HALF + i * CELL, z: -HALF + j * CELL };
}
