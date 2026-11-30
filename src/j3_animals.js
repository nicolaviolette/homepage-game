
/* =====================================================================
   TIERE: Vögel, Schmetterlinge, Murmeltiere, Adler, Stall, Kühe, Hühner
   ===================================================================== */
// Vogelhäuschen neben meiner Hütte
const FEEDER = {x: -5.6, z: 1.15};
{
  const g = new THREE.Group(); g.position.set(FEEDER.x, hAt(FEEDER.x, FEEDER.z), FEEDER.z); outG.add(g);
  add(cyl(0.05, 0.06, 1.5, 8), '#6b4528', 0, 0.75, 0, g);
  add(box(0.6, 0.06, 0.5), '#8a5a36', 0, 1.52, 0, g); add(box(0.46, 0.34, 0.36), '#f2e6d0', 0, 1.72, 0, g);
  [-1, 1].forEach(sx => { const r = add(box(0.36, 0.04, 0.56), '#3f8f5a', sx * 0.14, 2.0, 0, g); r.rotation.z = -sx * 0.7; });
  add(cyl(0.06, 0.06, 0.02, 12), '#3a2a20', 0, 1.74, 0.19, g, false).rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) add(sph(0.025, 5), '#c9a36a', -0.22 + i * 0.06, 1.57, 0.18, g, false);
  colsOut.push({x: FEEDER.x, z: FEEDER.z, r: 0.25});
}

/* ---------- Singvögel ---------- */
const PERCHES = [];
TREES.forEach(tr => { if (tr.x > -62 && tr.x < 130 && tr.z > -7 && tr.z < 10) { const a = (rnd() - 0.5) * 1.6; PERCHES.push({x: tr.x + Math.sin(a) * 0.55 * tr.s, y: hAt(tr.x, tr.z) - 0.1 + 2.62 * tr.s, z: tr.z + Math.cos(a) * 0.55 * tr.s, low: false}); } });
HUTS.forEach(hu => [-1.6, 1.4].forEach(dx => PERCHES.push({x: hu.x + dx, y: 3.3 + hu.d * 0.42 + 0.36, z: hu.z, low: false})));
PERCHES.push({x: FEEDER.x, y: hAt(FEEDER.x, FEEDER.z) + 1.58, z: FEEDER.z + 0.2, low: true}, {x: sx0 + 0.6, y: sy0 + 2.52, z: sz0, low: false});
[[MW.x0 + (MW.x1 - MW.x0) * 2 / 8, MW.z1], [MW.x0 + (MW.x1 - MW.x0) * 5 / 8, MW.z1]].forEach(([x, z]) => PERCHES.push({x, y: hAt(x, z) + 1.07, z, low: true}));
const BIRD_SP = [
  {back: '#8a6a4a', breast: '#e8743a', head: '#8a6a4a', name: 'robin'}, {back: '#4a8fd6', breast: '#ffd43b', head: '#3a6fc0', name: 'blue tit'},
  {back: '#9a7a5a', breast: '#d8c4a8', head: '#7a5a3a', name: 'sparrow'}, {back: '#6a7080', breast: '#e5505a', head: '#1e1e24', name: 'bullfinch'}
];
function makeBird(c) {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(1.35); outG.add(g);
  add(sph(1, 12), c.back, 0, 0.1, -0.01, b).scale.set(0.1, 0.09, 0.14);
  add(sph(1, 12), c.breast, 0, 0.08, 0.05, b, false).scale.set(0.085, 0.08, 0.09);
  const head = new THREE.Group(); head.position.set(0, 0.2, 0.08); b.add(head);
  add(sph(0.075, 12), c.head, 0, 0, 0, head);
  const bk = add(new THREE.ConeGeometry(0.018, 0.05, 6), '#3a2c28', 0, -0.01, 0.08, head, false); bk.rotation.x = Math.PI / 2;
  [-1, 1].forEach(sx => add(sph(0.014, 6), '#111', sx * 0.045, 0.02, 0.05, head, false));
  const tail = add(box(0.07, 0.015, 0.12), c.back, 0, 0.12, -0.17, b, false); tail.rotation.x = -0.4;
  const wings = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 0.07, 0.13, -0.01); b.add(p); add(sph(1, 8), c.back, sx * 0.07, 0, 0, p, false).scale.set(0.08, 0.015, 0.09); return p; });
  [-1, 1].forEach(sx => link([sx * 0.03, 0.03, 0.02], [sx * 0.03, -0.03, 0.03], 0.006, '#c96a3a', b));
  return {g, b, head, wings};
}
const birds = [0, 1, 2, 3, 0, 1, 3, 2, 1, 0].map((s, i) => Object.assign(makeBird(BIRD_SP[s]), {sp: BIRD_SP[s], state: 'perch', p: (i * 5) % PERCHES.length, t: 2 + Math.random() * 10, x: 0, y: 0, z: 0, yaw: 0, fl: null, hop: 0, hopT: 0, peck: 0}));
const perchUsed = new Set(birds.map(b => b.p));
birds.forEach(b => { const q = PERCHES[b.p]; b.x = q.x; b.y = q.y; b.z = q.z; });
function birdFly(b, tx, ty, tz, then) {
  const d = Math.hypot(tx - b.x, tz - b.z, ty - b.y);
  b.fl = {x0: b.x, y0: b.y, z0: b.z, x1: tx, y1: ty, z1: tz, u: 0, dur: 0.6 + d / 6, arc: Math.min(3, 0.6 + d * 0.15), then}; b.state = 'fly';
}
function freePerch(b) { for (let k = 0; k < 12; k++) { const i = Math.floor(Math.random() * PERCHES.length); if (!perchUsed.has(i) && Math.hypot(PERCHES[i].x - b.x, PERCHES[i].z - b.z) < 30) return i; } return b.p; }
function toPerch(b) { perchUsed.delete(b.p); const i = freePerch(b); b.p = i; perchUsed.add(i); const q = PERCHES[i]; birdFly(b, q.x, q.y, q.z, 'perch'); }
function groundOk(x, z) { return pondR(x, z) > 1.25 && x > OB.x0 + 1 && x < OB.x1 - 1 && z > OB.z0 + 0.5 && z < OB.z1 - 0.5 && !HUTS.some(h => Math.abs(x - h.x) < h.w / 2 + 0.6 && Math.abs(z - h.z) < h.d / 2 + 0.6) && !(x > BARN.x0 - 0.5 && x < BARN.x1 + 0.5 && z < 0); }
function updateBirds(dt) {
  const sleep = env.el < -5;
  birds.forEach((b, i) => {
    const dP = Math.hypot(P.x - b.x, P.z - b.z);
    if (b.state === 'perch') {
      const q = PERCHES[b.p]; b.x = q.x; b.y = q.y; b.z = q.z; b.t -= dt;
      b.b.position.y = Math.sin(t * 3 + i) * 0.01; b.head.rotation.y = sleep ? 0.8 : Math.sin(t * 0.9 + i * 2) * 0.8; b.head.rotation.x = sleep ? 0.5 : 0;
      b.wings.forEach((w, k) => { w.rotation.z = 0; });
      if (!sleep && Math.random() < dt * 0.05 && dP < 16 && actx) chirp(actx.currentTime);
      if ((q.low && dP < 1.8) || (b.t < 0 && !sleep)) {
        if (b.t < 0 && Math.random() < 0.45 && !q.low) {
          for (let k = 0; k < 8; k++) { const x = q.x + (Math.random() - 0.5) * 6, z = q.z + 1 + Math.random() * 3; if (groundOk(x, z) && Math.hypot(P.x - x, P.z - z) > 4) { perchUsed.delete(b.p); birdFly(b, x, hAt(x, z), z, 'ground'); break; } }
        }
        if (b.state === 'perch') toPerch(b);
        b.t = 6 + Math.random() * 16;
      }
    } else if (b.state === 'fly') {
      const F = b.fl; F.u += dt / F.dur; const u = Math.min(1, F.u), e = u * u * (3 - 2 * u);
      const nx = lerpA(F.x0, F.x1, e), nz = lerpA(F.z0, F.z1, e), ny = lerpA(F.y0, F.y1, e) + Math.sin(u * Math.PI) * F.arc;
      if (Math.hypot(nx - b.x, nz - b.z) > 0.001) b.yaw = Math.atan2(nx - b.x, nz - b.z);
      b.x = nx; b.y = ny; b.z = nz;
      b.wings.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * Math.sin(t * 38 + i) * 0.9; });
      b.b.position.y = 0;
      if (u >= 1) { b.state = F.then; b.t = F.then === 'ground' ? 5 + Math.random() * 7 : 6 + Math.random() * 14; b.wings.forEach(w => { w.rotation.z = 0; }); }
    } else {
      b.t -= dt; b.hopT -= dt; b.peck = Math.max(0, b.peck - dt);
      if (b.hopT < 0) { b.hopT = 0.4 + Math.random() * 0.9; if (Math.random() < 0.6) { const a = Math.random() * 6.28, x = b.x + Math.sin(a) * 0.3, z = b.z + Math.cos(a) * 0.3; if (groundOk(x, z)) { b.x = x; b.z = z; b.yaw = a; b.hop = 0.25; } } else b.peck = 0.5; }
      b.hop = Math.max(0, b.hop - dt); b.y = hAt(b.x, b.z) + Math.sin(b.hop / 0.25 * Math.PI) * 0.12;
      b.head.rotation.x = b.peck > 0 ? 0.9 * Math.abs(Math.sin(b.peck * 18)) : 0; b.head.rotation.y = 0;
      if (dP < 2.6 || b.t < 0 || sleep) { toPerch(b); if (dP < 2.6) SFX.peep(0.04); }
    }
    b.g.position.set(b.x, b.y, b.z); b.g.rotation.y = b.yaw;
  });
}

