import { clamp, money } from '../core/util.js';
import { GROUND_EXT, GHALF, HALF, DISTRICT_INFO } from '../world/city.js';
import { WEAPONS } from '../systems/combat.js';

const STAR_COUNT = 5;

export class HUD {
  constructor(game) {
    this.game = game;
    this.root = document.getElementById('ui');
    this.time = 0;
    this.bannerTimer = 0;
    this.dialogue = null;
    this.choice = null;
    this.shopProvider = null;
    this.shopScreenOpen = false;
    this.mapOpen = false;
    this.pauseOpen = false;
    this.settingsOpen = false;
    this.wheelOn = false;
    this.moneyShown = game.money;
    this._lastDistrict = '';
    this._lastClock = '';
    this._lastMeta = '';
    this._promptKey = '';
    this._build();
    this.ctx = this.el.minimap.getContext('2d');
    this.bigCtx = this.el.bigmap.getContext('2d');
    this.buildSegments();
    this.setWanted(0, false);
    this.setMoney(true);
    this.setHealth();
    this.setWeapon();
  }

  _build() {
    this.root.innerHTML = `
      <div class="hud" id="hud">
        <div class="vignette"></div>
        <div class="dmg" id="dmg"></div>
        <div class="objective" id="objective">
          <div class="kicker" id="objKicker">MISSION</div>
          <div class="obj-title" id="objTitle"></div>
          <div class="obj-text" id="objText"></div>
          <div class="bar"><i id="objBar"></i></div>
          <div class="obj-dist" id="objDist"></div>
        </div>
        <div class="topright">
          <div class="money" id="money">$0</div>
          <div class="wanted" id="wanted">${'<span>★</span>'.repeat(STAR_COUNT)}</div>
          <div class="meta"><span id="clock">17:00</span><i></i><span id="wantedState">CLEAR</span><i></i><span class="wx" id="weather">CLEAR</span></div>
        </div>
        <div class="minimap-wrap">
          <div class="minimap-ring">
            <canvas id="minimap" width="420" height="420"></canvas>
            <div class="map-north">N</div>
            <div class="minimap-meta"><span class="district" id="district">FINANCIAL DISTRICT</span><span class="coords" id="coords">0 · 0</span></div>
          </div>
          <div class="status">
            <div class="barhp" id="hp"></div>
            <div class="barhp" id="armorBar"></div>
            <div class="player-tag"><b>REX CALLOWAY</b><span id="pstate">ON FOOT</span></div>
          </div>
        </div>
        <div class="raceinfo" id="raceinfo"></div>
        <div class="speedo" id="speedo"><b id="speedVal">0</b><span>KM/H</span><span class="gear" id="gearVal">D</span><span class="veh" id="vehName"></span></div>
        <div class="weapon-card" id="weaponCard">
          <div class="w-name" id="wName">9MM SIDEARM</div>
          <div class="w-type" id="wType">PISTOL</div>
          <div class="w-ammo"><span id="wAmmo">12</span> <span id="wReserve">/ 48</span></div>
          <div class="w-sil" id="wReload"></div>
        </div>
        <div class="crosshair" id="crosshair"><i></i><i></i><i></i><i></i><b></b></div>
        <div class="prompt" id="prompt"></div>
        <div class="keyhint" id="keyhint"></div>
        <div class="subtitle" id="subtitle"><div class="spk" id="spk"></div><div class="line" id="line"></div><div class="next">SPACE</div></div>
        <div class="toasts" id="toasts"></div>
        <div class="banner" id="banner"><div class="b-kick" id="bKick"></div><div class="b-title" id="bTitle"></div><div class="b-sub" id="bSub"></div><div class="b-rule"></div></div>
        <div class="fail-banner" id="failBanner"><h3 id="failTitle">MISSION FAILED</h3><p id="failText"></p></div>
        <div class="letterbox" id="letterbox"><i></i><i></i></div>
        <div class="flash" id="flash"></div>
      </div>

      <div class="wheel-screen" id="wheelScreen">
        <div class="wheel">
          <div class="wheel-center"><div class="kicker">EQUIPPED</div><div class="wn" id="wheelName">PISTOL</div><div class="wa" id="wheelAmmo">12 / 48</div></div>
          <div id="wheelItems"></div>
        </div>
      </div>

      <div class="screen" id="shopScreen">
        <div class="screen-box shop-box panel">
          <div class="screen-head">
            <div><div class="kicker" id="shopKicker">NOVARA BAY</div><h2 id="shopTitle">SHOP</h2></div>
            <span class="screen-close">ESC <kbd>CLOSE</kbd></span>
          </div>
          <div class="shop-wallet"><span>CASH ON HAND</span><b id="shopWallet">$0</b></div>
          <div id="shopContent"></div>
          <div class="shop-cat" id="shopFooter"></div>
        </div>
      </div>

      <div class="map-screen" id="mapScreen">
        <div class="map-canvas-wrap"><canvas id="bigmap" width="1400" height="1400"></canvas></div>
        <div class="map-side">
          <div class="kicker">NOVARA BAY</div>
          <h2>THE CITY</h2>
          <div class="sub" id="mapDistrict">FINANCIAL DISTRICT</div>
          <div class="legend">
            <div><i class="you"></i> You</div>
            <div><i class="mission"></i> Objective</div>
            <div><i class="shop"></i> Shops & services</div>
            <div><i class="race"></i> Activities</div>
            <div><i class="property"></i> Property</div>
            <div><i class="police"></i> Police</div>
          </div>
          <div class="map-hint">
            <b>M</b> close map<br/>
            <b>ESC</b> pause menu<br/>
            Five districts, one long night.
          </div>
          <button class="btn ghost" id="mapClose" style="margin-top:18px;width:100%;justify-content:center">CLOSE MAP</button>
        </div>
      </div>

      <div class="screen" id="pauseScreen">
        <div class="screen-box panel">
          <div class="screen-head">
            <div><div class="kicker">NOVARA BAY</div><h2>PAUSED</h2></div>
            <span class="screen-close">ESC <kbd>RESUME</kbd></span>
          </div>
          <div class="pause-grid">
            <div class="pause-nav">
              <button class="btn primary" data-pause="resume">RESUME</button>
              <button class="btn" data-pause="map">CITY MAP</button>
              <button class="btn" data-pause="save">SAVE GAME</button>
              <button class="btn" data-pause="load">LOAD LAST SAVE</button>
              <button class="btn" data-pause="settings">SETTINGS</button>
              <button class="btn" data-pause="title">QUIT TO TITLE</button>
            </div>
            <div class="pause-info" id="pauseInfo"></div>
          </div>
        </div>
      </div>

      <div class="screen" id="settingsScreen" style="z-index:70">
        <div class="screen-box panel" style="max-width:700px">
          <div class="screen-head">
            <div><div class="kicker">SYSTEM</div><h2>SETTINGS</h2></div>
            <span class="screen-close">ESC <kbd>BACK</kbd></span>
          </div>
          <div class="settings-grid">
            <div class="setting"><span>Look sensitivity</span><input type="range" id="setSens" min="0.3" max="2.5" step="0.05"><span class="val" id="setSensV">1.00</span></div>
            <div class="setting"><span>Master volume</span><input type="range" id="setVol" min="0" max="1" step="0.02"><span class="val" id="setVolV">75%</span></div>
            <div class="setting"><span>Graphics quality</span><div class="seg-ctrl" id="setQuality"><button data-q="low">LOW</button><button data-q="medium">MEDIUM</button><button data-q="high">HIGH</button></div><span></span></div>
            <div class="setting"><span>Camera shake</span><div class="seg-ctrl" id="setShake"><button data-s="0">OFF</button><button data-s="1">ON</button></div><span></span></div>
            <div class="setting"><span>Hints</span><div class="seg-ctrl" id="setHints"><button data-h="0">OFF</button><button data-h="1">ON</button></div><span></span></div>
          </div>
          <div class="shop-cat">Controls — WASD move · Mouse look · Shift sprint · C crouch · Space jump · E interact · F vehicle · LMB fire · RMB aim · R reload · Q cycle · Tab weapon wheel · M map · Esc pause</div>
          <button class="btn ghost" id="settingsClose" style="margin-top:20px">BACK</button>
        </div>
      </div>

      <div class="screen" id="choiceScreen" style="z-index:65">
        <div class="screen-box panel" style="max-width:600px">
          <div class="kicker">DECISION</div>
          <h2 style="font-family:var(--cond);font-size:26px;letter-spacing:.06em;text-transform:uppercase;margin:8px 0 22px" id="choicePrompt"></h2>
          <div id="choiceOptions" style="display:flex;flex-direction:column;gap:8px"></div>
        </div>
      </div>

      <div class="wasted" id="wasted">
        <h1>WASTED</h1>
        <p id="wastedSub">The city always collects</p>
        <button class="btn primary" id="wastedBtn">CONTINUE</button>
      </div>

      <div class="wasted" id="ending" style="background:linear-gradient(180deg, rgba(4,6,10,0.96), rgba(8,9,12,0.99));">
        <div class="kicker" style="margin-bottom:12px">NOVARA BAY</div>
        <h1 id="endingTitle" style="font-size:clamp(40px,7vw,90px);letter-spacing:.1em;color:#f4f7fb">KING TIDE</h1>
        <p id="endingText" style="max-width:640px;text-align:center;line-height:1.9;letter-spacing:.05em;color:#a9b4c2;text-transform:none;font-size:13px"></p>
        <div class="pause-info" id="endingStats" style="margin-top:22px;text-align:left;min-width:320px"></div>
        <button class="btn primary" id="endingBtn" style="margin-top:24px">CONTINUE EXPLORING</button>
      </div>

      <div class="title-screen" id="title">
        <div class="title-brand"><span class="l1">NOVARA</span><span class="l2">BAY</span></div>
        <div class="title-rule"><i></i><span>AN OPEN WORLD CRIME SAGA</span></div>
        <div class="title-tagline">The city always collects.</div>
        <div class="title-menu">
          <button class="btn primary" id="btnNew">NEW GAME</button>
          <button class="btn" id="btnContinue">CONTINUE</button>
          <button class="btn" id="btnSettings">SETTINGS</button>
        </div>
        <div class="title-controls">
          <div class="ctrl-col"><b>WASD</b> MOVE<br/><b>MOUSE</b> LOOK<br/><b>SHIFT</b> SPRINT<br/><b>C</b> CROUCH</div>
          <div class="ctrl-col"><b>E</b> INTERACT / DRIVE<br/><b>LMB</b> FIRE<br/><b>RMB</b> AIM<br/><b>TAB</b> WEAPONS</div>
          <div class="ctrl-col"><b>M</b> MAP<br/><b>ESC</b> PAUSE<br/><b>H</b> HORN<br/><b>SPACE</b> JUMP</div>
        </div>
        <div class="title-foot"><span>© NOVARA BAY — ORIGINAL WORK</span><span id="titleBuild">VERTICAL SLICE BUILD 1.0</span></div>
      </div>
    `;

    const $ = (id) => this.root.querySelector('#' + id);
    this.el = {
      hud: $('hud'), objective: $('objective'), objTitle: $('objTitle'), objText: $('objText'),
      objKicker: $('objKicker'), objBar: $('objBar'), objDist: $('objDist'),
      money: $('money'), wanted: $('wanted'), wantedState: $('wantedState'), clock: $('clock'), weather: $('weather'),
      minimap: $('minimap'), district: $('district'), coords: $('coords'), hp: $('hp'), armorBar: $('armorBar'),
      pstate: $('pstate'), speedo: $('speedo'), speedVal: $('speedVal'), gearVal: $('gearVal'), vehName: $('vehName'),
      weaponCard: $('weaponCard'), wName: $('wName'), wType: $('wType'), wAmmo: $('wAmmo'), wReserve: $('wReserve'),
      wReload: $('wReload'), crosshair: $('crosshair'), prompt: $('prompt'), keyhint: $('keyhint'),
      subtitle: $('subtitle'), spk: $('spk'), line: $('line'), toasts: $('toasts'),
      banner: $('banner'), bKick: $('bKick'), bTitle: $('bTitle'), bSub: $('bSub'),
      failBanner: $('failBanner'), failTitle: $('failTitle'), failText: $('failText'),
      letterbox: $('letterbox'), flash: $('flash'), dmg: $('dmg'), raceinfo: $('raceinfo'),
      wheelScreen: $('wheelScreen'), wheelItems: $('wheelItems'), wheelName: $('wheelName'), wheelAmmo: $('wheelAmmo'),
      shopScreen: $('shopScreen'), shopKicker: $('shopKicker'), shopTitle: $('shopTitle'), shopWallet: $('shopWallet'),
      shopContent: $('shopContent'), shopFooter: $('shopFooter'),
      mapScreen: $('mapScreen'), bigmap: $('bigmap'), mapDistrict: $('mapDistrict'),
      pauseScreen: $('pauseScreen'), pauseInfo: $('pauseInfo'),
      settingsScreen: $('settingsScreen'), setSens: $('setSens'), setSensV: $('setSensV'), setVol: $('setVol'), setVolV: $('setVolV'),
      choiceScreen: $('choiceScreen'), choicePrompt: $('choicePrompt'), choiceOptions: $('choiceOptions'),
      wasted: $('wasted'), wastedSub: $('wastedSub'),
      ending: $('ending'), endingTitle: $('endingTitle'), endingText: $('endingText'), endingStats: $('endingStats'),
      title: $('title'), btnContinue: $('btnContinue')
    };

    this.bind();
  }

