
/* =====================================================================
   HANNOS SCHWEINEHOF am Hang zwischen Kuhwiese und Gipfel
   Bauernhaus, Schweinekoben mit Stall, Suhle und Trog, Apfelbaum mit
   Reifenschaukel. Hanno (Schweinebauer) und sein Sohn Fiete.
   ===================================================================== */
const FY = FARM.h;
const PEN = {x0: -42.6, x1: -38.4, z0: -5.9, z1: 1.4};
const TROUGH = {x: -40.5, z: 0.95}, FEED_SPOT = {x: -40.5, z: 2.1};
const MUD = {x: -40.0, z: -1.7, rx: 1.15, rz: 0.8};
const SHED = {x0: -42.4, x1: -39.4, z0: -5.85, z1: -3.95};
const TIRE = {x: -50.0, z: 0.7};
const hanHut = chalet({x: -47.2, z: -3.6, y: FY, w: 6.4, d: 5, shutter: '#b8452a', name: 'Hanno', chimney: -1.8});

// Schild am Weg
{
  const sx = -37.7, sz = 3.0, y = hAt(sx, sz);
  add(box(0.12, 1.5, 0.12), '#5e3c22', sx, y + 0.75, sz, outG);
  add(new THREE.PlaneGeometry(1.9, 0.48), sign('Hanno\'s Pig Farm', 320, 80, '#f2e6d0', '#8a3b34', 34), sx, y + 1.45, sz + 0.07, outG, false);
  colsOut.push({x: sx, z: sz, r: 0.2});
}

// Koben: Zaun aus Pfosten und zwei Latten, vorne ein Tor
const fenceWood = '#7a5232';
function penFence(x0, z0, x1, z1) {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.05)), a = Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; add(box(0.12, 1.0, 0.12), fenceWood, x, FY + 0.5, z, outG); }
  [0.4, 0.8].forEach(h => { const r = add(box(L, 0.1, 0.05), '#8a6040', (x0 + x1) / 2, FY + h, (z0 + z1) / 2, outG); r.rotation.y = -a; });
}
penFence(PEN.x0, PEN.z0, PEN.x1, PEN.z0); penFence(PEN.x0, PEN.z0, PEN.x0, PEN.z1); penFence(PEN.x1, PEN.z0, PEN.x1, PEN.z1);
penFence(PEN.x1, PEN.z1, -41.6, PEN.z1);
// Tor (zu) vorne links, mit Querstrebe
add(box(0.95, 0.08, 0.05), '#9a6a44', -42.1, FY + 0.35, PEN.z1, outG); add(box(0.95, 0.08, 0.05), '#9a6a44', -42.1, FY + 0.85, PEN.z1, outG);
{ const d = add(box(1.1, 0.07, 0.05), '#9a6a44', -42.1, FY + 0.6, PEN.z1, outG); d.rotation.z = 0.48; }
[[PEN.x0, PEN.z0, PEN.x1, PEN.z0 + 0.12], [PEN.x0 - 0.06, PEN.z0, PEN.x0 + 0.06, PEN.z1], [PEN.x1 - 0.06, PEN.z0, PEN.x1 + 0.06, PEN.z1], [PEN.x0, PEN.z1 - 0.06, PEN.x1, PEN.z1 + 0.06]]
  .forEach(([x0, z0, x1, z1]) => colsOut.push({x0, x1, z0, z1}));