/* ---------- Schmetterlinge ---------- */
const BF_COL = ['#ffffff', '#ffe066', '#7fb8ff', '#ff9f43', '#ffd1dc'];
const bflies = Array.from({length: 11}, (_, i) => {
  const g = new THREE.Group(); outG.add(g); const c = BF_COL[i % BF_COL.length];
  const wm = new THREE.MeshBasicMaterial({color: c, side: THREE.DoubleSide});
  add(cyl(0.01, 0.01, 0.12, 5), '#2b1d16', 0, 0, 0, g, false).rotation.x = Math.PI / 2;
  const w = [-1, 1].map(sx => { const p = new THREE.Group(); g.add(p); const m = add(new THREE.CircleGeometry(0.08, 10), wm, sx * 0.07, 0, 0.01, p, false); m.rotation.x = -Math.PI / 2; m.scale.set(1, 1.2, 1); add(new THREE.CircleGeometry(0.05, 8), wm, sx * 0.05, 0, -0.06, p, false).rotation.x = -Math.PI / 2; return p; });
  const hx0 = i < 5 ? MW.x0 + 2 + Math.random() * (MW.x1 - MW.x0 - 4) : -50 + Math.random() * 95, hz0 = i < 5 ? MW.z0 + 1 + Math.random() * 5 : 6 + Math.random() * 3;
  return {g, w, hx: hx0, hz: hz0, ph: Math.random() * 20, sp: 0.4 + Math.random() * 0.3};
});
function updateButterflies(dt) {
  const on = (season === 'spring' || season === 'summer') && env.day > 0.4 && rainVis < 0.3;
  bflies.forEach((f, i) => {
    f.g.visible = on; if (!on) return;
    f.ph += dt * f.sp; const x = f.hx + Math.sin(f.ph * 0.7) * 2.2 + Math.sin(f.ph * 1.9) * 0.5, z = f.hz + Math.cos(f.ph * 0.5) * 1.4;
    const nx = x - f.g.position.x, nz = z - f.g.position.z;
    f.g.position.set(x, hAt(x, z) + 0.6 + Math.sin(f.ph * 2.3) * 0.35 + Math.abs(Math.sin(t * 9 + i)) * 0.06, z);
    if (Math.abs(nx) + Math.abs(nz) > 1e-4) f.g.rotation.y = Math.atan2(nx, nz);
    const fl = Math.sin(t * 16 + i) * 1.1; f.w[0].rotation.z = fl; f.w[1].rotation.z = -fl;
  });
}

