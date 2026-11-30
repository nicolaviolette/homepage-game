
/* =====================================================================
   RAJA AMPAT 2: mein Stelzenhaus, Dorf, Vulkan, Tempel der Inselgöttin,
   Nachbarn Yosi, Pak Daniel und Maya
   ===================================================================== */
const MYH = {x0: -5.6, x1: 1.6, z0: 3.0, z1: 9.0, zv: 10.6, y: 1.4};
const RAMP = {x0: -2.6, x1: -1.4, z0: -1.8, z1: 3.0};
const TMP = {x: 26, z: -12, g: 1.0};
const raDeckCols = [];
const onMyDeck = (x, z) => x > MYH.x0 && x < MYH.x1 && z > MYH.z0 && z < MYH.zv;
const onRamp = (x, z) => x > RAMP.x0 && x < RAMP.x1 && z > RAMP.z0 && z <= RAMP.z1;
function templeH(x, z) {
  const lx = Math.abs(x - TMP.x), lz = z - TMP.z; let h = -1;
  if (lx < 4.5 && Math.abs(lz) < 4.5) h = 0.7; if (lx < 3.5 && Math.abs(lz) < 3.5) h = 1.4; if (lx < 2.5 && Math.abs(lz) < 2.5) h = 2.1;
  if (lx < 1.0 && lz >= 2.5 && lz < 5.5) h = Math.max(h, Math.min(2.1, Math.ceil((5.5 - lz) / 0.5) * 0.35));
  return h < 0 ? -1 : TMP.g + h;
}
function raGround(x, z, y) {
  if (onJetty(x, z) && y > 0.3) return RA_JETTY.y;
  if (onMyDeck(x, z) && y > 0.2) return MYH.y;
  if (onRamp(x, z)) { const b = hRA(x, RAMP.z0); return Math.max(hRA(x, z), b + (MYH.y - b) * (z - RAMP.z0) / (RAMP.z1 - RAMP.z0)); }
  const th = templeH(x, z); if (th > 0) return th;
  return hRA(x, z);
}

