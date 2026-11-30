
/* =====================================================================
   HAMBURG: Hafen, Elbe, Kräne, Schiffe, Konzerthaus, Speicherstadt,
   Michel, Leuchtturm, Fischbrötchen bei Hein, Möwen, Landebahn
   ===================================================================== */
const BOAT_X = -28.3;
const HHB = {x0: -57, x1: 97.5, z0: -2.75, z1: 9.5};
const hhCols = [];
const HW_Y = -0.7;
const cobble = texMat(texFrom(canvasOnly(128, 128, (g, w, h) => { g.fillStyle = '#9a948a'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ['#a8a296', '#8f897e', '#b0aa9e', '#99938a'][(x * 3 + y * 5) % 4]; g.beginPath(); g.roundRect ? g.roundRect(x * 16 + 1 + (y % 2) * 8, y * 16 + 1, 14, 14, 4) : g.rect(x * 16 + 1, y * 16 + 1, 14, 14); g.fill(); } }), 80, 7));
add(box(170, 1, 17), cobble, 20, -0.5, 5.3, hhG).receiveShadow = true;
const hhGrass = add(box(900, 1, 160), '#6f9a55', 0, -0.55, 77, hhG); hhGrass.receiveShadow = true;
add(box(50, 0.02, 7), '#7fae5a', 73, 0.01, 6.2, hhG, false);
add(box(170, 1.2, 0.6), texMat(texFrom(stoneCanvas, 40, 1)), 20, -0.45, -0.9 - 2.1, hhG);
const elbeMat = new THREE.MeshToonMaterial({color: '#5f8fa8', gradientMap: grad});
const elbe = add(new THREE.PlaneGeometry(900, 40), elbeMat, 0, HW_Y, -23, hhG, false); elbe.rotation.x = -Math.PI / 2;
const farBank = add(box(900, 1, 300), '#8a9a7a', 0, -0.4, -193, hhG, false); farBank.receiveShadow = true;
add(box(900, 0.02, 30), '#9a9690', 0, 0.11, -58, hhG, false);
const waveRings = [];
for (let i = 0; i < 26; i++) { const m = add(new THREE.RingGeometry(0.4, 0.5, 12, 1, 0, Math.PI), new THREE.MeshBasicMaterial({color: 0xdfeef6, transparent: true, opacity: 0.35, side: THREE.DoubleSide}), -60 + rnd() * 160, HW_Y + 0.02, -5 - rnd() * 32, hhG, false); m.rotation.x = -Math.PI / 2; waveRings.push({m, ph: rnd() * 6}); }
// Geländer und Poller an der Kaimauer
for (let x = -88.5; x <= 97; x += 2.5) { if (x > -79.6 && x < -72.4) continue; add(cyl(0.05, 0.05, 1.0, 6), '#2b3a4a', x, 0.5, -2.95, hhG, false); if (x < 97 && !(x + 2.5 > 13.4 && x < 16.6) && !(x + 2.5 > -79.6 && x < -72.4)) link([x, 0.95, -2.95], [x + 2.5, 0.95, -2.95], 0.025, '#2b3a4a', hhG); }
for (let x = -50; x <= 95; x += 9) { add(cyl(0.16, 0.2, 0.45, 12), '#2b2b30', x, 0.22, -2.55, hhG); add(cyl(0.22, 0.22, 0.08, 12), '#2b2b30', x, 0.47, -2.55, hhG); hhCols.push({x, z: -2.55, r: 0.25}); }
// Laternen und Bänke
const hhLamps = [];
for (let x = -45; x <= 45; x += 15) { add(cyl(0.06, 0.08, 3.4, 8), '#2b3a4a', x, 1.7, 2.2, hhG); const l = add(sph(0.2, 10), lampOut, x, 3.5, 2.2, hhG, false); add(cyl(0.25, 0.1, 0.15, 10), '#2b3a4a', x, 3.68, 2.2, hhG, false); hhCols.push({x, z: 2.2, r: 0.12}); }
[[-26, 2.3], [12, 2.3], [36, 2.3]].forEach(([x, z]) => { const b = bench(0, 0, 0); outG.remove(b); b.position.set(x, 0, z); b.rotation.y = Math.PI; hhG.add(b); hhCols.push({x0: x - 0.85, x1: x + 0.85, z0: z - 0.3, z1: z + 0.3}); });
const hhLights = [-30, 0, 30].map(x => { const l = new THREE.PointLight(0xffc27a, 0, 12, 2); l.position.set(x, 3.2, 2.4); hhG.add(l); return l; });

