
/* =====================================================================
   WEINBAR "Alpenglow" mit Rosa, Terrasse und Feuerschale
   ===================================================================== */
const barG = new THREE.Group(); outG.add(barG);
const BX0 = BARX - 4.4, BX1 = BARX + 4.4, BZB = -5.95, DY = 0.18;
add(box(10.6, 7, 8.8), texMat(texFrom(stoneCanvas, 5, 3.5)), BARX, -3.5, -1.6, barG);
add(box(10.4, DY, 8.6), texMat(texFrom(upFloorCanvas, 4, 3.4)), BARX, DY / 2, -1.6, barG);
add(box(8.8, 3.0, 0.25), logMat(8.8, 3), BARX, DY + 1.5, BZB, barG);
[BX0, BX1].forEach(x => add(box(0.25, 3.0, 4.95), logMat(4.95, 3), x, DY + 1.5, -3.45, barG));
[BX0, BX1].forEach(x => add(box(0.28, 3.0, 0.28), '#4a2f1c', x, DY + 1.5, -0.95, barG));
add(box(9.1, 0.3, 0.32), '#4a2f1c', BARX, DY + 3.0, -0.95, barG);
{ // Dach
  const D = 5.6, RHh = 1.9, th = Math.atan2(RHh, D / 2), ov = 0.9, Ls = (D / 2 + ov) / Math.cos(th), E = DY + 3.15, zc = -3.4;
  const shM = texMat(texFrom(shingleCanvas, 10.4 / 1.4, Ls / 1.4), {color: '#c9b0a0'});
  [-1, 1].forEach(sz => {
    const r = add(box(10.4, 0.25, Ls), shM, BARX, E + RHh - (D / 2 + ov) / 2 * Math.tan(th) + 0.16, zc + sz * (D / 2 + ov) / 2, barG); r.rotation.x = sz * th;
    const sn = add(box(10.3, 0.1, Ls - 0.1), snowMat, BARX, r.position.y + Math.cos(th) * 0.16, r.position.z + sz * Math.sin(th) * 0.16, barG, false); sn.rotation.x = sz * th; sn.visible = false; ROOF_SNOW.push(sn);
  });
  [BX0, BX1].forEach(x => { const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, RHh); sh.closePath(); const gm = add(new THREE.ShapeGeometry(sh), texMat(texFrom(boardCanvas, 1 / 1.6, 1 / 2.5), {side: THREE.DoubleSide}), x, E - 0.15, zc, barG); gm.rotation.y = Math.PI / 2; });
  add(box(10.5, 0.2, 0.34), '#2e1e14', BARX, E + RHh + 0.2, zc, barG);
  add(box(0.6, 1.4, 0.6), stoneMat, BARX + 3, E + RHh - 0.4, zc - 1.3, barG);
}
const barSignTex = canvasTex(512, 96, (g, w, h) => {
  g.fillStyle = '#3a1a22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8b04a'; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#ffd27a'; g.font = '800 44px Fredoka, Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Alpenglow Wine Bar', w / 2, h / 2 + 2);
});
add(new THREE.PlaneGeometry(3.6, 0.68), new THREE.MeshBasicMaterial({map: barSignTex}), BARX, DY + 2.55, -0.78, barG, false);
// Theke mit Klappe
const counterM = texMat(texFrom(boardCanvas, 3, 0.5), {color: '#c98a6a'});
add(box(7.2, 1.1, 0.7), counterM, BARX + 0.2, DY + 0.55, -1.6, barG);
add(box(7.4, 0.08, 0.88), '#3a2414', BARX + 0.2, DY + 1.14, -1.6, barG);
add(box(0.85, 0.06, 0.8), '#5a3a22', BX0 + 0.55, DY + 1.1, -1.6, barG);
// Deko auf der Theke
const glassMat = new THREE.MeshToonMaterial({color: '#e8f4ff', gradientMap: grad, transparent: true, opacity: 0.45});
function wineGlass(col, fill = 1) {
  const g = new THREE.Group();
  add(cyl(0.045, 0.045, 0.012, 12), glassMat, 0, 0.006, 0, g, false); add(cyl(0.008, 0.008, 0.12, 6), glassMat, 0, 0.07, 0, g, false);
  add(new THREE.LatheGeometry([[0.005, 0], [0.05, 0.02], [0.068, 0.07], [0.062, 0.13]].map(p => new THREE.Vector2(p[0], p[1])), 14), glassMat, 0, 0.13, 0, g, false);
  const liq = add(cyl(0.058, 0.045, 0.06 * fill, 12), col, 0, 0.16 + 0.03 * fill, 0, g, false);
  return {g, liq};
}
[[66.2, -1.5, '#7a1030'], [66.45, -1.7, '#f2e08a'], [70.6, -1.55, '#7a1030']].forEach(([x, z, c]) => { const w = wineGlass(c); w.g.position.set(x, DY + 1.18, z); w.g.scale.setScalar(1.4); barG.add(w.g); });
{ const b = add(cyl(0.07, 0.07, 0.32, 10), '#2f4a2a', 70.95, DY + 1.34, -1.7, barG); add(cyl(0.025, 0.04, 0.12, 8), '#2f4a2a', 70.95, DY + 1.56, -1.7, barG, false); add(box(0.1, 0.1, 0.01), '#f2e6d0', 70.95, DY + 1.32, -1.63, barG, false); }
add(cyl(0.14, 0.1, 0.08, 14), '#8a5a36', 68.6, DY + 1.22, -1.6, barG); for (let i = 0; i < 5; i++) add(new THREE.TorusGeometry(0.035, 0.012, 6, 10), '#a5662a', 68.55 + (i % 3) * 0.05, DY + 1.27, -1.62 + Math.floor(i / 3) * 0.05, barG, false).rotation.x = Math.PI / 2;
{ const r = new THREE.Group(); r.position.set(67.3, DY + 1.18, -1.75); barG.add(r); add(box(0.42, 0.24, 0.16), '#d9652f', 0, 0.12, 0, r); add(cyl(0.07, 0.07, 0.02, 14), '#2b2b2e', -0.1, 0.12, 0.08, r, false).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) add(box(0.04, 0.06, 0.02), '#f2e6d0', 0.06 + i * 0.05, 0.12, 0.085, r, false); link([0.15, 0.24, 0], [0.22, 0.48, -0.05], 0.006, '#9aa3ad', r); }
// Regale mit Flaschen, Fässer
[1.45, 1.95, 2.45].forEach((y, k) => {
  add(box(5.4, 0.06, 0.34), '#5a3a22', BARX, DY + y, BZB + 0.3, barG);
  for (let i = 0; i < 9; i++) { const x = BARX - 2.4 + i * 0.6 + (k % 2) * 0.2, c = ['#2f4a2a', '#5a1a2a', '#8a5a1a', '#d9e8d0', '#2f4a2a'][(i + k) % 5]; add(cyl(0.06, 0.06, 0.24, 8), c, x, DY + y + 0.15, BZB + 0.3, barG, false); add(cyl(0.022, 0.035, 0.1, 6), c, x, DY + y + 0.32, BZB + 0.3, barG, false); }
});
[[BX0 + 0.75, -4.6], [BX1 - 0.75, -4.6]].forEach(([x, z]) => {
  const b = add(cyl(0.48, 0.48, 1.0, 16), '#8a5a36', x, DY + 0.62, z, barG); b.rotation.x = Math.PI / 2;
  [-0.38, 0, 0.38].forEach(dz => { const r = add(new THREE.TorusGeometry(0.49, 0.025, 6, 20), '#3a3a3e', x, DY + 0.62, z + dz, barG, false); });
  add(cyl(0.04, 0.04, 0.06, 8), '#d9b46a', x, DY + 0.62, z + 0.52, barG, false).rotation.x = Math.PI / 2;
  add(box(0.9, 0.14, 0.9), '#5a3a22', x, DY + 0.07, z, barG);
});
// Hocker an der Theke und Terrasse
const stool = (x, z, hgt) => { add(cyl(0.21, 0.21, 0.07, 14), '#7a1f3d', x, DY + hgt, z, barG); add(cyl(0.04, 0.06, hgt, 8), '#3a2414', x, DY + hgt / 2, z, barG); add(new THREE.TorusGeometry(0.15, 0.015, 6, 14), '#3a2414', x, DY + hgt * 0.4, z, barG, false).rotation.x = Math.PI / 2; colsOut.push({x, z, r: 0.2}); };
[66, 68, 70].forEach(x => stool(x, -0.85, 0.75));
const TABLES = [[BARX - 2.8, 1.15], [BARX + 2.8, 1.15]];
const parasolTex = canvasTex(128, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f2e6d0' : '#7a1f3d'; g.fillRect(i * 16, 0, 16, h); } });
TABLES.forEach(([x, z]) => {
  add(cyl(0.55, 0.55, 0.06, 20), '#8a5a36', x, DY + 0.78, z, barG); add(cyl(0.06, 0.08, 0.78, 8), '#3a2414', x, DY + 0.39, z, barG); add(cyl(0.3, 0.3, 0.04, 14), '#3a2414', x, DY + 0.02, z, barG);
  [-1, 1].forEach(sx => stool(x + sx * 1.05, z, 0.48));
  add(cyl(0.035, 0.035, 2.6, 8), '#d8d0c0', x, DY + 1.6, z, barG, false);
  add(new THREE.ConeGeometry(1.4, 0.55, 8, 1, true), new THREE.MeshToonMaterial({map: parasolTex, gradientMap: grad, side: THREE.DoubleSide}), x, DY + 2.75, z, barG);
  const l = add(cyl(0.05, 0.05, 0.1, 10), lampOut, x + 0.15, DY + 0.86, z - 0.1, barG, false);
  colsOut.push({x, z, r: 0.6});
});
// Feuerschale
const FIRE = {x: BARX, z: 1.55};
add(new THREE.SphereGeometry(0.45, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M('#2b2b2e'), FIRE.x, DY + 0.75, FIRE.z, barG);
[0, 2.1, 4.2].forEach(a => link([FIRE.x + Math.sin(a) * 0.3, DY + 0.5, FIRE.z + Math.cos(a) * 0.3], [FIRE.x + Math.sin(a) * 0.42, DY, FIRE.z + Math.cos(a) * 0.42], 0.025, '#2b2b2e', barG));
[0, 1.3, 2.6].forEach(a => { const l = add(cyl(0.05, 0.05, 0.6, 8), '#6b4528', FIRE.x, DY + 0.72, FIRE.z, barG); l.rotation.set(Math.PI / 2, a, 0.2); });
const bowlFlames = [0, 1, 2, 3, 4].map(i => ({m: add(flameGeo, new THREE.MeshBasicMaterial({color: flameCols[i], transparent: true, opacity: 0.9, depthWrite: false}), FIRE.x + (i - 2) * 0.07, DY + 0.72, FIRE.z + (i % 2) * 0.05, barG, false), ph: i * 1.7, s: 0.16 - Math.abs(i - 2) * 0.025}));
const bowlLight = new THREE.PointLight(0xff8a3c, 0, 7, 2); bowlLight.position.set(FIRE.x, DY + 1.3, FIRE.z); outG.add(bowlLight);
colsOut.push({x: FIRE.x, z: FIRE.z, r: 0.55});
// Lichterketten
const bulbMat = new THREE.MeshToonMaterial({color: '#fff0c0', emissive: '#ffc060', emissiveIntensity: 0.4, gradientMap: grad});
const poles = [[BX0 - 0.6, 2.55], [BX1 + 0.6, 2.55]];
poles.forEach(([x, z]) => { add(cyl(0.06, 0.07, 2.9, 8), '#4a2f1c', x, 1.45, z, barG); colsOut.push({x, z, r: 0.12}); });
const strand = (a, b, n, sag) => { for (let i = 0; i <= n; i++) { const u = i / n, x = lerpA(a[0], b[0], u), y = lerpA(a[1], b[1], u) - Math.sin(u * Math.PI) * sag, z = lerpA(a[2], b[2], u); add(sph(0.06, 8), bulbMat, x, y, z, barG, false); if (i) link([lerpA(a[0], b[0], (i - 1) / n), lerpA(a[1], b[1], (i - 1) / n) - Math.sin((i - 1) / n * Math.PI) * sag, lerpA(a[2], b[2], (i - 1) / n)], [x, y, z], 0.006, '#2b2b2e', barG); } };
strand([BX0, DY + 3.0, -0.8], [poles[0][0], 2.85, poles[0][1]], 7, 0.3); strand([BX1, DY + 3.0, -0.8], [poles[1][0], 2.85, poles[1][1]], 7, 0.3);
strand([poles[0][0], 2.85, poles[0][1]], [poles[1][0], 2.85, poles[1][1]], 18, 0.5); strand([BARX - 2, DY + 3.0, -0.8], [BARX + 2, DY + 3.0, -0.8], 8, 0.25);
const barLights = [BARX - 2.5, BARX + 2.5].map(x => { const l = new THREE.PointLight(0xffc27a, 0, 9, 2); l.position.set(x, 2.6, 1.3); outG.add(l); return l; });
// Tafel
{ const tafel = canvasTex(256, 320, (g, w, h) => {
  g.fillStyle = '#6b4528'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b3530'; g.fillRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#f2f0e8'; g.textAlign = 'center'; g.font = '800 34px Fredoka, Nunito, sans-serif'; g.fillText('Alpenglow', w / 2, 60);
  g.font = '700 22px Nunito, sans-serif'; ['wine · bites · sunsets', '', 'Red & white wine', 'Spritz · Lemonade', 'Hot chocolate', '', 'Kaiserschmarrn', 'Cheese board'].forEach((l, i) => g.fillText(l, w / 2, 100 + i * 26));
  g.fillStyle = '#ffd27a'; g.beginPath(); g.arc(w / 2, 300, 0, 0, 7); g.fill();
});
  const e = new THREE.Group(); e.position.set(BX1 + 1.3, 0, 1.8); e.rotation.y = -0.5; outG.add(e);
  link([-0.35, 0, 0.15], [0, 1.5, -0.05], 0.025, '#5a3a22', e); link([0.35, 0, 0.15], [0, 1.5, -0.05], 0.025, '#5a3a22', e); link([0, 0, -0.4], [0, 1.4, -0.08], 0.025, '#5a3a22', e);
  const b = add(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshBasicMaterial({map: tafel}), 0, 0.95, 0.08, e, false); b.rotation.x = -0.12;
  colsOut.push({x: BX1 + 1.3, z: 1.8, r: 0.35});
}
colsOut.push({x0: BX0 - 0.15, x1: BX1 + 0.15, z0: BZB - 0.2, z1: BZB + 0.15}, {x0: BX0 - 0.15, x1: BX0 + 0.15, z0: BZB, z1: -0.85}, {x0: BX1 - 0.15, x1: BX1 + 0.15, z0: BZB, z1: -0.85}, {x0: BX0, x1: BX1, z0: -1.95, z1: -1.25});

/* ---------- Rosa, die Wirtin ---------- */
const LOOK_ROSA = {skin: '#e8b894', hair: '#2b1d16', brow: '#2b1d16', pants: '#2b2b2e', top: M('#7a1f3d'), bun: true};
const mkGlass = g => { const w = wineGlass('#7a1030'); w.g.scale.setScalar(1.3); g.add(w.g); };
const mkBottle = g => { add(cyl(0.06, 0.06, 0.26, 8), '#2f4a2a', 0, 0, 0.1, g, false); add(cyl(0.02, 0.035, 0.1, 6), '#2f4a2a', 0, 0.17, 0.1, g, false); };
const rosa = makeNpc({
  name: 'Rosa', look: LOOK_ROSA, hut: {door: {x: -999, z: -999}}, yard: {x: BARX, z: -3.4}, voice: [560, 300],
  props: [['glass', mkGlass, [0, -0.3, 0.08]], ['bottle', mkBottle, [0, -0.3, 0.04]]],
  acts: [
    {id: 'serve', x: BARX, z: -2.45, yaw: 0, dur: [10, 16], prop: 'glass', anim: 'wipe'},
    {id: 'pour', x: BARX - 2, z: -2.45, yaw: 0, dur: [6, 9], prop: 'bottle', anim: 'pour'},
    {id: 'shelf', x: BARX + 1.6, z: -5.2, yaw: Math.PI, dur: [6, 9], anim: 'read'},
    {id: 'barrel', x: BX0 + 1.75, z: -4.6, yaw: -Math.PI / 2, dur: [5, 8], anim: 'read'},
    {id: 'tables', x: TABLES[0][0], z: 0.3, yaw: 0, dur: [6, 9], anim: 'wipe', via: [[BX0 + 0.5, -2.6], [BX0 + 0.5, -0.3]]},
    {id: 'serve2', x: BARX + 1.5, z: -2.45, yaw: 0, dur: [8, 12], anim: 'wipe'}
  ],
  greet: h => h < 11 ? 'Buongiorno! A bit early for wine, no?' : h < 18 ? 'Hello and welcome!' : 'Good evening! The best time for a glass.',
  intro: 'I am Rosa. Welcome to the Alpenglow!',
  lines: {
    serve: ['Red or white today?', 'The sunset from here is the best in the valley.'],
    pour: ['This Lagrein is my favourite.', 'Careful, it is a strong one!'],
    shelf: ['Every bottle here has a story.', 'Hmm, where did I put the rosé?'],
    tables: ['Sit down, I will bring you something!', 'The terrace is the best seat in the house.'],
    barrel: ['This barrel needs another year.', 'Smell that? Oak and cherries.']
  },
  general: () => genLines().concat(['Jonas always orders the cheese board.', 'Have you seen the little plane at the airfield?', 'The fire bowl is lovely on cold evenings.', 'Bring me fresh eggs and I make you Kaiserschmarrn!'])
});
// Schürze
add(box(0.46, 0.42, 0.04), '#f2e6d0', 0, 0.5, 0.33, rosa.ch.rig).rotation.x = -0.12;
[1, -1].forEach(sx => link([sx * 0.2, 0.72, 0.31], [sx * 0.12, 0.83, 0.2], 0.012, '#f2e6d0', rosa.ch.rig));
// Lichter und Feuer jeden Frame
function updateBar(dt) {
  const night = 1 - smooth(0.15, 0.7, env.day), lit = night > 0.2 || season === 'winter' || season === 'autumn' && env.day < 0.7;
  bulbMat.emissiveIntensity = 0.25 + night * 1.1; barLights.forEach(l => { l.intensity = night * 1.1; });
  const d = Math.hypot(P.x - FIRE.x, P.z - FIRE.z);
  bowlFlames.forEach(f => { f.m.visible = lit; if (lit) { const n = fireN(f.ph); f.m.scale.set(f.s * (0.9 + 0.2 * Math.sin(t * 9 + f.ph)), f.s * (0.9 + 0.8 * n) * 1.4, f.s); } });
  bowlLight.intensity = lit ? (0.6 + 0.8 * night) * (0.75 + 0.4 * fireN(3)) : 0;
  if (lit && d < 6 && actx && Math.random() < dt * 6) crackle(0.05 * (1 - d / 6));
  if (actx && d < 11 && Math.random() < dt / 9) SFX.clink(0.03 * (1 - d / 11));
}

/* ---------- Bestellen ---------- */
const BAR_SEATS = {
  pondbench: {x: POND.x, z: POND.z + POND.rz + 1.2, yaw: Math.PI, y: 0.24, out: {x: POND.x, z: POND.z + POND.rz + 2.1}, msg: 'Just watching the ducks … walk or press F to get up', outdoor: true}
};
[66, 68, 70].forEach((x, i) => { BAR_SEATS['stool' + i] = {x, z: -0.82, yaw: Math.PI, y: DY + 0.52, out: {x: x + 0.45, z: 0.05}, msg: 'A seat at the bar! Press F to order, walk to get up', outdoor: true, counter: true}; });
TABLES.forEach(([x, z], i) => [-1, 1].forEach(sx => { BAR_SEATS[`tbl${i}${sx > 0 ? 'r' : 'l'}`] = {x: x + sx * 1.05, z, yaw: -sx * Math.PI / 2, y: DY + 0.25, out: {x: x + sx * 1.05, z: z + 1.2}, msg: 'Cosy terrace seat. Walk or press F to get up', outdoor: true}; }));
const nearBarSeat = () => { let best = null, bd = 9; for (const k in BAR_SEATS) { if (k === 'pondbench') continue; const s = BAR_SEATS[k], d = Math.hypot(P.x - s.x, P.z - s.z); if (d < (s.counter ? 0.75 : 0.95) && d < bd) { bd = d; best = k; } } return best; };
XACT.barseat = { where: 'out', label: 'sit down', test: () => onGround && !!nearBarSeat(), run() { sitDown(nearBarSeat()); } };
function makeDrink(kind) {
  const g = new THREE.Group();
  if (kind === 'red' || kind === 'white') { const w = wineGlass(kind === 'red' ? '#7a1030' : '#f2e08a'); w.g.scale.setScalar(1.5); g.add(w.g); return {g, liq: w.liq}; }
  if (kind === 'cocoa' || kind === 'mulled') {
    add(cyl(0.07, 0.065, 0.14, 14), kind === 'cocoa' ? '#f2e6d0' : '#c0392b', 0, 0.07, 0, g); add(new THREE.TorusGeometry(0.04, 0.012, 6, 12), kind === 'cocoa' ? '#f2e6d0' : '#c0392b', 0.08, 0.08, 0, g, false);
    const liq = add(cyl(0.062, 0.062, 0.02, 14), kind === 'cocoa' ? '#6b3a22' : '#7a1030', 0, 0.135, 0, g, false);
    if (kind === 'cocoa') add(sph(0.055, 10), '#ffffff', 0, 0.15, 0, g, false).scale.y = 0.6; else link([0.02, 0.1, 0], [0.04, 0.22, 0.02], 0.008, '#8a5a36', g);
    return {g, liq};
  }
  add(cyl(0.06, 0.05, 0.2, 14), glassMat, 0, 0.1, 0, g, false);
  const liq = add(cyl(0.055, 0.047, 0.16, 14), kind === 'spritz' ? '#ff7a2a' : '#f4f0b8', 0, 0.09, 0, g, false);
  add(cyl(0.035, 0.035, 0.01, 12), kind === 'spritz' ? '#ffa62e' : '#ffe066', 0.045, 0.19, 0, g, false).rotation.z = 1.2;
  if (kind !== 'spritz') add(sph(0.02, 6), '#4f9a3a', -0.02, 0.2, 0.01, g, false);
  link([0.01, 0.12, 0], [0.03, 0.27, 0.01], 0.006, '#e2452a', g);
  return {g, liq};
}
function makeFood(kind) {
  const g = new THREE.Group(), bits = [];
  add(cyl(0.17, 0.15, 0.02, 18), '#ffffff', 0, 0, 0.05, g);
  const B = (geo, col, x, y, z) => { const m = add(geo, col, x, y, z + 0.05, g, false); bits.push(m); return m; };
  if (kind === 'schmarrn') { for (let i = 0; i < 8; i++) B(box(0.06, 0.035, 0.05), '#e0a84a', Math.cos(i * 2.4) * 0.08, 0.03 + (i % 3) * 0.015, Math.sin(i * 2.4) * 0.07).rotation.set(i, i * 2, 0); add(cyl(0.04, 0.03, 0.03, 10), '#6b2a5a', 0.1, 0.025, -0.05, g, false); for (let i = 0; i < 6; i++) add(sph(0.008, 4), '#ffffff', Math.cos(i) * 0.06, 0.07, 0.05 + Math.sin(i) * 0.05, g, false); }
  else if (kind === 'cheese') { add(box(0.3, 0.02, 0.18), '#8a5a36', 0, 0.02, 0.05, g); for (let i = 0; i < 5; i++) B(box(0.04, 0.035, 0.04), '#f2c94a', -0.1 + i * 0.045, 0.045, -0.02); for (let i = 0; i < 4; i++) B(sph(0.018, 6), '#6b2a7a', 0.04 + (i % 2) * 0.03, 0.045, 0.06 + Math.floor(i / 2) * 0.03); B(box(0.07, 0.03, 0.05), '#c98a4a', -0.07, 0.045, 0.07); }
  else if (kind === 'pretzel') { const p = B(new THREE.TorusKnotGeometry(0.06, 0.02, 40, 6, 2, 3), '#a5662a', 0, 0.04, 0); p.rotation.x = Math.PI / 2; p.scale.z = 0.5; }
  else { const s = B(cyl(0.05, 0.05, 0.18, 12), '#e0a84a', 0, 0.05, 0); s.rotation.z = Math.PI / 2; B(cyl(0.05, 0.05, 0.12, 12), '#e0a84a', 0, 0.05, 0.08).rotation.z = Math.PI / 2; add(cyl(0.1, 0.1, 0.006, 14), '#ffe9a0', 0, 0.015, 0.05, g, false); }
  return {g, bits};
}
const MENU = {
  drinks: [
    {id: 'red', icon: '🍷', name: 'Red wine', desc: 'a soft Lagrein from South Tyrol'}, {id: 'white', icon: '🥂', name: 'White wine', desc: 'crisp Grüner Veltliner'},
    {id: 'spritz', icon: '🍹', name: 'Spritz', desc: 'bubbly, orange, sunny'}, {id: 'lemonade', icon: '🍋', name: 'Elderflower lemonade', desc: 'homemade, with mint'},
    {id: 'cocoa', icon: '☕', name: 'Hot chocolate', desc: 'with a cloud of cream'}, {id: 'mulled', icon: '🔥', name: 'Mulled wine', desc: 'cinnamon, orange, cloves', seasonal: true}
  ],
  food: [
    {id: 'schmarrn', icon: '🥞', name: 'Kaiserschmarrn', desc: 'fluffy pancake bits with plum sauce'}, {id: 'cheese', icon: '🧀', name: 'Cheese board', desc: 'mountain cheese, grapes and bread'},
    {id: 'pretzel', icon: '🥨', name: 'Pretzel', desc: 'warm, salty, perfect with wine'}, {id: 'strudel', icon: '🥧', name: 'Apple strudel', desc: 'with vanilla sauce'}
  ]
};
const ROSA_SAYS = ['Coming right up!', 'Excellent choice!', 'Ah, my favourite!', 'Un momento!', 'You will love it.'];
function serve(item, food) {
  bubbleNpc = rosa; rosa.talkT = 3.5;
  const free = food && item.id === 'schmarrn' && eggTotal > 0;
  say('Rosa', free ? 'With your fresh eggs! This one is on the house.' : `${item.name}? ${ROSA_SAYS[Math.floor(Math.random() * ROSA_SAYS.length)]}`, rosa.voice);
  if (free) eggTotal = 0;
  setTimeout(() => {
    if (food) { const f = makeFood(item.id); holdItem('food', item.id, f.g, 4); held.name = item.name; held.onUse = k => { f.bits.forEach((b, i) => { b.visible = i < Math.ceil(f.bits.length * k); }); }; }
    else { const d = makeDrink(item.id); holdItem('drink', item.id, d.g, 4); held.name = item.name; const h0 = d.liq.scale.y; held.onUse = k => { d.liq.scale.y = Math.max(0.05, k) * h0; }; }
    SFX.clink(0.08); toast(seat ? `Here you go: ${item.name}. Enjoy!` : `Here you go: ${item.name}! Sit down to enjoy it, or press F for a bite or sip.`);
  }, 900);
}
function openBar() {
  const warm = season === 'winter' || season === 'autumn';
  openMenu({title: 'Alpenglow Wine Bar', sub: held && (held.kind === 'drink' || held.kind === 'food') ? `Rosa will take your ${held.name.toLowerCase()} away for you.` : 'What would you like? Rosa is happy to bring it.', sections: [
    {h: 'Drinks', items: MENU.drinks.map(it => ({icon: it.icon, name: it.name, desc: it.desc, disabled: it.seasonal && !warm, tag: it.seasonal ? (warm ? 'winter special' : 'back in autumn') : '', pick: () => serve(it, false)}))},
    {h: 'Food', items: MENU.food.map(it => ({icon: it.icon, name: it.name, desc: it.desc, tag: it.id === 'schmarrn' && eggTotal > 0 ? 'with your eggs' : '', pick: () => serve(it, true)}))}
  ]});
}
XACT.order = { where: 'out', label: 'order something from Rosa', test: () => !seat && onGround && (!held || held.kind === 'drink' || held.kind === 'food') && P.x > BX0 + 0.5 && P.x < BX1 - 0.4 && P.z > -1.3 && P.z < 0.15, run: openBar };
XACT.orderseat = { where: 'seat', label: 'order something from Rosa', test: () => seat && SEATS[seat].counter && (!held || held.kind === 'drink' || held.kind === 'food'), run: openBar };
