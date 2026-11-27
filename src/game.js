import * as THREE from 'three';
import { City } from './world/city.js';
import { Environment } from './world/sky.js';
import { Input } from './core/input.js';
import { AudioSys } from './core/audio.js';
import { Effects } from './systems/effects.js';
import { Player, OUTFITS } from './entities/player.js';
import { Vehicle } from './entities/vehicle.js';
import { TrafficSystem } from './systems/traffic.js';
import { PedSystem } from './systems/peds.js';
import { CombatSystem } from './systems/combat.js';
import { PoliceSystem } from './systems/police.js';
import { EconomySystem } from './systems/economy.js';
import { MissionSystem } from './systems/missions.js';
import { HUD } from './ui/hud.js';
import { loadGame, saveGame, hasSave, loadSettings, saveSettings } from './core/save.js';
import { clamp, rand, money, pick } from './core/util.js';

function makeEnvMap(renderer) {
  const scene = new THREE.Scene();
  const geo = new THREE.SphereGeometry(50, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        vec3 sky = mix(vec3(0.30,0.25,0.20), vec3(0.20,0.38,0.62), smoothstep(-0.05, 0.75, d.y));
        vec3 ground = vec3(0.09,0.09,0.08);
        vec3 col = mix(ground, sky, smoothstep(-0.35, 0.02, d.y));
        col += vec3(1.0,0.72,0.42) * pow(max(dot(d, normalize(vec3(0.55,0.45,0.35))), 0.0), 28.0) * 1.4;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  scene.add(new THREE.Mesh(geo, mat));
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.05);
  pmrem.dispose();
  geo.dispose();
  mat.dispose();
  return rt.texture;
}

export class Game {
  constructor() {
    this.canvas = document.getElementById('gl');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 6000);
    this.camera.position.set(140, 90, 180);
    this.camera.lookAt(0, 30, 0);

    this.settings = loadSettings() || { sensitivity: 1, volume: 0.75, quality: 'high', shake: true, hints: true };
    this.input = new Input(this.canvas);
    this.audio = new AudioSys();
    this.audio.setVolume(this.settings.volume);

    this.city = new City(this.scene, { maxAniso: Math.min(8, this.renderer.capabilities.getMaxAnisotropy()) });
    this.environment = new Environment(this.scene, this.city);
    this.effects = new Effects(this.scene, this);

    this.money = 500;
    this.bank = 0;
    this.flags = {};
    this.completedMissions = [];
    this.ownedOutfits = ['rex'];
    this.playerOutfits = OUTFITS;
    this.time = 0;
    this.mode = 'title';
    this.uiBlocking = false;
    this.uiScreen = null;
    this.wheelOpen = false;
    this.cutscene = null;
    this.cameraShake = 0;
    this.godMode = false;
    this.weatherFlash = 0;
    this.titleT = 0;
    this.vehicles = [];
    this.interaction = null;
    this.playTime = 0;
    this.worldEvent = null;
    this.worldEventTimer = 85;
    this.hintTimer = 0;
    this.kills = 0;
    this.distanceDriven = 0;
    this.deadTimer = 0;
    this.audioSirenTimer = 0;

    this.scene.environment = makeEnvMap(this.renderer);
    this.scene.environmentIntensity = 0.4;

    this.player = new Player(this);
    this.player.spawn(-351, -39, Math.PI * 0.5);

    this.traffic = new TrafficSystem(this, 24);
    this.peds = new PedSystem(this, 34);
    this.combat = new CombatSystem(this);
    this.police = new PoliceSystem(this);
    this.economy = new EconomySystem(this);
    this.missions = new MissionSystem(this);
    this.hud = new HUD(this);

    this.starterCar = this.spawnVehicle({
      type: 'muscle', color: '#a3202a', x: -359, z: -52, heading: Math.PI * 0.5
    });
    this.starterCar.name = 'Vulture';