  bind() {
    const g = this.game;
    this.root.querySelector('#btnNew').onclick = () => this.startFromTitle(false);
    this.root.querySelector('#btnContinue').onclick = () => this.startFromTitle(true);
    this.root.querySelector('#btnSettings').onclick = () => this.openSettings();
    this.root.querySelector('#settingsClose').onclick = () => this.closeSettings();
    this.root.querySelector('#mapClose').onclick = () => this.closeMap();
    this.root.querySelector('#wastedBtn').onclick = () => {
      this.el.wasted.classList.remove('on');
      g.respawn();
    };
    this.root.querySelector('#endingBtn').onclick = () => {
      this.el.ending.classList.remove('on');
      g.setUIBlocking(false);
      g.input.requestLock();
      this.el.hud.classList.add('on');
    };
    this.root.querySelectorAll('[data-pause]').forEach((btn) => {
      btn.onclick = () => {
        const a = btn.dataset.pause;
        if (a === 'resume') this.closePause();
        else if (a === 'map') {
          this.closePause(true);
          this.openMap();
        } else if (a === 'save') {
          g.saveToSlot();
        } else if (a === 'load') {
          g.loadFromSlot();
        } else if (a === 'settings') {
          this.openSettings();
        } else if (a === 'title') {
          this.closePause(true);
          g.quitToTitle();
        }
      };
    });
    this.el.setSens.oninput = () => {
      const v = parseFloat(this.el.setSens.value);
      this.el.setSensV.textContent = v.toFixed(2);
      g.applySettings({ sensitivity: v });
    };
    this.el.setVol.oninput = () => {
      const v = parseFloat(this.el.setVol.value);
      this.el.setVolV.textContent = Math.round(v * 100) + '%';
      g.applySettings({ volume: v });
    };
    this.root.querySelectorAll('#setQuality button').forEach((b) => {
      b.onclick = () => {
        g.applySettings({ quality: b.dataset.q });
        this.syncSettingsUI();
      };
    });
    this.root.querySelectorAll('#setShake button').forEach((b) => {
      b.onclick = () => {
        g.applySettings({ shake: b.dataset.s === '1' });
        this.syncSettingsUI();
      };
    });
    this.root.querySelectorAll('#setHints button').forEach((b) => {
      b.onclick = () => {
        g.applySettings({ hints: b.dataset.h === '1' });
        this.syncSettingsUI();
      };
    });
  }