// Matschboden im Koben und die Suhle
{
  const dirt = canvasOnly(128, 128, (g, w, h) => { g.fillStyle = '#8a6a4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = ['#7a5a3a', '#9a7a56', '#6f5236', '#a88a64'][i % 4]; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 4, 0, 7); g.fill(); } });
  const floor = add(new THREE.PlaneGeometry(PEN.x1 - PEN.x0 - 0.1, PEN.z1 - PEN.z0 - 0.1), texMat(texFrom(dirt, 3, 5)), (PEN.x0 + PEN.x1) / 2, FY + 0.025, (PEN.z0 + PEN.z1) / 2, outG, false);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
}
const mudMat = new THREE.MeshToonMaterial({color: '#5a3d26', gradientMap: grad, emissive: '#000', shininess: 60});
const mud = add(new THREE.CircleGeometry(1, 28), mudMat, MUD.x, FY + 0.04, MUD.z, outG, false); mud.rotation.x = -Math.PI / 2; mud.scale.set(MUD.rx, MUD.rz, 1); mud.receiveShadow = true;
const mudShine = add(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({color: '#8a6a50', transparent: true, opacity: 0.35}), MUD.x - 0.3, FY + 0.045, MUD.z - 0.2, outG, false);
mudShine.rotation.x = -Math.PI / 2; mudShine.scale.set(0.35, 0.18, 1);
const mudBubbles = Array.from({length: 4}, () => ({m: add(sph(0.05, 8), '#6a4a30', 0, -50, 0, outG, false), t: Math.random() * 3}));

// Trog (innen am vorderen Zaun) mit Futter
add(box(1.9, 0.3, 0.5), '#6b4528', TROUGH.x, FY + 0.15, TROUGH.z, outG); add(box(1.75, 0.05, 0.36), '#3a2618', TROUGH.x, FY + 0.31, TROUGH.z, outG, false);
const troughFoodM = add(box(1.7, 0.08, 0.32), '#d8b070', TROUGH.x, FY + 0.33, TROUGH.z, outG, false);
const appleBits = []; for (let i = 0; i < 9; i++) appleBits.push(add(sph(0.06, 8), i % 3 ? '#d23a2a' : '#8fc03a', TROUGH.x - 0.75 + i * 0.19, FY + 0.39, TROUGH.z + (i % 2 ? 0.06 : -0.06), outG, false));
let troughFood = 0.6;

// Stall hinten im Koben: Pultdach, offen nach vorne, Stroh innen
{
  const w = SHED.x1 - SHED.x0, d = SHED.z1 - SHED.z0, cx = (SHED.x0 + SHED.x1) / 2, cz = (SHED.z0 + SHED.z1) / 2;
  add(box(w, 1.25, 0.1), '#8a5a36', cx, FY + 0.62, SHED.z0, outG);
  [SHED.x0, SHED.x1].forEach(x => add(box(0.1, 1.45, d), '#7a4c2c', x, FY + 0.72, cz, outG));
  for (let i = 0; i < 5; i++) add(box(0.04, 1.2, 0.02), '#6b4022', SHED.x0 + 0.3 + i * 0.6, FY + 0.62, SHED.z0 + 0.06, outG, false);
  const roof = add(box(w + 0.5, 0.1, d + 0.7), '#b5452f', cx, FY + 1.5, cz + 0.15, outG); roof.rotation.x = 0.22;
  const sn = add(box(w + 0.45, 0.08, d + 0.6), snowMat, cx, FY + 1.57, cz + 0.15, outG, false); sn.rotation.x = 0.22; sn.visible = false; ROOF_SNOW.push(sn);
  const straw = add(new THREE.PlaneGeometry(w - 0.15, d - 0.1), '#e2c76a', cx, FY + 0.05, cz, outG, false); straw.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 18; i++) { const s = add(box(0.22, 0.015, 0.02), '#d4b456', SHED.x0 + 0.2 + Math.random() * (w - 0.4), FY + 0.065, SHED.z0 + 0.2 + Math.random() * (d - 0.3), outG, false); s.rotation.y = Math.random() * 3; }
  add(new THREE.PlaneGeometry(1.2, 0.3), sign('Pig Palace', 256, 64, '#f2e6d0', '#8a3b34', 30), cx, FY + 1.28, SHED.z1 + 0.42, outG, false).rotation.x = -0.05;
}

// Heuhaufen mit Mistgabel, Heuballen, Futtereimer
{
  const hx = -44.5, hz = 0.9;
  add(sph(1, 14), '#d9b85a', hx, FY + 0.1, hz, outG).scale.set(0.75, 0.6, 0.6);
  for (let i = 0; i < 10; i++) { const s = add(box(0.3, 0.015, 0.02), '#c9a648', hx - 0.6 + Math.random() * 1.2, FY + 0.03, hz - 0.5 + Math.random() * 1.1, outG, false); s.rotation.y = Math.random() * 3; }
  const fork = new THREE.Group(); fork.position.set(hx + 0.45, FY + 0.6, hz - 0.1); fork.rotation.set(0.1, 0, -0.35); outG.add(fork);
  add(cyl(0.022, 0.022, 1.4, 6), '#8a5a36', 0, 0, 0, fork); [-0.06, 0, 0.06].forEach(x => add(cyl(0.01, 0.01, 0.24, 4), '#9aa3ad', x, 0.8, 0, fork, false));
  add(box(0.16, 0.02, 0.02), '#9aa3ad', 0, 0.68, 0, fork, false);
  colsOut.push({x: hx, z: hz, r: 0.7});
  [[-48.9, 1.0, 0], [-48.0, 1.15, 0.2], [-48.45, 1.05, 0.08]].forEach(([x, z, r], i) => {
    const b = add(box(0.9, 0.5, 0.55), '#e0c06a', x, FY + 0.25 + (i === 2 ? 0.5 : 0), z, outG); b.rotation.y = r;
    [-0.2, 0.2].forEach(dx => add(box(0.02, 0.51, 0.56), '#a5442a', x + dx * Math.cos(r), FY + 0.25 + (i === 2 ? 0.5 : 0), z - dx * Math.sin(r), outG, false).rotation.y = r);
  });
  colsOut.push({x0: -49.4, x1: -47.5, z0: 0.65, z1: 1.45});
  add(cyl(0.18, 0.15, 0.3, 12), '#9aa3ad', -42.95, FY + 0.15, 1.95, outG); add(cyl(0.16, 0.16, 0.02, 12), '#d8b070', -42.95, FY + 0.29, 1.95, outG, false);
}
bench(-45.2, -0.55);
colsOut.push({x0: -46.05, x1: -44.35, z0: -0.85, z1: -0.25});

// Apfelbaum mit Reifenschaukel
const tireSw = new THREE.Group(); outG.add(tireSw);
{
  const tx = -51.0, tz = 0.4, y = hAt(tx, tz);
  add(cyl(0.22, 0.3, 3.2, 10), '#6b4528', tx, y + 1.6, tz, outG);
  const br = add(cyl(0.11, 0.15, 1.6, 8), '#6b4528', tx + 0.65, y + 3.05, tz + 0.15, outG); br.rotation.z = -1.25;
  [[0, 3.9, 0, 1.4], [0.9, 3.6, 0.3, 1.0], [-0.7, 3.5, -0.3, 1.0], [0.3, 4.4, -0.4, 0.9], [-0.2, 3.7, 0.8, 0.9]].forEach(([dx, dy, dz, r]) => add(sph(r, 12), '#4f8f3a', tx + dx, y + dy, tz + dz, outG));
  for (let i = 0; i < 12; i++) { const a = i * 2.4, rr = 0.9 + (i % 3) * 0.25; add(sph(0.09, 8), '#d23a2a', tx + Math.cos(a) * rr, y + 3.3 + (i % 4) * 0.25, tz + Math.sin(a) * rr, outG, false); }
  colsOut.push({x: tx, z: tz, r: 0.35});
  const ty = hAt(TIRE.x, TIRE.z); tireSw.position.set(TIRE.x, ty + 3.0, TIRE.z);
  link([0, 0, 0], [0, -2.05, 0], 0.018, '#c9a66a', tireSw);
  const tire = add(new THREE.TorusGeometry(0.32, 0.11, 10, 22), '#2b2b2e', 0, -2.25, 0, tireSw); tire.rotation.x = Math.PI / 2;
  link([0, -2.05, 0], [0.3, -2.22, 0], 0.014, '#c9a66a', tireSw); link([0, -2.05, 0], [-0.3, -2.22, 0], 0.014, '#c9a66a', tireSw);
}

/* ---------- Schweine ---------- */
const pigSpotCanvas = canvasOnly(128, 64, (g, w, h) => { g.fillStyle = '#f6b8c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2326'; [[30, 30, 18, 14], [84, 20, 14, 12], [100, 46, 12, 10], [10, 50, 10, 8]].forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0.4, 0, 7); g.fill(); }); });
const pigSpotMat = texMat(texFrom(pigSpotCanvas));
const PINK = '#f6b8c0', PINK2 = '#ee9aa8';
function makePig(size, name, spotted) {
  const g = new THREE.Group(); outG.add(g);
  const body = new THREE.Group(); g.add(body);
  add(sph(1, 18), spotted ? pigSpotMat : PINK, 0, 0.5, 0, body).scale.set(0.42, 0.38, 0.62);
  const mudSpots = new THREE.Group(); body.add(mudSpots); mudSpots.visible = false;
  [[0.3, 0.55, 0.15, 0.13], [-0.32, 0.45, -0.2, 0.15], [0.1, 0.82, -0.3, 0.12], [-0.2, 0.7, 0.35, 0.1]].forEach(([x, y, z, r]) => add(sph(1, 8), '#6a4a30', x, y, z, mudSpots, false).scale.set(r, r * 0.6, r));
  const head = new THREE.Group(); head.position.set(0, 0.6, 0.55); body.add(head);
  add(sph(0.3, 16), PINK, 0, 0, 0, head).scale.set(1, 0.95, 0.9);
  if (spotted) { const ep = add(sph(1, 12), '#2b2326', 0.13, 0.1, 0.17, head, false); ep.scale.set(0.12, 0.11, 0.08); }
  const sn = add(cyl(0.13, 0.14, 0.14, 16), PINK2, 0, -0.04, 0.29, head); sn.rotation.x = Math.PI / 2;
  [1, -1].forEach(sx => {
    add(sph(1, 8), '#8a4a5a', sx * 0.045, -0.04, 0.365, head, false).scale.set(0.022, 0.035, 0.01);
    add(sph(1, 10), '#1e1a18', sx * 0.12, 0.08, 0.24, head, false).scale.set(0.035, 0.045, 0.02);
    add(sph(0.012, 6), white, sx * 0.12 + 0.01, 0.095, 0.26, head, false);
    add(sph(1, 8), '#ffa0a8', sx * 0.19, -0.04, 0.2, head, false).scale.set(0.05, 0.03, 0.02);
    const ear = add(new THREE.ConeGeometry(0.1, 0.2, 8), PINK2, sx * 0.17, 0.22, 0.04, head); ear.rotation.set(0.9, 0, -sx * 0.35);
  });
  const legs = [[0.2, 0.32], [-0.2, 0.32], [0.2, -0.32], [-0.2, -0.32]].map(([x, z]) => {
    const p = new THREE.Group(); p.position.set(x, 0.3, z); body.add(p);
    add(cyl(0.075, 0.07, 0.28, 8), PINK, 0, -0.14, 0, p); add(cyl(0.07, 0.075, 0.05, 8), '#7a5050', 0, -0.28, 0, p, false);
    return p;
  });
  const tail = new THREE.Group(); tail.position.set(0, 0.62, -0.6); body.add(tail);
  add(new THREE.TorusGeometry(0.05, 0.016, 6, 12, Math.PI * 1.7), PINK2, 0, 0.03, -0.04, tail, false).rotation.y = Math.PI / 2;
  g.scale.setScalar(size);
  return {g, body, head, legs, tail, mudSpots, name, size, piglet: size < 0.7, x: -40.5, z: -2, yaw: 0, tx: -40.5, tz: -2, state: 'idle', t: Math.random() * 2, ph: Math.random() * 6, mud: 0, wag: 0, sleepI: 0};
}
const PIGS = [makePig(1.05, 'Frieda', false), makePig(1.0, 'Lotti', true), makePig(0.5, 'Wutz', false), makePig(0.48, 'Rosine', true), makePig(0.46, 'Bömmel', false), makePig(0.5, 'Fritzi', false)];
const PIG_SLEEP = [[-41.6, -5.05, 0.3], [-40.2, -5.1, -0.2], [-41.7, -4.35, 1.2], [-41.1, -4.25, 0.4], [-40.0, -4.35, -0.5], [-39.85, -4.95, 0.9]];
const PIG_EAT = [[-41.15, 0.25], [-40.0, 0.25], [-40.55, 0.42], [-39.45, 0.42], [-41.55, 0.42], [-40.0, -0.15]];
PIGS.forEach((p, i) => { p.x = -41.6 + (i % 3) * 1.1; p.z = -2.8 + Math.floor(i / 3) * 1.6; p.tx = p.x; p.tz = p.z; p.sleepI = i; p.eatI = i; });
const inPen = (x, z, m = 0.45) => [Math.max(PEN.x0 + m, Math.min(PEN.x1 - m, x)), Math.max(PEN.z0 + m, Math.min(PEN.z1 - m - 0.15, z))];
const penPt = () => { for (let k = 0; k < 8; k++) { const x = PEN.x0 + 0.5 + Math.random() * (PEN.x1 - PEN.x0 - 1), z = SHED.z1 + 0.3 + Math.random() * (PEN.z1 - SHED.z1 - 0.9); if (Math.hypot((x - MUD.x) / MUD.rx, (z - MUD.z) / MUD.rz) > 1.1) return [x, z]; } return [-41.8, 0.0]; };
SFX.oink = (v = 0.1, hi = false) => { if (!actx) return; const t0 = actx.currentTime, f = hi ? 2.1 : 1; [0, 0.2].forEach(d => { formant('sawtooth', 170 * f, t0 + d, 0.17, v, 850 * f, 2.2, 230 * f, 140 * f); noiseHit(t0 + d, 'bandpass', 500 * f, 1.2, v * 0.25, 0.12, bus.fx); }); };
const pigsWantIn = () => env.el < -3 || rainVis > 0.55;
const hanno = () => NPCS.find(n => n.name === 'Hanno'), fiete = () => NPCS.find(n => n.name === 'Fiete');
let oinkT = 4, pigNoticed = false;
function pigWalk(p, x, z, sp, dt) {
  const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz);
  if (d < 0.06) return true;
  const st = Math.min(d, sp * dt); p.x += dx / d * st; p.z += dz / d * st;
  let a = Math.atan2(dx, dz) - p.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); p.yaw += a * Math.min(1, dt * 6);
  return false;
}
function updatePigs(dt) {
  const inside = pigsWantIn(), fi = fiete(), chasing = fi && fi.state === 'do' && fi.act && fi.act.id === 'chase';
  const hn = hanno(); if (hn && hn.state === 'do' && hn.act && hn.act.id === 'pigfeed' && !hn.fed) { hn.fed = true; troughFood = 1; } if (hn && (!hn.act || hn.act.id !== 'pigfeed')) hn.fed = false;
  const playerNear = Math.abs(P.x - (PEN.x0 + PEN.x1) / 2) < 4.5 && P.z > PEN.z0 - 1 && P.z < PEN.z1 + 2.5;
  PIGS.forEach(p => {
    p.t -= dt; let moving = 0, headDown = 0, lie = 0;
    if (inside && p.state !== 'sleep' && p.state !== 'toSleep') { p.state = 'toSleep'; }
    if (!inside && (p.state === 'sleep' || p.state === 'toSleep')) { p.state = 'idle'; p.t = Math.random() * 2; }
    if (troughFood > 0.05 && !inside && ['idle', 'walk', 'root'].includes(p.state)) { p.state = 'toEat'; }
    switch (p.state) {
      case 'toSleep': { const s = PIG_SLEEP[p.sleepI]; if (pigWalk(p, s[0], s[1], p.piglet ? 1.3 : 0.9, dt)) { p.state = 'sleep'; p.yaw = s[2]; } else moving = 1; break; }
      case 'sleep': lie = 1; break;
      case 'toEat': { const s = PIG_EAT[p.eatI]; if (pigWalk(p, s[0], s[1], p.piglet ? 2.2 : 1.6, dt)) { p.state = 'eat'; p.t = 4 + Math.random() * 4; } else moving = 2; break; }
      case 'eat': { headDown = 1; let a = 0 - p.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); p.yaw += a * Math.min(1, dt * 4); troughFood = Math.max(0, troughFood - dt * 0.006); if (troughFood <= 0.05 || p.t < 0 && troughFood < 0.3) { p.state = 'idle'; p.t = 1; } break; }
      case 'walk': if (pigWalk(p, p.tx, p.tz, p.piglet ? (p.run ? 2.6 : 1.1) : 0.7, dt)) { p.state = p.next || 'idle'; p.t = p.next === 'wallow' ? 5 + Math.random() * 4 : p.next === 'root' ? 2 + Math.random() * 3 : 0.5 + Math.random() * 2; p.next = null; p.run = false; } else moving = p.run ? 2 : 1; break;
      case 'root': headDown = 1; if (p.t < 0) { p.state = 'idle'; } break;
      case 'wallow': lie = 1; p.mud = Math.min(1, p.mud + dt * 0.4); if (p.t < 0) { p.state = 'idle'; if (Math.random() < 0.5 && Math.hypot(P.x - p.x, P.z - p.z) < 9) SFX.oink(vol(p.x, p.z, 10, 0.08), p.piglet); } break;
      case 'pet': p.wag = 1; if (p.t < 0) p.state = 'idle'; break;
      default: // idle
        if (chasing && p.piglet) { [p.tx, p.tz] = inPen(fi.x, fi.z); p.run = true; p.state = 'walk'; p.next = 'idle'; break; }
        if (p.t < 0) {
          const r = Math.random();
          if (playerNear && r < (p.piglet ? 0.5 : 0.2)) { [p.tx, p.tz] = inPen(P.x + (Math.random() - 0.5) * 1.2, P.z); p.state = 'walk'; p.next = 'idle'; }
          else if (r < 0.62) { [p.tx, p.tz] = penPt(); p.state = 'walk'; p.next = Math.random() < 0.5 ? 'root' : 'idle'; }
          else if (r < 0.82) { p.tx = MUD.x + (Math.random() - 0.5) * MUD.rx; p.tz = MUD.z + (Math.random() - 0.5) * MUD.rz; p.state = 'walk'; p.next = 'wallow'; }
          else { p.state = 'root'; p.t = 2 + Math.random() * 2; }
        }
    }
    if (lie === 0 && p.state !== 'walk' && p.state !== 'wallow') p.mud = Math.max(0, p.mud - dt * 0.004);
    p.mudSpots.visible = p.mud > 0.3;
    // Pose
    p.ph += dt * (moving === 2 ? 16 : moving ? 9 : 0);
    const sw = moving ? Math.sin(p.ph) * 0.6 : 0;
    p.legs[0].rotation.x = sw; p.legs[3].rotation.x = sw; p.legs[1].rotation.x = -sw; p.legs[2].rotation.x = -sw;
    const roll = p.state === 'wallow' ? Math.sin(t * 1.3 + p.ph) * 0.35 : 0;
    p.body.rotation.z += ((lie ? 1.35 + roll : 0) - p.body.rotation.z) * Math.min(1, dt * 4);
    p.body.position.y = lie ? -0.12 : moving ? Math.abs(Math.sin(p.ph)) * 0.05 : 0;
    p.head.rotation.x = headDown ? 0.45 + Math.sin(t * 8 + p.ph) * 0.12 : (p.state === 'sleep' ? 0.2 : Math.sin(t * 0.7 + p.ph) * 0.06);
    p.wag = Math.max(0, p.wag - dt * 0.4);
    p.tail.rotation.z = Math.sin(t * (p.wag > 0 || moving === 2 ? 22 : 3) + p.ph) * (p.wag > 0 ? 0.8 : 0.25);
    p.g.position.set(p.x, hAt(p.x, p.z) + (p.state === 'sleep' ? Math.sin(t * 1.4 + p.ph) * 0.01 : 0), p.z);
    p.g.rotation.y = p.yaw;
    if (p.state === 'wallow' && Math.random() < dt * 0.6) mudSplash(p.x, p.z);
  });
  // Trog, Suhle, Geräusche
  troughFoodM.visible = troughFood > 0.05; troughFoodM.scale.y = 0.3 + troughFood * 0.7; troughFoodM.position.y = FY + 0.3 + troughFood * 0.04;
  appleBits.forEach((a, i) => { a.visible = troughFood > 0.15 + (i / appleBits.length) * 0.8; });
  mudBubbles.forEach(b => { b.t -= dt; if (b.t < 0) { b.t = 2 + Math.random() * 4; b.x = MUD.x + (Math.random() - 0.5) * MUD.rx * 1.3; b.z = MUD.z + (Math.random() - 0.5) * MUD.rz * 1.2; } const k = Math.max(0, 1 - b.t / 0.6); b.m.position.set(b.x || 0, b.t < 0.6 ? FY + 0.04 + k * 0.03 : -50, b.z || 0); b.m.scale.setScalar(0.6 + k * 0.8); });
  mud.visible = mudShine.visible = season !== 'winter' || env.el > 5;
  oinkT -= dt;
  if (oinkT < 0) { oinkT = 3 + Math.random() * 7; const p = PIGS[Math.floor(Math.random() * PIGS.length)]; if (p.state !== 'sleep' && place === 'out') SFX.oink(vol(p.x, p.z, 14, 0.07), p.piglet); }
  if (!pigNoticed && Math.hypot(P.x + 40.5, P.z + 1) < 6) { pigNoticed = true; toast('Oink! Hanno\'s pigs have spotted you.'); }
  // Reifenschaukel: schwingt mit Fiete, sonst leise im Wind
  const sw = fi && fi.act && fi.act.id === 'tireswing' && fi.state === 'do' ? (fi.swingK || 0) : Math.sin(t * 0.9) * 0.04;
  tireSw.rotation.x = -sw * 0.24;
  if (fi && fi.act && fi.act.id === 'tireswing' && fi.state === 'do') fi.z = TIRE.z + (fi.swingK || 0) * 0.5;
}
const mudDrops = Array.from({length: 10}, () => ({m: add(sph(0.045, 6), '#5a3d26', 0, -50, 0, outG, false), life: 0, vx: 0, vy: 0, vz: 0}));
let mudDI = 0;
function mudSplash(x, z) {
  for (let i = 0; i < 3; i++) { const d = mudDrops[mudDI++ % mudDrops.length]; d.life = 0.7; d.m.position.set(x, FY + 0.15, z); d.vx = (Math.random() - 0.5) * 1.6; d.vz = (Math.random() - 0.5) * 1.6; d.vy = 1.4 + Math.random(); }
}
function updateMudDrops(dt) { mudDrops.forEach(d => { if (d.life <= 0) return; d.life -= dt; d.vy -= 6 * dt; d.m.position.x += d.vx * dt; d.m.position.y = Math.max(FY + 0.03, d.m.position.y + d.vy * dt); d.m.position.z += d.vz * dt; if (d.life <= 0) d.m.position.y = -50; }); }