/* ---------- Landungsbrücken-Halle mit Türmen ---------- */
const sand = '#d8c8a8', copper = '#5f9f8a';
{
  const x0 = -24, x1 = 2, g = new THREE.Group(); hhG.add(g);
  for (let x = x0; x <= x1; x += 2.6) { add(box(0.35, 3.2, 0.35), sand, x, 1.6, -2.3, g); hhCols.push({x, z: -2.3, r: 0.3}); }
  add(box(x1 - x0 + 0.8, 0.4, 1.4), sand, (x0 + x1) / 2, 3.35, -2.3, g);
  const rf = add(box(x1 - x0 + 1.2, 0.2, 2.2), copper, (x0 + x1) / 2, 3.8, -2.6, g); rf.rotation.x = 0.35;
  [x0 - 1.4, x1 + 1.4].forEach((x, k) => {
    add(box(2.4, 7, 2.4), sand, x, 3.5, -2.6, g); add(box(2.6, 0.3, 2.6), '#c9b898', x, 7.1, -2.6, g);
    add(new THREE.SphereGeometry(1.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(copper), x, 7.25, -2.6, g); add(cyl(0.05, 0.05, 1.2, 6), copper, x, 8.8, -2.6, g);
    if (!k) { add(cyl(0.6, 0.6, 0.08, 20), '#f6efe2', x, 5.6, -1.38, g, false).rotation.x = Math.PI / 2; add(box(0.05, 0.45, 0.02), '#2b2b2e', x, 5.7, -1.32, g, false); add(box(0.32, 0.05, 0.02), '#2b2b2e', x + 0.1, 5.6, -1.32, g, false); }
    hhCols.push({x0: x - 1.25, x1: x + 1.25, z0: -3.9, z1: -1.35});
  });
  add(new THREE.PlaneGeometry(6, 0.6), sign('LANDING STAGES', 640, 64, '#f6efe2', '#2f4a3a', 40), (x0 + x1) / 2, 3.35, -1.58, g, false);
  // Pontons auf dem Wasser
  add(box(28, 0.5, 3.2), '#6b6a66', (x0 + x1) / 2, HW_Y + 0.2, -6.6, g); add(box(28, 0.08, 3.0), '#8a5a36', (x0 + x1) / 2, HW_Y + 0.48, -6.6, g, false);
  [-18, -6].forEach(x => { const r = add(box(1.4, 0.1, 3.2), '#8a8a8a', x, -0.1, -4.6, g); r.rotation.x = -0.25; });
}
/* ---------- Speicherstadt links ---------- */
const brick = texMat(texFrom(canvasOnly(128, 128, (g, w, h) => { g.fillStyle = '#7a3a28'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ['#9a4a32', '#a5553a', '#8a4430'][(x + y * 3) % 3]; g.fillRect(x * 16 + (y % 2) * 8 + 1, y * 8 + 1, 14, 6); } }), 4, 3));
function warehouse(x, z, w, d, h) {
  const g = new THREE.Group(); g.position.set(x, 0, z); hhG.add(g);
  add(box(w, 1.2, d), '#6b6a66', 0, HW_Y + 0.2, 0, g);
  add(box(w, h, d), brick, 0, h / 2 + 0.3, 0, g);
  const n = Math.floor(w / 1.6);
  for (let i = 0; i < n; i++) for (let k = 0; k < Math.floor(h / 1.8); k++) { const wx = -w / 2 + 0.8 + i * (w - 1.6) / Math.max(1, n - 1); add(box(0.6, 0.9, 0.06), '#2a3a4a', wx, 1.6 + k * 1.8, d / 2 + 0.01, g, false); add(box(0.7, 0.08, 0.08), '#f2e6d0', wx, 2.1 + k * 1.8, d / 2 + 0.03, g, false); }
  for (let i = 0; i < 3; i++) { const gx = -w / 2 + w * (i + 0.5) / 3, sh = new THREE.Shape(); sh.moveTo(-1.4, 0); sh.lineTo(1.4, 0); sh.lineTo(0, 2.2); sh.closePath(); add(new THREE.ExtrudeGeometry(sh, {depth: 0.3, bevelEnabled: false}), brick, gx, h + 0.3, d / 2 - 0.3, g); add(box(0.5, 0.7, 0.08), '#2a3a4a', gx, h + 1.1, d / 2 + 0.02, g, false); }
  const r = add(box(w + 0.3, 0.3, d * 0.6), copper, 0, h + 1.2, -d * 0.12, g); r.rotation.x = -0.35;
  add(box(0.3, h * 0.7, 0.3), '#3a3a3e', w / 2 - 0.6, h * 0.55, d / 2 + 0.25, g, false); add(box(1.2, 0.2, 0.2), '#3a3a3e', w / 2 - 0.6, h + 0.2, d / 2 + 0.5, g, false);
  return g;
}
warehouse(-52, -9, 11, 9, 7); warehouse(-38, -9, 9, 9, 6.2); warehouse(-52, -20, 11, 9, 8); warehouse(-38, -19, 9, 8, 7);
{ add(box(4, 0.3, 3), '#8a4430', -45, 0.2, -4.5, hhG); for (let i = 0; i < 6; i++) add(cyl(0.06, 0.06, 0.9, 6), '#2b3a4a', -46.8 + i * 0.7, 0.75, -3.1, hhG, false); }
/* ---------- Michel ---------- */
{
  const x = -66, z = -62, g = new THREE.Group(); g.position.set(x, 0, z); hhG.add(g);
  add(box(14, 10, 12), brick, 0, 5, 0, g); const rf = add(box(14.4, 0.4, 7), copper, 0, 12, 1.8, g); rf.rotation.x = -0.55; const rb = add(box(14.4, 0.4, 7), copper, 0, 12, -1.8, g); rb.rotation.x = 0.55;
  add(box(4.4, 18, 4.4), brick, 0, 13, 6, g); add(box(4.8, 0.5, 4.8), '#c9b898', 0, 22.2, 6, g);
  add(cyl(2.0, 2.2, 3.5, 8), copper, 0, 24.2, 6, g); add(cyl(1.3, 1.6, 2.6, 8), copper, 0, 27.2, 6, g); add(new THREE.ConeGeometry(1.0, 6, 8), M(copper), 0, 31.5, 6, g); add(sph(0.3, 8), '#d9b46a', 0, 34.6, 6, g);
  [0, 1, 2, 3].forEach(k => { const c = add(cyl(1.0, 1.0, 0.1, 20), '#f6efe2', Math.sin(k * Math.PI / 2) * 2.25, 19.5, 6 + Math.cos(k * Math.PI / 2) * 2.25, g, false); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.y = k * Math.PI / 2; });
}
/* ---------- Konzerthaus auf der Spitze rechts ---------- */
const glassCanvas = canvasOnly(256, 128, (g, w, h) => { g.fillStyle = '#bcd8ea'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 3 ? '#d8ecf6' : '#a8c8e0'; g.fillRect(x * 16 + 1, y * 16 + 1, 14, 14); } g.fillStyle = 'rgba(40,60,80,.35)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(14 + i * 28, 64, 8, 22, 0, 0, 7); g.fill(); } });
const concertGlass = texMat(texFrom(glassCanvas, 3, 1)), concertNight = new THREE.MeshToonMaterial({map: texFrom(glassCanvas, 3, 1), gradientMap: grad, emissive: '#ffcf7a', emissiveIntensity: 0});
concertNight.emissiveMap = concertNight.map;
{
  const x = 40, z = -14, g = new THREE.Group(); g.position.set(x, 0, z); hhG.add(g);
  add(box(18, 1.4, 14), '#6b6a66', 0, HW_Y + 0.3, 0, g);
  add(box(14, 6, 10), brick, 0, 3.2, 0, g);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) add(box(0.5, 0.6, 0.06), '#2a3a4a', -6 + i * 1.5, 1.4 + k * 1.7, 5.02, g, false);
  const glassBox = add(box(14.2, 7, 10.2), concertNight, 0, 9.7, 0, g);
  const roofGeo = new THREE.PlaneGeometry(14.4, 10.4, 28, 20); roofGeo.rotateX(-Math.PI / 2);
  const rp = roofGeo.attributes.position; for (let i = 0; i < rp.count; i++) { const rx = rp.getX(i), rz = rp.getZ(i); rp.setY(i, Math.max(0, Math.sin((rx + 7.2) / 14.4 * Math.PI * 2.5) * 1.6 + 0.6) * Math.cos(rz / 10.4 * Math.PI * 0.8) + 0.2); } roofGeo.computeVertexNormals();
  add(roofGeo, new THREE.MeshToonMaterial({color: '#f2f6f8', gradientMap: grad, side: THREE.DoubleSide}), 0, 13.2, 0, g);
  add(box(16, 0.2, 2), '#6b6a66', 0, 0.1, 9.5, g); hhCols.push({x0: x - 9, x1: x + 9, z0: -21, z1: -3.1});
}
/* ---------- Leuchtturm ---------- */
const LHT = {x: 24, z: -6.5};
const beamMat = new THREE.MeshBasicMaterial({color: 0xfff3b0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide});
let lhBeam, lhLamp;
{
  const g = new THREE.Group(); g.position.set(LHT.x, 0, LHT.z); hhG.add(g);
  add(cyl(1.8, 2.1, 1.4, 16), '#8a8478', 0, HW_Y + 0.4, 0, g);
  for (let i = 0; i < 5; i++) add(cyl(0.95 - i * 0.08, 1.03 - i * 0.08, 1.4, 16), i % 2 ? '#ffffff' : '#d63a32', 0, 0.75 + i * 1.4, 0, g);
  add(cyl(0.95, 0.95, 0.12, 16), '#2b2b30', 0, 7.8, 0, g); lhLamp = add(cyl(0.55, 0.55, 0.9, 12), new THREE.MeshToonMaterial({color: '#fff6d0', emissive: '#ffd060', emissiveIntensity: 0.3, gradientMap: grad, transparent: true, opacity: 0.85}), 0, 8.35, 0, g, false);
  add(new THREE.ConeGeometry(0.7, 0.8, 12), M('#d63a32'), 0, 9.2, 0, g); add(sph(0.12, 8), '#2b2b30', 0, 9.65, 0, g);
  lhBeam = new THREE.Group(); lhBeam.position.y = 8.35; g.add(lhBeam);
  const bm = add(new THREE.ConeGeometry(2.2, 24, 16, 1, true), beamMat, 0, 0, 12, lhBeam, false); bm.rotation.x = -Math.PI / 2;
  add(box(0.8, 0.1, 3.6), '#8a8a8a', 0, 0.0, 3.4, g);
}
/* ---------- Hafen gegenüber: Container und Kräne ---------- */
const CONT_COL = ['#c0392b', '#2f5f9a', '#3f8f5a', '#d9a52f', '#e2652a', '#7a8a9a', '#8a63c9', '#2f8f9a'];
{
  const n = 260, im = new THREE.InstancedMesh(box(6, 2.4, 2.4), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), n), d = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const row = i % 13, col = Math.floor(i / 13) % 10, lev = Math.floor(i / 130); d.position.set(-70 + col * 13 + (row % 2) * 0.3, 1.3 + lev * 2.45, -50 - row * 2.6); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, new THREE.Color(CONT_COL[(i * 7 + lev * 3) % CONT_COL.length])); }
  if (im.instanceColor) im.instanceColor.needsUpdate = true; hhG.add(im);
}
function gantry(x, col) {
  const g = new THREE.Group(); g.position.set(x, 0, -44); hhG.add(g);
  [[-3, -3], [3, -3], [-3, 3], [3, 3]].forEach(([dx, dz]) => add(box(0.6, 18, 0.6), col, dx, 9, dz, g));
  add(box(7, 1, 7), col, 0, 18, 0, g); add(box(2, 2.4, 3), '#f2f0e8', 0, 15.5, 4, g);
  const boom = add(box(1.2, 1.2, 34), col, 0, 19, 11, g); [-3, 3].forEach(dx => link([dx, 18.5, -3], [0, 26, 0], 0.15, col, g)); link([0, 26, 0], [0, 19.6, 26], 0.08, '#2b2b30', g); link([0, 26, 0], [0, 19.4, -6], 0.08, '#2b2b30', g);
  return g;
}
[-40, -10, 20, 50, 80].forEach((x, i) => gantry(x, i % 2 ? '#2f5f9a' : '#c0392b'));
// Windräder in der Ferne
const turbines = [];
for (let i = 0; i < 5; i++) { const x = 60 + i * 45, z = -160 - (i % 2) * 30; add(cyl(0.6, 1.0, 40, 10), '#f2f2f2', x, 20, z, hhG, false); const r = new THREE.Group(); r.position.set(x, 40, z + 1); hhG.add(r); for (let k = 0; k < 3; k++) { const b = add(box(1.2, 16, 0.3), '#f2f2f2', 0, 8, 0, r, false); const p = new THREE.Group(); p.rotation.z = k * Math.PI * 2 / 3; r.add(p); p.add(b); } turbines.push(r); }

