
/* =====================================================================
   RAJA AMPAT TEIL 4: das große Riff
   Korallenring rund um die ganze Insel, große Korallenblöcke (Bommies)
   mit eigenen Fischwolken, Steilwand hinten, Wrack mit Schatztruhe,
   Felsbogen zum Durchtauchen. Muränen, Oktopus, Seeschlange,
   Rotfeuerfische, Nacktschnecken, Seepferdchen, Sepia, Zackenbarsch,
   Papageifische und ab und zu ein Walhai. Fische weichen dir aus.
   ===================================================================== */
DIVELOG.push(
  {id: 'parrotfish', name: 'Parrotfish', r: 3}, {id: 'moray', name: 'Moray eel', r: 2.4}, {id: 'octopus', name: 'Octopus', r: 3}, {id: 'seasnake', name: 'Banded sea snake', r: 3},
  {id: 'lionfish', name: 'Lionfish', r: 2.6}, {id: 'nudibranch', name: 'Nudibranch', r: 1.8}, {id: 'seahorse', name: 'Pygmy seahorse', r: 1.8}, {id: 'cuttlefish', name: 'Cuttlefish', r: 3},
  {id: 'grouper', name: 'Giant grouper', r: 4}, {id: 'whaleshark', name: 'Whale shark', r: 10}, {id: 'wreck', name: 'Old shipwreck', r: 6}, {id: 'arch', name: 'Swim-through arch', r: 1.8}
);
const uwY = (x, z) => hRA(x, z);
const brainCanvas = canvasOnly(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8b8b8'; g.lineWidth = 3; for (let y = 6; y < h; y += 11) { g.beginPath(); for (let x = 0; x <= w; x += 4) g.lineTo(x, y + Math.sin(x * 0.18 + y) * 4); g.stroke(); } });
const brainMat = new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, map: texFrom(brainCanvas, 2, 2)});
const latticeCanvas = canvasOnly(128, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(w / 2, h); g.lineTo(i / 13 * w, 0); g.stroke(); } for (let r = 12; r < 70; r += 11) { g.beginPath(); g.arc(w / 2, h, r, Math.PI, 0); g.stroke(); } });
const fanMat2 = new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, map: texFrom(latticeCanvas, 1, 1), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide});
const vivid = ['#ff5a8a', '#ffb02e', '#8a5aff', '#2fd6c0', '#ff7a3a', '#ffd43b', '#5aa8ff', '#ff3a5a', '#c86aff', '#6ae05a'];