    this.applySettings(this.settings);
    this.bindEvents();
    this.hud.showTitle(hasSave());
    this.last = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);

    window.game = this;
  }

  /* ------------------------------------------------------------------ */
  /*  world helpers                                                     */
  /* ------------------------------------------------------------------ */

  spawnVehicle(opts) {
    const v = new Vehicle(this, opts);
    this.vehicles.push(v);
    return v;
  }

  removeVehicle(v) {
    const i = this.vehicles.indexOf(v);
    if (i >= 0) this.vehicles.splice(i, 1);
    v.destroyMesh();
  }

  addMoney(amount, reason = '') {
    if (!amount) return;
    this.money += amount;
    this.hud?.setMoney();
    this.hud?.moneyDelta(amount);
    if (reason) this.hud?.toast(`${amount > 0 ? '+' : ''}${money(amount)} · ${reason}`, amount > 0 ? 'good' : 'bad');
  }

  spendMoney(amount) {
    if (this.money < amount) return false;
    this.money -= amount;
    this.hud?.setMoney();
    this.hud?.moneyDelta(-amount);
    return true;
  }

  toast(text, type = '') {
    this.hud?.toast(text, type);
  }

  /* ------------------------------------------------------------------ */
  /*  lifecycle                                                         */
  /* ------------------------------------------------------------------ */

  bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    });

    window.addEventListener('keydown', (e) => this.onKey(e));
    document.addEventListener('pointerlockchange', () => {
      if (this.input.locked) this.everLocked = true;
      if (!this.input.locked && this.everLocked && this.mode === 'playing' && !this.uiBlocking && !this.cutscene && !this.player.dead && !this.wheelOpen) {
        this.hud.openPause();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.mode === 'playing' && !this.uiBlocking && !this.cutscene && !this.player.dead) {
        this.hud.openPause();
      }
    });
    this.canvas.addEventListener('click', () => {
      if (this.mode === 'playing' && !this.uiBlocking && !this.cutscene && !this.wheelOpen && !this.input.locked) {
        this.audio.init();
        this.input.requestLock();
      }
    });
  }

  setUIBlocking(flag, screen = null) {
    this.uiBlocking = flag;
    this.uiScreen = screen;
    if (flag) {
      this.input.releaseLock();
      this.input.flush();
    } else {
      this.input.flush();
      if (this.mode === 'playing') this.input.requestLock();
    }
  }

  onKey(e) {
    const h = this.hud;
    if (e.code === 'Escape') {
      if (h.settingsOpen) return h.closeSettings();
      if (h.shopScreenOpen) return h.closeShop();
      if (h.mapOpen) return h.closeMap();
      if (this.wheelOpen) return this.closeWheel();
      if (this.cutscene || this.player.dead) return;
      if (h.pauseOpen) {
        if (performance.now() - (h._pauseAt || 0) < 260) return;
        h.closePause();
      } else if (this.mode === 'playing') h.openPause();
      return;
    }
    if (this.mode !== 'playing') return;
    if (this.uiBlocking || this.cutscene || this.player.dead) return;

    if (e.code === 'KeyM') {
      if (h.mapOpen) h.closeMap();
      else h.openMap();
    } else if (e.code === 'Tab') {
      e.preventDefault();
      if (this.wheelOpen) this.closeWheel();
      else this.openWheel();
    } else if (this.wheelOpen) {
      const keys = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'];
      const ids = ['fists', 'pistol', 'smg', 'shotgun', 'rifle'];
      const idx = keys.indexOf(e.code);
      if (idx >= 0) {
        this.combat.equip(ids[idx]);
        this.closeWheel();
      }
    }
  }

  openWheel() {
    this.wheelOpen = true;
    this.uiBlocking = true;
    this.input.flush();
    this.hud.openWheel();
  }

  closeWheel() {
    this.wheelOpen = false;
    this.uiBlocking = false;
    this.hud.closeWheel();
    this.input.flush();
  }

  startNewGame() {
    this.mode = 'playing';
    this.money = 500;
    this.bank = 0;
    this.flags = {};
    this.ownedOutfits = ['rex'];
    this.completedMissions = [];
    this.player.setOutfit('rex');
    this.player.spawn(-351, -39, Math.PI * 0.5);
    this.player.health = 100;
    this.player.armor = 0;
    this.combat.reset();
    this.combat.equip('pistol');
    this.police.clear(true);
    this.peds.clearHostiles();
    this.peds.clearCops();
    this.missions.storyIndex = 0;
    this.missions.active = null;
    this.missions.step = null;
    this.missions.setMarker(null, null);
    this.missions.updateStartMarker();
    this.hud.clearObjective();
    this.hud.setMoney();
    this.hud.setHealth();
    this.hud.setWeapon();
    this.hud.setWanted(0, false);
    this.environment.hour = 17.25;
    this.environment.applyWeather('clear', true);
    this.economy.race = null;
    this.hud.setRaceTimer(null);
    this.worldEvent = null;
    if (this.starterCar) {
      this.starterCar.repair();
      this.starterCar.place(-359, -52, Math.PI * 0.5);
      this.starterCar.mesh.visible = true;
    }
    this.cameraShake = 0;
    this.player.deadHandled = false;
    this.hud.hideWasted();
    this.hud.el.hud.classList.add('on');
    this.hud.banner('NOVARA BAY', 'WELCOME HOME', 'Follow the amber marker', 4200);
    this.hintTimer = 12;
    this.hud.keyhint('Press E at the marker to start HOMECOMING');
    this.audio.ui('mission');
    this.input.flush();
    this.input.requestLock();
    this.saveCheckpoint();
  }

  continueGame() {
    const d = loadGame();
    if (!d) {
      this.startNewGame();
      return;
    }
    this.mode = 'playing';
    this.player.deadHandled = false;
    this.money = d.money ?? 500;
    this.bank = d.bank ?? 0;
    this.flags = d.flags || {};
    this.ownedOutfits = d.ownedOutfits || ['rex'];
    this.completedMissions = d.completedMissions || [];
    this.kills = d.kills || 0;
    this.distanceDriven = d.distanceDriven || 0;
    this.player.setOutfit(d.outfit || 'rex');
    const x = d.x ?? -351;
    const z = d.z ?? -39;
    const heading = d.heading ?? Math.PI * 0.5;
    this.player.spawn(x, z, heading);
    this.player.health = Math.max(25, Math.min(100, d.health ?? 100));
    this.player.armor = clamp(d.armor ?? 0, 0, 100);
    if (d.weapons) this.combat.inventory = d.weapons;
    this.combat.current = d.weapon || 'pistol';
    this.combat.reloadTimer = 0;
    this.environment.hour = d.hour ?? 17.25;
    this.missions.storyIndex = Math.min(d.storyIndex ?? 0, this.missions.missions.length);
    this.missions.active = null;
    this.missions.step = null;
    this.missions.setMarker(null, null);
    this.missions.updateStartMarker();
    this.police.clear(true);
    this.peds.clearHostiles();
    this.peds.clearCops();
    this.hud.clearObjective();
    this.hud.setMoney();
    this.hud.setHealth();
    this.hud.setWeapon();
    this.hud.setWanted(0, false);
    if (this.starterCar) this.starterCar.repair();
    this.hud.el.hud.classList.add('on');
    this.hud.hideWasted();
    this.hud.banner('NOVARA BAY', 'WELCOME BACK', this.city.districtName(x, z), 3200);
    this.input.flush();
    this.input.requestLock();
    this.toast('Save loaded', 'good');
  }

  quitToTitle() {
    this.mode = 'title';
    this.uiBlocking = false;
    this.wheelOpen = false;
    this.cutscene = null;
    this.hud.closeWheel();
    this.hud.setCutscene(false);
    this.police.clear(true);
    this.hud.showTitle(hasSave());
    this.input.releaseLock();
  }

  saveCheckpoint() {
    const p = this.player;
    return saveGame({
      version: 1,
      money: this.money,
      bank: this.bank,
      x: p.pos.x,
      z: p.pos.z,
      heading: p.heading,
      health: p.health,
      armor: p.armor,
      outfit: p.outfit,
      ownedOutfits: this.ownedOutfits,
      weapons: this.combat.inventory,
      weapon: this.combat.current,
      hour: this.environment.hour,
      storyIndex: this.missions.storyIndex,
      completedMissions: this.completedMissions,
      flags: this.flags,
      kills: this.kills,
      distanceDriven: this.distanceDriven
    });
  }

  autosave() {
    this.saveCheckpoint();
  }

  saveToSlot() {
    this.saveCheckpoint();
    this.toast('Game saved', 'good');
    this.audio.ui('buy');
    this.hud.updatePauseInfo();
  }

  loadFromSlot() {
    const d = loadGame();
    if (!d) {
      this.toast('No save found', 'bad');
      this.audio.ui('error');
      return;
    }
    this.hud.closePause();
    this.continueGame();
  }

  respawn() {
    const pos = this.flags.beachHouse ? { x: 500, z: 688 } : { x: -351, z: -39 };
    if (this.player.inVehicle) {
      const v = this.player.inVehicle;
      v.driver = null;
      v.occupied = false;
      this.player.inVehicle = null;
    }
    this.player.dead = false;
    this.player.deadHandled = false;
    this.player.spawn(pos.x, pos.z, Math.PI * 0.4);
    this.player.health = 100;
    this.player.armor = 0;
    this.police.clear(true);
    this.combat.startReload();
    this.setUIBlocking(false, 'dead');
    this.hud.hideWasted();
    this.hud.el.hud.classList.add('on');
    this.hud.setHealth();
    this.hud.setMoney();
    this.hud.setWanted(0, false);
    this.camera.position.set(pos.x, 6, pos.z + 8);
    this.input.flush();
    this.input.requestLock();
    this.toast('Patched up. Back on the street.', '');
  }

  onPlayerDeath() {
    if (this.player.deadHandled) return;
    this.player.deadHandled = true;
    if (this.missions.active) this.missions.fail('You died');
    this.police.clear(true);
    const lost = Math.floor(this.money * 0.1);
    if (lost > 0) {
      this.money -= lost;
      this.hud.setMoney();
      this.hud.toast(`Hospital bill: ${money(lost)}`, 'bad');
    }
    this.hud.showWasted(this.flags.vanceDeal ? 'Vance sends his regards' : 'The city always collects');
    this.setUIBlocking(true, 'dead');
  }

  onPedKilled(ped, source) {
    const byPlayer = !!(source && source.isPlayer);
    if (byPlayer) this.kills++;
    if (byPlayer && ped.faction === 'civ') {
      this.police.reportCrime(1.5, ped.pos.x, ped.pos.z);
      this.peds.panic(ped.pos.x, ped.pos.z, 34);
    } else if (byPlayer && ped.faction === 'cop') {
      this.police.reportCrime(2, ped.pos.x, ped.pos.z);
    }
    if (byPlayer && this.worldEvent && this.worldEvent.thug === ped) {
      this.addMoney(this.worldEvent.reward, 'Mugging stopped');
      this.toast('Good work — the victim is safe', 'good');
      this.worldEvent = null;
    }
  }

  onVehicleDestroyed(v) {
    this.effects.explosion(v.pos);
    this.audio.explosion();
    v.destroyed = true;
    v.sirenOn = false;
    if (v.driver === this.player) {
      const ep = v.exitPoint();
      this.player.inVehicle = null;
      this.player.pos.set(ep.x, 0, ep.z);
      this.player.syncRig();
      this.player.rig.group.visible = true;
      this.player.takeDamage(90, null);
      v.driver = null;
      v.occupied = false;
    }
    if (v.isPolice) {
      for (const u of this.police.units) {
        if (u.car === v) u.car.destroyed = true;
      }
    }
    this.cameraShake = Math.max(this.cameraShake, 0.5);
    const d = Math.hypot(v.pos.x - this.player.pos.x, v.pos.z - this.player.pos.z);
    if (d < 12 && !this.player.dead) this.player.takeDamage(30, null);
    this.toast('Vehicle destroyed', 'bad');
  }

  onStoryComplete() {
    const soldOut = !!this.flags.vanceDeal;
    const title = soldOut ? 'THE CITY KEEPS ITS SECRETS' : 'KING TIDE';
    const text = soldOut
      ? 'Vance buried Kade, and buried the truth with him. Rex got his record cleared and a seat at a table he never wanted. Novara Bay keeps its secrets — and Rex keeps driving. The city always collects.'
      : 'Kade is gone. The docks belong to Tav, the garage belongs to Mara, and for the first time in nine years Rex Calloway owns his own name. Somewhere below the skyline, the city is still awake. It always is.';
    const stats = `
      <div class="stat-row"><span>Missions completed</span><b>${this.completedMissions.length} / ${this.missions.missions.length}</b></div>
      <div class="stat-row"><span>Cash</span><b>${money(this.money)}</b></div>
      <div class="stat-row"><span>Bank</span><b>${money(this.bank)}</b></div>
      <div class="stat-row"><span>Kills</span><b>${this.kills}</b></div>
      <div class="stat-row"><span>Distance driven</span><b>${(this.distanceDriven / 1000).toFixed(1)} km</b></div>
    `;
    this.hud.showEnding(title, text, stats);
    this.audio.ui('mission');
    this.autosave();
  }

  applySettings(patch) {
    Object.assign(this.settings, patch);
    saveSettings(this.settings);
    this.input.sensitivity = this.settings.sensitivity;
    this.audio.setVolume(this.settings.volume);
    if (this.settings.quality) {
      const pr = this.settings.quality === 'low' ? 0.85 : this.settings.quality === 'medium' ? 1.2 : Math.min(window.devicePixelRatio || 1, 1.6);
      this.renderer.setPixelRatio(pr);
      const size = this.settings.quality === 'low' ? 1024 : this.settings.quality === 'medium' ? 1536 : 2048;
      if (this.environment?.sun && this.environment.sun.shadow.mapSize.x !== size) {
        this.environment.sun.shadow.mapSize.set(size, size);
        if (this.environment.sun.shadow.map) {
          this.environment.sun.shadow.map.dispose();
          this.environment.sun.shadow.map = null;
        }
      }
    }
    this.hud?.syncSettingsUI();
  }

  /* ------------------------------------------------------------------ */
  /*  interactions                                                      */
  /* ------------------------------------------------------------------ */

  enterVehicle(v) {
    if (!v || v.destroyed || this.player.dead) return;
    this.player.inVehicle = v;
    this.player.pos.copy(v.pos);
    this.player.vel.set(0, 0);
    this.player.rig.group.visible = false;
    this.player.camYaw = v.heading;
    this.player.camPitch = 0.16;
    this.player.lookIdle = 0;
    v.occupied = true;
    v.driver = this.player;
    v.aiDriver = false;
    v.parked = false;
    v.throttle = 0;
    v.brake = true;
    this.audio.ui('click');
    this.audio.setEngine(true, 0, 0);
    this.hud.keyhint('');
    if (v.isPolice && this.police.units.some((u) => u.car === v)) {
      this.police.reportCrime(1.5, v.pos.x, v.pos.z);
    }
    // headlights for the player vehicle
    if (!v.spotlights) {
      const lightA = new THREE.SpotLight(0xfff0d2, 0, 70, 0.42, 0.45, 1.2);
      lightA.position.set(-0.6, 0.8, v.spec.len / 2 - 0.4);
      const targetA = new THREE.Object3D();
      targetA.position.set(-0.6, 0.1, v.spec.len / 2 + 14);
      const lightB = lightA.clone();
      lightB.position.x = 0.6;
      const targetB = new THREE.Object3D();
      targetB.position.set(0.6, 0.1, v.spec.len / 2 + 14);
      v.mesh.add(lightA, targetA, lightB, targetB);
      lightA.target = targetA;
      lightB.target = targetB;
      v.spotlights = [lightA, lightB];
    }
    this.updateVehicleLights(true);
  }

  exitVehicle(force = false) {
    const v = this.player.inVehicle;
    if (!v) return;
    if (!force && v.speed > 9) {
      this.toast('Slow down to get out', 'bad');
      return;
    }
    const ep = v.exitPoint();
    this.player.inVehicle = null;
    this.player.pos.set(ep.x, 0, ep.z);
    this.player.syncRig();
    this.player.rig.group.visible = !this.player.dead;
    v.occupied = false;
    v.driver = null;
    v.throttle = 0;
    v.steerInput = 0;
    v.brake = true;
    this.audio.setEngine(false);
    this.cameraShake = 0;
    if (this.cutscene) this.cutscene = null;
  }

  updateVehicleLights(force = false) {
    const night = this.environment.night > 0.32;
    for (const v of this.vehicles) {
      if (!v || v.destroyed) continue;
      v.setLights(night);
      if (v.spotlights) {
        for (const s of v.spotlights) s.intensity = night ? 55 : 0;
      }
    }
  }

  updateInteractions() {
    const p = this.player;
    this.interaction = null;
    let prompt = null;

    if (p.inVehicle) {
      prompt = { key: 'F', text: 'Exit vehicle', sub: p.inVehicle.name };
      this.hud.setPrompt(prompt);
      if (this.input.wasPressed('KeyF') || this.input.wasPressed('KeyE')) this.exitVehicle();
      return;
    }

    // mission start
    if (this.missions.available) {
      const s = this.missions.startPos;
      const d = Math.hypot(p.pos.x - s.x, p.pos.z - s.z);
      if (d < 4.2) {
        const m = this.missions.missions[this.missions.storyIndex];
        this.interaction = { type: 'mission' };
        this.hud.setPrompt({ key: 'E', text: `Start: ${m.name}`, sub: m.subtitle });
        if (this.input.wasPressed('KeyE')) {
          this.missions.start();
          this.input.flush();
        }
        return;
      }
    }

    // shops and activities
    const loc = this.economy.nearest(p.pos.x, p.pos.z, 3.4);
    if (loc) {
      this.interaction = { type: 'location', loc };
      const pr = this.economy.promptFor(loc);
      this.hud.setPrompt(pr);
      if (this.input.wasPressed('KeyE')) {
        this.economy.interact(loc);
        this.input.flush();
      }
      return;
    }

    // vehicles
    let best = null;
    let bestD = 3.6;
    for (const v of this.vehicles) {
      if (v.destroyed || v === p.inVehicle) continue;
      const d = Math.hypot(v.pos.x - p.pos.x, v.pos.z - p.pos.z);
      if (d < bestD) {
        bestD = d;
        best = v;
      }
    }
    if (best) {
      this.interaction = { type: 'vehicle', v: best };
      this.hud.setPrompt({ key: 'E', text: `Drive ${best.name}`, sub: best.kmh > 5 ? 'Moving' : 'Parked' });
      if (this.input.wasPressed('KeyE') || this.input.wasPressed('KeyF')) {
        if (Math.abs(best.signedSpeed) < 5) this.enterVehicle(best);
        else this.toast('The car is moving too fast', 'bad');
      }
      return;
    }

    this.hud.setPrompt(null);
  }

  /* ------------------------------------------------------------------ */
  /*  sim                                                               */
  /* ------------------------------------------------------------------ */

  updatePlayer(dt) {
    const p = this.player;
    const input = this.input;
    if (p.inVehicle) {
      const v = p.inVehicle;
      let throttle = 0;
      let steer = 0;
      if (input.isDown('KeyW') || input.pad.rt > 0.3) throttle += 1;
      if (input.isDown('KeyS')) throttle -= 1;
      if (input.isDown('KeyA')) steer -= 1;
      if (input.isDown('KeyD')) steer += 1;
      steer += input.pad.lx * 1.15;
      if (input.pad.a) throttle += 0.2;
      throttle = clamp(throttle, -1, 1);
      steer = clamp(steer, -1, 1);
      const handbrake = input.isDown('Space') || input.pad.b;
      v.update(dt, { throttle, steer, brake: false, handbrake });
      p.pos.copy(v.pos);
      p.heading = v.heading;
      p.update(dt, input);
      this.audio.setEngine(true, clamp(v.speed / v.spec.maxSpeed, 0, 1), Math.abs(throttle));
      this.distanceDriven += v.speed * dt * 1000;
      if (input.wasPressed('KeyH')) this.audio.horn();
      if (this.environment.night > 0.32 && !(v.spotlights && v.spotlights[0].intensity > 0)) {
        this.updateVehicleLights();
      }
    } else {
      p.update(dt, input);
      this.audio.setEngine(false);
    }
    if (this.settings.shake) {
      // camera shake set by systems; decay handled in player
    } else {
      this.cameraShake = 0;
    }
  }

  collideVehicles() {
    const list = this.vehicles;
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      if (a.destroyed) continue;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j];
        if (b.destroyed) continue;
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const minD = (a.spec.width + b.spec.width) * 0.5 + 0.12;
        const d = Math.hypot(dx, dz);
        if (d > minD || d < 1e-4) continue;
        const nx = dx / d;
        const nz = dz / d;
        const overlap = minD - d;
        a.pos.x -= nx * overlap * 0.5;
        a.pos.z -= nz * overlap * 0.5;
        b.pos.x += nx * overlap * 0.5;
        b.pos.z += nz * overlap * 0.5;
        const rvx = b.vx - a.vx;
        const rvz = b.vz - a.vz;
        const vn = rvx * nx + rvz * nz;
        if (vn < 0) {
          const imp = -vn * 0.55;
          a.vx -= nx * imp;
          a.vz -= nz * imp;
          b.vx += nx * imp;
          b.vz += nz * imp;
          if (-vn > 7) {
            const dmg = -vn * 4.5;
            a.takeDamage(dmg, null, true);
            b.takeDamage(dmg, null, true);
            this.effects.spark((a.pos.x + b.pos.x) / 2, 0.9, (a.pos.z + b.pos.z) / 2, { x: nx, y: 0.6, z: nz });
            this.audio.carHit(Math.min(1.3, -vn / 12));
            if ((a.driver === this.player || b.driver === this.player)) {
              this.cameraShake = Math.max(this.cameraShake, Math.min(0.5, -vn * 0.03));
            }
          }
        }
        a.sync();
        b.sync();
      }
    }
  }

  updateWorldEvents(dt) {
    if (this.missions.active || this.cutscene || this.player.dead) return;
    if (this.worldEvent) {
      const w = this.worldEvent;
      const d = Math.hypot(w.x - this.player.pos.x, w.z - this.player.pos.z);
      if (d > 240 || (w.thug && w.thug.dead)) {
        if (w.thug && w.thug.dead) {
          this.addMoney(w.reward, 'Mugging stopped');
          this.toast('The victim is safe', 'good');
        }
        this.worldEvent = null;
      }
      return;
    }
    this.worldEventTimer -= dt;
    if (this.worldEventTimer > 0) return;
    this.worldEventTimer = rand(100, 170);
    const p = this.player;
    const pt = this.city.sidewalkPoint(p.pos.x, p.pos.z);
    const d = Math.hypot(pt.x - p.pos.x, pt.z - p.pos.z);
    if (d < 35 || d > 160) return;
    if (this.city.blocked(pt.x, pt.z, 1)) return;
    const thug = this.peds.spawnEnemy(pt.x + 1.4, pt.z + 0.5, {
      armed: 'fists', health: 80, damage: 8, faction: 'thug', name: 'Mugger', loot: 120
    });
    const victim = this.peds.spawnCivilian(pt.x - 2, pt.z - 1);
    if (victim) {
      victim.state = 'cower';
      victim.cowerTimer = 20;
    }
    this.worldEvent = { type: 'mugging', x: pt.x, z: pt.z, thug, reward: 400, timer: 60 };
    this.toast('Mugging in progress nearby', 'bad');
  }

  simulate(dt) {
    this.time += dt;
    this.playTime += dt;
    this.environment.update(dt, this.camera, this.player.pos);
    this.city.update(dt, this.time);
    this.effects.update(dt);

    if (!this.cutscene) {
      this.updatePlayer(dt);
    } else {
      this.updateCutsceneCamera(dt);
      this.audio.setEngine(false);
    }

    this.traffic.update(dt);
    this.peds.update(dt);
    if (!this.cutscene) this.police.update(dt);
    this.combat.update(dt, this.input);
    this.missions.update(dt);
    this.economy.update(dt);
    this.collideVehicles();
    this.updateWorldEvents(dt);

    if (!this.cutscene && !this.player.dead) this.updateInteractions();
    else this.hud.setPrompt(null);

    // damaged vehicles smoke
    for (const v of this.vehicles) {
      if (v.destroyed) {
        v.smokeTimer = (v.smokeTimer || 0) - dt;
        if (v.smokeTimer <= 0) {
          v.smokeTimer = 0.25;
          this.effects.vehicleSmoke(v.pos, true);
        }
      } else if (v.health < v.maxHealth * 0.45) {
        v.smokeTimer = (v.smokeTimer || 0) - dt;
        if (v.smokeTimer <= 0) {
          v.smokeTimer = 0.18 + Math.random() * 0.25;
          this.effects.vehicleSmoke(v.pos, v.health < v.maxHealth * 0.2);
        }
      }
    }

    if (this.environment.flash > 0.55) this.weatherFlash = 0.55;

    // keep traffic headlights synced with time of day
    this.audioSirenTimer -= dt;
    if (this.audioSirenTimer <= 0) {
      this.audioSirenTimer = 2;
      this.updateVehicleLights();
    }

    this.hud.update(dt);
    if (this.hintTimer > 0) {
      this.hintTimer -= dt;
      if (this.hintTimer <= 0) this.hud.keyhint('');
    }
    if (this.player.dead && this.deadTimer === 0) this.deadTimer = dt;
  }

  updateCutsceneCamera(dt) {
    if (!this.cutscene) return;
    this.cutscene.t += dt;
    const f = this.cutscene.focus;
    const a = this.cutscene.t * 0.28 + 1.1;
    const r = 11;
    const x = f.x + Math.cos(a) * r;
    const z = f.z + Math.sin(a) * r;
    this.camera.position.set(x, 3.4 + Math.sin(a * 0.7) * 0.5, z);
    this.camera.lookAt(f.x, 1.5, f.z);
    this.city.resolveCircle({ x, z }, 0.6);
  }

  updateTitleCamera(dt) {
    this.titleT += dt;
    const a = this.titleT * 0.055 + 0.7;
    const r = 265;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    this.camera.position.set(x, 105 + Math.sin(this.titleT * 0.12) * 18, z);
    this.camera.lookAt(10, 38, 0);
  }

  enterCutscene(x, z) {
    this.cutscene = { focus: { x, z }, t: 0 };
    this.hud.setCutscene(true);
    this.input.flush();
    this.hud.setPrompt(null);
  }

  exitCutscene() {
    this.cutscene = null;
    this.hud.setCutscene(false);
    this.input.flush();
    if (this.mode === 'playing' && !this.uiBlocking) this.input.requestLock();
  }

  loop(now) {
    const raw = (now - this.last) / 1000;
    this.last = now;
    const dt = clamp(raw, 0.0001, 0.05);
    this.input.update();

    if (this.mode === 'title') {
      this.time += dt;
      this.environment.update(dt, this.camera, { x: 0, z: 0 });
      this.city.update(dt, this.time);
      this.traffic.update(dt);
      this.peds.update(dt);
      this.effects.update(dt);
      this.updateTitleCamera(dt);
    } else if (!this.uiBlocking) {
      this.simulate(dt);
    }

    this.renderer.render(this.scene, this.camera);
    this.input.endFrame();
    requestAnimationFrame(this.loop);
  }
}