/* ---------- Schiffe ---------- */
function makeShip() {
  const g = new THREE.Group(); hhG.add(g);
  add(box(46, 5, 7), '#1e2a4a', 0, 1.0, 0, g); add(box(46, 1.4, 7.05), '#a5332a', 0, -0.9, 0, g, false);
  const bow = add(new THREE.CylinderGeometry(3.5, 3.5, 5, 3, 1, false, 0, Math.PI), M('#1e2a4a'), 23, 1.0, 0, g); bow.rotation.y = Math.PI / 2; bow.scale.set(1, 1, 1.4);
  add(box(5, 8, 6.4), '#f2f0e8', -18, 7.5, 0, g); add(box(5.6, 0.4, 7.4), '#f2f0e8', -18, 11.6, 0, g); add(cyl(0.9, 1.1, 3, 10), '#c0392b', -19.5, 13, 0, g);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) for (let l = 0; l < 3; l++) add(box(4, 2.4, 2.2), CONT_COL[(i * 3 + k + l * 5) % CONT_COL.length], -12 + i * 4.3, 4.7 + l * 2.4, -1.15 + k * 2.3, g, false);
  return g;
}
const ship = makeShip(); ship.position.set(-200, HW_Y + 1, -24);
const docked = makeShip(); docked.position.set(100, HW_Y + 1, -36);
const ferry = new THREE.Group(); hhG.add(ferry);
{ add(box(9, 1.4, 3.2), '#ffffff', 0, 0.3, 0, ferry); add(box(9.05, 0.35, 3.25), '#2f8f5a', 0, 0.6, 0, ferry, false); add(box(5, 1.6, 2.8), '#f2f0e8', -0.5, 1.8, 0, ferry); for (let i = 0; i < 5; i++) add(box(0.6, 0.6, 0.05), '#2a3a4a', -2.5 + i * 1.0, 1.9, 1.42, ferry, false); add(box(1.8, 1, 2.2), '#ffffff', -0.5, 3.1, 0, ferry); add(cyl(0.25, 0.25, 1, 8), '#2b2b30', 1.5, 3.2, 0, ferry); }
const tug = new THREE.Group(); hhG.add(tug);
{ add(box(5, 1.4, 2.4), '#c0392b', 0, 0.3, 0, tug); add(box(2, 1.6, 1.8), '#f2f0e8', -0.3, 1.7, 0, tug); add(cyl(0.3, 0.3, 1.4, 8), '#2b2b30', -1.2, 2.6, 0, tug); }
let shipX = -200, hornT = 20, ferryT = 0;

