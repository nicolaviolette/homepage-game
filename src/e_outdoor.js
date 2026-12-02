
/* =====================================================================
   DRAUSSEN: Berghang, Kuhwiese, Gipfel, Nachbarschaft
   ===================================================================== */
const outG = new THREE.Group(); outG.visible = false; scene.add(outG);
const skyG = new THREE.Group(); skyG.visible = false; scene.add(skyG);
const colsOut = [];
const OB = {x0: -102.5, x1: 129.5, z0: -6.15, z1: 9.5};
const BARN = {x0: -21.5, x1: -12.5, z0: -6.1, z1: -0.3, cx: -17, h: 15 * Math.pow(11 / 52, 1.35)};
const MUS = {x: -86, z: -2.6, w: 16, d: 8, h: 9};
// Hannos Schweinehof: ebene Terrasse am Hang zwischen Kuhwiese und Gipfel
const FARM = {x0: -51.2, x1: -38, z0: -6.1, z1: 2.4, cx: -44.8}; FARM.h = 15 * Math.pow((-6 - FARM.cx) / 52, 1.35);
const VALLEY = -28, POND = {x: 12.5, z: -2.4, rx: 3.4, rz: 2.3}, BARX = 68, AIR = {x0: 84, x1: 131, rz: 5.6};
const flatZone = (x, cx, w) => smooth(w, w + 4, Math.abs(x - cx));
const flatRange = (x, a, b) => smooth(0, 4, Math.max(a - x, x - b));
const pondR = (x, z) => Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz);
function hAt(x, z) {
  let h = 0;
  const l = Math.max(0, -6 - Math.max(x, -60));
  h += Math.pow(l / 52, 1.35) * 15;
  h += 3.5 * Math.exp(-((x + 57) ** 2 + (z - 2) ** 2) / 30);
  const n = Math.sin(x * 0.23 + 1.3) * Math.cos(z * 0.31) * 0.35 + Math.sin(x * 0.07 - z * 0.11) * 0.5;
  h += n * Math.min(flatZone(x, 0, 7), flatZone(x, 24, 6.5), flatZone(x, 37, 6.5), flatZone(x, 50, 6.5), flatZone(x, POND.x, 5), flatZone(x, BARX, 6.5), flatRange(x, AIR.x0, AIR.x1), flatRange(x, -101, -71));
  if (x < -60) h += (MUS.h - h) * smooth(-60.5, -73, x);
  const bm = 1 - smooth(0, 2.2, Math.max(BARN.x0 - x, x - BARN.x1, BARN.z0 - z, z - BARN.z1)); h += (BARN.h - h) * bm;
  // vorne läuft der Hang sanft zur Terrasse aus, damit der Weg die Sicht auf den Hof nicht verdeckt
  const fm = (1 - smooth(0, 2.4, Math.max(FARM.x0 - x, x - FARM.x1, FARM.z0 - z))) * (1 - smooth(0, 6.5, z - FARM.z1)); h += (FARM.h - h) * fm;
  const pr = pondR(x, z); if (pr < 1.05) h -= 0.8 * Math.max(0, 1 - pr * pr);
  // Der Hang fällt hinter den Hütten ins Tal ab, vorne und rechts hinter dem Flugplatz ebenso
  const back = Math.max(0, -z - 5.6), front = Math.max(0, z - 10.5), right = Math.max(0, x - 132), left = Math.max(0, -x - 104);
  const fall = 1 - Math.exp(-(Math.pow(back / 9, 1.6) + Math.pow(front / 10, 1.6) + Math.pow(right / 8, 1.6) + Math.pow(left / 12, 1.6)));
  h += (VALLEY + Math.sin(x * 0.05) * 1.5 + Math.cos(z * 0.04 + x * 0.02) * 1.2 - h) * fall;
  return h;
}
const pathZ = x => x < -4 ? lerpA(3 + Math.sin(x * 0.09) * 1.4, 4.2, smooth(-60, -72, x)) : 3.4;

// Gelände mit Farben
// Feines Raster am spielbaren Streifen, grob im Tal
const segMap = (parts) => { const out = []; parts.forEach(([a, b, n], k) => { for (let i = k ? 1 : 0; i <= n; i++) out.push(a + (b - a) * i / n); }); return out; };
const XS = segMap([[-110, -80, 8], [-80, 140, 220], [140, 175, 8]]), ZS = segMap([[-120, -14, 36], [-14, 13, 54], [13, 50, 14]]);
const tg = new THREE.PlaneGeometry(1, 1, XS.length - 1, ZS.length - 1); tg.rotateX(-Math.PI / 2);
const tPos = tg.attributes.position, tH = new Float32Array(tPos.count), tCol = new Float32Array(tPos.count * 3);
for (let i = 0; i < tPos.count; i++) { const x = XS[i % XS.length], z = ZS[Math.floor(i / XS.length)], h = hAt(x, z); tPos.setXYZ(i, x, h, z); tH[i] = h; }
tg.setAttribute('color', new THREE.BufferAttribute(tCol, 3)); tg.computeVertexNormals();
const SEASON_GRASS = {spring: ['#7cc25a', '#62a848'], summer: ['#6fa24a', '#5b8f3e'], autumn: ['#a9a24a', '#9a7d3e'], winter: ['#eef2f8', '#dde5ef']};
const farMat = M('#4f8a3e').clone();
function colorTerrain() {
  const [g1, g2] = SEASON_GRASS[season].map(hx), w = season === 'winter';
  const cVal = hx(w ? '#e4eaf2' : season === 'autumn' ? '#8f8a40' : '#4f8a3e'), cDry = hx('#9aa556'), cRock = hx('#8d877d'), cSnow = hx('#eef2f8'), cPath = w ? hx('#d4cdc2') : hx('#b89a6a');
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i), z = tPos.getZ(i), h = tH[i];
    let c = mixc(g1, g2, 0.5 + 0.5 * Math.sin(x * 0.3 + z * 0.7) * Math.cos(z * 0.23));
    const sl = Math.hypot(hAt(x + 0.5, z) - hAt(x - 0.5, z), hAt(x, z + 0.5) - hAt(x, z - 0.5));
    if (!w) { c = mixc(c, cDry, smooth(8, 14, h) * 0.6); c = mixc(c, cRock, smooth(12, 19, h) * 0.8); c = mixc(c, cSnow, smooth(17, 24, h)); c = mixc(c, cRock, smooth(1.1, 1.8, sl) * 0.55); c = mixc(c, cVal, smooth(-14, -24, h) * 0.5); }
    else c = mixc(c, cRock, Math.max(smooth(15, 22, h) * 0.35, smooth(1.3, 2, sl) * 0.4));
    if (x > -98 && x < AIR.x0 + 2) c = mixc(c, cPath, 1 - smooth(0.9, 1.7, Math.abs(z - pathZ(x))));
    if (pondR(x, z) < 1.25) c = mixc(c, w ? hx('#c9d3dc') : hx('#8a7a5a'), 1 - smooth(0.95, 1.25, pondR(x, z)));
    if (x > AIR.x0 - 6 && x < AIR.x1 + 1 && z > -3 && z < AIR.rz + 3.2) c = mixc(c, w ? hx('#d9d6cf') : hx('#a3ad6a'), 0.35);
    if ((Math.abs(x) < 1.1 || Math.abs(x - 24) < 1.1 || Math.abs(x - 37) < 1.1 || Math.abs(x - 50) < 1.1 || Math.abs(x - BARX) < 1.4) && z > -0.8 && z < 3.4) c = mixc(c, cPath, 0.9);
    tCol.set(c.map(v => v / 255), i * 3);
  }
  tg.attributes.color.needsUpdate = true;
  farMat.color.set(w ? '#e4eaf2' : season === 'autumn' ? '#8f8a40' : season === 'spring' ? '#5f9a44' : '#4f8a3e');
}
colorTerrain();
const terrain = new THREE.Mesh(tg, new THREE.MeshToonMaterial({vertexColors: true, gradientMap: grad})); terrain.receiveShadow = true; outG.add(terrain);