/* ---------- Korallenring rund um die Insel ---------- */
const ringPts = [];
for (let i = 0; i < 900 && ringPts.length < 520; i++) {
  const th = rnd() * Math.PI * 2, s = 1.1 + rnd() * 0.5, x = ISL.x + Math.sin(th) * ISL.rx * s, z = ISL.z + Math.cos(th) * ISL.rz * s, h = uwY(x, z);
  if (h > -1.3 || h < -12 || KARST.some(k => Math.hypot(x - k.x, z - k.z) < k.r) || Math.abs(x - RA_JETTY.x) < 2.5 && z > -4 && z < 18) continue;
  ringPts.push([x, h, z, th]);
}
const rp = (n, off) => ringPts.filter((_, i) => i % n === off);
tint(instanced(rockGeo2, whiteToon(), rp(3, 0), ([x, h, z]) => { const s = 0.7 + rnd() * 1.2; ID.position.set(x, h + 0.15, z); ID.scale.set(s * 1.3, s * 0.7, s); ID.rotation.set(0, rnd() * 6, 0); }), ['#8a8478', '#7a8a8a', '#9a8a7a']);
tint(instanced(sph(1, 14), brainMat, rp(3, 1), ([x, h, z]) => { const s = 0.4 + rnd() * 0.6; ID.position.set(x + 0.5, h + s * 0.35, z); ID.scale.set(s, s * 0.65, s); ID.rotation.set(0, rnd() * 6, 0); }), ['#e8c070', '#d9a0ff', '#9ae0b0', '#ffb090', '#c8d870']);
const stag = []; rp(4, 2).forEach(([x, h, z]) => { for (let k = 0; k < 7; k++) stag.push([x + (rnd() - 0.5) * 0.9, h, z + (rnd() - 0.5) * 0.9, rnd(), rnd()]); });
tint(instanced(cyl(0.045, 0.07, 1, 6), whiteToon(), stag, ([x, h, z, a, b]) => { ID.position.set(x, h + 0.4, z); ID.scale.set(1, 0.6 + a * 0.7, 1); ID.rotation.set((a - 0.5) * 1.1, b * 6, (b - 0.5) * 1.1); }), ['#c8a0ff', '#ffd43b', '#7ab8ff', '#ff9ac0']);
const plates = []; rp(5, 3).forEach(([x, h, z]) => { for (let k = 0; k < 3; k++) plates.push([x - 0.6, h + 0.25 + k * 0.32, z + 0.4, 1.1 - k * 0.25, k]); });
tint(instanced(cyl(1, 0.85, 0.08, 16), whiteToon(), plates, ([x, h, z, s, k]) => { ID.position.set(x + k * 0.1, h, z); ID.scale.set(s, 1, s * 0.85); ID.rotation.set(0.1 * k, k, 0.08); }), ['#7ae0c8', '#9fd0ff', '#e8b8ff', '#c8f0a0']);
const tubes = []; rp(6, 4).forEach(([x, h, z]) => { for (let k = 0; k < 3; k++) tubes.push([x + 0.7 + k * 0.22, h, z - 0.3 + (k % 2) * 0.25, 0.6 + k * 0.25]); });
tint(instanced(new THREE.CylinderGeometry(0.13, 0.1, 1, 10, 1, true), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, side: THREE.DoubleSide}), tubes, ([x, h, z, s]) => { ID.position.set(x, h + s / 2, z); ID.scale.set(1, s, 1); ID.rotation.set(0, 0, 0); }), ['#b05aff', '#ff8a3a', '#ffd43b', '#3ac8ff']);
const softT = []; rp(5, 0).forEach(([x, h, z]) => { for (let k = 0; k < 6; k++) softT.push([x - 0.3 + (rnd() - 0.5) * 0.7, h, z - 0.8 + (rnd() - 0.5) * 0.6, rnd()]); });
tint(instanced(sph(1, 8), whiteToon(), softT, ([x, h, z, a]) => { const s = 0.14 + a * 0.18; ID.position.set(x, h + 0.25 + a * 0.4, z); ID.scale.set(s, s * 1.3, s); ID.rotation.set(0, 0, 0); }), ['#ff6ab0', '#ff9ad0', '#d07aff', '#ffb07a', '#ff4a6a']);
const barrels = rp(9, 7);
tint(instanced(new THREE.LatheGeometry([[0.3, 0], [0.45, 0.3], [0.55, 0.7], [0.5, 1.0], [0.42, 1.0], [0.45, 0.7], [0.36, 0.3], [0.2, 0.05]].map(([a, b]) => new THREE.Vector2(a, b)), 14), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, side: THREE.DoubleSide}), barrels, ([x, h, z]) => { const s = 0.9 + rnd() * 0.9; ID.position.set(x + 1.0, h - 0.05, z + 0.8); ID.scale.setScalar(s); ID.rotation.set(0, rnd() * 6, 0); }), ['#b8584a', '#c86a4a', '#9a5a6a']);
const fans2 = rp(5, 1).map(([x, h, z, th], i) => [x - 0.8, h, z - 0.5, th, 0.9 + (i % 4) * 0.35, i]);
const fan2IM = tint(instanced(new THREE.CircleGeometry(1, 18, 0, Math.PI), fanMat2, fans2, () => {}), ['#ff5a3a', '#ff8a2a', '#d84aff', '#ffd43b', '#ff3a7a']);
// große Fächer und Wandkorallen an der Steilkante hinten
const wallPts = []; for (let i = 0; i < 400 && wallPts.length < 110; i++) { const th = Math.PI + (rnd() - 0.5) * 2.4, s = 1.5 + rnd() * 0.4, x = ISL.x + Math.sin(th) * ISL.rx * s, z = ISL.z + Math.cos(th) * ISL.rz * s, h = uwY(x, z); if (h < -6 && h > -15) wallPts.push([x, h, z, th]); }
tint(instanced(sph(1, 10), brainMat, wallPts, ([x, h, z]) => { const s = 0.5 + rnd() * 0.8; ID.position.set(x, h + 0.2, z); ID.scale.set(s * 1.2, s * 0.5, s); ID.rotation.set(rnd() * 0.5, rnd() * 6, 0); }), ['#ff8a5a', '#e8a0ff', '#ffd070', '#7ad0ff']);
const bigFans = wallPts.filter((_, i) => i % 3 === 0).map(([x, h, z, th], i) => [x, h, z, th, 1.6 + (i % 3) * 0.5, i + 40]);
const bigFanIM = tint(instanced(new THREE.CircleGeometry(1, 20, 0, Math.PI), fanMat2, bigFans, () => {}), ['#ff4a3a', '#ff7a2a', '#c84aff']);
function swayFans(im, list, tt) { list.forEach(([x, h, z, th, s, ph], i) => { ID.position.set(x, h + 0.05, z); ID.scale.setScalar(s); ID.rotation.set(Math.sin(tt * 0.8 + ph) * 0.1, th + Math.PI / 2, 0); ID.updateMatrix(); im.setMatrixAt(i, ID.matrix); }); im.instanceMatrix.needsUpdate = true; }
swayFans(fan2IM, fans2, 0); swayFans(bigFanIM, bigFans, 0);

