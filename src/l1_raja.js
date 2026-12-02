
/* =====================================================================
   RAJA AMPAT: Insel mit Strand und Urwald, Kalkfelsen, Steg,
   Homestay bei Yosi, Riff zum Tauchen
   ===================================================================== */
const raG = new THREE.Group(); raG.visible = false; scene.add(raG);
const RAB = {x0: -56, x1: 56, z0: -10, z1: 46};
const raCols = [];
const ISL = {x: 0, z: -20, rx: 42, rz: 19};
const SURF = -0.95;
const KARST = [{x: -38, z: 22, r: 4, h: 9}, {x: -21, z: 35, r: 3, h: 7}, {x: 31, z: 31, r: 5, h: 11}, {x: 45, z: 11, r: 3.2, h: 8}, {x: -47, z: 6, r: 3, h: 7}, {x: 6, z: 43, r: 4, h: 9}, {x: -8, z: 26, r: 2.2, h: 5}];
const islS = (x, z) => Math.hypot((x - ISL.x) / ISL.rx, (z - ISL.z) / ISL.rz);
function hRA(x, z) {
  const s = islS(x, z);
  if (s < 1) { let hl = 0.3 + (1 - s) * 2.2 + smooth(0.78, 0.25, s) * 11 + Math.sin(x * 0.3) * Math.cos(z * 0.4) * 0.4 * smooth(0.8, 0.5, s); const tm = 1 - smooth(0, 3, Math.max(Math.abs(x - 26) - 5.5, Math.abs(z + 12) - 6.5)); return hl + (1.0 - hl) * tm; }
  const dd = (s - 1) * 22, n = Math.sin(x * 0.41) * Math.cos(z * 0.37) * 0.3 + Math.sin(x * 0.13 + z * 0.17) * 0.5;
  let h = dd < 3 ? 0.3 - 1.1 * dd : dd < 11 ? -3 - (dd - 3) * 0.15 + n : -4.2 - Math.min(10, (dd - 11) * 0.9) + n * 0.6;
  KARST.forEach(k => { const d = Math.hypot(x - k.x, z - k.z); h += Math.max(0, 1 - d / (k.r * 2.2)) * 2.5; });
  const lg = Math.max(0, 1 - Math.hypot((x + 2) / 12, (z - 6) / 8.5)); if (lg > 0 && h < -1.1) h += (-1.1 + Math.sin(x * 0.7) * 0.08 - h) * smooth(0, 0.45, lg);
  return h;
}
const RA_JETTY = {x: 14, z0: -3.6, z1: 17.4, w: 2.1, y: 0.8};
const onJetty = (x, z) => Math.abs(x - RA_JETTY.x) < RA_JETTY.w / 2 && z > RA_JETTY.z0 && z < RA_JETTY.z1;
const RA_PARK = {x: 17.6, z: 20.2, yaw: Math.PI / 2, ex: 14, ez: 16.2};

/* ---------- Gelände: Insel und Meeresboden ---------- */
// Lichtnetz nur unter Wasser zeigen (nicht auf Strand und Dschungel)
function underwaterOnly(mat) {
  mat.onBeforeCompile = sh => {
    sh.vertexShader = 'varying float vWY;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vWY = (modelMatrix * vec4(transformed, 1.0)).y;');
    sh.fragmentShader = 'varying float vWY;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= smoothstep(' + (SURF + 0.15).toFixed(2) + ', ' + (SURF - 0.6).toFixed(2) + ', vWY);');
  };
  return mat;
}
const causticTex = canvasTex(256, 256, (g, w, h) => {
  // Lichtnetz wie am echten Meeresboden: Zellkanten aus einem kachelbaren Voronoi-Muster
  const pts = []; for (let i = 0; i < 14; i++) pts.push([Math.random() * w, Math.random() * h]);
  const img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let d1 = 1e9, d2 = 1e9;
    for (const [px, pz] of pts) for (let ox = -w; ox <= w; ox += w) for (let oy = -h; oy <= h; oy += h) { const d = Math.hypot(x - px - ox, y - pz - oy); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    const v = Math.max(0, 1 - (d2 - d1) / 7); const c = Math.round(255 * v * v), k = (y * w + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = c; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
});
causticTex.wrapS = causticTex.wrapT = THREE.RepeatWrapping; causticTex.repeat.set(70, 50);
{
  const XS2 = segMap([[-140, -60, 10], [-60, 60, 140], [60, 140, 10]]), ZS2 = segMap([[-60, -10, 40], [-10, 50, 90], [50, 140, 10]]);
  const geo = new THREE.PlaneGeometry(1, 1, XS2.length - 1, ZS2.length - 1); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), uv = geo.attributes.uv;
  const cSand = hx('#f2e6c8'), cWet = hx('#e2d2a8'), cDeep = hx('#b8b090'), cGreen = hx('#3f7f3a'), cDark = hx('#2f6a32');
  for (let i = 0; i < pos.count; i++) {
    const x = XS2[i % XS2.length], z = ZS2[Math.floor(i / XS2.length)], h = hRA(x, z), s = islS(x, z);
    pos.setXYZ(i, x, h, z); uv.setXY(i, (x + 140) / 280, (z + 60) / 200);
    let c = h > 0.2 ? mixc(cSand, mixc(cGreen, cDark, 0.5 + 0.5 * Math.sin(x * 0.5)), smooth(0.86, 0.72, s)) : mixc(cWet, cDeep, smooth(-1, -12, h));
    col.set(c.map(v => v / 255), i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, underwaterOnly(new THREE.MeshToonMaterial({vertexColors: true, gradientMap: grad, emissive: '#bfefff', emissiveMap: causticTex, emissiveIntensity: 0.35})));
  m.receiveShadow = true; raG.add(m);
}
add(new THREE.PlaneGeometry(1400, 1400), M('#1f6f8a'), 0, -16, 0, raG, false).rotation.x = -Math.PI / 2;
const seaTop = add(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshToonMaterial({color: '#2fc4d4', gradientMap: grad, transparent: true, opacity: 0.5, depthWrite: false}), 0, 0, 0, raG, false); seaTop.rotation.x = -Math.PI / 2; seaTop.renderOrder = 2;
const seaBottom = add(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshBasicMaterial({color: 0x9fe8f0, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.BackSide}), 0, -0.01, 0, raG, false); seaBottom.rotation.x = -Math.PI / 2;
const foam = add(new THREE.RingGeometry(0.985, 1.012, 120), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false}), ISL.x, 0.03, ISL.z, raG, false); foam.rotation.x = -Math.PI / 2; foam.scale.set(ISL.rx, ISL.rz, 1);
raCols.push({ell: true, x: ISL.x, z: ISL.z, rx: ISL.rx * 0.6, rz: ISL.rz * 0.6});