// Himmel, Sterne, Sonne, Mond, Wolken
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: {top: {value: new THREE.Color()}, mid: {value: new THREE.Color()}, hor: {value: new THREE.Color()}},
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 hor; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h < 0.0 ? hor : (h < 0.22 ? mix(hor, mid, h / 0.22) : mix(mid, top, min(1.0, (h - 0.22) / 0.6))); gl_FragColor = vec4(c, 1.0); }'
});
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), skyMat); skyDome.renderOrder = -1; skyG.add(skyDome);
const starPos = [];
for (let i = 0; i < 600; i++) { const a = Math.random() * Math.PI * 2, e = Math.acos(0.05 + Math.random() * 0.93), r = 400; starPos.push(r * Math.sin(e) * Math.cos(a), r * Math.cos(e), r * Math.sin(e) * Math.sin(a)); }
const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
const starMat = new THREE.PointsMaterial({color: 0xffffff, size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false});
const starPoints = new THREE.Points(starGeo, starMat); skyG.add(starPoints);
const sunDisc = add(sph(12, 20), new THREE.MeshBasicMaterial({color: 0xfff2c8, fog: false}), 0, 100, -300, skyG, false);
const moonDisc = add(sph(8, 20), new THREE.MeshBasicMaterial({color: 0xf4efd8, fog: false}), 0, 100, -300, skyG, false);
const cloudMat = new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad});
const clouds = [];
for (let i = 0; i < 9; i++) {
  const g = new THREE.Group(), n = 4 + Math.floor(rnd() * 3);
  for (let j = 0; j < n; j++) add(sph(1, 12), cloudMat, (j - n / 2) * 4 + rnd() * 2, rnd() * 1.5, rnd() * 2, g, false).scale.set(4 + rnd() * 3, 2 + rnd() * 1.2, 3 + rnd() * 2);
  g.position.set(-170 + i * 40 + rnd() * 20, 48 + rnd() * 25, -70 - rnd() * 90); skyG.add(g); clouds.push(g);
}
// Berge in der Ferne
const mtnMat = M('#7a8ea6'), snowMat = M('#f4f7fb');
const MB = VALLEY - 4;
const peak = (x, z, h, r, ry = rnd() * 3) => { add(new THREE.ConeGeometry(r, h, 7), mtnMat, x, h / 2 + MB, z, outG, false).rotation.y = ry; add(new THREE.ConeGeometry(r * 0.39, h * 0.37, 7), snowMat, x, h + MB - h * 0.185 + 0.4, z, outG, false).rotation.y = ry; };
for (let i = 0; i < 19; i++) peak(-300 + i * 35 + rnd() * 15, -170 - rnd() * 100, 80 + rnd() * 80, 42 + rnd() * 30);
[[-230, -70], [-210, -120], [250, -90], [270, -30], [-240, 40], [280, 60]].forEach(([x, z]) => peak(x, z, 95 + rnd() * 40, 55));
for (let i = 0; i < 9; i++) peak(-260 + i * 65 + rnd() * 20, 190 + rnd() * 80, 70 + rnd() * 60, 45 + rnd() * 25);
const farG = add(new THREE.PlaneGeometry(1400, 1100), farMat, 0, VALLEY - 0.6, 0, outG, false); farG.rotation.x = -Math.PI / 2; farG.receiveShadow = false;

// Tannen und Felsen
const CONES = [[1.6, 1.8, 1.5], [1.25, 1.6, 2.5], [0.85, 1.4, 3.4]];
const trunkGeo = cyl(0.18, 0.25, 1.2, 8), coneGeos = CONES.map(([r, h, y]) => [new THREE.ConeGeometry(r, h, 9), y]);
const capGeos = CONES.map(([r, h, y]) => [new THREE.ConeGeometry(r * 0.62, h * 0.56, 9), y + h / 2 - h * 0.28]);
const SNOWCAPS = [], ROOF_SNOW = [];
const TREES = [], HUTS = [], dummyF = new THREE.Object3D();
function pine(x, z, s = 1, collide = true) {
  TREES.push({x, z, s});
  const g = new THREE.Group(); g.position.set(x, hAt(x, z) - 0.1, z); g.scale.setScalar(s); g.rotation.y = rnd() * 6; outG.add(g);
  add(trunkGeo, '#5a3a22', 0, 0.6, 0, g);
  const col = rnd() < 0.5 ? '#2f6b45' : '#3a7a4c';
  coneGeos.forEach(([geo, y]) => add(geo, col, 0, y, 0, g));
  capGeos.forEach(([geo, y]) => { const c = add(geo, snowMat, 0, y + 0.02, 0, g, false); c.visible = false; SNOWCAPS.push(c); });
  if (collide) colsOut.push({x, z, r: 0.5 * s});
}
// Wald am Hang und im Tal als Instanzen, damit es flüssig bleibt
const FOREST = [];
for (let i = 0; i < 150; i++) { const x = -100 + rnd() * 260, z = -9 - Math.pow(rnd(), 0.8) * 100; if (x > 4 && x < 22 && z > -30 && rnd() < 0.6) continue; FOREST.push([x, z, 1 + rnd() * 1.1]); }
for (let i = 0; i < 70; i++) { const x = -100 + rnd() * 260, z = 11.5 + rnd() * 34; if (Math.abs(x) < 6 && z < 16) continue; FOREST.push([x, z, 0.9 + rnd() * 0.9]); }
for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 6 + rnd() * 14; FOREST.push([-40 + Math.cos(a) * r * 1.8, -78 + Math.sin(a) * r, 1 + rnd()]); }
const forestIM = [[trunkGeo, 0.6, '#5a3a22']].concat(coneGeos.map(([g, y]) => [g, y, null])).map(([geo, y, col]) => {
  const im = new THREE.InstancedMesh(geo, new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), FOREST.length);
  FOREST.forEach(([x, z, s], i) => { dummyF.position.set(x, hAt(x, z) - 0.1 + y * s, z); dummyF.scale.setScalar(s); dummyF.rotation.set(0, i, 0); dummyF.updateMatrix(); im.setMatrixAt(i, dummyF.matrix); im.setColorAt(i, new THREE.Color(col || (i % 3 ? '#2f6b45' : '#3a7a4c'))); });
  im.castShadow = false; im.receiveShadow = false; outG.add(im); return im;
});
const forestCaps = capGeos.map(([geo, y]) => {
  const im = new THREE.InstancedMesh(geo, snowMat, FOREST.length);
  FOREST.forEach(([x, z, s], i) => { dummyF.position.set(x, hAt(x, z) - 0.08 + y * s, z); dummyF.scale.setScalar(s); dummyF.rotation.set(0, i, 0); dummyF.updateMatrix(); im.setMatrixAt(i, dummyF.matrix); });
  im.visible = false; outG.add(im); SNOWCAPS.push(im); return im;
});
// Dorf und See unten im Tal
const lakeMat = new THREE.MeshToonMaterial({color: '#6fb6d6', gradientMap: grad});
const lake = add(new THREE.CircleGeometry(1, 40), lakeMat, 30, VALLEY + 0.9, -82, outG, false); lake.rotation.x = -Math.PI / 2; lake.scale.set(26, 11, 1);
[[-14, -66], [-8, -70], [-3, -64], [-18, -74], [4, -71], [-10, -79], [9, -63]].forEach(([x, z], i) => {
  const y = hAt(x, z), c = ['#c0392b', '#2f5f9a', '#8a63c9', '#d9a52f'][i % 4];
  add(box(2.6, 1.8, 2.2), '#c9a27a', x, y + 0.9, z, outG, false); const r = add(new THREE.ConeGeometry(2.1, 1.3, 4), '#5a3a26', x, y + 2.45, z, outG, false); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.85);
  add(box(0.5, 0.5, 0.05), c, x, y + 1.1, z + 1.12, outG, false);
});
add(box(1.6, 6, 1.6), '#efe6d6', -6, hAt(-6, -75) + 3, -75, outG, false); add(new THREE.ConeGeometry(1.2, 3.2, 4), '#3f6b8a', -6, hAt(-6, -75) + 7.6, -75, outG, false).rotation.y = Math.PI / 4;
[[-8.5, -5.2], [-11, 7.6], [8.2, -5.3], [12, 7.8], [17.4, -4.9], [-35.5, 8.6], [43.5, -5.3], [31, 7.8], [58.5, -3], [58, 6], [-52, -3.5], [77.5, -4.6], [80.5, 7.4], [60.8, 7.8]].forEach(([x, z]) => pine(x, z, 1 + rnd() * 0.3));
const rockGeo = new THREE.DodecahedronGeometry(1, 0);
[[-49, 6.5, 0.8], [-54, -2.5, 1.1], [-40, 7.5, 0.6], [6.5, 8.2, 0.5], [-60, 4, 0.9]].forEach(([x, z, s]) => { add(rockGeo, '#8d877d', x, hAt(x, z) + s * 0.3, z, outG).scale.set(s, s * 0.7, s); colsOut.push({x, z, r: s * 0.9}); });

