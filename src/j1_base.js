
/* =====================================================================
   WELT 2 – Grundlagen: Aktionen, Gegenstände, Menü, Geräusche, Zaun
   ===================================================================== */
const WATER_Y = -0.1;
const onDeck = (x, z) => x > 62.8 && x < 73.2 && z > -5.9 && z < 2.7;
function hWalk(x, z) {
  const h = hAt(x, z);
  if (onDeck(x, z)) return h + 0.18;
  if (season === 'winter' && pondR(x, z) < 1.02) return Math.max(h, WATER_Y);
  return h;
}
const onIce = () => place === 'out' && season === 'winter' && pondR(P.x, P.z) < 0.97;
const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
const XACT = {};
function xAvail(where) {
  for (const id in XACT) { const a = XACT[id]; if ((a.where === where || a.where === 'any') && a.test()) return id; }
  return null;
}
const xLabel = id => { const l = XACT[id].label; return typeof l === 'function' ? l() : l; };

/* ---------- Geräusche ---------- */
function osc(type, f0, t, dur, vol, dest, f1, f2) {
  const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.linearRampToValueAtTime(f1, t + dur * 0.4); if (f2) o.frequency.linearRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || bus.fx); o.start(t); o.stop(t + dur + 0.02); return o;
}
function formant(type, f0, t, dur, vol, ff, q, f1, f2) {
  const o = actx.createOscillator(), fl = actx.createBiquadFilter(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.linearRampToValueAtTime(f1, t + dur * 0.35); if (f2) o.frequency.linearRampToValueAtTime(f2, t + dur);
  fl.type = 'bandpass'; fl.frequency.value = ff; fl.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(fl); fl.connect(g); g.connect(bus.fx); o.start(t); o.stop(t + dur + 0.02);
}
const SFX = {
  quack(v = 0.12) { if (!actx) return; const t = actx.currentTime; [0, 0.16].forEach(d => formant('sawtooth', 420, t + d, 0.13, v, 1100, 3, 380, 300)); },
  peep(v = 0.05) { if (!actx) return; const t = actx.currentTime; osc('sine', 3200, t, 0.08, v, bus.fx, 3800, 3000); },
  ribbit(v = 0.1) { if (!actx) return; const t = actx.currentTime; [0, 0.14].forEach(d => { formant('square', 160, t + d, 0.1, v, 650, 4, 220, 140); }); },
  splash(v = 0.1) { if (!actx) return; const t = actx.currentTime; noiseHit(t, 'bandpass', 1400, 0.8, v, 0.35, bus.fx); noiseHit(t + 0.05, 'highpass', 3000, 0.6, v * 0.5, 0.25, bus.fx); },
  meow(v = 0.1) { if (!actx) return; const t = actx.currentTime; formant('sawtooth', 520, t, 0.5, v, 1500, 2.5, 820, 480); },
  purr(dur = 2.2, v = 0.07) {
    if (!actx) return; const t = actx.currentTime, s = actx.createBufferSource(); s.buffer = noiseBuf;
    const fl = actx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 220;
    const g = actx.createGain(), lfo = actx.createOscillator(), lg = actx.createGain(); lfo.frequency.value = 24; lg.gain.value = v * 0.8;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.2); g.gain.linearRampToValueAtTime(v, t + dur - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    lfo.connect(lg); lg.connect(g.gain); s.connect(fl); fl.connect(g); g.connect(bus.fx); s.start(t); s.stop(t + dur); lfo.start(t); lfo.stop(t + dur);
  },
  woof(v = 0.16) { if (!actx) return; const t = actx.currentTime; [0, 0.22].forEach(d => { formant('sawtooth', 300, t + d, 0.14, v, 700, 1.5, 340, 220); noiseHit(t + d, 'bandpass', 800, 1, v * 0.3, 0.1, bus.fx); }); },
  whistle(v = 0.07) { if (!actx) return; const t = actx.currentTime; osc('sine', 2900, t, 0.35, v, bus.fx, 3100, 2300); },
  screech(v = 0.05) { if (!actx) return; const t = actx.currentTime; formant('sawtooth', 1900, t, 0.9, v, 2600, 3, 2300, 1500); },
  clink(v = 0.08) { if (!actx) return; const t = actx.currentTime; [[2900, 1], [4400, 0.5], [6100, 0.25]].forEach(([f, a]) => osc('sine', f, t, 0.5, v * a)); },
  bloop(v = 0.04) { if (!actx) return; const t = actx.currentTime; osc('sine', 500, t, 0.12, v, bus.fx, 900, 1200); },
  cluck(v = 0.07) { if (!actx) return; const t = actx.currentTime; const n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) formant('sawtooth', 620, t + i * 0.13, 0.09, v, 1300, 2.5, 700, 560); },
  crow(v = 0.09) { if (!actx) return; const t = actx.currentTime; [[0, 0.16, 640, 700], [0.18, 0.16, 760, 820], [0.36, 0.2, 820, 860], [0.6, 0.7, 900, 620]].forEach(([d, l, a, b]) => formant('sawtooth', a, t + d, l, v, 1500, 2, b, b)); },
  rustle(v = 0.06) { if (!actx) return; noiseHit(actx.currentTime, 'bandpass', 2400, 0.7, v, 0.4, bus.fx); },
  dig(v = 0.05) { if (!actx) return; noiseHit(actx.currentTime, 'lowpass', 600, 0.7, v, 0.18, bus.fx); }
};
const near = (x, z, r) => isOutside() && Math.hypot(P.x - x, P.z - z) < r;
const vol = (x, z, r, v) => v * Math.max(0, 1 - Math.hypot(P.x - x, P.z - z) / r);