/* ---------- Bommies: große Korallenblöcke mit Fischwolken ---------- */
const BOMMIES = [];
for (let i = 0; i < 9; i++) {
  const th = i / 9 * Math.PI * 2 + 0.3, s = 1.28 + (i % 3) * 0.06, x = ISL.x + Math.sin(th) * ISL.rx * s, z = ISL.z + Math.cos(th) * ISL.rz * s, h = uwY(x, z);
  if (h > -3 || Math.abs(x - RA_JETTY.x) < 4 && z > -4) continue;
  const g = new THREE.Group(); g.position.set(x, h, z); uwG.add(g);
  add(rockGeo2, '#7a7468', 0, 0.6, 0, g).scale.set(1.8, 1.3, 1.5);
  add(rockGeo2, '#8a8478', 0.5, 1.7, 0.2, g).scale.set(1.1, 0.9, 1.0);
  add(sph(0.8, 14), brainMat.clone(), -0.6, 2.1, 0.3, g).material.color.set(vivid[i % 10]);
  add(sph(0.55, 14), brainMat.clone(), 0.8, 2.4, -0.4, g).material.color.set(vivid[(i + 3) % 10]);
  for (let k = 0; k < 5; k++) { const p = add(cyl(1, 0.85, 0.07, 14), vivid[(i + k * 2) % 10], (k - 2) * 0.45, 1.3 + k * 0.35, (k % 2 ? 0.9 : -0.8), g, false); p.scale.set(0.6 - k * 0.04, 1, 0.5); p.rotation.set(0.15, k, 0.1); }
  for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28; add(cyl(0.05, 0.07, 0.7, 6), vivid[(i + k) % 10], Math.cos(a) * 1.1, 2.6 + (k % 3) * 0.2, Math.sin(a) * 0.9, g, false).rotation.set(Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5); }
  const N = 46, im = new THREE.InstancedMesh(sph(1, 6), whiteToon(), N); tint(im, [['#ffd43b', '#ff9f43'], ['#4ad0ff', '#7ae0ff'], ['#ff7aa8', '#ffb3c6'], ['#b8ff7a', '#ffd43b']][i % 4]); im.frustumCulled = false; uwG.add(im);
  const fish = Array.from({length: N}, () => ({a: rnd() * 6.28, r: 1.6 + rnd() * 1.6, y: 0.8 + rnd() * 2.6, sp: (0.4 + rnd() * 0.5) * (i % 2 ? 1 : -1), dx: 0, dy: 0, dz: 0}));
  BOMMIES.push({g, x, h, z, im, fish, N});
}

/* ---------- Fische weichen dir aus ---------- */
const M4 = new THREE.Matrix4(), V3 = new THREE.Vector3();
function fleeIM(im, n, rad = 2.2) {
  const px = P.x, pyy = py + 0.6, pz = P.z; let any = false;
  for (let i = 0; i < n; i++) { im.getMatrixAt(i, M4); const e = M4.elements, dx = e[12] - px, dy = e[13] - pyy, dz = e[14] - pz, d = Math.hypot(dx, dy, dz);
    if (d < rad && d > 0.01) { const k = (rad - d) / d * 0.9; e[12] += dx * k; e[13] += dy * k * 0.6; e[14] += dz * k; im.setMatrixAt(i, M4); any = true; } }
  if (any) im.instanceMatrix.needsUpdate = true;
}

/* ---------- Wrack mit Schatztruhe (Rückseite) ---------- */
const WRECK = elP(Math.PI + 0.55, 1.62); WRECK.y = uwY(WRECK.x, WRECK.z);
const wreckG = new THREE.Group(); wreckG.position.set(WRECK.x, WRECK.y - 0.3, WRECK.z); wreckG.rotation.set(0.05, 0.7, 0.22); uwG.add(wreckG);
let chestLid, chestGlow, chestOpen = false;
{
  const g = wreckG, wood = '#5a4a3a', wood2 = '#4a3a2e', rust = '#7a4a3a';
  // Rumpf aus Spanten und Planken, hinten aufgebrochen
  for (let i = 0; i < 9; i++) { const z = -4 + i, w = 1.6 - Math.abs(i - 4) * 0.12 - (i === 0 ? 0.6 : 0);
    [-1, 1].forEach(sx => { if (i > 6 && sx > 0) return; add(box(0.12, 1.6, 1.02), i % 2 ? wood : wood2, sx * w, 0.8, z, g); });
    add(box(w * 2, 0.12, 1.02), wood2, 0, 0.06, z, g); }
  [-1, 1].forEach(sx => add(box(0.1, 0.12, 9), rust, sx * 1.55, 1.62, 0, g, false));
  add(new THREE.ConeGeometry(1.4, 2.2, 4, 1, true), wood, 0, 0.8, -5.0, g).rotation.set(-Math.PI / 2, Math.PI / 4, 0);
  add(box(2.2, 1.0, 1.8), wood2, 0, 2.0, -1.5, g); add(box(0.9, 0.6, 0.05), '#1e2a30', 0, 2.1, -0.59, g, false);
  const mast = add(cyl(0.12, 0.14, 4.2, 8), wood, 0.2, 2.5, 1.5, g); mast.rotation.z = 0.9;
  add(cyl(0.1, 0.1, 2.2, 8), wood, 2.2, 0.3, 3.4, g).rotation.set(1.3, 0, 0.4);
  for (let i = 0; i < 26; i++) add(sph(0.12 + (i % 4) * 0.08, 8), vivid[i % 10], (rnd() - 0.5) * 3, 1.5 + rnd() * 0.8, -4 + rnd() * 8, g, false).scale.y = 0.6;
  for (let i = 0; i < 6; i++) { const f = add(new THREE.CircleGeometry(0.6, 14, 0, Math.PI), fanMat2.clone(), (i % 2 ? 1 : -1) * 1.6, 1.6, -3 + i * 1.2, g, false); f.material.color.set(['#ff5a3a', '#d84aff', '#ffd43b'][i % 3]); f.rotation.y = Math.PI / 2; }
  // Truhe im offenen Laderaum
  const ch2 = new THREE.Group(); ch2.position.set(0, 0.12, 2.6); g.add(ch2);
  add(box(0.8, 0.45, 0.5), '#7a4a26', 0, 0.22, 0, ch2); add(box(0.84, 0.06, 0.54), '#d9a52f', 0, 0.42, 0, ch2, false);
  chestLid = new THREE.Group(); chestLid.position.set(0, 0.45, -0.25); ch2.add(chestLid); add(box(0.8, 0.18, 0.5), '#8a5a2e', 0, 0.09, 0.25, chestLid); add(box(0.84, 0.04, 0.54), '#d9a52f', 0, 0.16, 0.25, chestLid, false);
  for (let i = 0; i < 7; i++) add(cyl(0.06, 0.06, 0.02, 10), '#ffd43b', (i - 3) * 0.1, 0.44, (i % 2) * 0.1 - 0.05, ch2, false);
  chestGlow = add(sph(0.35, 12), new THREE.MeshBasicMaterial({color: '#ffe27a', transparent: true, opacity: 0}), 0, 0.5, 0, ch2, false);
}
const wreckWorld = () => { const v = new THREE.Vector3(0, 0.4, 2.6); wreckG.localToWorld(v); return v; };
// Zackenbarsch wohnt am Wrack
const grouper = new THREE.Group(); uwG.add(grouper);
add(sph(1, 14), '#7a6a5a', 0, 0, 0, grouper).scale.set(0.55, 0.5, 1.15); add(sph(1, 10), '#6a5a4a', 0, -0.05, 1.0, grouper).scale.set(0.4, 0.36, 0.3);
add(new THREE.ConeGeometry(0.45, 0.6, 4), '#6a5a4a', 0, 0, -1.3, grouper).rotation.x = -Math.PI / 2; [1, -1].forEach(s => { add(sph(0.06, 8), '#111', s * 0.32, 0.15, 0.85, grouper, false); add(sph(1, 8), '#5a4a3a', s * 0.5, -0.1, 0.2, grouper, false).scale.set(0.25, 0.08, 0.2); });
for (let i = 0; i < 18; i++) add(sph(0.06, 6), '#e8dcc0', (rnd() - 0.5) * 1.0, (rnd() - 0.3) * 0.8, (rnd() - 0.5) * 2.0, grouper, false);

