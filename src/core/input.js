import { clamp } from './util.js';

const GAME_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyF', 'KeyC', 'KeyQ', 'KeyR', 'KeyM', 'KeyV',
  'KeyH', 'KeyL', 'ShiftLeft', 'ShiftRight', 'Space', 'Tab', 'Escape', 'ArrowUp', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Enter', 'KeyP'
]);

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressedKeys = new Set();
    this.releasedKeys = new Set();
    this.mouse = { dx: 0, dy: 0, left: false, right: false, leftPressed: false, rightPressed: false, wheel: 0 };
    this.pad = { lx: 0, ly: 0, rx: 0, ry: 0, a: false, b: false, x: false, y: false, rt: 0, lt: 0, up: false, down: false, start: false };
    this.padPressed = new Set();
    this.padPrev = {};
    this.locked = false;
    this.sensitivity = 1;
    this.enabled = true;
    this.usingPad = false;
    this.fallback = false;
    this.lockError = null;
    this._lastClient = null;
    this._bind();
  }

  _bind() {
    window.addEventListener('keydown', (e) => {
      if (GAME_KEYS.has(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      this.pressedKeys.add(e.code);
      this.usingPad = false;
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      this.releasedKeys.add(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.mouse.left = false;
      this.mouse.right = false;
    });
    window.addEventListener('mousemove', (e) => {
      if (this.locked) {
        this.mouse.dx += e.movementX || 0;
        this.mouse.dy += e.movementY || 0;
        return;
      }
      if (this.fallback) {
        if (this._lastClient) {
          const dx = clamp(e.clientX - this._lastClient.x, -70, 70);
          const dy = clamp(e.clientY - this._lastClient.y, -70, 70);
          this.mouse.dx += dx;
          this.mouse.dy += dy;
        }
        this._lastClient = { x: e.clientX, y: e.clientY };
      }
    });
    window.addEventListener('mouseout', () => { this._lastClient = null; });
    window.addEventListener('mousedown', (e) => {
      if (!this.locked && !this.fallback) return;
      if (e.button === 0) {
        this.mouse.left = true;
        this.mouse.leftPressed = true;
      }
      if (e.button === 2) {
        this.mouse.right = true;
        this.mouse.rightPressed = true;
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouse.left = false;
      if (e.button === 2) this.mouse.right = false;
    });
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      if (this.locked) this.fallback = false;
      if (!this.locked) {
        this.mouse.left = false;
        this.mouse.right = false;
        this._lastClient = null;
      }
      window.dispatchEvent(new CustomEvent('pointerlock:change', { detail: this.locked }));
    });
    document.addEventListener('pointerlockerror', () => {
      this.fallback = true;
      this.lockError = 'pointerlock-unavailable';
    });
    document.addEventListener('wheel', (e) => {
      if (this.locked) this.mouse.wheel += Math.sign(e.deltaY);
    }, { passive: true });
  }

  requestLock() {
    if (!this.locked) {
      try {
        const p = this.canvas.requestPointerLock?.({ unadjustedMovement: true });
        if (p && p.catch) {
          p.catch(() => {
            try {
              const p2 = this.canvas.requestPointerLock();
              if (p2 && p2.catch) p2.catch(() => { this.fallback = true; this.lockError = 'pointerlock-unavailable'; });
            } catch (err) {
              this.fallback = true;
              this.lockError = String(err);
            }
          });
        }
      } catch (err) {
        this.fallback = true;
        this.lockError = String(err);
      }
    }
  }

  releaseLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  isDown(code) {
    return this.keys.has(code);
  }

  wasPressed(code) {
    return this.pressedKeys.has(code);
  }

  wasReleased(code) {
    return this.releasedKeys.has(code);
  }

  get moveVec() {
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (Math.abs(this.pad.lx) > 0.18) x += this.pad.lx;
    if (Math.abs(this.pad.ly) > 0.18) y += -this.pad.ly;
    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }
    return { x, y };
  }

  get sprint() {
    return this.isDown('ShiftLeft') || this.isDown('ShiftRight') || this.pad.a;
  }

  update() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null;
    for (const p of pads) {
      if (p && p.connected) {
        gp = p;
        break;
      }
    }
    this.padPressed.clear();
    if (gp) {
      const dz = (v) => (Math.abs(v) < 0.16 ? 0 : v);
      this.pad.lx = dz(gp.axes[0] || 0);
      this.pad.ly = dz(gp.axes[1] || 0);
      this.pad.rx = dz(gp.axes[2] || 0);
      this.pad.ry = dz(gp.axes[3] || 0);
      this.pad.a = !!gp.buttons[0]?.pressed;
      this.pad.b = !!gp.buttons[1]?.pressed;
      this.pad.x = !!gp.buttons[2]?.pressed;
      this.pad.y = !!gp.buttons[3]?.pressed;
      this.pad.lt = gp.buttons[6]?.value || 0;
      this.pad.rt = gp.buttons[7]?.value || 0;
      this.pad.up = !!gp.buttons[12]?.pressed;
      this.pad.down = !!gp.buttons[13]?.pressed;
      this.pad.start = !!gp.buttons[9]?.pressed;
      const state = { a: this.pad.a, b: this.pad.b, x: this.pad.x, y: this.pad.y, up: this.pad.up, down: this.pad.down, start: this.pad.start };
      for (const k of Object.keys(state)) {
        if (state[k] && !this.padPrev[k]) this.padPressed.add(k);
      }
      this.padPrev = state;
      if (Math.abs(this.pad.lx) + Math.abs(this.pad.ly) + Math.abs(this.pad.rx) > 0.3) this.usingPad = true;
    }
    if (this.enabled && (this.locked || this.fallback)) {
      const mx = this.mouse.dx;
      const my = this.mouse.dy;
      this.lookX = mx * 0.0022 * this.sensitivity + (Math.abs(this.pad.rx) > 0.2 ? this.pad.rx * 2.2 * 0.016 : 0);
      this.lookY = my * 0.0022 * this.sensitivity + (Math.abs(this.pad.ry) > 0.2 ? this.pad.ry * 1.8 * 0.016 : 0);
    } else {
      this.lookX = Math.abs(this.pad.rx) > 0.2 ? this.pad.rx * 2.2 * 0.016 : 0;
      this.lookY = Math.abs(this.pad.ry) > 0.2 ? this.pad.ry * 1.8 * 0.016 : 0;
    }
  }

  endFrame() {
    this.pressedKeys.clear();
    this.releasedKeys.clear();
    this.mouse.dx = 0;
    this.mouse.dy = 0;
    this.mouse.leftPressed = false;
    this.mouse.rightPressed = false;
    this.mouse.wheel = 0;
    this.padPressed.clear();
  }

  flush() {
    this.pressedKeys.clear();
    this.releasedKeys.clear();
    this.padPressed.clear();
    this.mouse.leftPressed = false;
    this.mouse.rightPressed = false;
    this.mouse.wheel = 0;
    this.mouse.left = false;
    this.mouse.right = false;
  }

  get fireHeld() {
    return this.mouse.left || this.pad.rt > 0.4;
  }

  get aimHeld() {
    return this.mouse.right || this.pad.lt > 0.4;
  }
}

export const clampSens = (v) => clamp(v, 0.2, 3);
