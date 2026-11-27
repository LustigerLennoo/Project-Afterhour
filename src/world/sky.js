import * as THREE from 'three';
import { clamp, lerp, rand, pick } from '../core/util.js';

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_Position.z = gl_Position.w;
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uGround;
  uniform float uNight;
  uniform float uClouds;
  uniform float uTime;
  uniform float uLightning;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                   mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                   mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, -1.0, 1.0);
    vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.52));
    col = mix(uGround, col, smoothstep(-0.12, 0.02, h));

    float sd = max(dot(d, uSunDir), 0.0);
    col += uSunColor * pow(sd, 1200.0) * 9.0;
    col += uSunColor * pow(sd, 10.0) * 0.22;

    // stars
    vec3 sp = floor(d * 260.0);
    float star = step(0.9976, hash(sp));
    float tw = 0.55 + 0.45 * sin(uTime * 1.7 + hash(sp + 3.0) * 40.0);
    col += vec3(0.85, 0.92, 1.0) * star * uNight * tw * smoothstep(0.02, 0.22, d.y) * 1.6;

    // moon
    vec3 moonDir = normalize(vec3(-uSunDir.x, abs(uSunDir.y) * 0.8 + 0.18, -uSunDir.z));
    float md = max(dot(d, moonDir), 0.0);
    col += vec3(0.75, 0.85, 1.0) * pow(md, 2400.0) * uNight * 2.4;
    col += vec3(0.4, 0.55, 0.8) * pow(md, 20.0) * uNight * 0.12;

    // clouds
    if (d.y > 0.0 && uClouds > 0.002) {
      vec2 cp = d.xz / (d.y + 0.28);
      vec3 np = vec3(cp * 1.3 + vec2(uTime * 0.006, uTime * 0.0035), uTime * 0.004);
      float cl = fbm(np);
      cl = smoothstep(0.52 - uClouds * 0.12, 0.82, cl);
      float detail = smoothstep(0.4, 0.9, fbm(np * 2.7 + 10.0));
      cl *= mix(0.65, 1.0, detail);
      vec3 cloudCol = mix(vec3(0.42, 0.46, 0.54), vec3(1.05, 1.02, 0.98), clamp(0.35 + uClouds * 0.6, 0.0, 1.0));
      cloudCol = mix(cloudCol, uHorizon * 0.9, 0.25);
      cloudCol *= (0.28 + (1.0 - uNight) * 0.9) + uLightning * 3.0;
      cloudCol += uSunColor * pow(max(dot(d, uSunDir), 0.0), 4.0) * 0.25;
      col = mix(col, cloudCol, clamp(cl * uClouds * 1.25, 0.0, 0.96));
    }

    col += vec3(0.55, 0.62, 0.78) * uLightning * 0.45;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const WEATHERS = {
  clear: { label: 'CLEAR', clouds: 0.14, fog: 0.00105, rain: 0, wind: 0.15, weight: 3 },
  overcast: { label: 'OVERCAST', clouds: 0.62, fog: 0.0015, rain: 0, wind: 0.3, weight: 2 },
  rain: { label: 'RAIN', clouds: 0.8, fog: 0.0026, rain: 0.7, wind: 0.5, weight: 2 },
  storm: { label: 'THUNDERSTORM', clouds: 1.0, fog: 0.0032, rain: 1.0, wind: 0.9, weight: 1 },
  fog: { label: 'FOG', clouds: 0.45, fog: 0.0058, rain: 0, wind: 0.1, weight: 1 }
};