/* ---------- Mein Stelzenhaus in der Lagune ---------- */
const myRa = new THREE.Group(); raG.add(myRa);
const myRoof = new THREE.Group(); myRa.add(myRoof);
const myBackW = []; let myBackFade = 1;
const bamboo = texMat(texFrom(canvasOnly(64, 64, (g, w, h) => { g.fillStyle = '#d9b878'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#c9a868' : '#e2c488'; g.fillRect(i * 8, 0, 7, h); g.fillStyle = 'rgba(120,90,40,.4)'; g.fillRect(i * 8, (i * 13) % 64, 7, 2); } }), 3, 1));
{
  const cx = (MYH.x0 + MYH.x1) / 2, w = MYH.x1 - MYH.x0, dz = MYH.zv - MYH.z0, cz = (MYH.z0 + MYH.zv) / 2;
  add(box(w, 0.18, dz), texMat(texFrom(upFloorCanvas, 2, 2)), cx, MYH.y - 0.09, cz, myRa);
  for (let x = MYH.x0 + 0.3; x <= MYH.x1; x += 2.3) for (let z = MYH.z0 + 0.3; z <= MYH.zv; z += 2.5) { const b = hRA(x, z); add(cyl(0.13, 0.15, MYH.y - b, 7), '#6b5038', x, (MYH.y + b) / 2, z, myRa); raCols.push({x, z, r: 0.2}); }
  const wallP = (x0, x1, z0, z1, h) => { const wm = add(box(Math.max(0.12, x1 - x0), h, Math.max(0.12, z1 - z0)), bamboo, (x0 + x1) / 2, MYH.y + h / 2, (z0 + z1) / 2, myRa); raDeckCols.push({x0: Math.min(x0, x1) - 0.05, x1: Math.max(x0, x1) + 0.05, z0: Math.min(z0, z1) - 0.05, z1: Math.max(z0, z1) + 0.05}); return wm; };
  { const bw = wallP(MYH.x0, MYH.x1, MYH.z0, MYH.z0 + 0.12, 2.6), bwin = add(box(1.4, 0.9, 0.14), '#9fd8f0', -2.0, MYH.y + 1.6, MYH.z0 + 0.04, myRa, false);
  [bw, bwin].forEach(m => { m.material = m.material.clone(); m.material.transparent = true; myBackW.push(m); }); }
  wallP(MYH.x0, MYH.x0 + 0.12, MYH.z0, MYH.z1, 2.6); wallP(MYH.x1 - 0.12, MYH.x1, MYH.z0, MYH.z1, 2.6);
  wallP(MYH.x0, -2.6, MYH.z1 - 0.12, MYH.z1, 2.6); wallP(-1.4, MYH.x1, MYH.z1 - 0.12, MYH.z1, 2.6);
  [MYH.x0, MYH.x1].forEach(x => { add(cyl(0.08, 0.08, 1.0, 6), '#6b5038', x, MYH.y + 0.5, MYH.zv - 0.1, myRa); link([x, MYH.y + 0.95, MYH.z1], [x, MYH.y + 0.95, MYH.zv - 0.1], 0.04, '#6b5038', myRa); raDeckCols.push({x0: x - 0.15, x1: x + 0.15, z0: MYH.z1, z1: MYH.zv}); });
  link([MYH.x0, MYH.y + 0.95, MYH.zv - 0.1], [-2.6, MYH.y + 0.95, MYH.zv - 0.1], 0.04, '#6b5038', myRa); link([-1.4, MYH.y + 0.95, MYH.zv - 0.1], [MYH.x1, MYH.y + 0.95, MYH.zv - 0.1], 0.04, '#6b5038', myRa);
  raDeckCols.push({x0: MYH.x0, x1: -2.6, z0: MYH.zv - 0.25, z1: MYH.zv + 0.05}, {x0: -1.4, x1: MYH.x1, z0: MYH.zv - 0.25, z1: MYH.zv + 0.05});
  for (let i = 0; i < 5; i++) add(box(0.5, 0.06, 0.14), '#6b5038', -2.0, MYH.y - 0.3 - i * 0.35, MYH.zv + 0.1, myRa, false); [-2.25, -1.75].forEach(x => add(cyl(0.035, 0.035, 2.2, 6), '#6b5038', x, MYH.y - 1.0, MYH.zv + 0.1, myRa, false));
  [-1, 1].forEach(sx => { const r = add(box(w * 0.62 + 0.8, 0.2, dz * 0.55 + 1.2), '#b08a4a', cx + sx * w * 0.24, MYH.y + 3.25, (MYH.z0 + MYH.z1) / 2, myRoof); r.rotation.z = -sx * 0.75; });
  add(box(0.3, 0.25, MYH.z1 - MYH.z0 + 1.6), '#8a6a3a', cx, MYH.y + 4.0, (MYH.z0 + MYH.z1) / 2, myRoof);
  const vr = add(box(w + 0.6, 0.15, 2.0), '#b08a4a', cx, MYH.y + 2.5, MYH.z1 + 0.9, myRoof); vr.rotation.x = 0.25;
  const rb = add(box(w - 0.4, 0.2, dz - 0.6), new THREE.MeshToonMaterial({color: '#b08a4a', gradientMap: grad, transparent: true, opacity: 0}), cx, MYH.y + 2.7, cz, myRa, false);
  // Gangway vom Strand
  const L = RAMP.z1 - RAMP.z0, b0 = hRA(-2, RAMP.z0), ang = Math.atan2(MYH.y - b0, L);
  const gw = add(box(1.2, 0.1, Math.hypot(L, MYH.y - b0)), texMat(texFrom(upFloorCanvas, 1, 2)), -2, (b0 + MYH.y) / 2 - 0.05, (RAMP.z0 + RAMP.z1) / 2, myRa); gw.rotation.x = -ang;
  [-2.6, -1.4].forEach(x => link([x, b0 + 0.9, RAMP.z0], [x, MYH.y + 0.9, RAMP.z1], 0.03, '#6b5038', myRa));
  // Einrichtung
  add(box(2.2, 0.45, 1.6), '#8a6a48', -4.2, MYH.y + 0.22, 5.2, myRa); add(box(2.0, 0.15, 1.4), '#f6f4ee', -4.2, MYH.y + 0.5, 5.2, myRa); add(box(0.6, 0.12, 1.2), '#ff9fb0', -5.1, MYH.y + 0.6, 5.2, myRa);
  add(new THREE.ConeGeometry(1.5, 2.2, 4, 1, true), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false}), -4.2, MYH.y + 1.6, 5.2, myRa, false).rotation.y = Math.PI / 4;
  raDeckCols.push({x0: -5.4, x1: -3.05, z0: 4.35, z1: 6.05});
  add(box(1.4, 0.08, 0.7), '#6b5038', 0.6, MYH.y + 0.75, 3.6, myRa); [[0.05, 3.35], [1.15, 3.35], [0.05, 3.85], [1.15, 3.85]].forEach(([x, z]) => add(box(0.06, 0.75, 0.06), '#6b5038', x, MYH.y + 0.37, z, myRa));
  add(box(0.5, 0.03, 0.35), '#c9ccd2', 0.6, MYH.y + 0.8, 3.55, myRa, false); const lap = add(box(0.5, 0.32, 0.02), '#2b3a4a', 0.6, MYH.y + 0.97, 3.38, myRa, false); lap.rotation.x = -0.2;
  add(box(0.5, 0.45, 0.5), '#8a6a48', 0.6, MYH.y + 0.22, 4.4, myRa); raDeckCols.push({x0: -0.15, x1: 1.35, z0: 3.15, z1: 4.0});
  add(box(0.3, 1.6, 1.4), '#8a6a48', MYH.x1 - 0.3, MYH.y + 0.8, 6.8, myRa); for (let i = 0; i < 6; i++) add(sph(0.08, 6), ['#ffe6d8', '#f2d2b8', '#3fa0c8', '#ff9f43'][i % 4], MYH.x1 - 0.32, MYH.y + 0.6 + Math.floor(i / 3) * 0.55, 6.4 + (i % 3) * 0.35, myRa, false);
  raDeckCols.push({x0: MYH.x1 - 0.5, x1: MYH.x1, z0: 6.05, z1: 7.55});
  const sb = add(box(0.5, 2.1, 0.08), '#ff7a2a', MYH.x0 + 0.15, MYH.y + 1.4, 7.6, myRa); sb.rotation.z = 0.12;
  add(box(1.8, 0.02, 1.4), '#c06a4a', -2.0, MYH.y + 0.02, 6.4, myRa, false);
  const glassP = add(box(1.2, 0.03, 1.2), new THREE.MeshToonMaterial({color: '#9fe8f0', gradientMap: grad, transparent: true, opacity: 0.45}), -2.0, MYH.y + 0.02, 7.8, myRa, false);
  [[-4.8, 3.6], [0.9, 8.4]].forEach(([x, z]) => { add(cyl(0.22, 0.18, 0.4, 10), '#a5662a', x, MYH.y + 0.2, z, myRa); add(sph(0.4, 8), '#3f9a5a', x, MYH.y + 0.7, z, myRa).scale.y = 1.3; });
  [MYH.x0 + 0.7, MYH.x1 - 0.7].forEach(x => link([x, MYH.y + 1.9, MYH.z1 + 1.1], [x, MYH.y + 1.9, MYH.zv - 0.1], 0.02, '#8a6a48', myRa));
  const hm2 = add(sph(1, 16), texMat(texFrom(hamCanvas, 1, 1)), -2.0, MYH.y + 0.9, MYH.z1 + 0.9, myRa); hm2.scale.set(2.2, 0.12, 0.45);
  add(new THREE.PlaneGeometry(1.8, 0.4), sign('My stilt house', 384, 84, '#f6efe2', '#2f6a5a', 44), -2.0, MYH.y + 2.3, MYH.z1 + 0.07, myRa, false);
  const lampR = add(sph(0.18, 10), new THREE.MeshToonMaterial({color: '#ffe2a8', emissive: '#ffb24a', emissiveIntensity: 0.6, gradientMap: grad}), -2.0, MYH.y + 2.3, 5.6, myRa, false);
}
const myLight = new THREE.PointLight(0xffc27a, 0, 8, 2); myLight.position.set(-2, MYH.y + 2.0, 6); raG.add(myLight);
const glassFish = [0, 1, 2].map(i => { const f = new THREE.Group(); raG.add(f); add(sph(1, 8), ['#ffd43b', '#4ad0ff', '#ff7a1a'][i], 0, 0, 0, f, false).scale.set(0.16, 0.1, 0.06); return {f, ph: i * 2}; });
Object.assign(BAR_SEATS, {
  rabed: {x: -4.2, z: 6.0, yaw: 0, y: MYH.y + 0.55, gy: 0, floor: MYH.y, standY: MYH.y, lie: true, out: {x: -2.6, z: 5.4}, msg: 'Sleeping to the sound of waves … walk or press F to get up'},
  rahammock: {x: -2.0, z: MYH.z1 + 0.9, yaw: 0, y: MYH.y + 0.55, gy: 0, floor: MYH.y, standY: MYH.y, out: {x: -2.0, z: MYH.z1 + 0.2}, msg: 'Swinging over the lagoon … walk or press F to get up'},
  radesk: {x: 0.6, z: 4.35, yaw: Math.PI, y: MYH.y + 0.22, gy: 0, floor: MYH.y, standY: MYH.y, out: {x: 0.6, z: 5.2}, msg: 'Remote work with an ocean view! Walk or press F to get up'}
});
const raSeatNear = () => ['rabed', 'rahammock', 'radesk'].find(k => { const s2 = BAR_SEATS[k]; return py > 1 && Math.hypot(P.x - s2.x, P.z - s2.z) < (k === 'rabed' ? 1.4 : 0.9); });
XACT.raseat = { where: 'ra', label: () => ({rabed: 'lie down in bed', rahammock: 'relax in the hammock', radesk: 'sit at the desk'})[raSeatNear()], test: () => !swimming && !!raSeatNear(), run() { sitDown(raSeatNear()); } };
XACT.glassfloor = { where: 'ra', label: 'look through the glass floor', test: () => py > 1 && Math.hypot(P.x + 2, P.z - 7.8) < 0.9, run() { toast('Fish swimming right under your feet! Best floor ever.'); heartsAt(-2, MYH.y + 0.6, 7.8, 2); } };

/* ---------- Dorf mit Stelzenhäusern ---------- */
const VILLAGE = [{x: -33, z: -8.4, col: '#2f8f9a'}, {x: -39.5, z: -12, col: '#d9a52f'}];
VILLAGE.forEach(v => {
  const g = new THREE.Group(); g.position.set(v.x, 0, v.z); raG.add(g); const gy = Math.max(hRA(v.x, v.z), -0.6);
  [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]].forEach(([x, z]) => { const b = hRA(v.x + x, v.z + z); add(cyl(0.1, 0.12, 1.4 - b + gy, 6), '#6b5038', x, (1.4 + gy + b) / 2, z, g); });
  add(box(3.8, 0.15, 3.2), '#8a6a48', 0, gy + 1.4, 0, g); add(box(3.4, 1.9, 2.6), bamboo, 0, gy + 2.4, -0.1, g);
  add(box(0.8, 1.5, 0.06), v.col, 0, gy + 2.2, 1.22, g, false); add(box(0.6, 0.5, 0.06), '#9fd8f0', 1.1, gy + 2.6, 1.22, g, false);
  [-1, 1].forEach(sz => { const r = add(box(4.4, 0.2, 2.2), '#b08a4a', 0, gy + 3.7, sz * 0.85, g); r.rotation.x = sz * 0.75; });
  for (let i = 0; i < 4; i++) add(box(0.7, 0.1, 0.25), '#6b5038', 0, gy + 0.3 + i * 0.3, 1.9 - i * 0.18, g);
  raCols.push({x0: v.x - 2, x1: v.x + 2, z0: v.z - 1.8, z1: v.z + 1.5});
  v.door = {x: v.x, z: v.z + 2.3};
});
{ const g = new THREE.Group(); g.position.set(-27.6, hRA(-27.6, -5.6) + 0.15, -5.6); g.rotation.y = 0.3; raG.add(g); add(sph(1, 12), '#8a5a36', 0, 0, 0, g).scale.set(2.2, 0.25, 0.35); add(box(0.08, 0.08, 1.6), '#6b5038', 0.5, 0.15, 0.8, g); add(box(0.08, 0.08, 1.6), '#6b5038', -0.6, 0.15, 0.8, g); add(cyl(0.08, 0.08, 2.4, 6), '#d9c27a', 0, 0.05, 1.6, g).rotation.x = Math.PI / 2; raCols.push({x: -27.6, z: -5.6, r: 1.0}); }
// Sandburg und Schaukel
{ const sx = -6, sz = -2.2, y0 = hRA(sx, sz); [[0, 0.3, 0.35], [0.4, 0.2, 0.2], [-0.4, 0.2, 0.2], [0, 0.55, 0.15]].forEach(([x, y, r]) => add(cyl(r * 0.8, r, r * 1.2, 8), '#e8d8a8', sx + x, y0 + y, sz - 0.6, raG)); }
const SWING = {x: 8.6, z: -3.4};
{ const y0 = hRA(SWING.x, SWING.z); link([SWING.x - 0.3, y0 + 4.2, SWING.z], [SWING.x - 0.3, y0 + 0.7, SWING.z], 0.02, '#c9a66a', raG); link([SWING.x + 0.3, y0 + 4.2, SWING.z], [SWING.x + 0.3, y0 + 0.7, SWING.z], 0.02, '#c9a66a', raG); add(box(0.8, 0.06, 0.3), '#8a6a48', SWING.x, y0 + 0.7, SWING.z, raG); link([SWING.x - 1.2, y0 + 4.2, SWING.z], [SWING.x + 1.2, y0 + 4.4, SWING.z], 0.08, '#6b5038', raG); add(cyl(0.18, 0.22, 4.6, 7), '#8a6a48', SWING.x + 1.4, y0 + 2.3, SWING.z, raG); raCols.push({x: SWING.x + 1.4, z: SWING.z, r: 0.3}); }

/* ---------- Vulkan mit Lava ---------- */
const VOL = {x: -48, z: -82};
const lavaTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#ff5a1a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = ['#ffb030', '#ff7a1a', '#c0280a', '#ffe060'][i % 4]; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 6 + Math.random() * 14, 3 + Math.random() * 6, Math.random() * 3, 0, 7); g.fill(); } });
lavaTex.wrapS = lavaTex.wrapT = THREE.RepeatWrapping;
const lavaMat = new THREE.MeshBasicMaterial({map: lavaTex, color: 0xffffff});
{
  const prof = [[42, -14], [36, -2], [30, 4], [21, 14], [13, 26], [8, 35], [7, 37.5], [5, 36], [0, 34.5]].map(p => new THREE.Vector2(p[0], p[1]));
  const vg = new THREE.LatheGeometry(prof, 36), col = new Float32Array(vg.attributes.position.count * 3);
  for (let i = 0; i < vg.attributes.position.count; i++) { const y = vg.attributes.position.getY(i), c = y < 6 ? mixc(hx('#3f7f3a'), hx('#5a6a4a'), smooth(-2, 6, y)) : mixc(hx('#6a5a52'), hx('#3a3230'), smooth(10, 34, y)); col.set(c.map(v => v / 255), i * 3); }
  vg.setAttribute('color', new THREE.BufferAttribute(col, 3)); vg.computeVertexNormals();
  add(vg, new THREE.MeshToonMaterial({vertexColors: true, gradientMap: grad}), VOL.x, 0, VOL.z, raG, false);
  const crater = add(new THREE.CircleGeometry(5, 24), lavaMat, VOL.x, 35, VOL.z, raG, false); crater.rotation.x = -Math.PI / 2;
  [0.3, 1.6, 2.6].forEach((a, k) => {
    const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12, y = 36 - u * (30 - k * 4), r = y > 26 ? 7 + (36 - y) * 0.55 : y > 14 ? 13 + (26 - y) * 0.68 : 21 + (14 - y) * 0.9, aa = a + Math.sin(u * 4 + k) * 0.08; pts.push(new THREE.Vector3(VOL.x + Math.cos(aa) * (r + 0.3), y + 0.3, VOL.z + Math.sin(aa) * (r + 0.3))); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.9 - k * 0.15, 6, false), lavaMat, 0, 0, 0, raG, false);
  });
}
const volLight = new THREE.PointLight(0xff6a2a, 1.5, 140, 1.5); volLight.position.set(VOL.x, 42, VOL.z); raG.add(volLight);
const volSmoke = Array.from({length: 10}, (_, i) => ({m: add(sph(3, 10), new THREE.MeshBasicMaterial({color: 0x8a8480, transparent: true, opacity: 0.5, depthWrite: false}), 0, -100, 0, raG, false), t: i / 10}));
const bombs = Array.from({length: 18}, () => ({m: add(sph(0.6, 6), new THREE.MeshBasicMaterial({color: 0xff8a2a}), 0, -100, 0, raG, false), v: new THREE.Vector3(), life: 0}));
let eruptT = 12, eruptK = 0;

