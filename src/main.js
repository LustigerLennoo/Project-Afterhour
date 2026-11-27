import { Game } from './game.js';

function boot() {
  try {
    const game = new Game();
    game.renderer.render(game.scene, game.camera);
  } catch (err) {
    console.error('NOVARA BAY failed to boot', err);
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;background:#08090c;color:#e8edf4;font-family:Inter,sans-serif;text-align:center;padding:40px;z-index:9999';
    el.innerHTML = `<div><div style="font-size:11px;letter-spacing:.35em;color:#ffb347;margin-bottom:14px">NOVARA BAY</div>
      <h1 style="font:800 34px system-ui;letter-spacing:.08em;margin:0 0 12px">THE CITY FAILED TO LOAD</h1>
      <p style="color:#98a2b3;font-size:13px;max-width:520px;line-height:1.8">${String(err.message || err)}<br/>Your browser needs WebGL 2. Try a recent Chrome, Firefox or Edge.</p></div>`;
    document.body.appendChild(el);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
