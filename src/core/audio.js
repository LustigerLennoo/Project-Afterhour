import { clamp } from './util.js';

function noiseBuffer(ctx, seconds = 2) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    d[i] = last * 3.2;
  }
  return buf;
}

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.volume = 0.75;
    this.lastStep = 0;
    this.sirenOn = false;
    this.engineOn = false;
    this.rainTarget = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);
      this.noise = noiseBuffer(this.ctx, 2.5);

      // city ambience bed
      this.amb = this.ctx.createBufferSource();
      this.amb.buffer = this.noise;
      this.amb.loop = true;
      this.ambFilter = this.ctx.createBiquadFilter();
      this.ambFilter.type = 'lowpass';
      this.ambFilter.frequency.value = 340;
      this.ambGain = this.ctx.createGain();
      this.ambGain.gain.value = 0.055;
      this.amb.connect(this.ambFilter).connect(this.ambGain).connect(this.master);
      this.amb.start();

      // rain bed
      this.rainSrc = this.ctx.createBufferSource();
      this.rainSrc.buffer = this.noise;
      this.rainSrc.loop = true;
      const rf = this.ctx.createBiquadFilter();
      rf.type = 'highpass';
      rf.frequency.value = 1100;
      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.value = 0;
      this.rainSrc.connect(rf).connect(this.rainGain).connect(this.master);
      this.rainSrc.start();

      // engine
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 420;
      this.engineGain.connect(this.engineFilter).connect(this.master);
      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc1.type = 'sawtooth';
      this.engineOsc1.frequency.value = 55;
      this.engineOsc2 = this.ctx.createOscillator();
      this.engineOsc2.type = 'square';
      this.engineOsc2.frequency.value = 28;
      const g1 = this.ctx.createGain();
      g1.gain.value = 0.5;
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.35;
      this.engineOsc1.connect(g1).connect(this.engineGain);
      this.engineOsc2.connect(g2).connect(this.engineGain);
      this.engineOsc1.start();
      this.engineOsc2.start();

      // siren
      this.sirenGain = this.ctx.createGain();
      this.sirenGain.gain.value = 0;
      this.sirenGain.connect(this.master);
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenOsc.type = 'triangle';
      this.sirenOsc.frequency.value = 780;
      const sirenLfo = this.ctx.createOscillator();
      sirenLfo.frequency.value = 0.45;
      const sirenLfoGain = this.ctx.createGain();
      sirenLfoGain.gain.value = 240;
      sirenLfo.connect(sirenLfoGain).connect(this.sirenOsc.frequency);
      this.sirenOsc.connect(this.sirenGain);
      this.sirenOsc.start();
      sirenLfo.start();

      this.ready = true;
    } catch (e) {
      console.warn('audio unavailable', e);
    }
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master) this.master.gain.value = this.muted ? 0 : this.volume;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : this.volume;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  setEngine(active, speedRatio = 0, throttle = 0) {
    if (!this.ready) return;
    this.engineOn = active;
    const t = this.ctx.currentTime;
    if (!active) {
      this.engineGain.gain.setTargetAtTime(0, t, 0.08);
      return;
    }
    const freq = 42 + speedRatio * 115 + throttle * 18;
    this.engineOsc1.frequency.setTargetAtTime(freq, t, 0.09);
    this.engineOsc2.frequency.setTargetAtTime(freq * 0.5, t, 0.09);
    this.engineFilter.frequency.setTargetAtTime(260 + speedRatio * 1100 + throttle * 500, t, 0.1);
    this.engineGain.gain.setTargetAtTime(0.035 + speedRatio * 0.05 + throttle * 0.02, t, 0.1);
  }

  setSiren(on, proximity = 1) {
    if (!this.ready) return;
    if (this.sirenOn === on && this.sirenTarget === proximity) return;
    this.sirenOn = on;
    this.sirenTarget = proximity;
    this.sirenGain.gain.setTargetAtTime(on ? 0.028 * clamp(proximity, 0, 1) : 0, this.ctx.currentTime, 0.25);
  }

  setRain(intensity) {
    if (!this.ready) return;
    this.rainGain.gain.setTargetAtTime(0.09 * clamp(intensity, 0, 1), this.ctx.currentTime, 0.8);
  }

  _burst({ dur = 0.25, freq = 1200, q = 0.8, gain = 0.4, type = 'lowpass', sweep = 0, attack = 0.002 }) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = 1 + Math.random() * 0.2;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(60, freq + sweep), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  shot(kind = 'pistol') {
    if (!this.ready) return;
    if (kind === 'shotgun') {
      this._burst({ dur: 0.42, freq: 900, gain: 0.55, sweep: -650, type: 'lowpass' });
      this._tone(90, 0.22, 0.25, 'sine', 45);
    } else if (kind === 'smg') {
      this._burst({ dur: 0.13, freq: 2200, gain: 0.3, sweep: -1200, type: 'highpass' });
    } else if (kind === 'rifle') {
      this._burst({ dur: 0.3, freq: 1700, gain: 0.45, sweep: -1200, type: 'lowpass' });
      this._tone(120, 0.18, 0.18, 'triangle', 60);
    } else if (kind === 'melee') {
      this._burst({ dur: 0.12, freq: 500, gain: 0.22, sweep: -300, type: 'lowpass' });
    } else {
      this._burst({ dur: 0.2, freq: 1600, gain: 0.36, sweep: -1000, type: 'lowpass' });
      this._tone(140, 0.12, 0.12, 'triangle', 70);
    }
  }

  explosion() {
    if (!this.ready) return;
    this._burst({ dur: 1.5, freq: 450, gain: 0.85, sweep: -380, type: 'lowpass', attack: 0.005 });
    this._tone(70, 0.9, 0.5, 'sine', 30);
  }

  _tone(freq, dur, gain, type = 'sine', endFreq) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  ui(kind = 'click') {
    if (!this.ready) return;
    if (kind === 'buy') {
      this._tone(720, 0.1, 0.12, 'sine');
      setTimeout(() => this._tone(1080, 0.16, 0.1, 'sine'), 90);
    } else if (kind === 'error') {
      this._tone(160, 0.22, 0.16, 'square');
    } else if (kind === 'mission') {
      this._tone(440, 0.25, 0.14, 'triangle');
      setTimeout(() => this._tone(660, 0.32, 0.12, 'triangle'), 220);
    } else {
      this._tone(880, 0.05, 0.07, 'sine');
    }
  }

  horn() {
    if (!this.ready) return;
    this._tone(340, 0.42, 0.1, 'sawtooth');
    this._tone(428, 0.42, 0.07, 'sawtooth');
  }

  hitmark() {
    if (!this.ready) return;
    this._tone(1500, 0.04, 0.08, 'square');
    this._tone(900, 0.06, 0.06, 'square');
  }

  reload() {
    if (!this.ready) return;
    this._burst({ dur: 0.08, freq: 2400, gain: 0.15, type: 'highpass' });
    setTimeout(() => this._burst({ dur: 0.09, freq: 1800, gain: 0.12, type: 'highpass' }), 260);
  }

  step(run = false, surface = 'concrete') {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    if (t - this.lastStep < (run ? 0.28 : 0.42)) return;
    this.lastStep = t;
    this._burst({ dur: 0.07, freq: surface === 'grass' ? 600 : 1400, gain: 0.06, type: 'lowpass' });
  }

  carHit(strength = 1) {
    if (!this.ready) return;
    this._burst({ dur: 0.3, freq: 300, gain: 0.3 * clamp(strength, 0.2, 1.4), type: 'lowpass', sweep: -160 });
  }

  sirenBeep() {
    if (!this.ready) return;
    this._tone(980, 0.18, 0.06, 'triangle');
    setTimeout(() => this._tone(760, 0.18, 0.06, 'triangle'), 190);
  }

  phone() {
    if (!this.ready) return;
    this._tone(620, 0.09, 0.08, 'sine');
    setTimeout(() => this._tone(880, 0.09, 0.08, 'sine'), 110);
  }
}