/* ---------- Tempel der Inselgöttin ---------- */
const tmpG = new THREE.Group(); tmpG.position.set(TMP.x, TMP.g, TMP.z); raG.add(tmpG);
const tStone = texMat(texFrom(canvasOnly(64, 64, (g, w, h) => { g.fillStyle = '#a89a80'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a6e5a'; g.lineWidth = 2; for (let y = 0; y < 4; y++) { g.beginPath(); g.moveTo(0, y * 16); g.lineTo(w, y * 16); g.stroke(); for (let x = 0; x < 4; x++) { g.beginPath(); g.moveTo(x * 16 + (y % 2) * 8, y * 16); g.lineTo(x * 16 + (y % 2) * 8, y * 16 + 16); g.stroke(); } } g.fillStyle = 'rgba(60,110,50,.35)'; for (let i = 0; i < 12; i++) g.fillRect(Math.random() * w, Math.random() * h, 6, 3); }), 3, 1));
[[9, 0.7], [7, 1.4], [5, 2.1]].forEach(([s2, h]) => add(box(s2, 0.7, s2), tStone, 0, h - 0.35, 0, tmpG));
for (let i = 0; i < 6; i++) add(box(2, 0.35, 0.5), tStone, 0, 0.175 + i * 0.35, 5.25 - i * 0.5, tmpG);
const gold = new THREE.MeshToonMaterial({color: '#e8c24a', emissive: '#a06a10', emissiveIntensity: 0.25, gradientMap: grad});
const LOOK_GOLD = Object.assign({}, LOOK_ME, {skin: '#e8c24a', hair: '#d9a52f', brow: '#b8841a', pants: '#d9a52f', top: gold});
const statue = buildChar(LOOK_GOLD); statue.root.traverse(o => { if (o.isMesh && o.material && o.material.isMeshToonMaterial) o.material = gold; });
const statueG = new THREE.Group(); statueG.add(statue.root); statueG.scale.setScalar(2.3); statueG.position.set(0, 2.1 + 0.7, -1.2); tmpG.add(statueG);
statue.armL.rotation.set(0, 0, 2.6); statue.armR.rotation.set(0, 0, -2.6);
add(box(2.2, 0.7, 2.2), tStone, 0, 2.45, -1.2, tmpG);
const halo = add(new THREE.TorusGeometry(1.8, 0.12, 8, 36), new THREE.MeshBasicMaterial({color: 0xffe080}), 0, 2.8 + 1.36 * 2.3, -1.6, tmpG, false);
const altar = new THREE.Group(); altar.position.set(0, 2.1, 0.6); tmpG.add(altar);
add(box(1.6, 0.5, 0.7), tStone, 0, 0.25, 0, altar);
[[-0.5, '#ffd43b'], [-0.2, '#ff9f43'], [0.15, '#6fae4a'], [0.45, '#ffd43b']].forEach(([x, c], i) => { const f = add(sph(0.14, 8), c, x, 0.6, (i % 2) * 0.15 - 0.08, altar); if (i % 3 === 0) f.scale.set(1.6, 0.6, 0.6); });
for (let i = 0; i < 10; i++) add(sph(0.06, 6), ['#ff7aa8', '#ffffff', '#ffd43b'][i % 3], -0.7 + i * 0.15, 0.52, 0.32, altar, false);
const incense = [-0.6, 0.6].map(x => { add(cyl(0.012, 0.012, 0.4, 4), '#6b4528', x, 0.7, -0.2, altar, false); return Array.from({length: 4}, (_, i) => ({m: add(sph(0.06, 6), new THREE.MeshBasicMaterial({color: 0xdddddd, transparent: true, opacity: 0.4, depthWrite: false}), 0, -50, 0, raG, false), t: i / 4, x})); }).flat();
const candles = [-0.75, 0.75].map(x => { add(cyl(0.05, 0.05, 0.16, 8), '#fffaf0', x, 0.58, 0.2, altar); return add(sph(0.035, 6), new THREE.MeshBasicMaterial({color: 0xffb347}), x, 0.7, 0.2, altar, false); });
const throne = new THREE.Group(); throne.position.set(0, 2.1, 1.65); tmpG.add(throne);
add(box(1.0, 0.5, 0.9), gold, 0, 0.25, 0, throne); add(box(1.0, 1.4, 0.15), gold, 0, 0.95, -0.4, throne); [-0.5, 0.5].forEach(x => { add(box(0.12, 0.35, 0.8), gold, x, 0.65, 0, throne); add(sph(0.12, 8), '#e2452a', x, 0.85, 0.35, throne); }); add(box(0.7, 0.12, 0.6), '#c0392b', 0, 0.52, 0.05, throne);
const torchFl = [];
[[-1.6, 5.8], [1.6, 5.8], [-2.3, 2.3], [2.3, 2.3]].forEach(([x, z], i) => { const hh = i < 2 ? 0 : 2.1; add(cyl(0.07, 0.09, 1.4, 6), '#5a3a22', x, hh + 0.7, z, tmpG); add(cyl(0.16, 0.1, 0.2, 8), '#3a3a3e', x, hh + 1.45, z, tmpG); torchFl.push(add(flameGeo, new THREE.MeshBasicMaterial({color: 0xffa62e, transparent: true, opacity: 0.9, depthWrite: false}), x, hh + 1.55, z, tmpG, false)); });
const tLight = new THREE.PointLight(0xffa04a, 0.6, 14, 2); tLight.position.set(TMP.x, TMP.g + 4, TMP.z + 1); raG.add(tLight);
add(new THREE.PlaneGeometry(4.6, 0.7), sign('Temple of the Island Goddess', 768, 116, '#7a1f3d', '#ffd27a', 56), 0, 0.35, 4.52, tmpG, false);
raCols.push({x0: TMP.x - 4.6, x1: TMP.x - 1.05, z0: TMP.z - 4.6, z1: TMP.z + 4.6}, {x0: TMP.x + 1.05, x1: TMP.x + 4.6, z0: TMP.z - 4.6, z1: TMP.z + 4.6});
raDeckCols.push();
const TEMPLE_TOP = TMP.g + 2.1;
Object.assign(BAR_SEATS, {throne: {x: TMP.x, z: TMP.z + 1.7, yaw: 0, y: TEMPLE_TOP + 0.28, gy: 0, floor: TEMPLE_TOP, standY: TEMPLE_TOP, out: {x: TMP.x, z: TMP.z + 2.45}, msg: 'All hail the Island Goddess! Walk or press F to step down'}});
XACT.throne = { where: 'ra', label: 'sit on your golden throne', test: () => py > TEMPLE_TOP - 0.2 && Math.hypot(P.x - TMP.x, P.z - (TMP.z + 2.3)) < 0.9, run() { sitDown('throne'); } };
XACT.offerings = { where: 'ra', label: 'accept the offerings', test: () => py > TEMPLE_TOP - 0.2 && Math.abs(P.x - TMP.x) < 1.3 && Math.abs(P.z - (TMP.z + 1.2)) < 0.6, run() {
  heartsAt(TMP.x, TEMPLE_TOP + 1.6, TMP.z + 0.6, 4); SFX.clink(0.05);
  toast(['The villagers offer mangoes, coconuts and a slightly squashed banana. Being a goddess is hard work.', 'An offering of fresh flowers and one (1) shiny shell. You are pleased.', 'Pisang goreng! The people truly know their goddess.'][Math.floor(Math.random() * 3)]);
} };
const WORSHIP_SPOTS = [[-3, 6.4], [-1, 6.4], [1, 6.4], [3, 6.4], [-2, 7.5], [0, 7.5], [2, 7.5]].map(([x, z]) => ({x: TMP.x + x, z: TMP.z + z}));
const LOOK_VIL = [{skin: '#7a4a2a', hair: '#1e1a18', brow: '#1e1a18', pants: '#3a3a3e', top: M('#3f8f5a')}, {skin: '#8a5a3a', hair: '#1e1a18', brow: '#1e1a18', pants: '#5a3a2a', top: M('#e2a02a'), bun: true}, {skin: '#6b4026', hair: '#2b1d16', brow: '#2b1d16', pants: '#2f5f9a', top: M('#c0392b')}, {skin: '#8a5a3a', hair: '#1e1a18', brow: '#1e1a18', pants: '#3a3a3e', top: M('#8a63c9'), bun: true}];
const villagers = LOOK_VIL.map((L, i) => { const c = buildChar(L), g = new THREE.Group(); g.add(c.root); g.visible = false; raG.add(g); return {c, g, spot: WORSHIP_SPOTS[3 + i], ph: i}; });
let worshipOn = false, chantT = 0;

/* ---------- Nachbarn auf Raja Ampat ---------- */
const raN = (x, z) => raGround(x, z, 1);
const mkBroom = g => { link([0, 0, 0], [0, -0.1, 0.9], 0.02, '#8a6a48', g); add(new THREE.ConeGeometry(0.15, 0.3, 6), '#d9c27a', 0, -0.12, 1.0, g, false).rotation.x = Math.PI / 2; };
const mkRod = g => { link([0, 0, 0], [0, 0.6, 1.6], 0.015, '#6b4528', g); link([0, 0.6, 1.6], [0, -1.2, 1.9], 0.004, '#f2f2f2', g); };
add(box(1.0, 0.7, 0.6), '#3a3a3e', HOME_RA.x + 3.2, hRA(HOME_RA.x + 3.2, HOME_RA.z + 3.0) + 0.35, HOME_RA.z + 3.0, raG); raCols.push({x: HOME_RA.x + 3.2, z: HOME_RA.z + 3.0, r: 0.55});
const YOSI_N = makeNpc({
  name: 'Yosi', look: LOOK_YOSI, group: raG, list: RA_NPCS, groundFn: raN, hut: {door: {x: HOME_RA.x, z: HOME_RA.z + 3.4}}, yard: {x: YOSI.x + 1.5, z: YOSI.z + 1.0}, voice: [380, 220],
  props: [['spatula', mkSpatula, [0, -0.28, 0.06]], ['broom', mkBroom, [0, -0.3, 0.05]]],
  acts: [
    {id: 'host', x: YOSI.x, z: YOSI.z, yaw: 0, dur: [30, 45], anim: 'wipe'},
    {id: 'cook', x: HOME_RA.x + 3.2, z: HOME_RA.z + 3.8, yaw: Math.PI, dur: [8, 12], prop: 'spatula', anim: 'grill'},
    {id: 'sweep', x: YOSI.x - 2.5, z: YOSI.z + 1.6, yaw: 0, dur: [6, 9], prop: 'broom', anim: 'sweep'},
    {id: 'pray', x: WORSHIP_SPOTS[0].x, z: WORSHIP_SPOTS[0].z, yaw: Math.PI, dur: [6, 9], anim: 'pray'},
    {id: 'inside', x: HOME_RA.x, z: HOME_RA.z + 3.4, yaw: Math.PI, dur: [8, 12], inside: true}
  ],
  greet: h => h < 11 ? 'Selamat pagi! Good morning!' : h < 18 ? 'Selamat siang! Hello!' : 'Selamat malam! The stars are amazing tonight.',
  intro: 'I am Yosi, I run the homestay. Food, drinks and dive tips!',
  lines: {host: ['Hungry? I have pisang goreng!', 'The mantas are at the cleaning station today.'], cook: ['Ikan bakar, fresh from Pak Daniel!', 'Smell that? Sambal!'], sweep: ['Sand gets everywhere, haha.', 'A clean beach is a happy beach.'], pray: ['We bring offerings to the goddess every day.', 'Do you know the goddess? She looks a bit like you …']},
  general: () => ['Pak Daniel catches the best fish on the island.', 'Maya loves the swing by the palm.', 'Your stilt house is the prettiest in the lagoon!', 'Do not worry about the volcano. Probably.']
});
const yosiHome = () => YOSI_N.state === 'do' && YOSI_N.act && YOSI_N.act.id === 'host' && !YOSI_N.inside;
YOSI_N.x = YOSI.x; YOSI_N.z = YOSI.z; YOSI_N.act = YOSI_N.acts[0]; YOSI_N.state = 'do'; YOSI_N.t = 35;
const LOOK_DANIEL = {skin: '#7a4a2a', hair: '#1e1a18', brow: '#1e1a18', pants: '#3a4a5a', top: M('#e8e0d0'), cap: '#c0392b'};
makeNpc({
  name: 'Pak Daniel', look: LOOK_DANIEL, group: raG, list: RA_NPCS, groundFn: raN, hut: {door: VILLAGE[0].door}, yard: {x: -28, z: -3.6}, voice: [260, 160],
  props: [['rod', mkRod, [0, -0.28, 0.06]]],
  acts: [
    {id: 'fish', x: 14.7, z: 12.5, yaw: Math.PI / 2, dur: [20, 30], prop: 'rod', anim: 'fish', via: [[13.8, -3.4], [14.2, 2]]},
    {id: 'mend', x: -26, z: -4.4, yaw: 0, dur: [10, 14], anim: 'dig'},
    {id: 'pray', x: WORSHIP_SPOTS[1].x, z: WORSHIP_SPOTS[1].z, yaw: Math.PI, dur: [6, 9], anim: 'pray', via: [[TMP.x - 6, -4.4]]},
    {id: 'inside', x: VILLAGE[0].door.x, z: VILLAGE[0].door.z, yaw: Math.PI, dur: [10, 14], inside: true}
  ],
  greet: h => h < 11 ? 'Pagi! The fish bite early.' : h < 18 ? 'Halo, friend!' : 'Malam! Time to rest.',
  intro: 'I am Pak Daniel, fisherman. The blue house in the village is mine.',
  lines: {fish: ['Shhh, you scare the fish!', 'Today I caught a fish this big! Well … this big.'], mend: ['A net with holes catches only water.', 'My canoe is older than me.'], pray: ['The goddess gives us good fish.', 'Every morning, a mango for the goddess.']},
  general: () => ['The reef is like a garden under the sea.', 'When the volcano rumbles, the fish hide.', 'Yosi cooks my fish the best.']
});
const LOOK_MAYA = {skin: '#8a5a3a', hair: '#1e1a18', brow: '#1e1a18', pants: '#3fa0c8', top: M('#ff7aa8'), bun: true};
makeNpc({
  name: 'Maya', look: LOOK_MAYA, group: raG, list: RA_NPCS, groundFn: raN, hut: {door: VILLAGE[1].door}, yard: {x: -8, z: -3.2}, voice: [700, 320],
  acts: [
    {id: 'sandcastle', x: -6, z: -1.5, yaw: Math.PI, dur: [10, 15], anim: 'dig'},
    {id: 'shells', x: -18, z: -4.0, yaw: 0, dur: [8, 12], anim: 'dig'},
    {id: 'swing', x: SWING.x, z: SWING.z, yaw: 0, dur: [10, 15], anim: 'swing'},
    {id: 'pray', x: WORSHIP_SPOTS[2].x, z: WORSHIP_SPOTS[2].z, yaw: Math.PI, dur: [5, 8], anim: 'pray', via: [[TMP.x - 6, -4.4]]},
    {id: 'inside', x: VILLAGE[1].door.x, z: VILLAGE[1].door.z, yaw: Math.PI, dur: [8, 12], inside: true}
  ],
  greet: h => h < 18 ? 'Hiii! Do you want to see my sandcastle?' : 'Hi! I should be in bed, shhh!',
  intro: 'I am Maya! I know where all the best shells are.',
  lines: {sandcastle: ['This is the palace of the goddess!', 'The waves always eat my towers.'], shells: ['Look, a tiger shell! Oh wait, it is a rock.', 'I have 47 shells. 48!'], swing: ['Wheeee!', 'Push me! Higher!'], pray: ['Goddess, please make it ice cream day.', 'I made the goddess a flower necklace.']},
  general: () => ['Did you see the dolphins jump?', 'Pak Daniel says the volcano is grumpy today.', 'Can you dive all the way down to the clams?']
});
function updateRaExtras(dt) {
  const night = 1 - smooth(0.15, 0.7, env.day);
  myLight.intensity = 0.2 + night * 1.0;
  // Durchblick: Dach weg, wenn du drin bist oder dahinter am Strand stehst; Rückwand wird dann durchsichtig
  const myBehind = P.x > MYH.x0 - 3 && P.x < MYH.x1 + 3 && P.z < MYH.z0 && P.z > MYH.z0 - 9;
  myRoof.visible = !((py > 1 && onMyDeck(P.x, P.z) && P.z < MYH.z1 + 0.2) || myBehind);
  myBackFade += ((myBehind ? 0.25 : 1) - myBackFade) * Math.min(1, dt * 6);
  myBackW.forEach(m => { m.material.opacity = myBackFade; m.material.depthWrite = myBackFade > 0.95; });
  glassFish.forEach((g2, i) => { const a = t * 0.5 + g2.ph; g2.f.position.set(-2 + Math.cos(a) * 0.5, -0.7 + Math.sin(t + i) * 0.1, 7.8 + Math.sin(a) * 0.5); g2.f.rotation.y = -a; });
  // Vulkan
  lavaTex.offset.y -= dt * 0.05; lavaTex.offset.x = Math.sin(t * 0.2) * 0.05;
  eruptT -= dt; if (eruptT < 0) { eruptT = 35 + Math.random() * 30; eruptK = 1; bombs.forEach(b => { b.life = 3 + Math.random() * 2; b.m.position.set(VOL.x, 37, VOL.z); b.v.set((Math.random() - 0.5) * 14, 14 + Math.random() * 10, (Math.random() - 0.5) * 14); }); if (actx) { noiseHit(actx.currentTime, 'lowpass', 120, 0.7, 0.35, 3.5, bus.fx); noiseHit(actx.currentTime + 0.3, 'lowpass', 220, 0.7, 0.2, 2.5, bus.fx); } toast('Rumble! The volcano is erupting!'); }
  eruptK = Math.max(0, eruptK - dt * 0.2);
  volLight.intensity = 1.0 + night * 2.5 + eruptK * 6 + Math.sin(t * 3) * 0.2;
  bombs.forEach(b => { if (b.life <= 0) return; b.life -= dt; b.v.y -= 12 * dt; b.m.position.addScaledVector(b.v, dt); if (b.life <= 0 || b.m.position.y < 0) { b.life = 0; b.m.position.y = -100; } });
  volSmoke.forEach(p => { p.t += dt * (0.05 + eruptK * 0.15); if (p.t > 1) p.t -= 1; p.m.position.set(VOL.x + Math.sin(p.t * 4) * 3 + p.t * 18, 38 + p.t * 40, VOL.z + p.t * 6); p.m.scale.setScalar(1 + p.t * 4 + eruptK * 2); p.m.material.opacity = 0.5 * (1 - p.t); p.m.material.color.setHex(eruptK > 0.3 ? 0x5a4a44 : 0x8a8480); });
  // Tempel
  halo.rotation.z += dt * 0.5; halo.material.color.setHSL(0.13, 1, 0.65 + Math.sin(t * 2) * 0.1);
  torchFl.forEach((f, i) => { const n = fireN(i * 2); f.scale.set(0.16 * (0.9 + 0.2 * Math.sin(t * 9 + i)), 0.22 * (0.8 + 0.6 * n), 0.16); });
  candles.forEach((c, i) => { c.scale.set(1, 1.2 + 0.5 * fireN(i + 4), 1); });
  incense.forEach(p => { p.t += dt * 0.3; if (p.t > 1) p.t -= 1; p.m.position.set(TMP.x + p.x + Math.sin(p.t * 6) * 0.08, TEMPLE_TOP + 0.9 + p.t * 1.6, TMP.z + 0.4); p.m.scale.setScalar(1 + p.t * 3); p.m.material.opacity = 0.35 * (1 - p.t); });
  tLight.intensity = 0.3 + night * 1.0;
  const ws = seat === 'throne';
  if (ws !== worshipOn) {
    worshipOn = ws;
    if (ws) { toast('All hail the Island Goddess! The villagers come to worship you.'); RA_NPCS.forEach((n, i) => { const sp = WORSHIP_SPOTS[i]; n.inside = false; n.g.visible = true; n.act = {id: 'worship', x: sp.x, z: sp.z, yaw: Math.PI, dur: [999, 999], anim: 'pray'}; n.path = [[sp.x, sp.z]]; n.state = 'walk'; Object.values(n.props).forEach(p => { p.visible = false; }); }); villagers.forEach(v => { v.g.visible = true; }); }
    else { RA_NPCS.forEach(n => { if (n.act && n.act.id === 'worship') npcPick(n); }); villagers.forEach(v => { v.g.visible = false; }); }
  }
  villagers.forEach(v => {
    if (!v.g.visible) return; const k = (Math.sin(t * 1.6 + v.ph) + 1) / 2, r = v.c;
    v.g.position.set(v.spot.x, raN(v.spot.x, v.spot.z) - 0.32, v.spot.z); v.g.rotation.y = Math.PI;
    r.legL.rotation.x = r.legR.rotation.x = -1.5; r.rig.rotation.x = 0.2 + k * 0.7; r.armL.rotation.set(-2.6 - k * 0.3, 0, 0.3); r.armR.rotation.set(-2.6 - k * 0.3, 0, -0.3);
  });
  if (ws) { chantT -= dt; if (chantT < 0) { chantT = 2.4; if (actx) { const n = actx.currentTime; [0, 4, 7].forEach((st, i) => formant('sawtooth', 110 * Math.pow(2, st / 12), n, 2.0, 0.025, 500, 2, 110 * Math.pow(2, st / 12), 108 * Math.pow(2, st / 12))); } heartsAt(TMP.x + (Math.random() - 0.5) * 4, TEMPLE_TOP + 0.5, TMP.z + 7, 1); } }
  // Wörter über Maya auf der Schaukel
  const maya = RA_NPCS[2]; if (maya && maya.act && maya.act.anim === 'swing' && maya.state === 'do') { maya.z = SWING.z + (maya.swingK || 0) * 0.5; }
}
RA_DESTS.push(['My stilt house', 'in the lagoon', -2, -2.4], ['Temple', 'of the Island Goddess', TMP.x, TMP.z + 8.2], ['Village', 'Pak Daniel and Maya', -30, -4.2]);