export class Environment {
  constructor(scene, city) {
    this.scene = scene;
    this.city = city;
    this.hour = 17.2;
    this.dayLength = 720; // seconds for a full 24h
    this.night = 0;
    this.wetness = 0;
    this.flash = 0;
    this.lightningTimer = 0;
    this.weather = 'clear';
    this.weatherIntensity = 0;
    this.weatherTimer = 55;
    this.rainIntensity = 0;
    this.timeAlive = 0;

    this.zenith = new THREE.Color(0x2b527d);
    this.horizon = new THREE.Color(0x9fbfd4);
    this.sunDir = new THREE.Vector3(0.6, 0.4, 0.3).normalize();
    this.lightDir = new THREE.Vector3(0.6, 0.8, 0.3).normalize();
    this.sunColor = new THREE.Color(0xffe6c0);

    const uniforms = {
      uZenith: { value: new THREE.Color(0x2b527d) },
      uHorizon: { value: new THREE.Color(0x9fbfd4) },
      uSunColor: { value: new THREE.Color(0xffd9a0) },
      uSunDir: { value: this.sunDir },
      uGround: { value: new THREE.Color(0x2a2f33) },
      uNight: { value: 0 },
      uClouds: { value: 0.15 },
      uTime: { value: 0 },
      uLightning: { value: 0 }
    };
    this.skyUniforms = uniforms;
    const skyGeo = new THREE.SphereGeometry(4200, 40, 24);
    const skyMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -1000;
    scene.add(this.sky);

    this.hemi = new THREE.HemisphereLight(0xb8d4ea, 0x30352c, 0.85);
    scene.add(this.hemi);

    this.ambient = new THREE.AmbientLight(0x2c3a4c, 0.45);
    scene.add(this.ambient);

    this.sun = new THREE.DirectionalLight(0xffe5c2, 2.3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 320;
    const s = 62;
    this.sun.shadow.camera.left = -s;
    this.sun.shadow.camera.right = s;
    this.sun.shadow.camera.top = s;
    this.sun.shadow.camera.bottom = -s;
    this.sun.shadow.bias = -0.0007;
    this.sun.shadow.normalBias = 0.035;
    this.sunTarget = new THREE.Object3D();
    scene.add(this.sunTarget);
    this.sun.target = this.sunTarget;
    scene.add(this.sun);

    // sky fill light for the city (very soft)
    this.fill = new THREE.DirectionalLight(0x8fb6d8, 0.22);
    this.fill.position.set(-80, 60, -60);
    scene.add(this.fill);

    this._makeRain();
    this.applyWeather('clear', true);
  }

  _makeRain() {
    const count = 2600;
    const pos = new Float32Array(count * 3);
    this.rainSpeed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rand(-42, 42);
      pos[i * 3 + 1] = rand(0, 48);
      pos[i * 3 + 2] = rand(-42, 42);
      this.rainSpeed[i] = rand(38, 62);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const c = document.createElement('canvas');
    c.width = 8;
    c.height = 48;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 48);
    grad.addColorStop(0, 'rgba(180,205,230,0)');
    grad.addColorStop(0.5, 'rgba(190,215,240,0.55)');
    grad.addColorStop(1, 'rgba(210,230,250,0)');
    g.fillStyle = grad;
    g.fillRect(2, 0, 3, 48);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.PointsMaterial({
      size: 0.55,
      map: tex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      color: 0xbfd6ee,
      sizeAttenuation: true
    });
    this.rain = new THREE.Points(geo, mat);
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.rainMat = mat;
    this.scene.add(this.rain);
  }

  setWeather(type, immediate = false) {
    if (!WEATHERS[type]) type = 'clear';
    this.weather = type;
    this.weatherTimer = rand(75, 150);
    if (immediate) {
      this.weatherIntensity = 1;
    }
  }

  _pickWeather() {
    const keys = Object.keys(WEATHERS);
    let total = 0;
    const weights = keys.map((k) => {
      if (k === this.weather) return 0.15;
      total += WEATHERS[k].weight;
      return WEATHERS[k].weight;
    });
    let r = Math.random() * total;
    for (let i = 0; i < keys.length; i++) {
      r -= weights[i];
      if (r <= 0) return keys[i];
    }
    return 'clear';
  }

  applyWeather(type, immediate = false) {
    this.weather = type;
    const def = WEATHERS[type] || WEATHERS.clear;
    this.weatherTarget = def;
    if (immediate) {
      this.cloudiness = def.clouds;
      this.fogDensity = def.fog;
      this.rainIntensity = def.rain;
      this.rainTarget = def.rain;
      this.wind = def.wind;
    }
  }