  startFromTitle(cont) {
    this.el.title.classList.add('hidden');
    this.el.hud.classList.add('on');
    this.el.hud.classList.remove('cinema');
    this.game.audio.init();
    this.game.audio.resume();
    if (cont) this.game.continueGame();
    else this.game.startNewGame();
    this.game.input.requestLock();
  }

  showTitle(hasSave) {
    this.el.title.classList.remove('hidden');
    this.el.hud.classList.remove('on');
    this.el.btnContinue.style.opacity = hasSave ? '1' : '0.35';
    this.el.btnContinue.disabled = !hasSave;
  }

  hideTitle() {
    this.el.title.classList.add('hidden');
    this.el.hud.classList.add('on');
  }

  buildSegments() {
    for (let i = 0; i < 10; i++) {
      const a = document.createElement('div');
      a.className = 'seg hp';
      a.innerHTML = '<i></i>';
      this.el.hp.appendChild(a);
      const b = document.createElement('div');
      b.className = 'seg armor';
      b.innerHTML = '<i></i>';
      this.el.armorBar.appendChild(b);
    }
  }

  setHealth() {
    const hp = clamp(this.game.player.health / this.game.player.maxHealth, 0, 1);
    const ar = clamp(this.game.player.armor / 100, 0, 1);
    const hps = this.el.hp.children;
    const ars = this.el.armorBar.children;
    for (let i = 0; i < 10; i++) {
      const f = clamp(hp * 10 - i, 0, 1);
      hps[i].firstElementChild.style.width = `${f * 100}%`;
      const g = clamp(ar * 10 - i, 0, 1);
      ars[i].firstElementChild.style.width = `${g * 100}%`;
    }
  }