/* ---------- Hanno und Fiete ---------- */
const mkBucket = g => { add(cyl(0.13, 0.1, 0.22, 12), '#9aa3ad', 0, -0.05, 0.1, g); add(cyl(0.12, 0.12, 0.02, 12), '#d8b070', 0, 0.06, 0.1, g, false); add(new THREE.TorusGeometry(0.12, 0.01, 4, 12, Math.PI), '#6a7380', 0, 0.05, 0.1, g, false); };
const mkFork = g => { add(cyl(0.02, 0.02, 1.3, 6), '#8a5a36', 0, 0, 0.35, g).rotation.x = Math.PI / 2; [-0.05, 0, 0.05].forEach(x => { const tn = add(cyl(0.009, 0.009, 0.22, 4), '#9aa3ad', x, 0, 1.08, g, false); tn.rotation.x = Math.PI / 2; }); };
const mkComic = g => { add(box(0.26, 0.18, 0.012), '#ffd43b', 0, 0, 0, g, false); add(box(0.1, 0.07, 0.014), '#e2453a', -0.05, 0.03, 0, g, false); };
const LOOK_HANNO = {skin: '#eebf98', hair: '#8a6a4a', brow: '#6b4f36', pants: '#3b5a7a', top: M('#eae3d2'), beard: true, straw: true, overalls: '#3b5a7a'};
const LOOK_FIETE = {skin: '#f6d2b6', hair: '#e2c27a', brow: '#c9a45a', pants: '#3b5a7a', top: M('#e8743a'), overalls: '#4a6a8a', cap: '#3f8f5a'};
makeNpc({
  name: 'Hanno', look: LOOK_HANNO, hut: hanHut, yard: {x: -47.2, z: -0.3}, voice: [300, 200],
  props: [['bucket', mkBucket, [0, -0.3, 0.05]], ['fork', mkFork, [0, -0.25, 0]]],
  acts: [
    {id: 'pigfeed', x: FEED_SPOT.x, z: FEED_SPOT.z, yaw: Math.PI, dur: [9, 13], prop: 'bucket', anim: 'feed', via: [[-45.6, 2.3], [-43.6, 2.2]]},
    {id: 'scratch', x: -43.05, z: -1.6, yaw: Math.PI / 2, dur: [8, 12], anim: 'wipe', via: [[-43.4, -0.4]]},
    {id: 'fork', x: -44.5, z: 1.85, yaw: Math.PI, dur: [9, 13], prop: 'fork', anim: 'chop', via: [[-45.6, 2.0]]},
    {id: 'bench', x: -45.2, z: -0.45, yaw: 0, dur: [10, 15], anim: 'sit'},
    {id: 'view', x: -45.5, z: 3.6, yaw: 0, dur: [5, 8], anim: 'view'},
    {id: 'inside', x: -47.2, z: -0.45, yaw: Math.PI, dur: [10, 18], inside: true}
  ],
  greet: h => h < 6 ? 'Up before the pigs? Respect!' : h < 11 ? 'Moin moin! The pigs had breakfast already.' : h < 18 ? 'Moin!' : 'Evening! The piglets are getting sleepy.',
  intro: 'I am Hanno. Pig farmer, and the proudest dad on the mountain.',
  lines: {
    pigfeed: ['Apples and grain, their favourite!', 'Breakfast for six hungry snouts.', 'Watch them come running!'],
    scratch: ['Frieda loves a good back scratch.', 'Pigs are smarter than dogs, you know.'],
    fork: ['Fresh straw makes happy pigs.', 'Hard work keeps you warm up here.'],
    bench: ['Best seat on the mountain: pigs on the left, summit on the right.', 'Just listening to the oinks.'],
    view: ['Look how small the village is from up here.', 'Fiete wants to climb the summit with me this weekend.']
  },
  general: () => genLines().concat(['That is my son Fiete over there. He names every piglet.', 'Lotti is the spotted one. A Bunte Bentheimer, rare breed!', 'Pigs do not sweat, so they love the mud to cool down.', 'You can fill the trough at the front fence. They will love you forever.', 'Rosa buys our apples for her strudel.', 'In the evening the pigs sleep in their Pig Palace.'])
});
const FIETE_N = makeNpc({
  name: 'Fiete', look: LOOK_FIETE, hut: hanHut, yard: {x: -48.2, z: 0.1}, voice: [760, 420],
  props: [['comic', mkComic, [0.1, -0.28, 0.12]], ['bucket', mkBucket, [0, -0.3, 0.05]]],
  acts: [
    {id: 'tireswing', x: TIRE.x, z: TIRE.z, yaw: 0, dur: [10, 15], anim: 'swing'},
    {id: 'chase', x: -43.2, z: -4.6, yaw: 0, dur: [12, 16], anim: 'jog', via: [[-43.4, -0.2]], jog: [[-43.2, -4.6], [-43.2, 2.3], [-38.0, 2.3], [-43.2, 2.3]]},
    {id: 'piglets', x: -43.05, z: -0.4, yaw: Math.PI / 2, dur: [8, 12], prop: 'bucket', anim: 'feed', via: [[-45.2, 0.4]]},
    {id: 'bales', x: -48.45, z: 1.75, yaw: 0, dur: [10, 14], prop: 'comic', anim: 'read'},
    {id: 'inside', x: -47.2, z: -0.45, yaw: Math.PI, dur: [10, 16], inside: true}
  ],
  greet: h => h < 11 ? 'Morning! Did you see the piglets?' : h < 18 ? 'Hiii!' : 'I am not tired yet!',
  intro: 'I am Fiete! Hanno is my papa. I am eight and three quarters.',
  lines: {
    tireswing: ['Push me! Higher!', 'I can almost touch the apples!'],
    chase: ['I am faster than Wutz!', 'Catch me, piglets!'],
    piglets: ['Rosine always eats first.', 'Bömmel is the smallest but the loudest.'],
    bales: ['Shh, I am reading. The superhero is a pig!', 'This is my secret hay castle.']
  },
  general: () => ['When I grow up I want to be a pig farmer AND a pilot.', 'Do you want to know all the piglet names? Wutz, Rosine, Bömmel and Fritzi!', 'Papa says pigs can\'t look up at the sky. Is that true?', 'Have you been on the tire swing? It is the best!', 'Mochi the cat is scared of our pigs. Hihi.']
});
FIETE_N.g.scale.setScalar(0.72);