/* ---------- Felsbogen zum Durchtauchen ---------- */
const ARCH = elP(1.25, 1.33); ARCH.y = uwY(ARCH.x, ARCH.z);
{
  const g = new THREE.Group(); g.position.set(ARCH.x, ARCH.y - 0.2, ARCH.z); g.rotation.y = 1.25; uwG.add(g);
  const a = add(new THREE.TorusGeometry(2.0, 0.75, 8, 18, Math.PI), '#7a7468', 0, 0, 0, g); a.scale.set(1, 1.15, 1.2);
  for (let i = 0; i < 30; i++) { const ang = rnd() * Math.PI, r = 2.0 + (rnd() - 0.5) * 0.6; add(sph(0.12 + rnd() * 0.14, 8), vivid[i % 10], Math.cos(ang) * r, Math.sin(ang) * r * 1.15 + 0.4, (rnd() - 0.5) * 1.6, g, false); }
  ARCH.glow = []; for (let i = 0; i < 16; i++) { const ang = rnd() * Math.PI, m = add(sph(0.05, 6), new THREE.MeshBasicMaterial({color: ['#7affe0', '#7ab8ff', '#e07aff'][i % 3]}), Math.cos(ang) * 1.35, Math.sin(ang) * 1.5, (rnd() - 0.5) * 1.2, g, false); ARCH.glow.push(m); }
}

/* ---------- Tiere ---------- */
const nearUW = (x, y, z, r) => place === 'ra' && py < SURF - 0.2 && near3(x, y, z, r);
// Muränen in Felslöchern
const MORAYS = [rp(17, 5)[0], rp(17, 9)[0], [WRECK.x + 1.6, WRECK.y, WRECK.z - 1.2]].filter(Boolean).map(([x, h, z], i) => {
  const g = new THREE.Group(); g.position.set(x, h + 0.35, z); g.rotation.y = i * 2.1; uwG.add(g);
  add(rockGeo2, '#6a665e', 0, 0, -0.45, g).scale.set(0.9, 0.7, 0.8); add(cyl(0.2, 0.2, 0.1, 12), '#141414', 0, 0.05, 0.3, g, false).rotation.x = Math.PI / 2;
  const eel = new THREE.Group(); eel.position.set(0, 0.05, 0.25); g.add(eel);
  const col = i === 1 ? '#c8b84a' : '#5a7a3a';
  for (let k = 0; k < 4; k++) add(sph(0.13, 10), col, 0, 0, -k * 0.18, eel, false).scale.set(1, 1.1, 1.4);
  const head = new THREE.Group(); head.position.set(0, 0.02, 0.12); eel.add(head); add(sph(1, 12), col, 0, 0, 0.1, head).scale.set(0.12, 0.13, 0.22);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.04, 0.0); head.add(jaw); add(sph(1, 10), col, 0, -0.03, 0.12, jaw, false).scale.set(0.1, 0.05, 0.2);
  [1, -1].forEach(s => { add(sph(0.025, 6), '#f2f0a0', s * 0.08, 0.06, 0.2, head, false); add(sph(0.012, 6), '#111', s * 0.09, 0.065, 0.215, head, false); });
  return {g, eel, jaw, x, y: h + 0.4, z, out: 1, ph: i * 1.3};
});
// Oktopus mit Tarnfarben und Tintenwolke
const OCTO = (() => { const p = rp(13, 4)[1] || ringPts[11]; return {hx: p[0], hy: p[1], hz: p[2], x: p[0], y: p[1] + 0.35, z: p[2], flee: 0, vx: 0, vy: 0, vz: 0}; })();
const octoG = new THREE.Group(); uwG.add(octoG);
const octoMat = new THREE.MeshToonMaterial({color: '#c86a3a', gradientMap: grad});
add(sph(1, 14), octoMat, 0, 0.35, -0.1, octoG).scale.set(0.32, 0.4, 0.4);
[1, -1].forEach(s => { add(sph(0.07, 8), '#f2e6a0', s * 0.15, 0.25, 0.18, octoG, false); add(sph(0.035, 6), '#111', s * 0.16, 0.25, 0.23, octoG, false); });
const octoArms = Array.from({length: 8}, (_, i) => { const a = i / 8 * 6.28, root = new THREE.Group(); root.position.set(Math.cos(a) * 0.14, 0.12, Math.sin(a) * 0.14); root.rotation.y = -a + Math.PI / 2; octoG.add(root);
  const segs = []; let par = root; for (let k = 0; k < 4; k++) { const sg = new THREE.Group(); sg.position.z = k ? 0.17 : 0; par.add(sg); add(sph(1, 6), octoMat, 0, 0, 0.09, sg, false).scale.set(0.065 - k * 0.012, 0.065 - k * 0.012, 0.11); segs.push(sg); par = sg; }
  return {segs, ph: i * 0.8}; });