// Hütten
const winMat = new THREE.MeshBasicMaterial({color: 0x9fc3d9});
const lampOut = new THREE.MeshToonMaterial({color: '#ffd89a', emissive: '#ffae50', emissiveIntensity: 0.5, gradientMap: grad});
const outLights = [];
function sign(text, w = 256, h = 64, bg = '#f2e6d0', fg = '#3a2a20', size = 30) {
  return new THREE.MeshBasicMaterial({map: canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(60,35,15,.5)'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4); g.fillStyle = fg; g.font = `800 ${size}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2); })});
}
function chalet(o) {
  const g = new THREE.Group(); g.position.set(o.x, o.y || 0, o.z); outG.add(g);
  const Wd = o.w, Dd = o.d, H1 = 3.0, E = 0.3 + H1, RHh = Dd * 0.42, R = E + RHh, th = Math.atan2(RHh, Dd / 2), ov = 0.8;
  add(box(Wd + 0.25, 0.5, Dd + 0.25), stoneMat, 0, 0.05, 0, g);
  add(box(Wd + 0.35, 7, Dd + 0.35), texMat(texFrom(stoneCanvas, (Wd + 0.35) / 2, 3.5)), 0, -3.35, 0, g);
  [-1, 1].forEach(sx => { const b = add(box(0.3, 7, 0.3), '#4a2f1c', sx * (Wd / 2 - 0.6), -4.2, -Dd / 2 - 0.4, g); b.rotation.x = 0.25; });
  const wm = new THREE.Mesh(box(Wd, H1, Dd), [logMat(Dd, H1), logMat(Dd, H1), edge, edge, logMat(Wd, H1), logMat(Wd, H1)]);
  wm.position.set(0, 0.3 + H1 / 2, 0); wm.castShadow = wm.receiveShadow = true; g.add(wm);
  [-1, 1].forEach(sx => {
    const sh = new THREE.Shape(); sh.moveTo(-Dd / 2, 0); sh.lineTo(Dd / 2, 0); sh.lineTo(0, RHh); sh.closePath();
    const gm = add(new THREE.ShapeGeometry(sh), texMat(texFrom(boardCanvas, 1 / 1.6, 1 / 2.5), {side: THREE.DoubleSide}), sx * Wd / 2, E, 0, g); gm.rotation.y = Math.PI / 2;
    add(box(0.06, 0.7, 0.6), winMat, sx * (Wd / 2 + 0.02), E + RHh * 0.4, 0, g, false);
  });
  const Ls = (Dd / 2 + ov) / Math.cos(th), shM = texMat(texFrom(shingleCanvas, (Wd + 1.6) / 1.4, Ls / 1.4));
  [-1, 1].forEach(sz => {
    const r = add(box(Wd + 1.6, 0.25, Ls), shM, 0, R - (Dd / 2 + ov) / 2 * Math.tan(th) + 0.16, sz * (Dd / 2 + ov) / 2, g);
    r.rotation.x = sz * th;
    const sn = add(box(Wd + 1.5, 0.1, Ls - 0.1), snowMat, 0, r.position.y + Math.cos(th) * 0.16, r.position.z + sz * Math.sin(th) * 0.16, g, false);
    sn.rotation.x = sz * th; sn.visible = false; ROOF_SNOW.push(sn);
  });
  add(box(Wd + 1.7, 0.2, 0.34), '#2e1e14', 0, R + 0.2, 0, g);
  if (o.chimney) add(box(0.7, 1.6, 0.7), stoneMat, o.chimney, R - 0.2, -Dd / 4, g);
  const fz = Dd / 2, dx = o.doorX || 0;
  add(box(1.1, 2.05, 0.12), '#3e2716', dx, 0.3 + 1.02, fz + 0.03, g);
  add(box(1.3, 0.14, 0.18), '#2e1e14', dx, 2.42, fz + 0.06, g);
  add(box(0.28, 0.28, 0.02), winMat, dx, 1.85, fz + 0.1, g, false);
  add(sph(0.05, 8), '#d9b46a', dx + 0.38, 1.3, fz + 0.12, g, false);
  add(box(1.7, 0.16, 0.9), '#6b4528', dx, 0.08, fz + 0.45, g);
  [-1, 1].forEach(sx => {
    const wx = dx + sx * Math.min(Wd / 2 - 1.2, 2.4);
    add(box(1.0, 0.95, 0.06), winMat, wx, 1.95, fz + 0.04, g, false);
    add(box(1.14, 0.1, 0.12), '#2e1e14', wx, 2.45, fz + 0.07, g); add(box(1.14, 0.1, 0.12), '#2e1e14', wx, 1.45, fz + 0.07, g);
    add(box(0.05, 0.95, 0.08), '#2e1e14', wx, 1.95, fz + 0.08, g, false);
    [-1, 1].forEach(s2 => add(box(0.48, 1.05, 0.06), o.shutter, wx + s2 * 0.78, 1.95, fz + 0.06, g));
    add(box(1.2, 0.24, 0.3), '#6b4528', wx, 1.32, fz + 0.2, g);
    for (let k = 0; k < 5; k++) { add(sph(0.11, 8), k % 2 ? '#e23b3b' : '#f05a5a', wx - 0.44 + k * 0.22, 1.52, fz + 0.22, g); add(sph(0.09, 8), '#3f7f3a', wx - 0.36 + k * 0.18, 1.45, fz + 0.32, g, false); }
  });
  add(box(0.3, 0.38, 0.3), lampOut, dx + 0.95, 2.3, fz + 0.2, g, false);
  add(box(0.36, 0.05, 0.36), '#2b2b2e', dx + 0.95, 2.51, fz + 0.2, g, false);
  const l = new THREE.PointLight(0xffc27a, 0.6, 9, 2); l.position.set(o.x + dx + 0.95, 2.2 + (o.y || 0), o.z + fz + 0.8); outG.add(l); outLights.push(l);
  if (o.name) add(new THREE.PlaneGeometry(1.5, 0.38), sign(o.name), dx, 2.85, fz + 0.04, g, false);
  colsOut.push({x0: o.x - Wd / 2 - 0.2, x1: o.x + Wd / 2 + 0.2, z0: o.z - Dd / 2 - 0.2, z1: o.z + Dd / 2 + 0.15});
  HUTS.push({name: o.name, x: o.x, z: o.z, w: o.w, d: o.d, col: o.shutter});
  return {door: {x: o.x + dx, z: o.z + fz}, chimneyTop: o.chimney ? new THREE.Vector3(o.x + o.chimney, R + 0.7 + (o.y || 0), o.z - Dd / 4) : null};
}
const myHut = chalet({x: 0, z: -4.2, w: 9, d: 7, shutter: '#3f8f5a', name: 'My Hut', chimney: -3});
const toniHut = chalet({x: 24, z: -3.6, w: 7, d: 6, shutter: '#2f5f9a', name: 'Toni', chimney: 2});
const milaHut = chalet({x: 37, z: -3.6, w: 7, d: 6, shutter: '#8a63c9', name: 'Sarah', chimney: -2});
const jonasHut = chalet({x: 50, z: -3.6, w: 7, d: 6, shutter: '#d9a52f', name: 'Jonas', chimney: 2});
// Bank vor meiner Hütte
function bench(x, z, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, hAt(x, z), z); g.rotation.y = ry; outG.add(g);
  add(box(1.6, 0.08, 0.45), '#7a4c2c', 0, 0.45, 0, g); add(box(1.6, 0.4, 0.06), '#7a4c2c', 0, 0.75, -0.2, g);
  [-0.7, 0.7].forEach(dx => add(box(0.08, 0.45, 0.4), '#5e3c22', dx, 0.22, 0, g));
  return g;
}
bench(-2.6, 0.0); colsOut.push({x0: -3.45, x1: -1.75, z0: -0.3, z1: 0.3});
bench(26.2, -0.15); colsOut.push({x0: 25.35, x1: 27.05, z0: -0.45, z1: 0.15});
// Wegweiser
const post = new THREE.Group(); post.position.set(5.6, hAt(5.6, 5.9), 5.9); outG.add(post);
add(cyl(0.08, 0.08, 2.3, 8), '#5e3c22', 0, 1.15, 0, post);
add(box(1.5, 0.36, 0.06), sign('← Summit', 256, 64, '#f2e6d0', '#3a2a20', 32), -0.55, 1.95, 0.05, post, false);
add(box(1.5, 0.36, 0.06), sign('Neighbours →', 256, 64, '#f2e6d0', '#3a2a20', 30), 0.55, 1.5, 0.05, post, false);
colsOut.push({x: 5.6, z: 5.9, r: 0.2});
// Gipfelkreuz und Bank
const sx0 = -58.5, sz0 = 1.2, sy0 = hAt(sx0, sz0);
add(box(0.2, 3.2, 0.2), '#4a2f1c', sx0, sy0 + 1.6, sz0, outG); add(box(1.5, 0.2, 0.2), '#4a2f1c', sx0, sy0 + 2.4, sz0, outG);
add(box(0.3, 0.25, 0.2), '#2e1e14', sx0, sy0 + 1.0, sz0 + 0.15, outG);
colsOut.push({x: sx0, z: sz0, r: 0.3});
bench(-55.5, 5.3); colsOut.push({x0: -56.35, x1: -54.65, z0: 5.0, z1: 5.6});

// Kuhwiese mit Zaun
const MW = {x0: -37, x1: -21.6, z0: -5.9, z1: 0.6};
const fencePts = [];
for (let x = MW.x0; x <= MW.x1 + 0.01; x += (MW.x1 - MW.x0) / 8) fencePts.push([x, MW.z1]);
const backFence = []; for (let x = MW.x0; x <= MW.x1 + 0.01; x += (MW.x1 - MW.x0) / 8) backFence.push([x, MW.z0]);
const fenceLine = (pts) => pts.forEach(([x, z], i) => {
  const y = hAt(x, z); add(cyl(0.06, 0.07, 1.1, 6), '#7a5a3a', x, y + 0.5, z, outG);
  if (i) { const [x2, z2] = pts[i - 1], y2 = hAt(x2, z2); [0.45, 0.85].forEach(hh => link([x2, y2 + hh, z2], [x, y + hh, z], 0.035, '#8a6a48', outG)); }
});
fenceLine(fencePts); fenceLine(backFence);
{ const p = []; for (let z = MW.z1; z >= MW.z0 - 0.01; z -= (MW.z1 - MW.z0) / 4) p.push([MW.x0, z]); fenceLine(p); fenceLine([[MW.x1, MW.z1], [MW.x1 + 0.1, BARN.z1]]); }
colsOut.push({x0: MW.x0, x1: MW.x1, z0: MW.z1 - 0.12, z1: MW.z1 + 0.12}, {x0: MW.x0 - 0.12, x1: MW.x0 + 0.12, z0: MW.z0 - 1, z1: MW.z1}, {x0: MW.x0, x1: MW.x1, z0: MW.z0 - 0.12, z1: MW.z0 + 0.12}, {x0: MW.x1 - 0.12, x1: MW.x1 + 0.2, z0: BARN.z1 - 0.2, z1: MW.z1});
// Blumen
const FL = 380;
const stemIM = new THREE.InstancedMesh(cyl(0.012, 0.012, 0.28, 4), M('#4f8f3a'), FL);
const headIM = new THREE.InstancedMesh(sph(0.075, 6), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), FL);
{
  const dummy = new THREE.Object3D(), fcols = ['#ffffff', '#ffd43b', '#7b5cd6', '#ff7aa8', '#3b6fd6', '#ffffff', '#ff9f43'];
  for (let i = 0; i < FL; i++) {
    let x, z;
    if (i < 260) { x = MW.x0 + 0.5 + rnd() * (MW.x1 - MW.x0 - 1); z = MW.z0 + 0.4 + rnd() * (MW.z1 - MW.z0 - 0.8); }
    else { x = -55 + rnd() * 95; z = 5.2 + rnd() * 4; if (Math.abs(z - pathZ(x)) < 1.8) z += 2.4; }
    const y = hAt(x, z), s = 0.7 + rnd() * 0.6;
    dummy.position.set(x, y + 0.14 * s, z); dummy.scale.set(s, s, s); dummy.updateMatrix(); stemIM.setMatrixAt(i, dummy.matrix);
    dummy.position.y = y + 0.3 * s; dummy.updateMatrix(); headIM.setMatrixAt(i, dummy.matrix);
    headIM.setColorAt(i, new THREE.Color(fcols[i % fcols.length]));
  }
  if (headIM.instanceColor) headIM.instanceColor.needsUpdate = true;
}
outG.add(stemIM); outG.add(headIM);
// Bienen
const bees = [];
const beeBody = sph(0.07, 10), wingGeo = new THREE.PlaneGeometry(0.09, 0.06);
const wingMat = new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false});
[[-30, -1.2], [-24, -3.5], [-23.5, -0.8], [-33, -4.6], [-27, -0.2], [18.8, 2.2], [-12, 6.4], [-25.5, -5.2]].forEach(([cx, cz], i) => {
  const g = new THREE.Group(); outG.add(g);
  add(beeBody, '#f5c518', 0, 0, 0, g, false).scale.set(1, 0.85, 1.35);
  [-0.03, 0.03].forEach(zz => add(new THREE.TorusGeometry(0.064, 0.013, 6, 14), '#222', 0, 0, zz, g, false));
  const wl = add(wingGeo, wingMat, 0.05, 0.07, 0, g, false), wr = add(wingGeo, wingMat, -0.05, 0.07, 0, g, false);
  bees.push({g, wl, wr, cx, cz, cy: hAt(cx, cz), ph: i * 1.7, r: 0.8 + (i % 3) * 0.45, w: 0.9 + (i % 4) * 0.2});
});
// Kühe (Fleckvieh: rotbraun gefleckt mit weißem Kopf)
const cowCanvas = canvasOnly(256, 128, (g, w, h) => {
  g.fillStyle = '#f8f3ea'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#a5532f';
  [[30, 40, 26, 22], [48, 62, 20, 18], [110, 70, 34, 26], [135, 50, 22, 20], [190, 35, 24, 18], [215, 80, 30, 24], [80, 100, 18, 12], [170, 105, 20, 12], [250, 50, 14, 16], [6, 50, 14, 16]]
    .forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0.5, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(120,55,25,.25)'; [[110, 70, 20, 14], [215, 80, 16, 12], [30, 40, 14, 12]].forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0.5, 0, 7); g.fill(); });
});
const cowMat = texMat(texFrom(cowCanvas));
const cowWhite = '#f8f3ea', cowBrown = '#a5532f';
function makeCow(x, z, name) {
  const g = new THREE.Group(); outG.add(g);
  // Rumpf: ein einziger glatter, tonnenförmiger Körper
  const bodyProf = [[0, -0.95], [0.24, -0.93], [0.37, -0.86], [0.45, -0.68], [0.48, -0.35], [0.48, 0.2], [0.46, 0.5], [0.4, 0.74], [0.28, 0.9], [0, 0.96]].map(p => new THREE.Vector2(p[0], p[1]));
  const body = add(new THREE.LatheGeometry(bodyProf, 32), cowMat, 0, 1.02, 0, g); body.rotation.x = Math.PI / 2; body.scale.set(0.92, 1, 1.06);
  add(sph(1, 14), '#f3b6b0', 0, 0.6, -0.38, g, false).scale.set(0.12, 0.08, 0.11);
  const neck = add(cyl(0.24, 0.3, 0.42, 16), cowMat, 0, 1.2, 0.86, g); neck.rotation.x = 1.05;
  // Beine mit Knie und Hufen
  const legs = [[0.27, 0.5], [-0.27, 0.5], [0.27, -0.55], [-0.27, -0.55]].map(([lx, lz], i) => {
    const p = new THREE.Group(); p.position.set(lx, 0.78, lz); g.add(p);
    add(cyl(0.11, 0.085, 0.4, 10), i < 2 ? cowWhite : cowMat, 0, -0.18, 0, p);
    add(sph(0.075, 8), cowWhite, 0, -0.4, 0, p);
    add(cyl(0.065, 0.065, 0.3, 8), cowWhite, 0, -0.55, 0, p);
    add(cyl(0.07, 0.085, 0.09, 8), '#3a2c28', 0, -0.73, 0.01, p);
    return p;
  });
  // Kopf
  const head = new THREE.Group(); head.position.set(0, 1.3, 0.98); g.add(head);
  add(sph(1, 18), cowWhite, 0, 0.02, 0.12, head).scale.set(0.28, 0.28, 0.3);
  add(sph(1, 16), '#f6ead8', 0, -0.15, 0.33, head).scale.set(0.22, 0.2, 0.25);
  add(sph(1, 14), '#ec9e9b', 0, -0.2, 0.52, head).scale.set(0.17, 0.11, 0.07);
  add(arc(0.05, 0.01), '#6b3a32', 0, -0.29, 0.5, head, false).rotation.set(0.3, 0, Math.PI);
  add(sph(0.07, 10), cowBrown, 0, 0.27, 0.18, head);
  [1, -1].forEach(sx => {
    add(sph(1, 8), '#8a3b34', sx * 0.07, -0.19, 0.58, head, false).scale.set(0.025, 0.035, 0.015);
    const e = new THREE.Group(); e.position.set(sx * 0.16, 0.06, 0.34); e.rotation.y = sx * 0.45; head.add(e);
    add(sph(1, 12), '#1e1a18', 0, 0, 0, e, false).scale.set(0.055, 0.065, 0.03);
    add(sph(0.02, 6), white, 0.015, 0.025, 0.022, e, false);
    add(sph(0.009, 6), white, -0.018, -0.02, 0.025, e, false);
    add(box(0.05, 0.012, 0.01), '#1e1a18', sx * 0.045, 0.06, 0.005, e, false).rotation.z = sx * 0.6;
    const ck = add(sph(1, 8), '#f5b3ad', sx * 0.2, -0.08, 0.3, head, false); ck.scale.set(0.05, 0.03, 0.02); ck.rotation.y = sx * 0.6;
    add(sph(1, 10), cowBrown, sx * 0.13, 0.08, 0.31, head, false).scale.set(0.09, 0.09, 0.04);
    const horn = new THREE.Group(); horn.position.set(sx * 0.17, 0.22, 0.06); horn.rotation.z = -sx * 0.9; head.add(horn);
    add(cyl(0.035, 0.03, 0.1, 8), '#efe4cc', 0, 0.05, 0, horn);
    const tip = add(new THREE.ConeGeometry(0.03, 0.09, 8), '#cbbd9c', 0, 0.14, 0.02, horn); tip.rotation.x = 0.5;
    const ear = new THREE.Group(); ear.position.set(sx * 0.29, 0.06, 0.02); ear.rotation.z = -sx * 0.25; head.add(ear);
    add(sph(1, 10), cowBrown, sx * 0.08, 0, 0, ear).scale.set(0.13, 0.055, 0.08);
    add(sph(1, 10), '#f3b6b0', sx * 0.085, 0, 0.03, ear, false).scale.set(0.09, 0.035, 0.045);
  });
  // Glocke am Lederband
  add(new THREE.TorusGeometry(0.26, 0.03, 6, 18), '#7a4c2c', 0, -0.1, -0.06, head).rotation.x = Math.PI / 2 - 0.35;
  add(cyl(0.06, 0.1, 0.14, 10), '#d9b46a', 0, -0.33, 0.12, head);
  // Schwanz mit Quaste
  link([0, 1.3, -0.92], [0, 0.62, -1.02], 0.025, cowWhite, g); add(sph(1, 8), cowBrown, 0, 0.56, -1.03, g).scale.set(0.06, 0.1, 0.06);
  return {g, head, legs, x, z, yaw: rnd() * 6, state: 'graze', t: 2 + rnd() * 4, tx: x, tz: z, name, mooT: 3 + rnd() * 10, bellT: 0, phase: rnd() * 6};
}
const cows = [makeCow(-31, -3, 'Berta'), makeCow(-25, -2.2, 'Lotte'), makeCow(-28, -4.6, 'Resi')];