  setMoney(initial = false) {
    const g = this.game;
    this.el.money.textContent = money(g.money);
    this.el.money.classList.toggle('neg', g.money < 0);
    this.moneyShown = g.money;
    if (!initial) this.el.money.classList.remove('delta');
  }

  moneyDelta(amount) {
    if (!amount) return;
    const span = document.createElement('span');
    span.className = 'delta';
    span.textContent = (amount > 0 ? '+' : '') + money(amount);
    if (amount < 0) span.style.color = 'var(--danger)';
    this.el.money.appendChild(span);
    setTimeout(() => span.remove(), 1500);
  }

  setWeapon() {
    const c = this.game.combat;
    const w = WEAPONS[c.current];
    const s = c.inventory[c.current];
    this.el.wName.textContent = w.name.toUpperCase();
    this.el.wType.textContent = w.type;
    if (w.id === 'fists') {
      this.el.wAmmo.textContent = '—';
      this.el.wReserve.textContent = '';
    } else {
      this.el.wAmmo.textContent = c.reloadTimer > 0 ? '···' : s.ammo;
      this.el.wReserve.textContent = `/ ${s.reserve}`;
    }
    this.el.wReload.textContent = c.reloadTimer > 0 ? 'RELOADING' : '';
  }

  setWanted(n, searching) {
    const stars = this.el.wanted.children;
    for (let i = 0; i < stars.length; i++) stars[i].classList.toggle('on', i < n);
    this.el.wantedState.textContent = n === 0 ? 'CLEAR' : searching ? 'SEARCHING' : 'WANTED';
    this.el.wantedState.style.color = n === 0 ? '' : searching ? 'var(--accent)' : 'var(--danger)';
  }

  wantedFlash() {
    this.el.wanted.classList.add('flash');
    clearTimeout(this._wantedT);
    this._wantedT = setTimeout(() => this.el.wanted.classList.remove('flash'), 2400);
  }

  setObjective(data) {
    if (!data) return this.clearObjective();
    this.el.objective.classList.add('on');
    this.el.objTitle.textContent = data.title || '';
    this.el.objText.textContent = data.text || '';
    this.el.objKicker.textContent = data.kicker || 'OBJECTIVE';
    if (data.progress !== null && data.progress !== undefined) {
      this.el.objBar.style.width = `${clamp(data.progress, 0, 1) * 100}%`;
      this.el.objBar.parentElement.style.opacity = '1';
    } else {
      this.el.objBar.parentElement.style.opacity = '0';
    }
    if (data.distance !== null && data.distance !== undefined) {
      const d = data.distance;
      this.el.objDist.style.display = 'flex';
      this.el.objDist.textContent = d > 1000 ? `${(d / 1000).toFixed(2)} km` : `${Math.round(d)} m`;
    } else {
      this.el.objDist.style.display = 'none';
    }
  }

  clearObjective() {
    this.el.objective.classList.remove('on');
  }

