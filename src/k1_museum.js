
/* =====================================================================
   MUSEUM hinter dem Gipfel: außen und innen
   Reisefotos, Weltkugel, Riesenaquarium, Sammlung, Gästebuch, Fotobox
   ===================================================================== */
const musG = new THREE.Group(); musG.visible = false; scene.add(musG);
const hhG = new THREE.Group(); hhG.visible = false; scene.add(hhG);
const HH_NPCS = [], RA_NPCS = [];
const MUSH = {x: -76, z: -10.4}, musExtCols = [];

/* ---------- Konfiguration: Reisefotos (später echte Bilder eintragen) ---------- */
// src: Bildadresse oder data-URL. lat/lon: Ort auf der Weltkugel (leer lassen, wenn noch unbekannt)
const TRAVEL = [
  {title: 'Hamburg', where: 'Harbour, Elbe and fish rolls', lat: 53.55, lon: 9.99, src: '', art: 'harbour'},
  {title: 'Travel photo 2', where: 'coming soon', lat: null, lon: null, src: '', art: 'beach'},
  {title: 'Travel photo 3', where: 'coming soon', lat: null, lon: null, src: '', art: 'city'},
  {title: 'Travel photo 4', where: 'coming soon', lat: null, lon: null, src: '', art: 'desert'},
  {title: 'Travel photo 5', where: 'coming soon', lat: null, lon: null, src: '', art: 'aurora'},
  {title: 'Travel photo 6', where: 'coming soon', lat: null, lon: null, src: '', art: 'lake'},
  {title: 'Travel photo 7', where: 'coming soon', lat: null, lon: null, src: '', art: 'island'},
  {title: 'Travel photo 8', where: 'coming soon', lat: null, lon: null, src: '', art: 'forest'}
];
const HOME_PIN = {title: 'Home', where: 'my mountain hut in the Alps', lat: 47.2, lon: 11.4};

/* ---------- Außen: Museum mit Säulen und Kuppel ---------- */
const musOut = new THREE.Group(); musOut.position.set(MUSH.x, 0, MUSH.z); hhG.add(musOut);
const MW2 = MUS.w / 2, MD2 = MUS.d / 2, cream2 = '#efe6d6';
add(box(MUS.w + 1.6, 7, MUS.d + 1.6), texMat(texFrom(stoneCanvas, 8, 3.5)), 0, -3.4, 0, musOut);
add(box(MUS.w + 0.8, 0.5, MUS.d + 0.8), '#d8cdb8', 0, 0.25, 0, musOut);
add(box(MUS.w, 5.2, MUS.d), cream2, 0, 2.9, 0, musOut);
[-1, 1].forEach(sx => [-1, 1].forEach(k => { add(box(1.2, 2.2, 0.08), '#9fc3d9', sx * MW2 * 0.62 + k * 0.9 * sx, 2.9, MD2 + 0.03, musOut, false); }));
add(box(MUS.w + 0.6, 0.4, MUS.d + 0.6), '#d8cdb8', 0, 5.7, 0, musOut);
for (let i = 0; i < 3; i++) add(box(14.8 + i * 0.6, 0.18, 1.0), '#ddd2bd', 0, 0.09 + i * 0.18 - 0.36 + 0.4, MD2 + 2.2 - i * 0.45, musOut);
add(box(15, 0.5, 2.2), '#ddd2bd', 0, 0.5, MD2 + 1.1, musOut);
const COLS_X = [-6.1, -3.9, -1.7, 1.7, 3.9, 6.1];
COLS_X.forEach(x => { add(cyl(0.34, 0.38, 4.6, 16), '#f6efe2', x, 3.05, MD2 + 1.7, musOut); add(box(0.9, 0.25, 0.9), '#ddd2bd', x, 0.85, MD2 + 1.7, musOut); add(box(0.9, 0.25, 0.9), '#ddd2bd', x, 5.45, MD2 + 1.7, musOut); musExtCols.push({x: MUSH.x + x, z: MUSH.z + MD2 + 1.7, r: 0.4}); });
add(box(14.8, 0.6, 2.4), '#f2eadc', 0, 5.85, MD2 + 1.0, musOut);
{ const sh = new THREE.Shape(); sh.moveTo(-7.4, 0); sh.lineTo(7.4, 0); sh.lineTo(0, 1.9); sh.closePath(); add(new THREE.ExtrudeGeometry(sh, {depth: 2.4, bevelEnabled: false}), M('#f2eadc'), 0, 6.15, MD2 - 0.2, musOut); }
add(new THREE.PlaneGeometry(7, 0.5), sign('MOUNTAIN MUSEUM', 768, 56, '#f2eadc', '#5a4a3a', 44), 0, 5.85, MD2 + 2.22, musOut, false);
add(box(2.6, 3.4, 0.12), '#5a3a22', 0, 2.2, MD2 + 0.04, musOut); add(box(0.06, 3.3, 0.14), '#3a2414', 0, 2.2, MD2 + 0.07, musOut, false);
[-0.4, 0.4].forEach(x => add(sph(0.06, 8), '#d9b46a', x, 2.0, MD2 + 0.12, musOut, false));
add(cyl(3.0, 3.0, 1.2, 28), cream2, 0, 6.5, -0.6, musOut);
add(new THREE.SphereGeometry(3.0, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), M('#5f9f8a'), 0, 7.1, -0.6, musOut);
add(cyl(0.08, 0.08, 1.0, 8), '#d9b46a', 0, 10.5, -0.6, musOut); const finial = add(sph(0.35, 16), M('#7fb8e0'), 0, 11.2, -0.6, musOut);
const BANNERS = [['Travel photos', '#2f5f9a'], ['Giant aquarium', '#2f8f9a'], ['Collection', '#8a63c9']];
[-5, 0, 5].forEach((x, i) => { if (i === 1) return; const [txt, col] = BANNERS[i === 0 ? 0 : 2]; const b = add(new THREE.PlaneGeometry(1.4, 2.6), new THREE.MeshBasicMaterial({map: canvasTex(128, 240, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '800 20px Fredoka, Nunito, sans-serif'; g.textAlign = 'center'; txt.split(' ').forEach((wd, k) => g.fillText(wd, w / 2, 90 + k * 30)); g.beginPath(); g.moveTo(0, h); g.lineTo(w / 2, h - 30); g.lineTo(w, h); g.fillStyle = '#efe6d6'; g.fill(); }), side: THREE.DoubleSide}), x, 3.5, MD2 + 1.75, musOut, false); });
add(new THREE.PlaneGeometry(1.5, 2.6), new THREE.MeshBasicMaterial({map: canvasTex(128, 240, (g, w, h) => { g.fillStyle = '#2f8f9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '800 20px Fredoka, Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('Giant', w / 2, 90); g.fillText('aquarium', w / 2, 120); g.beginPath(); g.moveTo(0, h); g.lineTo(w / 2, h - 30); g.lineTo(w, h); g.fillStyle = '#efe6d6'; g.fill(); }), side: THREE.DoubleSide}), 0, 4.3, MD2 + 0.12, musOut, false).scale.set(0.8, 0.45, 1);
const musFlags = [-1, 1].map(sx => { add(cyl(0.05, 0.05, 4, 8), '#9aa3ad', sx * 8.6, 2.5, MD2 + 2.6, musOut); const f = add(new THREE.PlaneGeometry(1.2, 0.75, 6, 1), new THREE.MeshToonMaterial({color: sx < 0 ? '#c0392b' : '#3f8f5a', gradientMap: grad, side: THREE.DoubleSide}), sx * 8.6 + 0.62, 4.1, MD2 + 2.6, musOut, false); musExtCols.push({x: MUSH.x + sx * 8.6, z: MUSH.z + MD2 + 2.6, r: 0.15}); return f; });
const musLamps = [-1, 1].map(sx => add(box(0.3, 0.4, 0.3), lampOut, sx * 1.6, 3.2, MD2 + 0.2, musOut, false));
musExtCols.push({x0: MUSH.x - MW2 - 0.4, x1: MUSH.x + MW2 + 0.4, z0: MUSH.z - MD2 - 0.4, z1: MUSH.z + MD2 + 0.05});
[[-97, 3.0], [-75, 3.0]].forEach(([x, z]) => { bench(x, z, 0); colsOut.push({x0: x - 0.85, x1: x + 0.85, z0: z - 0.3, z1: z + 0.3}); });
[[-99, -4.5], [-73, -4.8], [-100, 7.6], [-72.5, 7.8]].forEach(([x, z]) => pine(x, z, 1.1 + rnd() * 0.3));
const MUS_DOOR = {x: MUSH.x, z: MUSH.z + MD2};

/* =====================================================================
   INNEN
   ===================================================================== */
