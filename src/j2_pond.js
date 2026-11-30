
/* =====================================================================
   TEICH: Enten, Frösche, Schildkröte, Kois, Libellen, Glühwürmchen
   ===================================================================== */
const pondG = new THREE.Group(); outG.add(pondG);
const waterMat = new THREE.MeshToonMaterial({color: '#5fb4d8', gradientMap: grad, transparent: true, opacity: 0.84});
const iceMat = new THREE.MeshToonMaterial({color: '#dcf0f8', gradientMap: grad});
const water = add(new THREE.CircleGeometry(1, 48), waterMat, POND.x, WATER_Y, POND.z, pondG, false);
water.rotation.x = -Math.PI / 2; water.scale.set(POND.rx * 1.02, POND.rz * 1.02, 1);
const shine = [];
[[-1.2, -0.6, 0.5], [1.0, 0.5, 0.35], [0.2, -1.1, 0.28]].forEach(([dx, dz, r]) => { const m = add(new THREE.RingGeometry(r * 0.8, r, 20, 1, 0.3, 1.6), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false}), POND.x + dx, WATER_Y + 0.01, POND.z + dz, pondG, false); m.rotation.x = -Math.PI / 2; shine.push(m); });
// Steine und Schilf am Rand
const pondRock = new THREE.DodecahedronGeometry(1, 0);
for (let i = 0; i < 16; i++) {
  const a = i / 16 * Math.PI * 2 + 0.2; if (Math.sin(a) > 0.55 && Math.abs(Math.cos(a)) < 0.5) continue;
  const x = POND.x + Math.cos(a) * POND.rx * 1.02, z = POND.z + Math.sin(a) * POND.rz * 1.04, s = 0.22 + rnd() * 0.22;
  add(pondRock, '#9a948a', x, hAt(x, z) + s * 0.25, z, pondG).scale.set(s * 1.3, s * 0.7, s);
}
const reeds = [];
for (let i = 0; i < 16; i++) {
  const a = -Math.PI * 0.85 + rnd() * Math.PI * 0.7, x = POND.x + Math.cos(a) * POND.rx * (0.95 + rnd() * 0.1), z = POND.z + Math.sin(a) * POND.rz * (0.95 + rnd() * 0.1);
  const g = new THREE.Group(); g.position.set(x, hAt(x, z), z); pondG.add(g); const hgt = 1 + rnd() * 0.6;
  add(cyl(0.018, 0.025, hgt, 5), '#5f8f3a', 0, hgt / 2, 0, g, false);
  if (i % 2) add(cyl(0.05, 0.05, 0.24, 8), '#6b4528', 0, hgt - 0.1, 0, g, false);
  const leaf = add(box(0.05, hgt * 0.8, 0.01), '#6fa24a', 0.05, hgt * 0.4, 0, g, false); leaf.rotation.z = -0.15;
  reeds.push({g, ph: rnd() * 6});
}
// Seerosenblätter
const padGeo = new THREE.CircleGeometry(0.42, 18, 0.35, Math.PI * 2 - 0.7);
const PADS = [[-1.6, 0.3], [-0.6, -1.0], [1.3, 0.7], [2.0, -0.4], [0.2, 0.9], [-2.2, -0.6]].map(([dx, dz], i) => {
  const g = new THREE.Group(); g.position.set(POND.x + dx, WATER_Y + 0.015, POND.z + dz); g.rotation.y = rnd() * 6; pondG.add(g);
  add(padGeo, i % 2 ? '#4f9a3a' : '#5fae4a', 0, 0, 0, g, false).rotation.x = -Math.PI / 2;
  if (i === 1 || i === 3) { for (let k = 0; k < 6; k++) { const p = add(sph(1, 8), k % 2 ? '#ffb3c6' : '#ff8fb0', 0.12, 0.06, 0.05, g, false); p.scale.set(0.05, 0.08, 0.025); p.rotation.set(0.5, k, 0); p.position.set(0.12 + Math.cos(k) * 0.05, 0.07, 0.05 + Math.sin(k) * 0.05); } add(sph(0.035, 8), '#ffd43b', 0.12, 0.09, 0.05, g, false); }
  return g;
});
// Schwimmendes Entenhaus
const duckHouse = new THREE.Group(); duckHouse.position.set(POND.x + 1.7, WATER_Y, POND.z - 1.0); duckHouse.rotation.y = -0.4; pondG.add(duckHouse);
add(box(1.0, 0.12, 0.8), '#8a5a36', 0, 0.04, 0, duckHouse);
add(box(0.7, 0.5, 0.55), '#f2e6d0', 0, 0.35, 0, duckHouse);
[-1, 1].forEach(sz => { const r = add(box(0.86, 0.05, 0.42), '#c0392b', 0, 0.72, sz * 0.15, duckHouse); r.rotation.x = sz * 0.7; });
add(cyl(0.12, 0.12, 0.02, 14), '#3a2a20', 0, 0.32, 0.28, duckHouse, false).rotation.x = Math.PI / 2;
const DH = {x: duckHouse.position.x, z: duckHouse.position.z};
// Bank am Teich
bench(POND.x, POND.z + POND.rz + 1.15, Math.PI); colsOut.push({x0: POND.x - 0.85, x1: POND.x + 0.85, z0: POND.z + POND.rz + 0.85, z1: POND.z + POND.rz + 1.45});
const POND_COL = {ell: true, x: POND.x, z: POND.z, rx: POND.rx * 0.9, rz: POND.rz * 0.9};