/* ---------- Landebahn "Elbe Airstrip" ---------- */
const HHRW = {x0: 50, x1: 97, z: 6.2};
for (let x = HHRW.x0 + 3; x < HHRW.x1 - 2; x += 4) add(box(1.6, 0.02, 0.18), '#f2f0e8', x, 0.03, HHRW.z, hhG, false);
const HH_PARK = {x: 54.5, z: HHRW.z, yaw: Math.PI / 2};
{ const g = new THREE.Group(); g.position.set(60, 0, 2.2); hhG.add(g); [-1.1, 1.1].forEach(x => add(cyl(0.06, 0.06, 2.6, 8), '#2b3a4a', x, 1.3, 0, g)); add(new THREE.PlaneGeometry(2.6, 0.9), sign('Moin Hamburg!', 512, 160, '#2f5f9a', '#ffffff', 70), 0, 2.2, 0.04, g, false); hhCols.push({x0: 58.8, x1: 61.2, z0: 2.05, z1: 2.35}); }
const hhSock = new THREE.Group(); { hhSock.position.set(92, 3.1, 1.6); hhG.add(hhSock); add(cyl(0.05, 0.06, 3.2, 8), '#e2452a', 92, 1.6, 1.6, hhG); const s = add(new THREE.CylinderGeometry(0.28, 0.12, 1.4, 12, 1, true), new THREE.MeshToonMaterial({map: sockTex, gradientMap: grad, side: THREE.DoubleSide}), 0.75, 0, 0, hhSock, false); s.rotation.z = Math.PI / 2; hhCols.push({x: 92, z: 1.6, r: 0.15}); }