  update(dt, camera, playerPos) {
    this.timeAlive += dt;
    this.hour = (this.hour + (dt * 24) / this.dayLength) % 24;

    this.weatherTimer -= dt;
    if (this.weatherTimer <= 0) {
      this.setWeather(this._pickWeather());
    }
    if (!this.cloudiness && this.cloudiness !== 0) this.cloudiness = 0.15;
    if (this.fogDensity === undefined) this.fogDensity = 0.0011;
    if (this.wind === undefined) this.wind = 0.2;

    const def = WEATHERS[this.weather] || WEATHERS.clear;
    const k = 1 - Math.exp(-dt * 0.25);
    this.cloudiness = lerp(this.cloudiness, def.clouds, k);
    this.fogDensity = lerp(this.fogDensity, def.fog, k);
    this.rainIntensity = lerp(this.rainIntensity, def.rain, k);
    this.wind = lerp(this.wind, def.wind, k);
    this.wetness = lerp(this.wetness, this.rainIntensity * 0.85, 1 - Math.exp(-dt * 0.12));

    const ang = ((this.hour - 6) / 24) * Math.PI * 2;
    const elev = Math.sin(ang);
    this.sunDir.set(Math.cos(ang) * 0.82, elev, Math.cos(ang * 0.62) * 0.4 + 0.16).normalize();

    const day = clamp((elev - 0.02) / 0.4, 0, 1);
    const night = clamp((0.04 - elev) / 0.26, 0, 1);
    const dusk = clamp(1 - Math.abs(elev) / 0.26, 0, 1);
    this.night = night;

    const zenith = new THREE.Color(0x050916).lerp(new THREE.Color(0x3d7bb4), day).lerp(new THREE.Color(0x243a63), dusk * 0.55);
    const horizon = new THREE.Color(0x121f33).lerp(new THREE.Color(0xb9d8ea), day).lerp(new THREE.Color(0xff9b5c), dusk * 0.8);
    zenith.lerp(new THREE.Color(0x394650), this.cloudiness * 0.55);
    horizon.lerp(new THREE.Color(0x5d6871), this.cloudiness * 0.4);
    this.zenith.copy(zenith);
    this.horizon.copy(horizon);

    const lightDir = this.sunDir.y > 0.02
      ? this.sunDir.clone()
      : new THREE.Vector3(-this.sunDir.x, 0.62, -this.sunDir.z).normalize();
    this.lightDir.copy(lightDir);

    this.sun.color.set(0xffe4be).lerp(new THREE.Color(0xff9550), dusk * 0.75);
    this.sun.intensity = (0.1 + day * 2.5 + dusk * 0.55) * (1 - this.cloudiness * 0.45);
    this.hemi.intensity = 0.18 + (1 - night) * 0.72;
    this.hemi.color.copy(horizon).lerp(new THREE.Color(0xffffff), 0.25);
    this.hemi.groundColor.set(0x2b3028);
    this.ambient.intensity = 0.22 + night * 0.22;
    this.ambient.color.set(0x2b3a4e);

    // shadows follow the player
    const tx = playerPos ? playerPos.x : camera.position.x;
    const tz = playerPos ? playerPos.z : camera.position.z;
    this.sunTarget.position.set(tx, 0, tz);
    this.sun.position.set(tx + lightDir.x * 130, 20 + lightDir.y * 150, tz + lightDir.z * 130);
    this.fill.color.copy(horizon).lerp(new THREE.Color(0x88a6c8), 0.5);
    this.fill.intensity = 0.08 + (1 - night) * 0.2;

    this.sky.position.copy(camera.position);

    const u = this.skyUniforms;
    u.uZenith.value.copy(zenith);
    u.uHorizon.value.copy(horizon);
    u.uSunColor.value.copy(this.sun.color);
    u.uNight.value = night;
    u.uClouds.value = this.cloudiness;
    u.uTime.value = this.timeAlive;
    u.uGround.value.copy(horizon).multiplyScalar(0.35).lerp(new THREE.Color(0x1a1d1b), 0.5);

    // lightning
    if (this.weather === 'storm') {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningTimer = rand(5, 13);
        this.flash = 1;
      }
    } else {
      this.lightningTimer = rand(4, 9);
    }
    this.flash = Math.max(0, this.flash - dt * 3.2);
    u.uLightning.value = this.flash;

    // rain particles
    const rainOn = this.rainIntensity > 0.02;
    this.rain.visible = rainOn;
    this.rainMat.opacity = this.rainIntensity * 0.8;
    if (rainOn) {
      this.rain.position.set(camera.position.x, 0, camera.position.z);
      const pos = this.rain.geometry.attributes.position;
      const arr = pos.array;
      const windX = this.wind * 9 * dt;
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3 + 1] -= this.rainSpeed[i] * dt;
        arr[i * 3] += windX;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3 + 1] = 48;
          arr[i * 3] = rand(-42, 42);
          arr[i * 3 + 2] = rand(-42, 42);
        }
        if (arr[i * 3] > 42) arr[i * 3] = -42;
      }
      pos.needsUpdate = true;
    }

    // feed city shaders
    const cu = this.city.uniforms;
    cu.uSunDir.value.copy(this.lightDir);
    cu.uSunColor.value.copy(this.sun.color).multiplyScalar(clamp(this.sun.intensity * 0.55, 0.02, 1.6));
    cu.uAmbient.value.copy(horizon).multiplyScalar(0.42 + night * 0.1);
    cu.uSkyColor.value.copy(horizon);
    cu.uFogColor.value.copy(horizon).lerp(new THREE.Color(0x6b747a), 0.25);
    cu.uFogDensity.value = this.fogDensity;
    cu.uNight.value = night;
    cu.uWet.value = this.wetness;

    this.scene.fog = this.scene.fog || new THREE.FogExp2(0x9fb4c4, 0.0012);
    this.scene.fog.color.copy(cu.uFogColor.value);
    this.scene.fog.density = this.fogDensity;

    this.city.setVehicleEnv(night, this.wetness);
  }

  get clock() {
    const h = Math.floor(this.hour);
    const m = Math.floor((this.hour % 1) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  get weatherLabel() {
    return (WEATHERS[this.weather] || WEATHERS.clear).label;
  }

  get weatherIcon() {
    return this.weather === 'rain' ? 'RAIN' : this.weather === 'storm' ? 'STORM' : this.weather === 'fog' ? 'FOG' : this.weather === 'overcast' ? 'CLOUD' : 'CLEAR';
  }
}