/* ---------- Enten ---------- */
function makeDuck(sc, body, beak) {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(sc); pondG.add(g);
  add(sph(1, 16), body, 0, 0.16, 0, b).scale.set(0.24, 0.17, 0.32);
  const tail = add(new THREE.ConeGeometry(0.09, 0.18, 8), body, 0, 0.26, -0.3, b); tail.rotation.x = -1.0;
  [-1, 1].forEach(sx => add(sph(1, 10), body, sx * 0.2, 0.2, -0.03, b).scale.set(0.06, 0.1, 0.2));
  const head = new THREE.Group(); head.position.set(0, 0.42, 0.22); b.add(head);
  add(cyl(0.07, 0.09, 0.2, 10), body, 0, -0.08, -0.02, head);
  add(sph(0.13, 14), body, 0, 0.04, 0, head);
  add(sph(1, 10), beak, 0, 0, 0.14, head).scale.set(0.07, 0.03, 0.09);
  [-1, 1].forEach(sx => { add(sph(0.022, 8), '#1e1a18', sx * 0.08, 0.08, 0.08, head, false); add(sph(0.008, 6), white, sx * 0.085, 0.09, 0.098, head, false); });
  const feet = []; [-1, 1].forEach(sx => { const f = add(box(0.08, 0.02, 0.1), beak, sx * 0.08, 0.0, 0.04, g, false); f.visible = false; feet.push(f); });
  return {g, b, head, feet};
}
const ducks = [makeDuck(1, '#ffffff', '#ff9f2a'), makeDuck(0.48, '#ffe066', '#ff9f2a'), makeDuck(0.48, '#ffd84a', '#ff9f2a'), makeDuck(0.48, '#ffe680', '#ff9f2a')].map((d, i) =>
  Object.assign(d, {x: POND.x - 1 - i * 0.5, z: POND.z + 0.2, yaw: 0, sp: 0, ph: i * 1.3, dab: 0}));
