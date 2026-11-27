import * as THREE from 'three';
import { clamp, money } from '../core/util.js';

export const LOC = {
  SAFEHOUSE: { x: -351, z: -39 },
  BAR: { x: -169, z: -143 },
  GARAGE: { x: 247, z: -559 },
  CHOP: { x: 247, z: -481 },
  WAREHOUSE: { x: 481, z: 169 },
  BANK: { x: 39, z: 65 },
  PARK: { x: -247, z: -351 },
  INDUSTRIAL: { x: 377, z: -455 },
  PIER: { x: 160, z: 742 },
  CAR_LOT: { x: -359, z: 52 }
};

function d2(ax, az, bx, bz) {
  return Math.hypot(ax - bx, az - bz);
}

export class MissionSystem {
  constructor(game) {
    this.game = game;
    this.storyIndex = 0;
    this.active = null;
    this.step = null;
    this.stepIndex = -1;
    this.dialogPaused = false;
    this.spawnedPeds = [];
    this.missionCar = null;
    this.stepTime = 0;
    this.waitTime = 0;
    this.killTargets = [];
    this.markerPos = null;
    this.marker = null;
    this.missions = this.buildMissions();
    this.buildMarker();
    this.updateStartMarker();
  }

  buildMarker() {
    const group = new THREE.Group();
    const beamGeo = new THREE.CylinderGeometry(1.15, 1.55, 9, 16, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffb347,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 4.5;
    group.add(beam);
    const ringGeo = new THREE.TorusGeometry(2.1, 0.07, 6, 40);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.75 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.08;
    group.add(ring);
    const diamondGeo = new THREE.OctahedronGeometry(0.55);
    const diamondMat = new THREE.MeshStandardMaterial({
      color: 0xffb347,
      emissive: 0xff9a2e,
      emissiveIntensity: 1.4,
      metalness: 0.4,
      roughness: 0.3
    });
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.y = 3.2;
    group.add(diamond);
    this.markerVisuals = { group, beam, ring, diamond, beamMat, ringMat };
    group.visible = false;
    this.game.scene.add(group);
    this.marker = group;
  }

  setMarker(x, z) {
    this.markerPos = x === null ? null : { x, z };
    if (x === null) {
      this.marker.visible = false;
    } else {
      this.marker.visible = true;
      this.marker.position.set(x, 0, z);
    }
  }

  get available() {
    return !this.active && this.storyIndex < this.missions.length && !this.game.cutscene;
  }

  get startPos() {
    if (!this.available) return null;
    return this.missions[this.storyIndex].start;
  }

  updateStartMarker() {
    if (this.active) {
      this.setMarker(this.markerPos?.x ?? null, this.markerPos?.z ?? null);
      return;
    }
    if (this.available) this.setMarker(this.missions[this.storyIndex].start.x, this.missions[this.storyIndex].start.z);
    else this.setMarker(null, null);
  }

  start() {
    if (!this.available) return false;
    const m = this.missions[this.storyIndex];
    this.active = m;
    this.spawnedPeds = [];
    this.missionCar = null;
    this.stepIndex = -1;
    this.step = null;
    this.dialogPaused = false;
    this.game.audio.ui('mission');
    this.game.hud.banner('MISSION', m.name, m.subtitle || '', 3000);
    if (m.setup) m.setup(this.game, this);
    this.setMarker(null, null);
    if (m.intro && m.intro.length) {
      this.playDialogue(m.intro, () => this.advance());
    } else {
      this.advance();
    }
    return true;
  }

  playDialogue(lines, onDone) {
    this.dialogPaused = true;
    const focus = this.markerPos || { x: this.game.player.pos.x, z: this.game.player.pos.z };
    this.game.enterCutscene(focus.x, focus.z);
    this.game.hud.playDialogue(lines, () => {
      this.dialogPaused = false;
      this.game.exitCutscene();
      onDone();
    });
  }

  advance() {
    if (!this.active) return;
    this.stepIndex++;
    if (this.stepIndex >= this.active.steps.length) {
      this.complete();
      return;
    }
    this.enterStep();
  }

  enterStep() {
    const step = this.active.steps[this.stepIndex];
    this.step = step;
    this.stepTime = 0;
    this.waitTime = step.seconds || 0;
    this.killTargets = [];
    this.currentKills = 0;
    this.setMarker(null, null);
    this.game.hud.setObjective({
      title: this.active.name,
      text: step.text || '',
      distance: null,
      progress: null
    });

    if (step.enter) step.enter(this.game, this);

    if (step.type === 'dialog') {
      this.playDialogue(step.lines || [], () => this.advance());
      return;
    }
    if (step.type === 'choice') {
      this.playChoice(step);
      return;
    }
    if (step.marker && step.pos) this.setMarker(step.pos.x, step.pos.z);
    if (step.setWanted !== undefined) this.game.police.setWanted(step.setWanted);
    if (step.type === 'kill') this.spawnKillStep(step);
    if (step.onStart) step.onStart(this.game, this);
    this.refreshObjective();
  }

  playChoice(step) {
    this.dialogPaused = true;
    const focus = this.markerPos || { x: this.game.player.pos.x, z: this.game.player.pos.z };
    this.game.enterCutscene(focus.x, focus.z);
    this.game.hud.showChoice(step.prompt, step.options.map((o) => o.label), (idx) => {
      this.dialogPaused = false;
      this.game.exitCutscene();
      const opt = step.options[idx];
      if (opt.onPick) opt.onPick(this.game, this);
      this.advance();
    });
  }

  spawnEnemy(x, z, opts = {}) {
    const ped = this.game.peds.spawnEnemy(x, z, opts);
    this.spawnedPeds.push(ped);
    return ped;
  }

  spawnKillStep(step) {
    const spawns = step.spawns || [];
    this.killTargets = [];
    for (const s of spawns) {
      const ped = this.spawnEnemy(s.x, s.z, step.enemy || {});
      this.killTargets.push(ped);
    }
    if (step.extraGuards) {
      for (let i = 0; i < step.extraGuards; i++) {
        const ang = Math.random() * Math.PI * 2;
        const ped = this.spawnEnemy(step.pos.x + Math.cos(ang) * 9, step.pos.z + Math.sin(ang) * 9, step.enemy || {});
        this.killTargets.push(ped);
      }
    }
  }

  refreshObjective() {
    if (!this.active || !this.step) return;
    const step = this.step;
    let distance = null;
    if (this.markerPos) {
      distance = d2(this.game.player.pos.x, this.game.player.pos.z, this.markerPos.x, this.markerPos.z);
    }
    let progress = null;
    if (step.type === 'kill') {
      const alive = this.killTargets.filter((p) => p && !p.dead).length;
      progress = 1 - alive / Math.max(1, this.killTargets.length);
      this.game.hud.setObjective({
        title: this.active.name,
        text: `${step.text || 'Eliminate the targets'}  ·  ${alive} left`,
        distance,
        progress
      });
    } else if (step.type === 'wait') {
      progress = 1 - this.waitTime / (step.seconds || 1);
      this.game.hud.setObjective({
        title: this.active.name,
        text: `${step.text || 'Hold position'}  ·  ${Math.ceil(this.waitTime)}s`,
        distance,
        progress
      });
    } else if (step.type === 'evade') {
      this.game.hud.setObjective({
        title: this.active.name,
        text: this.game.police.searching ? 'Stay out of sight — police are searching' : 'Lose the police',
        distance: null,
        progress: null
      });
    } else {
      this.game.hud.setObjective({
        title: this.active.name,
        text: step.text || '',
        distance,
        progress
      });
    }
  }

  update(dt) {
    if (!this.active) {
      this.updateStartMarker();
      if (this.marker.visible) {
        this.animateMarker(dt);
      }
      return;
    }
    this.animateMarker(dt);
    if (this.dialogPaused) return;
    const step = this.step;
    if (!step) return;
    this.stepTime += dt;

    if (this.missionCar && this.missionCar.destroyed && step.failOnCarDestroy) {
      this.fail('The vehicle was destroyed');
      return;
    }
    if (this.markerPos) {
      const p = this.game.player;
      const d = d2(p.pos.x, p.pos.z, this.markerPos.x, this.markerPos.z);
      if (d > 12) this.refreshObjective();
    }

    switch (step.type) {
      case 'goto': {
        const p = this.game.player;
        const d = d2(p.pos.x, p.pos.z, step.pos.x, step.pos.z);
        if (d < (step.radius || 6)) {
          if (step.requireVehicle && !p.inVehicle) {
            this.game.hud.setObjective({
              title: this.active.name,
              text: step.vehicleText || 'Get in a vehicle first',
              distance: d,
              progress: null
            });
            break;
          }
          if (step.onArrive) step.onArrive(this.game, this);
          this.advance();
        }
        break;
      }
      case 'deliver': {
        const p = this.game.player;
        const d = d2(p.pos.x, p.pos.z, step.pos.x, step.pos.z);
        if (this.missionCar && this.missionCar.destroyed) {
          this.fail('You destroyed the merchandise');
          return;
        }
        if (d < (step.radius || 8)) {
          if (p.inVehicle && p.inVehicle === this.missionCar) {
            if (step.onArrive) step.onArrive(this.game, this);
            this.advance();
          } else {
            this.game.hud.setObjective({
              title: this.active.name,
              text: 'Deliver the vehicle — you must be driving it',
              distance: d,
              progress: null
            });
          }
        }
        break;
      }
      case 'kill': {
        const alive = this.killTargets.filter((q) => q && !q.dead).length;
        if (alive === 0) {
          if (step.onClear) step.onClear(this.game, this);
          this.advance();
        }
        break;
      }
      case 'stealCar': {
        const car = this.missionCar;
        if (!car) {
          this.advance();
          break;
        }
        if (car.destroyed) {
          this.fail('The car was destroyed');
          return;
        }
        if (this.game.player.inVehicle === car) {
          if (step.onSteal) step.onSteal(this.game, this);
          car.isTraffic = false;
          this.advance();
        }
        break;
      }
      case 'wait': {
        this.waitTime -= dt;
        this.refreshObjective();
        if (step.spawnAt && Math.floor(this.stepTime) !== Math.floor(this.stepTime - dt)) {
          const n = Math.floor(this.stepTime);
          if (n % 12 === 6 && step.spawnAt) {
            for (let i = 0; i < 2; i++) {
              const ang = Math.random() * Math.PI * 2;
              this.spawnEnemy(step.pos.x + Math.cos(ang) * 10, step.pos.z + Math.sin(ang) * 10, { armed: 'pistol', health: 90, faction: 'thug' });
            }
          }
        }
        if (this.game.player.dead) return;
        if (this.waitTime <= 0) {
          if (step.onComplete) step.onComplete(this.game, this);
          this.advance();
        }
        break;
      }
      case 'evade': {
        if (this.game.police.wanted === 0) {
          this.advance();
        }
        break;
      }
      case 'dialogueWait': {
        break;
      }
      default:
        break;
    }
  }

  animateMarker(dt) {
    if (!this.marker.visible) return;
    const t = this.game.time;
    this.markerVisuals.diamond.rotation.y += dt * 1.6;
    this.markerVisuals.diamond.position.y = 3.2 + Math.sin(t * 2) * 0.18;
    this.markerVisuals.beamMat.opacity = 0.12 + Math.sin(t * 2) * 0.04;
    this.markerVisuals.ring.rotation.z += dt * 0.4;
  }

  complete() {
    if (!this.active) return;
    this.dialogPaused = false;
    this.game.hud.cancelChoice();
    this.game.hud.hideDialogue();
    this.game.exitCutscene();
    const m = this.active;
    this.game.addMoney(m.reward, 'Mission complete');
    this.game.completedMissions.push(m.id);
    this.game.hud.banner('MISSION COMPLETE', m.name, money(m.reward), 3800);
    this.game.audio.ui('buy');
    this.setMarker(null, null);
    if (m.onComplete) m.onComplete(this.game, this);
    for (const ped of this.spawnedPeds) {
      if (ped && !ped.dead) ped.dispose();
    }
    this.spawnedPeds = [];
    this.active = null;
    this.step = null;
    if (this.missionCar && !this.missionCar.occupied) this.game.removeVehicle(this.missionCar);
    this.missionCar = null;
    this.game.hud.clearObjective();
    this.storyIndex++;
    this.game.autosave();
    if (this.storyIndex >= this.missions.length) {
      this.game.onStoryComplete();
    } else {
      this.updateStartMarker();
      this.game.hud.toast(`New job available at ${this.missions[this.storyIndex].startName || 'the bar'}`, 'good');
    }
  }

  fail(reason) {
    if (!this.active) return;
    this.active = null;
    this.step = null;
    this.dialogPaused = false;
    this.game.hud.cancelChoice();
    this.game.hud.hideDialogue();
    this.game.exitCutscene();
    this.game.hud.clearObjective();
    this.game.hud.failBanner('MISSION FAILED', reason);
    for (const ped of this.spawnedPeds) {
      if (ped && !ped.dead) ped.dispose();
    }
    this.spawnedPeds = [];
    if (this.missionCar && !this.missionCar.occupied) this.game.removeVehicle(this.missionCar);
    this.missionCar = null;
    this.game.police.clear(true);
    this.game.hud.toast('Return to the marker to retry', 'bad');
    this.updateStartMarker();
  }

  buildMissions() {
    const g = this.game;
    const P = LOC;
    return [
      {
        id: 'homecoming',
        name: 'HOMECOMING',
        subtitle: 'Eight years is a long time',
        start: P.SAFEHOUSE,
        startName: 'the safehouse',
        reward: 500,
        intro: [
          { sp: 'MARA', text: 'Eight years. You look like hell, Rex.' },
          { sp: 'REX', text: 'Missed you too.' },
          { sp: 'MARA', text: "The garage is still standing. Barely. I left the Vulture out front — take it, get your bearings." },
          { sp: 'REX', text: "Who's paying the rent?" },
          { sp: 'MARA', text: "Tav. Which means she owns you now. Don't keep her waiting." }
        ],
        steps: [
          { type: 'goto', pos: P.GARAGE, radius: 8, text: 'Drive to the garage in Kestrel Yards', marker: true },
          {
            type: 'dialog',
            lines: [
              { sp: 'MARA', text: "The city ate itself while you were gone. Kade runs the docks now. Runs half the badges, too." },
              { sp: 'REX', text: 'Kade.' },
              { sp: 'MARA', text: "Don't. Not yet. Get settled. Tav's got work, and work pays." }
            ]
          }
        ],
        onComplete: (game) => {
          game.flags.safehouseUnlocked = true;
          game.hud.toast('Safehouse garage unlocked', 'good');
        }
      },
      {
        id: 'collections',
        name: 'COLLECTIONS',
        subtitle: 'Words, not weapons',
        start: P.BAR,
        startName: 'the Rusty Anchor',
        reward: 1200,
        intro: [
          { sp: 'TAV', text: 'Rex Calloway. The prodigal driver, back from the dead.' },
          { sp: 'REX', text: 'Tav.' },
          { sp: 'TAV', text: 'Three men owe me money. They are in the alley off Mercer, feeling brave.' },
          { sp: 'REX', text: 'And you want me to reason with them.' },
          { sp: 'TAV', text: 'You were always good with words.' }
        ],
        steps: [
          { type: 'goto', pos: { x: -156, z: -91 }, radius: 7, text: 'Go to the alley off Mercer', marker: true },
          {
            type: 'dialog',
            lines: [
              { sp: 'TAV', text: "That's the alley. They're not listening to reason. Try something louder." }
            ]
          },
          {
            type: 'kill',
            text: 'Take down the debtors',
            marker: true,
            pos: { x: -156, z: -91 },
            spawns: [
              { x: -152, z: -95 }, { x: -160, z: -88 }, { x: -148, z: -84 }
            ],
            enemy: { armed: 'fists', health: 80, damage: 7, name: 'Debtor' }
          },
          {
            type: 'goto',
            pos: { x: -156, z: -91 },
            radius: 3,
            text: 'Collect the debt money',
            marker: true,
            onArrive: (game) => {
              game.addMoney(800, 'Debt collected');
              game.toast('Collected $800', 'good');
            }
          },
          { type: 'goto', pos: P.BAR, radius: 7, text: 'Return to the Rusty Anchor', marker: true }
        ]
      },
      {
        id: 'hotwheels',
        name: 'HOT WHEELS',
        subtitle: 'A very particular collector',
        start: P.BAR,
        startName: 'the Rusty Anchor',
        reward: 2500,
        intro: [
          { sp: 'TAV', text: "A collector wants a '71 Vulture. Black, red stripe, parked on Ninth." },
          { sp: 'REX', text: 'And the owner?' },
          { sp: 'TAV', text: 'Does not know yet. Bring it to the chop shop in one piece. The paint is worth more than you are.' }
        ],
        steps: [
          {
            type: 'stealCar',
            text: 'Steal the Vulture',
            marker: true,
            pos: P.CAR_LOT,
            carConfig: { type: 'muscle', color: '#a3202a', x: P.CAR_LOT.x, z: P.CAR_LOT.z, heading: Math.PI * 0.5 },
            enter: (game, mission) => {
              mission.missionCar = game.spawnVehicle(mission.step.carConfig);
              mission.missionCar.mission = true;
              mission.setMarker(mission.missionCar.pos.x, mission.missionCar.pos.z);
            },
            onSteal: (game) => {
              game.police.setWanted(2);
              game.toast('The owner called it in — two stars', 'bad');
            }
          },
          {
            type: 'deliver',
            text: 'Deliver the Vulture to the chop shop',
            marker: true,
            pos: P.CHOP,
            radius: 9,
            failOnCarDestroy: true,
            onArrive: (game) => {
              game.toast('The collector is very happy', 'good');
            }
          },
          { type: 'evade', text: 'Lose the police' }
        ]
      },
      {
        id: 'badsignal',
        name: 'BAD SIGNAL',
        subtitle: 'Borrowing a shipping manifest',
        start: P.BAR,
        startName: 'the Rusty Anchor',
        reward: 4500,
        intro: [
          { sp: 'TAV', text: 'Kade keeps a shipping manifest in the Dockside warehouse. I want it.' },
          { sp: 'REX', text: 'You want me to rob a man who owns half the port.' },
          { sp: 'TAV', text: 'Borrow. The word is borrow. Try not to make a scene.' }
        ],
        steps: [
          { type: 'goto', pos: P.WAREHOUSE, radius: 8, text: 'Drive to the Dockside warehouse', marker: true },
          {
            type: 'dialog',
            lines: [
              { sp: 'TAV', text: "Those are Kade's guards. I count five. You have a gun. Do the math." }
            ]
          },
          {
            type: 'kill',
            text: 'Clear the warehouse guards',
            marker: true,
            pos: P.WAREHOUSE,
            spawns: [
              { x: 470, z: 158 }, { x: 492, z: 160 }, { x: 466, z: 182 }, { x: 494, z: 184 }, { x: 481, z: 198 }
            ],
            enemy: { armed: 'pistol', health: 100, faction: 'thug', name: 'Kade Guard' }
          },
          {
            type: 'goto',
            pos: { x: 481, z: 169 },
            radius: 3,
            text: 'Grab the shipping manifest',
            marker: true,
            onArrive: (game) => {
              game.toast('Manifest acquired — the alarm is live', 'bad');
              game.police.setWanted(3);
              game.combat.giveWeapon('shotgun', 8, 16);
              game.hud.toast('Shotgun acquired', 'good');
            }
          },
          { type: 'evade', text: 'Lose the police' },
          { type: 'goto', pos: P.BAR, radius: 7, text: 'Bring the manifest to Tav', marker: true }
        ]
      },
      {
        id: 'longhaul',
        name: 'THE LONG HAUL',
        subtitle: 'Federal Trust, Kessler Avenue',
        start: P.BAR,
        startName: 'the Rusty Anchor',
        reward: 14000,
        intro: [
          { sp: 'TAV', text: "One job. Real money. The Federal Trust on Kessler." },
          { sp: 'REX', text: "You're insane." },
          { sp: 'TAV', text: "I'm rich. There's a difference. Pick up the crew first." }
        ],
        steps: [
          { type: 'goto', pos: P.PARK, radius: 8, text: 'Pick up the crew in Verdant Park', marker: true },
          {
            type: 'dialog',
            lines: [
              { sp: 'CREW', text: "Calloway. Heard you used to drive for Kade." },
              { sp: 'REX', text: 'I used to do a lot of things.' }
            ]
          },
          { type: 'goto', pos: P.INDUSTRIAL, radius: 8, text: 'Pick up the second crew in Kestrel Yards', marker: true },
          {
            type: 'dialog',
            lines: [
              { sp: 'CREW', text: "Vault cracker's in. Says you owe him a drink." },
              { sp: 'REX', text: "I'll buy him the bar." }
            ]
          },
          { type: 'goto', pos: P.BANK, radius: 9, text: 'Drive the crew to Federal Trust', marker: true },
          {
            type: 'wait',
            text: 'Hold the bank while the crew cracks the vault',
            marker: true,
            pos: P.BANK,
            seconds: 45,
            setWanted: 3,
            spawnAt: true,
            enter: (game) => {
              game.toast('Hold position — police are responding', 'bad');
              game.hud.banner('ALARM', 'FEDERAL TRUST', 'Hold the line', 2600);
            }
          },
          {
            type: 'goto',
            pos: P.BANK,
            radius: 3,
            text: 'Grab the money',
            marker: true,
            onArrive: (game) => {
              game.addMoney(6000, 'Bank score');
              game.police.setWanted(4);
              game.hud.toast('$6,000 secured', 'good');
            }
          },
          { type: 'evade', text: 'Lose the police with the money' },
          { type: 'goto', pos: P.GARAGE, radius: 8, text: 'Bring the score to the garage', marker: true }
        ]
      },
      {
        id: 'themole',
        name: 'THE MOLE',
        subtitle: 'A meeting at the pier',
        start: P.PIER,
        startName: 'Coral Strand pier',
        reward: 8000,
        intro: [
          { sp: 'VANCE', text: 'Rex Calloway. Eight years for a fire you did not set.' },
          { sp: 'REX', text: 'You wrote the file.' },
          { sp: 'VANCE', text: "Kade set you up. I can prove it — for a price. Give me the ledger and I'll bury him. And your record." },
          { sp: 'REX', text: 'And if I keep it?' },
          { sp: 'VANCE', text: "Then you're just another dead man on the pier." }
        ],
        steps: [
          {
            type: 'choice',
            prompt: 'Do you hand Detective Vance the ledger?',
            options: [
              {
                label: 'Hand over the ledger',
                onPick: (game) => {
                  game.flags.vanceDeal = true;
                  game.addMoney(8000, 'Vance paid');
                  game.police.setWanted(3);
                  game.toast('Vance wired $8,000 — something feels wrong', 'bad');
                }
              },
              {
                label: 'Keep the ledger',
                onPick: (game) => {
                  game.flags.keptLedger = true;
                  game.police.setWanted(3);
                  game.toast('Vance whistled. Kade\'s men are close.', 'bad');
                }
              }
            ]
          },
          {
            type: 'dialog',
            lines: [
              { sp: 'VANCE', text: "You should have taken the money, Calloway." },
              { sp: 'REX', text: "I never was good at listening." }
            ]
          },
          {
            type: 'kill',
            text: "Fight off Kade's men",
            marker: false,
            pos: P.PIER,
            spawns: [
              { x: 175, z: 728 }, { x: 148, z: 720 }, { x: 182, z: 750 }, { x: 140, z: 748 }
            ],
            enemy: { armed: 'smg', health: 110, name: "Kade's Enforcer" }
          },
          { type: 'evade', text: 'Lose the police' }
        ],
        onComplete: (game) => {
          game.hud.toast('Vance is off the board. For now.', 'good');
        }
      },
      {
        id: 'kingtide',
        name: 'KING TIDE',
        subtitle: 'The docks. The end.',
        start: P.BAR,
        startName: 'the Rusty Anchor',
        reward: 50000,
        intro: [
          { sp: 'TAV', text: "Kade's at the docks. He knows about the ledger." },
          { sp: 'REX', text: 'Good.' },
          { sp: 'TAV', text: "This isn't a job, Rex. This is the end of one." }
        ],
        steps: [
          { type: 'goto', pos: P.WAREHOUSE, radius: 9, text: 'Drive to the Dockside warehouse', marker: true },
          {
            type: 'kill',
            text: "Take down Kade's lieutenants",
            marker: true,
            pos: P.WAREHOUSE,
            spawns: [
              { x: 468, z: 152 }, { x: 496, z: 170 }, { x: 470, z: 192 }
            ],
            enemy: { armed: 'rifle', health: 240, accuracy: 0.5, damage: 12, name: "Kade's Lieutenant" }
          },
          {
            type: 'dialog',
            lines: [
              { sp: 'KADE', text: "Eight years and you came back for this? The city doesn't even remember your name." },
              { sp: 'REX', text: 'It will.' },
              { sp: 'KADE', text: "You should have stayed in that cell. It was safer." }
            ],
            enter: (game, mission) => {
              game.police.setWanted(0);
              game.police.clear(true);
            }
          },
          {
            type: 'kill',
            text: 'End it. Take down Dorian Kade',
            marker: true,
            pos: { x: 481, z: 172 },
            spawns: [{ x: 481, z: 176 }],
            enemy: {
              armed: 'smg', health: 450, boss: true, damage: 15, accuracy: 0.55,
              fireRate: 0.55, name: 'DORIAN KADE', loot: 0
            },
            onClear: (game) => {
              game.flags.kadeDead = true;
            }
          },
          {
            type: 'dialog',
            lines: [
              { sp: 'REX', text: "It's over, Kade." },
              { sp: 'KADE', text: 'The city always collects, Calloway. One way or another.' },
              { sp: 'MARA', text: "Rex? The harbor's clear. Come home." }
            ]
          }
        ]
      }
    ];
  }
}