// Rauch aus dem Kamin
const smokeMat = new THREE.MeshBasicMaterial({color: 0xdddddd, transparent: true, opacity: 0.5, depthWrite: false});
const smoke = Array.from({length: 7}, (_, i) => ({m: add(sph(0.35, 10), smokeMat.clone(), 0, -50, 0, outG, false), t: i / 7}));
// Regen draußen
const RN = 900, rainPos = new Float32Array(RN * 6);
for (let i = 0; i < RN; i++) { const x = Math.random() * 44 - 22, y = Math.random() * 22, z = Math.random() * 34 - 22; rainPos.set([x, y, z, x - 0.05, y - 0.6, z], i * 6); }
const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rainLines = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({color: 0xcfe0ff, transparent: true, opacity: 0}));
rainLines.frustumCulled = false; skyG.add(rainLines);

/* ---------- Fahrrad draußen ---------- */
const outBike = bike.clone(); outBike.rotation.set(0, 0, 0); outBike.visible = false; outG.add(outBike);
const outWheels = []; outBike.traverse(o => { if (o.name === 'wheel') outWheels.push(o); });
const parkB = {x: 3.3, z: 0.3, yaw: Math.PI / 2};
function placeOutBike() { outBike.visible = true; outBike.position.set(parkB.x, hAt(parkB.x, parkB.z), parkB.z); outBike.rotation.set(0.07, parkB.yaw - Math.PI / 2, 0); }