/* ---------- Kalkfelsen mit Urwaldhut ---------- */
const limeM = texMat(texFrom(canvasOnly(64, 128, (g, w, h) => { g.fillStyle = '#c8c0ae'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(70,60,50,${0.1 + Math.random() * 0.2})`; g.fillRect(Math.random() * w, 0, 1 + Math.random() * 3, h); } g.fillStyle = 'rgba(40,80,40,.3)'; g.fillRect(0, 0, w, 14); }), 3, 1));
KARST.forEach(k => {
  const g = new THREE.Group(); g.position.set(k.x, 0, k.z); raG.add(g); const base = hRA(k.x, k.z);
  add(cyl(k.r * 0.6, k.r * 0.75, -base + 0.4, 14), limeM, 0, base + (-base + 0.4) / 2, 0, g);
  add(cyl(k.r * 0.85, k.r * 0.55, k.h * 0.35, 14), limeM, 0, 0.4 + k.h * 0.175, 0, g);
  add(cyl(k.r * 0.95, k.r * 0.85, k.h * 0.55, 14), limeM, 0, 0.4 + k.h * 0.35 + k.h * 0.27, 0, g);
  for (let i = 0; i < 7; i++) { const a = i * 0.9, rr = i ? k.r * 0.6 : 0; add(sph(k.r * (0.45 + (i % 3) * 0.1), 10), i % 2 ? '#3f8a3a' : '#2f7a32', Math.cos(a) * rr, 0.4 + k.h * 0.9 + (i % 2) * 0.4, Math.sin(a) * rr, g).scale.y = 0.7; }
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + 0.3; link([Math.cos(a) * k.r * 0.9, 0.4 + k.h * 0.85, Math.sin(a) * k.r * 0.9], [Math.cos(a) * k.r, 0.4 + k.h * 0.5, Math.sin(a) * k.r], 0.03, '#3f7a3a', g); }
  raCols.push({x: k.x, z: k.z, r: k.r * 0.8});
});

/* ---------- Palmen, Urwald, Steg ---------- */
function palm(x, z, lean, ry) {
  const g = new THREE.Group(); g.position.set(x, hRA(x, z) - 0.05, z); g.rotation.y = ry; raG.add(g);
  let px = 0, py2 = 0; const segs = 7, H = 4.6 + rnd() * 1.5;
  for (let i = 0; i < segs; i++) { const nx = px + lean * (i / segs) * 0.35, ny = py2 + H / segs; link([px, py2, 0], [nx, ny, 0], 0.13 - i * 0.008, i % 2 ? '#8a6a48' : '#9a7a58', g); px = nx; py2 = ny; }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, fr = new THREE.Group(); fr.position.set(px, py2, 0); fr.rotation.set(0, a, 0); g.add(fr);
    const l = add(box(2.1, 0.03, 0.42), i % 2 ? '#4f9a3a' : '#3f8a2f', 1.0, -0.3, 0, fr, true); l.rotation.z = -0.45; const l2 = add(box(1.0, 0.03, 0.3), i % 2 ? '#4f9a3a' : '#3f8a2f', 2.0, -0.95, 0, fr, false); l2.rotation.z = -0.9; }
  [0, 1, 2].forEach(i => add(sph(0.13, 8), '#6b4a2a', px + Math.cos(i * 2) * 0.18, py2 - 0.2, Math.sin(i * 2) * 0.18, g));
  raCols.push({x, z, r: 0.3}); return g;
}
[0.42, 0.55, 0.68, 0.9, 1.05, 1.3, 1.45, 1.62, 1.82, 2.05, 2.25, 2.4, 2.62].forEach((th, i) => { const ss = i % 3 === 1 ? 0.88 : 0.925, x = ISL.x + Math.cos(th) * ISL.rx * ss, z = ISL.z + Math.sin(th) * ISL.rz * ss; if (Math.abs(x - RA_JETTY.x) < 2.5 || Math.abs(x - (-10.6)) < 2.5 || Math.abs(x + 2) < 2.6 || (x > 21 && x < 31)) return; palm(x, z, 1.2 + rnd(), -Math.PI / 2 + Math.atan2(Math.cos(th), Math.sin(th)) * 0.6 + (rnd() - 0.5) * 0.6); });
{
// hier bleibt der Dschungel frei: Tempel, Homestay, Dorf
const JUNGLE_FREE = [[33, -20, 6], [26, -12, 9.5], [-12, -7.6, 4], [-33, -8.4, 4], [-39.5, -12, 4]];
  const N = 90, tr = new THREE.InstancedMesh(cyl(0.28, 0.4, 1, 7), M('#5a4a32'), N), cn = new THREE.InstancedMesh(sph(1, 10), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), N * 3), d = new THREE.Object3D();
  let k = 0;
  for (let i = 0; i < N; i++) {
    let x, z, s; do { x = -40 + rnd() * 80; z = -40 + rnd() * 34; s = islS(x, z); } while (s > 0.8 || JUNGLE_FREE.some(([fx, fz, fr]) => Math.hypot(x - fx, z - fz) < fr));
    const y = hRA(x, z), h = 4 + rnd() * 5;
    d.position.set(x, y + h / 2, z); d.scale.set(1, h, 1); d.rotation.set(0, 0, 0); d.updateMatrix(); tr.setMatrixAt(i, d.matrix);
    for (let j = 0; j < 3; j++) { d.position.set(x + (rnd() - 0.5) * 2.4, y + h + (rnd() - 0.2) * 1.5, z + (rnd() - 0.5) * 2.4); const r = 1.6 + rnd() * 1.6; d.scale.set(r, r * 0.75, r); d.updateMatrix(); cn.setMatrixAt(k, d.matrix); cn.setColorAt(k, new THREE.Color(['#2f7a32', '#3f8a3a', '#2a6a2c', '#4f9a3a'][(i + j) % 4])); k++; }
  }
  if (cn.instanceColor) cn.instanceColor.needsUpdate = true; raG.add(tr); raG.add(cn);
  const fernN = 60, fern = new THREE.InstancedMesh(new THREE.ConeGeometry(0.6, 1.0, 6), M('#4f9a3a'), fernN);
  for (let i = 0; i < fernN; i++) { let x, z, s; do { x = -36 + rnd() * 72; z = -12 + rnd() * 8; s = islS(x, z); } while (s > 0.86 || s < 0.7); d.position.set(x, hRA(x, z) + 0.4, z); d.scale.set(1 + rnd(), 0.8 + rnd() * 0.5, 1 + rnd()); d.updateMatrix(); fern.setMatrixAt(i, d.matrix); }
  raG.add(fern);
}
// Steg auf Stelzen
{
  const g = new THREE.Group(); raG.add(g); const L2 = RA_JETTY.z1 - RA_JETTY.z0;
  add(box(RA_JETTY.w, 0.14, L2), texMat(texFrom(upFloorCanvas, 1, L2 / 2)), RA_JETTY.x, RA_JETTY.y - 0.07, (RA_JETTY.z0 + RA_JETTY.z1) / 2, g);
  for (let z = RA_JETTY.z0 + 0.5; z <= RA_JETTY.z1; z += 2.2) [-1, 1].forEach(sx => { const x = RA_JETTY.x + sx * (RA_JETTY.w / 2 - 0.1), b = hRA(x, z); add(cyl(0.09, 0.09, RA_JETTY.y - b, 6), '#6b5038', x, (RA_JETTY.y + b) / 2, z, g); });
  for (let z = RA_JETTY.z0 + 4; z <= RA_JETTY.z1; z += 2.2) [-1, 1].forEach(sx => add(cyl(0.05, 0.05, 0.8, 6), '#6b5038', RA_JETTY.x + sx * (RA_JETTY.w / 2 - 0.05), RA_JETTY.y + 0.4, z, g, false));
  add(new THREE.PlaneGeometry(1.8, 0.5), sign('Selamat datang!', 384, 96, '#f6efe2', '#2f6a5a', 48), RA_JETTY.x, RA_JETTY.y + 2.0, RA_JETTY.z0 + 0.2, g, false);
  [-0.9, 0.9].forEach(dx => add(cyl(0.06, 0.06, 2.3, 6), '#6b5038', RA_JETTY.x + dx, RA_JETTY.y + 1.1, RA_JETTY.z0 + 0.15, g));
}
/* ---------- Homestay mit Yosi ---------- */
const HOME_RA = {x: -12, z: -7.6};
{
  const g = new THREE.Group(); g.position.set(HOME_RA.x, hRA(HOME_RA.x, HOME_RA.z), HOME_RA.z); raG.add(g);
  [[-2, -1.5], [2, -1.5], [-2, 1.5], [2, 1.5]].forEach(([x, z]) => add(cyl(0.12, 0.12, 1.2, 6), '#6b5038', x, 0.6, z, g));
  add(box(4.4, 0.15, 3.4), '#8a6a48', 0, 1.2, 0, g); add(box(4.6, 0.12, 1.4), '#9a7a58', 0, 1.15, 2.3, g);
  const wallT = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#c9a66a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a5824a'; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * 4, 0); c.lineTo(i * 4 + 2, h); c.stroke(); } }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(3, 2);
  add(box(4, 2.2, 3), texMat(wallT), 0, 2.35, -0.1, g); add(box(1, 1.8, 0.06), '#5a3a22', 0, 2.1, 1.42, g, false);
  [-1, 1].forEach(sz => { const r = add(box(5.2, 0.25, 2.6), '#b08a4a', 0, 4.0, sz * 1.0, g); r.rotation.x = sz * 0.7; });
  for (let i = 0; i < 5; i++) add(cyl(0.04, 0.04, 1.2, 5), '#6b5038', -2 + i, 1.8, 2.95, g, false);
  for (let i = 0; i < 4; i++) add(box(0.6, 0.12, 0.3), '#9a7a58', 0, 0.3 + i * 0.28, 3.2 + i * 0.25 - 0.9, g).position.z = 3.6 - i * 0.28;
  add(sph(0.18, 10), '#7a5a2a', 1.6, 1.35, 2.6, g); add(sph(0.16, 10), '#3f8a3a', 1.6, 1.6, 2.6, g);
  raCols.push({x0: HOME_RA.x - 2.4, x1: HOME_RA.x + 2.4, z0: HOME_RA.z - 1.8, z1: HOME_RA.z + 3.0});
}
const batikTex = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#d9652f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a1a10'; g.lineWidth = 2; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * 16 + 8, j * 16 + 8, 5, 0, 7); g.stroke(); g.fillStyle = '#ffd27a'; g.fillRect(i * 16 + 7, j * 16 + 7, 2, 2); } });
const LOOK_YOSI = {skin: '#a5683e', hair: '#1e1a18', brow: '#1e1a18', pants: '#3a3a3e', top: texMat(texFrom(batikTex, 2, 2))};
const YOSI = {x: HOME_RA.x + 1.4, z: HOME_RA.z + 3.6};
function yosiSay(text) { bubbleNpc = YOSI_N; YOSI_N.talkT = 4; say('Yosi', text, [380, 220]); }
// Hängematte
{ const a = [-26, -6.2], b = [-22.4, -6.6]; [a, b].forEach(([x, z]) => { add(cyl(0.12, 0.15, 2.4, 6), '#8a6a48', x, hRA(x, z) + 1.2, z, raG); raCols.push({x, z, r: 0.2}); });
  const hm = add(sph(1, 16), texMat(texFrom(hamCanvas, 1, 1)), (a[0] + b[0]) / 2, hRA(-24, -6.4) + 0.8, (a[1] + b[1]) / 2, raG); hm.scale.set(1.6, 0.12, 0.45); hm.rotation.y = -0.1; }
// Muscheln am Strand
for (let i = 0; i < 30; i++) { const x = -36 + rnd() * 72, z = -4 + rnd() * 3; if (islS(x, z) > 0.99 || islS(x, z) < 0.86) continue; add(sph(0.06, 6), ['#ffe6d8', '#f2d2b8', '#ffffff'][i % 3], x, hRA(x, z) + 0.02, z, raG, false).scale.y = 0.5; }

/* ---------- Vögel: Paradiesvogel, Kakadus, Nashornvogel ---------- */
const BOP = {x: 3.5, z: -6.6};
const bop = new THREE.Group(); bop.position.set(BOP.x, hRA(BOP.x, BOP.z) + 2.6, BOP.z); raG.add(bop);
link([-0.8, -0.05, 0], [0.8, 0.05, 0], 0.04, '#5a4a32', bop); add(cyl(0.12, 0.18, 2.6, 6), '#5a4a32', 0.9, -1.3, 0, bop);
const bopB = new THREE.Group(); bop.add(bopB);
add(sph(1, 12), '#8a2a1a', 0, 0.12, 0, bopB).scale.set(0.09, 0.1, 0.12); add(sph(0.07, 10), '#ffd43b', 0, 0.25, 0.06, bopB); add(sph(1, 8), '#2f9a5a', 0, 0.17, 0.1, bopB, false).scale.set(0.06, 0.05, 0.04);
const bk2 = add(new THREE.ConeGeometry(0.02, 0.07, 6), '#d8d0b8', 0, 0.24, 0.14, bopB, false); bk2.rotation.x = Math.PI / 2;
const plumes = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 0.06, 0.1, -0.06); bopB.add(p); for (let i = 0; i < 5; i++) { const f = add(box(0.02, 0.02, 0.45), '#e2452a', sx * i * 0.015, -i * 0.01, -0.22, p, false); f.rotation.y = sx * i * 0.08; } return p; });
[-1, 1].forEach(sx => { const w = add(new THREE.TorusGeometry(0.15, 0.006, 4, 16, Math.PI * 1.2), '#1e1a18', sx * 0.03, 0.0, -0.25, bopB, false); w.rotation.set(0, Math.PI / 2, sx * 0.5); });
let bopDance = 0, bopT = 4;
const cockatoos = [[-6, -8.2], [12, -8.6], [-22, -9.4]].map(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, hRA(x, z) + 4.4 + i * 0.4, z); raG.add(g); add(sph(1, 10), '#f6f4ee', 0, 0.15, 0, g).scale.set(0.12, 0.16, 0.12); add(sph(0.09, 10), '#f6f4ee', 0, 0.36, 0.04, g); const c = add(new THREE.ConeGeometry(0.04, 0.14, 6), '#ffd43b', 0, 0.48, -0.02, g, false); c.rotation.x = -0.5; add(sph(0.035, 6), '#2b2b2e', 0, 0.33, 0.12, g, false); return g; });
const hornbill = new THREE.Group(); raG.add(hornbill);
{ add(sph(1, 10), '#1e1a18', 0, 0, 0, hornbill).scale.set(0.2, 0.18, 0.45); add(sph(0.15, 10), '#1e1a18', 0, 0.08, 0.42, hornbill); const b = add(new THREE.ConeGeometry(0.08, 0.45, 8), '#ffd43b', 0, 0.06, 0.74, hornbill); b.rotation.x = Math.PI / 2; add(box(0.25, 0.08, 0.3), '#f2d27a', 0, 0.17, 0.58, hornbill, false); add(box(0.24, 0.04, 0.4), '#f6f4ee', 0, 0, -0.6, hornbill, false); }
const hbWings = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 0.15, 0.05, 0); hornbill.add(p); add(box(0.9, 0.04, 0.4), '#1e1a18', sx * 0.45, 0, 0, p); add(box(0.3, 0.042, 0.38), '#f6f4ee', sx * 0.75, 0, 0, p, false); return p; });

/* =====================================================================
   UNTER WASSER
   ===================================================================== */
const uwG = new THREE.Group(); raG.add(uwG);
const ID = new THREE.Object3D();
const reefPts = [];
for (let i = 0; i < 260; i++) { const x = -54 + rnd() * 108, z = 1 + rnd() * 44, h = hRA(x, z); if (h > -1.4 || h < -13 || KARST.some(k => Math.hypot(x - k.x, z - k.z) < k.r * 0.8)) continue; reefPts.push([x, h, z]); }
function instanced(geo, mat, list, place) { const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((p, i) => { place(p, i); ID.updateMatrix(); im.setMatrixAt(i, ID.matrix); }); im.castShadow = false; uwG.add(im); return im; }
const tint = (im, cols) => { for (let i = 0; i < im.count; i++) im.setColorAt(i, new THREE.Color(cols[(i * 7) % cols.length])); if (im.instanceColor) im.instanceColor.needsUpdate = true; return im; };
const whiteToon = () => new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad});
const pick = (n, off) => reefPts.filter((_, i) => i % n === off);
tint(instanced(rockGeo2, whiteToon(), pick(5, 0), ([x, h, z]) => { ID.position.set(x, h + 0.2, z); const s = 0.8 + Math.random() * 1.4; ID.scale.set(s * 1.4, s * 0.8, s); ID.rotation.set(0, Math.random() * 6, 0); }), ['#8a8478', '#9a7a8a', '#7a8a8a']);
tint(instanced(sph(1, 14), whiteToon(), pick(3, 0), ([x, h, z]) => { ID.position.set(x + 0.6, h + 0.15, z - 0.4); const s = 0.35 + Math.random() * 0.5; ID.scale.set(s, s * 0.6, s); ID.rotation.set(0, 0, 0); }), ['#e8a33a', '#c58aff', '#7ae0c8', '#ff9f43', '#d9c27a']);
const tableTops = pick(4, 1);
instanced(cyl(0.12, 0.2, 0.6, 8), M('#b8a888'), tableTops, ([x, h, z]) => { ID.position.set(x, h + 0.3, z); ID.scale.set(1, 1, 1); ID.rotation.set(0, 0, 0); });
tint(instanced(cyl(1, 0.9, 0.12, 18), whiteToon(), tableTops, ([x, h, z]) => { const s = 0.9 + Math.random() * 0.9; ID.position.set(x, h + 0.62, z); ID.scale.set(s, 1, s * 0.85); ID.rotation.set(0, Math.random() * 6, 0); }), ['#9fd8c8', '#c8e8a8', '#e8c8a8', '#b8d8f0']);
const branchList = []; pick(2, 1).forEach(([x, h, z]) => { for (let k = 0; k < 6; k++) branchList.push([x + (Math.random() - 0.5) * 0.7, h, z + (Math.random() - 0.5) * 0.7, Math.random()]); });
tint(instanced(cyl(0.05, 0.07, 0.8, 6), whiteToon(), branchList, ([x, h, z, r]) => { ID.position.set(x, h + 0.35, z); ID.scale.set(1, 0.6 + r, 1); ID.rotation.set((r - 0.5) * 0.9, 0, (Math.random() - 0.5) * 0.9); }), ['#ff7aa8', '#c58aff', '#ffd43b', '#7ab8ff', '#ff9f43']);
const softList = []; pick(3, 2).forEach(([x, h, z]) => { for (let k = 0; k < 4; k++) softList.push([x + (Math.random() - 0.5) * 0.8 - 0.8, h, z + (Math.random() - 0.5) * 0.8]); });
tint(instanced(sph(1, 8), whiteToon(), softList, ([x, h, z]) => { const s = 0.18 + Math.random() * 0.2; ID.position.set(x, h + s, z); ID.scale.set(s, s * 1.2, s); ID.rotation.set(0, 0, 0); }), ['#ff9fd0', '#ffb3c6', '#d8a0ff', '#ffc89a']);
const spongeList = pick(6, 3);
tint(instanced(new THREE.CylinderGeometry(0.22, 0.16, 1, 10, 1, true), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, side: THREE.DoubleSide}), spongeList, ([x, h, z]) => { const s = 0.7 + Math.random(); ID.position.set(x - 1, h + s / 2, z + 0.5); ID.scale.set(1, s, 1); ID.rotation.set(0, 0, 0); }), ['#ff7a2a', '#8a63c9', '#e2452a', '#d9a52f']);
const fanList = pick(4, 3);
const fanIM = tint(instanced(new THREE.CircleGeometry(0.9, 16, 0, Math.PI), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, side: THREE.DoubleSide}), fanList, ([x, h, z]) => { ID.position.set(x + 0.3, h + 0.1, z + 0.6); const s = 0.8 + Math.random() * 0.9; ID.scale.set(s, s, s); ID.rotation.set(0, Math.random() * 3, 0); }), ['#d63a5a', '#9a3ac8', '#ff7a2a', '#e8c24a']);
const fanBase = fanList.map(([x, h, z], i) => ({x: x + 0.3, y: h + 0.1, z: z + 0.6, ry: (i * 1.37) % 3, s: 0.8 + (i * 0.37) % 0.9, ph: i}));
const grassList = []; for (let i = 0; i < 220; i++) { const x = -40 + Math.random() * 80, z = 1 + Math.random() * 6, h = hRA(x, z); if (h > -0.6 || h < -3) continue; grassList.push([x, h, z, Math.random() * 6]); }
const grassIM = instanced(box(0.06, 1, 0.01), M('#4f9a5a'), grassList, ([x, h, z, a]) => { ID.position.set(x, h + 0.4, z); ID.scale.set(1, 0.6 + (a % 1) * 0.6, 1); ID.rotation.set(0, a, 0); });
const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.07 : 0.2, a = i * Math.PI / 5; i ? starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
const starList = pick(7, 4);
instanced(new THREE.ExtrudeGeometry(starShape, {depth: 0.04, bevelEnabled: false}), M('#2f7ae8'), starList, ([x, h, z]) => { ID.position.set(x + 0.9, h + 0.06, z - 0.7); ID.scale.set(1.3, 1.3, 1.3); ID.rotation.set(-Math.PI / 2, 0, Math.random() * 6); });
// Anemonen mit Clownfischen
const anemones = pick(9, 5).slice(0, 10).map(([x, h, z], i) => {
  const g = new THREE.Group(); g.position.set(x - 0.5, h, z + 1.0); uwG.add(g); const tents = [];
  add(cyl(0.3, 0.35, 0.2, 10), '#c9506a', 0, 0.1, 0, g, false);
  for (let k = 0; k < 18; k++) { const a = k / 18 * 6.28, r = 0.12 + (k % 3) * 0.08, p = new THREE.Group(); p.position.set(Math.cos(a) * r, 0.18, Math.sin(a) * r); g.add(p); add(cyl(0.03, 0.035, 0.45, 5), i % 2 ? '#ff9fd0' : '#c8ff9a', 0, 0.22, 0, p, false); tents.push({p, a}); }
  const fish2 = [0, 1].map(k => { const f = new THREE.Group(); g.add(f); add(sph(1, 10), '#ff7a1a', 0, 0, 0, f, false).scale.set(0.07, 0.09, 0.16); [0.07, -0.06].forEach(zz => add(cyl(0.085, 0.085, 0.03, 10), '#ffffff', 0, 0, zz, f, false).rotation.x = Math.PI / 2); const tl = add(new THREE.ConeGeometry(0.06, 0.1, 4), '#ff7a1a', 0, 0, -0.18, f, false); tl.rotation.x = -Math.PI / 2; return f; });
  return {g, tents, fish2, x: x - 0.5, y: h, z: z + 1.0, ph: i};
});
// Riesenmuscheln
const clams = pick(11, 6).slice(0, 8).map(([x, h, z], i) => {
  const g = new THREE.Group(); g.position.set(x + 0.4, h, z - 1.1); g.rotation.y = i; uwG.add(g);
  const sh = new THREE.SphereGeometry(0.55, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  const lo = add(sh, '#d8d0c0', 0, 0.05, 0, g); lo.scale.set(1, 0.5, 0.7); lo.rotation.x = Math.PI;
  const top = new THREE.Group(); top.position.set(0, 0.05, -0.35); g.add(top); add(sh, '#d8d0c0', 0, 0, 0.35, top).scale.set(1, 0.45, 0.7);
  add(new THREE.TorusGeometry(0.42, 0.06, 6, 20), i % 2 ? '#2f8fd6' : '#3fc0b8', 0, 0.08, 0, g, false).scale.set(1, 0.6, 1);
  return {g, top, x: x + 0.4, y: h, z: z - 1.1, ph: i};
});
// Fischschwärme (instanziert)
function mkSchool(n, cols, size) { const im = new THREE.InstancedMesh(sph(1, 7), whiteToon(), n); tint(im, cols); im.frustumCulled = false; uwG.add(im); return {im, n, size, f: Array.from({length: n}, () => ({ox: (Math.random() - 0.5) * 3, oy: (Math.random() - 0.5) * 1.4, oz: (Math.random() - 0.5) * 3, ph: Math.random() * 6}))}; }
const SCHOOLS = [
  Object.assign(mkSchool(140, ['#ffd43b', '#ffe066'], 0.09), {cx: -14, cz: 10, r: 6, y: -2.2, sp: 0.18}),
  Object.assign(mkSchool(110, ['#4ad0ff', '#2f8fd6', '#7ae0ff'], 0.08), {cx: 12, cz: 14, r: 7, y: -3.4, sp: -0.15}),
  Object.assign(mkSchool(90, ['#ff9f43', '#ff7aa8'], 0.08), {cx: 30, cz: 8, r: 5, y: -2.6, sp: 0.22}),
  Object.assign(mkSchool(120, ['#c8d4dc', '#a8b8c4'], 0.1), {cx: -30, cz: 26, r: 4, y: -6, sp: 0.3, tornado: true})
];
const REEF_N = 160, reefIM = new THREE.InstancedMesh(sph(1, 8), whiteToon(), REEF_N); tint(reefIM, ['#ffd43b', '#2f6fd6', '#ff7a1a', '#ffffff', '#8a63c9', '#3fbf8a', '#e2452a', '#f2a0c0']); reefIM.frustumCulled = false; uwG.add(reefIM);
const reefFish = Array.from({length: REEF_N}, (_, i) => { const p = reefPts[(i * 13) % reefPts.length]; return {hx: p[0], hy: p[1] + 0.6 + Math.random() * 1.2, hz: p[2], r: 0.6 + Math.random() * 1.6, sp: 0.3 + Math.random() * 0.6, ph: Math.random() * 6, s: 0.07 + Math.random() * 0.09}; });
// Große Tiere
function makeManta2(s) {
  const g = new THREE.Group(); g.scale.setScalar(s); uwG.add(g);
  add(sph(1, 16), '#2b3440', 0, 0, 0, g).scale.set(0.75, 0.14, 0.7); add(sph(1, 16), '#f2f2f0', 0, -0.03, 0, g, false).scale.set(0.7, 0.11, 0.65);
  [-1, 1].forEach(sz => { const c = add(box(0.35, 0.06, 0.1), '#2b3440', 0.75, 0, sz * 0.22, g, false); c.rotation.y = -sz * 0.3; });
  link([-0.6, 0, 0], [-2.0, 0.05, 0], 0.02, '#2b3440', g);
  const wings = [-1, 1].map(sz => { const p = new THREE.Group(); p.position.set(0, 0, sz * 0.5); g.add(p); const sh = new THREE.Shape(); sh.moveTo(0.6, 0); sh.lineTo(-0.5, 0); sh.lineTo(-0.1, 1.5); sh.closePath(); const w = add(new THREE.ShapeGeometry(sh), new THREE.MeshToonMaterial({color: '#2b3440', gradientMap: grad, side: THREE.DoubleSide}), 0, 0, 0, p, false); w.rotation.x = sz * Math.PI / 2; return p; });
  return {g, wings};
}
const MANTA_ST = {x: -20, z: 21}; const raMantas = [0, 1].map(i => Object.assign(makeManta2(1.4 + i * 0.3), {ph: i * Math.PI}));
function makeShark(len) {
  const g = new THREE.Group(); uwG.add(g); const gr2 = '#8a96a0';
  add(sph(1, 14), gr2, 0, 0, 0, g).scale.set(len * 0.45, len * 0.11, len * 0.12); add(sph(1, 12), '#e8ecef', 0, -0.05 * len, 0, g, false).scale.set(len * 0.4, len * 0.06, len * 0.1);
  const df = add(new THREE.ConeGeometry(0.15 * len, 0.25 * len, 4), gr2, 0.02 * len, 0.17 * len, 0, g); df.scale.z = 0.15; df.rotation.z = 0.3; add(new THREE.ConeGeometry(0.05 * len, 0.06 * len, 4), '#1e1e22', 0.05 * len, 0.29 * len, 0, g, false).scale.z = 0.2;
  [-1, 1].forEach(sz => { const p = add(box(0.22 * len, 0.02, 0.12 * len), gr2, 0.1 * len, -0.07 * len, sz * 0.14 * len, g); p.rotation.set(sz * 0.4, sz * 0.4, -0.2); });
  const tail = new THREE.Group(); tail.position.set(-0.45 * len, 0, 0); g.add(tail);
  const u = add(box(0.05 * len, 0.3 * len, 0.02), gr2, -0.06 * len, 0.1 * len, 0, tail); u.rotation.z = -0.6; add(box(0.05 * len, 0.06 * len, 0.025), '#1e1e22', -0.14 * len, 0.22 * len, 0, tail, false);
  const l2 = add(box(0.04 * len, 0.16 * len, 0.02), gr2, -0.04 * len, -0.06 * len, 0, tail); l2.rotation.z = 0.6;
  [-1, 1].forEach(sz => add(sph(0.012 * len, 6), '#111', 0.38 * len, 0.02 * len, sz * 0.05 * len, g, false));
  return {g, tail};
}
const sharks = [0, 1, 2].map(i => Object.assign(makeShark(1.6 + i * 0.2), {a: i * 2.1, r: 10 + i * 3, cx: i * 6 - 6, cz: 30, y: -7 - i, sp: 0.12 + i * 0.02}));
function makeTurtle2() {
  const g = new THREE.Group(); uwG.add(g);
  add(new THREE.SphereGeometry(0.55, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#6b7a3a', 0, 0, 0, g).scale.set(1.2, 0.55, 1); add(cyl(0.6, 0.6, 0.05, 16), '#d8c48a', 0, 0, 0, g, false).scale.set(1.15, 1, 0.95);
  add(sph(0.18, 10), '#8a9a5a', 0.72, 0.05, 0, g); [-1, 1].forEach(sz => add(sph(0.025, 6), '#111', 0.85, 0.1, sz * 0.09, g, false));
  const fl = [[0.35, 1], [0.35, -1], [-0.45, 1], [-0.45, -1]].map(([x, sz]) => { const p = new THREE.Group(); p.position.set(x, 0, sz * 0.5); g.add(p); add(box(x > 0 ? 0.3 : 0.2, 0.04, x > 0 ? 0.6 : 0.3), '#8a9a5a', 0, 0, sz * (x > 0 ? 0.3 : 0.15), p, false); return {p, sz, front: x > 0}; });
  return {g, fl};
}
const raTurtles = [0, 1].map(i => Object.assign(makeTurtle2(), {a: i * 3, cx: -4 + i * 20, cz: 8 + i * 4, r: 5, sp: 0.08}));
const wobbe = new THREE.Group(); { const p = reefPts.find(q => q[2] > 9 && q[0] > 5) || [10, -3.5, 12]; wobbe.position.set(p[0] + 1.5, p[1] + 0.08, p[2]); uwG.add(wobbe);
  const wt = canvasTex(128, 64, (g, w, h) => { g.fillStyle = '#9a8a5a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? '#6b5a3a' : '#d8c89a'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 5, 0, 7); g.fill(); } });
  add(sph(1, 14), texMat(wt), 0, 0, 0, wobbe).scale.set(0.9, 0.12, 0.35); const tl = add(box(0.7, 0.06, 0.18), texMat(wt), -1.1, 0, 0, wobbe); tl.rotation.y = 0.2;
  for (let i = 0; i < 8; i++) add(sph(0.05, 6), '#b8a87a', 0.8, -0.04, -0.25 + i * 0.07, wobbe, false); [-1, 1].forEach(sz => add(box(0.3, 0.03, 0.25), texMat(wt), 0.3, -0.04, sz * 0.38, wobbe, false)); }
const wrasse = new THREE.Group(); uwG.add(wrasse);
{ add(sph(1, 14), '#3f9a8a', 0, 0, 0, wrasse).scale.set(0.9, 0.5, 0.3); add(sph(0.28, 10), '#3f9a8a', 0.55, 0.32, 0, wrasse); add(box(0.04, 0.3, 0.02), '#2f6fd6', 0.3, 0.1, 0.3, wrasse, false); const t3 = add(new THREE.ConeGeometry(0.35, 0.5, 4), '#3f8a7a', -1.0, 0, 0, wrasse); t3.rotation.z = Math.PI / 2; t3.scale.z = 0.2; [-1, 1].forEach(sz => add(sph(0.04, 6), '#111', 0.75, 0.15, sz * 0.18, wrasse, false)); }
const dolphins = [0, 1].map(i => { const g = new THREE.Group(); raG.add(g); add(sph(1, 12), '#7a8a9a', 0, 0, 0, g).scale.set(1.0, 0.28, 0.3); add(new THREE.ConeGeometry(0.1, 0.4, 8), '#7a8a9a', 1.1, 0, 0, g).rotation.z = -Math.PI / 2; const f = add(new THREE.ConeGeometry(0.2, 0.4, 4), '#6a7a8a', 0, 0.35, 0, g); f.scale.z = 0.2; f.rotation.z = 0.4; const t4 = add(box(0.1, 0.04, 0.6), '#6a7a8a', -1.05, 0, 0, g); return {g, ph: i * 1.2}; });
// Luftblasen des Tauchers
const raBubbles = Array.from({length: 14}, () => ({m: add(sph(0.05, 6), new THREE.MeshBasicMaterial({color: 0xe8fbff, transparent: true, opacity: 0.8}), 0, -50, 0, raG, false), life: 0}));
const godRays = []; for (let i = 0; i < 8; i++) { const r = add(new THREE.PlaneGeometry(2.4, 16), new THREE.MeshBasicMaterial({color: 0xbff4ff, transparent: true, opacity: 0.05, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}), 0, -8, 0, raG, false); r.rotation.z = 0.25; godRays.push({m: r, ox: (i - 4) * 4, ph: i}); }

/* ---------- Tauchlogbuch ---------- */
const DIVELOG = [
  {id: 'clownfish', name: 'Clownfish', r: 2.6}, {id: 'manta', name: 'Manta ray', r: 6}, {id: 'shark', name: 'Blacktip reef shark', r: 6}, {id: 'turtle', name: 'Green sea turtle', r: 4},
  {id: 'wobbegong', name: 'Wobbegong (carpet shark)', r: 3.5}, {id: 'wrasse', name: 'Napoleon wrasse', r: 5}, {id: 'barracuda', name: 'Barracuda tornado', r: 6}, {id: 'clam', name: 'Giant clam', r: 2.6},
  {id: 'seastar', name: 'Blue sea star', r: 2.2}, {id: 'seafan', name: 'Sea fan', r: 2.4}, {id: 'dolphin', name: 'Dolphins', r: 14}, {id: 'bop', name: 'Red bird-of-paradise', r: 6}
];
const LOG_KEY = 'mountainhut-divelog';
let diveLog = []; try { const v = JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); if (Array.isArray(v)) diveLog = v.filter(x => typeof x === 'string'); } catch (e) {}
function logSpecies(id) { if (diveLog.includes(id)) return; diveLog.push(id); try { localStorage.setItem(LOG_KEY, JSON.stringify(diveLog)); } catch (e) {} const s = DIVELOG.find(d => d.id === id); toast(`New in your dive log: ${s.name}! (${diveLog.length} of ${DIVELOG.length})`); SFX.clink(0.05); if (diveLog.length === DIVELOG.length) setTimeout(() => toast('Dive log complete! You saw everything in Raja Ampat.'), 3000); }
const near3 = (x, y, z, r) => Math.hypot(P.x - x, py + 0.6 - y, P.z - z) < r;

/* ---------- Sammelstücke in Raja Ampat ---------- */
const RA_ITEMS = [{id: 'pearl', name: 'Pearl from a giant clam', place: 'ra', x: clams[2].x, z: clams[2].z, y: clams[2].y + 0.15, hint: 'In Raja Ampat, a giant clam guards a pearl.'}, {id: 'cowrie', name: 'Tiger cowrie shell', place: 'ra', x: -24.2, z: -7.6, hint: 'In Raja Ampat, a spotted shell lies by the hammock.'}];
RA_ITEMS[1].y = hRA(RA_ITEMS[1].x, RA_ITEMS[1].z);
function raItemMesh(id) { const g = new THREE.Group(); if (id === 'pearl') { add(sph(0.07, 14), new THREE.MeshToonMaterial({color: '#fff6f0', emissive: '#ffe8f0', emissiveIntensity: 0.4, gradientMap: grad}), 0, 0.08, 0, g); } else { const s = add(sph(1, 14), texMat(canvasTex(64, 32, (c, w, h) => { c.fillStyle = '#e8d2a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a3a22'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(Math.random() * w, Math.random() * h * 0.8, 2 + Math.random() * 2, 0, 7); c.fill(); } })), 0, 0.06, 0, g); s.scale.set(0.12, 0.07, 0.08); } return g; }
RA_ITEMS.forEach((it, i) => {
  ITEMS.push(it); const g = new THREE.Group(); g.position.set(it.x, it.y, it.z); raG.add(g);
  const m = raItemMesh(it.id); m.scale.setScalar(1.6); g.add(m);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: sparkTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); sp.scale.setScalar(0.5); sp.position.y = 0.45; g.add(sp);
  Object.assign(it, {g, m, sp}); g.visible = !coll.found.includes(it.id);
  const x = [7.9, 14.2][i], z = 3.4, vg = new THREE.Group(); vg.position.set(x, 0, z); musG.add(vg);
  add(box(0.95, 0.95, 0.95), '#f6efe2', 0, 0.47, 0, vg); add(box(1.05, 0.08, 1.05), '#d9b46a', 0, 0.98, 0, vg);
  add(box(0.86, 0.8, 0.86), new THREE.MeshToonMaterial({color: '#e8f8ff', gradientMap: grad, transparent: true, opacity: 0.22, depthWrite: false}), 0, 1.42, 0, vg, false); add(box(0.92, 0.06, 0.92), '#d9b46a', 0, 1.85, 0, vg);
  const vm = raItemMesh(it.id); vm.position.y = 1.04; vm.scale.setScalar(1.8); vg.add(vm);
  const q = add(new THREE.PlaneGeometry(0.4, 0.4), new THREE.MeshBasicMaterial({map: canvasTex(64, 64, (c) => { c.fillStyle = '#c9b8a0'; c.font = '900 48px Fredoka, Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 32, 36); }), transparent: true}), 0, 1.35, 0, vg, false);
  const plate = add(new THREE.PlaneGeometry(0.85, 0.16), sign('???', 256, 48, '#f6efe2', '#3a2a20', 22), 0, 0.62, 0.48, vg, false);
  musCols.push({x0: x - 0.55, x1: x + 0.55, z0: z - 0.55, z1: z + 0.55}); VIT.push({it, g: vg, m: vm, q, plate});
});
refreshVitrines();

/* ---------- Yosi: Essen, Trinken, Tauchlogbuch ---------- */
const RA_MENU = [
  {id: 'coconut', icon: '🥥', name: 'Young coconut', desc: 'fresh coconut water with a straw', food: false},
  {id: 'mango', icon: '🥭', name: 'Mango juice', desc: 'sweet and cold', food: false},
  {id: 'pisang', icon: '🍌', name: 'Pisang goreng', desc: 'crispy fried banana', food: true},
  {id: 'ikan', icon: '🐟', name: 'Ikan bakar', desc: 'grilled fish with rice and sambal', food: true}
];
function serveRA(it) {
  yosiSay(['Siap! Coming right up.', 'Enak sekali, you will love it!', 'Terima kasih!', 'Fresh from the island!'][Math.floor(Math.random() * 4)]);
  setTimeout(() => {
    if (it.id === 'coconut') { const g = new THREE.Group(); const c = add(sph(0.13, 14), '#6fae4a', 0, 0.13, 0, g); c.scale.y = 1.1; add(cyl(0.06, 0.06, 0.02, 10), '#f6f4ee', 0, 0.27, 0, g, false); link([0.02, 0.2, 0], [0.06, 0.42, 0.02], 0.01, '#ff7aa8', g); holdItem('drink', it.id, g, 4); held.name = it.name; }
    else if (it.id === 'mango') { const d = makeDrink('lemonade'); d.liq.material = M('#ffb02a'); holdItem('drink', it.id, d.g, 4); held.name = it.name; const h0 = d.liq.scale.y; held.onUse = k => { d.liq.scale.y = Math.max(0.05, k) * h0; }; }
    else { const g = new THREE.Group(), bits = []; add(cyl(0.17, 0.15, 0.02, 18), it.id === 'ikan' ? '#5f9a4a' : '#ffffff', 0, 0, 0.05, g); if (it.id === 'pisang') for (let i = 0; i < 5; i++) { const b = add(box(0.1, 0.035, 0.05), '#d9a24a', -0.08 + (i % 3) * 0.08, 0.03 + Math.floor(i / 3) * 0.03, 0.03 + (i % 2) * 0.05, g, false); b.rotation.y = i; bits.push(b); } else { const f = add(sph(1, 10), '#a5662a', 0, 0.04, 0.05, g, false); f.scale.set(0.12, 0.035, 0.05); bits.push(f); const r = add(sph(0.06, 8), '#fffaf0', 0.06, 0.04, -0.02, g, false); bits.push(r); add(sph(0.025, 6), '#e2452a', -0.08, 0.03, -0.03, g, false); } holdItem('food', it.id, g, 4); held.name = it.name; held.onUse = k => { bits.forEach((b, i) => { b.visible = i < Math.ceil(bits.length * k); }); }; }
    SFX.clink(0.05); toast(`Here you go: ${it.name}! Press F for a bite or sip.`);
  }, 800);
}
XACT.yosi = { where: 'ra', label: () => yosiHome() ? 'visit Yosi\'s homestay' : 'Yosi\'s homestay (Yosi is out)', test: () => dist2(P.x, P.z, YOSI.x, YOSI.z + 1.4) < 1.5 && !swimming, run() {
  if (!yosiHome()) { toast('A sign says: "Back soon! Help yourself to the view. – Yosi"'); return; }
  openMenu({title: 'Yosi\'s Homestay', sub: 'Selamat datang! Food, drinks and your dive log.', sections: [
    {h: 'Food and drinks', items: RA_MENU.map(it => ({icon: it.icon, name: it.name, desc: it.desc, disabled: !!held && held.kind !== 'drink' && held.kind !== 'food', pick: () => serveRA(it)}))},
    {h: `Your dive log (${diveLog.length} of ${DIVELOG.length})`, items: DIVELOG.map(d => ({icon: diveLog.includes(d.id) ? '✅' : '❔', name: diveLog.includes(d.id) ? d.name : '???', desc: diveLog.includes(d.id) ? 'spotted!' : 'not seen yet', disabled: true}))}
  ]});
} };

/* =====================================================================
   SCHWIMMEN UND TAUCHEN
   ===================================================================== */
let swimming = false, swimDepth = 0, swimIn = false, uwNow = false;
const uwFog = new THREE.Fog(0x1e8fb0, 1.5, 34), uwBg = new THREE.Color(0x1e7fa0), UW_TINT = new THREE.Color('#5fd0e0'), UW_TINT2 = new THREE.Color('#1e4a6a');
const gear = new THREE.Group(); ch.head.add(gear); gear.visible = false;
{ add(box(0.5, 0.2, 0.12), new THREE.MeshToonMaterial({color: '#3a8fd6', gradientMap: grad, transparent: true, opacity: 0.55}), 0, -0.01, 0.57, gear, false); add(new THREE.TorusGeometry(0.62, 0.025, 6, 30), '#2b2b30', 0, 0.02, 0, gear, false).rotation.x = Math.PI / 2 - 0.05;
  link([0.42, -0.25, 0.3], [0.48, 0.5, 0.2], 0.03, '#ffd43b', gear); add(sph(0.04, 6), '#ffd43b', 0.48, 0.52, 0.2, gear, false); }
const tank = new THREE.Group(); ch.rig.add(tank); tank.visible = false;
{ add(cyl(0.12, 0.12, 0.55, 12), '#ffd43b', 0, 0.62, -0.36, tank); add(sph(0.12, 10), '#ffd43b', 0, 0.9, -0.36, tank, false); add(cyl(0.03, 0.03, 0.08, 6), '#2b2b30', 0, 1.0, -0.36, tank, false); }
const finsL = add(box(0.16, 0.02, 0.4), '#2f8fd6', 0, -0.25, 0.12, ch.legL, false), finsR = add(box(0.16, 0.02, 0.4), '#2f8fd6', 0, -0.25, 0.12, ch.legR, false); finsL.visible = finsR.visible = false;
function raSwimNow(fl) { return place === 'ra' && hRA(P.x, P.z) < -0.8 && !(onJetty(P.x, P.z) && py > 0.3) && py <= SURF + 0.06; }
let lastSplash = 0;
function swimStep(dt, busy) {
  if (!swimIn) { swimIn = true; if (held) { const n = held.name || 'that'; dropHeld(); toast(`You leave the ${String(n).toLowerCase()} on the beach and go swimming.`); } SFX.splash(0.12); for (let i = 0; i < 3; i++) raRipple(P.x, P.z, 0.8 + i * 0.3); }
  swimming = true; onGround = true; vy = 0;
  const up = (K.space ? 1 : 0) - ((K.run || K.dive) ? 1 : 0);
  if (!busy) py += up * 2.6 * dt;
  const floor = hRA(P.x, P.z) + 0.35; py = Math.min(SURF, Math.max(py, floor));
}
const raRings = Array.from({length: 6}, () => { const m = add(new THREE.RingGeometry(0.8, 1, 24), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false}), 0, -50, 0, raG, false); m.rotation.x = -Math.PI / 2; return {m, life: 0}; });
let raRingI = 0;
function raRipple(x, z, s = 1) { const r = raRings[raRingI++ % raRings.length]; r.life = 1; r.s = s; r.m.position.set(x, 0.03, z); }
function swimPose(dt) {
  const deep = py < SURF - 0.25, sp = Math.hypot(vel.x, vel.z), mv = Math.min(1, sp / 2);
  ch.rig.rotation.x = lerpA(ch.rig.rotation.x, deep ? 0.5 + mv * 0.9 : 0.6 * mv + 0.25, 0.15);
  const k = t * (4 + mv * 4);
  ch.legL.rotation.x = Math.sin(k * 1.6) * 0.45 - 0.15; ch.legR.rotation.x = -Math.sin(k * 1.6) * 0.45 - 0.15;
  if (deep) { ch.armL.rotation.set(-2.6 + Math.sin(k) * 0.6 * mv, 0, 0.6 + Math.cos(k) * 0.4 * mv); ch.armR.rotation.set(-2.6 + Math.sin(k) * 0.6 * mv, 0, -0.6 - Math.cos(k) * 0.4 * mv); }
  else { ch.armL.rotation.set(-1.4 + Math.sin(k) * 1.2 * mv, 0, 0.4); ch.armR.rotation.set(-1.4 - Math.sin(k) * 1.2 * mv, 0, -0.4); }
  ch.rig.position.y = deep ? 0 : Math.sin(t * 2) * 0.03;
  if (!deep && sp > 0.5 && t - lastSplash > 0.5) { lastSplash = t; raRipple(P.x, P.z, 0.5); }
}
function updateRaja(dt) {
  const night = 1 - smooth(0.15, 0.7, env.day);
  causticTex.offset.x = Math.sin(t * 0.3) * 0.05 + t * 0.01; causticTex.offset.y = Math.cos(t * 0.25) * 0.05;
  foam.material.opacity = 0.45 + 0.25 * Math.sin(t * 1.2); foam.scale.set(ISL.rx * (1 + Math.sin(t * 0.8) * 0.003), ISL.rz * (1 + Math.sin(t * 0.8) * 0.006), 1);
  raRings.forEach(r => { if (r.life <= 0) return; r.life -= dt * 0.9; const kk = 1 - r.life; r.m.scale.setScalar((0.2 + kk) * r.s); r.m.material.opacity = 0.6 * r.life; if (r.life <= 0) r.m.position.y = -50; });
  // Ausrüstung und Blasen
  const wet = swimming; gear.visible = tank.visible = finsL.visible = finsR.visible = wet;
  if (wet && py < SURF - 0.3 && Math.random() < dt * 5) { const b = raBubbles.find(x => x.life <= 0); if (b) { b.life = 2; b.m.position.set(P.x + (Math.random() - 0.5) * 0.2, py + 1.5, P.z + (Math.random() - 0.5) * 0.2); } }
  raBubbles.forEach(b => { if (b.life <= 0) return; b.life -= dt; b.m.position.y += dt * 1.4; b.m.position.x += Math.sin(t * 6 + b.life * 5) * dt * 0.1; if (b.m.position.y > -0.05) b.life = 0; if (b.life <= 0) b.m.position.y = -50; });
  if (wet && py < SURF - 0.3 && actx && Math.random() < dt * 0.9) SFX.bloop(0.02);
  // Anemonen, Muscheln, Fächer, Seegras
  anemones.forEach(a => { a.tents.forEach(tt => { tt.p.rotation.z = Math.sin(t * 1.4 + tt.a + a.ph) * 0.3; tt.p.rotation.x = Math.cos(t * 1.2 + tt.a) * 0.2; }); a.fish2.forEach((f, i) => { const aa = t * (1.2 + i * 0.3) + i * 3 + a.ph; f.position.set(Math.cos(aa) * 0.45, 0.6 + Math.sin(aa * 1.7) * 0.15, Math.sin(aa) * 0.45); f.rotation.y = -aa; }); if (near3(a.x, a.y + 0.5, a.z, 2.6)) logSpecies('clownfish'); });
  clams.forEach(c => { const open = near3(c.x, c.y, c.z, 1.6) ? 0.05 : 0.35 + Math.sin(t * 0.6 + c.ph) * 0.08; c.top.rotation.x = lerpA(c.top.rotation.x, -open, Math.min(1, dt * 3)); if (near3(c.x, c.y, c.z, 2.6)) logSpecies('clam'); });
  if (place === 'ra' && py < -0.5) { for (const f of fanBase) if (near3(f.x, f.y + 0.5, f.z, 2.4)) { logSpecies('seafan'); break; } for (const s of starList) if (near3(s[0] + 0.9, s[1], s[2] - 0.7, 2.2)) { logSpecies('seastar'); break; } }
  fanBase.forEach((f, i) => { ID.position.set(f.x, f.y, f.z); ID.scale.setScalar(f.s); ID.rotation.set(Math.sin(t * 0.9 + f.ph) * 0.12, f.ry, 0); ID.updateMatrix(); fanIM.setMatrixAt(i, ID.matrix); }); fanIM.instanceMatrix.needsUpdate = true;
  grassList.forEach(([x, h, z, a], i) => { ID.position.set(x, h + 0.4, z); ID.scale.set(1, 0.6 + (a % 1) * 0.6, 1); ID.rotation.set(Math.sin(t * 1.3 + a) * 0.2, a, Math.cos(t * 1.1 + a) * 0.15); ID.updateMatrix(); grassIM.setMatrixAt(i, ID.matrix); }); grassIM.instanceMatrix.needsUpdate = true;
  // Schwärme
  SCHOOLS.forEach(S => {
    const a = t * S.sp, cx = S.cx + Math.cos(a) * S.r, cz = S.cz + Math.sin(a) * S.r, dir = Math.atan2(Math.cos(a) * S.sp, -Math.sin(a) * S.sp);
    S.f.forEach((f, i) => {
      if (S.tornado) { const aa = t * 0.9 + f.ph * 3, rr = 1.2 + (i % 5) * 0.3; ID.position.set(S.cx + Math.cos(aa) * rr, S.y + (i / S.n) * 5, S.cz + Math.sin(aa) * rr); ID.rotation.set(0, -aa, 0); ID.scale.set(S.size * 4, S.size * 0.8, S.size * 0.8); }
      else { ID.position.set(cx + f.ox + Math.sin(t * 2 + f.ph) * 0.15, S.y + f.oy + Math.cos(t * 1.7 + f.ph) * 0.1, cz + f.oz); ID.rotation.set(0, dir, 0); ID.scale.set(S.size * 2, S.size, S.size * 0.6); }
      ID.updateMatrix(); S.im.setMatrixAt(i, ID.matrix);
    });
    S.im.instanceMatrix.needsUpdate = true;
    if (S.tornado && near3(S.cx, S.y + 2.5, S.cz, 6)) logSpecies('barracuda');
  });
  reefFish.forEach((f, i) => { const a = t * f.sp + f.ph; ID.position.set(f.hx + Math.cos(a) * f.r, f.hy + Math.sin(a * 1.3) * 0.2, f.hz + Math.sin(a) * f.r * 0.7); ID.rotation.set(0, -a + (f.sp > 0 ? 0 : Math.PI), 0); ID.scale.set(f.s * 1.6, f.s, f.s * 0.5); ID.updateMatrix(); reefIM.setMatrixAt(i, ID.matrix); }); reefIM.instanceMatrix.needsUpdate = true;
  // Mantas an der Putzerstation
  raMantas.forEach((m, i) => { const a = t * 0.18 + m.ph, x = MANTA_ST.x + Math.cos(a) * 4.5, z = MANTA_ST.z + Math.sin(a) * 3, y = -5.5 + i * 1.2 + Math.sin(a * 2) * 0.4; m.g.position.set(x, y, z); m.g.rotation.set(0, -Math.atan2(Math.cos(a) * 3, -Math.sin(a) * 4.5), Math.sin(a) * 0.2); m.wings.forEach((w, k) => { w.rotation.x = (k ? 1 : -1) * Math.sin(t * 1.4 + i) * 0.35; }); if (near3(x, y, z, 6)) logSpecies('manta'); });
  sharks.forEach(s => { s.a += dt * s.sp; const x = s.cx + Math.cos(s.a) * s.r, z = s.cz + Math.sin(s.a) * s.r * 0.5; s.g.position.set(x, s.y + Math.sin(s.a * 3) * 0.3, z); s.g.rotation.y = -Math.atan2(Math.cos(s.a) * s.r * 0.5, -Math.sin(s.a) * s.r); s.tail.rotation.y = Math.sin(t * 5) * 0.35; if (near3(x, s.y, z, 6)) logSpecies('shark'); });
  raTurtles.forEach(tu => { tu.a += dt * tu.sp; const x = tu.cx + Math.cos(tu.a) * tu.r, z = tu.cz + Math.sin(tu.a) * tu.r * 0.6, y = Math.max(hRA(x, z) + 1.2, -3.2) + Math.sin(t * 0.5) * 0.2; tu.g.position.set(x, y, z); tu.g.rotation.y = -Math.atan2(Math.cos(tu.a) * tu.r * 0.6, -Math.sin(tu.a) * tu.r); tu.fl.forEach(f => { f.p.rotation.x = f.sz * (f.front ? Math.sin(t * 1.6) * 0.5 : Math.sin(t * 1.6 + 1) * 0.2); }); if (near3(x, y, z, 4)) logSpecies('turtle'); });
  if (near3(wobbe.position.x, wobbe.position.y, wobbe.position.z, 3.5)) logSpecies('wobbegong');
  { const a = t * 0.07, x = 24 + Math.cos(a) * 6, z = 28 + Math.sin(a) * 4, y = -8 + Math.sin(t * 0.3) * 0.4; wrasse.position.set(x, y, z); wrasse.rotation.y = -Math.atan2(Math.cos(a) * 4, -Math.sin(a) * 6); if (near3(x, y, z, 5)) logSpecies('wrasse'); }
  dolphins.forEach((d, i) => { const a = t * 0.12 + d.ph, x = Math.cos(a) * 40, z = 40 + Math.sin(a) * 12, jump = Math.max(0, Math.sin(t * 1.6 + d.ph * 2)); d.g.position.set(x, -0.4 + jump * 1.6, z); d.g.rotation.set(0, -Math.atan2(Math.cos(a) * 12, -Math.sin(a) * 40), (Math.cos(t * 1.6 + d.ph * 2)) * 0.8 * (jump > 0 ? 1 : 0)); if (Math.hypot(P.x - x, P.z - z) < 14 && jump > 0.5) logSpecies('dolphin'); });
  godRays.forEach(g => { g.m.position.set(P.x + g.ox, -8, P.z - 3); g.m.material.opacity = uwNow ? 0.05 + 0.03 * Math.sin(t * 0.7 + g.ph) : 0; });
  // Vögel an Land
  bopT -= dt; if (bopT < 0) { bopDance = 3.5; bopT = 9 + Math.random() * 8; if (Math.hypot(P.x - BOP.x, P.z - BOP.z) < 14 && actx) { const n = actx.currentTime; for (let i = 0; i < 4; i++) osc('square', 1600 + i * 120, n + i * 0.15, 0.1, 0.04, bus.fx, 2200, 1500); } }
  if (bopDance > 0) { bopDance -= dt; bopB.rotation.z = Math.sin(t * 9) * 0.25; plumes.forEach((p, k) => { p.rotation.y = (k ? 1 : -1) * (0.6 + Math.sin(t * 14) * 0.25); }); bopB.position.y = Math.abs(Math.sin(t * 9)) * 0.05; } else { bopB.rotation.z = 0; plumes.forEach((p, k) => { p.rotation.y = (k ? 1 : -1) * 0.2; }); }
  if (Math.hypot(P.x - BOP.x, P.z - BOP.z) < 6 && !swimming) logSpecies('bop');
  cockatoos.forEach((c, i) => { c.rotation.y = Math.sin(t * 0.7 + i * 2) * 0.8; });
  { const a = t * 0.1, x = Math.cos(a) * 30, z = -14 + Math.sin(a) * 12; hornbill.position.set(x, 16 + Math.sin(a * 3) * 1.5, z); hornbill.rotation.y = -Math.atan2(Math.cos(a) * 12, -Math.sin(a) * 30) + Math.PI / 2; const fl2 = Math.sin(t * 5) * 0.45; hbWings[0].rotation.z = fl2; hbWings[1].rotation.z = -fl2; }
  if (actx && !uwNow && Math.random() < dt * 0.12) { const n = actx.currentTime, f0 = 900 + Math.random() * 900; osc('sine', f0, n, 0.25, 0.025, bus.amb, f0 * 1.4, f0 * 0.8); osc('sine', f0 * 1.2, n + 0.3, 0.2, 0.02, bus.amb, f0 * 1.6, f0); }
  if (actx && !uwNow && Math.random() < dt * 0.15) noiseHit(actx.currentTime, 'lowpass', 700, 0.5, 0.05 * Math.max(0.2, 1 - Math.abs(P.z) / 25), 1.6, bus.amb);
  RA_NPCS.forEach(n => updateNpc(n, dt)); updateRaExtras(dt);
  ITEMS.forEach((it, i) => { if (it.place !== 'ra' || !it.g.visible) return; it.m.rotation.y += dt * 1.2; it.m.position.y = 0.15 + Math.sin(t * 2 + i) * 0.06; it.sp.material.opacity = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7); });
}
function raUnderwater() {
  const uw = place === 'ra' && camera.position.y < 0;
  if (uw !== uwNow) { uwNow = uw; skyG.visible = !uw; scene.fog = uw ? uwFog : fog; scene.background = uw ? uwBg : null; }
  if (uw) { const d = Math.min(1, (-camera.position.y + 1.5) / 12); uwFog.color.setRGB(0.07 - d * 0.04, 0.46 - d * 0.2, 0.62 - d * 0.18); uwBg.copy(uwFog.color); uwFog.near = 0.5; uwFog.far = 26 - d * 9;
    // Licht unter Wasser: gedämpft und blaugrün, damit die bunten Korallen leuchten
    sun.intensity *= 0.55; hemi.intensity *= 0.75; hemi.color.lerp(UW_TINT, 0.55); hemi.groundColor.lerp(UW_TINT2, 0.5); }
}
const RA_DESTS = [['Jetty', 'the seaplane', RA_PARK.ex, RA_PARK.ez - 1.5], ['Homestay', 'Yosi\'s food and dive log', YOSI.x, YOSI.z + 1.6], ['Hammock', 'palm beach', -24, -5.6], ['Bird of paradise', 'jungle edge', BOP.x, BOP.z + 3.2], ['Reef', 'swim out and dive', -6, 6], ['Manta point', 'cleaning station', MANTA_ST.x, MANTA_ST.z]];

/* ---------- Flugrouten nach Raja Ampat ---------- */
Object.assign(ROUTES, {
  arriveRA: {place: 'ra', land: true, v0: 24, park: RA_PARK, water: true, pts: [
    [160, 34, 70], [115, 20, 44], [82, 8, 24], [62, 2, RA_PARK.z], [52, 0.25, RA_PARK.z], [42, 0, RA_PARK.z], [30, 0, RA_PARK.z], [RA_PARK.x + 0.01, 0, RA_PARK.z]],
    msgs: [[0.02, 'Raja Ampat! Look at those islands and the turquoise water!']]},
  depRA: {place: 'ra', land: false, card: '✈  Flying …', water: true, pts: [
    [RA_PARK.x, 0, RA_PARK.z], [30, 0, RA_PARK.z], [42, 0, RA_PARK.z], [52, 0.3, RA_PARK.z], [64, 3, 21], [84, 10, 27], [110, 22, 42], [140, 32, 62]],
    msgs: [[0.1, 'Sampai jumpa, Raja Ampat!']]},
  raRound: {place: 'ra', land: true, park: RA_PARK, water: true, pts: [
    [RA_PARK.x, 0, RA_PARK.z], [30, 0, RA_PARK.z], [42, 0, RA_PARK.z], [52, 0.3, RA_PARK.z], [64, 4, 22], [80, 12, 32], [68, 18, 56], [20, 20, 64], [-40, 20, 54], [-72, 22, 20], [-62, 24, -22], [-10, 26, -44], [40, 24, -32], [74, 16, 0], [86, 9, 20], [70, 3, RA_PARK.z], [56, 0.3, RA_PARK.z], [44, 0, RA_PARK.z], [30, 0, RA_PARK.z], [RA_PARK.x + 0.01, 0, RA_PARK.z]],
    msgs: [[0.2, 'The mushroom islands from above!'], [0.45, 'Jungle as far as you can see.'], [0.7, 'Can you spot the mantas below?']]}
});

/* ---------- Schwimmer für den Doppeldecker ---------- */
const floats = new THREE.Group(); pb.add(floats); floats.visible = false;
[-1, 1].forEach(sx => {
  const f = add(cyl(0.24, 0.2, 3.6, 14), '#f2e6d0', sx * 1.15, 0.24, 0.3, floats); f.rotation.x = Math.PI / 2;
  const n = add(new THREE.ConeGeometry(0.24, 0.6, 14), M('#d63a32'), sx * 1.15, 0.24, 2.4, floats); n.rotation.x = Math.PI / 2;
  [1.2, -0.6].forEach(z => link([sx * 1.15, 0.4, z], [sx * 0.35, 0.8, z], 0.035, '#3a2414', floats));
});
const planeWheels = []; pb.traverse(o => { const p = o.geometry && o.geometry.parameters; if (p && o.geometry.type === 'CylinderGeometry' && ((p.radiusTop === 0.34) || (p.radiusTop === 0.12 && Math.abs(o.position.z - 1.25) < 0.01) || (p.radiusTop === 0.1 && o.position.z < -2))) planeWheels.push(o); });
function planeGearFor(to) { floats.visible = to === 'ra'; planeWheels.forEach(w => { w.visible = to !== 'ra'; }); }

// Schluck oder Bissen zuletzt prüfen
{ const s = XACT.sip; delete XACT.sip; XACT.sip = s; }