/* ---------- Murmeltiere am Gipfelweg ---------- */
const marmots = [[-46.6, 6.7], [-52.4, 7.7]].map(([x, z], i) => {
  const y = hAt(x, z), hole = new THREE.Group(); hole.position.set(x, y, z); outG.add(hole);
  add(new THREE.CircleGeometry(0.26, 16), '#2b1d16', 0, 0.03, 0, hole, false).rotation.x = -Math.PI / 2;
  add(new THREE.TorusGeometry(0.3, 0.09, 6, 16), '#8a6a48', 0, 0.02, 0, hole).rotation.x = Math.PI / 2;
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); hole.add(g);
  add(sph(1, 12), '#9a6b42', 0, 0.22, 0, b).scale.set(0.19, 0.25, 0.17);
  add(sph(1, 10), '#c9a37a', 0, 0.2, 0.08, b, false).scale.set(0.13, 0.18, 0.1);
  const head = new THREE.Group(); head.position.set(0, 0.5, 0.03); b.add(head);
  add(sph(0.13, 12), '#9a6b42', 0, 0, 0, head); add(sph(1, 8), '#e8d2a8', 0, -0.04, 0.1, head, false).scale.set(0.07, 0.05, 0.05);
  add(sph(0.018, 6), '#2b1d16', 0, -0.01, 0.15, head, false);
  [-1, 1].forEach(sx => { add(sph(0.02, 6), '#111', sx * 0.06, 0.03, 0.11, head, false); add(sph(0.035, 6), '#7a5232', sx * 0.09, 0.1, -0.02, head, false); add(sph(0.035, 6), '#9a6b42', sx * 0.07, 0.28, 0.13, b, false); });
  add(box(0.05, 0.04, 0.02), '#f2e6d0', 0, -0.07, 0.13, head, false);
  return {hole, g, b, head, state: 'out', t: 3 + i * 2, h: 1, whistled: false};
});
function updateMarmots(dt) {
  const sleep = season === 'winter' || env.el < -3;
  marmots.forEach((m, i) => {
    const d = Math.hypot(P.x - m.hole.position.x, P.z - m.hole.position.z);
    const scared = place === 'out' && d < 6;
    if (m.state === 'out') {
      m.h = Math.min(1, m.h + dt * 3); m.t -= dt;
      if (m.t < 0) { m.alert = !m.alert; m.t = 2 + Math.random() * 4; }
      m.b.rotation.x = lerpA(m.b.rotation.x, m.alert || d < 10 ? 0 : 0.9, Math.min(1, dt * 4));
      m.head.rotation.y = Math.sin(t * 0.8 + i * 2) * 0.7; m.head.rotation.x = m.alert ? 0 : 0.3;
      if (scared || sleep) { m.state = 'in'; if (!sleep) { SFX.whistle(vol(m.hole.position.x, m.hole.position.z, 20, 0.09)); if (!m.whistled) { m.whistled = true; toast('Pfiiiet! A marmot warns the others.'); } } m.t = 4 + Math.random() * 4; }
    } else {
      m.h = Math.max(-0.1, m.h - dt * 4); m.t -= dt;
      if (m.t < 0 && d > 9 && !sleep) { m.state = 'out'; m.alert = true; m.t = 3; }
    }
    m.g.position.y = (m.h - 1) * 0.75; m.g.visible = m.h > -0.05; m.g.rotation.y = Math.atan2(P.x - m.hole.position.x, P.z - m.hole.position.z) * 0.5;
  });
}

/* ---------- Adler über dem Gipfel ---------- */
const eagle = new THREE.Group(); outG.add(eagle);
add(sph(1, 10), '#5a3a22', 0, 0, 0, eagle).scale.set(0.25, 0.2, 0.6);
add(sph(0.17, 10), '#f2e6d0', 0, 0.08, 0.55, eagle); add(new THREE.ConeGeometry(0.06, 0.15, 6), '#ffd43b', 0, 0.06, 0.74, eagle, false).rotation.x = Math.PI / 2;
const eWings = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 0.15, 0.05, 0); eagle.add(p); add(box(1.5, 0.04, 0.5), '#4a2f1c', sx * 0.78, 0, 0, p); add(box(0.4, 0.03, 0.35), '#2b1d16', sx * 1.65, 0, -0.05, p, false); return p; });
add(box(0.45, 0.04, 0.4), '#f2e6d0', 0, 0, -0.68, eagle, false);
let eagleA = 0, eagleCry = 20;
function updateEagle(dt) {
  const on = env.day > 0.35 && rainVis < 0.4; eagle.visible = on; if (!on) return;
  eagleA += dt * 0.18; const cx = -50, cz = -16, r = 17;
  eagle.position.set(cx + Math.cos(eagleA) * r, 30 + Math.sin(eagleA * 2.3) * 2, cz + Math.sin(eagleA) * r);
  eagle.rotation.set(0, Math.atan2(-Math.sin(eagleA), Math.cos(eagleA)), 0); eagle.rotateZ(0.35);
  const fl = Math.sin(eagleA * 9) > 0.85 ? Math.sin(t * 6) * 0.4 : 0.12; eWings[0].rotation.z = fl; eWings[1].rotation.z = -fl;
  eagleCry -= dt; if (eagleCry < 0) { eagleCry = 25 + Math.random() * 30; if (place === 'out' && P.x < -25) SFX.screech(0.05); }
}

/* =====================================================================
   STALL zum Reingehen
   ===================================================================== */