  toast(text, type = '') {
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = text;
    this.el.toasts.appendChild(el);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 420);
    }, 3400);
  }

  banner(kicker, title, sub, ms = 3000) {
    this.el.bKick.textContent = kicker || '';
    this.el.bTitle.textContent = title || '';
    this.el.bSub.textContent = sub || '';
    this.el.banner.classList.add('on');
    clearTimeout(this._bannerT);
    this._bannerT = setTimeout(() => this.el.banner.classList.remove('on'), ms);
  }

  failBanner(title, text) {
    this.el.failTitle.textContent = title || 'FAILED';
    this.el.failText.textContent = text || '';
    this.el.failBanner.classList.add('on');
    clearTimeout(this._failT);
    this._failT = setTimeout(() => this.el.failBanner.classList.remove('on'), 3600);
  }

  setPrompt(p) {
    if (!p) {
      this.el.prompt.classList.remove('on');
      this._promptKey = '';
      return;
    }
    const key = p.key + p.text + (p.sub || '');
    if (key === this._promptKey) return;
    this._promptKey = key;
    this.el.prompt.innerHTML = `<kbd>${p.key}</kbd> ${p.text}${p.sub ? ` <small>${p.sub}</small>` : ''}`;
    this.el.prompt.classList.add('on');
  }

  keyhint(text) {
    if (!text) {
      this.el.keyhint.classList.remove('on');
      return;
    }
    this.el.keyhint.textContent = text;
    this.el.keyhint.classList.add('on');
  }

  damageFlash(amount) {
    this.el.dmg.style.opacity = String(clamp(0.2 + amount / 60, 0.2, 0.85));
    clearTimeout(this._dmgT);
    this._dmgT = setTimeout(() => { this.el.dmg.style.opacity = '0'; }, 90);
  }

  hitmarker() {
    this.el.crosshair.classList.add('hit');
    clearTimeout(this._hitT);
    this._hitT = setTimeout(() => this.el.crosshair.classList.remove('hit'), 110);
  }

  flashScreen(strength = 0.6) {
    this.el.flash.style.opacity = String(strength);
    setTimeout(() => { this.el.flash.style.opacity = '0'; }, 70);
  }

  setCutscene(on) {
    this.el.letterbox.classList.toggle('on', on);
    this.el.hud.classList.toggle('cinema', on);
    if (!on) this.hideDialogue();
  }

  /* ------------------------------ dialogue ------------------------------ */
  playDialogue(lines, onDone) {
    this.dialogue = { lines, idx: 0, chars: 0, typing: true, onDone, timer: 0 };
    this.el.subtitle.classList.add('on');
    this.el.letterbox.classList.add('on');
    this.el.hud.classList.add('cinema');
    this._renderDialogue();
    if (!this._dlgHandler) {
      this._dlgHandler = (e) => {
        if (!this.dialogue) return;
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          this.advanceDialogue();
        }
      };
      window.addEventListener('keydown', this._dlgHandler);
    }
  }

  _renderDialogue() {
    const d = this.dialogue;
    if (!d) return;
    const line = d.lines[d.idx];
    if (!line) return;
    this.el.spk.textContent = line.sp || '';
    const text = line.text || '';
    this.el.line.textContent = text.slice(0, Math.floor(d.chars));
    this.el.subtitle.classList.toggle('done', d.chars >= text.length);
  }

  advanceDialogue() {
    const d = this.dialogue;
    if (!d) return;
    const line = d.lines[d.idx];
    const text = line?.text || '';
    if (d.chars < text.length) {
      d.chars = text.length;
      d.typing = false;
      this._renderDialogue();
      return;
    }
    d.idx++;
    if (d.idx >= d.lines.length) {
      const cb = d.onDone;
      this.dialogue = null;
      this.hideDialogue();
      if (cb) cb();
      return;
    }
    d.chars = 0;
    d.typing = true;
    this.game.audio.ui('click');
    this._renderDialogue();
  }

  hideDialogue() {
    this.dialogue = null;
    this.el.subtitle.classList.remove('on');
  }

  cancelChoice() {
    if (!this.el.choiceScreen.classList.contains('on')) return;
    this.el.choiceScreen.classList.remove('on');
    this.game.setUIBlocking(false, 'choice');
  }

  showChoice(prompt, labels, cb) {
    this.el.choicePrompt.textContent = prompt;
    this.el.choiceOptions.innerHTML = '';
    labels.forEach((label, i) => {
      const btn = document.createElement('button');
      btn.className = 'btn';
      btn.style.width = '100%';
      btn.textContent = label;
      btn.onclick = () => {
        this.el.choiceScreen.classList.remove('on');
        this.game.setUIBlocking(false, 'choice');
        this.game.input.requestLock();
        cb(i);
      };
      this.el.choiceOptions.appendChild(btn);
    });
    this.el.choiceScreen.classList.add('on');
    this.game.setUIBlocking(true, 'choice');
    this.game.input.releaseLock();
  }

  /* ------------------------------ shop ------------------------------ */
  openShop(provider) {
    this.shopProvider = provider;
    this.shopScreenOpen = true;
    this.el.shopScreen.classList.add('on');
    this.game.setUIBlocking(true, 'shop');
    this.game.input.releaseLock();
    this.renderShop();
    this.game.audio.ui('click');
  }

  closeShop() {
    if (!this.shopScreenOpen) return;
    this.shopScreenOpen = false;
    this.el.shopScreen.classList.remove('on');
    this.shopProvider = null;
    this.game.setUIBlocking(false, 'shop');
    this.game.input.requestLock();
  }

  renderShop() {
    if (!this.shopProvider) return;
    const data = this.shopProvider();
    this.el.shopKicker.textContent = data.kicker || 'NOVARA BAY';
    this.el.shopTitle.textContent = data.title || 'SHOP';
    this.el.shopWallet.textContent = money(this.game.money);
    this.el.shopContent.innerHTML = '';
    for (const cat of data.categories || []) {
      const head = document.createElement('div');
      head.className = 'shop-cat';
      head.textContent = cat.name;
      this.el.shopContent.appendChild(head);
      const list = document.createElement('div');
      list.className = 'shop-list';
      for (const item of cat.items) {
        const row = document.createElement('div');
        row.className = 'shop-item' + (item.owned ? ' owned' : '') + (item.disabled ? ' cant' : '');
        row.innerHTML = `<div><div class="name">${item.name}</div><div class="desc">${item.desc || ''}</div></div><div class="price">${item.priceLabel || money(item.price || 0)}</div>`;
        row.onclick = () => {
          if (item.disabled) {
            this.game.audio.ui('error');
            this.game.toast('Not available right now', 'bad');
            return;
          }
          const ok = item.onBuy ? item.onBuy() : false;
          if (ok) {
            this.game.audio.ui('buy');
          }
          this.game.hud.setMoney();
          this.game.hud.setHealth();
          this.game.hud.setWeapon();
          this.renderShop();
        };
        list.appendChild(row);
      }
      this.el.shopContent.appendChild(list);
    }
    this.el.shopFooter.textContent = data.footer || '';
    this.el.shopFootnote = null;
  }

  /* ------------------------------ map ------------------------------ */
  openMap() {
    this.mapOpen = true;
    this.el.mapScreen.classList.add('on');
    this.game.setUIBlocking(true, 'map');
    this.game.input.releaseLock();
    this.drawBigMap();
  }

  closeMap() {
    if (!this.mapOpen) return;
    this.mapOpen = false;
    this.el.mapScreen.classList.remove('on');
    this.game.setUIBlocking(false, 'map');
    this.game.input.requestLock();
  }

  drawBigMap() {
    const ctx = this.bigCtx;
    const size = 1400;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(this.game.city.bigMapCanvas, 0, 0, size, size);
    const toPx = (v) => ((v + GHALF) / GROUND_EXT) * size;

    // district labels
    ctx.save();
    ctx.font = '600 22px Inter, sans-serif';
    ctx.fillStyle = 'rgba(240,245,250,0.55)';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '2px';
    const labels = [
      ['FINANCIAL DISTRICT', 0, 0],
      ['MIDTOWN', 150, -250],
      ['PALMER HEIGHTS', -430, 40],
      ['KESTREL YARDS', 260, -560],
      ['DOCKSIDE', 560, 0],
      ['CORAL STRAND', 0, 780],
      ['VERDANT PARK', -104, -364]
    ];
    for (const [name, x, z] of labels) {
      ctx.fillText(name, toPx(x), toPx(z));
    }
    ctx.restore();

    const p = this.game.player;
    const blips = this.collectBlips();
    for (const b of blips) {
      const x = toPx(b.x);
      const z = toPx(b.z);
      this.drawBlip(ctx, x, z, b.type, 12);
    }
    // player
    ctx.save();
    ctx.translate(toPx(p.pos.x), toPx(p.pos.z));
    ctx.rotate(Math.PI - p.heading);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(8, 9);
    ctx.lineTo(0, 4);
    ctx.lineTo(-8, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    this.el.mapDistrict.textContent = this.game.city.districtName(p.pos.x, p.pos.z);
  }

  drawBlip(ctx, x, z, type, size) {
    ctx.save();
    ctx.translate(x, z);
    if (type === 'mission') {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#ffb347';
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 2;
      ctx.fillRect(-size / 2, -size / 2, size, size);
      ctx.strokeRect(-size / 2, -size / 2, size, size);
    } else if (type === 'shop') {
      ctx.fillStyle = '#6fe3ff';
      ctx.beginPath();
      ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'property') {
      ctx.fillStyle = '#6dffb0';
      ctx.fillRect(-size / 2, -size / 2, size, size);
    } else if (type === 'race') {
      ctx.fillStyle = '#ffb347';
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.lineTo(size / 2, 0);
      ctx.lineTo(0, size / 2);
      ctx.lineTo(-size / 2, 0);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'police') {
      ctx.fillStyle = '#ff4d55';
      ctx.beginPath();
      ctx.arc(0, 0, size / 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  collectBlips() {
    const g = this.game;
    const blips = [];
    if (g.missions.active && g.missions.markerPos) {
      blips.push({ x: g.missions.markerPos.x, z: g.missions.markerPos.z, type: 'mission' });
    }
    if (!g.missions.active && g.missions.available) {
      const s = g.missions.startPos;
      if (s) blips.push({ x: s.x, z: s.z, type: 'mission' });
    }
    if (g.economy) {
      for (const b of g.economy.getBlips()) blips.push(b);
      const rb = g.economy.getRaceBlip();
      if (rb) blips.push(rb);
    }
    if (g.police && g.police.wanted > 0) {
      for (const u of g.police.units) {
        if (!u.car.destroyed) blips.push({ x: u.car.pos.x, z: u.car.pos.z, type: 'police' });
      }
      for (const ped of g.peds.peds) {
        if (ped.faction === 'cop' && !ped.dead) blips.push({ x: ped.pos.x, z: ped.pos.z, type: 'police' });
      }
    }
    return blips;
  }

  /* ------------------------------ pause ------------------------------ */
  openPause() {
    this.pauseOpen = true;
    this._pauseAt = performance.now();
    this.el.pauseScreen.classList.add('on');
    this.game.setUIBlocking(true, 'pause');
    this.game.input.releaseLock();
    this.updatePauseInfo();
  }

  closePause(keepBlocking = false) {
    if (!this.pauseOpen) return;
    this.pauseOpen = false;
    this.el.pauseScreen.classList.remove('on');
    if (!keepBlocking) {
      this.game.setUIBlocking(false, 'pause');
      this.game.input.requestLock();
    }
  }

  updatePauseInfo() {
    const g = this.game;
    const story = g.missions.storyIndex;
    const total = g.missions.missions.length;
    this.el.pauseInfo.innerHTML = `
      <h4>STATUS</h4>
      <div class="stat-row"><span>Cash</span><b>${money(g.money)}</b></div>
      <div class="stat-row"><span>Bank</span><b>${money(g.bank)}</b></div>
      <div class="stat-row"><span>Story</span><b>${Math.min(story, total)} / ${total}</b></div>
      <div class="stat-row"><span>Time</span><b>${g.environment.clock}</b></div>
      <div class="stat-row"><span>District</span><b>${g.city.districtName(g.player.pos.x, g.player.pos.z)}</b></div>
      <div class="stat-row"><span>Wanted</span><b>${g.police.wanted} / 5</b></div>
      <h4 style="margin-top:22px">NOVARA BAY</h4>
      <div style="line-height:1.8;color:var(--dim)">A city of five districts. Drive, steal, fight, and climb back to the top. Autosave happens after every mission.</div>
    `;
  }

  openSettings() {
    this.settingsOpen = true;
    this.el.settingsScreen.classList.add('on');
    this.syncSettingsUI();
    this.game.input.releaseLock();
  }

  closeSettings() {
    this.settingsOpen = false;
    this.el.settingsScreen.classList.remove('on');
    if (this.pauseOpen) this.game.setUIBlocking(true, 'pause');
    else if (this.game.mode !== 'title') this.game.input.requestLock();
  }

  syncSettingsUI() {
    const s = this.game.settings;
    this.el.setSens.value = s.sensitivity;
    this.el.setSensV.textContent = Number(s.sensitivity).toFixed(2);
    this.el.setVol.value = s.volume;
    this.el.setVolV.textContent = Math.round(s.volume * 100) + '%';
    this.root.querySelectorAll('#setQuality button').forEach((b) => b.classList.toggle('on', b.dataset.q === s.quality));
    this.root.querySelectorAll('#setShake button').forEach((b) => b.classList.toggle('on', (b.dataset.s === '1') === !!s.shake));
    this.root.querySelectorAll('#setHints button').forEach((b) => b.classList.toggle('on', (b.dataset.h === '1') === !!s.hints));
  }

  /* ------------------------------ wheel ------------------------------ */
  openWheel() {
    const c = this.game.combat;
    this.wheelOn = true;
    this.el.wheelScreen.classList.add('on');
    this.el.wheelItems.innerHTML = '';
    const owned = ['fists', 'pistol', 'smg', 'shotgun', 'rifle'];
    const count = owned.length;
    owned.forEach((id, i) => {
      const w = WEAPONS[id];
      const s = c.inventory[id];
      const angle = -Math.PI / 2 + (i / count) * Math.PI * 2;
      const r = 165;
      const item = document.createElement('div');
      item.className = 'wheel-item' + (c.current === id ? ' sel' : '') + (s.owned ? '' : ' locked');
      item.style.left = `calc(50% + ${Math.cos(angle) * r}px)`;
      item.style.top = `calc(50% + ${Math.sin(angle) * r}px)`;
      item.innerHTML = `<div class="we">${w.icon}</div><div class="wl">${w.name}</div><div class="wc">${s.owned ? (id === 'fists' ? 'EQUIPPED' : `${s.ammo} / ${s.reserve}`) : 'LOCKED'}</div>`;
      this.el.wheelItems.appendChild(item);
    });
    this.updateWheelCenter();
    this.game.audio.ui('click');
  }

  updateWheelCenter() {
    const c = this.game.combat;
    const w = WEAPONS[c.current];
    this.el.wheelName.textContent = w.name;
    this.el.wheelAmmo.textContent = c.current === 'fists' ? 'MELEE' : `${c.inventory[c.current].ammo} / ${c.inventory[c.current].reserve}`;
  }

  closeWheel() {
    this.wheelOn = false;
    this.el.wheelScreen.classList.remove('on');
  }

  /* ------------------------------ death / ending ------------------------------ */
  showWasted(sub = 'The city always collects') {
    this.el.wastedSub.textContent = sub;
    this.el.wasted.classList.add('on');
    this.game.input.releaseLock();
  }

  hideWasted() {
    this.el.wasted.classList.remove('on');
  }

  showEnding(title, text, stats) {
    this.el.endingTitle.textContent = title;
    this.el.endingText.textContent = text;
    this.el.endingStats.innerHTML = stats;
    this.el.ending.classList.add('on');
    this.el.hud.classList.remove('on');
    this.game.setUIBlocking(true, 'ending');
    this.game.input.releaseLock();
  }

  setRaceTimer(seconds, step, total) {
    if (seconds === null) {
      this.el.raceinfo.classList.remove('on');
      return;
    }
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    this.el.raceinfo.textContent = `RACE  ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}   ·   CP ${step}/${total}`;
    this.el.raceinfo.classList.add('on');
  }

  setSpeed(active, kmh, name) {
    this.el.speedo.classList.toggle('on', active);
    if (active) {
      this.el.speedVal.textContent = kmh;
      this.el.vehName.textContent = name || '';
      this.el.gearVal.textContent = kmh > 0 ? 'D' : 'N';
    }
  }

  setCrosshair(on) {
    this.el.crosshair.classList.toggle('on', on);
  }

  /* ------------------------------ frame ------------------------------ */
  update(dt) {
    this.time += dt;
    const g = this.game;

    if (this.dialogue) {
      const d = this.dialogue;
      const line = d.lines[d.idx];
      if (line && d.typing) {
        d.timer += dt;
        const rate = 46;
        while (d.timer > 1 / rate && d.chars < line.text.length) {
          d.timer -= 1 / rate;
          d.chars++;
        }
        this._renderDialogue();
        if (d.chars >= line.text.length) d.typing = false;
      }
    }

    if (!this.el.hud.classList.contains('on')) return;

    this.drawMinimap();

    const clock = g.environment.clock;
    if (clock !== this._lastClock) {
      this.el.clock.textContent = clock;
      this._lastClock = clock;
    }
    const weather = g.environment.weatherIcon;
    if (weather !== this._lastMeta) {
      this.el.weather.textContent = weather;
      this._lastMeta = weather;
    }
    const district = g.city.districtName(g.player.pos.x, g.player.pos.z);
    if (district !== this._lastDistrict) {
      this.el.district.textContent = district;
      this._lastDistrict = district;
    }
    this.el.coords.textContent = `${Math.round(g.player.pos.x)} · ${Math.round(g.player.pos.z)}`;

    this.setCrosshair((g.player.aiming && !g.player.inVehicle && !g.cutscene) || (g.player.inVehicle && g.police.wanted > 0 && false));
    if (this.wheelOn) this.updateWheelCenter();
    if (g.player.inVehicle) {
      const v = g.player.inVehicle;
      this.setSpeed(true, v.kmh, v.name);
      this.el.pstate.textContent = v.name.toUpperCase();
    } else {
      this.setSpeed(false, 0, '');
      this.el.pstate.textContent = g.player.crouched ? 'CROUCHED' : 'ON FOOT';
    }
    this.setHealth();
    if (g.weatherFlash > 0) {
      this.el.flash.style.opacity = String(clamp(g.weatherFlash, 0, 1) * 0.5);
      g.weatherFlash = 0;
    }
    if (this.mapOpen && Math.floor(this.time * 2) % 6 === 0) this.drawBigMap();
  }

  drawMinimap() {
    const g = this.game;
    const p = g.player;
    const ctx = this.ctx;
    const size = 420;
    const c = size / 2;
    const radius = size / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(c, c, radius - 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#0b0f14';
    ctx.fillRect(0, 0, size, size);

    const scale = 2.45;
    ctx.translate(c, c);
    ctx.scale(scale, scale);
    ctx.translate(-p.pos.x, -p.pos.z);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(g.city.miniMapCanvas, -GHALF, -GHALF, GROUND_EXT, GROUND_EXT);
    // darken edges slightly
    ctx.restore();

    // blips
    ctx.save();
    ctx.beginPath();
    ctx.arc(c, c, radius - 4, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(c, c);
    ctx.scale(scale, scale);
    ctx.translate(-p.pos.x, -p.pos.z);
    const blips = [];
    if (g.missions.active && g.missions.markerPos) blips.push({ x: g.missions.markerPos.x, z: g.missions.markerPos.z, type: 'mission' });
    if (!g.missions.active && g.missions.available) {
      const s = g.missions.startPos;
      if (s) blips.push({ x: s.x, z: s.z, type: 'mission' });
    }
    for (const b of g.economy.getBlips()) blips.push(b);
    const rb = g.economy.getRaceBlip();
    if (rb) blips.push(rb);
    if (g.police.wanted > 0) {
      for (const u of g.police.units) {
        if (!u.car.destroyed && Math.hypot(u.car.pos.x - p.pos.x, u.car.pos.z - p.pos.z) < 110) blips.push({ x: u.car.pos.x, z: u.car.pos.z, type: 'police' });
      }
    }
    const limit = radius / scale * 0.88;
    for (const b of blips) {
      const dx = b.x - p.pos.x;
      const dz = b.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      let bx = b.x;
      let bz = b.z;
      const isMission = b.type === 'mission';
      if (d > limit) {
        if (!isMission) continue;
        bx = p.pos.x + (dx / d) * limit;
        bz = p.pos.z + (dz / d) * limit;
      }
      this.drawMiniBlip(ctx, bx, bz, b.type, d > limit);
    }
    ctx.restore();

    // player arrow
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(Math.PI - p.heading);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(0,0,0,0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(9, 11);
    ctx.lineTo(0, 5);
    ctx.lineTo(-9, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // subtle inner ring
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(c, c, radius - 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawMiniBlip(ctx, x, z, type, atEdge) {
    const s = 5.2;
    ctx.save();
    ctx.translate(x, z);
    if (type === 'mission') {
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#ffb347';
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 1.4;
      if (atEdge) {
        ctx.strokeRect(-s * 0.7, -s * 0.7, s * 1.4, s * 1.4);
      } else {
        ctx.fillRect(-s, -s, s * 2, s * 2);
        ctx.strokeRect(-s, -s, s * 2, s * 2);
      }
    } else if (type === 'shop') {
      ctx.fillStyle = '#6fe3ff';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'property') {
      ctx.fillStyle = '#6dffb0';
      ctx.fillRect(-s, -s, s * 2, s * 2);
    } else if (type === 'race') {
      ctx.fillStyle = '#ffb347';
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s, 0);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'police') {
      ctx.fillStyle = '#ff4d55';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
