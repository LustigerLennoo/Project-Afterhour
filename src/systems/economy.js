import * as THREE from 'three';
import { clamp, money, rand } from '../core/util.js';
import { VEHICLE_SPECS } from '../entities/vehicle.js';

export const PROPERTY_PRICE = 75000;

export class EconomySystem {
  constructor(game) {
    this.game = game;
    this.time = 0;
    this.race = null;
    this.locations = [
      { id: 'guns', kind: 'guns', name: 'LOCK & LOAD', sub: 'Firearms & Armor', pos: { x: -39, z: 39 }, color: 0x6fe3ff, radius: 3.2 },
      { id: 'clothes', kind: 'clothes', name: 'THREADS', sub: 'Clothing', pos: { x: 65, z: -143 }, color: 0x6fe3ff, radius: 3.2 },
      { id: 'paint', kind: 'paint', name: 'CHROME & CO.', sub: 'Paint & Repair', pos: { x: 377, z: -143 }, color: 0x6fe3ff, radius: 3.2 },
      { id: 'food', kind: 'food', name: 'PIER 9 DINER', sub: 'Hot food', pos: { x: 65, z: 377 }, color: 0x6fe3ff, radius: 3.2 },
      { id: 'atm', kind: 'atm', name: 'NOVARA TRUST ATM', sub: 'Deposit & withdraw', pos: { x: 65, z: 65 }, color: 0x9ecfff, radius: 2.8 },
      { id: 'garage', kind: 'garage', name: 'CALLOWAY GARAGE', sub: 'Repair & respray', pos: { x: 247, z: -559 }, color: 0x6fe3ff, radius: 3.2 },
      { id: 'dealer', kind: 'dealer', name: 'VELOCE MOTORS', sub: 'Premium vehicles', pos: { x: 65, z: -39 }, color: 0x6fe3ff, radius: 3.2 },
      { id: 'race', kind: 'race', name: 'STREET RACE', sub: 'Novara circuit', pos: { x: -351, z: -455 }, color: 0xffb347, radius: 4 },
      { id: 'property', kind: 'property', name: 'CORAL STRAND CONDO', sub: 'Waterfront property', pos: { x: 500, z: 700 }, color: 0x6dffb0, radius: 4 }
    ];
    this.markers = [];
    this.buildMarkers();
    this.raceRoute = [
      { x: -364, z: -260 }, { x: -156, z: -260 }, { x: 52, z: -52 }, { x: 260, z: 156 },
      { x: 52, z: 260 }, { x: -156, z: 52 }, { x: -52, z: 260 }, { x: -364, z: 364 }
    ];
  }

