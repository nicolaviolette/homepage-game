
/* =====================================================================
   FIGUREN
   ===================================================================== */
const ARM = 0.5;
const paisleyTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#4f8fd0'; g.fillRect(0, 0, w, h);
  const drop = (x, y, s, r, fill, stroke) => {
    g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
    g.beginPath(); g.moveTo(0, -24); g.bezierCurveTo(24, -22, 26, 14, 2, 24); g.bezierCurveTo(-16, 30, -24, 6, -10, -4); g.bezierCurveTo(-2, -10, -8, -20, 0, -24); g.closePath();
    g.fillStyle = fill; g.fill(); g.lineWidth = 2.5 / s; g.strokeStyle = stroke; g.stroke();
    g.beginPath(); g.arc(2, 8, 8, 0, 7); g.fillStyle = '#2f6fae'; g.fill(); g.strokeStyle = '#e6c36f'; g.lineWidth = 1.5 / s; g.stroke();
    g.restore();
  };
  [[40, 40, 1, .4], [150, 30, .8, 2.2], [220, 110, 1.1, -.6], [90, 130, .9, 1.4], [30, 200, .85, 3], [170, 200, 1, .9], [250, 250, .7, 0], [120, 250, .6, 2]]
    .forEach(([x, y, s, r], i) => drop(x, y, s, r, i % 2 ? '#8cc4ee' : '#6fb0e0', i % 3 ? '#e6c36f' : '#d4f0ff'));
  g.fillStyle = '#f0d27a'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 1.4, 0, 7); g.fill(); }
});
paisleyTex.wrapS = paisleyTex.wrapT = THREE.RepeatWrapping; paisleyTex.repeat.set(3, 1);
const flannelTex = canvasTex(64, 64, (g, w, h) => {
  g.fillStyle = '#2f6b45'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(15,40,25,.55)';
  for (let i = 0; i < 4; i++) { g.fillRect(i * 16 + 4, 0, 7, h); g.fillRect(0, i * 16 + 4, w, 7); }
  g.fillStyle = 'rgba(240,220,160,.5)'; for (let i = 0; i < 4; i++) { g.fillRect(i * 16 + 13, 0, 1, h); g.fillRect(0, i * 16 + 13, w, 1); }
});
flannelTex.wrapS = flannelTex.wrapT = THREE.RepeatWrapping; flannelTex.repeat.set(4, 2);

const LOOK_ME = {skin: '#f9d6c1', hair: '#6b4a33', brow: '#5a3c28', pants: '#25252b', top: texMat(paisleyTex), glasses: true, necklace: true, vneck: true, hat: null};
const LOOK_MILA = {skin: '#f6cfb5', hair: '#b5532a', brow: '#8a3f22', pants: '#e8dcc8', top: M('#3f8f6a'), bun: true};
const LOOK_JONAS = {skin: '#e9b48f', hair: '#e2c27a', brow: '#b89550', pants: '#3b4a5e', top: M('#d1553a'), cap: '#2f5f9a'};
const LOOK_TONI = {skin: '#eebf98', hair: '#3f2c20', brow: '#3a2818', pants: '#6b4f3a', top: texMat(flannelTex), glasses: false, necklace: false, vneck: false, hat: '#c0392b', beard: true};