/* ---------- Fischbrötchen-Bude mit Hein ---------- */
const KIOSK = {x: 6, z: 4.6};
{
  const g = new THREE.Group(); g.position.set(KIOSK.x, 0, KIOSK.z); hhG.add(g);
  add(box(3.6, 1.1, 0.6), '#f2f0e8', 0, 0.55, 0.5, g); add(box(3.8, 0.1, 0.8), '#2f5f9a', 0, 1.15, 0.5, g);
  add(box(3.6, 2.6, 0.15), '#f2f0e8', 0, 1.3, -1.3, g); [-1.8, 1.8].forEach(x => add(box(0.15, 2.6, 1.4), '#f2f0e8', x, 1.3, -0.65, g));
  const awnTex = canvasTex(128, 32, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#2f5f9a'; c.fillRect(i * 16, 0, 16, h); } });
  const aw = add(box(4.2, 0.1, 1.8), new THREE.MeshToonMaterial({map: awnTex, gradientMap: grad}), 0, 2.75, 0.2, g); aw.rotation.x = 0.3;
  add(new THREE.PlaneGeometry(3.4, 0.55), sign('Fish rolls · Fischbrötchen', 640, 100, '#2f5f9a', '#ffffff', 46), 0, 3.25, -0.6, g, false);
  for (let i = 0; i < 6; i++) { add(cyl(0.05, 0.05, 0.3, 8), '#e8c08a', -1.2 + i * 0.45, 1.25, 0.4, g, false).rotation.z = Math.PI / 2; add(box(0.24, 0.03, 0.08), '#c9ccd2', -1.2 + i * 0.45, 1.3, 0.4, g, false); }
  hhCols.push({x0: KIOSK.x - 1.95, x1: KIOSK.x + 1.95, z0: KIOSK.z - 1.45, z1: KIOSK.z + 0.85});
hhCols.push({x0: HH_PARK.x - 2.6, x1: HH_PARK.x + 2.4, z0: HH_PARK.z - 0.6, z1: HH_PARK.z + 0.6}, {x0: HH_PARK.x - 0.2, x1: HH_PARK.x + 1.4, z0: HH_PARK.z - 3.2, z1: HH_PARK.z + 3.2});
}
const stripeTex = canvasTex(64, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#1e2a4a'; g.fillRect(0, i * 8, w, 8); } });
const LOOK_HEIN = {skin: '#f2c8a8', hair: '#c9c4b8', brow: '#9a948a', pants: '#1e2a4a', top: texMat(texFrom(stripeTex, 2, 2)), cap: '#1e2a4a', beard: true};
let heinTalk = 0, heinGreet = false;
const HH_MENU = [
  {id: 'bismarck', icon: '🐟', name: 'Fish roll', desc: 'Bismarck herring with onions', food: true},
  {id: 'shrimp', icon: '🦐', name: 'Shrimp roll', desc: 'North Sea shrimp, a classic', food: true},
  {id: 'matjes', icon: '🐠', name: 'Matjes roll', desc: 'mild herring with apple', food: true},
  {id: 'franz', icon: '🥐', name: 'Franzbrötchen', desc: 'Hamburg\'s cinnamon pastry', food: true},
  {id: 'alster', icon: '🍺', name: 'Alsterwasser', desc: 'beer with lemonade', food: false},
  {id: 'coffee', icon: '☕', name: 'Coffee', desc: 'hot, with a sea breeze', food: false}
];
function makeRoll(kind) {
  const g = new THREE.Group(), bits = [];
  add(cyl(0.17, 0.15, 0.02, 18), '#ffffff', 0, 0, 0.05, g);
  const B = (geo, col, x, y, z) => { const m = add(geo, col, x, y, z + 0.05, g, false); bits.push(m); return m; };
  if (kind === 'franz') { for (let i = 0; i < 4; i++) B(new THREE.TorusGeometry(0.03 + i * 0.022, 0.018, 6, 14), i % 2 ? '#b8743a' : '#c98a4a', 0, 0.035, 0).rotation.x = Math.PI / 2; }
  else { [-0.06, 0, 0.06].forEach(x => { const b = B(cyl(0.045, 0.045, 0.06, 10), '#e0a860', x, 0.05, 0); b.rotation.x = Math.PI / 2; b.scale.set(1, 1, 0.9); });
    const fill = kind === 'shrimp' ? '#ff9a8a' : kind === 'matjes' ? '#c9b0a8' : '#c8ccd4';
    for (let i = 0; i < 3; i++) B(box(0.05, 0.02, 0.06), fill, -0.06 + i * 0.06, 0.09, 0);
    add(box(0.2, 0.01, 0.07), '#6fae4a', 0, 0.085, 0.05, g, false); if (kind === 'bismarck') for (let i = 0; i < 3; i++) add(new THREE.TorusGeometry(0.015, 0.004, 4, 10), '#fffaf0', -0.05 + i * 0.05, 0.105, 0.05, g, false).rotation.x = Math.PI / 2; }
  return {g, bits};
}
function heinSay(text) { bubbleNpc = HEIN; HEIN.talkT = 4; say('Hein', text, [300, 180]); }
function serveHH(it) {
  heinSay(['Moin! Comin\' right up.', 'Good choice, min Jung!', 'Fresh from the harbour!', 'Watch out for the seagulls!'][Math.floor(Math.random() * 4)]);
  setTimeout(() => {
    stealT = Math.max(stealT, 20);
    if (it.food) { const f = makeRoll(it.id); holdItem('food', it.id, f.g, 4); held.name = it.name; held.onUse = k => { f.bits.forEach((b, i) => { b.visible = i < Math.ceil(f.bits.length * k); }); }; }
    else { const d = makeDrink(it.id === 'coffee' ? 'cocoa' : 'lemonade'); if (it.id === 'alster') d.liq.material = M('#f2d27a'); holdItem('drink', it.id, d.g, 4); held.name = it.name; const h0 = d.liq.scale.y; held.onUse = k => { d.liq.scale.y = Math.max(0.05, k) * h0; }; }
    SFX.clink(0.06); toast(`Here you go: ${it.name}! Press F for a bite or sip.`);
  }, 800);
}
XACT.kiosk = { where: 'hh', label: () => heinAtKiosk() ? 'order at Hein\'s fish roll stand' : 'Hein\'s stand (back in a minute)', test: () => Math.abs(P.x - KIOSK.x) < 1.9 && P.z > KIOSK.z + 0.8 && P.z < KIOSK.z + 2.2 && (!held || held.kind === 'drink' || held.kind === 'food'), run() {
  if (!heinAtKiosk()) { toast('A sign says: "Back in a minute! – Hein"'); return; }
  openMenu({title: 'Hein\'s Fish Rolls', sub: 'Moin! What can I get you?', sections: [{h: 'Rolls and pastries', items: HH_MENU.filter(i => i.food).map(i => ({icon: i.icon, name: i.name, desc: i.desc, pick: () => serveHH(i)}))}, {h: 'Drinks', items: HH_MENU.filter(i => !i.food).map(i => ({icon: i.icon, name: i.name, desc: i.desc, pick: () => serveHH(i)}))}]});
} };
XACT.sithh = { where: 'hh', label: 'sit on the bench', test: () => !!nearHHSeat(), run() { sitDown(nearHHSeat()); } };
[[-26, 2.3], [12, 2.3], [36, 2.3]].forEach(([x, z], i) => { BAR_SEATS['hhbench' + i] = {x, z: z - 0.05, yaw: Math.PI, y: 0.22, gy: 0, out: {x, z: z + 0.9}, msg: 'Watching the ships go by … walk or press F to get up'}; });
const nearHHSeat = () => ['hhbench0', 'hhbench1', 'hhbench2'].find(k => { const s = BAR_SEATS[k]; return Math.hypot(P.x - s.x, P.z - s.z) < 0.95; });

/* ---------- Möwen ---------- */
function makeGull() {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); g.scale.setScalar(1.6); hhG.add(g);
  add(sph(1, 12), '#ffffff', 0, 0.12, 0, b).scale.set(0.1, 0.09, 0.18);
  add(sph(0.07, 10), '#ffffff', 0, 0.22, 0.13, b); const bk = add(new THREE.ConeGeometry(0.02, 0.08, 6), '#f2c233', 0, 0.21, 0.22, b, false); bk.rotation.x = Math.PI / 2;
  [-1, 1].forEach(sx => add(sph(0.012, 6), '#111', sx * 0.04, 0.24, 0.17, b, false));
  add(box(0.08, 0.02, 0.1), '#2b2b30', 0, 0.15, -0.2, b, false);
  const wings = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 0.07, 0.16, 0); b.add(p); add(box(0.3, 0.015, 0.11), '#c9ccd2', sx * 0.15, 0, 0, p, false); add(box(0.08, 0.016, 0.1), '#2b2b30', sx * 0.32, 0, -0.01, p, false); return p; });
  [-1, 1].forEach(sx => link([sx * 0.03, 0.05, 0], [sx * 0.03, 0, 0.01], 0.006, '#f2c233', b));
  return {g, b, wings};
}
const GULL_SPOTS = [];
for (let x = -50; x <= 95; x += 9) GULL_SPOTS.push({x, y: 0.51, z: -2.55});
[-23, -12, 0].forEach(x => GULL_SPOTS.push({x, y: 3.95, z: -2.2}));
const gulls = Array.from({length: 10}, (_, i) => Object.assign(makeGull(), {state: i < 4 ? 'circle' : 'sit', spot: (i * 3) % GULL_SPOTS.length, a: i, cx: -20 + i * 12, cz: -14, r: 6 + i % 3 * 2, h: 6 + i % 3, t: 3 + Math.random() * 8, x: 0, y: 0, z: 0, yaw: 0, fl: null, cryT: 4 + Math.random() * 10}));
gulls.forEach(gl => { const s = GULL_SPOTS[gl.spot]; gl.x = s.x; gl.y = s.y; gl.z = s.z; });
let stealT = 0;
function updateGulls(dt) {
  gulls.forEach((gl, i) => {
    gl.t -= dt; gl.cryT -= dt;
    if (gl.cryT < 0) { gl.cryT = 6 + Math.random() * 14; if (actx) formant('sawtooth', 1500, actx.currentTime, 0.35, vol(gl.x, gl.z, 30, 0.06), 2200, 3, 1900, 1100); }
    const dP = Math.hypot(P.x - gl.x, P.z - gl.z);
    if (gl.state === 'sit') {
      const s = GULL_SPOTS[gl.spot]; gl.x = s.x; gl.y = s.y; gl.z = s.z; gl.yaw = Math.atan2(P.x - gl.x, P.z - gl.z) * 0.3;
      gl.wings.forEach(w => { w.rotation.z = 0; }); gl.b.rotation.x = Math.sin(t * 2 + i) * 0.03;
      if (dP < 2.2 || gl.t < 0) { gl.state = 'fly'; gl.fl = {x0: gl.x, y0: gl.y, z0: gl.z, u: 0}; gl.t = 8 + Math.random() * 12; }
    } else if (gl.state === 'fly') {
      gl.fl.u += dt * 0.8; const u = Math.min(1, gl.fl.u), tx = gl.cx + Math.cos(gl.a) * gl.r, tz = gl.cz + Math.sin(gl.a) * gl.r;
      gl.x = lerpA(gl.fl.x0, tx, u); gl.z = lerpA(gl.fl.z0, tz, u); gl.y = lerpA(gl.fl.y0, gl.h, u); gl.yaw = Math.atan2(tx - gl.fl.x0, tz - gl.fl.z0);
      gl.wings.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * Math.sin(t * 14 + i) * 0.6; });
      if (u >= 1) gl.state = 'circle';
    } else if (gl.state === 'circle') {
      gl.a += dt * 0.45 * (i % 2 ? 1 : -1); gl.x = gl.cx + Math.cos(gl.a) * gl.r; gl.z = gl.cz + Math.sin(gl.a) * gl.r; gl.y = gl.h + Math.sin(t + i) * 0.5;
      gl.yaw = Math.atan2(-Math.sin(gl.a), Math.cos(gl.a)) * (i % 2 ? 1 : -1) + (i % 2 ? 0 : Math.PI);
      gl.wings.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * (Math.sin(t * 2 + i) > 0.7 ? Math.sin(t * 12) * 0.5 : 0.15); });
      gl.b.rotation.z = (i % 2 ? -1 : 1) * 0.3;
      if (held && held.kind === 'food' && ['bismarck', 'shrimp', 'matjes'].includes(held.id) && place === 'hh' && stealT <= 0 && P.z < 4 && Math.random() < dt * 0.008) {
        stealT = 90; gl.state = 'steal'; gl.fl = {u: 0, x0: gl.x, y0: gl.y, z0: gl.z};
      } else if (gl.t < 0) { let s; for (let k = 0; k < 6; k++) { s = Math.floor(Math.random() * GULL_SPOTS.length); if (!gulls.some(o => o !== gl && o.state === 'sit' && o.spot === s)) break; } gl.spot = s; gl.state = 'land'; gl.fl = {u: 0, x0: gl.x, y0: gl.y, z0: gl.z}; }
    } else if (gl.state === 'land') {
      const s = GULL_SPOTS[gl.spot]; gl.fl.u += dt * 0.5; const u = Math.min(1, gl.fl.u), e = u * u * (3 - 2 * u);
      gl.x = lerpA(gl.fl.x0, s.x, e); gl.z = lerpA(gl.fl.z0, s.z, e); gl.y = lerpA(gl.fl.y0, s.y, e) + Math.sin(u * Math.PI) * 1.5; gl.yaw = Math.atan2(s.x - gl.fl.x0, s.z - gl.fl.z0);
      gl.wings.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * Math.sin(t * 12 + i) * 0.6; }); gl.b.rotation.z = 0;
      if (u >= 1) { gl.state = 'sit'; gl.t = 10 + Math.random() * 15; }
    } else if (gl.state === 'steal') {
      gl.fl.u += dt * 0.9; const u = Math.min(1, gl.fl.u), tx = P.x, tz = P.z, ty = py + 1.6;
      gl.x = lerpA(gl.fl.x0, tx, u); gl.y = lerpA(gl.fl.y0, ty, u); gl.z = lerpA(gl.fl.z0, tz, u); gl.yaw = Math.atan2(tx - gl.fl.x0, tz - gl.fl.z0);
      gl.wings.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * Math.sin(t * 16) * 0.7; });
      if (u >= 1) { if (held && held.kind === 'food') { const n = held.name; dropHeld(); toast(`A seagull snatched your ${n.toLowerCase()}! Typical Hamburg.`); if (actx) formant('sawtooth', 1700, actx.currentTime, 0.5, 0.09, 2400, 3, 2000, 1200); } gl.state = 'circle'; gl.t = 10; }
    }
    gl.g.position.set(gl.x, gl.y, gl.z); gl.g.rotation.y = gl.yaw;
  });
  stealT -= dt;
}
let hhArrMsg = false;
function updateHamburg(dt) {
  updateGulls(dt);
  shipX += dt * 2.2; if (shipX > 260) shipX = -260; ship.position.x = shipX; ship.position.y = HW_Y + 1 + Math.sin(t * 0.5) * 0.08;
  hornT -= dt; if (hornT < 0) { hornT = 40 + Math.random() * 30; if (actx) { const n = actx.currentTime; osc('sawtooth', 73, n, 2.6, 0.06, bus.fx); osc('sawtooth', 110, n, 2.6, 0.03, bus.fx); } }
  ferryT += dt * 0.025; const fu = (ferryT % 2), fk = fu < 1 ? smooth(0, 1, fu) : 1 - smooth(1, 2, fu);
  ferry.position.set(-11, HW_Y + 0.4 + Math.sin(t * 0.8) * 0.06, lerpA(-9.6, -36, fk)); ferry.rotation.y = fu < 1 ? Math.PI / 2 : -Math.PI / 2; ferry.rotation.z = Math.sin(t * 0.7) * 0.02;
  tug.position.set(60 + Math.sin(t * 0.05) * 50, HW_Y + 0.35 + Math.sin(t * 1.1) * 0.05, -14 + Math.cos(t * 0.05) * 3); tug.rotation.y = Math.cos(t * 0.05) > 0 ? 0 : Math.PI;
  waveRings.forEach(w => { w.m.material.opacity = 0.15 + 0.2 * Math.sin(t * 0.8 + w.ph); w.m.position.x += dt * 0.3; if (w.m.position.x > 110) w.m.position.x = -60; });
  turbines.forEach((r, i) => { r.rotation.z += dt * (0.5 + i * 0.05); });
  const night = 1 - smooth(0.15, 0.7, env.day);
  hhLights.forEach(l => { l.intensity = night * 1.2; });
  lhBeam.rotation.y += dt * 0.7; beamMat.opacity = night * 0.25 + rainVis * 0.05; lhLamp.material.emissiveIntensity = 0.3 + night * 1.5;
  concertNight.emissiveIntensity = night * 0.6;
  hhSock.rotation.y = 0.4 + Math.sin(t * 0.3) * 0.3; hhSock.rotation.z = -0.5 + Math.sin(t * 0.9) * 0.15;
  elbeMat.color.set(rainVis > 0.5 ? '#567f94' : '#5f8fa8');
  HH_NPCS.forEach(n => updateNpc(n, dt)); updateHHExtras(dt);
  updateMuseumOutside(dt);
}
const HH_DESTS = [['Hein\'s houseboat', 'by the landing stages', BOAT_X, -1.4], ['Oma Petersen', 'red house at the end', -86.6, 2.2], ['Museum', 'the Mountain Museum on the quay', MUSH.x, -1.4], ['Elbblick Tower', 'your apartment, 12th floor', 15, -1.4], ['Airstrip', 'the biplane home', HH_PARK.x - 0.6, HH_PARK.z - 3.4], ['Fish rolls', 'Hein\'s stand', KIOSK.x, KIOSK.z + 2.2], ['Landing stages', 'ferries and towers', -12, 0.6], ['Lighthouse', 'red and white', LHT.x, 0.2], ['Concert hall', 'glass waves on the water', 40, 0.4], ['Warehouses', 'red brick and canals', -40, 1.2]];