const MR = {x0: -15, x1: 15, z0: -12, z1: 7};
const MUSB = {x0: MR.x0 + 0.2, x1: MR.x1 - 0.2, z0: -6.1, z1: 7.2};
const musCols = [];
const marble = texMat(texFrom(canvasOnly(128, 128, (g, w, h) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#e8e0d2' : '#d6cbb8'; g.fillRect(i * 64, j * 64, 64, 64); } g.strokeStyle = 'rgba(150,130,110,.25)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(Math.random() * w, 0); g.bezierCurveTo(Math.random() * w, 40, Math.random() * w, 90, Math.random() * w, h); g.stroke(); } }), 15, 9.5));
add(box(30, 0.2, 19), marble, 0, -0.1, -2.5, musG);
const mWall = M('#efe4d2'), wain = texMat(texFrom(boardCanvas, 6, 0.5), {color: '#d9b890'});
add(box(30.4, 7, 0.3), mWall, 0, 3.5, MR.z0 - 0.15, musG);
[MR.x0, MR.x1].forEach(x => { add(box(0.3, 7, 19.3), mWall, x + (x < 0 ? -0.15 : 0.15), 3.5, -2.5, musG); add(box(0.08, 1.2, 19), wain, x + (x < 0 ? 0.04 : -0.04), 0.6, -2.5, musG); add(box(0.12, 0.08, 19), '#b08a5a', x + (x < 0 ? 0.06 : -0.06), 1.24, -2.5, musG, false); });
[[-15, 7], [15, 7]].forEach(([x, z]) => add(box(0.7, 7, 0.7), '#e2d6c2', x, 3.5, z, musG));
const musLights = [[-10, 0], [0, 1], [10, 0], [0, -4.5]].map(([x, z]) => { const l = new THREE.PointLight(0xffe2b8, 0.55, 16, 2); l.position.set(x, 5.2, z); musG.add(l); add(sph(0.25, 12), new THREE.MeshBasicMaterial({color: 0xfff2d0}), x, 6.2, z, musG, false); link([x, 6.2, z], [x, 7, z], 0.015, '#2b2b2e', musG); return l; });
const musSign = (txt, x, y, z, ry = 0, w = 2.4, col = '#5a4a3a') => { const m = add(new THREE.PlaneGeometry(w, w * 0.18), sign(txt, 512, 92, '#f6efe2', col, 46), x, y, z, musG, false); m.rotation.y = ry; return m; };

/* ---------- Riesenaquarium hinten ---------- */
const AQ = {x0: -12, x1: 12, z0: -11.8, z1: -6.4, y0: 0.5, y1: 5.8};
const aqG = new THREE.Group(); musG.add(aqG);
const AQX = (AQ.x0 + AQ.x1) / 2, AQZ = (AQ.z0 + AQ.z1) / 2, AQW = AQ.x1 - AQ.x0, AQD = AQ.z1 - AQ.z0, AQH = AQ.y1 - AQ.y0;
add(box(AQW + 0.6, AQ.y0, AQD + 0.4), '#3a2a20', AQX, AQ.y0 / 2, AQZ, aqG);
add(new THREE.PlaneGeometry(AQW, AQH), new THREE.MeshBasicMaterial({map: canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5fc8e8'); gr.addColorStop(0.5, '#1f7fb0'); gr.addColorStop(1, '#0d3f66'); g.fillStyle = gr; g.fillRect(0, 0, w, h); })}), AQX, AQ.y0 + AQH / 2, AQ.z0 + 0.05, aqG, false);
[AQ.x0, AQ.x1].forEach(x => { const m = add(new THREE.PlaneGeometry(AQD, AQH), new THREE.MeshBasicMaterial({color: 0x1f6f9a}), x + (x < 0 ? 0.02 : -0.02), AQ.y0 + AQH / 2, AQZ, aqG, false); m.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; });
add(box(AQW, 0.35, AQD), '#f2dca6', AQX, AQ.y0 + 0.17, AQZ, aqG);
const rockGeo2 = new THREE.DodecahedronGeometry(1, 1);
for (let i = 0; i < 14; i++) { const x = AQ.x0 + 0.8 + rnd() * (AQW - 1.6), z = AQ.z0 + 0.5 + rnd() * 2.2, s = 0.4 + rnd() * 0.7; add(rockGeo2, i % 2 ? '#8a8478' : '#9a8f80', x, AQ.y0 + 0.3, z, aqG).scale.set(s * 1.4, s, s); }
const bigSway = [];
const CORAL_COLS = ['#ff7aa8', '#ff9f43', '#c58aff', '#ffd43b', '#ff6a5a', '#7ae0c8', '#ff8fd0'];
function bigCoral(x, z, kind, col, s = 1) {
  const g = new THREE.Group(); g.position.set(x, AQ.y0 + 0.33, z); g.scale.setScalar(s); aqG.add(g);
  if (kind === 0) for (let i = 0; i < 7; i++) { const a = i * 0.9, h = 0.5 + rnd() * 0.5, tx = Math.cos(a) * 0.3, tz = Math.sin(a) * 0.2; link([0, 0, 0], [tx, h, tz], 0.05, col, g); add(sph(0.07, 6), col, tx, h, tz, g, false); link([tx * 0.6, h * 0.6, tz * 0.6], [tx * 1.3, h * 1.15, tz * 1.3], 0.035, col, g); }
  else if (kind === 1) { const b = add(sph(0.4, 16), col, 0, 0.1, 0, g); b.scale.y = 0.65; for (let i = 0; i < 4; i++) add(new THREE.TorusGeometry(0.33 - i * 0.07, 0.025, 4, 18), col, 0, 0.2 + i * 0.04, 0, g, false).rotation.x = Math.PI / 2; }
  else if (kind === 2) for (let i = 0; i < 7; i++) { const x2 = (i % 3 - 1) * 0.14, z2 = (Math.floor(i / 3) - 1) * 0.14, h = 0.3 + rnd() * 0.4; add(cyl(0.06, 0.07, h, 8), col, x2, h / 2, z2, g, false); add(new THREE.TorusGeometry(0.06, 0.02, 4, 10), '#ffffff', x2, h, z2, g, false).rotation.x = Math.PI / 2; }
  else if (kind === 3) { const f = add(new THREE.CircleGeometry(0.7, 18, 0, Math.PI), new THREE.MeshToonMaterial({color: col, gradientMap: grad, side: THREE.DoubleSide}), 0, 0, 0, g, false); bigSway.push({p: f, a: rnd() * 6, k: 0.08, axis: 'y'}); }
  else if (kind === 4) { add(cyl(0.18, 0.22, 0.12, 10), '#c9506a', 0, 0.06, 0, g, false); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.28, r = 0.08 + (i % 3) * 0.05, p = new THREE.Group(); p.position.set(Math.cos(a) * r, 0.1, Math.sin(a) * r); g.add(p); add(cyl(0.02, 0.025, 0.35, 4), col, 0, 0.17, 0, p, false); add(sph(0.035, 5), '#c8ff9a', 0, 0.35, 0, p, false); bigSway.push({p, a, k: 0.35}); } }
  else { for (let i = 0; i < 3; i++) { const p = new THREE.Group(); p.position.set((i - 1) * 0.15, 0, 0); g.add(p); add(box(0.1, 3.2 + rnd(), 0.02), i % 2 ? '#3fa05a' : '#6fbf4a', 0, 1.7, 0, p, false); bigSway.push({p, a: rnd() * 6, k: 0.1}); } }
  return g;
}
for (let i = 0; i < 46; i++) { const x = AQ.x0 + 0.6 + rnd() * (AQW - 1.2), z = AQ.z0 + 0.4 + rnd() * (AQD - 1.4), kind = i % 6; bigCoral(x, z, kind, CORAL_COLS[i % CORAL_COLS.length], 0.8 + rnd() * 0.7); }
const rays = [];
for (let i = 0; i < 6; i++) { const r = add(new THREE.PlaneGeometry(1.2, AQH), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.06, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}), AQ.x0 + 2 + i * 4, AQ.y0 + AQH / 2, AQZ - 0.6, aqG, false); r.rotation.z = 0.25; rays.push(r); }
// Walhai
const sharkTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#3d4f63'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8e2ea'; g.fillRect(0, h * 0.72, w, h * 0.28); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 160; i++) { const x = Math.random() * w, y = Math.random() * h * 0.7; g.beginPath(); g.arc(x, y, 1.5 + Math.random() * 2.2, 0, 7); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 28 + 10, 0); g.lineTo(i * 28 + 14, h * 0.7); g.stroke(); } });
const shark = new THREE.Group(); aqG.add(shark);
const sharkBody = new THREE.Group(); shark.add(sharkBody);
{ const b = add(sph(1, 24), texMat(sharkTex), 0.3, 0, 0, sharkBody); b.scale.set(1.9, 0.62, 0.8);
  const tailStock = add(new THREE.ConeGeometry(0.5, 1.8, 16), texMat(sharkTex), -2.2, 0.05, 0, sharkBody); tailStock.rotation.z = Math.PI / 2; tailStock.scale.set(1, 1, 0.7);
  add(box(0.4, 0.04, 0.9), '#1e2a36', 2.05, -0.12, 0, sharkBody, false);
  [-1, 1].forEach(sz => add(sph(0.05, 8), '#111', 1.75, 0.12, sz * 0.62, sharkBody, false));
  const df = add(new THREE.ConeGeometry(0.35, 0.8, 4), '#3d4f63', -0.2, 0.75, 0, sharkBody); df.scale.z = 0.15; df.rotation.z = 0.3;
  [-1, 1].forEach(sz => { const p = add(box(0.7, 0.06, 1.1), '#3d4f63', 0.8, -0.35, sz * 0.9, sharkBody); p.rotation.set(sz * 0.3, sz * 0.5, 0); }); }
const sharkTail = new THREE.Group(); sharkTail.position.set(-3.05, 0.05, 0); sharkBody.add(sharkTail);
{ const u = add(box(0.25, 1.2, 0.08), '#3d4f63', -0.3, 0.5, 0, sharkTail); u.rotation.z = -0.6; const l = add(box(0.22, 0.8, 0.08), '#3d4f63', -0.25, -0.35, 0, sharkTail); l.rotation.z = 0.6; }
shark.scale.setScalar(0.95);
// Mantarochen
const manta = new THREE.Group(); aqG.add(manta);
{ add(sph(1, 16), '#2b3440', 0, 0, 0, manta).scale.set(0.75, 0.14, 0.7); add(sph(1, 16), '#f2f2f0', 0, -0.03, 0, manta, false).scale.set(0.7, 0.11, 0.65);
  [-1, 1].forEach(sz => { const c = add(box(0.35, 0.06, 0.1), '#2b3440', 0.75, 0, sz * 0.22, manta, false); c.rotation.y = -sz * 0.3; });
  link([-0.6, 0, 0], [-2.0, 0.05, 0], 0.02, '#2b3440', manta); }
const mantaWings = [-1, 1].map(sz => { const p = new THREE.Group(); p.position.set(0, 0, sz * 0.5); manta.add(p); const sh = new THREE.Shape(); sh.moveTo(0.6, 0); sh.lineTo(-0.5, 0); sh.lineTo(-0.1, 1.5); sh.closePath(); const w = add(new THREE.ShapeGeometry(sh), new THREE.MeshToonMaterial({color: '#2b3440', gradientMap: grad, side: THREE.DoubleSide}), 0, 0, 0, p, false); w.rotation.x = sz * Math.PI / 2; return p; });
// Meeresschildkröte
const seaTurtle = new THREE.Group(); aqG.add(seaTurtle);
{ add(new THREE.SphereGeometry(0.55, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#6b7a3a', 0, 0, 0, seaTurtle).scale.set(1.2, 0.55, 1); add(cyl(0.6, 0.6, 0.05, 16), '#d8c48a', 0, 0, 0, seaTurtle, false).scale.set(1.15, 1, 0.95); add(sph(0.18, 10), '#8a9a5a', 0.72, 0.05, 0, seaTurtle); [-1, 1].forEach(sz => add(sph(0.025, 6), '#111', 0.85, 0.1, sz * 0.09, seaTurtle, false)); }
const turtleFl = [[0.35, 1], [0.35, -1], [-0.45, 1], [-0.45, -1]].map(([x, sz]) => { const p = new THREE.Group(); p.position.set(x, 0, sz * 0.5); seaTurtle.add(p); add(box(x > 0 ? 0.3 : 0.2, 0.04, x > 0 ? 0.6 : 0.3), '#8a9a5a', 0, 0, sz * (x > 0 ? 0.3 : 0.15), p, false); return {p, sz, front: x > 0}; });
// Fischschwärme
const FISH_N = 84, fishIM = new THREE.InstancedMesh(sph(1, 8), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), FISH_N); aqG.add(fishIM);
const FISH_COL = ['#ffd43b', '#4ad0ff', '#ff7a1a', '#ffffff'], fishD = new THREE.Object3D();
const fishData = Array.from({length: FISH_N}, (_, i) => ({sc: i % 3, ox: (Math.random() - 0.5) * 1.6, oy: (Math.random() - 0.5) * 0.8, oz: (Math.random() - 0.5) * 1.2, ph: Math.random() * 6, s: 0.08 + (i % 3) * 0.03}));
fishData.forEach((f, i) => fishIM.setColorAt(i, new THREE.Color(FISH_COL[(f.sc + (i % 5 === 0 ? 1 : 0)) % 4])));
if (fishIM.instanceColor) fishIM.instanceColor.needsUpdate = true;
// Glas, Rahmen, Schilder
add(new THREE.PlaneGeometry(AQW, AQH), new THREE.MeshBasicMaterial({color: 0x9fe0ff, transparent: true, opacity: 0.1, depthWrite: false}), AQX, AQ.y0 + AQH / 2, AQ.z1, aqG, false);
add(box(AQW + 0.4, 0.35, 0.35), '#2b2b30', AQX, AQ.y1 + 0.15, AQ.z1, aqG); add(box(AQW + 0.4, 0.3, 0.35), '#2b2b30', AQX, AQ.y0, AQ.z1, aqG);
for (let x = AQ.x0; x <= AQ.x1 + 0.01; x += AQW / 4) add(box(0.2, AQH, 0.25), '#2b2b30', x, AQ.y0 + AQH / 2, AQ.z1, aqG);
musSign('Giant aquarium', 0, 6.4, AQ.z1 + 0.2, 0, 3.6, '#1f6f9a');
musSign('Whale shark · the biggest fish in the sea', -6, 0.25, AQ.z1 + 0.19, 0, 3.4, '#1f6f9a').position.y = 0.32;
musSign('Manta ray · glides like a bird', 6, 0.25, AQ.z1 + 0.19, 0, 3.4, '#1f6f9a').position.y = 0.32;
const aqBlue = new THREE.PointLight(0x5fd0ff, 0.9, 12, 2); aqBlue.position.set(0, 3, -5.4); musG.add(aqBlue);
musCols.push({x0: AQ.x0 - 0.3, x1: AQ.x1 + 0.3, z0: AQ.z0, z1: AQ.z1 + 0.25});
// Quallensäulen
const jellies = [];
[-13.5, 13.5].forEach((x, k) => {
  const z = -8.8; add(cyl(0.95, 0.95, 0.5, 20), '#2b2b30', x, 0.25, z, musG); add(cyl(0.95, 0.95, 0.3, 20), '#2b2b30', x, 5.65, z, musG);
  add(cyl(0.85, 0.85, 5, 20, 1, true), new THREE.MeshBasicMaterial({color: k ? 0x3a2a6a : 0x2a1a4a, side: THREE.BackSide}), x, 3.0, z, musG, false);
  add(cyl(0.9, 0.9, 5, 20, 1, true), new THREE.MeshBasicMaterial({color: 0xc8a0ff, transparent: true, opacity: 0.12, depthWrite: false}), x, 3.0, z, musG, false);
  const jl = new THREE.PointLight(k ? 0xff8ad8 : 0xb08aff, 0.5, 5, 2); jl.position.set(x, 3, z + 0.8); musG.add(jl);
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Group(); musG.add(g); const col = [0xffb3e6, 0xc8a0ff, 0x9fe0ff][(i + k) % 3];
    const bell = add(new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.75}), 0, 0, 0, g, false);
    const tents = []; for (let t2 = 0; t2 < 6; t2++) { const a = t2 / 6 * 6.28; tents.push(link([Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12], [Math.cos(a) * 0.1, -0.5, Math.sin(a) * 0.1], 0.008, new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.6}), g)); }
    jellies.push({g, bell, x: x + (i - 1) * 0.3, z: z + (i % 2) * 0.2 - 0.1, y0: 1.2 + i * 1.4, ph: i * 2 + k});
  }
  musCols.push({x, z, r: 1.05});
});
// Bänke vor dem Aquarium
[[-5, -4.2], [5, -4.2]].forEach(([x, z]) => { const b = bench(0, 0, 0); outG.remove(b); b.position.set(x, 0, z); b.rotation.y = Math.PI; b.scale.set(1.3, 1, 1); musG.add(b); musCols.push({x0: x - 1.1, x1: x + 1.1, z0: z - 0.3, z1: z + 0.3}); });