const ink = Array.from({length: 6}, () => ({m: add(sph(0.4, 8), new THREE.MeshBasicMaterial({color: '#141420', transparent: true, opacity: 0}), 0, -60, 0, uwG, false), life: 0}));
// Seeschlange, schwarz-weiß gebändert
const SNAKE = {cx: elP(-0.9, 1.3).x, cz: elP(-0.9, 1.3).z};
const snakeSegs = Array.from({length: 16}, (_, i) => add(sph(1, 8), i % 2 ? '#1e1e22' : '#e8eef2', 0, -60, 0, uwG, false));
snakeSegs.forEach((m, i) => m.scale.setScalar(0.07 - Math.max(0, i - 11) * 0.008));
// Rotfeuerfische
const stripeCanvas = canvasOnly(64, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#c8283a'; g.fillRect(i * 8, 0, 8, h); } });
const stripeMat = new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, map: texFrom(stripeCanvas, 1, 1)});
const LIONS = BOMMIES.slice(0, 5).map((b, i) => {
  const g = new THREE.Group(); uwG.add(g); add(sph(1, 12), stripeMat, 0, 0, 0, g).scale.set(0.13, 0.17, 0.3);
  for (let k = 0; k < 9; k++) { const sp = add(new THREE.ConeGeometry(0.025, 0.42, 4), stripeMat, 0, 0.12, -0.12 + k * 0.03, g, false); sp.rotation.set(-0.3 - k * 0.05, 0, (k - 4) * 0.08); sp.position.y = 0.3; }
  [1, -1].forEach(s => { const fn = add(new THREE.CircleGeometry(0.35, 10, 0, Math.PI * 0.8), new THREE.MeshToonMaterial({color: '#ffd0d8', gradientMap: grad, side: THREE.DoubleSide, transparent: true, opacity: 0.85}), s * 0.1, 0, 0.05, g, false); fn.rotation.set(0, s * 1.2, -0.6 * s); });
  return {g, b, ph: i * 1.7};
});
// Nacktschnecken auf dem Riff
const NUDIS = rp(19, 2).slice(0, 8).map(([x, h, z], i) => {
  const g = new THREE.Group(); g.position.set(x + 0.4, h + 0.1, z + 0.6); uwG.add(g);
  const c = [['#7a3aff', '#ffb02e'], ['#2f6fff', '#ffd43b'], ['#ff3a7a', '#ffffff'], ['#ffd43b', '#2fd6c0']][i % 4];
  add(sph(1, 10), c[0], 0, 0.05, 0, g, false).scale.set(0.06, 0.04, 0.16); add(box(0.13, 0.01, 0.3), c[1], 0, 0.03, 0, g, false);
  for (let k = 0; k < 5; k++) add(sph(0.022, 6), c[1], Math.cos(k * 1.25) * 0.04, 0.1, -0.12 + Math.sin(k * 1.25) * 0.02, g, false);
  [1, -1].forEach(s => add(cyl(0.008, 0.012, 0.07, 5), c[1], s * 0.03, 0.1, 0.13, g, false));
  return {g, x: x + 0.4, y: h + 0.1, z: z + 0.6, ph: i};
});
// Pygmäen-Seepferdchen an großen Fächern
const HORSES = bigFans.filter((_, i) => i % 5 === 1).slice(0, 4).map(([x, h, z, th, s], i) => {
  const g = new THREE.Group(); g.position.set(x + Math.cos(th) * 0.12, h + s * 0.55, z - Math.sin(th) * 0.12); uwG.add(g);
  const c = i % 2 ? '#ff8a5a' : '#ffd43b';
  add(sph(1, 8), c, 0, 0.1, 0, g, false).scale.set(0.05, 0.09, 0.05); add(sph(0.045, 8), c, 0, 0.21, 0.02, g, false); const sn = add(cyl(0.012, 0.018, 0.07, 5), c, 0, 0.21, 0.07, g, false); sn.rotation.x = Math.PI / 2;
  for (let k = 0; k < 4; k++) add(sph(0.03 - k * 0.005, 6), c, 0, 0.02 - k * 0.04, -0.02 + Math.sin(k) * 0.03, g, false);
  return {g, x: g.position.x, y: g.position.y, z: g.position.z, ph: i};
});
// Sepia mit Farbwellen
const CUTTLE = elP(0.35, 1.2); CUTTLE.y = Math.max(uwY(CUTTLE.x, CUTTLE.z) + 1.0, -3);
const cuttleG = new THREE.Group(); uwG.add(cuttleG);
const cuttleMat = new THREE.MeshToonMaterial({color: '#c8a890', gradientMap: grad, emissive: '#000000'});
add(sph(1, 14), cuttleMat, 0, 0, 0, cuttleG).scale.set(0.22, 0.16, 0.5);
const cuttleFin = [1, -1].map(s => { const f = add(box(0.06, 0.012, 0.85), '#e8d0c0', s * 0.22, 0, 0, cuttleG, false); return f; });
[1, -1].forEach(s => add(sph(0.05, 8), '#2a2a2a', s * 0.15, 0.06, 0.32, cuttleG, false));
for (let k = 0; k < 6; k++) add(cyl(0.012, 0.02, 0.25, 4), '#c8a890', (k - 2.5) * 0.03, -0.02, 0.6, cuttleG, false).rotation.x = Math.PI / 2;
// Papageifische, bunte Riesen zwischen den Bommies
const parrotCanvas = canvasOnly(64, 32, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#2fd6c0'); gr.addColorStop(0.5, '#5aa8ff'); gr.addColorStop(1, '#ff7ab8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd43b'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(i * 11, h / 2, 8, 0, 3); g.stroke(); } });
const parrotMat = new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, map: texFrom(parrotCanvas, 1, 1)});
const PARROTS = Array.from({length: 6}, (_, i) => { const g = new THREE.Group(); uwG.add(g); add(sph(1, 12), parrotMat, 0, 0, 0, g).scale.set(0.2, 0.28, 0.55); add(sph(1, 8), '#f2f0e0', 0, -0.04, 0.5, g, false).scale.set(0.12, 0.1, 0.1); const tl = add(new THREE.ConeGeometry(0.22, 0.3, 4), parrotMat, 0, 0, -0.62, g, false); tl.rotation.x = -Math.PI / 2; return {g, tl, i, a: i * 1.1}; });
// Walhai: kommt ab und zu an der Riffkante hinten vorbei
const whaleCanvas = canvasOnly(256, 128, (g, w, h) => { g.fillStyle = '#4a5f78'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8eef2'; for (let i = 0; i < 160; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h * 0.6, 2 + Math.random() * 2, 0, 7); g.fill(); } g.fillStyle = '#dfe6ea'; g.fillRect(0, h * 0.68, w, h * 0.32); g.strokeStyle = '#dfe6ea'; g.lineWidth = 2; for (let x = 10; x < w; x += 22) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h * 0.6); g.stroke(); } });
const whaleMat = new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, map: texFrom(whaleCanvas, 1, 1)});
const whale = new THREE.Group(); uwG.add(whale);
add(sph(1, 20), whaleMat, 0, 0, 0, whale).scale.set(1.3, 1.0, 4.4);
add(box(1.9, 0.1, 0.3), '#2a3a4a', 0, -0.2, 3.85, whale, false);
const wTail = new THREE.Group(); wTail.position.set(0, 0, -4.1); whale.add(wTail); const tf = add(new THREE.ConeGeometry(0.4, 2.6, 4), whaleMat, 0, 0.5, -0.5, wTail, false); tf.rotation.x = 0.6; const tf2 = add(new THREE.ConeGeometry(0.3, 1.6, 4), whaleMat, 0, -0.5, -0.4, wTail, false); tf2.rotation.x = Math.PI - 0.6;
const dorsal = add(new THREE.ConeGeometry(0.25, 1.1, 4), whaleMat, 0, 1.25, -0.8, whale, false); dorsal.rotation.x = -0.4;
[1, -1].forEach(s => { const pf = add(box(1.6, 0.1, 0.7), '#4a5f78', s * 1.6, -0.45, 1.2, whale, false); pf.rotation.z = s * 0.35; add(sph(0.08, 8), '#111', s * 0.9, 0.05, 3.8, whale, false); });
whale.visible = false;
const wRemoras = [0, 1, 2].map(i => add(sph(1, 8), '#3a4a5a', (i - 1) * 0.5, -0.95, 1.5 - i * 0.6, whale, false).scale.set(0.08, 0.06, 0.3));
let whaleT = 25;