const barnG = new THREE.Group(); barnG.position.y = BARN.h; outG.add(barnG);
const barnCut = new THREE.Group(); barnG.add(barnCut);
const BW = BARN.x1 - BARN.x0, BD = BARN.z1 - BARN.z0, BZC = (BARN.z0 + BARN.z1) / 2, BH = 3.2, BRH = 2.2;
const barnRed = texMat(texFrom(canvasOnly(128, 128, (g, w, h) => { g.fillStyle = '#b5452f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.05)'; g.fillRect(i * 16, 0, 16, h); g.fillStyle = 'rgba(60,15,10,.45)'; g.fillRect(i * 16, 0, 2, h); } }), 3, 1));
const trim = '#f2e6d0';
add(box(BW + 0.4, 7, BD + 0.4), texMat(texFrom(stoneCanvas, BW / 2, 3.5)), BARN.cx, -3.52, BZC, barnG);
const wallB = (x0, x1, z0, z1, y0, y1, parent = barnG) => add(box(x1 - x0, y1 - y0, z1 - z0), barnRed, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, parent);
wallB(BARN.x0, BARN.x1, BARN.z0, BARN.z0 + 0.25, 0, BH);
wallB(BARN.x0, BARN.x0 + 0.25, BARN.z0, -3.4, 0, BH); wallB(BARN.x0, BARN.x0 + 0.25, -1.4, BARN.z1, 0, BH); wallB(BARN.x0, BARN.x0 + 0.25, -3.4, -1.4, 2.25, BH);
wallB(BARN.x1 - 0.25, BARN.x1, BARN.z0, BARN.z1, 0, BH);
const DX0 = BARN.cx - 1.35, DX1 = BARN.cx + 1.35;
wallB(BARN.x0, DX0, BARN.z1 - 0.25, BARN.z1, 0, BH, barnCut); wallB(DX1, BARN.x1, BARN.z1 - 0.25, BARN.z1, 0, BH, barnCut); wallB(DX0, DX1, BARN.z1 - 0.25, BARN.z1, 2.6, BH, barnCut);
// Ecken und Tür-Rahmen in Weiß
[[BARN.x0, BARN.z1], [BARN.x1, BARN.z1], [BARN.x0, BARN.z0], [BARN.x1, BARN.z0]].forEach(([x, z]) => add(box(0.3, BH, 0.3), trim, x + (x < BARN.cx ? 0.1 : -0.1), BH / 2, z + (z > BZC ? -0.1 : 0.1), z > BZC ? barnCut : barnG));
add(box(2.9, 0.18, 0.32), trim, BARN.cx, 2.65, BARN.z1 - 0.1, barnCut);
[DX0, DX1].forEach(x => add(box(0.16, 2.6, 0.32), trim, x, 1.3, BARN.z1 - 0.1, barnCut));
// offene Stalltore mit weißem X
[[-1, DX0], [1, DX1]].forEach(([sx, hx]) => {
  const d = new THREE.Group(); d.position.set(hx, 0, BARN.z1 + 0.02); d.rotation.y = sx * 2.74; barnCut.add(d);
  add(box(1.3, 2.5, 0.08), barnRed, -sx * 0.65, 1.25, 0, d);
  [0.97, -0.97].forEach(r => { const b = add(box(0.1, 2.7, 0.1), trim, -sx * 0.65, 1.25, 0.05, d, false); b.rotation.z = r * 0.47; });
  add(box(1.3, 0.1, 0.1), trim, -sx * 0.65, 2.45, 0.05, d, false); add(box(1.3, 0.1, 0.1), trim, -sx * 0.65, 0.05, 0.05, d, false);
});
// Giebel vorne und hinten, Dachfirst von vorne nach hinten
const BRHH = BW * 0.32, bTh = Math.atan2(BRHH, BW / 2), bLs = (BW / 2 + 0.6) / Math.cos(bTh);
[[BARN.z0 + 0.12, barnG], [BARN.z1 - 0.12, barnCut]].forEach(([z, par]) => {
  const sh = new THREE.Shape(); sh.moveTo(-BW / 2, 0); sh.lineTo(BW / 2, 0); sh.lineTo(0, BRHH); sh.closePath();
  add(new THREE.ExtrudeGeometry(sh, {depth: 0.2, bevelEnabled: false}), barnRed, BARN.cx, BH, z - 0.1, par);
});
add(box(1.0, 0.9, 0.08), '#6b4528', BARN.cx, BH + 0.9, BARN.z1 + 0.05, barnCut); add(box(1.1, 0.08, 0.1), trim, BARN.cx, BH + 1.4, BARN.z1 + 0.07, barnCut, false);
[[-0.5, 0.5], [0.5, -0.5]].forEach(([a, b]) => link([BARN.cx + a * 0.9, BH + 0.48, BARN.z1 + 0.1], [BARN.cx + b * 0.9, BH + 1.32, BARN.z1 + 0.1], 0.03, trim, barnCut));
add(new THREE.PlaneGeometry(1.4, 0.36), sign('Barn', 256, 64, '#f2e6d0', '#7a2a1c', 34), BARN.cx, 2.95, BARN.z1 + 0.04, barnCut, false);
const barnRoofM = texMat(texFrom(shingleCanvas, bLs / 1.4, (BD + 1.2) / 1.4), {color: '#9a7a6a'});
[-1, 1].forEach(sx => {
  const r = add(box(bLs, 0.22, BD + 1.2), barnRoofM, BARN.cx + sx * (BW / 2 + 0.6) / 2, BH + BRHH - (BW / 2 + 0.6) / 2 * Math.tan(bTh) + 0.14, BZC, barnCut);
  r.rotation.z = -sx * bTh;
  const sn = add(box(bLs - 0.1, 0.1, BD + 1.1), snowMat, r.position.x + sx * Math.sin(bTh) * 0.15, r.position.y + Math.cos(bTh) * 0.15, BZC, barnCut, false); sn.rotation.z = -sx * bTh; sn.visible = false; ROOF_SNOW.push(sn);
});
add(box(0.32, 0.2, BD + 1.3), '#2e1e14', BARN.cx, BH + BRHH + 0.18, BZC, barnCut);
// Wetterhahn
{ const w = new THREE.Group(); w.position.set(BARN.cx, BH + BRHH + 0.25, BZC + 1.8); barnCut.add(w); add(cyl(0.03, 0.03, 1.0, 6), '#2b2b2e', 0, 0.5, 0, w, false); add(sph(1, 8), '#2b2b2e', 0, 1.05, 0, w, false).scale.set(0.2, 0.12, 0.1); add(box(0.12, 0.18, 0.02), '#2b2b2e', -0.14, 1.18, 0, w, false); add(sph(0.05, 6), '#2b2b2e', 0.17, 1.16, 0, w, false); }
// innen: Stroh, Boxen, Heu, Dachboden, Laterne
add(box(BW - 0.5, 0.04, BD - 0.5), '#d9c27a', BARN.cx, 0.02, BZC, barnG, false);
for (let i = 0; i < 40; i++) add(box(0.25, 0.01, 0.02), '#c9a95a', BARN.x0 + 0.5 + rnd() * (BW - 1), 0.05, BARN.z0 + 0.5 + rnd() * (BD - 1), barnG, false).rotation.y = rnd() * 3;
const STALLS = [-20.3, -18.1, -15.9];
[-19.2, -17.0, -14.8].forEach(x => { add(box(0.12, 1.25, 2.3), '#8a5a36', x, 0.62, -4.85, barnG); add(box(0.2, 1.5, 0.2), '#6b4528', x, 0.75, -3.75, barnG); });
STALLS.forEach(x => {
  add(box(1.6, 0.5, 0.4), '#7a4c2c', x, 1.35, BARN.z0 + 0.5, barnG); add(box(1.45, 0.25, 0.3), '#e3c56a', x, 1.62, BARN.z0 + 0.5, barnG, false);
  add(box(0.7, 0.3, 0.4), '#9aa3ad', x + 0.4, 0.15, -3.95, barnG);
});
const baleGeo = box(1.2, 0.6, 0.8), baleM = M('#e3c56a');
[[-13.6, 0.3, -5.4], [-13.6, 0.3, -4.5], [-13.6, 0.9, -5.0], [-19.6, BH + 0.45, -5.2], [-18.3, BH + 0.45, -5.3], [-15.5, BH + 0.45, -5.1]].forEach(([x, y, z]) => { add(baleGeo, baleM, x, y, z, barnG); add(box(1.22, 0.62, 0.06), '#b8942f', x, y, z - 0.2, barnG, false); add(box(1.22, 0.62, 0.06), '#b8942f', x, y, z + 0.2, barnG, false); });
add(box(BW - 0.5, 0.15, 2.4), '#7a4c2c', BARN.cx, BH, -4.85, barnG);
{ const lad = new THREE.Group(); lad.position.set(-13.0, 0, -3.5); lad.rotation.x = -0.25; barnG.add(lad); [-0.25, 0.25].forEach(z => add(box(0.08, 3.4, 0.08), '#8a5a36', 0, 1.65, z, lad)); for (let i = 0; i < 7; i++) add(box(0.06, 0.06, 0.5), '#8a5a36', 0, 0.35 + i * 0.45, 0, lad, false); lad.rotation.set(0, 0, 0.18); }
[[-13.4, -1.0], [-13.0, -0.85]].forEach(([x, z]) => { add(cyl(0.18, 0.2, 0.55, 14), '#c9ccd2', x, 0.28, z, barnG); add(cyl(0.1, 0.16, 0.14, 14), '#c9ccd2', x, 0.62, z, barnG); add(cyl(0.12, 0.12, 0.04, 14), '#9aa3ad', x, 0.7, z, barnG, false); });
link([-20.6, 0, -0.9], [-20.8, 1.8, -0.7], 0.025, '#8a5a36', barnG); add(box(0.3, 0.3, 0.02), '#9aa3ad', -20.82, 1.95, -0.68, barnG, false);
const barnLamp = add(box(0.24, 0.32, 0.24), lampOut, BARN.cx, 2.75, -2.1, barnG, false); link([BARN.cx, 2.9, -2.1], [BARN.cx, BH, -2.1], 0.01, '#2b2b2e', barnG);
const barnLight = new THREE.PointLight(0xffc27a, 0.6, 9, 2); barnLight.position.set(BARN.cx, BARN.h + 2.5, -2.1); outG.add(barnLight); outLights.push(barnLight);
add(box(0.06, 0.8, 1.2), winMat, BARN.x1 + 0.02, 1.9, -2.2, barnG, false);
colsOut.push(
  {x0: BARN.x0, x1: BARN.x1, z0: BARN.z0 - 0.05, z1: BARN.z0 + 0.3},
  {x0: BARN.x0 - 0.05, x1: BARN.x0 + 0.3, z0: BARN.z0, z1: -3.4}, {x0: BARN.x0 - 0.05, x1: BARN.x0 + 0.3, z0: -1.4, z1: BARN.z1},
  {x0: BARN.x1 - 0.3, x1: BARN.x1 + 0.05, z0: BARN.z0, z1: BARN.z1},
  {x0: BARN.x0, x1: DX0, z0: BARN.z1 - 0.3, z1: BARN.z1 + 0.05}, {x0: DX1, x1: BARN.x1, z0: BARN.z1 - 0.3, z1: BARN.z1 + 0.05},
  {x0: -19.3, x1: -19.1, z0: BARN.z0, z1: -3.65}, {x0: -17.1, x1: -16.9, z0: BARN.z0, z1: -3.65}, {x0: -14.9, x1: -14.7, z0: BARN.z0, z1: -3.65},
  {x0: -14.25, x1: BARN.x1, z0: BARN.z0, z1: -4.05}
);
const inBarn = () => place === 'out' && P.x > BARN.x0 + 0.2 && P.x < BARN.x1 - 0.2 && P.z > BARN.z0 + 0.2 && P.z < BARN.z1 - 0.15;