/* ---------- Nachbarn ---------- */
const NPCS = [];
const mkCan = g => { add(cyl(0.1, 0.11, 0.2, 12), '#6f97b0', 0, 0, 0, g); link([0, 0.02, 0.08], [0, 0.1, 0.3], 0.02, '#6f97b0', g); add(new THREE.TorusGeometry(0.07, 0.015, 6, 12), '#6f97b0', 0, 0.1, -0.08, g); };
const mkAxe = g => { add(cyl(0.022, 0.022, 0.75, 6), '#8a5a36', 0, 0, 0.3, g).rotation.x = Math.PI / 2; add(box(0.04, 0.16, 0.14), '#9aa3ad', 0, 0.06, 0.62, g); };
const mkLetter = g => { add(box(0.28, 0.2, 0.01), '#fffaf0', 0, 0, 0, g, false); };
const mkBrush = g => { link([0, 0, 0], [0, 0.05, 0.35], 0.012, '#8a5a36', g); add(sph(0.03, 6), '#8a63c9', 0, 0.05, 0.37, g, false); };
const mkSpatula = g => { link([0, 0, 0], [0, 0.05, 0.4], 0.014, '#2b2b2b', g); add(box(0.1, 0.012, 0.13), '#9aa3ad', 0, 0.05, 0.46, g, false); };
function makeNpc(cfg) {
  const ch = buildChar(cfg.look), g = new THREE.Group(); g.rotation.order = 'YXZ'; g.add(ch.root); (cfg.group || outG).add(g);
  const props = {};
  (cfg.props || []).forEach(([name, build, pos]) => { const p = new THREE.Group(); ch.armR.add(p); p.position.set(...pos); build(p); p.visible = false; props[name] = p; });
  if (cfg.guitar) {
    const gt = new THREE.Group(); ch.rig.add(gt); gt.position.set(0.05, 0.6, 0.42); gt.rotation.set(0.1, 0, 0.85);
    add(sph(1, 16), '#b5713a', 0, -0.12, 0, gt).scale.set(0.2, 0.22, 0.07); add(sph(1, 16), '#b5713a', 0, 0.1, 0, gt).scale.set(0.15, 0.15, 0.07);
    add(cyl(0.05, 0.05, 0.01, 12), '#2b1a10', 0, 0, 0.07, gt, false).rotation.x = Math.PI / 2;
    add(box(0.06, 0.5, 0.03), '#3a2414', 0, 0.45, 0.02, gt); add(box(0.09, 0.1, 0.04), '#3a2414', 0, 0.72, 0.02, gt);
    gt.visible = false; props.guitar = gt;
  }
  const n = Object.assign({ch, g, props, x: cfg.yard.x, z: cfg.yard.z, yaw: 0, act: null, state: 'idle', t: 1 + Math.random() * 2, path: [], inside: false, talkT: 0, greeted: false, talks: 0, phase: 0, blink: 3, jogI: 0, strumT: 0}, cfg);
  n.props = props; (cfg.list || NPCS).push(n); return n;
}
const SEASON_LINE = {spring: 'Can you smell the blossoms?', summer: 'Perfect weather for the summit!', autumn: 'So windy today, leaves everywhere!', winter: 'Fancy a snowball fight?'};
const genLines = () => [riding ? 'Nice gravel bike! Riding up to the summit?' : 'Have you been up to the summit yet?', raining ? (season === 'winter' ? 'Look at all that snow!' : 'With this rain I will head inside soon.') : (env.el < -6 ? 'Look at the stars!' : 'What a day!'), SEASON_LINE[season]];