/* ---------- Herzchen und Wasserringe ---------- */
const heartTex = canvasTex(64, 64, g => { g.fillStyle = '#ff5d8f'; g.beginPath(); g.moveTo(32, 54); g.bezierCurveTo(4, 34, 8, 8, 32, 20); g.bezierCurveTo(56, 8, 60, 34, 32, 54); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(22, 22, 5, 0, 7); g.fill(); });
const hearts = Array.from({length: 8}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: heartTex, transparent: true, depthWrite: false})); s.visible = false; scene.add(s); return {s, life: 0, v: 0}; });
let heartI = 0;
function heartsAt(x, y, z, n = 3) { for (let i = 0; i < n; i++) { const h = hearts[heartI++ % hearts.length]; h.life = 1.4 + i * 0.25; h.s.position.set(x + (Math.random() - 0.5) * 0.4, y + i * 0.15, z + (Math.random() - 0.5) * 0.3); h.s.visible = true; } }
const rings = Array.from({length: 8}, () => { const m = add(new THREE.RingGeometry(0.8, 1, 28), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false}), 0, -50, 0, outG, false); m.rotation.x = -Math.PI / 2; return {m, life: 0}; });
let ringI = 0;
function ripple(x, z, s = 1) { const r = rings[ringI++ % rings.length]; r.life = 1; r.s = s; r.m.position.set(x, WATER_Y + 0.02, z); }
function updateFx(dt) {
  hearts.forEach(h => { if (h.life <= 0) return; h.life -= dt; h.s.position.y += dt * 0.6; const a = Math.min(1, h.life); h.s.material.opacity = a; h.s.scale.setScalar(0.28 + (1.4 - h.life) * 0.08); if (h.life <= 0) h.s.visible = false; });
  rings.forEach(r => { if (r.life <= 0) return; r.life -= dt * 0.8; const k = 1 - r.life; r.m.scale.setScalar((0.1 + k * 0.8) * r.s); r.m.material.opacity = 0.7 * r.life; if (r.life <= 0) r.m.position.y = -50; });
}

/* ---------- Gegenstand in der Hand ---------- */
let held = null;
const handG = new THREE.Group(); ch.armR.add(handG); handG.position.set(0, -0.3, 0.1);
const forkG = new THREE.Group(); ch.armL.add(forkG); forkG.position.set(0, -0.3, 0.08); forkG.visible = false;
link([0, 0, 0], [0, 0.02, 0.2], 0.008, '#c9ccd2', forkG); add(box(0.04, 0.006, 0.06), '#c9ccd2', 0, 0.02, 0.23, forkG, false);
function holdItem(kind, id, mesh, uses = 4) { dropHeld(true); held = {kind, id, mesh, uses, left: uses, sipT: 0, anim: 0}; handG.add(mesh); }
function dropHeld(silent) { if (!held) return; handG.remove(held.mesh); held = null; forkG.visible = false; }
const isFood = () => held && held.kind === 'food', isDrink = () => held && held.kind === 'drink';
function consume() {
  if (!held || held.anim > 0) return;
  held.anim = 1.6;
}
function updateHeld(dt) {
  if (!held) return;
  const consumable = held.kind === 'drink' || held.kind === 'food';
  if (consumable && seat && (SEATS[seat].outdoor || SEATS[seat].gy !== undefined)) { held.sipT -= dt; if (held.sipT < 0 && held.anim <= 0) { held.sipT = 3.2; consume(); } }
  let lift = 0;
  if (held.anim > 0) {
    held.anim -= dt; const k = Math.sin(Math.min(1, (1.6 - held.anim) / 1.6) * Math.PI); lift = k;
    if (held.anim <= 0) {
      held.left--; if (held.onUse) held.onUse(held.left / held.uses);
      if (held.left <= 0) { const n = held.name; dropHeld(); toast(n ? `Delicious! ${n} finished.` : 'All done!'); if (Math.random() < 0.5) heartsAt(P.x, py + 2.3, P.z, 2); return; }
    }
  }
  if (action) return;
  const food = held.kind === 'food';
  ch.armR.rotation.x = food ? -1.05 : lerpA(ch.armR.rotation.x, -0.55 - lift * 1.35, 0.5); ch.armR.rotation.z = food ? -0.15 : -0.2 + lift * 0.3;
  if (food) { forkG.visible = true; ch.armL.rotation.set(-0.9 - lift * 1.0, 0, 0.25 - lift * 0.3); }
  handG.rotation.x = -ch.armR.rotation.x - (held.kind === 'drink' ? lift * 0.7 : 0);
  if (held.kind === 'bone' || held.kind === 'hay') handG.rotation.x = -ch.armR.rotation.x;
  if (lift > 0.6) ch.head.rotation.x = -0.15;
}