/* ---------- Kühe: Weide, Stall, Abend, Winter ---------- */
const cowWantsIn = () => season === 'winter' || env.el < -3 || rainVis > 0.55;
const meadowPt = () => [MW.x0 + 2 + Math.random() * (MW.x1 - MW.x0 - 4), MW.z0 + 1.2 + Math.random() * (MW.z1 - MW.z0 - 2.4)];
cows.forEach((c, i) => { c.stall = STALLS[i]; c.path = []; c.eatT = 0; c.loc = 'meadow'; });
function cowsSeason(s) { if (s === 'winter') cows.forEach(c => { c.loc = 'barn'; c.state = 'stall'; c.path = []; c.x = c.stall; c.z = -4.7; c.yaw = Math.PI; }); }
let cowMsgT = 0;
function updateCows(dt) {
  const wantIn = cowWantsIn();
  for (const c of cows) {
    c.t -= dt; c.eatT = Math.max(0, c.eatT - dt); const dP = Math.hypot(P.x - c.x, P.z - c.z);
    if (wantIn && c.loc === 'meadow' && c.state !== 'path') { c.state = 'path'; c.path = [[-22.8, -2.4], [-20.6, -2.4], [c.stall, -2.4], [c.stall, -4.7]]; c.goal = 'barn'; c.loc = 'moving'; }
    if (!wantIn && c.loc === 'barn' && c.t < 0) { const [mx, mz] = meadowPt(); c.state = 'path'; c.path = [[c.stall, -2.4], [-20.6, -2.4], [-22.8, -2.4], [mx, mz]]; c.goal = 'meadow'; c.loc = 'moving'; }
    let walking = false;
    if (c.state === 'path') {
      const [tx, tz] = c.path[0], dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz);
      if (d < 0.15) { c.path.shift(); if (!c.path.length) { c.loc = c.goal; c.state = c.goal === 'barn' ? 'stall' : 'graze'; c.t = 4 + Math.random() * 8; } }
      else { const sp = dP < 1.6 ? 0 : 0.9; c.x += dx / d * sp * dt; c.z += dz / d * sp * dt; let a = Math.atan2(dx, dz) - c.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); c.yaw += a * Math.min(1, dt * 3); c.phase += dt * 5 * (sp > 0 ? 1 : 0); walking = sp > 0; }
    } else if (c.state === 'stall') {
      let a = Math.PI - c.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); c.yaw += a * Math.min(1, dt * 2);
    } else if (c.state === 'walk') {
      const dx = c.tx - c.x, dz = c.tz - c.z, d = Math.hypot(dx, dz);
      if (d < 0.2) { c.state = 'graze'; c.t = 4 + Math.random() * 6; }
      else { c.x += dx / d * 0.7 * dt; c.z += dz / d * 0.7 * dt; let a = Math.atan2(dx, dz) - c.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); c.yaw += a * Math.min(1, dt * 2); c.phase += dt * 5; walking = true; }
    } else if (c.t < 0) {
      if (Math.random() < 0.55) { c.state = 'walk'; [c.tx, c.tz] = meadowPt(); }
      else { c.state = c.state === 'graze' ? 'idle' : 'graze'; c.t = 4 + Math.random() * 5; }
    }
    if (walking) { c.bellT -= dt; if (c.bellT < 0 && dP < 14) { bell(0.05 * (1 - dP / 14)); c.bellT = 0.9 + Math.random() * 0.8; } }
    c.legs.forEach((l, i) => { l.rotation.x = walking ? Math.sin(c.phase + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.35 : 0; });
    let look = Math.atan2(P.x - c.x, P.z - c.z) - c.yaw; look = Math.max(-0.9, Math.min(0.9, Math.atan2(Math.sin(look), Math.cos(look))));
    const eating = c.eatT > 0 || (c.state === 'stall' && Math.sin(t * 0.4 + c.phase) > -0.2) || (c.state === 'graze' && dP >= 5);
    c.head.rotation.y = lerpA(c.head.rotation.y, dP < 5 && c.eatT <= 0 ? look : 0, Math.min(1, dt * 3));
    c.head.rotation.x = lerpA(c.head.rotation.x, eating ? (c.state === 'stall' ? 0.15 : 0.75) + Math.sin(t * 4 + c.phase) * 0.06 : 0, Math.min(1, dt * 2.5));
    c.mooT -= dt;
    if (c.mooT < 0) { if (dP < 18) moo(0.2 * (1 - dP / 18) + 0.03); c.mooT = 14 + Math.random() * 20; }
    if (dP < 4 && !c.near) { c.near = true; if (c.mooT > 4) { moo(0.25); c.mooT = 10 + Math.random() * 10; } } else if (dP > 6) c.near = false;
    c.g.position.set(c.x, hAt(c.x, c.z) + (c.loc === 'barn' ? 0.04 : 0), c.z); c.g.rotation.y = c.yaw;
  }
  cowMsgT -= dt;
  if (wantIn && cowMsgT < 0 && cows.some(c => c.loc === 'moving') && Math.hypot(P.x - (-22), P.z) < 20) { cowMsgT = 120; toast(season === 'winter' ? 'Brrr! The cows stay warm in the barn.' : env.el < -3 ? 'Bedtime: the cows head into the barn.' : 'Rain! The cows trot into the barn.'); }
}
const nearCow = r => cows.find(c => Math.hypot(P.x - c.x, P.z - (c.z + Math.cos(c.yaw) * 0.6)) < r);
XACT.grabhay = { where: 'out', label: 'grab an armful of hay', test: () => !held && dist2(P.x, P.z, -13.7, -3.55) < 1.15, run() {
  const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const s = add(box(0.3, 0.03, 0.03), '#e3c56a', (Math.random() - 0.5) * 0.12, (Math.random() - 0.5) * 0.12, 0.1 + Math.random() * 0.06, g, false); s.rotation.set(Math.random(), Math.random() * 3, Math.random()); }
  holdItem('hay', 'hay', g, 1); SFX.rustle(0.08); toast('Fresh hay! Bring it to one of the cows.'); } };