// Toni: Garten, Holz hacken, Post, Bank
add(box(2.4, 0.35, 1.2), '#6b4528', 18.8, 0.175, 2.2, outG); add(box(2.25, 0.04, 1.05), '#4a3020', 18.8, 0.36, 2.2, outG, false);
for (let i = 0; i < 10; i++) { const x = 17.85 + (i % 5) * 0.47, z = 1.9 + Math.floor(i / 5) * 0.55; add(sph(0.13, 8), i % 2 ? '#4f9a3a' : '#5fae4a', x, 0.45, z, outG); if (i % 2) add(new THREE.ConeGeometry(0.05, 0.12, 6), '#ff8a2a', x, 0.4, z + 0.1, outG, false); }
colsOut.push({x0: 17.55, x1: 20.05, z0: 1.55, z1: 2.85});
for (let i = 0; i < 12; i++) { const l = add(cyl(0.12, 0.12, 0.9, 10), i % 2 ? '#8a5a36' : '#7a4c2c', 30.5, 0.13 + Math.floor(i / 4) * 0.24, -4.6 + (i % 4) * 0.25, outG); l.rotation.z = Math.PI / 2; }
colsOut.push({x0: 29.9, x1: 31.1, z0: -4.8, z1: -3.6});
add(cyl(0.34, 0.38, 0.5, 14), '#7a5a3a', 29.6, 0.25, -1.45, outG); add(cyl(0.3, 0.3, 0.02, 14), '#c9a36a', 29.6, 0.51, -1.45, outG, false);
colsOut.push({x: 29.6, z: -1.45, r: 0.4});
add(cyl(0.05, 0.05, 1.1, 6), '#5e3c22', 21.4, 0.55, 5.35, outG); add(box(0.45, 0.32, 0.6), '#c0392b', 21.4, 1.2, 5.35, outG);
colsOut.push({x: 21.4, z: 5.35, r: 0.3});
makeNpc({
  name: 'Toni', look: LOOK_TONI, hut: toniHut, yard: {x: 24, z: 1.7}, voice: [420, 260],
  props: [['can', mkCan, [0, -0.3, 0.12]], ['axe', mkAxe, [0, -0.25, 0]], ['letter', mkLetter, [0.1, -0.28, 0.12]]],
  acts: [
    {id: 'garden', x: 18.8, z: 1.1, yaw: 0, dur: [9, 13], prop: 'can', anim: 'water'},
    {id: 'bench', x: 26.2, z: 0.05, yaw: 0, dur: [9, 14], anim: 'sit'},
    {id: 'chop', x: 29.6, z: -2.15, yaw: 0, dur: [7, 10], prop: 'axe', anim: 'chop', via: [[29.0, 1.0]]},
    {id: 'mail', x: 21.4, z: 4.6, yaw: 0, dur: [5, 7], prop: 'letter', anim: 'read'},
    {id: 'view', x: 15.5, z: 6.6, yaw: 0.2, dur: [5, 8], anim: 'view'},
    {id: 'inside', x: 24, z: 0.05, yaw: Math.PI, dur: [10, 18], inside: true}
  ],
  greet: h => h < 5 ? 'Still awake too?' : h < 11 ? 'Good morning!' : h < 17 ? 'Moin!' : h < 22 ? 'Good evening!' : 'Late, isn\'t it?',
  intro: 'I am Toni, your neighbour.',
  lines: {
    garden: ['The carrots are doing great this year.', 'Watering is my meditation.'],
    chop: ['Chopping wood warms you twice!', 'I still need one more pile for the winter.'],
    bench: ['Lovely view today, right?', 'Just sitting and looking.'],
    mail: ['A letter from my grandma!', 'Just adverts again …'],
    view: ['You can see all the way down the valley.', 'Gorgeous up here, isn\'t it?']
  },
  general: () => genLines().concat(['Hanno up the slope has the happiest pigs in the Alps.', 'The cows are called Berta, Lotte and Resi.', 'There is always such cosy music at your place.', 'Is Sarah painting the mountains again?', 'Rosa\'s Kaiserschmarrn is the best in the valley.', 'The chickens lay the best eggs when you feed them.'])
});