/* ---------- Menüfenster (Bar, Flüge) ---------- */
const menuEl = $('#menu'), menuT = $('#menuT'), menuSub = $('#menuSub'), menuBody = $('#menuBody');
let menuOpen = false;
function openMenu(cfg) {
  if (menuOpen) return; menuOpen = true; for (const k in K) K[k] = false;
  menuT.textContent = cfg.title; menuSub.textContent = cfg.sub || ''; menuBody.innerHTML = '';
  if (typeof curMenu !== 'undefined') curMenu = cfg.id || '';
  if (cfg.node) menuBody.append(cfg.node);
  cfg.sections.forEach(sec => {
    menuBody.append(el('h3', null, sec.h));
    const list = el('div', 'mlist');
    sec.items.forEach(it => {
      const b = el('button', 'mi'); b.disabled = !!it.disabled;
      const ic = el('span', 'mic', it.icon || '•'), tx = el('span');
      tx.append(el('b', null, it.name), el('small', null, it.desc || '')); b.append(ic, tx);
      if (it.tag) b.append(el('em', null, it.tag));
      b.onclick = () => { closeMenu(); it.pick(); }; list.append(b);
    });
    menuBody.append(list);
  });
  menuEl.hidden = false; const f = menuBody.querySelector('.mi:not([disabled])'); (f || $('#menuClose')).focus();
}
function closeMenu() { if (!menuOpen) return; menuOpen = false; menuEl.hidden = true; host.focus(); }
$('#menuClose').addEventListener('click', closeMenu);
menuEl.addEventListener('click', e => { if (e.target === menuEl) closeMenu(); });
menuEl.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') closeMenu(); });

/* ---------- Zaun an der Hangkante (instanziert) ---------- */
{
  const gaps = [[-37.4, -12.2], [-4.9, 4.9], [20.3, 27.7], [33.3, 40.7], [46.3, 53.7], [63.2, 72.8]];
  const pts = [];
  for (let x = -101; x <= 129; x += 2.2) if (!gaps.some(([a, b]) => x > a && x < b)) pts.push([x, -6.35]);
  const segs = [];
  for (let i = 1; i < pts.length; i++) if (pts[i][0] - pts[i - 1][0] < 2.3) segs.push([pts[i - 1], pts[i]]);
  const postIM = new THREE.InstancedMesh(cyl(0.06, 0.07, 1.1, 6), M('#7a5a3a'), pts.length), railIM = new THREE.InstancedMesh(cyl(0.035, 0.035, 1, 5), M('#8a6a48'), segs.length * 2);
  const d = new THREE.Object3D(), A = new THREE.Vector3(), B = new THREE.Vector3();
  pts.forEach(([x, z], i) => { d.position.set(x, hAt(x, z) + 0.5, z); d.quaternion.identity(); d.scale.set(1, 1, 1); d.updateMatrix(); postIM.setMatrixAt(i, d.matrix); });
  segs.forEach(([a, b], i) => [0.45, 0.85].forEach((hh, k) => {
    A.set(a[0], hAt(a[0], a[1]) + hh, a[1]); B.set(b[0], hAt(b[0], b[1]) + hh, b[1]);
    d.position.copy(A).add(B).multiplyScalar(0.5); d.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); d.scale.set(1, A.distanceTo(B), 1); d.updateMatrix(); railIM.setMatrixAt(i * 2 + k, d.matrix);
  }));
  postIM.castShadow = railIM.castShadow = true; outG.add(postIM); outG.add(railIM);
}