XACT.feedcow = { where: 'out', label: () => `give the hay to ${nearCow(2.3).name}`, test: () => held && held.kind === 'hay' && !!nearCow(2.3), run() {
  const c = nearCow(2.3); dropHeld(); c.eatT = 6; c.mooT = 8; moo(0.28); heartsAt(c.x, hAt(c.x, c.z) + 2.0, c.z, 3); SFX.rustle(0.06); toast(`${c.name} munches happily. Mmmh, hay!`); } };
XACT.petcow = { where: 'out', label: () => `pet ${nearCow(1.9).name}`, test: () => !held && onGround && !!nearCow(1.9), run() {
  const c = nearCow(1.9); vel.x = vel.z = 0; yaw = Math.atan2(c.x - P.x, c.z - P.z);
  action = {type: 'custom', t: 0, custom(dt, A) { ch.armR.rotation.set(-1.3 + Math.sin(A.t * 9) * 0.2, 0, -0.3); if (!A.m && A.t > 0.4) { A.m = true; moo(0.22); heartsAt(c.x, hAt(c.x, c.z) + 2.0, c.z, 2); } if (A.t > 1.6) { action = null; toast(`${c.name} leans into your hand. So soft!`); } }}; } };

/* =====================================================================
   HÜHNER mit Stall und Auslauf
   ===================================================================== */