// Sarah: Hühner, Staffelei, Yoga, Hängematte
const paintCanvas = canvasOnly(128, 96, (g, w, h) => {
  g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, 60); gr.addColorStop(0, '#9fc8ef'); gr.addColorStop(1, '#f6d6c6'); g.fillStyle = gr; g.fillRect(6, 6, w - 12, 60);
  g.fillStyle = '#7b6ab0'; g.beginPath(); g.moveTo(6, 66); g.lineTo(40, 22); g.lineTo(66, 50); g.lineTo(92, 18); g.lineTo(122, 66); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(34, 30); g.lineTo(40, 22); g.lineTo(46, 30); g.fill(); g.beginPath(); g.moveTo(86, 26); g.lineTo(92, 18); g.lineTo(98, 26); g.fill();
  g.fillStyle = '#6fa24a'; g.fillRect(6, 66, w - 12, h - 72); g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(100, 20, 6, 0, 7); g.fill();
});
const easel = new THREE.Group(); easel.position.set(33.6, 0, 1.0); outG.add(easel);
link([-0.35, 0, 0.15], [0, 1.85, -0.05], 0.025, '#8a5a36', easel); link([0.35, 0, 0.15], [0, 1.85, -0.05], 0.025, '#8a5a36', easel); link([0, 0, -0.45], [0, 1.7, -0.08], 0.025, '#8a5a36', easel);
add(box(0.9, 0.04, 0.1), '#8a5a36', 0, 0.95, 0.1, easel);
const cnv = new THREE.Mesh(box(0.95, 0.72, 0.03), [M('#fffaf0'), M('#fffaf0'), M('#fffaf0'), M('#fffaf0'), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(paintCanvas)}), M('#fffaf0')]);
cnv.position.set(0, 1.34, 0.08); cnv.rotation.x = -0.1; cnv.castShadow = true; easel.add(cnv);
colsOut.push({x: 33.6, z: 1.0, r: 0.5});
add(box(0.75, 0.02, 1.8), '#b38fd9', 40.3, 0.012, 1.9, outG, false);
[41.6, 45.4].forEach(x => { add(cyl(0.08, 0.1, 1.4, 8), '#6b4528', x, 0.7, -2.6, outG); colsOut.push({x, z: -2.6, r: 0.15}); });
const hamCanvas = canvasOnly(64, 64, (g, w, h) => { const c = ['#e0b45a', '#d9652f', '#f2e6d0', '#3f8f6a']; for (let i = 0; i < 8; i++) { g.fillStyle = c[i % 4]; g.fillRect(i * 8, 0, 8, h); } });
add(sph(1, 20), texMat(texFrom(hamCanvas, 1, 1)), 43.5, 0.82, -2.6, outG).scale.set(1.35, 0.12, 0.42);
link([41.6, 1.3, -2.6], [42.2, 0.9, -2.6], 0.012, '#e8d8b0', outG); link([45.4, 1.3, -2.6], [44.8, 0.9, -2.6], 0.012, '#e8d8b0', outG);
colsOut.push({x0: 42, x1: 45, z0: -3.0, z1: -2.2});
makeNpc({
  name: 'Sarah', look: LOOK_MILA, hut: milaHut, yard: {x: 37, z: 1.7}, voice: [620, 320],
  props: [['brush', mkBrush, [0, -0.28, 0.06]], ['bowl', g => { add(cyl(0.15, 0.09, 0.09, 12), '#d9a52f', 0, 0, 0.12, g); add(cyl(0.13, 0.13, 0.02, 12), '#e8c35a', 0, 0.04, 0.12, g, false); }, [0, -0.3, 0.06]]],
  acts: [
    {id: 'hens', x: -9.4, z: -0.95, yaw: Math.PI, dur: [10, 14], prop: 'bowl', anim: 'feed', via: [[20, 4.6], [5, 4.2], [-6, 0.6]]},
    {id: 'eggs', x: -5.85, z: -4.05, yaw: -Math.PI / 2, dur: [7, 10], anim: 'wipe', via: [[20, 4.6], [5, 4.2], [-5.4, 0.2], [-5.6, -2.6]]},
    {id: 'hens2', x: -11.0, z: -0.95, yaw: Math.PI, dur: [9, 12], prop: 'bowl', anim: 'feed', via: [[20, 4.6], [5, 4.2], [-8, 0.6]]},
    {id: 'paint', x: 33.6, z: 1.8, yaw: Math.PI, dur: [10, 15], prop: 'brush', anim: 'paint'},
    {id: 'yoga', x: 40.3, z: 1.9, yaw: 0, dur: [10, 14], anim: 'yoga'},
    {id: 'hammock', x: 44.4, z: -2.6, yaw: Math.PI / 2, dur: [12, 18], anim: 'hammock', via: [[41.5, 0.8]]},
    {id: 'view', x: 35, z: 6.8, yaw: 0, dur: [5, 8], anim: 'view'},
    {id: 'inside', x: 37, z: 0.05, yaw: Math.PI, dur: [10, 16], inside: true}
  ],
  greet: h => h < 11 ? 'Good morning, sunshine!' : h < 18 ? 'Hi there!' : 'Lovely evening, isn\'t it?',
  intro: 'I am Sarah, I live next to Toni. And I look after the chickens!',
  lines: {
    hens: ['Tock tock tock! Breakfast, ladies!', 'Gisela, leave some for the others!', 'Happy chickens lay the best eggs.'],
    hens2: ['Trudi always comes last. She is a thinker.', 'Gustav, you are a rooster, not a bodyguard!'],
    eggs: ['Four eggs today! Rosa will bake a cake.', 'Still warm! Want one?', 'Shhh, Elsa is still sitting on hers.'],
    paint: ['I am painting the mountains. Not easy, they are so big!', 'Blue or purple for the sky? I will take both.'],
    yoga: ['Don\'t forget to breathe …', 'Tree pose is my favourite.'],
    hammock: ['Shhh … I am chilling.', 'Just five more minutes …'],
    view: ['The light is perfect for painting right now.', 'I could look at the mountains forever.']
  },
  general: () => genLines().concat(['My chickens are Gisela, Hilde, Trudi, Elsa, Paula and Gustav the rooster.', 'I check on the chickens every few hours. They are like family.', 'If you find eggs in the nest box, take them! Rosa buys them for her strudel.', 'I bet Jonas is about to grill again.', 'Come along to yoga some time!', 'Mochi is shy at first, but she loves cuddles.', 'Have you tried sliding on the frozen pond in winter?'])
});