function buildChar(L) {
  const root = new THREE.Group(), rig = new THREE.Group(); root.add(rig);
  const mkLeg = sx => {
    const p = new THREE.Group(); p.position.set(sx * 0.13, 0.27, 0); rig.add(p);
    add(cyl(0.085, 0.08, 0.18, 12), L.pants, 0, -0.09, 0, p);
    add(sph(1, 16), '#3a2c28', 0, -0.2, 0.025, p).scale.set(0.1, 0.07, 0.13);
    return p;
  };
  const legL = mkLeg(1), legR = mkLeg(-1);
  add(cyl(0.27, 0.3, 0.12, 24), L.pants, 0, 0.3, 0, rig);
  const prof = [[0, 0], [0.33, 0], [0.36, 0.05], [0.35, 0.18], [0.3, 0.36], [0.22, 0.48], [0, 0.5]].map(p => new THREE.Vector2(p[0], p[1]));
  add(new THREE.LatheGeometry(prof, 32), L.top, 0, 0.32, 0, rig);
  if (L.vneck) {
    const tri = new THREE.Shape(); tri.moveTo(-0.06, 0); tri.lineTo(0.06, 0); tri.lineTo(0, -0.1); tri.closePath();
    add(new THREE.ShapeGeometry(tri), '#1f1f24', 0, 0.78, 0.238, rig, false).rotation.x = -0.59;
  }
  if (L.necklace) {
    const gold = '#d9b46a';
    [1, -1].forEach(sx => { link([sx * 0.15, 0.79, 0.175], [sx * 0.1, 0.68, 0.3], 0.007, gold, rig); link([sx * 0.1, 0.68, 0.3], [0, 0.6, 0.335], 0.007, gold, rig); });
    const pend = new THREE.Group(); pend.position.set(0, 0.6, 0.338); pend.rotation.x = -0.27; rig.add(pend);
    add(new THREE.CircleGeometry(0.05, 20, Math.PI, Math.PI), '#2f4a3a', 0, 0, 0, pend, false);
    add(arc(0.05, 0.009), gold, 0, 0, 0.002, pend, false).rotation.z = Math.PI;
    add(box(0.11, 0.012, 0.012), gold, 0, 0, 0.002, pend, false);
  }
  if (L.overalls) {
    const bib = add(box(0.36, 0.26, 0.05), L.overalls, 0, 0.62, 0.315, rig, false); bib.rotation.x = -0.32;
    add(box(0.12, 0.08, 0.02), '#2a3a50', 0, 0.62, 0.345, rig, false).rotation.x = -0.32;
    [1, -1].forEach(sx => {
      link([sx * 0.13, 0.74, 0.27], [sx * 0.16, 0.83, 0.02], 0.028, L.overalls, rig); link([sx * 0.16, 0.83, 0.02], [sx * 0.11, 0.6, -0.3], 0.028, L.overalls, rig);
      add(sph(0.025, 8), '#d9b46a', sx * 0.13, 0.73, 0.3, rig, false);
    });
  }
  const mkArm = sx => {
    const p = new THREE.Group(); p.position.set(sx * 0.27, 0.73, 0); p.rotation.z = sx * ARM; rig.add(p);
    add(sph(0.1, 14), L.top, 0, 0, 0, p);
    add(cyl(0.08, 0.12, 0.16, 16), L.top, 0, -0.09, 0, p);
    add(sph(0.075, 14), L.skin, 0, -0.23, 0, p);
    return p;
  };
  const armL = mkArm(1), armR = mkArm(-1);
  const head = new THREE.Group(); head.position.set(0, 1.36, 0); rig.add(head);
  add(sph(0.6, 40), L.skin, 0, 0, 0, head);
  const zs = (x, y) => Math.sqrt(0.36 - x * x - y * y);
  const eyes = [];
  [1, -1].forEach(sx => {
    const e = new THREE.Group(); e.position.set(sx * 0.2, -0.02, 0.56); e.rotation.y = sx * 0.34; head.add(e); eyes.push(e);
    add(sph(1, 18), '#2a211d', 0, 0, 0, e, false).scale.set(0.085, 0.105, 0.03);
    add(sph(0.032, 10), white, 0.028, 0.04, 0.024, e, false);
    add(sph(0.013, 8), white, -0.03, -0.045, 0.027, e, false);
    add(box(0.06, 0.018, 0.015), '#2a211d', sx * 0.075, 0.08, 0.005, e, false).rotation.z = sx * 0.5;
    const br = add(box(L.beard ? 0.11 : 0.09, L.beard ? 0.028 : 0.018, 0.015), L.brow, sx * 0.2, 0.135, zs(0.2, 0.135), head, false); br.rotation.set(-0.25, sx * 0.34, sx * 0.06);
    const ck = add(sph(1, 12), '#ffb3a7', sx * 0.36, -0.17, 0.45, head, false); ck.scale.set(0.08, 0.045, 0.025); ck.rotation.y = sx * 0.65;
    if (L.glasses) add(new THREE.TorusGeometry(0.135, 0.006, 6, 36), '#d9b46a', sx * 0.2, -0.02, 0.585, head, false).rotation.y = sx * 0.34;
  });
  if (L.glasses) add(arc(0.07, 0.006), '#d9b46a', 0, -0.02, 0.6, head, false);
  add(sph(0.03, 10), '#f0b49a', 0, -0.13, 0.585, head, false);
  add(arc(0.05, 0.011), '#6b3a32', 0, -0.24, 0.55, head, false).rotation.set(0.4, 0, Math.PI);
  if (L.beard) { const bd = add(sph(1, 16), L.hair, 0, -0.36, 0.38, head, false); bd.scale.set(0.34, 0.16, 0.14); bd.rotation.x = 0.5; }
  // Frisur bzw. Mütze
  [1, -1].forEach(sx => add(sph(1, 16), L.hair, sx * 0.57, 0.055, 0.13, head).scale.set(0.11, 0.24, 0.22));
  if (L.hat) {
    const cap = add(new THREE.SphereGeometry(0.67, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), L.hat, 0, 0.05, 0, head); cap.rotation.x = -0.25;
    add(new THREE.TorusGeometry(0.62, 0.08, 10, 36), '#a02e23', 0, 0.05, 0, head).rotation.x = Math.PI / 2 - 0.25;
    add(sph(0.15, 14), '#f2e6d0', 0, 0.72, -0.17, head);
  } else {
    add(new THREE.SphereGeometry(0.64, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.52), L.hair, 0, 0, 0, head).rotation.x = -0.5;
    const fringe = add(sph(1, 20), L.hair, 0, 0.36, 0.44, head); fringe.scale.set(0.46, 0.14, 0.22); fringe.rotation.x = -0.6;
    if (L.bun) { add(sph(0.24, 16), L.hair, 0, 0.62, -0.26, head); add(new THREE.TorusGeometry(0.13, 0.035, 6, 16), '#3f8f6a', 0, 0.5, -0.2, head).rotation.x = Math.PI / 2 - 0.6; }
    if (L.headband) add(new THREE.TorusGeometry(0.6, 0.045, 8, 28), L.headband, 0, 0.3, 0, head, false).rotation.x = Math.PI / 2 - 0.15;
    if (L.pony) { const pt = new THREE.Group(); pt.position.set(0, 0.45, -0.5); pt.rotation.x = 0.5; head.add(pt); add(sph(1, 12), L.hair, 0, -0.25, -0.08, pt).scale.set(0.15, 0.36, 0.15); add(new THREE.TorusGeometry(0.08, 0.03, 6, 12), L.headband || '#e2453a', 0, 0.02, 0, pt, false).rotation.x = Math.PI / 2; }
    if (L.straw) {
      const sh = new THREE.Group(); sh.position.y = 0.02; sh.rotation.x = -0.14; head.add(sh);
      add(cyl(0.5, 0.56, 0.34, 28), '#e8c870', 0, 0.62, 0, sh); add(cyl(0.5, 0.5, 0.02, 28), '#dcb85e', 0, 0.8, 0, sh, false);
      add(cyl(0.57, 0.57, 0.09, 28), '#b8452a', 0, 0.5, 0, sh, false);
      add(cyl(1.0, 1.02, 0.04, 36), '#e8c870', 0, 0.45, 0, sh);
    }
    if (L.cap) {
      const cp = add(new THREE.SphereGeometry(0.675, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), L.cap, 0, 0.02, 0, head); cp.rotation.x = -0.2;
      const brim = add(box(0.6, 0.04, 0.42), L.cap, 0, 0.3, -0.75, head); brim.rotation.x = -0.35;
      add(sph(0.05, 8), L.cap, 0, 0.7, -0.14, head);
    }
  }
  return {root, rig, legL, legR, armL, armR, head, eyes};
}
const player = new THREE.Group(); scene.add(player);
const ch = buildChar(LOOK_ME); player.add(ch.root);
