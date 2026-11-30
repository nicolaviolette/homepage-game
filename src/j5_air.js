
/* =====================================================================
   FLUGPLATZ mit Doppeldecker und Rundflug
   ===================================================================== */
const airG = new THREE.Group(); outG.add(airG);
const RW = {x0: 88, x1: 131, z: AIR.rz, w: 4.2};
const rwY = hAt(110, RW.z) + 0.03;
add(box(RW.x1 - RW.x0, 0.06, RW.w), '#5c5f66', (RW.x0 + RW.x1) / 2, rwY, RW.z, airG, false).receiveShadow = true;
for (let x = RW.x0 + 6; x < RW.x1 - 4; x += 3) add(box(1.6, 0.01, 0.16), '#f2f0e8', x, rwY + 0.035, RW.z, airG, false);
[RW.x0 + 1, RW.x1 - 1].forEach(x => { for (let k = -3; k <= 3; k++) if (k) add(box(1.4, 0.01, 0.2), '#f2f0e8', x, rwY + 0.035, RW.z + k * 0.5, airG, false); });
const edgeMat = new THREE.MeshToonMaterial({color: '#fff2a0', emissive: '#ffd040', emissiveIntensity: 0.2, gradientMap: grad});
const endMat = new THREE.MeshToonMaterial({color: '#ff6a5a', emissive: '#ff3020', emissiveIntensity: 0.2, gradientMap: grad});
for (let x = RW.x0; x <= RW.x1; x += 4) [-1, 1].forEach(s => add(sph(0.08, 8), x >= RW.x1 - 1 ? endMat : edgeMat, x, rwY + 0.09, RW.z + s * (RW.w / 2 + 0.15), airG, false));
// Absperrpfosten an der Kante
for (let z = RW.z - 2.4; z <= RW.z + 2.4; z += 0.8) { add(cyl(0.05, 0.05, 0.45, 8), '#f2f0e8', RW.x1 + 0.7, rwY + 0.22, z, airG, false); add(cyl(0.052, 0.052, 0.12, 8), '#e2452a', RW.x1 + 0.7, rwY + 0.3, z, airG, false); }
// Hangar mit rundem Dach
{
  const hx = 95, hz = -3.0, hw = 9, hd = 5.4, g = new THREE.Group(); g.position.set(hx, hAt(hx, hz), hz); airG.add(g);
  const corr = texMat(texFrom(canvasOnly(64, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#c9ccd2' : '#b0b4bc'; c.fillRect(i * 8, 0, 8, h); } }), 10, 2));
  add(box(hw + 0.4, 7, hd + 0.4), texMat(texFrom(stoneCanvas, 5, 3.5)), 0, -3.48, 0, g);
  const roof = add(new THREE.CylinderGeometry(hw / 2, hw / 2, hd, 24, 1, true, -Math.PI / 2, Math.PI), corr, 0, 0, 0, g); roof.rotation.x = -Math.PI / 2; roof.material.side = THREE.DoubleSide; roof.scale.set(1, 1, 0.75);
  const sh = new THREE.Shape(); sh.absarc(0, 0, hw / 2, 0, Math.PI, false); sh.lineTo(-hw / 2, 0);
  const back = add(new THREE.ShapeGeometry(sh), M('#b0b4bc'), 0, 0, -hd / 2, g); back.scale.y = 0.75;
  add(box(hw, 0.04, hd), '#6a6e76', 0, 0.02, 0, g, false);
  const front = new THREE.Shape(); front.moveTo(-hw / 2, 0); front.lineTo(-2.9, 0); front.lineTo(-2.9, 3.4); front.lineTo(2.9, 3.4); front.lineTo(2.9, 0); front.lineTo(hw / 2, 0); front.absarc(0, 0, hw / 2, 0, Math.PI, false);
  const fr = add(new THREE.ShapeGeometry(front), M('#c9ccd2').clone(), 0, 0, hd / 2, g); fr.scale.y = 0.75; fr.material.side = THREE.DoubleSide;
  add(new THREE.PlaneGeometry(5.8, 2.6), M('#2b2b30'), 0, 1.3, -hd / 2 + 0.1, g, false);
  add(box(0.25, 2.55, 0.12), '#e2452a', -2.95, 1.27, hd / 2 + 0.05, g); add(box(0.25, 2.55, 0.12), '#e2452a', 2.95, 1.27, hd / 2 + 0.05, g);
  add(box(6.2, 0.2, 0.2), '#e2452a', 0, 2.6, hd / 2 + 0.05, g);
  add(new THREE.PlaneGeometry(3.6, 0.55), sign('SUMMIT AIRFIELD', 512, 84, '#e2452a', '#ffffff', 46), 0, 3.0, hd / 2 + 0.03, g, false);
  colsOut.push({x0: hx - hw / 2, x1: hx + hw / 2, z0: hz - hd / 2, z1: hz + hd / 2});
}
// Tower
{
  const x = 104.5, z = -3.6, y = hAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); airG.add(g);
  add(box(8, 7, 3), texMat(texFrom(stoneCanvas, 4, 3.5)), 0, -3.5, -0.2, g);
  add(box(2.2, 3.6, 2.2), '#f2f0e8', 0, 1.8, 0, g); add(box(1.0, 1.9, 0.08), '#5a3a22', 0, 0.95, 1.12, g);
  add(box(2.9, 1.3, 2.9), new THREE.MeshToonMaterial({color: '#9fd0ea', gradientMap: grad, transparent: true, opacity: 0.6}), 0, 4.25, 0, g, false);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => add(box(0.1, 1.3, 0.1), '#2b2b30', sx * 1.42, 4.25, sz * 1.42, g));
  add(box(3.2, 0.2, 3.2), '#e2452a', 0, 5.0, 0, g); add(cyl(0.03, 0.03, 1.4, 6), '#2b2b30', 0.8, 5.8, 0.6, g, false);
  const beacon = add(sph(0.16, 10), new THREE.MeshBasicMaterial({color: 0x55ff88}), 0, 5.25, 0, g, false); g.userData.beacon = beacon;
  colsOut.push({x0: x - 1.2, x1: x + 1.2, z0: z - 1.2, z1: z + 1.2}); var towerBeacon = beacon;
}
// Windsack
const wsock = new THREE.Group(); { const x = 117, z = 1.4; wsock.position.set(x, hAt(x, z) + 3.1, z); airG.add(wsock); add(cyl(0.05, 0.06, 3.2, 8), '#e2452a', x, hAt(x, z) + 1.6, z, airG); colsOut.push({x, z, r: 0.15}); }
const sockTex = canvasTex(64, 32, (g, w, h) => { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#ff6a2a'; g.fillRect(i * 13, 0, 13, h); } });
const sock = add(new THREE.CylinderGeometry(0.28, 0.12, 1.4, 12, 1, true), new THREE.MeshToonMaterial({map: sockTex, gradientMap: grad, side: THREE.DoubleSide}), 0.75, 0, 0, wsock, false); sock.rotation.z = Math.PI / 2;
// Abflugtafel und Tanksäule
{
  const tex = canvasTex(512, 300, (g, w, h) => {
    g.fillStyle = '#1e2430'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.font = '800 40px Fredoka, Nunito, sans-serif'; g.fillText('DEPARTURES', 24, 52);
    g.font = '700 30px Nunito, sans-serif';
    [['Scenic round', 'BOARDING', '#7dffa0'], ['Hamburg', 'BOARDING', '#7dffa0'], ['New places', 'coming soon', '#9aa3ad']].forEach(([a, b, c], i) => { g.fillStyle = '#ffffff'; g.fillText(a, 24, 120 + i * 60); g.fillStyle = c; g.textAlign = 'right'; g.fillText(b, w - 24, 120 + i * 60); g.textAlign = 'left'; });
  });
  const x = 86.6, z = 1.4, y = hAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); airG.add(g);
  [-0.85, 0.85].forEach(dx => add(cyl(0.05, 0.05, 2.4, 8), '#2b2b30', dx, 1.2, 0, g));
  add(box(2.0, 1.2, 0.1), '#2b2b30', 0, 1.85, 0, g); add(new THREE.PlaneGeometry(1.9, 1.1), new THREE.MeshBasicMaterial({map: tex}), 0, 1.85, 0.06, g, false);
  colsOut.push({x0: x - 1.0, x1: x + 1.0, z0: z - 0.15, z1: z + 0.15});
  add(box(0.5, 1.1, 0.4), '#e2452a', 100.5, hAt(100.5, 1.2) + 0.55, 1.2, airG); add(box(0.3, 0.2, 0.05), '#f2f0e8', 100.5, hAt(100.5, 1.2) + 0.85, 1.41, airG, false); colsOut.push({x: 100.5, z: 1.2, r: 0.35});
}

/* ---------- Doppeldecker ---------- */
const plane = new THREE.Group(); plane.rotation.order = 'YXZ'; airG.add(plane);
const pb = new THREE.Group(); plane.add(pb);
const red = '#d63a32', cream = '#f2e6d0';
{
  const prof = [[0, -2.6], [0.18, -2.5], [0.3, -1.8], [0.5, -0.6], [0.56, 0.5], [0.55, 1.4], [0.48, 1.7], [0, 1.75]].map(p => new THREE.Vector2(p[0], p[1]));
  const fus = add(new THREE.LatheGeometry(prof, 20), red, 0, 1.15, 0, pb); fus.rotation.x = Math.PI / 2;
  add(cyl(0.43, 0.43, 0.14, 20), cream, 0, 1.15, -1.15, pb, false).rotation.x = Math.PI / 2; add(cyl(0.555, 0.555, 0.1, 20), cream, 0, 1.15, 0.9, pb, false).rotation.x = Math.PI / 2;
  add(cyl(0.5, 0.5, 0.4, 18), '#3a3a3e', 0, 1.15, 1.85, pb).rotation.x = Math.PI / 2;
  add(new THREE.ConeGeometry(0.18, 0.35, 12), '#e8e8ea', 0, 1.15, 2.2, pb).rotation.x = Math.PI / 2;
  add(new THREE.TorusGeometry(0.34, 0.06, 8, 20), '#1e1a18', 0, 1.62, -0.35, pb, false).rotation.x = Math.PI / 2;
  const ws = add(new THREE.PlaneGeometry(0.6, 0.3), new THREE.MeshBasicMaterial({color: 0xbfe6ff, transparent: true, opacity: 0.5, side: THREE.DoubleSide}), 0, 1.78, 0.1, pb, false); ws.rotation.x = -0.5;
  const wing = (y, z, span, ch) => { add(box(span, 0.1, ch), cream, 0, y, z, pb); [-1, 1].forEach(s => add(box(0.6, 0.11, ch + 0.01), red, s * (span / 2 - 0.3), y, z, pb, false)); };
  wing(0.62, 0.75, 6.0, 1.2); wing(2.1, 0.95, 6.6, 1.2);
  [-1, 1].forEach(s => { [0.35, 1.35].forEach(z => link([s * 2.4, 0.65, z], [s * 2.5, 2.08, z + 0.15], 0.035, '#3a2414', pb)); link([s * 0.35, 1.5, 1.0], [s * 0.45, 2.08, 1.0], 0.03, '#3a2414', pb); link([s * 2.4, 0.65, 0.35], [s * 2.5, 2.08, 1.5], 0.012, '#9aa3ad', pb); });
  add(box(0.08, 0.9, 0.8), red, 0, 1.6, -2.25, pb); add(box(2.0, 0.07, 0.7), cream, 0, 1.25, -2.3, pb);
  [-1, 1].forEach(s => { link([s * 0.25, 0.75, 1.2], [s * 0.6, 0.36, 1.25], 0.03, '#3a2414', pb); const w = add(cyl(0.34, 0.34, 0.14, 16), '#1e1a18', s * 0.68, 0.36, 1.25, pb); w.rotation.z = Math.PI / 2; add(cyl(0.12, 0.12, 0.16, 10), cream, s * 0.68, 0.36, 1.25, pb, false).rotation.z = Math.PI / 2; });
  add(cyl(0.1, 0.1, 0.06, 10), '#1e1a18', 0, 0.55, -2.4, pb).rotation.z = Math.PI / 2;
  [-1, 1].forEach(s => { const c = add(new THREE.CircleGeometry(0.28, 20), new THREE.MeshBasicMaterial({color: 0xffffff}), s * 2.3, 2.16, 0.95, pb, false); c.rotation.x = -Math.PI / 2; add(new THREE.CircleGeometry(0.17, 20), new THREE.MeshBasicMaterial({color: 0xd63a32}), s * 2.3, 2.165, 0.95, pb, false).rotation.x = -Math.PI / 2; });
}
const prop = new THREE.Group(); prop.position.set(0, 1.15, 2.33); pb.add(prop);
[0, Math.PI].forEach(a => { const b = add(box(0.16, 0.95, 0.04), '#6b4528', 0, 0.45, 0, prop); b.rotation.z = 0; b.position.set(Math.sin(a) * 0.45, Math.cos(a) * 0.45, 0); b.rotation.z = -a; });
const propDisc = add(new THREE.CircleGeometry(0.95, 24), new THREE.MeshBasicMaterial({color: 0xdddddd, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide}), 0, 1.15, 2.36, pb, false);
const scarf = new THREE.Group(); scarf.visible = false; pb.add(scarf);
const scarfBits = [0, 1, 2, 3].map(i => add(box(0.12, 0.04, 0.22), '#f2e6d0', 0, 0, -i * 0.2, scarf, false));
const PARK = {x: 91.2, z: RW.z, yaw: Math.PI / 2};
function parkPlane() { plane.position.set(PARK.x, rwY - 0.03, PARK.z); plane.rotation.set(-0.06, PARK.yaw, 0); }
parkPlane();
const PLANE_COLS = [{x0: PARK.x - 2.6, x1: PARK.x + 2.4, z0: PARK.z - 0.6, z1: PARK.z + 0.6}, {x0: PARK.x - 0.2, x1: PARK.x + 1.4, z0: PARK.z - 3.2, z1: PARK.z + 3.2}];
colsOut.push(...PLANE_COLS);

function updateAir(dt) {
  const night = 1 - smooth(0.15, 0.7, env.day);
  edgeMat.emissiveIntensity = 0.2 + night * 1.2; endMat.emissiveIntensity = 0.2 + night * 1.2;
  towerBeacon.material.color.setHex(Math.floor(t * 1.2) % 2 ? 0x55ff88 : 0xffffff); towerBeacon.visible = night > 0.2 || Math.floor(t * 2) % 2 === 0;
  const gust = Math.max(0, Math.sin(t * 0.37) + Math.sin(t * 0.83 + 1)), wind = season === 'autumn' ? 1 : 0.5;
  wsock.rotation.y = -0.4 + Math.sin(t * 0.3) * 0.3; wsock.rotation.z = -0.9 + Math.min(0.85, gust * 0.35 * wind + 0.3); sock.scale.y = 0.85 + Math.sin(t * 6) * 0.05;
}