  buildMarkers() {
    for (const loc of this.locations) {
      const group = new THREE.Group();
      const beamMat = new THREE.MeshBasicMaterial({
        color: loc.color, transparent: true, opacity: 0.14,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.3, 7, 12, 1, true), beamMat);
      beam.position.y = 3.5;
      group.add(beam);
      const ringGeo = new THREE.TorusGeometry(1.7, 0.05, 5, 28);
      ringGeo.rotateX(-Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: loc.color, transparent: true, opacity: 0.55 }));
      ring.position.y = 0.06;
      group.add(ring);
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.34),
        new THREE.MeshStandardMaterial({ color: loc.color, emissive: loc.color, emissiveIntensity: 1.2, roughness: 0.3 })
      );
      gem.position.y = 2.4;
      group.add(gem);
      group.position.set(loc.pos.x, 0, loc.pos.z);
      this.game.scene.add(group);
      this.markers.push({ group, beam, ring, gem, beamMat, loc });
    }
  }

  getBlips() {
    const out = [];
    for (const loc of this.locations) {
      if (loc.kind === 'property' && this.game.flags.beachHouse) continue;
      out.push({ x: loc.pos.x, z: loc.pos.z, type: loc.kind === 'property' ? 'property' : loc.kind === 'race' ? 'race' : 'shop', name: loc.name });
    }
    return out;
  }

  nearest(x, z, radius = 3.6) {
    let best = null;
    let bestD = radius;
    for (const loc of this.locations) {
      if (loc.kind === 'property' && this.game.flags.beachHouse) continue;
      const d = Math.hypot(loc.pos.x - x, loc.pos.z - z);
      if (d < bestD) {
        bestD = d;
        best = loc;
      }
    }
    return best;
  }

  promptFor(loc) {
    if (!loc) return null;
    if (loc.kind === 'race') return { key: 'E', text: 'Start street race', sub: this.race ? 'Race in progress' : '4 checkpoints · $3,500' };
    if (loc.kind === 'property') return { key: 'E', text: 'View beachfront condo', sub: money(PROPERTY_PRICE) };
    if (loc.kind === 'food') return { key: 'E', text: 'Grab a meal', sub: '$25 · restores health' };
    return { key: 'E', text: `Enter ${loc.name}`, sub: loc.sub };
  }

  interact(loc) {
    if (!loc) return;
    switch (loc.kind) {
      case 'guns':
        this.game.hud.openShop(() => this.shopData('guns'));
        break;
      case 'clothes':
        this.game.hud.openShop(() => this.shopData('clothes'));
        break;
      case 'paint':
        this.game.hud.openShop(() => this.shopData('paint'));
        break;
      case 'dealer':
        this.game.hud.openShop(() => this.shopData('dealer'));
        break;
      case 'garage':
        this.game.hud.openShop(() => this.shopData('garage'));
        break;
      case 'atm':
        this.game.hud.openShop(() => this.shopData('atm'));
        break;
      case 'food':
        if (this.game.spendMoney(25)) {
          this.game.player.heal(60);
          this.game.audio.ui('buy');
          this.game.toast('Hot meal · health restored', 'good');
          this.game.hud.setHealth();
        } else {
          this.game.audio.ui('error');
          this.game.toast('Not enough cash', 'bad');
        }
        break;
      case 'race':
        this.startRace(loc);
        break;
      case 'property':
        this.game.hud.openShop(() => this.shopData('property'));
        break;
      default:
        break;
    }
  }

  shopHeader() {
    return { wallet: this.game.money, bank: this.game.bank };
  }

  shopData(kind) {
    const g = this.game;
    const shop = this.locations.find((l) => l.kind === kind);
    const base = {
      kicker: shop?.sub || 'NOVARA BAY',
      title: shop?.name || 'SHOP',
      wallet: g.money,
      bank: g.bank
    };
    const inv = g.combat.inventory;

    if (kind === 'guns') {
      const w = (id, name, desc, price) => {
        const s = inv[id];
        const owned = s.owned;
        return {
          id,
          name,
          desc,
          price: owned ? 350 : price,
          priceLabel: owned ? 'AMMO' : money(price),
          owned,
          actionLabel: owned ? 'Buy ammo + armor' : 'Buy',
          onBuy: () => {
            if (!g.spendMoney(owned ? 350 : price)) {
              g.audio.ui('error');
              return false;
            }
            g.combat.giveWeapon(id, 30, 60);
            if (owned) g.player.addArmor(50);
            g.audio.ui('buy');
            g.toast(`${name} acquired`, 'good');
            g.hud.setHealth();
            return true;
          }
        };
      };
      return {
        ...base,
        categories: [
          {
            name: 'FIREARMS',
            items: [
              w('pistol', '9MM SIDEARM', 'Reliable. Quiet enough.', 800),
              w('smg', 'VX-9 SMG', 'Fast, loud, inaccurate.', 3500),
              w('shotgun', 'MARLIN 12', 'Room clearing, close range.', 5000),
              w('rifle', 'AR-7 CARBINE', 'Precision at distance.', 9000)
            ]
          },
          {
            name: 'PROTECTION',
            items: [
              {
                id: 'armor', name: 'BODY ARMOR', desc: 'Absorbs 100 points of damage.', price: 1200, priceLabel: money(1200),
                onBuy: () => {
                  if (!g.spendMoney(1200)) { g.audio.ui('error'); return false; }
                  g.player.addArmor(100);
                  g.audio.ui('buy');
                  g.toast('Body armor equipped', 'good');
                  g.hud.setHealth();
                  return true;
                }
              }
            ]
          }
        ]
      };
    }

    if (kind === 'clothes') {
      const outfits = Object.entries(g.playerOutfits || {}).map(([id, o]) => ({
        id, name: o.label, desc: 'Full outfit',
        price: id === 'rex' ? 0 : 450, priceLabel: id === 'rex' ? 'OWNED' : money(450),
        owned: g.ownedOutfits.includes(id),
        onBuy: () => {
          if (g.ownedOutfits.includes(id)) {
            g.player.setOutfit(id);
            g.toast('Outfit equipped', 'good');
            return true;
          }
          if (!g.spendMoney(450)) { g.audio.ui('error'); return false; }
          g.ownedOutfits.push(id);
          g.player.setOutfit(id);
          g.audio.ui('buy');
          g.toast(`${o.label} acquired`, 'good');
          return true;
        }
      }));
      return {
        ...base,
        categories: [{ name: 'OUTFITS', items: outfits }],
        footer: 'Outfits change Rex\'s appearance instantly.'
      };
    }

    if (kind === 'paint') {
      const colors = ['#b23a2e', '#1f2a36', '#e4e0d6', '#2f5f8a', '#4d7a4a', '#c9a43b', '#6b3a7a', '#25b0bc', '#24262a'];
      const veh = g.player.inVehicle;
      const items = colors.map((c, i) => ({
        id: 'paint' + i,
        name: ['CRIMSON', 'MIDNIGHT', 'PEARL', 'HARBOR BLUE', 'FOREST', 'BRASS', 'ROYAL', 'TEAL', 'GRAPHITE'][i],
        desc: 'Full respray',
        price: 500,
        priceLabel: money(500),
        disabled: !veh,
        onBuy: () => {
          const v = g.player.inVehicle;
          if (!v) { g.audio.ui('error'); g.toast('Bring a vehicle to respray', 'bad'); return false; }
          if (!g.spendMoney(500)) { g.audio.ui('error'); return false; }
          v.color = c;
          v.paintMat.color.set(c);
          v.repair();
          g.audio.ui('buy');
          g.toast('Vehicle resprayed and repaired', 'good');
          return true;
        }
      }));
      return {
        ...base,
        categories: [{
          name: 'RESPRAY — $500',
          items
        }],
        footer: veh ? `Current vehicle: ${veh.name}` : 'Bring a vehicle into the shop.'
      };
    }

    if (kind === 'dealer') {
      const mk = (type, price) => ({
        id: type, name: VEHICLE_SPECS[type].label.toUpperCase(), desc: VEHICLE_SPECS[type].cls,
        price, priceLabel: money(price),
        onBuy: () => {
          if (!g.spendMoney(price)) { g.audio.ui('error'); return false; }
          const p = g.player.pos;
          const pt = g.city.randomRoadPoint(p.x, p.z, 12, 30);
          const v = g.spawnVehicle({ type, x: pt.x, z: pt.z, heading: Math.atan2(p.x - pt.x, p.z - pt.z) });
          g.audio.ui('buy');
          g.toast(`${VEHICLE_SPECS[type].label} delivered nearby`, 'good');
          g.hud.minimapPulse?.(v.pos.x, v.pos.z);
          return true;
        }
      });
      return {
        ...base,
        categories: [{
          name: 'VEHICLES',
          items: [mk('sports', 96000), mk('muscle', 54000), mk('suv', 46000), mk('van', 32000)]
        }],
        footer: 'Purchased vehicles are delivered to the street outside.'
      };
    }

    if (kind === 'garage') {
      const veh = g.player.inVehicle;
      return {
        ...base,
        categories: [{
          name: 'SERVICE',
          items: [
            {
              id: 'repair', name: 'REPAIR CURRENT VEHICLE', desc: veh ? 'Restore bodywork to full condition' : 'Bring a vehicle here',
              price: 600, priceLabel: money(600), disabled: !veh,
              onBuy: () => {
                if (!g.player.inVehicle) return false;
                if (!g.spendMoney(600)) { g.audio.ui('error'); return false; }
                g.player.inVehicle.repair();
                g.audio.ui('buy');
                g.toast('Vehicle repaired', 'good');
                return true;
              }
            },
            {
              id: 'retrieve', name: 'RETRIEVE PERSONAL CAR', desc: 'Bring the Vulture to the garage',
              price: 0, priceLabel: 'FREE',
              onBuy: () => {
                const p = { x: 247, z: -540 };
                const v = g.spawnVehicle({ type: 'muscle', color: '#a3202a', x: p.x, z: p.z, heading: 0 });
                g.toast('Vulture delivered outside', 'good');
                g.audio.ui('buy');
                return true;
              }
            }
          ]
        }]
      };
    }

    if (kind === 'atm') {
      return {
        ...base,
        categories: [{
          name: 'NOVARA TRUST',
          items: [
            {
              id: 'deposit', name: 'DEPOSIT ALL CASH', desc: 'Keep your money safe from street crime',
              price: 0, priceLabel: 'SAFE', disabled: g.money <= 0,
              onBuy: () => {
                if (g.money <= 0) return false;
                g.bank += g.money;
                g.money = 0;
                g.audio.ui('buy');
                g.toast('Cash deposited', 'good');
                g.hud.setMoney();
                return true;
              }
            },
            {
              id: 'withdraw', name: 'WITHDRAW ALL', desc: 'Cash in hand for purchases',
              price: 0, priceLabel: 'CASH', disabled: g.bank <= 0,
              onBuy: () => {
                if (g.bank <= 0) return false;
                g.money += g.bank;
                g.bank = 0;
                g.audio.ui('buy');
                g.toast('Cash withdrawn', 'good');
                g.hud.setMoney();
                return true;
              }
            }
          ]
        }],
        footer: `Cash on hand: ${money(g.money)}  ·  Bank: ${money(g.bank)}`
      };
    }

    if (kind === 'property') {
      const owned = g.flags.beachHouse;
      return {
        ...base,
        categories: [{
          name: 'CORAL STRAND CONDO',
          items: [{
            id: 'condo', name: 'BEACHFRONT CONDO', desc: 'A safehouse with an ocean view. Respawn point and garage.',
            price: PROPERTY_PRICE, priceLabel: owned ? 'OWNED' : money(PROPERTY_PRICE), owned,
            onBuy: () => {
              if (owned) return false;
              if (!g.spendMoney(PROPERTY_PRICE)) { g.audio.ui('error'); return false; }
              g.flags.beachHouse = true;
              g.audio.ui('buy');
              g.toast('Coral Strand condo purchased', 'good');
              g.hud.banner('PROPERTY', 'CORAL STRAND', 'New safehouse', 3000);
              g.autosave();
              return true;
            }
          }]
        }]
      };
    }

    return base;
  }

  startRace(loc) {
    const g = this.game;
    if (!g.player.inVehicle) {
      g.toast('Get in a vehicle to race', 'bad');
      g.audio.ui('error');
      return;
    }
    if (g.missions.active) {
      g.toast('Finish your current job first', 'bad');
      return;
    }
    this.race = {
      step: 0,
      time: 130,
      finished: false,
      startPos: { x: loc.pos.x, z: loc.pos.z }
    };
    g.hud.banner('STREET RACE', 'NOVARA CIRCUIT', 'Eight checkpoints · 130 seconds', 3000);
    g.audio.ui('mission');
    this.updateRaceObjective();
  }

  updateRaceObjective() {
    if (!this.race) return;
    const cp = this.raceRoute[this.race.step];
    const p = this.game.player;
    const d = Math.hypot(p.pos.x - cp.x, p.pos.z - cp.z);
    this.game.hud.setObjective({
      title: 'STREET RACE',
      text: `Checkpoint ${this.race.step + 1} / ${this.raceRoute.length}`,
      distance: d,
      progress: this.race.step / this.raceRoute.length
    });
  }

  updateRace(dt) {
    const g = this.game;
    if (!this.race) return;
    const race = this.race;
    if (!g.player.inVehicle) {
      this.failRace('You left the vehicle');
      return;
    }
    race.time -= dt;
    if (race.time <= 0) {
      this.failRace('Out of time');
      return;
    }
    const cp = this.raceRoute[race.step];
    const d = Math.hypot(g.player.pos.x - cp.x, g.player.pos.z - cp.z);
    if (d < 16) {
      race.step++;
      g.audio.ui('click');
      if (race.step >= this.raceRoute.length) {
        this.race = null;
        g.addMoney(3500, 'Street race won');
        g.hud.banner('RACE WON', 'NOVARA CIRCUIT', '+$3,500', 3000);
        g.hud.clearObjective();
        g.hud.setRaceTimer(null);
        g.audio.ui('buy');
        g.autosave();
        return;
      }
      this.updateRaceObjective();
    } else {
      this.updateRaceObjective();
    }
    g.hud.setRaceTimer(Math.max(0, race.time), race.step + 1, this.raceRoute.length);
  }

  failRace(reason) {
    this.race = null;
    this.game.hud.clearObjective();
    this.game.hud.failBanner('RACE FAILED', reason);
    this.game.hud.setRaceTimer(null);
    this.game.audio.ui('error');
  }

  update(dt) {
    this.time += dt;
    for (const m of this.markers) {
      m.gem.rotation.y += dt * 1.2;
      m.gem.position.y = 2.4 + Math.sin(this.time * 2 + m.loc.pos.x * 0.1) * 0.14;
      m.beamMat.opacity = 0.1 + Math.sin(this.time * 1.8 + m.loc.pos.z * 0.1) * 0.035;
      m.ring.rotation.z += dt * 0.25;
      m.group.visible = !(m.loc.kind === 'property' && this.game.flags.beachHouse);
    }
    if (this.race) this.updateRace(dt);
  }

  getRaceBlip() {
    if (!this.race) return null;
    const cp = this.raceRoute[this.race.step];
    return { x: cp.x, z: cp.z, type: 'race' };
  }
}