const duckBoss = {tx: POND.x, tz: POND.z, t: 0, food: null, foodT: 0, quackT: 6};
function pondPick() {
  for (let k = 0; k < 20; k++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 0.72, x = POND.x + Math.cos(a) * POND.rx * r, z = POND.z + Math.sin(a) * POND.rz * r; if (Math.hypot(x - DH.x, z - DH.z) > 0.9) return [x, z]; }
  return [POND.x - 1, POND.z];
}
function updateDucks(dt) {
  const ice = season === 'winter', lead = ducks[0];
  duckBoss.t -= dt;
  if (duckBoss.food) { duckBoss.tx = duckBoss.food.x; duckBoss.tz = duckBoss.food.z; duckBoss.foodT -= dt; if (duckBoss.foodT < 0) duckBoss.food = null; }
  else if (duckBoss.t < 0 || Math.hypot(lead.x - duckBoss.tx, lead.z - duckBoss.tz) < 0.2) { [duckBoss.tx, duckBoss.tz] = pondPick(); duckBoss.t = 6 + Math.random() * 6; }
  ducks.forEach((d, i) => {
    let tx, tz, spd;
    if (i === 0) { tx = duckBoss.tx; tz = duckBoss.tz; spd = duckBoss.food ? 0.9 : 0.45; }
    else { const f = ducks[i - 1], back = i === 1 ? 0.6 : 0.4; tx = f.x - Math.sin(f.yaw) * back; tz = f.z - Math.cos(f.yaw) * back; spd = 1.2; }
    const dx = tx - d.x, dz = tz - d.z, dd = Math.hypot(dx, dz);
    const want = i === 0 ? (dd > 0.15 ? spd : 0) : Math.min(spd, dd * 1.6);
    d.sp = lerpA(d.sp, want, Math.min(1, dt * 2));
    if (dd > 0.01) { let a = Math.atan2(dx, dz) - d.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); d.yaw += a * Math.min(1, dt * 3); }
    d.x += Math.sin(d.yaw) * d.sp * dt; d.z += Math.cos(d.yaw) * d.sp * dt;
    const r = pondR(d.x, d.z); if (r > 0.82) { d.x = POND.x + (d.x - POND.x) * 0.82 / r; d.z = POND.z + (d.z - POND.z) * 0.82 / r; }
    d.ph += dt * (2 + d.sp * 6);
    if (i === 0 && !ice && !duckBoss.food && d.dab <= 0 && Math.random() < dt * 0.06) d.dab = 1.8;
    if (d.dab > 0) d.dab -= dt;
    const eating = i === 0 ? duckBoss.food && dd < 0.4 : duckBoss.food && Math.hypot(d.x - duckBoss.food.x, d.z - duckBoss.food.z) < 0.9;
    d.g.position.set(d.x, (ice ? WATER_Y + 0.02 : WATER_Y - 0.06 + Math.sin(d.ph) * 0.012), d.z); d.g.rotation.y = d.yaw;
    d.b.rotation.x = d.dab > 0 ? smooth(0, 0.3, Math.min(d.dab, 1.8 - d.dab)) * 1.45 : 0;
    d.b.rotation.z = ice ? Math.sin(d.ph * 1.5) * 0.15 * Math.min(1, d.sp * 3) : 0;
    d.head.rotation.x = eating ? 0.6 + Math.sin(t * 12 + i) * 0.35 : Math.sin(t * 0.8 + i) * 0.05;
    d.feet.forEach((f, k) => { f.visible = ice; f.position.z = 0.04 + Math.sin(d.ph * 1.5 + k * Math.PI) * 0.05 * Math.min(1, d.sp * 3); });
  });
  duckBoss.quackT -= dt;
  if (duckBoss.quackT < 0 && near(lead.x, lead.z, 18)) { duckBoss.quackT = duckBoss.food ? 1.5 + Math.random() * 2 : 8 + Math.random() * 14; SFX.quack(vol(lead.x, lead.z, 18, 0.14)); if (Math.random() < 0.5) setTimeout(() => SFX.peep(vol(lead.x, lead.z, 14, 0.05)), 400); }
}