/* ---------- Was du auf dem Hof machen kannst ---------- */
const nearPig = () => { let best = null, bd = 1.9; PIGS.forEach(p => { if (p.state === 'sleep') return; const d = Math.hypot(P.x - p.x, P.z - p.z); if (d < bd) { bd = d; best = p; } }); return best; };
XACT.filltrough = { where: 'out', label: 'fill the pig trough', test: () => !held && onGround && dist2(P.x, P.z, FEED_SPOT.x, FEED_SPOT.z) < 1.2 && troughFood < 0.35, run() {
  vel.x = vel.z = 0; yaw = Math.PI;
  action = {type: 'custom', t: 0, custom(dt, A) {
    const k = Math.sin(Math.min(1, A.t / 1.1) * Math.PI); ch.armR.rotation.set(-0.5 - k * 1.3, 0, -0.3); ch.armL.rotation.set(-0.5 - k * 1.3, 0, 0.3);
    if (!A.done && A.t > 0.6) { A.done = true; troughFood = 1; SFX.oink(0.1); PIGS.forEach(p => { if (p.state === 'sleep' && p.piglet) p.state = 'idle'; }); }
    if (A.t > 1.2) {
      action = null; toast(pigsWantIn() ? 'You fill the trough. The piglets wake up for a midnight snack!' : 'You fill the trough with apples and grain. Here they come! Oink oink!');
      const hn = hanno(); if (hn && !hn.inside && Math.hypot(hn.x - P.x, hn.z - P.z) < 9) say('Hanno', 'Thank you! Now they will love you more than me.', hn.voice);
    }
  }}; } };