let reefIntro = false;
function updateReef(dt) {
  if (place !== 'ra') return;
  const under = py < SURF - 0.2;
  // Bommie-Fische kreisen und weichen aus
  BOMMIES.forEach(B => {
    const close = Math.hypot(P.x - B.x, P.z - B.z) < 14;
    if (!close && Math.floor(t * 10) % 3) return;
    B.fish.forEach((f, i) => { f.a += dt * f.sp; let x = B.x + Math.cos(f.a) * f.r, y = B.h + f.y + Math.sin(t * 1.3 + i) * 0.15, z = B.z + Math.sin(f.a) * f.r * 0.8;
      if (under) { const dx = x - P.x, dy = y - py - 0.6, dz = z - P.z, d = Math.hypot(dx, dy, dz); if (d < 2.4) { const k = (2.4 - d) / Math.max(d, 0.1); f.dx += (dx * k - f.dx) * 0.2; f.dy += (dy * k * 0.5 - f.dy) * 0.2; f.dz += (dz * k - f.dz) * 0.2; } }
      f.dx *= 0.96; f.dy *= 0.96; f.dz *= 0.96;
      ID.position.set(x + f.dx, y + f.dy, z + f.dz); ID.rotation.set(0, -f.a + (f.sp > 0 ? 0 : Math.PI), 0); ID.scale.set(0.16, 0.09, 0.05); ID.updateMatrix(); B.im.setMatrixAt(i, ID.matrix); });
    B.im.instanceMatrix.needsUpdate = true;
  });
  if (under) { SCHOOLS.forEach(S => { if (Math.hypot(P.x - S.cx, P.z - S.cz) < S.r + 8) fleeIM(S.im, S.n, 2.4); }); fleeIM(reefIM, REEF_N, 1.8); }
  swayFans(fan2IM, fans2, t); if (Math.floor(t * 20) % 2) swayFans(bigFanIM, bigFans, t);
  // Papageifische ziehen zwischen den Bommies umher
  PARROTS.forEach(p => { const B = BOMMIES[p.i % BOMMIES.length], B2 = BOMMIES[(p.i + 1) % BOMMIES.length]; p.a += dt * 0.05; const k = (Math.sin(p.a) + 1) / 2, x = lerpA(B.x, B2.x, k) + Math.sin(t * 0.7 + p.i) * 2, z = lerpA(B.z, B2.z, k) + Math.cos(t * 0.6 + p.i) * 2, y = lerpA(B.h, B2.h, k) + 1.5 + Math.sin(t + p.i) * 0.4;
    const dx = x - p.g.position.x, dz = z - p.g.position.z; p.g.position.set(x, y, z); if (Math.abs(dx) + Math.abs(dz) > 1e-4) p.g.rotation.y = Math.atan2(dx, dz); p.tl.rotation.y = Math.sin(t * 6 + p.i) * 0.4;
    if (nearUW(x, y, z, 3)) logSpecies('parrotfish'); });
  // Muränen: schauen heraus, schnappen, ziehen sich zurück, wenn du nah bist
  MORAYS.forEach(m => { const near = nearUW(m.x, m.y, m.z, 1.6); m.out += ((near ? 0.15 : 1) - m.out) * Math.min(1, dt * (near ? 6 : 0.8)); m.eel.position.z = -0.35 + m.out * 0.6; m.jaw.rotation.x = Math.max(0, Math.sin(t * 1.7 + m.ph)) * 0.45 * m.out; if (nearUW(m.x, m.y, m.z, 2.6)) logSpecies('moray'); });
  // Oktopus: Farbwechsel, Flucht mit Tinte
  { const o = OCTO, dP = Math.hypot(P.x - o.x, py + 0.6 - o.y, P.z - o.z);
    if (under && dP < 2.2 && o.flee <= 0) { o.flee = 5; const dx = o.x - P.x, dz = o.z - P.z, d = Math.hypot(dx, dz) || 1; o.vx = dx / d * 4; o.vz = dz / d * 4; o.vy = 1.2; logSpecies('octopus'); toast('Whoosh! The octopus jets away in a cloud of ink.'); ink.forEach((k, i) => { k.life = 2 + i * 0.2; k.m.position.set(o.x + (rnd() - 0.5) * 0.5, o.y + rnd() * 0.4, o.z + (rnd() - 0.5) * 0.5); }); }
    if (o.flee > 0) { o.flee -= dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.vx *= 0.96; o.vz *= 0.96; o.vy -= dt * 0.8; const g = uwY(o.x, o.z) + 0.35; if (o.y < g) { o.y = g; o.vy = 0; } }
    else { o.x += (o.hx - o.x) * dt * 0.05; o.z += (o.hz - o.z) * dt * 0.05; o.y += (uwY(o.x, o.z) + 0.35 - o.y) * dt; }
    octoG.position.set(o.x, o.y - 0.2, o.z); octoG.rotation.y = o.flee > 0 ? Math.atan2(-o.vx, -o.vz) : Math.sin(t * 0.3) * 0.5; octoG.rotation.x = o.flee > 0 ? 1.2 : 0;
    const camo = (Math.sin(t * 0.4) + 1) / 2; octoMat.color.setRGB(0.55 + camo * 0.3, 0.3 + camo * 0.12, 0.18 + (1 - camo) * 0.15);
    octoArms.forEach(a => a.segs.forEach((sg, k) => { sg.rotation.x = (o.flee > 0 ? 0.05 : 0.45) + Math.sin(t * 2 + a.ph + k) * 0.25; sg.rotation.y = Math.sin(t * 1.5 + a.ph * 2 + k) * 0.2; }));
    ink.forEach(k => { if (k.life <= 0) return; k.life -= dt; const kk = Math.max(0, k.life); k.m.scale.setScalar(1 + (2.6 - kk) * 1.4); k.m.material.opacity = Math.min(0.75, kk * 0.4); if (k.life <= 0) k.m.position.y = -60; }); }
  // Seeschlange
  { const a = t * 0.12; snakeSegs.forEach((m, i) => { const aa = a - i * 0.035, x = SNAKE.cx + Math.cos(aa) * 6 + Math.sin(t * 3 - i * 0.6) * 0.15 * Math.sin(aa), z = SNAKE.cz + Math.sin(aa) * 4 + Math.sin(t * 3 - i * 0.6) * 0.15 * Math.cos(aa); m.position.set(x, Math.max(uwY(x, z) + 0.5, -9) + Math.sin(aa * 2) * 0.3, z); });
    if (nearUW(snakeSegs[0].position.x, snakeSegs[0].position.y, snakeSegs[0].position.z, 3)) logSpecies('seasnake'); }
  // Rotfeuerfische schweben vor den Bommies
  LIONS.forEach(l => { const x = l.b.x + Math.cos(t * 0.08 + l.ph) * 2.4, z = l.b.z + Math.sin(t * 0.08 + l.ph) * 2.0, y = l.b.h + 1.4 + Math.sin(t * 0.6 + l.ph) * 0.2; l.g.position.set(x, y, z); l.g.rotation.y = -t * 0.08 - l.ph; if (nearUW(x, y, z, 2.6)) logSpecies('lionfish'); });
  NUDIS.forEach(n => { n.g.position.x = n.x + Math.sin(t * 0.05 + n.ph) * 0.3; n.g.rotation.y = t * 0.05 + n.ph; if (nearUW(n.x, n.y, n.z, 1.8)) logSpecies('nudibranch'); });
  HORSES.forEach(h => { h.g.rotation.z = Math.sin(t * 0.8 + h.ph) * 0.15; h.g.position.y = h.y + Math.sin(t * 1.1 + h.ph) * 0.02; if (nearUW(h.x, h.y, h.z, 1.8)) logSpecies('seahorse'); });
  { const a = t * 0.15, x = CUTTLE.x + Math.cos(a) * 2.5, z = CUTTLE.z + Math.sin(a) * 1.5; cuttleG.position.set(x, CUTTLE.y + Math.sin(t * 0.7) * 0.2, z); cuttleG.rotation.y = -a; const w = (Math.sin(t * 6) + 1) / 2; cuttleMat.emissive.setRGB(w * 0.25, w * 0.1, w * 0.3); cuttleFin.forEach((f, i) => { f.rotation.z = Math.sin(t * 8 + i * 3) * 0.3; }); if (nearUW(x, CUTTLE.y, z, 3)) logSpecies('cuttlefish'); }
  // Zackenbarsch patrouilliert am Wrack
  { const a = t * 0.1, x = WRECK.x + Math.cos(a) * 3.5, z = WRECK.z + Math.sin(a) * 2.5, y = WRECK.y + 1.6 + Math.sin(t * 0.4) * 0.3; grouper.position.set(x, y, z); grouper.rotation.y = -a; if (nearUW(x, y, z, 4)) logSpecies('grouper'); }
  if (nearUW(WRECK.x, WRECK.y + 1, WRECK.z, 6)) { logSpecies('wreck'); if (!reefIntro) { reefIntro = true; toast('An old shipwreck! Something glitters in the cargo hold …'); } }
  // Schatztruhe öffnet sich, wenn du nah heranschwimmst
  { const cw = wreckWorld(), near = nearUW(cw.x, cw.y, cw.z, 1.8); chestLid.rotation.x = lerpA(chestLid.rotation.x, near ? -1.4 : -0.08, Math.min(1, dt * 2)); chestGlow.material.opacity = near ? 0.35 + Math.sin(t * 4) * 0.1 : 0.08 + Math.sin(t * 2) * 0.05;
    if (near && !chestOpen) { chestOpen = true; SFX.clink(0.08); heartsAt(cw.x, cw.y + 0.6, cw.z, 3); toast('You opened the captain\'s treasure chest: gold coins and an old pocket watch! 🪙 (Better leave it for the fish.)'); } }
  // Felsbogen
  ARCH.glow.forEach((m, i) => { m.scale.setScalar(0.7 + Math.sin(t * 2 + i) * 0.4); });
  if (nearUW(ARCH.x, ARCH.y + 1.2, ARCH.z, 1.8)) logSpecies('arch');
  // Walhai
  whaleT -= dt;
  const run = 48;
  if (whaleT < run && whaleT > 0) { const k = 1 - whaleT / run, th = Math.PI + 1.6 - k * 3.2, s = 1.75, x = ISL.x + Math.sin(th) * ISL.rx * s, z = ISL.z + Math.cos(th) * ISL.rz * s;
    const y = Math.min(-4.5, uwY(x, z) + 3.5) + Math.sin(t * 0.3) * 0.4; whale.visible = true; whale.position.set(x, y, z);
    const th2 = th - 0.02, nx = ISL.x + Math.sin(th2) * ISL.rx * s, nz = ISL.z + Math.cos(th2) * ISL.rz * s; whale.rotation.y = Math.atan2(nx - x, nz - z); wTail.rotation.y = Math.sin(t * 1.4) * 0.35;
    if (nearUW(x, y, z, 10)) { if (!diveLog.includes('whaleshark')) toast('A WHALE SHARK! The biggest fish in the world, gently cruising past you. 🦈'); logSpecies('whaleshark'); } }
  else { whale.visible = false; if (whaleT <= 0) whaleT = run + 70 + rnd() * 60; }
}