/* ---------- Frösche ---------- */
function makeFrog() {
  const g = new THREE.Group(); pondG.add(g);
  const body = add(sph(1, 14), '#6cbf4a', 0, 0.1, 0, g); body.scale.set(0.17, 0.11, 0.17);
  const sac = add(sph(1, 10), '#e8f3b0', 0, 0.06, 0.12, g, false); sac.scale.set(0.08, 0.05, 0.05);
  [-1, 1].forEach(sx => {
    add(sph(0.06, 10), '#6cbf4a', sx * 0.08, 0.2, 0.06, g); add(sph(0.035, 8), '#fffaf0', sx * 0.085, 0.23, 0.1, g, false); add(sph(0.02, 6), '#1e1a18', sx * 0.088, 0.235, 0.125, g, false);
    add(sph(1, 8), '#5aa83c', sx * 0.15, 0.04, -0.05, g).scale.set(0.06, 0.04, 0.11);
  });
  add(arc(0.06, 0.008), '#2e5f24', 0, 0.1, 0.16, g, false).rotation.set(0.4, 0, Math.PI);
  return {g, sac};
}
const frogs = [0, 3, 5].map((pi, i) => Object.assign(makeFrog(), {pad: PADS[pi], state: 'sit', t: 4 + i * 3, croakT: 3 + i * 2.5, croak: 0, jump: null}));
function updateFrogs(dt) {
  const on = season !== 'winter';
  frogs.forEach(f => {
    f.g.visible = on && f.state !== 'hidden'; if (!on) return;
    const pp = f.pad.position;
    if (f.state === 'sit') {
      f.g.position.set(pp.x, WATER_Y + 0.02, pp.z); f.g.rotation.y = Math.atan2(POND.x - pp.x, POND.z + 3 - pp.z);
      f.croakT -= dt; if (f.croakT < 0) { f.croakT = (env.el < 2 ? 3 : 8) + Math.random() * 8; f.croak = 0.6; SFX.ribbit(vol(pp.x, pp.z, 16, 0.12)); }
      if (f.croak > 0) { f.croak -= dt; const k = Math.sin((0.6 - f.croak) / 0.6 * Math.PI * 2); f.sac.scale.set(0.08 + Math.max(0, k) * 0.08, 0.05 + Math.max(0, k) * 0.06, 0.05 + Math.max(0, k) * 0.06); }
      if (near(pp.x, pp.z, 2.4)) { const [tx, tz] = pondPick(); f.jump = {x0: pp.x, z0: pp.z, x1: tx, z1: tz, u: 0, up: false}; f.state = 'jump'; }
    } else if (f.state === 'jump') {
      const J = f.jump; J.u += dt * 1.7; const u = Math.min(1, J.u);
      const x = J.up ? lerpA(J.x1, J.x0, u) : lerpA(J.x0, J.x1, u), z = J.up ? lerpA(J.z1, J.z0, u) : lerpA(J.z0, J.z1, u);
      f.g.position.set(x, WATER_Y + Math.sin(u * Math.PI) * 0.7 - (J.up ? 0 : u * 0.1), z); f.g.rotation.y = Math.atan2(J.up ? J.x0 - J.x1 : J.x1 - J.x0, J.up ? J.z0 - J.z1 : J.z1 - J.z0);
      if (u >= 1) { if (J.up) { f.state = 'sit'; } else { ripple(J.x1, J.z1, 0.7); SFX.splash(vol(J.x1, J.z1, 14, 0.08)); f.state = 'hidden'; f.t = 5 + Math.random() * 4; } }
    } else { f.t -= dt; if (f.t < 0 && !near(pp.x, pp.z, 3.5)) { f.jump.up = true; f.jump.u = 0; f.state = 'jump'; ripple(f.jump.x1, f.jump.z1, 0.5); } }
  });
}
/* ---------- Schildkröte auf dem Stein ---------- */
const turtle = new THREE.Group(); { const x = POND.x - POND.rx + 0.25, z = POND.z + 0.9; turtle.position.set(x, hAt(x, z) + 0.12, z); turtle.rotation.y = 0.9; pondG.add(turtle); }
add(pondRock, '#8d877d', 0, -0.12, 0, turtle).scale.set(0.6, 0.18, 0.5);
const shell = add(new THREE.SphereGeometry(0.24, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#6b8a3a', 0, 0.05, 0, turtle); shell.scale.set(1, 0.8, 1.15);
for (let i = 0; i < 6; i++) add(sph(0.05, 6), '#8aa84a', Math.cos(i) * 0.12, 0.2, Math.sin(i) * 0.14, turtle, false).scale.y = 0.4;
add(cyl(0.25, 0.25, 0.04, 16), '#c9b46a', 0, 0.05, 0, turtle, false).scale.z = 1.15;
const tHead = new THREE.Group(); tHead.position.set(0, 0.08, 0.27); turtle.add(tHead);
add(sph(0.075, 10), '#9ab85a', 0, 0, 0.06, tHead); [-1, 1].forEach(sx => add(sph(0.014, 6), '#1e1a18', sx * 0.045, 0.03, 0.11, tHead, false));
[[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => add(sph(1, 8), '#9ab85a', sx * 0.18, 0.03, sz * 0.18, turtle, false).scale.set(0.06, 0.03, 0.05));
let turtleShy = 0;
/* ---------- Kois ---------- */
const kois = [0, 1].map(i => {
  const g = new THREE.Group(); pondG.add(g);
  add(sph(1, 12), i ? '#ff8a2a' : '#ffffff', 0, 0, 0, g).scale.set(0.09, 0.07, 0.24);
  add(sph(1, 8), '#e2452a', 0, 0.05, 0.02, g, false).scale.set(0.06, 0.03, 0.1);
  const tl = add(new THREE.ConeGeometry(0.08, 0.14, 4), i ? '#ff9f43' : '#f5f5f5', 0, 0, -0.26, g, false); tl.rotation.x = -Math.PI / 2; tl.scale.z = 0.3;
  return {g, a: i * 3, r: 0.45 + i * 0.15, sp: 0.35 + i * 0.12, jump: -1, jt: 6 + i * 7};
});
/* ---------- Libellen und Glühwürmchen ---------- */
const dflies = [0, 1].map(i => {
  const g = new THREE.Group(); pondG.add(g);
  add(cyl(0.012, 0.008, 0.28, 6), i ? '#2f8fd6' : '#3fbf8a', 0, 0, -0.05, g, false).rotation.x = Math.PI / 2;
  add(sph(0.03, 8), i ? '#2f8fd6' : '#3fbf8a', 0, 0, 0.1, g, false);
  const w = [];
  [-1, 1].forEach(sx => [0.05, 0.0].forEach(z => { const m = add(new THREE.PlaneGeometry(0.18, 0.035), wingMat, sx * 0.09, 0.01, z + 0.03, g, false); m.rotation.x = -Math.PI / 2; w.push(m); }));
  return {g, w, x: POND.x, z: POND.z, tx: POND.x, tz: POND.z, y: 0.6, t: 0};
});
const FF = 28, fireflies = Array.from({length: FF}, (_, i) => {
  const m = add(sph(0.035, 6), new THREE.MeshBasicMaterial({color: 0xeaff7a, transparent: true, opacity: 0, depthWrite: false}), 0, -50, 0, outG, false);
  const home = i < 16 ? [POND.x + (Math.random() - 0.5) * 9, POND.z + (Math.random() - 0.5) * 6] : [-34 + Math.random() * 12, -3 + Math.random() * 7];
  return {m, hx: home[0], hz: home[1], ph: Math.random() * 6, sp: 0.3 + Math.random() * 0.4};
});
function updatePond(dt) {
  const ice = season === 'winter';
  updateDucks(dt); updateFrogs(dt);
  reeds.forEach(r => { r.g.rotation.z = Math.sin(t * 1.3 + r.ph) * 0.05 * (season === 'autumn' ? 2 : 1); });
  if (!ice) shine.forEach((m, i) => { m.material.opacity = 0.3 + 0.2 * Math.sin(t * 1.2 + i * 2); });
  // Schildkröte
  turtle.visible = !ice; const shy = near(turtle.position.x, turtle.position.z, 2.2); turtleShy = lerpA(turtleShy, shy ? 1 : 0, Math.min(1, dt * (shy ? 6 : 0.8)));
  tHead.position.z = 0.27 - turtleShy * 0.17; tHead.scale.setScalar(1 - turtleShy * 0.6); tHead.rotation.y = Math.sin(t * 0.5) * 0.4;
  // Kois
  kois.forEach(k => {
    k.g.visible = !ice; if (ice) return;
    k.a += dt * k.sp; const x = POND.x + Math.cos(k.a) * POND.rx * k.r, z = POND.z + Math.sin(k.a) * POND.rz * k.r;
    k.jt -= dt;
    if (k.jt < 0 && k.jump < 0) { k.jump = 0; ripple(x, z, 0.6); }
    let y = WATER_Y - 0.3;
    if (k.jump >= 0) { k.jump += dt * 1.6; y = WATER_Y - 0.1 + Math.sin(Math.min(1, k.jump) * Math.PI) * 0.55; if (k.jump >= 1) { k.jump = -1; k.jt = 9 + Math.random() * 12; ripple(x, z, 0.8); SFX.splash(vol(x, z, 14, 0.06)); } }
    k.g.position.set(x, y, z); k.g.rotation.y = Math.atan2(-Math.sin(k.a) * POND.rx, Math.cos(k.a) * POND.rz); k.g.rotation.x = k.jump >= 0 ? (k.jump - 0.5) * 2 : 0;
    k.g.rotation.z = Math.sin(t * 6 + k.a) * 0.1;
  });
  // Libellen
  const dOn = !ice && rainVis < 0.4 && env.day > 0.35 && (season === 'summer' || season === 'spring');
  dflies.forEach(d => {
    d.g.visible = dOn; if (!dOn) return;
    d.t -= dt; if (d.t < 0) { const [x, z] = pondPick(); d.tx = x; d.tz = z; d.t = 1 + Math.random() * 2.5; }
    d.x += (d.tx - d.x) * Math.min(1, dt * 3); d.z += (d.tz - d.z) * Math.min(1, dt * 3); d.y = 0.5 + Math.sin(t * 1.7 + d.t) * 0.15;
    d.g.position.set(d.x, d.y, d.z); d.g.rotation.y = Math.atan2(d.tx - d.x, d.tz - d.z);
    d.w.forEach((w, i) => { w.rotation.y = Math.sin(t * 60 + i) * 0.4; });
  });
  // Glühwürmchen in Sommernächten
  const ffOn = (season === 'summer' || season === 'spring') && env.el < -3 && rainVis < 0.5;
  fireflies.forEach(f => {
    if (!ffOn) { f.m.position.y = -50; return; }
    f.ph += dt * f.sp; const x = f.hx + Math.sin(f.ph * 1.3) * 1.2, z = f.hz + Math.cos(f.ph) * 0.9;
    f.m.position.set(x, hAt(x, z) + 0.6 + Math.sin(f.ph * 2.1) * 0.35, z); f.m.material.opacity = Math.max(0, Math.sin(t * 2.2 + f.ph * 5)) * 0.95;
  });
}
function pondSeason(s) {
  const ice = s === 'winter';
  water.material = ice ? iceMat : waterMat; shine.forEach(m => { m.visible = !ice; });
  PADS.forEach(p => { p.visible = !ice; });
  waterMat.color.set(s === 'autumn' ? '#5a9fb8' : '#5fb4d8');
}

/* ---------- Enten füttern ---------- */
XACT.feedducks = {
  where: 'out', label: 'feed the ducks',
  test: () => !held && season !== 'winter' && onGround && (() => { const r = pondR(P.x, P.z); return r > 0.95 && r < 1.6; })(),
  run() {
    vel.x = vel.z = 0; const dx = POND.x - P.x, dz = POND.z - P.z, d = Math.hypot(dx, dz);
    const fx = P.x + dx / d * 1.6, fz = P.z + dz / d * 1.6, fr = pondR(fx, fz), food = fr > 0.78 ? {x: POND.x + (fx - POND.x) * 0.78 / fr, z: POND.z + (fz - POND.z) * 0.78 / fr} : {x: fx, z: fz};
    yaw = Math.atan2(dx, dz);
    action = {type: 'custom', t: 0, custom(dt, A) {
      const k = Math.sin(Math.min(1, A.t / 0.9) * Math.PI); ch.armR.rotation.set(-0.4 - k * 1.6, 0, -0.2); ch.rig.rotation.x = 0.08 * k;
      if (!A.thrown && A.t > 0.5) { A.thrown = true; for (let i = 0; i < 4; i++) setTimeout(() => ripple(food.x + (Math.random() - 0.5) * 0.5, food.z + (Math.random() - 0.5) * 0.5, 0.25), i * 120); duckBoss.food = food; duckBoss.foodT = 9; duckBoss.quackT = 0.6; }
      if (A.t > 1.0) { action = null; toast(['Quack quack! The ducks come paddling over.', 'The ducklings love it!', 'Crumbs for everyone!'][Math.floor(Math.random() * 3)]); }
    }};
  }
};
XACT.pondbench = {
  where: 'out', label: 'sit on the bench by the pond',
  test: () => !seat && onGround && dist2(P.x, P.z, POND.x, POND.z + POND.rz + 1.15) < 1.0,
  run() { sitDown('pondbench'); }
};