/* ---------- Weltkugel in der Mitte ---------- */
const GLB = {x: 0, z: -1.4, y: 2.35, r: 1.45};
const WORLD = {
  na: [[-168, 66], [-140, 70], [-110, 72], [-80, 72], [-62, 60], [-55, 50], [-70, 44], [-75, 35], [-80, 25], [-97, 26], [-97, 18], [-87, 15], [-80, 8], [-90, 15], [-105, 20], [-117, 32], [-125, 40], [-125, 50], [-135, 58], [-150, 60], [-165, 62]],
  gl: [[-50, 60], [-40, 65], [-20, 70], [-20, 80], [-40, 83], [-60, 80], [-70, 77], [-55, 70]],
  sa: [[-80, 10], [-60, 10], [-50, 0], [-35, -5], [-40, -20], [-50, -30], [-58, -38], [-65, -55], [-72, -50], [-73, -40], [-71, -20], [-80, -5]],
  eu: [[-10, 36], [0, 43], [-5, 48], [-2, 50], [5, 53], [8, 57], [5, 62], [15, 69], [28, 71], [40, 67], [40, 60], [30, 55], [30, 45], [25, 40], [20, 40], [15, 45], [12, 44], [16, 38], [10, 44], [3, 42], [-9, 39]],
  uk: [[-6, 50], [1, 51], [2, 53], [-1, 57], [-4, 59], [-6, 57], [-5, 54], [-3, 52]],
  af: [[-17, 15], [-15, 28], [-8, 35], [10, 37], [20, 32], [32, 31], [35, 25], [43, 12], [51, 11], [40, -3], [40, -15], [33, -26], [20, -35], [15, -25], [12, -6], [8, 4], [-5, 5], [-12, 8]],
  as: [[28, 42], [40, 40], [48, 30], [56, 24], [60, 25], [67, 24], [72, 20], [77, 8], [80, 15], [88, 22], [92, 20], [98, 16], [100, 13], [104, 2], [106, 10], [109, 20], [121, 30], [122, 40], [130, 43], [142, 47], [140, 55], [155, 60], [165, 62], [180, 66], [180, 72], [140, 73], [110, 77], [80, 73], [60, 70], [45, 68], [40, 60], [40, 45], [30, 45]],
  au: [[114, -22], [114, -34], [130, -32], [140, -38], [150, -38], [153, -28], [145, -15], [142, -11], [136, -12], [130, -12], [122, -17]],
  jp: [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45], [139, 42], [135, 36]],
  md: [[44, -25], [50, -15], [49, -12], [43, -16]], nz: [[167, -46], [174, -41], [178, -38], [172, -35], [170, -44]], id: [[95, 5], [105, -6], [115, -8], [120, -9], [110, -3], [100, 0]]
};
const globeTex = canvasTex(1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5fb0d8'); gr.addColorStop(0.5, '#3f8fc8'); gr.addColorStop(1, '#5fb0d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; for (let i = 1; i < 12; i++) { g.beginPath(); g.moveTo(i * w / 12, 0); g.lineTo(i * w / 12, h); g.stroke(); } for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
  const P2 = ([lo, la]) => [(lo + 180) / 360 * w, (90 - la) / 180 * h];
  Object.values(WORLD).forEach(poly => { g.beginPath(); poly.forEach((p, i) => { const [x, y] = P2(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = '#8fc46a'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#6fa24a'; g.stroke(); });
  g.fillStyle = '#f4f7fb'; g.fillRect(0, h * 0.9, w, h * 0.1); g.fillRect(0, 0, w, h * 0.04);
  g.fillStyle = '#d9c48a'; [[20, 25, 40, 12], [55, 24, 18, 9], [130, -25, 22, 10]].forEach(([lo, la, rw, rh]) => { const [x, y] = P2([lo, la]); g.beginPath(); g.ellipse(x, y, rw, rh, 0, 0, 7); g.fill(); });
});
const globeG = new THREE.Group(); globeG.position.set(GLB.x, GLB.y, GLB.z); musG.add(globeG);
add(cyl(0.9, 1.1, 0.25, 24), '#5a3a22', GLB.x, 0.12, GLB.z, musG); add(cyl(0.12, 0.2, GLB.y - GLB.r - 0.1, 12), '#d9b46a', GLB.x, (GLB.y - GLB.r) / 2 + 0.1, GLB.z, musG);
const tilt = new THREE.Group(); tilt.rotation.z = 0.41; globeG.add(tilt);
add(new THREE.TorusGeometry(GLB.r + 0.12, 0.05, 8, 48), '#d9b46a', 0, 0, 0, tilt).rotation.y = Math.PI / 2;
const globe = add(new THREE.SphereGeometry(GLB.r, 48, 32), texMat(globeTex), 0, 0, 0, tilt);
const latLon = (la, lo, r) => { const phi = (lo + 180) / 360 * Math.PI * 2, th = (90 - la) / 180 * Math.PI; return new THREE.Vector3(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th)); };
const pins = [];
function addPin(p, col) { const v = latLon(p.lat, p.lon, GLB.r), n = v.clone().normalize(); const g = new THREE.Group(); g.position.copy(v); g.quaternion.setFromUnitVectors(UP, n); globe.add(g); add(cyl(0.012, 0.012, 0.25, 6), '#2b2b2e', 0, 0.12, 0, g, false); add(sph(0.06, 10), col, 0, 0.26, 0, g, false); pins.push({g, p}); }
addPin(HOME_PIN, '#3f8f5a'); TRAVEL.forEach(tr => { if (tr.lat != null && tr.lon != null) addPin(tr, '#e2452a'); });
let globeSpin = 0.15, globeTarget = null;
musCols.push({x: GLB.x, z: GLB.z, r: 1.7});
musSign('The world · F to spin', GLB.x, 0.42, GLB.z + 1.15, 0, 2.2).rotation.x = -0.5;

/* ---------- Reisefotos (links) ---------- */
function postcardArt(kind, title, n) {
  return canvasOnly(640, 480, (g, w, h) => {
    const sky = {beach: ['#8fd4f0', '#fff0c8'], city: ['#ffb38a', '#ffe6c8'], desert: ['#ffcf8a', '#fff0d0'], aurora: ['#0d1b3a', '#1f3a5a'], lake: ['#9fd0ef', '#e8f4ff'], island: ['#6fd0e8', '#fff6d8'], forest: ['#bfe3c8', '#f0fff0'], harbour: ['#a8c4dc', '#e8eef4']}[kind];
    const gr = g.createLinearGradient(0, 0, 0, h * 0.65); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const tri = (x, y, s, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - s, y); g.lineTo(x, y - s * 1.2); g.lineTo(x + s, y); g.fill(); };
    if (kind === 'beach' || kind === 'island') { g.fillStyle = '#3fb0d0'; g.fillRect(0, h * 0.55, w, h * 0.2); g.fillStyle = '#f2dca6'; g.beginPath(); g.ellipse(w * 0.5, h * 0.92, w * 0.7, h * 0.25, 0, 0, 7); g.fill(); if (kind === 'island') { g.fillStyle = '#5fae4a'; g.beginPath(); g.ellipse(w * 0.7, h * 0.56, 90, 30, 0, Math.PI, 0); g.fill(); } g.strokeStyle = '#7a5232'; g.lineWidth = 10; g.beginPath(); g.moveTo(w * 0.25, h * 0.85); g.quadraticCurveTo(w * 0.22, h * 0.6, w * 0.3, h * 0.42); g.stroke(); g.fillStyle = '#3f8f4a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(w * 0.3 + Math.cos(i * 1.3) * 40, h * 0.42 + Math.sin(i * 1.3) * 14, 50, 12, i * 1.3, 0, 7); g.fill(); } g.fillStyle = '#fff6b0'; g.beginPath(); g.arc(w * 0.8, h * 0.2, 36, 0, 7); g.fill(); }
    else if (kind === 'city') { g.fillStyle = '#ffd27a'; g.beginPath(); g.arc(w * 0.7, h * 0.45, 60, 0, 7); g.fill(); for (let i = 0; i < 14; i++) { const bw = 30 + (i * 37) % 40, bh = 80 + (i * 53) % 160; g.fillStyle = i % 2 ? '#5a4a6a' : '#6a5a7a'; g.fillRect(i * 48 - 10, h * 0.75 - bh, bw, bh); g.fillStyle = '#ffe9a0'; for (let k = 0; k < 6; k++) g.fillRect(i * 48 - 4 + (k % 2) * 12, h * 0.75 - bh + 12 + Math.floor(k / 2) * 22, 6, 8); } g.fillStyle = '#3a3a4a'; g.fillRect(0, h * 0.75, w, h * 0.25); }
    else if (kind === 'desert') { g.fillStyle = '#fff3c0'; g.beginPath(); g.arc(w * 0.75, h * 0.25, 40, 0, 7); g.fill(); g.fillStyle = '#e8b06a'; g.beginPath(); g.moveTo(0, h * 0.75); g.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.6, h * 0.72); g.quadraticCurveTo(w * 0.8, h * 0.58, w, h * 0.7); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = '#4f8a3e'; g.fillRect(w * 0.2, h * 0.55, 18, 90); g.fillRect(w * 0.2 - 22, h * 0.62, 22, 12); g.fillRect(w * 0.2 - 22, h * 0.52, 12, 22); }
    else if (kind === 'aurora') { for (let i = 0; i < 3; i++) { g.strokeStyle = ['rgba(120,255,180,.6)', 'rgba(160,120,255,.5)', 'rgba(100,220,255,.5)'][i]; g.lineWidth = 30 - i * 6; g.beginPath(); g.moveTo(0, 120 + i * 30); g.bezierCurveTo(w * 0.3, 40 + i * 40, w * 0.6, 200, w, 90 + i * 25); g.stroke(); } g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) g.fillRect(Math.random() * w, Math.random() * h * 0.5, 2, 2); tri(w * 0.3, h * 0.8, 160, '#e8eef6'); tri(w * 0.75, h * 0.8, 200, '#d8e2ee'); g.fillStyle = '#1a2a3a'; g.fillRect(0, h * 0.8, w, h * 0.2); }
    else if (kind === 'lake' || kind === 'forest') { tri(w * 0.3, h * 0.6, 180, '#8a9fb8'); tri(w * 0.7, h * 0.6, 220, '#7a8fa8'); g.fillStyle = kind === 'lake' ? '#4f9ad0' : '#6fae5a'; g.fillRect(0, h * 0.6, w, h * 0.4); for (let i = 0; i < 9; i++) tri(i * 80 + 20, h * (kind === 'lake' ? 0.62 : 0.8), 34, '#2f6b45'); }
    else { g.fillStyle = '#5a7a9a'; g.fillRect(0, h * 0.62, w, h * 0.38); g.fillStyle = '#c0392b'; for (let i = 0; i < 4; i++) g.fillRect(60 + i * 140, h * 0.3, 14, h * 0.32); g.fillRect(40, h * 0.3, w * 0.8, 12); [['#e2452a', 0], ['#2f5f9a', 1], ['#3f8f5a', 2], ['#d9a52f', 3]].forEach(([c, k]) => { g.fillStyle = c; g.fillRect(120 + k * 70, h * 0.52, 60, 30); }); g.fillStyle = '#8a3a2a'; g.fillRect(w * 0.05, h * 0.38, 90, 120); }
    g.fillStyle = 'rgba(255,255,255,.88)'; g.fillRect(0, h - 70, w, 70); g.fillStyle = '#3a2a20'; g.font = '800 34px Fredoka, Nunito, sans-serif'; g.textAlign = 'left'; g.fillText(title, 24, h - 26);
    g.save(); g.translate(w - 110, 70); g.rotate(-0.25); g.strokeStyle = 'rgba(200,60,50,.85)'; g.lineWidth = 5; g.strokeRect(-80, -34, 160, 68); g.fillStyle = 'rgba(200,60,50,.9)'; g.font = '900 22px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('PHOTO', 0, -4); g.fillText('COMING SOON', 0, 22); g.restore();
  });
}
const FRAMES = [[-14.8, -4.0, Math.PI / 2], [-14.8, -1.2, Math.PI / 2], [-14.8, 1.6, Math.PI / 2], [-14.8, 4.4, Math.PI / 2], [-9.62, -1.5, -Math.PI / 2], [-9.62, 1.5, -Math.PI / 2], [-9.28, -1.5, Math.PI / 2], [-9.28, 1.5, Math.PI / 2]];
add(box(0.3, 3.4, 6.4), mWall, -9.45, 1.7, 0, musG); add(box(0.4, 0.15, 6.6), '#b08a5a', -9.45, 3.45, 0, musG);
musCols.push({x0: -9.65, x1: -9.25, z0: -3.25, z1: 3.25});
const travelMats = TRAVEL.map((tr, i) => {
  const [x, z, ry] = FRAMES[i], g = new THREE.Group(); g.position.set(x, 1.9, z); g.rotation.y = ry; musG.add(g);
  add(box(2.0, 1.56, 0.08), '#6b4528', 0, 0, 0.0, g); add(box(1.84, 1.4, 0.02), '#f6efe2', 0, 0, 0.05, g, false);
  const cnv = postcardArt(tr.art, tr.title, i), mat = new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(cnv)});
  if (tr.src) { try { new THREE.TextureLoader().load(tr.src, tx => { mat.map = tx; mat.needsUpdate = true; }); } catch (e) {} }
  add(new THREE.PlaneGeometry(1.6, 1.2), mat, 0, 0, 0.065, g, false);
  const pl = add(new THREE.PlaneGeometry(1.1, 0.2), sign(tr.title, 256, 46, '#f6efe2', '#3a2a20', 22), 0, -1.0, 0.03, g, false);
  return {g, cnv, mat, tr, x: x + Math.sin(ry) * 1.1, z: z + Math.cos(ry) * 1.1};
});
musSign('Travel photos', -12.2, 4.3, 6.6, 0, 3, '#2f5f9a');
{ const b = bench(0, 0, 0); outG.remove(b); b.position.set(-12.3, 0, 0); b.rotation.y = -Math.PI / 2; musG.add(b); musCols.push({x0: -12.6, x1: -12.0, z0: -0.85, z1: 0.85}); }