// Jonas: Grill, Gitarre, Joggen
const grill = new THREE.Group(); grill.position.set(46.9, 0, 1.0); outG.add(grill);
add(new THREE.SphereGeometry(0.38, 18, 9, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M('#1e1e22'), 0, 0.85, 0, grill);
add(cyl(0.38, 0.38, 0.015, 18), '#8a8a8a', 0, 0.85, 0, grill, false);
[[-0.12, 0], [0, 0.08], [0.12, -0.05]].forEach(([x, z]) => add(cyl(0.035, 0.035, 0.26, 8), '#a5442a', x, 0.88, z, grill, false).rotation.z = Math.PI / 2);
[0, 2.1, 4.2].forEach(a => link([Math.sin(a) * 0.3, 0.6, Math.cos(a) * 0.3], [Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4], 0.02, '#1e1e22', grill));
const lid = add(new THREE.SphereGeometry(0.38, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), M('#1e1e22'), 0, 0.85, -0.38, grill); lid.rotation.x = -1.2;
colsOut.push({x: 46.9, z: 1.0, r: 0.45});
const grillSmoke = Array.from({length: 5}, (_, i) => ({m: add(sph(0.18, 8), smokeMat.clone(), 0, -50, 0, outG, false), t: i / 5}));
bench(52.4, -0.15); colsOut.push({x0: 51.55, x1: 53.25, z0: -0.45, z1: 0.15});
makeNpc({
  name: 'Jonas', look: LOOK_JONAS, hut: jonasHut, yard: {x: 50, z: 1.7}, voice: [330, 220], guitar: true,
  props: [['spatula', mkSpatula, [0, -0.28, 0.06]]],
  acts: [
    {id: 'grill', x: 46.9, z: 0.25, yaw: 0, dur: [10, 14], prop: 'spatula', anim: 'grill'},
    {id: 'guitar', x: 52.4, z: -0.05, yaw: 0, dur: [12, 18], prop: 'guitar', anim: 'guitar'},
    {id: 'jog', x: 47, z: 4.6, yaw: 0, dur: [14, 20], anim: 'jog', jog: [[47, 4.6], [55.5, 4.6], [55.5, 7.8], [47, 7.8]]},
    {id: 'inside', x: 50, z: 0.05, yaw: Math.PI, dur: [10, 16], inside: true}
  ],
  greet: h => h < 11 ? 'Morning! Up already?' : h < 18 ? 'Hey you!' : 'Day is done!',
  intro: 'I am Jonas. Hungry? I am grilling soon.',
  lines: {
    grill: ['The sausages are almost ready!', 'You can grill in any season.'],
    guitar: ['Request a song!', 'Still practising that one chord …'],
    jog: ['No time, interval training!', 'Two more laps!']
  },
  general: () => genLines().concat(['Little Fiete beat me in a race. Twice.', 'Fancy a bike ride to the summit?', 'The cows already know me.', 'Toni taught me how to chop wood.', 'Biscuit keeps losing his bone. Have you seen it?', 'I want to fly the biplane one day!'])
});

/* ---------- Jahreszeiten draußen ---------- */
const leafGeo = sph(1, 6), dummyS = new THREE.Object3D();
const LEAF_COLS = ['#d9652f', '#e8a33a', '#b8452a', '#c98a2a', '#8a5a2a'], PETAL_COLS = ['#ffd1dc', '#ffffff', '#ffb3c6', '#fff0f5'];
function groundScatter(n, cols, sc) {
  const im = new THREE.InstancedMesh(leafGeo, new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), n);
  for (let i = 0; i < n; i++) {
    const x = -60 + rnd() * 185, z = -6 + rnd() * 15.4;
    dummyS.position.set(x, hAt(x, z) + 0.03, z); dummyS.rotation.set(0, rnd() * 6, 0); dummyS.scale.set(sc[0] * (0.8 + rnd() * 0.5), 0.012, sc[1] * (0.8 + rnd() * 0.5)); dummyS.updateMatrix();
    im.setMatrixAt(i, dummyS.matrix); im.setColorAt(i, new THREE.Color(cols[i % cols.length]));
  }
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.visible = false; outG.add(im); return im;
}
const groundLeaves = groundScatter(560, LEAF_COLS, [0.12, 0.08]), groundPetals = groundScatter(260, PETAL_COLS, [0.06, 0.05]);
const FLY_N = 80, flyers = new THREE.InstancedMesh(leafGeo, new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad}), FLY_N);
flyers.frustumCulled = false; flyers.visible = false; skyG.add(flyers);
const fly = Array.from({length: FLY_N}, () => ({x: 0, y: -50, z: 0, ph: Math.random() * 6, sp: 0.5 + Math.random()}));
const SN = 900, snowPos = new Float32Array(SN * 3);
for (let i = 0; i < SN; i++) snowPos.set([Math.random() * 44 - 22, Math.random() * 22, Math.random() * 34 - 22], i * 3);
const snowGeo = new THREE.BufferGeometry(); snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
const snowPts = new THREE.Points(snowGeo, new THREE.PointsMaterial({color: 0xffffff, size: 0.13, transparent: true, opacity: 0, depthWrite: false}));
snowPts.frustumCulled = false; skyG.add(snowPts);
// Schneekugeln und Schneemänner
const stacks = [], SB_R = [0.45, 0.33, 0.24], SB_Y = [0.38, 1.02, 1.52];
function addBall(st) {
  const k = st.balls.length; st.balls.push(add(sph(SB_R[k], 20), snowMat, 0, SB_Y[k], 0, st.g));
  if (k === 2) {
    [-0.08, 0.08].forEach(x => add(sph(0.035, 8), '#1e1a18', x, 1.6, 0.2, st.g, false));
    add(new THREE.ConeGeometry(0.035, 0.22, 8), '#ff8a2a', 0, 1.52, 0.33, st.g, false).rotation.x = Math.PI / 2;
    [0, 1, 2].forEach(i => add(sph(0.03, 8), '#1e1a18', 0, 1.2 - i * 0.13, 0.31 - i * 0.01, st.g, false));
    add(new THREE.TorusGeometry(0.22, 0.05, 8, 20), '#c0392b', 0, 1.3, 0, st.g).rotation.x = Math.PI / 2;
    [-1, 1].forEach(sx => link([sx * 0.28, 1.08, 0], [sx * 0.72, 1.4, 0.05], 0.025, '#6b4528', st.g));
    add(cyl(0.25, 0.25, 0.03, 16), '#1e1a18', 0, 1.73, 0, st.g); add(cyl(0.15, 0.16, 0.22, 16), '#1e1a18', 0, 1.85, 0, st.g);
    toast('A snowman! How cute.');
  } else toast(k === 0 ? 'A snowball! Roll another one and put it on top.' : 'One more small ball for the head!');
}
function newStack(x, z) {
  const g = new THREE.Group(); g.position.set(x, hAt(x, z), z); outG.add(g);
  const st = {x, z, g, balls: []}; stacks.push(st); addBall(st);
  if (stacks.length > 8) { const old = stacks.shift(); outG.remove(old.g); }
}
function clearStacks() { stacks.forEach(st => outG.remove(st.g)); stacks.length = 0; }
const nearStack = () => stacks.find(st => Math.hypot(P.x - st.x, P.z - st.z) < 1.5);