XACT.petpig = { where: 'out', label: () => { const p = nearPig(); return p ? `scratch ${p.name} behind the ears` : 'scratch the pig'; }, test: () => !held && onGround && !!nearPig() && (P.x < PEN.x0 || P.x > PEN.x1 || P.z > PEN.z1), run() {
  const p = nearPig(); vel.x = vel.z = 0; yaw = Math.atan2(p.x - P.x, p.z - P.z);
  p.state = 'pet'; p.t = 2.5; p.yaw = Math.atan2(P.x - p.x, P.z - p.z);
  action = {type: 'custom', t: 0, custom(dt, A) {
    ch.armR.rotation.set(-1.25 + Math.sin(A.t * 14) * 0.15, 0, -0.2);
    if (!A.done && A.t > 0.4) { A.done = true; SFX.oink(0.12, p.piglet); heartsAt(p.x, FY + 0.9 * p.size + 0.3, p.z, 3); }
    if (A.t > 1.6) { action = null; toast(p.piglet ? `${p.name} squeaks happily and wiggles its curly tail.` : `${p.name} grunts with pleasure and leans against the fence.`); }
  }}; } };

// Sarah kümmert sich um die Hühner: beim Füttern fliegt Körnerfutter ins Gehege, beim Nest sammelt sie die Eier ein
function updateSarah() {
  const sa = NPCS.find(n => n.name === 'Sarah'); if (!sa) return;
  const id = sa.state === 'do' && sa.act ? sa.act.id : '';
  if (id !== sa.lastChick) { sa.lastChick = id; sa.chickDone = false; }
  if (sa.chickDone) return;
  if (id === 'hens' || id === 'hens2') { sa.chickDone = true; grains.forEach(g => { g.on = true; g.x = Math.max(RUN.x0 + 0.3, Math.min(RUN.x1 - 0.3, sa.x + (Math.random() - 0.5) * 2.4)); g.z = RUN.z1 - 0.4 - Math.random() * 1.6; g.m.position.set(g.x, hAt(g.x, g.z) + 0.02, g.z); }); if (place === 'out' && Math.hypot(P.x - sa.x, P.z - sa.z) < 14) SFX.cluck(vol(sa.x, sa.z, 14, 0.08)); }
  if (id === 'eggs' && sa.t < 4) { sa.chickDone = true; if (eggN > 0) { eggN = 0; if (Math.hypot(P.x - sa.x, P.z - sa.z) < 6) say('Sarah', 'Fresh eggs for the basket!', sa.voice); } }
}
function updateFarm(dt) { updatePigs(dt); updateMudDrops(dt); updateSarah(); }