/* ---------- Sammlung (rechts) mit Professor Pfiff ---------- */
const ITEMS = [
  {id: 'amethyst', name: 'Amethyst crystal', place: 'out', x: -61.3, z: 5.9, hint: 'Something purple sparkles near the summit cross.'},
  {id: 'edelweiss', name: 'Edelweiss', place: 'out', x: -49.6, z: 8.8, hint: 'The marmots guard a rare white flower.'},
  {id: 'ammonite', name: 'Ammonite fossil', place: 'out', x: -39.0, z: 7.6, hint: 'An ancient spiral lies near the cow meadow.'},
  {id: 'cowbell', name: 'Golden cowbell', place: 'out', x: -14.0, z: -2.6, hint: 'Something golden is hiding in the barn.'},
  {id: 'watch', name: 'Pocket watch', place: 'out', x: 13.9, z: 1.75, hint: 'Someone lost their watch by the pond bench.'},
  {id: 'bottle', name: 'Message in a bottle', place: 'out', x: 8.7, z: -3.4, hint: 'A bottle drifted into the reeds of the pond.'},
  {id: 'horseshoe', name: 'Lucky horseshoe', place: 'out', x: 31.7, z: -3.0, hint: 'Toni\'s woodpile hides a lucky charm.'},
  {id: 'cone', name: 'Golden pine cone', place: 'out', x: 58.9, z: 5.0, hint: 'A shiny cone fell from a tree past Jonas\' hut.'},
  {id: 'postcard', name: 'Vintage postcard', place: 'out', x: 73.6, z: 3.5, hint: 'An old postcard lies near Rosa\'s chalkboard.'},
  {id: 'wings', name: 'Pilot wings', place: 'out', x: 118.3, z: 2.6, hint: 'A pilot dropped a badge by the windsock.'},
  {id: 'anchor', name: 'Anchor charm', place: 'hh', x: 24.5, z: -2.2, hint: 'In Hamburg, look near the lighthouse.'},
  {id: 'shipbottle', name: 'Ship in a bottle', place: 'hh', x: -33.6, z: 4.6, hint: 'In Hamburg, check the old warehouses.'}
];
function itemMesh(id) {
  const g = new THREE.Group();
  if (id === 'amethyst') { add(sph(0.12, 8), '#8a8478', 0, 0.05, 0, g); [[0, 0.22, 0], [0.08, 0.16, 0.4], [-0.08, 0.15, -0.5], [0.03, 0.13, 1.4]].forEach(([x, h, r]) => { const c = add(new THREE.ConeGeometry(0.045, h, 6), '#a46ad8', x, 0.1 + h / 2, 0, g); c.rotation.z = r * 0.4; }); }
  else if (id === 'edelweiss') { add(cyl(0.01, 0.01, 0.2, 5), '#7a9a6a', 0, 0.1, 0, g); for (let i = 0; i < 7; i++) { const p = add(sph(1, 6), '#f6f4ee', Math.cos(i * 0.9) * 0.06, 0.21, Math.sin(i * 0.9) * 0.06, g); p.scale.set(0.05, 0.015, 0.02); p.rotation.y = -i * 0.9; } add(sph(0.03, 6), '#e8d27a', 0, 0.22, 0, g); }
  else if (id === 'ammonite') { for (let i = 0; i < 5; i++) add(new THREE.TorusGeometry(0.03 + i * 0.025, 0.018, 6, 14), i % 2 ? '#c9b48a' : '#b09a70', 0, 0.12, 0, g).rotation.y = 0; g.children.forEach(c => { c.rotation.x = 0; }); }
  else if (id === 'cowbell') { add(cyl(0.06, 0.11, 0.16, 12), '#e8c24a', 0, 0.12, 0, g); add(new THREE.TorusGeometry(0.04, 0.012, 6, 10), '#c9a23a', 0, 0.22, 0, g); add(sph(0.025, 6), '#a5822a', 0, 0.04, 0, g); }
  else if (id === 'watch') { const d = add(cyl(0.09, 0.09, 0.025, 18), '#e8c24a', 0, 0.12, 0, g); d.rotation.x = Math.PI / 2; add(cyl(0.075, 0.075, 0.01, 18), '#fffaf0', 0, 0.12, 0.014, g, false).rotation.x = Math.PI / 2; add(box(0.005, 0.05, 0.004), '#2b2b2e', 0, 0.135, 0.02, g, false); add(new THREE.TorusGeometry(0.025, 0.008, 6, 10), '#e8c24a', 0, 0.23, 0, g); }
  else if (id === 'bottle') { const b = add(cyl(0.05, 0.05, 0.2, 10), new THREE.MeshToonMaterial({color: '#7fc8a0', gradientMap: grad, transparent: true, opacity: 0.7}), 0, 0.06, 0, g); b.rotation.z = Math.PI / 2; add(cyl(0.02, 0.03, 0.06, 8), '#7fc8a0', 0.13, 0.06, 0, g).rotation.z = Math.PI / 2; add(cyl(0.025, 0.025, 0.1, 8), '#fffaf0', 0, 0.06, 0, g, false).rotation.z = Math.PI / 2; }
  else if (id === 'horseshoe') { const h = add(new THREE.TorusGeometry(0.09, 0.025, 6, 16, Math.PI * 1.4), '#9aa3ad', 0, 0.15, 0, g); h.rotation.z = -Math.PI * 0.2 + Math.PI; }
  else if (id === 'cone') { for (let i = 0; i < 5; i++) add(cyl(0.07 - i * 0.012, 0.08 - i * 0.012, 0.05, 8), '#e8c24a', 0, 0.06 + i * 0.045, 0, g); }
  else if (id === 'postcard') { const p = add(box(0.24, 0.005, 0.16), '#f6e7c8', 0, 0.02, 0, g); add(box(0.05, 0.006, 0.06), '#e2452a', 0.08, 0.025, -0.04, g, false); }
  else if (id === 'wings') { [-1, 1].forEach(sx => { const w = add(box(0.14, 0.012, 0.05), '#e8c24a', sx * 0.08, 0.1, 0, g); w.rotation.z = sx * 0.2; }); add(sph(0.035, 8), '#2f5f9a', 0, 0.1, 0, g); }
  else if (id === 'anchor') { add(cyl(0.012, 0.012, 0.22, 6), '#9aa3ad', 0, 0.14, 0, g); add(new THREE.TorusGeometry(0.07, 0.012, 6, 12, Math.PI), '#9aa3ad', 0, 0.06, 0, g).rotation.z = Math.PI; add(new THREE.TorusGeometry(0.025, 0.01, 6, 10), '#9aa3ad', 0, 0.27, 0, g); add(box(0.12, 0.015, 0.015), '#9aa3ad', 0, 0.21, 0, g); }
  else { const b = add(cyl(0.07, 0.07, 0.24, 12), new THREE.MeshToonMaterial({color: '#cfeef8', gradientMap: grad, transparent: true, opacity: 0.55}), 0, 0.08, 0, g); b.rotation.z = Math.PI / 2; add(box(0.12, 0.03, 0.04), '#8a5a36', 0, 0.05, 0, g, false); add(box(0.006, 0.08, 0.006), '#5a3a22', 0, 0.1, 0, g, false); add(new THREE.PlaneGeometry(0.06, 0.05), new THREE.MeshBasicMaterial({color: 0xffffff, side: THREE.DoubleSide}), 0.01, 0.1, 0, g, false).rotation.y = Math.PI / 2; add(cyl(0.025, 0.03, 0.05, 8), '#8a5a36', 0.15, 0.08, 0, g).rotation.z = Math.PI / 2; }
  return g;
}
const COLL_KEY = 'mountainhut-collection';
let coll = {found: [], donated: []};
try { const s = JSON.parse(localStorage.getItem(COLL_KEY) || 'null'); if (s && Array.isArray(s.found)) coll = {found: s.found.filter(x => typeof x === 'string'), donated: (s.donated || []).filter(x => typeof x === 'string')}; } catch (e) {}
const saveColl = () => { try { localStorage.setItem(COLL_KEY, JSON.stringify(coll)); } catch (e) {} };
const sparkTex = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,230,1)'); gr.addColorStop(0.3, 'rgba(255,240,160,.7)'); gr.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); g.fillStyle = '#fff'; g.fillRect(30, 4, 4, 56); g.fillRect(4, 30, 56, 4); });
ITEMS.forEach(it => {
  const par = it.place === 'hh' ? hhG : outG, y = it.place === 'hh' ? 0 : hAt(it.x, it.z);
  const g = new THREE.Group(); g.position.set(it.x, y, it.z); par.add(g);
  const m = itemMesh(it.id); m.scale.setScalar(1.6); g.add(m);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: sparkTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); sp.scale.setScalar(0.5); sp.position.y = 0.45; g.add(sp);
  Object.assign(it, {g, m, sp, y}); g.visible = !coll.found.includes(it.id);
});
// Vitrinen
const VIT = [];
const vitX = [7.9, 10.0, 12.1, 14.2], vitZ = [-3.9, -1.4, 1.1];
ITEMS.forEach((it, i) => {
  const x = vitX[i % 4], z = vitZ[Math.floor(i / 4)], g = new THREE.Group(); g.position.set(x, 0, z); musG.add(g);
  add(box(0.95, 0.95, 0.95), '#f6efe2', 0, 0.47, 0, g); add(box(1.05, 0.08, 1.05), '#d9b46a', 0, 0.98, 0, g);
  add(box(0.86, 0.8, 0.86), new THREE.MeshToonMaterial({color: '#e8f8ff', gradientMap: grad, transparent: true, opacity: 0.22, depthWrite: false}), 0, 1.42, 0, g, false);
  add(box(0.92, 0.06, 0.92), '#d9b46a', 0, 1.85, 0, g);
  const m = itemMesh(it.id); m.position.y = 1.04; m.scale.setScalar(1.8); g.add(m);
  const q = add(new THREE.PlaneGeometry(0.4, 0.4), new THREE.MeshBasicMaterial({map: canvasTex(64, 64, (c) => { c.fillStyle = '#c9b8a0'; c.font = '900 48px Fredoka, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 32, 36); }), transparent: true}), 0, 1.35, 0, g, false);
  const plate = add(new THREE.PlaneGeometry(0.85, 0.16), sign('???', 256, 48, '#f6efe2', '#3a2a20', 22), 0, 0.62, 0.48, g, false);
  musCols.push({x0: x - 0.55, x1: x + 0.55, z0: z - 0.55, z1: z + 0.55});
  VIT.push({it, g, m, q, plate});
});
function refreshVitrines() { VIT.forEach(v => { const d = coll.donated.includes(v.it.id); v.m.visible = d; v.q.visible = !d; v.plate.material = d ? sign(v.it.name, 256, 48, '#f6efe2', '#3a2a20', 22) : v.plate.material; }); }
refreshVitrines();
musSign('Collection', 11, 4.3, 6.6, 0, 3, '#8a63c9');
// Professor Pfiff
const CUR = {x: 11, z: 4.0};
const curator = new THREE.Group(); curator.position.set(CUR.x, 0, CUR.z); musG.add(curator);
add(box(2.4, 1.0, 0.7), '#6b4528', 0, 0.5, 0.75, curator); add(box(2.5, 0.08, 0.8), '#3a2414', 0, 1.02, 0.75, curator);
add(box(0.5, 0.04, 0.35), '#f6efe2', -0.6, 1.07, 0.72, curator, false); add(cyl(0.05, 0.05, 0.12, 8), '#2f4a6a', 0.7, 1.1, 0.7, curator, false);
const curB = new THREE.Group(); curB.scale.setScalar(2.4); curator.add(curB);
add(sph(1, 14), '#9a6b42', 0, 0.3, 0, curB).scale.set(0.19, 0.27, 0.17); add(sph(1, 10), '#c9a37a', 0, 0.26, 0.08, curB, false).scale.set(0.13, 0.19, 0.1);
const curHead = new THREE.Group(); curHead.position.set(0, 0.6, 0.02); curB.add(curHead);
add(sph(0.13, 14), '#9a6b42', 0, 0, 0, curHead); add(sph(1, 8), '#e8d2a8', 0, -0.04, 0.1, curHead, false).scale.set(0.07, 0.05, 0.05); add(sph(0.018, 6), '#2b1d16', 0, -0.01, 0.15, curHead, false);
[-1, 1].forEach(sx => { add(sph(0.02, 6), '#111', sx * 0.055, 0.03, 0.115, curHead, false); add(new THREE.TorusGeometry(0.033, 0.006, 6, 16), '#d9b46a', sx * 0.055, 0.03, 0.125, curHead, false); add(sph(0.035, 6), '#7a5232', sx * 0.09, 0.1, -0.02, curHead, false); const bt = add(new THREE.ConeGeometry(0.04, 0.07, 4), '#c0392b', sx * 0.04, 0.43, 0.15, curB, false); bt.rotation.z = sx * Math.PI / 2; });
add(box(0.04, 0.008, 0.01), '#d9b46a', 0, 0.03, 0.128, curHead, false); add(sph(0.022, 6), '#c0392b', 0, 0.43, 0.16, curB, false);
musCols.push({x0: CUR.x - 1.3, x1: CUR.x + 1.3, z0: CUR.z - 0.4, z1: CUR.z + 1.15});
const curNpc = {name: 'Professor Pfiff', x: CUR.x, z: CUR.z, g: {position: {y: 1.4}}, inside: false};
let curTalkT = 0;
function curSay(text) { bubbleNpc = curNpc; curTalkT = 4; say('Professor Pfiff', text, [700, 400]); }
XACT.curator = { where: 'museum', label: () => coll.found.some(id => !coll.donated.includes(id)) ? 'donate your finds to Professor Pfiff' : 'talk to Professor Pfiff', test: () => dist2(P.x, P.z, CUR.x, CUR.z + 1.7) < 1.4, run() {
  const fresh = coll.found.filter(id => !coll.donated.includes(id));
  if (fresh.length) {
    coll.donated.push(...fresh); saveColl(); refreshVitrines(); SFX.whistle(0.06); heartsAt(CUR.x, 2.6, CUR.z, 3);
    const names = fresh.map(id => ITEMS.find(i => i.id === id).name);
    curSay(coll.donated.length >= ITEMS.length ? 'Pfiiiet! The collection is COMPLETE! You are a true explorer!' : `Oh my whiskers! ${names.length > 1 ? names.length + ' new treasures' : (/^[aeiou]/i.test(names[0]) ? 'An ' : 'A ') + names[0].toLowerCase()}! Into the showcase it goes. ${coll.donated.length} of ${ITEMS.length} now.`);
    if (coll.donated.length >= ITEMS.length) toast('Collection complete! Thank you, explorer!');
  } else {
    const missing = ITEMS.filter(i => !coll.found.includes(i.id));
    curSay(!coll.donated.length ? `Welcome to the museum! I collect treasures from all over the valley. ${ITEMS.length} are hidden out there. Look for things that sparkle!` : missing.length ? `Pfiff! A little tip: ${missing[Math.floor(Math.random() * missing.length)].hint}` : 'Everything is found. What a collection!');
  }
} };
XACT.collect = { where: 'any', label: () => `pick up the ${nearItem().name.toLowerCase()}`, test: () => (place === 'out' || place === 'hh' || place === 'ra') && !!nearItem(), run() {
  const it = nearItem(); coll.found.push(it.id); saveColl(); it.g.visible = false; SFX.clink(0.07); heartsAt(it.x, it.y + 0.8, it.z, 2);
  toast(`Found: ${it.name}! (${coll.found.length} of ${ITEMS.length}) Bring it to Professor Pfiff in the museum.`);
} };
const nearItem = () => ITEMS.find(it => it.place === place && it.g.visible && Math.hypot(P.x - it.x, P.z - it.z) < (place === 'ra' ? 1.5 : 1.25) && (place !== 'ra' || Math.abs(py + 0.5 - it.y) < 1.8));

/* ---------- Gästebuch-Wand und Pult ---------- */
const GB = {x: -4.6, z: 1.6};
const gbCanvas = canvasOnly(1024, 640, () => {}), gbTex = new THREE.CanvasTexture(gbCanvas);
const gbG = new THREE.Group(); gbG.position.set(GB.x, 0, GB.z); musG.add(gbG);
[-2.2, 2.2].forEach(x => add(box(0.15, 3.4, 0.15), '#6b4528', x, 1.7, 0, gbG));
add(box(4.6, 2.9, 0.12), '#b08a5a', 0, 1.95, 0, gbG); add(new THREE.PlaneGeometry(4.4, 2.75), new THREE.MeshBasicMaterial({map: gbTex}), 0, 1.95, 0.065, gbG, false);
musCols.push({x0: GB.x - 2.35, x1: GB.x + 2.35, z0: GB.z - 0.2, z1: GB.z + 0.2});
const lect = new THREE.Group(); lect.position.set(GB.x, 0, GB.z + 1.5); musG.add(lect);
add(cyl(0.08, 0.12, 1.0, 8), '#5a3a22', 0, 0.5, 0, lect); const lt = add(box(0.9, 0.06, 0.6), '#6b4528', 0, 1.05, 0, lect); lt.rotation.x = 0.35;
[-1, 1].forEach(sx => { const p = add(box(0.38, 0.03, 0.5), '#fffaf0', sx * 0.2, 1.11, 0.0, lect, false); p.rotation.set(0.35, 0, -sx * 0.08); });
add(cyl(0.006, 0.006, 0.25, 5), '#2b2b2e', 0.32, 1.2, 0.05, lect, false).rotation.z = 0.8;
musCols.push({x: GB.x, z: GB.z + 1.5, r: 0.4});
const CARDS = [['#3f8fc8', '#ffffff', 'mountain'], ['#e2452a', '#fff6e8', 'heart'], ['#3f8f5a', '#f0fff0', 'flower'], ['#2a2a5a', '#fff6c0', 'star']];
function drawCardIcon(g, kind, x, y, s, col) {
  g.fillStyle = col;
  if (kind === 'mountain') { g.beginPath(); g.moveTo(x - s, y + s * 0.6); g.lineTo(x - s * 0.2, y - s * 0.6); g.lineTo(x + s * 0.3, y); g.lineTo(x + s * 0.6, y - s * 0.3); g.lineTo(x + s, y + s * 0.6); g.fill(); }
  else if (kind === 'heart') { g.beginPath(); g.moveTo(x, y + s * 0.7); g.bezierCurveTo(x - s * 1.2, y - s * 0.1, x - s * 0.5, y - s * 0.9, x, y - s * 0.3); g.bezierCurveTo(x + s * 0.5, y - s * 0.9, x + s * 1.2, y - s * 0.1, x, y + s * 0.7); g.fill(); }
  else if (kind === 'flower') { for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + Math.cos(i * 1.257) * s * 0.45, y + Math.sin(i * 1.257) * s * 0.45, s * 0.35, 0, 7); g.fill(); } g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(x, y, s * 0.3, 0, 7); g.fill(); }
  else { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * 0.4 : s, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); }
}
function wrapText(g, text, x, y, maxW, lh, maxLines) {
  const words = String(text).split(/\s+/); let line = '', n = 0;
  for (const w of words) { const test = line ? line + ' ' + w : w; if (g.measureText(test).width > maxW && line) { g.fillText(n === maxLines - 1 ? line + ' …' : line, x, y + n * lh); n++; line = w; if (n >= maxLines) return; } else line = test; }
  if (line && n < maxLines) g.fillText(line, x, y + n * lh);
}
const GBK = {db: null, user: null, uid: null, owner: false, entries: [], pending: [], ready: false, live: false};
function drawGuestWall() {
  const g = gbCanvas.getContext('2d'), w = gbCanvas.width, h = gbCanvas.height;
  g.fillStyle = '#c9a26a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(90,60,30,.12)'; for (let i = 0; i < 300; i++) g.fillRect(Math.random() * w, Math.random() * h, 3, 3);
  g.fillStyle = '#3a2414'; g.font = '800 46px Fredoka, Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('Guestbook', w / 2, 58);
  const list = GBK.entries.length ? GBK.entries.slice(0, 8) : [{name: 'Your name here?', msg: GBK.live ? 'Be the first to sign the guestbook! Walk to the book in front of this wall.' : 'The guestbook opens very soon. Come back and sign it!', card: 0}];
  list.forEach((e, i) => {
    const cx = 30 + (i % 4) * 246, cy = 90 + Math.floor(i / 4) * 270, cw = 228, chh = 250, [bg, fg, kind] = CARDS[(e.card | 0) % 4];
    g.save(); g.translate(cx + cw / 2, cy + chh / 2); g.rotate(((i * 37) % 7 - 3) * 0.012); g.translate(-cw / 2, -chh / 2);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(4, 6, cw, chh); g.fillStyle = bg; g.fillRect(0, 0, cw, chh); g.fillStyle = fg; g.fillRect(10, 64, cw - 20, chh - 74);
    drawCardIcon(g, kind, 34, 34, 20, fg); g.fillStyle = fg; g.font = '800 22px Fredoka, Nunito, sans-serif'; g.textAlign = 'left'; g.fillText(String(e.name || 'Someone').slice(0, 18), 62, 42);
    g.fillStyle = '#3a2a20'; g.font = '700 19px Nunito, sans-serif'; wrapText(g, e.msg || '', 20, 94, cw - 40, 24, 6);
    g.fillStyle = '#c0392b'; g.beginPath(); g.arc(cw / 2, 6, 8, 0, 7); g.fill(); g.restore();
  });
  if (GBK.entries.length > 8) { g.fillStyle = '#3a2414'; g.font = '700 22px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText(`+ ${GBK.entries.length - 8} more in the book`, w / 2, h - 12); }
  gbTex.needsUpdate = true;
}
drawGuestWall();
musSign('Guestbook', GB.x, 3.75, GB.z + 0.08, 0, 2.4, '#7a2a1c');

/* ---------- Fotobox ---------- */
const BOOTH = {x: 4.8, z: 2.6};
{
  const bd = canvasTex(512, 320, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd0f0'); gr.addColorStop(1, '#fff0d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#8a9fb8'; g.beginPath(); g.moveTo(0, 240); g.lineTo(120, 90); g.lineTo(220, 200); g.lineTo(330, 60); g.lineTo(w, 230); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(300, 92); g.lineTo(330, 60); g.lineTo(360, 95); g.fill(); g.fillStyle = '#6fa24a'; g.fillRect(0, 260, w, 60); g.fillStyle = '#fff'; g.font = '800 34px Fredoka, Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('Greetings from the', w / 2, 44); g.fillText('Mountain Museum!', w / 2, 84); });
  const g = new THREE.Group(); g.position.set(BOOTH.x, 0, BOOTH.z - 1.0); musG.add(g);
  [-1.6, 1.6].forEach(x => add(box(0.12, 3.0, 0.12), '#2b2b30', x, 1.5, 0, g)); add(box(3.3, 0.12, 0.12), '#2b2b30', 0, 3.0, 0, g);
  add(new THREE.PlaneGeometry(3.2, 2.2), new THREE.MeshBasicMaterial({map: bd}), 0, 1.6, 0.02, g, false);
  musCols.push({x0: BOOTH.x - 1.7, x1: BOOTH.x + 1.7, z0: BOOTH.z - 1.15, z1: BOOTH.z - 0.85});
  musSign('Photo booth · F to smile', BOOTH.x, 3.3, BOOTH.z - 0.94, 0, 2.6);
}
XACT.booth = { where: 'museum', label: 'smile for the photo booth', test: () => dist2(P.x, P.z, BOOTH.x, BOOTH.z) < 0.9, run() {
  vel.x = vel.z = 0; yaw = 0; waveT = 1.8;
  setTimeout(() => { wantShot = true; toast('Click! The photo is in your phone\'s camera app.'); }, 700);
} };
XACT.globe = { where: 'museum', label: 'spin the globe', test: () => dist2(P.x, P.z, GLB.x, GLB.z) < 2.6, run() {
  globeSpin = 3.5; globeTarget = null; SFX.rustle(0.05);
  const known = [HOME_PIN].concat(TRAVEL.filter(t => t.lat != null));
  openMenu({title: 'Around the world', sub: 'Pick a place and the globe turns to it.', sections: [{h: 'Places', items: known.map(p => ({icon: p === HOME_PIN ? '🏔️' : '📍', name: p.title, desc: p.where, pick() { globeTarget = p; }})).concat(TRAVEL.filter(t => t.lat == null).length ? [{icon: '🧳', name: 'More trips', desc: 'pins appear when the photos arrive', tag: 'coming soon', disabled: true}] : [])}]});
} };
XACT.photo = { where: 'museum', label: () => `look at "${nearFrame().tr.title}"`, test: () => !!nearFrame(), run() { showTravel(travelMats.indexOf(nearFrame())); } };
const nearFrame = () => travelMats.find(f => Math.hypot(P.x - f.x, P.z - f.z) < 0.95);
function showTravel(i) {
  const f = travelMats[i], img = document.createElement('img'); img.className = 'mimg'; img.alt = f.tr.title;
  img.src = f.tr.src || f.cnv.toDataURL('image/jpeg', 0.85);
  openMenu({title: f.tr.title, sub: f.tr.where, node: img, sections: [{h: 'More photos', items: [
    {icon: '‹', name: 'Previous photo', desc: travelMats[(i + travelMats.length - 1) % travelMats.length].tr.title, pick: () => setTimeout(() => showTravel((i + travelMats.length - 1) % travelMats.length), 30)},
    {icon: '›', name: 'Next photo', desc: travelMats[(i + 1) % travelMats.length].tr.title, pick: () => setTimeout(() => showTravel((i + 1) % travelMats.length), 30)}
  ]}]});
}
XACT.musbench = { where: 'museum', label: 'sit down', test: () => !!nearMusSeat(), run() { sitDown(nearMusSeat()); } };
Object.assign(BAR_SEATS, {
  aqbench0: {x: -5, z: -4.15, yaw: Math.PI, y: 0.22, gy: 0, out: {x: -5, z: -3.2}, msg: 'Watching the whale shark … walk or press F to get up'},
  aqbench1: {x: 5, z: -4.15, yaw: Math.PI, y: 0.22, gy: 0, out: {x: 5, z: -3.2}, msg: 'Watching the manta ray … walk or press F to get up'},
  galbench: {x: -12.3, z: 0, yaw: -Math.PI / 2, y: 0.22, gy: 0, out: {x: -11.4, z: 0}, msg: 'Looking at the travel photos … walk or press F to get up'}
});
const nearMusSeat = () => ['aqbench0', 'aqbench1', 'galbench'].find(k => { const s = BAR_SEATS[k]; return Math.hypot(P.x - s.x, P.z - s.z) < 0.95; });

/* ---------- Gästebuch-Daten (Artefakt-Speicher, Freigabe durch die Besitzerin) ---------- */
async function initGuestbook() {
  try {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    const db = await window.claude.use('db'), user = await window.claude.use('user');
    if (!db) return;
    GBK.db = db; GBK.user = user; GBK.live = true;
    GBK.uid = user ? await user.id() : null; GBK.owner = user ? !!(await user.isOwner()) : false;
    db.collection('guestbook').orderBy('t', 'desc').limit(40).onSnapshot(snap => { GBK.entries = snap.docs.map(d => Object.assign({id: d.id}, d.data())); GBK.ready = true; drawGuestWall(); if (menuOpen && curMenu === 'gb') renderGuestbook(); }, () => { GBK.ready = true; });
    if (GBK.owner) db.collection('pending').orderBy('t', 'desc').limit(60).onSnapshot(snap => { GBK.pending = snap.docs.map(d => Object.assign({id: d.id}, d.data())); if (menuOpen && curMenu === 'gb') renderGuestbook(); }, () => {});
    drawGuestWall();
  } catch (e) { GBK.live = false; }
}
setTimeout(initGuestbook, 50);
let curMenu = '';
function renderGuestbook(status) {
  const body = $('#menuBody'); body.innerHTML = '';
  menuT.textContent = 'Guestbook'; menuSub.textContent = GBK.live ? 'Leave a greeting! It appears on the wall once it has been approved.' : 'The guestbook opens very soon. You can already try the form.';
  const f = el('form', 'gbform'); f.noValidate = true;
  const nm = el('input'); nm.name = 'name'; nm.maxLength = 30; nm.placeholder = 'Your name'; nm.setAttribute('aria-label', 'Your name'); nm.autocomplete = 'nickname';
  const ms = el('textarea'); ms.name = 'msg'; ms.maxLength = 240; ms.rows = 3; ms.placeholder = 'Your message (max. 240 characters)'; ms.setAttribute('aria-label', 'Your message');
  const cards = el('div', 'gbcards'); let pick = 0;
  CARDS.forEach(([bg, fg, kind], i) => { const b = el('button', 'gbcard'); b.type = 'button'; b.style.background = bg; b.setAttribute('aria-label', kind + ' card'); b.setAttribute('aria-pressed', i === 0); const c = document.createElement('canvas'); c.width = c.height = 40; drawCardIcon(c.getContext('2d'), kind, 20, 20, 13, fg); b.append(c); b.onclick = () => { pick = i; cards.querySelectorAll('.gbcard').forEach((x, k) => x.setAttribute('aria-pressed', k === i)); }; cards.append(b); });
  const st = el('p', 'status', status || ''); st.setAttribute('role', 'status');
  const send = el('button', 'send', 'Sign the guestbook'); send.type = 'submit';
  f.append(nm, ms, el('small', null, 'Pick a card:'), cards, send, st);
  f.addEventListener('submit', async e => {
    e.preventDefault(); const name = nm.value.trim().slice(0, 30), msg = ms.value.trim().slice(0, 240);
    if (!name || !msg) { st.textContent = 'Please write your name and a message.'; return; }
    if (!GBK.live || !GBK.db) { st.textContent = 'Not sent yet: the guestbook opens very soon.'; return; }
    if (!GBK.uid) { st.textContent = 'Please sign in to leave an entry.'; return; }
    send.disabled = true; st.textContent = 'Sending …';
    try { await GBK.db.collection('pending').doc(GBK.uid).set({name, msg, card: pick, t: Date.now()}); st.textContent = 'Thank you! Your entry will appear after it has been approved.'; nm.value = ''; ms.value = ''; }
    catch (er) { st.textContent = er && er.code === 'invalid_argument' ? 'Sorry, you cannot write in this guestbook with your access.' : 'That did not work, please try again later.'; }
    send.disabled = false;
  });
  body.append(f);
  if (GBK.owner) {
    body.append(el('h3', null, `Waiting for your approval (${GBK.pending.length})`));
    if (!GBK.pending.length) body.append(el('p', 'note', 'No new entries right now.'));
    GBK.pending.forEach(p => {
      const r = el('div', 'gbrow'), txt = el('div'); txt.append(el('b', null, String(p.name || '')), el('span', null, String(p.msg || '')));
      const ok = el('button', 'mini', 'Approve'), no = el('button', 'mini ghost2', 'Reject');
      ok.onclick = async () => { ok.disabled = no.disabled = true; try { await GBK.db.collection('guestbook').doc(`${p.id}_${p.t | 0}`).set({name: String(p.name).slice(0, 30), msg: String(p.msg).slice(0, 240), card: (p.card | 0) % 4, t: p.t | 0}); await GBK.db.collection('pending').doc(p.id).delete(); } catch (e) { ok.disabled = no.disabled = false; } };
      no.onclick = async () => { ok.disabled = no.disabled = true; try { await GBK.db.collection('pending').doc(p.id).delete(); } catch (e) { ok.disabled = no.disabled = false; } };
      r.append(txt, ok, no); body.append(r);
    });
    if (GBK.entries.length) {
      body.append(el('h3', null, 'Remove an approved entry'));
      GBK.entries.forEach(p => { const r = el('div', 'gbrow'), txt = el('div'); txt.append(el('b', null, String(p.name || '')), el('span', null, String(p.msg || ''))); const del = el('button', 'mini ghost2', 'Remove'); del.onclick = async () => { del.disabled = true; try { await GBK.db.collection('guestbook').doc(p.id).delete(); } catch (e) { del.disabled = false; } }; r.append(txt, del); body.append(r); });
    }
  }
  body.append(el('h3', null, `In the book (${GBK.entries.length})`));
  if (!GBK.entries.length) body.append(el('p', 'note', 'No entries yet.'));
  GBK.entries.forEach(p => { const r = el('div', 'gbrow'), txt = el('div'); txt.append(el('b', null, String(p.name || '')), el('span', null, String(p.msg || ''))); r.append(txt); body.append(r); });
}
XACT.guestbook = { where: 'museum', label: () => GBK.owner && GBK.pending.length ? `open the guestbook (${GBK.pending.length} new)` : 'write in the guestbook', test: () => dist2(P.x, P.z, GB.x, GB.z + 2.2) < 1.2, run() {
  openMenu({title: 'Guestbook', sections: []}); curMenu = 'gb'; renderGuestbook(); const i = $('#menuBody input'); if (i) i.focus();
} };

/* ---------- Bewegung im Museum ---------- */
let musGreet = false;
function updateMuseum(dt) {
  if (globeTarget) { const want = -((globeTarget.lon + 180) / 360 * Math.PI * 2) + Math.PI / 2 + Math.PI; let d = want - globe.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); globe.rotation.y += d * Math.min(1, dt * 2.5); globeSpin = 0; }
  else { globe.rotation.y += globeSpin * dt; globeSpin = lerpA(globeSpin, 0.15, Math.min(1, dt * 0.6)); }
  pins.forEach((p, i) => { p.g.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.08); });
  bigSway.forEach(s => { if (s.axis === 'y') s.p.rotation.y = Math.sin(t * 0.8 + s.a) * s.k; else { s.p.rotation.z = Math.sin(t * 1.1 + s.a) * s.k; s.p.rotation.x = Math.cos(t * 0.9 + s.a) * s.k * 0.5; } });
  // Walhai: langsame Runde
  const sa = t * 0.09, sx = AQX + Math.sin(sa) * 8.6, sz = AQZ + Math.cos(sa) * 1.3;
  shark.position.set(sx, AQ.y0 + 2.6 + Math.sin(t * 0.4) * 0.35, sz);
  shark.rotation.y = -Math.atan2(-Math.sin(sa) * 1.3, Math.cos(sa) * 8.6);
  sharkTail.rotation.y = Math.sin(t * 2.2) * 0.35; sharkBody.rotation.y = Math.sin(t * 2.2 - 1) * 0.05;
  // Manta: liegende Acht
  const ma = t * 0.22, mx = AQX + Math.sin(ma) * 7, mz = AQZ + Math.sin(ma * 2) * 1.2, my = AQ.y0 + 3.8 + Math.sin(ma * 1.5) * 0.6;
  const dmx = Math.cos(ma) * 7, dmz = Math.cos(ma * 2) * 2.4;
  manta.position.set(mx, my, mz); manta.rotation.set(0, -Math.atan2(dmz, dmx), Math.sin(ma * 2) * 0.25);
  mantaWings.forEach((w, k) => { w.rotation.x = (k ? 1 : -1) * Math.sin(t * 1.8) * 0.35; });
  // Schildkröte
  const ta = -t * 0.12 + 2, tx = AQX + Math.cos(ta) * 5, tz = AQZ + Math.sin(ta) * 1.6;
  seaTurtle.position.set(tx, AQ.y0 + 1.4 + Math.sin(t * 0.5) * 0.3, tz); seaTurtle.rotation.y = -Math.atan2(-Math.cos(ta) * 1.6, Math.sin(ta) * 5);
  turtleFl.forEach(f => { f.p.rotation.x = f.sz * (f.front ? Math.sin(t * 1.6) * 0.5 : Math.sin(t * 1.6 + 1) * 0.2); });
  // Schwärme
  const centers = [0, 1, 2].map(k => [AQX + Math.sin(t * 0.15 + k * 2.1) * 8, AQ.y0 + 1.6 + k * 1.1 + Math.sin(t * 0.3 + k) * 0.4, AQZ + Math.cos(t * 0.2 + k) * 1.4, Math.cos(t * 0.15 + k * 2.1)]);
  fishData.forEach((f, i) => {
    const c = centers[f.sc], wob = Math.sin(t * 2 + f.ph);
    fishD.position.set(c[0] + f.ox + wob * 0.1, c[1] + f.oy + Math.cos(t * 1.7 + f.ph) * 0.06, c[2] + f.oz);
    fishD.rotation.set(0, c[3] > 0 ? 0 : Math.PI, 0); fishD.scale.set(f.s * 1.8, f.s, f.s * 0.6); fishD.updateMatrix(); fishIM.setMatrixAt(i, fishD.matrix);
  });
  fishIM.instanceMatrix.needsUpdate = true;
  rays.forEach((r, i) => { r.material.opacity = 0.04 + 0.03 * Math.sin(t * 0.7 + i * 1.3); });
  jellies.forEach(j => { const p = Math.sin(t * 1.4 + j.ph); j.g.position.set(j.x, j.y0 + ((t * 0.12 + j.ph * 0.3) % 1) * 0.8 + p * 0.1, j.z); j.bell.scale.set(1 + p * 0.12, 1 - p * 0.15, 1 + p * 0.12); });
  if (curTalkT > 0) curTalkT -= dt;
  curHead.rotation.y = Math.max(-0.8, Math.min(0.8, Math.atan2(P.x - CUR.x, P.z - CUR.z))); curB.position.y = Math.sin(t * 2) * 0.01; curHead.rotation.z = curTalkT > 0 ? Math.sin(t * 9) * 0.08 : 0;
  if (actx && Math.random() < dt * 0.8) SFX.bloop(0.012);
  if (!musGreet && dist2(P.x, P.z, CUR.x, CUR.z + 1.7) < 5) { musGreet = true; curSay('Pfiff! Welcome to the Mountain Museum! Find treasures in the world and bring them to me.'); }
}
function updateMuseumOutside(dt) {
  musFlags.forEach((f, k) => { const p = f.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.6; p.setZ(i, Math.sin(t * 4 + x * 3 + k) * 0.08 * x); } p.needsUpdate = true; });
  finial.rotation.y += dt * 0.5;
  const night = 1 - smooth(0.15, 0.7, env.day);
  ITEMS.forEach((it, i) => { if (!it.g.visible || it.place !== place) return; it.m.rotation.y += dt * 1.2; it.m.position.y = 0.15 + Math.sin(t * 2 + i) * 0.06; it.sp.material.opacity = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7); it.sp.scale.setScalar(0.35 + 0.2 * Math.abs(Math.sin(t * 3 + i))); });
}
