
/* =====================================================================
   DRINNEN: Erdgeschoss (Business) und Dachgeschoss (Hobbyraum)
   ===================================================================== */
const interior = new THREE.Group(); scene.add(interior);
const inG = new THREE.Group(); interior.add(inG);
const W = 12, D = 10, cols0 = [];

// Boden
add(new THREE.PlaneGeometry(W, D), texMat(texFrom(floorCanvas, W / 4, D / 4)), 0, 0, 0, inG, false).rotation.x = -Math.PI / 2;
add(box(W + 0.6, 0.5, D + 0.3), '#3a2414', 0, -0.26, -0.15, inG, false);

// Blockhauswände, hinten mit Panoramafenster
function wallPiece(x0, x1, y0, y1, z, parent) {
  const w = x1 - x0, h = y1 - y0, mats = [edge, edge, edge, edge, logMat(w, h, y0), edge];
  const m = new THREE.Mesh(box(w, h, 0.3), mats); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); m.receiveShadow = true; parent.add(m); return m;
}
const WX = 3.3, WY0 = 0.85, WY1 = 3.45;
wallPiece(-6.3, -WX, 0, 4, -5.15, inG); wallPiece(WX, 6.3, 0, 4, -5.15, inG);
wallPiece(-WX, WX, 0, WY0, -5.15, inG); wallPiece(-WX, WX, WY1, 4, -5.15, inG);
[[-6.15, 0], [6.15, 1]].forEach(([x, face]) => {
  const mats = [edge, edge, edge, edge, edge, edge]; mats[face] = logMat(D + 0.3, 4);
  const m = new THREE.Mesh(box(0.3, 4, D + 0.3), mats); m.position.set(x, 2, -0.15); m.receiveShadow = true; inG.add(m);
});
[[-5.82, -4.82], [5.82, -4.82]].forEach(([x, z]) => add(cyl(0.2, 0.2, 4, 12), '#5e3c22', x, 2, z, inG));
// Fensterrahmen
const fr = '#4a2f1c';
add(box(2 * WX + 0.3, 0.18, 0.4), fr, 0, WY1 + 0.02, -4.98, inG); add(box(2 * WX + 0.5, 0.12, 0.5), fr, 0, WY0 - 0.02, -4.9, inG);
add(box(0.18, WY1 - WY0 + 0.2, 0.4), fr, -WX, (WY0 + WY1) / 2, -4.98, inG); add(box(0.18, WY1 - WY0 + 0.2, 0.4), fr, WX, (WY0 + WY1) / 2, -4.98, inG);
[-1.65, 0, 1.65].forEach(x => add(box(0.09, WY1 - WY0, 0.12), fr, x, (WY0 + WY1) / 2, -5.0, inG));
add(new THREE.PlaneGeometry(2 * WX, WY1 - WY0), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.06, depthWrite: false}), 0, (WY0 + WY1) / 2, -5.02, inG, false);
// Aussicht hinter dem Fenster
const landTex1 = texFrom(landCanvas, 1, 0.68, 0, 0.12); landTex1.wrapS = landTex1.wrapT = THREE.ClampToEdgeWrapping; landTexs.push(landTex1);
add(new THREE.PlaneGeometry(10, 3.4), new THREE.MeshBasicMaterial({map: landTex1}), 0, 1.25, -7, inG, false);
add(new THREE.PlaneGeometry(10, 3.4), rainMat, 0, 1.25, -6.9, inG, false);
// Laternen neben dem Fenster
const lampGlass = new THREE.MeshToonMaterial({color: '#ffd89a', emissive: '#ffae50', emissiveIntensity: 0.6, gradientMap: grad});
const lanternLights = [];
[-3.95, 3.62].forEach(x => {
  add(box(0.08, 0.5, 0.25), '#2b2b2e', x, 2.95, -4.92, inG);
  add(box(0.28, 0.36, 0.28), lampGlass, x, 2.95, -4.72, inG, false);
  add(box(0.34, 0.05, 0.34), '#2b2b2e', x, 3.15, -4.72, inG, false);
  const l = new THREE.PointLight(0xffc58a, 0.8, 6, 2); l.position.set(x, 2.9, -4.4); inG.add(l); lanternLights.push(l);
});
// Kaminofen in der Ecke hinten links
const stoneMat = texMat(texFrom(stoneCanvas, 2, 2));
add(box(1.8, 2.4, 0.12), stoneMat, -5.05, 1.2, -4.95, inG);
add(box(1.7, 0.14, 1.5), stoneMat, -5.05, 0.07, -4.2, inG);
add(box(0.85, 1.0, 0.7), '#26262a', -5.05, 0.65, -4.2, inG);
add(box(0.95, 0.06, 0.8), '#1c1c20', -5.05, 1.17, -4.2, inG);
// Brennraum mit Glut, Scheiten und flackernden Flammen
const fireMat = new THREE.MeshBasicMaterial({color: 0x3a1406});
add(new THREE.PlaneGeometry(0.56, 0.46), fireMat, -5.05, 0.6, -3.845, inG, false);
const emberMat = new THREE.MeshBasicMaterial({color: 0xff5a1a});
add(new THREE.PlaneGeometry(0.46, 0.06), emberMat, -5.05, 0.4, -3.836, inG, false);
const fireLogs = [[-0.08, 0.42, -0.2], [0.09, 0.44, 0.25], [0, 0.5, 0.05]].map(([dx, y, r], i) => {
  const l = add(cyl(0.04, 0.04, 0.38, 8), '#2e1c10', -5.05 + dx, y, -3.83, inG, false); l.rotation.z = Math.PI / 2 + r; l.visible = i < 2; return l;
});
const flameGeo = new THREE.LatheGeometry([[0, 0], [0.6, 0.15], [0.8, 0.4], [0.6, 0.8], [0.3, 1.3], [0, 1.8]].map(p => new THREE.Vector2(p[0], p[1])), 12);
const flameCols = [0xff4d12, 0xff7a1f, 0xffa62e, 0xffd36a, 0xfff0b0];
const flames = [[-0.13, 0.1], [0.12, 0.09], [0.0, 0.11], [-0.05, 0.07], [0.05, 0.055]].map(([dx, s], i) => {
  const m = add(flameGeo, new THREE.MeshBasicMaterial({color: flameCols[i], transparent: true, opacity: 0.92, depthWrite: false}), -5.05 + dx, 0.42, -3.822 + i * 0.002, inG, false);
  m.scale.set(s, s, 0.02); return {m, dx, s, ph: i * 1.9};
});
const stoveDoor = new THREE.Group(); stoveDoor.position.set(-5.36, 0.6, -3.8); inG.add(stoveDoor);
add(box(0.62, 0.06, 0.04), '#1c1c20', 0.31, 0.25, 0, stoveDoor); add(box(0.62, 0.06, 0.04), '#1c1c20', 0.31, -0.25, 0, stoveDoor);
add(box(0.06, 0.56, 0.04), '#1c1c20', 0, 0, 0, stoveDoor); add(box(0.06, 0.56, 0.04), '#1c1c20', 0.62, 0, 0, stoveDoor);
add(new THREE.PlaneGeometry(0.56, 0.44), new THREE.MeshBasicMaterial({color: 0xffc080, transparent: true, opacity: 0.12, depthWrite: false}), 0.31, 0, 0.005, stoveDoor, false);
add(cyl(0.02, 0.02, 0.16, 8), '#b0a090', 0.58, 0, 0.05, stoveDoor);
const sparks = Array.from({length: 16}, () => ({m: add(sph(0.018, 6), new THREE.MeshBasicMaterial({color: 0xffb040}), 0, -5, 0, inG, false), v: new THREE.Vector3(), life: 0}));
add(cyl(0.1, 0.1, 2.9, 12), '#26262a', -5.05, 2.65, -4.35, inG);
const fireLight = new THREE.PointLight(0xff8a3c, 1, 6, 2); fireLight.position.set(-5.0, 0.8, -3.5); inG.add(fireLight);
const pileLogs = [];
for (let i = 0; i < 7; i++) { const lg2 = add(cyl(0.09, 0.09, 0.7, 10), i % 2 ? '#8a5a36' : '#7a4c2c', -4.0 + (i % 3) * 0.2, 0.1 + Math.floor(i / 3) * 0.17, -4.65 + (i % 2) * 0.02, inG); lg2.rotation.z = Math.PI / 2; lg2.rotation.y = 0.1; pileLogs.push(lg2); }
cols0.push({x0: -6, x1: -4.15, z0: -5, z1: -3.4}, {x0: -4.5, x1: -3.55, z0: -5, z1: -4.35});
// Skier an der Wand
[-3.72, -3.56].forEach((x, i) => { const s = add(box(0.08, 1.9, 0.03), i ? '#d9534f' : '#3f8f5a', x, 0.98, -4.93, inG); s.rotation.z = 0.06; });
// Fernseher links an der Wand mit Sideboard
add(box(0.55, 0.6, 2.2), '#6b4528', -5.7, 0.3, 1.0, inG);
add(box(0.58, 0.04, 2.24), '#5a3a22', -5.7, 0.62, 1.0, inG, false);
add(box(0.08, 1.15, 1.95), '#1a1a1e', -5.93, 1.8, 1.0, inG);
const tvScreen = add(new THREE.PlaneGeometry(1.8, 1.01), new THREE.MeshBasicMaterial({color: 0x111111}), -5.885, 1.8, 1.0, inG, false);
tvScreen.rotation.y = Math.PI / 2;
cols0.push({x0: -6, x1: -5.4, z0: -0.1, z1: 2.1});
// Sofa mit Blick zum Fernseher, Couchtisch, Teppich
const plaidCanvas = canvasOnly(64, 64, (g, w, h) => {
  g.fillStyle = '#b23a32'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(30,20,20,.35)';
  for (let i = 0; i < 4; i++) { g.fillRect(i * 16 + 5, 0, 5, h); g.fillRect(0, i * 16 + 5, w, 5); }
  g.fillStyle = 'rgba(255,230,200,.35)'; for (let i = 0; i < 4; i++) { g.fillRect(i * 16 + 12, 0, 1, h); g.fillRect(0, i * 16 + 12, w, 1); }
});
const plaid = texMat(texFrom(plaidCanvas, 2, 2));
add(box(0.95, 0.42, 2.3), '#7a4426', -3.0, 0.24, 1.0, inG);
add(box(0.3, 0.95, 2.3), '#6a3a20', -2.62, 0.62, 1.0, inG);
add(box(0.95, 0.62, 0.24), '#6a3a20', -3.0, 0.31, -0.05, inG); add(box(0.95, 0.62, 0.24), '#6a3a20', -3.0, 0.31, 2.05, inG);
add(box(0.78, 0.14, 0.88), '#8a5030', -3.08, 0.52, 0.55, inG); add(box(0.78, 0.14, 0.88), '#8a5030', -3.08, 0.52, 1.45, inG);
add(box(0.4, 0.06, 0.8), plaid, -2.62, 1.12, 1.62, inG); add(box(0.06, 0.5, 0.8), plaid, -2.8, 0.86, 1.62, inG); add(box(0.42, 0.05, 0.8), plaid, -2.99, 0.615, 1.62, inG);
cols0.push({x0: -3.5, x1: -2.45, z0: -0.2, z1: 2.2});
add(box(0.7, 0.08, 1.1), '#8a5a36', -4.45, 0.45, 1.0, inG);
[[-4.7, 0.6], [-4.2, 0.6], [-4.7, 1.4], [-4.2, 1.4]].forEach(([x, z]) => add(cyl(0.05, 0.05, 0.42, 8), '#5e3c22', x, 0.21, z, inG));
add(cyl(0.06, 0.06, 0.12, 12), '#fffaf0', -4.4, 0.55, 1.2, inG); const candleFlame = add(sph(0.03, 8), new THREE.MeshBasicMaterial({color: 0xffb347}), -4.4, 0.64, 1.2, inG, false);
cols0.push({x0: -4.82, x1: -4.08, z0: 0.43, z1: 1.57});
const kelim = canvasOnly(128, 128, (g, w, h) => {
  g.fillStyle = '#9c3b2e'; g.fillRect(0, 0, w, h);
  const c = ['#e0b45a', '#2f4a6a', '#f2e6d0', '#5a2a22'];
  for (let i = 0; i < 8; i++) { g.fillStyle = c[i % 4]; g.fillRect(0, i * 16 + 4, w, 4); }
  g.fillStyle = '#f2e6d0'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(64, 10 + i * 30); g.lineTo(80, 25 + i * 30); g.lineTo(64, 40 + i * 30); g.lineTo(48, 25 + i * 30); g.fill(); }
});
add(new THREE.PlaneGeometry(2.4, 3.0), texMat(texFrom(kelim, 1, 1)), -4.1, 0.012, 1.0, inG, false).rotation.x = -Math.PI / 2;
// Schreibtisch vor dem Panoramafenster mit Bank und Laptop
const TX = 1.0, TZ = -0.8;
add(box(2.2, 0.1, 1.0), '#8a5a36', TX, 0.8, TZ, inG);
[[-0.95, -0.35], [0.95, -0.35], [-0.95, 0.35], [0.95, 0.35]].forEach(([x, z]) => add(box(0.1, 0.78, 0.1), '#5e3c22', TX + x, 0.39, TZ + z, inG));
add(box(2.0, 0.08, 0.35), '#7a4c2c', TX, 0.45, TZ + 0.85, inG); [-0.85, 0.85].forEach(x => add(box(0.08, 0.42, 0.3), '#5e3c22', TX + x, 0.21, TZ + 0.85, inG));
add(box(0.5, 0.025, 0.34), '#c9cfd6', TX, 0.865, TZ + 0.05, inG);
add(box(0.5, 0.32, 0.02), '#2f3440', TX, 1.03, TZ - 0.12, inG).rotation.x = -0.25;
add(cyl(0.06, 0.05, 0.11, 12), '#f2e6d0', TX + 0.75, 0.91, TZ + 0.1, inG);
const lapCanvas = canvasOnly(256, 160, (g, w, h) => {
  g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9652f'; g.fillRect(0, 0, w, 26);
  g.fillStyle = '#fff'; g.font = '800 14px Nunito, sans-serif'; g.fillText('My Hut · Business', 10, 18);
  g.fillStyle = '#c9c2b6'; [44, 58, 72, 86].forEach((y, i) => g.fillRect(12, y, 120 - i * 18, 6));
  g.fillStyle = '#3f8f5a'; [30, 52, 40, 66, 58].forEach((v, i) => g.fillRect(150 + i * 18, 140 - v, 12, v));
  g.fillStyle = '#e9e3d8'; g.fillRect(12, 104, 120, 40);
});
const lapOff = new THREE.MeshBasicMaterial({color: 0x1d2230}), lapOn = new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(lapCanvas)});
const lapScreen = add(new THREE.PlaneGeometry(0.44, 0.27), lapOff, TX, 1.035, TZ - 0.103, inG, false); lapScreen.rotation.x = -0.25;
cols0.push({x0: TX - 1.15, x1: TX + 1.15, z0: TZ - 0.55, z1: TZ + 1.05});
// Uhr (zeigt die Uhrzeit draußen)
const clockG = new THREE.Group(); clockG.position.set(5.97, 2.85, -0.4); clockG.rotation.y = -Math.PI / 2; inG.add(clockG);
add(cyl(0.38, 0.38, 0.06, 32), '#f2e6d0', 0, 0, 0.03, clockG).rotation.x = Math.PI / 2;
add(new THREE.TorusGeometry(0.38, 0.06, 10, 32), '#6b4528', 0, 0, 0.05, clockG);
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(box(0.03, i % 3 ? 0.04 : 0.08, 0.02), '#3a2a20', Math.sin(a) * 0.3, Math.cos(a) * 0.3, 0.07, clockG, false).rotation.z = -a; }
const handGeo = (wd, len) => { const g = box(wd, len, 0.02); g.translate(0, len / 2 - 0.03, 0); return g; };
const hHand = add(handGeo(0.05, 0.2), '#2a1d14', 0, 0, 0.08, clockG, false);
const mHand = add(handGeo(0.035, 0.29), '#2a1d14', 0, 0, 0.09, clockG, false);
// Pflanze, Fußmatte, Wollknäuel
const PLX = 5.35, PLZ = 3.95;
const plantG = new THREE.Group(); plantG.position.set(PLX, 0, PLZ); inG.add(plantG);
add(cyl(0.3, 0.24, 0.5), '#b0643e', 0, 0.25, 0, plantG); add(cyl(0.27, 0.27, 0.02, 16), '#4a3020', 0, 0.49, 0, plantG, false);
const leaves = new THREE.Group(); leaves.position.y = 0.5; plantG.add(leaves);
[[0, .35, 0, .36, '#4f8f5a'], [.2, .6, -.1, .28, '#3f7f4c'], [-.18, .55, .1, .3, '#5a9a62']].forEach(([x, y, z, r, c]) => add(sph(r, 16), c, x, y, z, leaves));
const blooms = [[.27, .5, .17], [-.22, .72, .14], [.05, .84, -.17], [.32, .38, -.2], [-.33, .42, -.05], [.1, .62, .3]].map(([x, y, z]) => { const b = add(sph(0.07, 8), '#ff7aa8', x, y, z, leaves, false); b.visible = false; return b; });
cols0.push({x: PLX, z: PLZ, r: 0.42});
// Plattenspieler mit Plattenkiste
const RX = 5.55, RZ2 = 2.95;
add(box(0.62, 0.6, 0.5), '#6b4528', RX, 0.3, RZ2, inG);
add(box(0.5, 0.1, 0.4), '#3a2414', RX, 0.65, RZ2, inG);
const platter = new THREE.Group(); platter.position.set(RX - 0.05, 0.71, RZ2); inG.add(platter);
add(cyl(0.16, 0.16, 0.02, 24), '#1c1c20', 0, 0, 0, platter, false); add(cyl(0.05, 0.05, 0.022, 16), '#d9652f', 0, 0, 0, platter, false); add(box(0.02, 0.023, 0.12), '#f2e6d0', 0.08, 0, 0, platter, false);
link([RX + 0.18, 0.74, RZ2 - 0.13], [RX + 0.05, 0.73, RZ2 + 0.05], 0.008, '#c9cfd6', inG);
add(box(0.42, 0.3, 0.4), '#8a5a36', RX - 0.6, 0.15, RZ2, inG);
['#d9652f', '#4a90d9', '#ffd43b', '#3f8f5a', '#8a63c9'].forEach((col, i) => add(box(0.012, 0.3, 0.34), col, RX - 0.72 + i * 0.05, 0.3, RZ2, inG, false));
cols0.push({x0: RX - 0.84, x1: RX + 0.32, z0: RZ2 - 0.27, z1: RZ2 + 0.27});
const drops = Array.from({length: 16}, () => ({m: add(sph(0.025, 6), new THREE.MeshBasicMaterial({color: 0x7fc4ff}), 0, -5, 0, inG, false), v: new THREE.Vector3(), life: 0}));
const matCanvas = canvasOnly(128, 64, (g, w, h) => { g.fillStyle = '#5a2a22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a36a'; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#e8d2a8'; g.font = '800 20px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Moin', w / 2, h / 2 + 1); });
add(new THREE.PlaneGeometry(1.6, 0.8), texMat(texFrom(matCanvas)), 0, 0.012, 4.25, inG, false).rotation.x = -Math.PI / 2;
const yarnCanvas = canvasOnly(128, 64, (g, w, h) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8e2a20'; g.lineWidth = 2; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, i * 4); g.lineTo(w, i * 4 + 20); g.stroke(); } });
const BR = 0.3;
const ball = add(sph(BR, 24), texMat(texFrom(yarnCanvas)), -0.8, BR, 2.6, inG);
const bv = {x: 0, z: 0}, bp = {x: -0.8, z: 2.6};

/* ---------- Wendeltreppe (vorne rechts) ---------- */
const Y2 = 4.32, SP = {cx: 4.75, cz: -3.7, r: 0.72, rOut: 1.25, a0: -Math.PI / 2, sweep: Math.PI * 2 * 15 / 16, n: 16};
const stepH = Y2 / SP.n, SPD = SP.sweep / SP.n, spEnd = SP.a0 + SP.sweep + 0.12;
const spPos = u => { const a = SP.a0 + u * SP.sweep; return {x: SP.cx + Math.sin(a) * SP.r, z: SP.cz + Math.cos(a) * SP.r, a}; };
const SP_E = {x: SP.cx + Math.sin(SP.a0) * 1.75, z: SP.cz + Math.cos(SP.a0) * 1.75};
const SP_X = {x: SP.cx + Math.sin(spEnd) * 1.75, z: SP.cz + Math.cos(spEnd) * 1.75};
for (let i = 0; i < SP.n; i++) {
  add(new THREE.CylinderGeometry(SP.rOut, SP.rOut, 0.08, 6, 1, false, SP.a0 + i * SPD, SPD * 1.03), i % 2 ? '#7a4c2c' : '#8a5a36', SP.cx, (i + 1) * stepH - 0.04, SP.cz, inG);
  const pa = SP.a0 + (i + 0.5) * SPD, px = SP.cx + Math.sin(pa) * (SP.rOut - 0.06), pz = SP.cz + Math.cos(pa) * (SP.rOut - 0.06);
  add(cyl(0.022, 0.022, 0.9, 6), '#2b2b2e', px, (i + 1) * stepH + 0.45, pz, inG, false);
  if (i) { const qa = SP.a0 + (i - 0.5) * SPD; link([SP.cx + Math.sin(qa) * (SP.rOut - 0.06), i * stepH + 0.9, SP.cz + Math.cos(qa) * (SP.rOut - 0.06)], [px, (i + 1) * stepH + 0.9, pz], 0.03, '#6b4528', inG); }
}
add(cyl(0.12, 0.12, Y2 + 1.0, 12), '#2b2b2e', SP.cx, (Y2 + 1.0) / 2, SP.cz, inG);
add(cyl(0.3, 0.32, 0.06, 16), '#2b2b2e', SP.cx, 0.03, SP.cz, inG, false);
cols0.push({x: SP.cx, z: SP.cz, r: 1.3});
// Bauernschrank rechts an der Wand
add(box(0.62, 2.3, 1.5), '#6b4528', 5.68, 1.15, 1.6, inG);
add(box(0.04, 2.0, 0.02), '#4a2f1c', 5.36, 1.2, 1.6, inG, false);
[1.45, 1.75].forEach(z => add(sph(0.04, 8), '#d9b46a', 5.35, 1.25, z, inG, false));
add(box(0.66, 0.12, 1.56), '#4a2f1c', 5.68, 2.36, 1.6, inG);
cols0.push({x0: 5.35, x1: 6, z0: 0.82, z1: 2.38});
const ballCols = cols0;
const groundIn = (x, z, y) => y > Y2 - 0.6 ? Y2 : 0;

/* ---------- Dachgeschoss ---------- */
const up = new THREE.Group(); up.position.y = Y2; up.visible = false; interior.add(up);
const cols1 = [];
const KNEE = 1.8, RZ = 1.0, RH = 5.4, SK = (RH - KNEE) / (RZ + 5);
const slopeY = z => KNEE + (z + 5) * SK;
const SA = Math.atan2(RH - KNEE, RZ + 5), SL = Math.hypot(RH - KNEE, RZ + 5);
const slab = (x0, x1, z0, z1) => {
  const w = x1 - x0, d = z1 - z0;
  const m = new THREE.Mesh(box(w, 0.32, d), [edge, edge, texMat(texFrom(upFloorCanvas, w / 4, d / 4, x0 / 4, z0 / 4)), M('#3a2414'), M('#3a2414'), edge]);
  m.position.set((x0 + x1) / 2, -0.16, (z0 + z1) / 2); m.receiveShadow = true; up.add(m);
};
slab(-6.3, 3.4, -5.3, 5); slab(3.4, 6.3, -2.35, 5);
wallPiece(-6.3, 6.3, 0, KNEE, -5.15, up);
function gable(sx) {
  const sh = new THREE.Shape();
  [[-5.3, 0], [5, 0], [5, RH - (5 - RZ) * SK], [RZ, RH], [-5.3, slopeY(-5.3)]].forEach(([z, y], i) => { const X = sx < 0 ? -z : z; if (i) sh.lineTo(X, y); else sh.moveTo(X, y); });
  const m = add(new THREE.ShapeGeometry(sh), texMat(texFrom(logCanvas, 1 / 3, 1 / 1.28)), sx * 6.0, 0, 0, up, false);
  m.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
}
gable(-1); gable(1);
// Dachschräge mit Dachfenster
const slopeG = new THREE.Group(); slopeG.position.set(0, KNEE, -5); slopeG.rotation.x = -SA; up.add(slopeG);
function slopePiece(x0, x1, s0, s1) {
  const w = x1 - x0, l = s1 - s0;
  add(new THREE.PlaneGeometry(w, l), texMat(texFrom(boardCanvas, w / 1.6, l / 2.5)), (x0 + x1) / 2, -0.02, (s0 + s1) / 2, slopeG, false).rotation.x = Math.PI / 2;
}
const RW0 = 0.5, RW1 = 2.7, RS0 = 2.2, RS1 = 3.6;
slopePiece(-6.3, RW0, 0, SL); slopePiece(RW1, 6.3, 0, SL); slopePiece(RW0, RW1, 0, RS0); slopePiece(RW0, RW1, RS1, SL);
add(box(RW1 - RW0 + 0.24, 0.12, 0.12), fr, (RW0 + RW1) / 2, -0.06, RS0, slopeG); add(box(RW1 - RW0 + 0.24, 0.12, 0.12), fr, (RW0 + RW1) / 2, -0.06, RS1, slopeG);
add(box(0.12, 0.12, RS1 - RS0), fr, RW0, -0.06, (RS0 + RS1) / 2, slopeG); add(box(0.12, 0.12, RS1 - RS0), fr, RW1, -0.06, (RS0 + RS1) / 2, slopeG);
add(box(0.06, 0.08, RS1 - RS0), fr, (RW0 + RW1) / 2, -0.05, (RS0 + RS1) / 2, slopeG);
[-6.05, -3, 0, 3, 6.05].forEach(x => add(box(0.16, 0.2, SL + 0.3), '#5e3c22', x, -0.12, SL / 2, slopeG));
add(box(W + 0.6, 0.3, 0.3), '#4a2f1c', 0, RH - 0.1, RZ, up);
const landTex2 = texFrom(landCanvas, 0.5, 0.42, 0.25, 0.32); landTex2.wrapS = landTex2.wrapT = THREE.ClampToEdgeWrapping; landTexs.push(landTex2);
add(new THREE.PlaneGeometry(5, 1.7), new THREE.MeshBasicMaterial({map: landTex2}), 1.6, 2.65, -5.9, up, false);
add(new THREE.PlaneGeometry(5, 1.7), rainMat, 1.6, 2.65, -5.85, up, false);
// Boulderwand an der Schräge
const BX = -2.6, BTH = 0.61, BL = 4.0;
add(box(3.8, 0.3, 0.3), '#3a2414', BX, 0.15, -4.45, up);
const board = new THREE.Group(); board.position.set(BX, 0.3, -4.3); board.rotation.x = BTH; up.add(board);
add(box(3.6, BL, 0.1), '#e2c79a', 0, BL / 2, 0, board);
const dotG = sph(0.018, 6);
for (let i = 0; i < 10; i++) for (let j = 0; j < 12; j++) add(dotG, '#6b5a48', -1.58 + i * 0.35, 0.25 + j * 0.31, 0.055, board, false);
const holdCols = ['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c', '#cc5de8', '#ff922b', '#f8f9fa', '#343a40'];
for (let i = 0; i < 46; i++) {
  const m = add(sph(1, 10), holdCols[i % holdCols.length], -1.7 + Math.random() * 3.4, 0.2 + Math.random() * (BL - 0.4), 0.06, board);
  m.scale.set(0.05 + Math.random() * 0.07, 0.04 + Math.random() * 0.06, 0.045); m.rotation.z = Math.random() * 3;
}
[[-0.9, 0.45, 0x3ddc84], [-0.5, 0.5, 0x3ddc84], [-0.6, 1.2, 0x4dabf7], [-0.1, 1.7, 0x4dabf7], [0.3, 2.3, 0x4dabf7], [0.1, 2.9, 0x4dabf7], [0.5, 3.5, 0xff4fd8], [0.9, 3.6, 0xff4fd8]]
  .forEach(([x, y, c]) => {
    add(sph(1, 10), '#f8f9fa', x, y, 0.06, board).scale.set(0.07, 0.06, 0.05);
    add(new THREE.TorusGeometry(0.1, 0.014, 6, 20), new THREE.MeshBasicMaterial({color: c}), x, y, 0.07, board, false);
  });
add(box(4.0, 0.08, 2.3), '#2f3a4a', BX, 0.04, -3.1, up, false);
add(cyl(0.15, 0.13, 0.26, 16), '#f8f9fa', 0.2, 0.13, -4.5, up);
cols1.push({x0: -4.5, x1: -0.7, z0: -5, z1: -4.2}, {x: 0.2, z: -4.5, r: 0.2});
// Pole-Stange in der Mitte
const PX = 0.4, PZ = 0.2, PH = slopeY(PZ);
add(cyl(0.05, 0.05, PH, 16), new THREE.MeshPhongMaterial({color: '#e9edf2', specular: '#ffffff', shininess: 90}), PX, PH / 2, PZ, up);
add(cyl(0.28, 0.3, 0.05, 24), '#c9cfd6', PX, 0.025, PZ, up);
cols1.push({x: PX, z: PZ, r: 0.12});
add(box(0.7, 0.02, 1.8), '#7fb8a4', -1.1, 0.01, 1.8, up, false).rotation.y = 0.25;
// Bett rechts unter der Schräge (etwas weiter vorne, hinten ist jetzt die Treppe)
const BZ = -0.375;
add(box(1.75, 0.35, 2.25), '#6b4528', 4.95, 0.175, BZ, up);
add(box(1.75, 0.75, 0.08), '#5e3c22', 4.95, 0.375, BZ - 1.15, up);
add(box(1.62, 0.22, 2.12), '#fbf6ee', 4.95, 0.46, BZ, up);
add(box(1.66, 0.1, 1.4), plaid, 4.95, 0.6, BZ + 0.43, up);
[4.55, 5.35].forEach(x => add(box(0.62, 0.16, 0.42), '#f2e6d0', x, 0.66, BZ - 0.77, up));
add(box(0.5, 0.45, 0.45), '#8a5a36', 3.8, 0.225, BZ - 0.75, up);
add(cyl(0.07, 0.07, 0.14, 12), '#fff6e0', 3.8, 0.52, BZ - 0.75, up, false);
const duvet = add(sph(1, 22), plaid, 4.95, 0.95, BZ + 0.45, up); duvet.scale.set(0.78, 0.4, 0.9); duvet.visible = false;
const zCanvas = canvasOnly(64, 64, (g) => { g.fillStyle = '#ffffff'; g.strokeStyle = '#5a7db0'; g.lineWidth = 6; g.font = '800 48px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText('Z', 32, 34); g.fillText('Z', 32, 34); });
const zMat = new THREE.SpriteMaterial({map: new THREE.CanvasTexture(zCanvas), transparent: true, depthWrite: false});
const zzz = [0, 1, 2].map(i => { const s = new THREE.Sprite(zMat.clone()); s.visible = false; up.add(s); return {s, t: i / 3}; });
const bedLight = new THREE.PointLight(0xffc27a, 0.6, 4, 2); bedLight.position.set(3.8, 0.9, BZ - 0.45); up.add(bedLight);
cols1.push({x0: 4.05, x1: 5.9, z0: BZ - 1.2, z1: BZ + 1.15}, {x0: 3.5, x1: 4.1, z0: BZ - 1.0, z1: BZ - 0.5});
// grünes Gravelbike an der Kniestockwand
const bike = new THREE.Group(); bike.position.set(1.3, 0, -4.72); bike.rotation.x = -0.1; up.add(bike);
const bc = '#3f8f5a';
[-0.55, 0.55].forEach(x => {
  const wg = new THREE.Group(); wg.position.set(x, 0.37, 0); wg.name = 'wheel'; bike.add(wg);
  add(new THREE.TorusGeometry(0.34, 0.035, 8, 32), '#2b2b2b', 0, 0, 0, wg);
  add(new THREE.TorusGeometry(0.3, 0.012, 6, 32), '#c8a36a', 0, 0, 0.01, wg, false);
  add(cyl(0.04, 0.04, 0.08, 10), '#8a8a8a', 0, 0, 0, wg, false).rotation.x = Math.PI / 2;
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; link([0, 0, 0], [Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0], 0.004, '#b0b0b0', wg); }
});
const BP = {R: [-0.55, 0.37, 0], F: [0.55, 0.37, 0], B: [-0.05, 0.33, 0], S: [-0.2, 0.86, 0], H: [0.36, 0.88, 0], Hb: [0.42, 0.7, 0]};
[['B', 'S'], ['S', 'H'], ['B', 'Hb'], ['Hb', 'H'], ['S', 'R'], ['B', 'R'], ['Hb', 'F']].forEach(([a, b]) => link(BP[a], BP[b], 0.026, bc, bike));
link(BP.S, [-0.24, 0.98, 0], 0.016, '#2b2b2b', bike); add(box(0.26, 0.05, 0.1), '#2b2b2b', -0.26, 1.0, 0, bike);
link(BP.H, [0.42, 0.96, 0], 0.018, '#2b2b2b', bike);
add(cyl(0.016, 0.016, 0.42, 8), '#2b2b2b', 0.44, 0.96, 0, bike).rotation.x = Math.PI / 2;
[-0.2, 0.2].forEach(z => add(arc(0.08, 0.016), '#2b2b2b', 0.5, 0.88, z, bike).rotation.z = -Math.PI / 2);
add(new THREE.TorusGeometry(0.1, 0.012, 6, 20), '#9a9a9a', -0.05, 0.33, 0.04, bike, false);
cols1.push({x0: 0.6, x1: 2.0, z0: -5, z1: -4.4});
// Spiegel, Sitzsack, Pflanze
const mirTex = canvasOnly(128, 160, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#eef7fb'); gr.addColorStop(1, '#b9d3df'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.moveTo(20, 0); g.lineTo(50, 0); g.lineTo(0, 70); g.lineTo(0, 30); g.fill();
});
add(box(0.06, 2.4, 1.9), '#6b4528', -5.95, 1.5, 1.6, up, false);
add(new THREE.PlaneGeometry(1.7, 2.2), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(mirTex)}), -5.91, 1.5, 1.6, up, false).rotation.y = Math.PI / 2;
add(sph(0.6, 24), '#c0703a', -4.5, 0.3, 3.4, up).scale.set(1, 0.6, 1);
cols1.push({x: -4.5, z: 3.4, r: 0.6});
add(cyl(0.25, 0.2, 0.42), '#b0643e', -5.4, 0.21, -0.6, up);
[[0, .7, 0, .32, '#4f8f5a'], [.15, .95, -.05, .24, '#3f7f4c'], [-.15, .9, .08, .26, '#5a9a62']].forEach(([x, y, z, r, c]) => add(sph(r, 16), c, -5.4 + x, y, -0.6 + z, up));
cols1.push({x: -5.4, z: -0.6, r: 0.35});
// Lichterkette am Firstbalken
const bulbCols = [0xffd43b, 0xff8fa3, 0x69db7c, 0x4dabf7, 0xff922b];
let prevB = null;
for (let i = 0; i <= 22; i++) {
  const x = -5.7 + i * 0.518, y = RH - 0.3 - Math.sin((i % 5) / 5 * Math.PI) * 0.2, p = [x, y, RZ];
  add(sph(0.05, 8), new THREE.MeshBasicMaterial({color: bulbCols[i % 5]}), x, y - 0.05, RZ, up, false);
  if (prevB) link(prevB, p, 0.006, '#2b2b2b', up); prevB = p;
}
const upLight = new THREE.PointLight(0xffd6a8, 0.6, 12, 2); upLight.position.set(0, 3.2, -1.5); up.add(upLight);
// Geländer um das runde Treppenloch
let prevR = null;
for (let a = spEnd + 0.5; a <= spEnd + Math.PI * 2 - 0.5 + 0.01; a += 0.36) {
  const x = SP.cx + Math.sin(a) * 1.36, z = SP.cz + Math.cos(a) * 1.36;
  if (x > 5.95 || z < -4.95) { prevR = null; continue; }
  add(cyl(0.03, 0.03, 1, 8), '#4a2f1c', x, 0.5, z, up);
  if (prevR) link(prevR, [x, 1, z], 0.04, '#6b4528', up); prevR = [x, 1, z];
}
cols1.push({x: SP.cx, z: SP.cz, r: 1.3});
// Tür mit Zahlenschloss am Ausgang der Wendeltreppe
const doorF = new THREE.Group(); doorF.position.set(SP.cx + Math.sin(spEnd) * 1.38, 0, SP.cz + Math.cos(spEnd) * 1.38); doorF.rotation.y = spEnd; up.add(doorF);
add(box(0.1, 2.3, 0.12), '#4a2f1c', -0.6, 1.15, 0, doorF); add(box(0.1, 2.3, 0.12), '#4a2f1c', 0.6, 1.15, 0, doorF);
add(box(1.3, 0.12, 0.12), '#4a2f1c', 0, 2.3, 0, doorF);
const doorP = new THREE.Group(); doorP.position.set(-0.55, 0, 0); doorF.add(doorP);
add(box(1.1, 2.2, 0.07), '#7a4c2c', 0.55, 1.1, 0, doorP);
add(new THREE.TorusGeometry(0.1, 0.02, 6, 16), '#3a2414', 0.55, 1.6, -0.04, doorP, false);
add(sph(0.04, 10), '#d9b46a', 1.0, 1.1, -0.06, doorP);
add(box(0.12, 0.2, 0.04), '#2f2f3a', -0.6, 1.3, -0.08, doorF, false);
const led = add(sph(0.025, 8), new THREE.MeshBasicMaterial({color: 0xff3b3b}), -0.6, 1.43, -0.1, doorF, false);
const signTex = canvasTex(256, 64, (g, w, h) => {
  g.fillStyle = '#f2e6d0'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a2a20'; g.font = '800 34px Nunito, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Hobby Room', w / 2, h / 2 + 2);
});
add(new THREE.PlaneGeometry(0.9, 0.24), new THREE.MeshBasicMaterial({map: signTex}), 0.55, 1.95, -0.045, doorP, false).rotation.y = Math.PI;

/* ---------- Fernseher: Video oder Platzhalter ---------- */
const sandboxed = /claude|anthropic/i.test(location.hostname);
const tvVideo = !!VIDEO_ID && !sandboxed;
let tvCanvas = null, tvTex = null, tvT = 0;
const cssRoot = $('#css3d'); let cssCam = null, cssObj = null, tvAnchor = null;
if (tvVideo) {
  tvScreen.material = new THREE.MeshBasicMaterial({color: 0x000000, opacity: 0, transparent: false, blending: THREE.NoBlending});
  cssCam = document.createElement('div'); cssCam.style.cssText = 'position:absolute;left:0;top:0;transform-style:preserve-3d;pointer-events:none';
  cssRoot.appendChild(cssCam);
  cssObj = document.createElement('iframe');
  cssObj.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(VIDEO_ID)}?autoplay=1&mute=1&loop=1&playlist=${encodeURIComponent(VIDEO_ID)}&controls=0&modestbranding=1&playsinline=1&rel=0`;
  cssObj.allow = 'autoplay; encrypted-media; picture-in-picture'; cssObj.title = 'Video on the TV'; cssObj.tabIndex = -1;
  cssObj.style.cssText = 'position:absolute;left:0;top:0;width:1280px;height:720px;border:0;pointer-events:none;background:#000';
  cssCam.appendChild(cssObj);
  tvAnchor = new THREE.Object3D(); tvAnchor.position.set(-5.885, 1.8, 1.0); tvAnchor.rotation.y = Math.PI / 2; tvAnchor.scale.setScalar(1.8 / 1280); inG.add(tvAnchor);
} else {
  tvCanvas = canvasOnly(256, 144, () => {});
  tvTex = new THREE.CanvasTexture(tvCanvas); tvScreen.material = new THREE.MeshBasicMaterial({map: tvTex});
}
function drawTV(t) {
  const g = tvCanvas.getContext('2d'), w = 256, h = 144;
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2c3e66'); gr.addColorStop(1, '#6a4a7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(255,${180 + i * 25},${150 + i * 30},.18)`; g.beginPath(); g.arc(128 + Math.sin(t * 0.4 + i * 2) * 70, 72 + Math.cos(t * 0.3 + i) * 30, 40 + i * 10, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; g.font = '700 15px Nunito, sans-serif'; g.textAlign = 'center';
  g.fillText(VIDEO_ID ? 'Your video plays on your website' : 'Your video will play here soon', w / 2, h / 2 + 5);
  tvTex.needsUpdate = true;
}
const ep = v => Math.abs(v) < 1e-10 ? 0 : v;
function renderCSS() {
  if (!cssCam) return;
  const show = place === 'in' && !up.visible; cssObj.style.display = show ? '' : 'none'; if (!show) return;
  const w = host.clientWidth, h = host.clientHeight, fov = camera.projectionMatrix.elements[5] * h / 2;
  cssRoot.style.perspective = fov + 'px';
  const e = camera.matrixWorldInverse.elements;
  cssCam.style.width = w + 'px'; cssCam.style.height = h + 'px';
  cssCam.style.transform = `translateZ(${fov}px) matrix3d(${ep(e[0])},${ep(-e[1])},${ep(e[2])},${ep(e[3])},${ep(e[4])},${ep(-e[5])},${ep(e[6])},${ep(e[7])},${ep(e[8])},${ep(-e[9])},${ep(e[10])},${ep(e[11])},${ep(e[12])},${ep(-e[13])},${ep(e[14])},${ep(e[15])}) translate(${w / 2}px,${h / 2}px)`;
  tvAnchor.updateMatrixWorld(); const o = tvAnchor.matrixWorld.elements;
  cssObj.style.transform = `translate(-50%,-50%) matrix3d(${ep(o[0])},${ep(o[1])},${ep(o[2])},${ep(o[3])},${ep(-o[4])},${ep(-o[5])},${ep(-o[6])},${ep(-o[7])},${ep(o[8])},${ep(o[9])},${ep(o[10])},${ep(o[11])},${ep(o[12])},${ep(o[13])},${ep(o[14])},${ep(o[15])})`;
}