const RUN = {x0: -11.9, x1: -6.95, z0: -5.85, z1: -1.7}, COOP = {x: -7.95, z: -4.05}, NEST = {x: -6.8, z: -4.05};
{
  const corners = [[RUN.x0, RUN.z1], [RUN.x1, RUN.z1], [RUN.x1, RUN.z0], [RUN.x0, RUN.z0]];
  corners.forEach(([x, z], i) => {
    const [x2, z2] = corners[(i + 1) % 4], n = Math.max(1, Math.round(Math.hypot(x2 - x, z2 - z) / 1.2));
    for (let k = 0; k < n; k++) {
      const ax = lerpA(x, x2, k / n), az = lerpA(z, z2, k / n), bx = lerpA(x, x2, (k + 1) / n), bz = lerpA(z, z2, (k + 1) / n), ya = hAt(ax, az), yb = hAt(bx, bz);
      add(cyl(0.04, 0.05, 1.0, 6), '#9a7a5a', ax, ya + 0.5, az, outG, false);
      [0.2, 0.5, 0.8].forEach(hh => link([ax, ya + hh, az], [bx, yb + hh, bz], 0.012, '#c9ccd2', outG));
    }
  });
  colsOut.push({x0: RUN.x0 - 0.08, x1: RUN.x1 + 0.08, z0: RUN.z1 - 0.08, z1: RUN.z1 + 0.08}, {x0: RUN.x0 - 0.08, x1: RUN.x0 + 0.08, z0: RUN.z0, z1: RUN.z1}, {x0: RUN.x1 - 0.08, x1: RUN.x1 + 0.08, z0: RUN.z0, z1: RUN.z1}, {x0: RUN.x0, x1: RUN.x1, z0: RUN.z0 - 0.08, z1: RUN.z0 + 0.08});
  const g = new THREE.Group(); g.position.set(COOP.x, hAt(COOP.x, COOP.z), COOP.z); outG.add(g);
  [[-0.75, -0.6], [0.75, -0.6], [-0.75, 0.6], [0.75, 0.6]].forEach(([x, z]) => add(box(0.1, 0.7, 0.1), '#6b4528', x, 0.35, z, g));
  add(box(1.8, 0.1, 1.4), '#8a5a36', 0, 0.72, 0, g); add(box(1.7, 0.9, 1.3), '#e8c98a', 0, 1.2, 0, g);
  [-1, 1].forEach(sz => { const r = add(box(2.0, 0.08, 0.9), '#c0392b', 0, 1.88, sz * 0.36, g); r.rotation.x = sz * 0.6; });
  add(box(0.4, 0.45, 0.05), '#3a2a20', -0.3, 1.05, 0.66, g, false);
  const ramp = add(box(0.4, 0.04, 1.2), '#8a5a36', -0.3, 0.38, 1.15, g); ramp.rotation.x = 0.6;
  for (let i = 0; i < 4; i++) add(box(0.4, 0.03, 0.03), '#6b4528', -0.3, 0.2 + i * 0.13, 0.85 + i * 0.2 + 0.3, g, false);
  add(box(0.6, 0.14, 0.8), '#8a5a36', 1.15, 0.8, 0, g); add(box(0.52, 0.03, 0.72), '#e3c56a', 1.15, 0.88, 0, g, false); add(box(0.06, 0.5, 0.8), '#e8c98a', 0.88, 1.1, 0, g);
  const lid = add(box(0.7, 0.05, 0.9), '#c0392b', 1.2, 1.42, 0, g); lid.rotation.z = -0.3;
  colsOut.push({x0: NEST.x - 0.3, x1: NEST.x + 0.34, z0: NEST.z - 0.45, z1: NEST.z + 0.45});
}
const eggs = [0, 1, 2, 3].map(i => { const e = add(sph(0.06, 10), i % 2 ? '#f6e7d4' : '#e8c9a8', NEST.x + 0.09 - (i % 2) * 0.17, hAt(COOP.x, COOP.z) + 0.96, NEST.z - 0.22 + i * 0.14, outG, false); e.scale.y = 1.25; e.visible = i < 2; return e; });
let eggN = 2, eggT = 30, eggTotal = 0;
function makeChicken(rooster, col) {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(rooster ? 1.25 : 1.05); outG.add(g);
  add(sph(1, 12), col, 0, 0.28, 0, b).scale.set(0.16, 0.15, 0.2);
  [-1, 1].forEach(sx => add(sph(1, 8), col, sx * 0.14, 0.29, -0.02, b, false).scale.set(0.04, 0.09, 0.13));
  if (rooster) [-0.5, 0, 0.5].forEach((r, i) => { const a = add(new THREE.TorusGeometry(0.14, 0.025, 6, 10, Math.PI), ['#2f6b45', '#1e3a5a', '#2f6b45'][i], 0, 0.42, -0.2, b, false); a.rotation.set(0, Math.PI / 2 + r * 0.4, 0.6); });
  else [-0.4, 0, 0.4].forEach(r => { const f = add(box(0.03, 0.14, 0.08), col, r * 0.08, 0.42, -0.17, b, false); f.rotation.x = -0.5; });
  const head = new THREE.Group(); head.position.set(0, 0.46, 0.14); b.add(head);
  add(sph(0.085, 10), col, 0, 0, 0, head);
  [0, 1, 2].forEach(i => add(sph(rooster ? 0.035 : 0.025, 6), '#e2452a', 0, 0.08 + (i === 1 ? 0.02 : 0), -0.03 + i * 0.035, head, false));
  add(sph(1, 6), '#e2452a', 0, -0.07, 0.06, head, false).scale.set(0.02, 0.04, 0.02);
  const bk = add(new THREE.ConeGeometry(0.025, 0.07, 6), '#f2b533', 0, -0.01, 0.1, head, false); bk.rotation.x = Math.PI / 2;
  [-1, 1].forEach(sx => add(sph(0.014, 6), '#111', sx * 0.06, 0.02, 0.05, head, false));
  const legs = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 0.06, 0.16, 0); b.add(p); add(cyl(0.012, 0.012, 0.16, 5), '#f2b533', 0, -0.08, 0, p, false); add(box(0.06, 0.01, 0.07), '#f2b533', 0, -0.16, 0.02, p, false); return p; });
  return {g, b, head, legs};
}
const chickens = [[true, '#b5532a'], [false, '#ffffff'], [false, '#c98a4a'], [false, '#ffffff'], [false, '#8a5a36'], [false, '#f2e6d0']].map(([r, c], i) => Object.assign(makeChicken(r, c), {
  rooster: r, x: RUN.x0 + 1 + i * 0.7, z: RUN.z0 + 1.6 + (i % 2) * 0.9, yaw: Math.random() * 6, tx: 0, tz: 0, state: 'idle', t: Math.random() * 3, ph: 0, peck: 0, hop: 0, inCoop: false}));
const grains = Array.from({length: 14}, () => ({m: add(sph(0.025, 5), '#e8c35a', 0, -50, 0, outG, false), on: false, x: 0, z: 0}));
let crowedToday = -1, prevEl = 0, cluckT = 5;
const runPt = () => [RUN.x0 + 0.4 + Math.random() * (RUN.x1 - RUN.x0 - 0.8), RUN.z0 + 0.5 + Math.random() * (RUN.z1 - RUN.z0 - 0.8)];
function updateChickens(dt) {
  const night = env.el < -4;
  chickens.forEach((c, i) => {
    const food = grains.filter(g => g.on).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))[0];
    let walking = false, sp = 0.6;
    if (night) { c.tx = COOP.x - 0.3; c.tz = COOP.z + 1.75; c.state = 'walk'; sp = 0.8; }
    else if (c.inCoop) { c.inCoop = false; c.g.visible = true; c.x = COOP.x - 0.3; c.z = COOP.z + 1.6; c.state = 'idle'; c.t = 1; }
    else if (food) { c.tx = food.x; c.tz = food.z; c.state = 'walk'; sp = 1.4; }
    c.t -= dt; c.peck = Math.max(0, c.peck - dt); c.hop = Math.max(0, c.hop - dt);
    if (c.state === 'walk') {
      const dx = c.tx - c.x, dz = c.tz - c.z, d = Math.hypot(dx, dz);
      if (d < 0.12) {
        if (night) { c.inCoop = true; c.g.visible = false; }
        else if (food && Math.hypot(food.x - c.x, food.z - c.z) < 0.15) { food.on = false; food.m.position.y = -50; c.peck = 0.6; }
        c.state = 'idle'; c.t = 0.5 + Math.random() * 2;
      } else { const st = Math.min(d, sp * dt); c.x += dx / d * st; c.z += dz / d * st; let a = Math.atan2(dx, dz) - c.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); c.yaw += a * Math.min(1, dt * 8); walking = true; }
    } else if (c.t < 0 && !night) {
      const r = Math.random();
      if (r < 0.5) { [c.tx, c.tz] = runPt(); c.state = 'walk'; } else if (r < 0.85) { c.peck = 1.2 + Math.random(); c.t = 1.5; } else { c.hop = 0.5; c.t = 1; if (Math.random() < 0.5) SFX.cluck(vol(c.x, c.z, 12, 0.06)); }
      if (c.state !== 'walk') c.t = 1 + Math.random() * 2.5;
    }
    if (c.inCoop) return;
    c.ph += dt * (walking ? 12 : 0);
    c.legs.forEach((l, k) => { l.rotation.x = walking ? Math.sin(c.ph + k * Math.PI) * 0.6 : 0; });
    c.b.rotation.x = walking ? 0.12 : 0; c.head.position.z = 0.14 + (walking ? Math.sin(c.ph * 0.5) * 0.03 : 0);
    c.head.rotation.x = c.peck > 0 ? Math.abs(Math.sin(c.peck * 14)) * 1.1 : 0;
    const flap = c.hop > 0 ? Math.sin(c.hop * 30) * 0.5 : 0;
    c.g.position.set(c.x, hAt(c.x, c.z) + Math.sin(Math.min(1, c.hop / 0.5) * Math.PI) * 0.25, c.z); c.g.rotation.y = c.yaw; c.b.rotation.z = flap * 0.2;
  });
  cluckT -= dt; if (cluckT < 0) { cluckT = 4 + Math.random() * 8; if (!night && place === 'out') SFX.cluck(vol(-9.5, -3.5, 16, 0.07)); }
  const day = Math.floor(simNow().getTime() / 86400000);
  if (prevEl < -1 && env.el >= -1 && crowedToday !== day) { crowedToday = day; if (place === 'out') SFX.crow(vol(-9.5, -3.5, 60, 0.1) + 0.01); }
  if (env.H < 0 && env.el > 0 && env.el < 20 && Math.random() < dt / 70 && place === 'out') SFX.crow(vol(-9.5, -3.5, 50, 0.09));
  prevEl = env.el;
  eggT -= dt * (fast ? 20 : 1); if (eggT < 0) { eggT = 45 + Math.random() * 40; eggN = Math.min(4, eggN + 1); }
  eggs.forEach((e, i) => { e.visible = i < eggN; });
}
XACT.feedchickens = { where: 'out', label: 'scatter grain for the chickens', test: () => !held && onGround && P.x > RUN.x0 && P.x < RUN.x1 && P.z > RUN.z1 && P.z < RUN.z1 + 1.3, run() {
  vel.x = vel.z = 0; yaw = Math.PI;
  action = {type: 'custom', t: 0, custom(dt, A) {
    const k = Math.sin(Math.min(1, A.t / 0.9) * Math.PI); ch.armR.rotation.set(-0.5 - k * 1.2, 0, -0.3 - k * 0.5);
    if (!A.done && A.t > 0.45) { A.done = true; grains.forEach(g => { g.on = true; g.x = Math.max(RUN.x0 + 0.3, Math.min(RUN.x1 - 0.3, P.x + (Math.random() - 0.5) * 2.2)); g.z = RUN.z1 - 0.4 - Math.random() * 1.4; g.m.position.set(g.x, hAt(g.x, g.z) + 0.02, g.z); }); SFX.cluck(0.09); setTimeout(() => SFX.cluck(0.07), 500); }
    if (A.t > 1.0) { action = null; toast('Tock tock! The chickens come running.'); }
  }}; } };
XACT.eggs = { where: 'out', label: () => `collect ${eggN === 1 ? 'the egg' : eggN + ' eggs'}`, test: () => !held && eggN > 0 && dist2(P.x, P.z, NEST.x + 0.95, NEST.z) < 1.1, run() {
  const n = eggN; eggN = 0; eggTotal += n; SFX.cluck(0.08); toast(`You collected ${n} fresh egg${n > 1 ? 's' : ''}! ${eggTotal} so far. Rosa at the bar would love them.`); } };
function updateAnimals(dt) { updateBirds(dt); updateButterflies(dt); updateMarmots(dt); updateEagle(dt); updateChickens(dt); if (place === 'out') updateCows(dt); barnCut.visible = !inBarn(); }
