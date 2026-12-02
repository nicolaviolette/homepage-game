
/* =====================================================================
   NACHBARHÄUSER: In jedes NPC-Haus kann man hineingehen (Ort 'home').
   Jedes Haus ist ein eigenes Zimmer mit Einrichtung passend zum Bewohner.
   Wer gerade zuhause ist, steht/sitzt drinnen und ist ansprechbar,
   nachts schlafen alle im Bett. Neue Häuser: defHome(...) unten.
   ===================================================================== */
const homeG = new THREE.Group(); homeG.visible = false; scene.add(homeG);
const homeLamp = new THREE.PointLight('#ffd9a0', 0.7, 18, 1.6); homeLamp.position.set(0, 2.7, 0.5); homeG.add(homeLamp);
const HOMES = {}, HOME_OF = {};
let curHome = null, curHomeBuild = null;
function H_cols(R, x, z, r) { HOMES[curHomeBuild].cols.push({x, z, r}); }
function defHome(id, cfg) { HOMES[id] = Object.assign({id, built: false, cols: [], seats: [], acts: [], figs: {}, doorX: 0}, cfg); cfg.owners.forEach(n => { HOME_OF[n] = id; }); }
function homeRoomsOff() { Object.values(HOMES).forEach(H => { if (H.g) H.g.visible = false; }); }
const homeBounds = () => { const H = HOMES[curHome]; return {x0: -H.w / 2 + 0.1, x1: H.w / 2 - 0.1, z0: -H.d / 2 + 0.1, z1: H.d / 2 + 0.12}; }; // resolve() zieht den Radius selbst ab
const homeCols = () => { const H = HOMES[curHome]; return H.cols.concat(Object.values(H.figs).filter(f => f.g.visible && !f.inBed).map(f => ({x: f.x, z: f.z, r: 0.4}))); };
const ownersOf = H => H.owners.map(nm => NPCS.concat(HH_NPCS, RA_NPCS).find(n => n.name === nm)).filter(Boolean);

/* ---------- Fensterblicke je Welt ---------- */
const VIEW_CANVAS = {
  out: canvasOnly(256, 128, (g, w, h) => { const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#8fc4ec'); sk.addColorStop(1, '#d8ecf6'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
    g.fillStyle = '#9aa8b8'; g.beginPath(); g.moveTo(0, 90); [[40, 40], [80, 70], [130, 25], [180, 62], [220, 38], [256, 70]].forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(256, 128); g.lineTo(0, 128); g.fill();
    g.fillStyle = '#ffffff'; [[130, 25], [40, 40], [220, 38]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 14, y + 12); g.lineTo(x, y); g.lineTo(x + 14, y + 12); g.fill(); });
    g.fillStyle = '#5f9a4a'; g.fillRect(0, 100, w, 28); g.fillStyle = '#3f7a3a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 30 + 8, 104); g.lineTo(i * 30 + 16, 80); g.lineTo(i * 30 + 24, 104); g.fill(); } }),
  hh: canvasOnly(256, 128, (g, w, h) => { const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#a9bfd6'); sk.addColorStop(1, '#dfe6ee'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
    g.fillStyle = '#6f7f8f'; g.fillRect(0, 84, w, 44); g.fillStyle = '#3f5a6a'; g.fillRect(0, 98, w, 30);
    g.strokeStyle = '#d9652f'; g.lineWidth = 3; [[60, 40], [170, 30]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, 86); g.lineTo(x, y); g.lineTo(x + 40, y); g.moveTo(x, y + 12); g.lineTo(x - 14, y + 12); g.stroke(); });
    ['#c0392b', '#2f5f9a', '#d9a52f', '#3f8f5a'].forEach((c, i) => { g.fillStyle = c; g.fillRect(20 + i * 52, 76, 40, 9); }); }),
  ra: canvasOnly(256, 128, (g, w, h) => { const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#7fd0f0'); sk.addColorStop(1, '#d6f4fb'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2fb6c9'; g.fillRect(0, 78, w, 50); g.fillStyle = '#7fe0e0'; g.fillRect(0, 78, w, 8);
    g.fillStyle = '#3f7a4a'; [[60, 70, 18], [200, 66, 26]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y + 8, r, r * 0.8, 0, Math.PI, 0); g.fill(); });
    g.strokeStyle = '#6b4528'; g.lineWidth = 3; g.beginPath(); g.moveTo(24, 128); g.quadraticCurveTo(30, 60, 44, 30); g.stroke(); g.fillStyle = '#4f9a3a'; for (let a = 0; a < 6; a++) { g.beginPath(); g.ellipse(44 + Math.cos(a) * 14, 30 + Math.sin(a) * 6, 16, 4, a, 0, 7); g.fill(); } })
};
const VIEW_MAT = {}; Object.keys(VIEW_CANVAS).forEach(k => { VIEW_MAT[k] = new THREE.MeshBasicMaterial({map: texFrom(VIEW_CANVAS[k], 1, 1)}); });
function wallArt(draw, w = 128, h = 96) { return new THREE.MeshBasicMaterial({map: texFrom(canvasOnly(w, h, draw), 1, 1)}); }

/* ---------- Bausteine für Zimmer ---------- */
function roomKit(H) {
  const g = H.g, W = H.w, D = H.d, bz = -D / 2, R = {};
  R.g = g;
  R.box = (w, h, d, c, x, y, z, col = true, ry = 0) => { const m = add(box(w, h, d), c, x, y, z, g); if (ry) m.rotation.y = ry; if (col) { const a = Math.abs(Math.cos(ry)), b = Math.abs(Math.sin(ry)), ex = (w * a + d * b) / 2, ez = (w * b + d * a) / 2; H.cols.push({x0: x - ex, x1: x + ex, z0: z - ez, z1: z + ez}); } return m; };
  R.cyl = (r1, r2, h, c, x, y, z, col = false) => { const m = add(cyl(r1, r2, h, 16), c, x, y, z, g); if (col) H.cols.push({x, z, r: Math.max(r1, r2) + 0.05}); return m; };
  R.ball = (r, c, x, y, z) => add(sph(r, 12), c, x, y, z, g, false);
  R.rug = (w, d, c, x, z, c2) => { R.box(w, 0.02, d, c, x, 0.012, z, false); if (c2) R.box(w - 0.3, 0.022, d - 0.3, c2, x, 0.014, z, false); };
  R.seat = (x, z, yaw, y, out, msg, lie) => H.seats.push({x, z, yaw, y, out, msg, lie});
  R.act = (x, z, r, label, run) => H.acts.push({x, z, r, label, run});
  R.onWall = (mat, x, y, w, h, side = 'back') => { const p = add(new THREE.PlaneGeometry(w, h), mat, 0, y, 0, g, false); if (side === 'back') p.position.set(x, y, bz + 0.07); else if (side === 'left') { p.position.set(-W / 2 + 0.07, y, x); p.rotation.y = Math.PI / 2; } else { p.position.set(W / 2 - 0.07, y, x); p.rotation.y = -Math.PI / 2; } return p; };
  R.frame = (x, y, w, h, draw, side = 'back') => { const fr = R.onWall(M('#5e3c22'), x, y, w + 0.12, h + 0.12, side); fr.position.add(side === 'back' ? new THREE.Vector3(0, 0, -0.01) : new THREE.Vector3(side === 'left' ? -0.01 : 0.01, 0, 0)); return R.onWall(wallArt(draw), x, y, w, h, side); };
  R.window = (x, w = 1.6, h = 1.1, y = 1.55) => { R.onWall(M(H.trim || '#f2ece0'), x, y, w + 0.16, h + 0.16); R.onWall(VIEW_MAT[H.world] || VIEW_MAT.out, x, y, w, h).position.z += 0.005; R.box(w + 0.3, 0.06, 0.18, H.trim || '#f2ece0', x, y - h / 2 - 0.08, bz + 0.12, false); };
  R.bed = (x, z, len, wid, c, pillow = '#f6f1e6', rot = 0) => {
    const gb = new THREE.Group(); gb.position.set(x, 0, z); gb.rotation.y = rot; g.add(gb);
    add(box(wid, 0.36, len), '#6b4528', 0, 0.18, 0, gb); add(box(wid - 0.08, 0.2, len - 0.1), '#f4efe4', 0, 0.46, 0, gb, false);
    add(box(wid, 0.08, len * 0.62), c, 0, 0.58, len * 0.17, gb, false); add(box(wid * 0.7, 0.14, 0.4), pillow, 0, 0.62, -len / 2 + 0.32, gb, false);
    add(box(wid + 0.1, 0.9, 0.1), '#5e3c22', 0, 0.45, -len / 2 - 0.02, gb);
    const a = Math.abs(Math.cos(rot)), b = Math.abs(Math.sin(rot)); H.cols.push({x0: x - (wid * a + len * b) / 2, x1: x + (wid * a + len * b) / 2, z0: z - (wid * b + len * a) / 2, z1: z + (wid * b + len * a) / 2});
    return gb;
  };
  R.table = (x, z, w, d, c = '#8a5a36', h = 0.76) => { R.box(w, 0.07, d, c, x, h, z); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => R.box(0.07, h, 0.07, c, x + sx * (w / 2 - 0.08), h / 2, z + sz * (d / 2 - 0.08), false)); };
  R.chair = (x, z, yaw, c = '#7a4c2c', sit = true) => {
    const gc = new THREE.Group(); gc.position.set(x, 0, z); gc.rotation.y = yaw; g.add(gc);
    add(box(0.46, 0.06, 0.46), c, 0, 0.45, 0, gc); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => add(box(0.05, 0.45, 0.05), c, sx * 0.19, 0.22, sz * 0.19, gc, false));
    add(box(0.46, 0.5, 0.05), c, 0, 0.72, -0.21, gc, false);
    if (sit) R.seat(x, z, yaw, 0.32, {x: x + Math.sin(yaw) * 0.75, z: z + Math.cos(yaw) * 0.75}, 'Sitting down for a moment. Walk or press F to get up');
    H.cols.push({x, z, r: 0.3});
  };
  R.sofa = (x, z, yaw, c, w = 2.0) => {
    const gs = new THREE.Group(); gs.position.set(x, 0, z); gs.rotation.y = yaw; g.add(gs);
    add(box(w, 0.42, 0.85), c, 0, 0.21, 0, gs); add(box(w, 0.55, 0.22), c, 0, 0.62, -0.33, gs); [-1, 1].forEach(sx => add(box(0.2, 0.3, 0.85), c, sx * (w / 2 - 0.1), 0.55, 0, gs));
    [-0.45, 0.45].forEach(dx => add(box(0.55, 0.12, 0.55), '#f2e6d0', dx * w / 2, 0.46, 0.05, gs, false));
    const a = Math.abs(Math.cos(yaw)), b = Math.abs(Math.sin(yaw)); H.cols.push({x0: x - (w * a + 0.85 * b) / 2, x1: x + (w * a + 0.85 * b) / 2, z0: z - (w * b + 0.85 * a) / 2, z1: z + (w * b + 0.85 * a) / 2});
    R.seat(x + Math.sin(yaw) * 0.08, z + Math.cos(yaw) * 0.08, yaw, 0.3, {x: x + Math.sin(yaw) * 1.0, z: z + Math.cos(yaw) * 1.0}, 'Comfy! Walk or press F to get up');
  };
  R.shelf = (x, w = 1.6, h = 1.9, side = 'back', books = true, z = 0) => {
    const px = side === 'back' ? x : side === 'left' ? -W / 2 + 0.2 : W / 2 - 0.2, pz = side === 'back' ? bz + 0.2 : z, ry = side === 'back' ? 0 : Math.PI / 2;
    { const bk = side === 'back' ? -0.14 : side === 'left' ? -0.14 : 0.14; const back = add(box(w, h, 0.05), '#6b4022', px + (ry ? bk : 0), h / 2, pz + (ry ? 0 : -0.14), g, false); back.rotation.y = ry;
      [-1, 1].forEach(e => { const sd = add(box(0.05, h, 0.34), '#7a4c2c', px + (ry ? 0 : e * w / 2), h / 2, pz + (ry ? e * w / 2 : 0), g); sd.rotation.y = ry; });
      const a = Math.abs(Math.cos(ry)), b = Math.abs(Math.sin(ry)); H.cols.push({x0: px - (w * a + 0.34 * b) / 2, x1: px + (w * a + 0.34 * b) / 2, z0: pz - (w * b + 0.34 * a) / 2, z1: pz + (w * b + 0.34 * a) / 2}); }
    for (let i = 1; i < 4; i++) { const sy = h * i / 4; R.box(w - 0.1, 0.04, 0.32, '#9a6a44', px, sy, pz, false, ry);
      if (books) for (let k = 0; k < Math.floor(w / 0.12) - 2; k++) { if ((k * 7 + i) % 5 === 0) continue; const bh = 0.2 + ((k * 13 + i) % 4) * 0.04, off = -w / 2 + 0.15 + k * 0.12;
        const bk = add(box(0.09, bh, 0.24), ['#c0392b', '#2f5f9a', '#3f8f5a', '#d9a52f', '#8a63c9', '#e8e0d0'][(k + i) % 6], px + (ry ? 0 : off), sy + 0.02 + bh / 2, pz + (ry ? off : 0), g, false); bk.rotation.y = ry; } }
  };
  R.plant = (x, z, s = 1, c = '#3f8f5a') => { R.cyl(0.18 * s, 0.14 * s, 0.32 * s, '#b5602f', x, 0.16 * s, z, true); [0, 1.3, 2.6, 3.9, 5.2].forEach((a, i) => { const l = add(sph(1, 8), c, x + Math.cos(a) * 0.12 * s, 0.5 * s + (i % 2) * 0.15 * s, z + Math.sin(a) * 0.12 * s, g, false); l.scale.set(0.12 * s, 0.28 * s, 0.07 * s); l.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6); }); };
  R.lamp = (x, z, c = '#f2e6d0') => { R.cyl(0.04, 0.04, 1.5, '#3a3a3a', x, 0.75, z, true); add(new THREE.ConeGeometry(0.26, 0.3, 14, 1, true), c, x, 1.55, z, g, false); add(sph(0.08, 8), new THREE.MeshBasicMaterial({color: '#ffe9b0'}), x, 1.48, z, g, false); };
  R.kitchen = (x, w = 2.6, wood = '#e8e0d0', top = '#8a6a4a') => {
    R.box(w, 0.88, 0.6, wood, x, 0.44, bz + 0.32); R.box(w + 0.04, 0.05, 0.64, top, x, 0.9, bz + 0.32, false);
    R.box(0.55, 0.02, 0.4, '#2a2a2a', x - w / 4, 0.935, bz + 0.32, false); [-0.12, 0.12].forEach(dx => R.cyl(0.08, 0.08, 0.01, '#5a5a5a', x - w / 4 + dx, 0.95, bz + 0.3));
    R.box(0.45, 0.04, 0.35, '#c9d2da', x + w / 4, 0.93, bz + 0.32, false); R.cyl(0.015, 0.015, 0.3, '#c9d2da', x + w / 4, 1.07, bz + 0.12);
    R.box(w, 0.6, 0.35, wood, x, 1.85, bz + 0.2, false);
    R.cyl(0.12, 0.1, 0.12, '#c0392b', x - w / 4, 1.01, bz + 0.32); // Topf
  };
  R.stove = (x, z) => { R.box(0.7, 0.8, 0.6, '#2a2a2e', x, 0.4, z); R.cyl(0.08, 0.08, 2.2, '#2a2a2e', x, 1.9, z - 0.1); const f = add(box(0.36, 0.26, 0.02), new THREE.MeshBasicMaterial({color: '#ff9a3a'}), x, 0.38, z + 0.31, g, false); H.glow = H.glow || []; H.glow.push(f); };
  R.text = (txt, x, y, w = 1.4, h = 0.36, bg = '#f2e6d0', fg = '#5e3c22', side = 'back') => R.onWall(sign(txt, 512, Math.round(512 * h / w), bg, fg, Math.min(Math.round(512 * h / w * 0.6), Math.floor(820 / txt.length))), x, y, w, h, side);
  return R;
}
function buildRoom(H) {
  curHomeBuild = H.id;
  H.g = new THREE.Group(); homeG.add(H.g); H.cols = []; H.seats = []; H.acts = [];
  const g = H.g, W = H.w, D = H.d, R = roomKit(H), wallH = 2.7;
  // Boden, Wände (vorne niedrig, damit man hineinschaut), Fußleisten
  const fl = add(new THREE.PlaneGeometry(W, D), H.floorTex ? texMat(H.floorTex) : M(H.floor || '#b88a5a'), 0, 0, 0, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  if (H.planks !== false) for (let i = 1; i < W / 0.32; i++) add(box(0.012, 0.004, D), H.plankLine || '#9a6e44', -W / 2 + i * 0.32, 0.003, 0, g, false);
  add(box(W, wallH, 0.14), H.wall || '#efe6d6', 0, wallH / 2, -D / 2 - 0.07, g);
  [-1, 1].forEach(sx => add(box(0.14, wallH, D + 0.14), H.wall2 || H.wall || '#efe6d6', sx * (W / 2 + 0.07), wallH / 2, 0, g));
  const dx = H.doorX || 0;
  [[-W / 2, dx - 0.6], [dx + 0.6, W / 2]].forEach(([a, b]) => { if (b - a > 0.05) add(box(b - a, 0.35, 0.14), H.wall || '#efe6d6', (a + b) / 2, 0.175, D / 2 + 0.07, g); });
  add(box(0.12, 0.5, 0.16), H.trim || '#f2ece0', dx - 0.62, 0.25, D / 2 + 0.07, g, false); add(box(0.12, 0.5, 0.16), H.trim || '#f2ece0', dx + 0.62, 0.25, D / 2 + 0.07, g, false);
  add(box(1.0, 0.02, 0.55), '#8a5a36', dx, 0.012, D / 2 - 0.35, g, false);
  add(box(W, 0.1, 0.03), H.trim || '#d9cdb8', 0, 0.05, -D / 2 + 0.01, g, false);
  // oben eine Balkenkante, damit der Raum gefasst wirkt
  add(box(W + 0.28, 0.16, 0.2), H.beam || '#6b4528', 0, wallH + 0.08, -D / 2 - 0.07, g, false);
  [-1, 1].forEach(sx => add(box(0.2, 0.16, D + 0.28), H.beam || '#6b4528', sx * (W / 2 + 0.07), wallH + 0.08, 0, g, false));
  H.furnish(R, H);
  H.built = true; g.visible = false; curHomeBuild = null;
}

/* ---------- Bewohner im Haus ---------- */
function homeFig(H, n) {
  if (H.figs[n.name]) return H.figs[n.name];
  const c = buildChar(n.look), gg = new THREE.Group(); gg.add(c.root); H.g.add(gg);
  if (n.name === 'Fiete') gg.scale.setScalar(0.72);
  const f = {n, ch: c, g: gg, x: 0, z: 0, yaw: 0, anim: 'stand', ph: Math.random() * 6};
  H.figs[n.name] = f; return f;
}
function placeFigs(H) {
  const night = env.el < -6;
  ownersOf(H).forEach(n => {
    const f = homeFig(H, n), home = n.inside;
    f.g.visible = !!home;
    const sp = (night && H.night && H.night[n.name]) || (H.spots && H.spots[n.name]) || {x: 0, z: 0, yaw: 0, anim: 'stand'};
    Object.assign(f, {x: sp.x, z: sp.z, yaw: sp.yaw, anim: sp.anim || 'stand', y: sp.y || 0, inBed: sp.anim === 'sleep'});
  });
}
function poseFig(f, dt) {
  const r = f.ch, a = f.anim; f.ph += dt;
  r.rig.rotation.set(0, 0, 0); r.rig.position.set(0, Math.sin(f.ph * 2) * 0.01, 0); r.head.rotation.set(0, 0, 0);
  r.armL.rotation.set(0, 0, 0.08); r.armR.rotation.set(0, 0, -0.08); r.legL.rotation.set(0, 0, 0); r.legR.rotation.set(0, 0, 0);
  let y = f.y || 0, rx = 0;
  if (a === 'sit' || a === 'knit' || a === 'sitread') { r.legL.rotation.x = r.legR.rotation.x = -1.45; r.armL.rotation.x = r.armR.rotation.x = -0.5; y += 0.2 + (f.y ? 0 : 0.12); }
  if (a === 'knit') { r.armL.rotation.set(-0.9, 0, 0.5); r.armR.rotation.set(-0.9 + Math.sin(f.ph * 9) * 0.12, 0, -0.5); r.head.rotation.x = 0.25; }
  if (a === 'sitread' || a === 'read') { r.armL.rotation.set(-1.1, 0, 0.15); r.armR.rotation.set(-1.1, 0, -0.15); r.head.rotation.x = 0.22; }
  if (a === 'cook') { r.armR.rotation.set(-1.0, 0, -0.3 + Math.sin(f.ph * 5) * 0.25); r.armL.rotation.set(-0.7, 0, 0.2); r.head.rotation.x = 0.25; }
  if (a === 'lift') { const k = (Math.sin(f.ph * 2.6) + 1) / 2; r.armL.rotation.set(-0.2 - k * 2.3, 0, 0.15); r.armR.rotation.set(-0.2 - k * 2.3, 0, -0.15); }
  if (a === 'squat') { const k = (Math.sin(f.ph * 2.2) + 1) / 2; r.legL.rotation.x = r.legR.rotation.x = -k * 1.2; r.rig.position.y = -k * 0.28; r.rig.rotation.x = k * 0.35; r.armL.rotation.x = r.armR.rotation.x = -1.4; }
  if (a === 'kneel') { r.legL.rotation.x = r.legR.rotation.x = -1.6; y -= 0.18; r.rig.rotation.x = 0.3; r.armL.rotation.x = r.armR.rotation.x = -0.9 + Math.sin(f.ph * 3) * 0.2; r.head.rotation.x = 0.3; }
  if (a === 'wipe') { r.armR.rotation.set(-1.2, Math.sin(f.ph * 4) * 0.5, -0.2); }
  if (a === 'guitar') { r.legL.rotation.x = r.legR.rotation.x = -1.45; y += 0.32; r.armR.rotation.set(-0.7 + Math.sin(f.ph * 14) * 0.22, 0, -0.25); r.armL.rotation.set(-1.15, 0, 0.95); }
  if (a === 'sleep') { rx = -Math.PI / 2; y += 0.72; r.eyes.forEach(e => { e.scale.y = 0.12; }); } else r.eyes.forEach(e => { e.scale.y = Math.sin(f.ph * 0.7) > 0.985 ? 0.15 : 1; });
  if (a === 'stand') r.head.rotation.y = Math.sin(f.ph * 0.5) * 0.3;
  const dP = Math.hypot(P.x - f.x, P.z - f.z);
  if (a !== 'sleep' && dP < 2.6 && a !== 'lift' && a !== 'squat') r.head.rotation.y = Math.max(-0.9, Math.min(0.9, Math.atan2(P.x - f.x, P.z - f.z) - f.yaw));
  f.g.position.set(f.x, y, f.z); f.g.rotation.set(rx, f.yaw, 0, 'YXZ');
}
function nearFig() { const H = HOMES[curHome]; if (!H) return null; let best = null, bd = 2.3; Object.values(H.figs).forEach(f => { if (!f.g.visible) return; const d = Math.hypot(P.x - f.x, P.z - f.z); if (d < bd) { bd = d; best = f; } }); return best; }
function homeTalk(f) {
  const n = f.n, H = HOMES[curHome];
  if (f.anim === 'sleep') { say(n.name, 'Zzz … zzz … (' + n.name + ' is fast asleep. Better tiptoe out.)', n.voice); bubbleNpc = {x: f.x, z: f.z, g: f.g, inside: false}; return; }
  n.talks++;
  const pool = ((H.talk && H.talk[n.name]) || []).concat(n.general());
  let line = n.talks === 1 ? `Oh, hello! Welcome to my place. ${n.intro}` : pool[Math.floor(Math.random() * pool.length)];
  if (line === n.lastLine) line = pool[(pool.indexOf(line) + 1) % pool.length];
  n.lastLine = line; say(n.name, line, n.voice); bubbleNpc = {x: f.x, z: f.z, g: {position: {y: f.g.position.y - 0.3}}, inside: false};
}
function enterHome(id) {
  const H = HOMES[id]; if (!H || transition) return;
  if (!H.built) buildRoom(H);
  const own = ownersOf(H)[0];
  H.exit = H.exitAt ? H.exitAt() : {x: own.hut.door.x, z: own.hut.door.z + 1.0};
  homeRoomsOff(); curHome = id; H.g.visible = true; placeFigs(H);
  goPlace('home', null, H.card || null);
}
function leaveHome() { const H = HOMES[curHome]; goPlace(H.world, H.exit, H.cardOut || null); }
function updateHome(dt) {
  const H = HOMES[curHome]; if (!H) return;
  Object.values(H.figs).forEach(f => { if (f.g.visible) poseFig(f, dt); });
  (H.glow || []).forEach((m, i) => { m.material.color.setHSL(0.07, 1, 0.55 + Math.sin(t * 9 + i) * 0.06); });
  homeLamp.intensity = 0.35 + 0.8 * (1 - smooth(0.15, 0.7, env.day));
  if (H.update) H.update(dt, H);
  if (!transition && !seat && P.z > H.d / 2 - 0.5 && Math.abs(P.x - (H.doorX || 0)) < 0.75) leaveHome();
}
XACT.hometalk = { where: 'home', label: () => { const f = nearFig(); return f ? (f.anim === 'sleep' ? `whisper to ${f.n.name}` : `talk to ${f.n.name}`) : 'talk'; }, test: () => !!nearFig(), run() { homeTalk(nearFig()); } };
const nearHomeAct = () => { const H = HOMES[curHome]; if (!H) return null; let best = null, bd = 9; H.acts.forEach(a => { const d = Math.hypot(P.x - a.x, P.z - a.z); if (d < a.r && d < bd) { bd = d; best = a; } }); return best; };
XACT.homeact = { where: 'home', label: () => { const a = nearHomeAct(); return a ? (typeof a.label === 'function' ? a.label() : a.label) : ''; }, test: () => !held && !!nearHomeAct(), run() { nearHomeAct().run(); } };
const nearHomeSeat = () => { const H = HOMES[curHome]; if (!H) return -1; let bi = -1, bd = 1.0; H.seats.forEach((s, i) => { const d = Math.hypot(P.x - s.out.x, P.z - s.out.z), d2 = Math.hypot(P.x - s.x, P.z - s.z); if (Math.min(d, d2) < bd) { bd = Math.min(d, d2); bi = i; } }); return bi; };
XACT.homeseat = { where: 'home', label: () => { const H = HOMES[curHome], s = H && H.seats[nearHomeSeat()]; return s && s.lie ? 'lie down' : 'sit down'; }, test: () => !held && nearHomeSeat() >= 0, run() {
  const H = HOMES[curHome], i = nearHomeSeat(), s = H.seats[i], k = 'home_' + H.id + '_' + i;
  SEATS[k] = {x: s.x, z: s.z, yaw: s.yaw, y: s.y, gy: 0, floor: 0, standY: 0, lie: !!s.lie, out: s.out, msg: s.msg}; sitDown(k); } };
function drawHomePlan(g, w, h) {
  const H = HOMES[curHome]; g.fillStyle = '#f4efe4'; g.fillRect(0, 0, w, h); if (!H) return;
  const sc = Math.min((w - 40) / H.w, (h - 90) / H.d), ox = w / 2, oz = h / 2 + 20;
  g.fillStyle = '#e2d2b4'; g.fillRect(ox - H.w / 2 * sc, oz - H.d / 2 * sc, H.w * sc, H.d * sc); g.strokeStyle = '#5e3c22'; g.lineWidth = 3; g.strokeRect(ox - H.w / 2 * sc, oz - H.d / 2 * sc, H.w * sc, H.d * sc);
  g.fillStyle = '#c9b48a'; H.cols.forEach(c => { if (c.r) { g.beginPath(); g.arc(ox + c.x * sc, oz + c.z * sc, c.r * sc, 0, 7); g.fill(); } else g.fillRect(ox + c.x0 * sc, oz + c.z0 * sc, (c.x1 - c.x0) * sc, (c.z1 - c.z0) * sc); });
  g.fillStyle = '#3f8f5a'; g.fillRect(ox + ((H.doorX || 0) - 0.55) * sc, oz + H.d / 2 * sc - 3, 1.1 * sc, 6);
  Object.values(H.figs).forEach(f => { if (!f.g.visible) return; g.fillStyle = NPC_COL[f.n.name] || '#888'; g.beginPath(); g.arc(ox + f.x * sc, oz + f.z * sc, 7, 0, 7); g.fill(); });
  g.fillStyle = '#e2453a'; g.beginPath(); g.arc(ox + P.x * sc, oz + P.z * sc, 8, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
  g.fillStyle = '#5e3c22'; g.font = '800 22px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText(H.title, w / 2, 34);
  g.font = '600 15px Nunito, sans-serif'; g.fillText('The green line is the door', w / 2, h - 18);
}
const mugAt = (R, x, y, z, c = '#f2e6d0') => { R.cyl(0.05, 0.045, 0.1, c, x, y + 0.05, z); };
const yum = (txt, hearts = true) => { if (hearts) heartsAt(P.x, py + 2.0, P.z, 2); toast(txt); };

/* ======================= DIE HÄUSER ======================= */
// --- Berg ---
defHome('toni', {title: 'Toni\'s hut', world: 'out', owners: ['Toni'], w: 9, d: 7, wall: '#e9dcc4', floor: '#a8784a', beam: '#5e3c22',
  hello: () => NPCS.find(n => n.name === 'Toni').inside ? 'Toni\'s cosy hut. It smells of firewood and fresh herbs.' : 'Toni is outside, but up here nobody locks the door.',
  spots: {Toni: {x: 2.6, z: 0.4, yaw: -Math.PI / 2, anim: 'sitread'}}, night: {Toni: {x: -3.0, z: -1.5, yaw: 0, anim: 'sleep'}},
  talk: {Toni: ['Make yourself at home! Tea is on the stove.', 'Every log in that pile I chopped myself.', 'The herbs on the windowsill are from my garden.', 'I write letters to my sister in Vienna every week. By hand!']},
  furnish(R) {
    R.window(-1.6); R.window(1.8);
    R.bed(-3.0, -1.5, 2.1, 1.2, '#2f5f9a'); R.box(0.5, 0.5, 0.45, '#6b4528', -1.95, 0.25, -2.6); mugAt(R, -1.95, 0.5, -2.6);
    R.stove(3.6, -2.7); R.box(1.2, 0.9, 0.5, '#6b4528', 3.6, 0.45, -1.4, true); for (let i = 0; i < 9; i++) R.cyl(0.08, 0.08, 0.48, '#8a5a36', 3.25 + (i % 3) * 0.32, 0.98 + Math.floor(i / 3) * 0.15, -1.4).rotation.x = Math.PI / 2;
    R.rug(2.6, 1.8, '#a5442a', 1.6, 0.6, '#d9a52f'); R.chair(2.6, 0.4, -Math.PI / 2, '#7a4c2c'); R.table(1.4, 0.4, 1.0, 0.8); mugAt(R, 1.3, 0.8, 0.3); R.box(0.3, 0.02, 0.22, '#f2ece0', 1.55, 0.8, 0.5, false);
    R.shelf(-0.2, 1.4); [-2.2, -1.4].forEach((x, i) => R.plant(x, 2.6, 0.8, i ? '#5f9a4a' : '#3f8f5a'));
    for (let i = 0; i < 5; i++) R.cyl(0.06, 0.05, 0.12, '#b5602f', -2.2 + i * 0.25, 1.08, -3.33); // Kräutertöpfe
    R.frame(-3.4, 1.7, 0.6, 0.45, (g, w, h) => { g.fillStyle = '#8fc4ec'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a8a9a'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.5, h * 0.2); g.lineTo(w, h); g.fill(); }, 'left');
    R.table(-2.4, 1.6, 1.1, 0.6, '#8a5a36'); R.chair(-2.4, 2.2, Math.PI, '#7a4c2c'); for (let i = 0; i < 4; i++) R.box(0.2, 0.01, 0.14, '#f6f1e6', -2.7 + i * 0.2, 0.8, 1.5 + (i % 2) * 0.05, false);
    R.act(3.6, -1.9, 1.3, 'warm your hands at the stove', () => yum('Ahh, toasty! The stove crackles happily.'));
    R.act(-2.4, 1.0, 1.1, 'read Toni\'s letters', () => toast('"Dear Lisi, the cows send greetings and the new neighbour seems lovely …" Oh! That\'s about you.'));
  }});
defHome('sarah', {title: 'Sarah\'s hut', world: 'out', owners: ['Sarah'], w: 9, d: 7, wall: '#f3ece4', floor: '#c49a6c', beam: '#6b4f8a', trim: '#f8f4ee',
  hello: () => NPCS.find(n => n.name === 'Sarah').inside ? 'Sarah\'s hut: paintings everywhere and a basket of fresh eggs.' : 'Sarah is out with her chickens, but come on in.',
  spots: {Sarah: {x: -2.4, z: 0.95, yaw: Math.PI, anim: 'wipe'}}, night: {Sarah: {x: 3.0, z: -1.6, yaw: 0, anim: 'sleep'}},
  talk: {Sarah: ['Gisela laid two eggs today. She is my star chicken.', 'I paint every morning, before the chickens wake up.', 'Want an egg? I have way too many.', 'This painting? That is the view from your hut!']},
  furnish(R) {
    R.window(-2.6); R.window(3.0, 1.2);
    R.bed(3.0, -1.6, 2.1, 1.3, '#8a63c9', '#fff4fa');
    const ez = new THREE.Group(); ez.position.set(-2.4, 0, 0.0); R.g.add(ez); [-0.3, 0.3].forEach(dx => link([dx, 0, 0.2], [dx * 0.3, 1.9, 0], 0.03, '#8a5a36', ez)); link([0, 0, -0.35], [0, 1.8, 0], 0.03, '#8a5a36', ez);
    add(new THREE.PlaneGeometry(0.9, 0.7), wallArt((g, w, h) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#b38fd9'); s.addColorStop(0.6, '#f2b8a0'); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = '#5a6a8a'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.35, h * 0.35); g.lineTo(w * 0.6, h * 0.6); g.lineTo(w * 0.8, h * 0.3); g.lineTo(w, h); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w * 0.3, h * 0.42); g.lineTo(w * 0.35, h * 0.35); g.lineTo(w * 0.4, h * 0.42); g.fill(); }), -2.4, 1.3, 0.12, ez, false);
    ez.children[ez.children.length - 1].position.set(0, 1.3, 0.12); ez.rotation.y = 0.15; H_cols(R, -2.4, 0.0, 0.45);
    R.rug(2.2, 1.4, '#b38fd9', 1.2, 1.6); R.box(1.9, 0.02, 0.6, '#3f8f6a', 1.2, 0.02, 1.6, false); // Yogamatte
    R.frame(-1.4, 1.7, 0.8, 0.55, (g, w, h) => { g.fillStyle = '#f6e7c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#b5532a'; g.beginPath(); g.ellipse(w / 2, h * 0.6, 26, 20, 0, 0, 7); g.fill(); g.fillStyle = '#e2453a'; g.beginPath(); g.moveTo(w / 2 + 10, h * 0.3); g.lineTo(w / 2 + 16, h * 0.42); g.lineTo(w / 2 + 6, h * 0.42); g.fill(); g.fillStyle = '#d9a52f'; g.beginPath(); g.moveTo(w / 2 + 26, h * 0.55); g.lineTo(w / 2 + 34, h * 0.6); g.lineTo(w / 2 + 26, h * 0.64); g.fill(); }, 'left');
    R.frame(1.4, 1.6, 0.6, 0.6, (g, w, h) => { g.fillStyle = '#e8f4f0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { g.fillStyle = ['#e2453a', '#d9a52f', '#8a63c9', '#3f8f5a'][i % 4]; g.beginPath(); g.arc(20 + i * 14, 50 + Math.sin(i) * 20, 9, 0, 7); g.fill(); } }, 'left');
    R.kitchen(0.2, 2.0); R.table(-0.4, 0.6, 1.0, 0.7);
    const bk = R.cyl(0.22, 0.16, 0.18, '#c9a66a', -0.4, 0.87, 0.6); for (let i = 0; i < 5; i++) R.ball(0.055, i % 2 ? '#f6e7d4' : '#e8c9a8', -0.5 + (i % 3) * 0.09, 0.98, 0.55 + Math.floor(i / 3) * 0.1).scale.y = 1.3;
    R.chair(-0.4, 1.15, Math.PI); R.plant(3.8, 2.6, 0.9); R.plant(-3.9, -2.6, 1.1, '#5f9a4a');
    R.act(-0.4, 0.6, 1.2, 'take a fresh egg from the basket', () => yum('A warm brown egg. Sarah writes the date on every one.'));
    R.act(-2.4, 0.9, 1.2, 'admire Sarah\'s painting', () => toast('A purple sunset over the summit. Signed: Sarah ♥'));
    R.act(1.2, 1.6, 1.0, 'do a sun salutation', () => { action = {type: 'custom', t: 0, custom(dt, A) { const k = Math.sin(Math.min(1, A.t / 2) * Math.PI); ch.armL.rotation.set(0, 0, 2.8 * k); ch.armR.rotation.set(0, 0, -2.8 * k); if (A.t > 2.1) { action = null; yum('Namaste. You feel very bendy.'); } }}; });
  }});
defHome('jonas', {title: 'Jonas\' hut', world: 'out', owners: ['Jonas'], w: 9, d: 7, wall: '#e6dccb', floor: '#9a6a44', beam: '#4a3020',
  hello: () => NPCS.find(n => n.name === 'Jonas').inside ? 'Jonas\' place: a guitar, a dog bed and a fridge full of sausages.' : 'Jonas is out, probably grilling. The door is open.',
  spots: {Jonas: {x: 1.6, z: -0.25, yaw: 0, anim: 'guitar', y: 0}}, night: {Jonas: {x: -3.0, z: -1.5, yaw: 0, anim: 'sleep'}},
  talk: {Jonas: ['I am writing a song about the mountains. It has three chords. All of them.', 'Biscuit sleeps in that basket. Mostly on my bed though.', 'Grill sauce recipe? Top secret!', 'Those running shoes have done 2000 km.']},
  furnish(R) {
    R.window(-1.4); R.window(2.4, 1.2);
    R.bed(-3.0, -1.5, 2.1, 1.3, '#d9a52f'); R.sofa(1.6, -0.3, 0, '#6a7a5a', 2.0);
    R.rug(2.6, 1.7, '#3f5a6a', 1.6, 1.2); R.table(1.6, 1.5, 1.0, 0.6, '#5e3c22', 0.42); R.cyl(0.04, 0.03, 0.22, '#3f8f5a', 1.4, 0.54, 1.5); R.cyl(0.04, 0.03, 0.22, '#7a3a1a', 1.7, 0.54, 1.5);
    const gst = new THREE.Group(); gst.position.set(3.7, 0, 0.6); gst.rotation.set(0, -0.6, 0.15); R.g.add(gst); add(sph(1, 14), '#b5713a', 0, 0.45, 0, gst).scale.set(0.2, 0.22, 0.07); add(sph(1, 14), '#b5713a', 0, 0.68, 0, gst).scale.set(0.15, 0.15, 0.07); add(box(0.06, 0.5, 0.03), '#3a2414', 0, 1.0, 0.02, gst);
    R.box(0.5, 0.55, 0.4, '#1e1e22', 3.7, 0.28, -0.4); R.box(0.4, 0.3, 0.02, '#3a3a3a', 3.7, 0.33, -0.19, false); // Verstärker
    R.cyl(0.42, 0.42, 0.16, '#a5442a', -2.9, 0.08, 1.4, true); R.ball(0.12, '#f2e6d0', -2.75, 0.2, 1.35).scale.set(1.6, 0.6, 0.6); // Hundekorb mit Knochen
    R.box(0.7, 1.8, 0.6, '#e8e8ea', 3.8, 0.9, -2.9); R.box(0.02, 0.5, 0.02, '#888', 3.47, 1.2, -2.58, false);
    [0.0, 0.8].forEach((px, i) => R.frame(px, 1.75, 0.5, 0.7, (g, w, h) => { g.fillStyle = i ? '#1e2a4a' : '#7a1f3d'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2e6d0'; g.font = '800 18px sans-serif'; g.textAlign = 'center'; g.fillText(i ? 'ROCK' : 'GRILL', w / 2, h / 2); g.fillText(i ? 'ON' : 'KING', w / 2, h / 2 + 22); }));
    R.box(0.32, 0.12, 0.2, '#e2453a', -1.2, 0.06, 2.6, false); R.box(0.32, 0.12, 0.2, '#e2453a', -0.85, 0.06, 2.65, false);
    R.act(3.7, 0.9, 1.2, 'strum Jonas\' guitar', () => { try { [0, 0.12, 0.24].forEach((d, i) => formant('triangle', [196, 247, 294][i], actx.currentTime + d, 1.2, 0.06, 1200, 1, 196, 196)); } catch (e) {} toast('Strum! G major. Jonas: "A natural!"'); });
    R.act(3.8, -2.3, 1.2, 'peek into the fridge', () => toast('Sausages, sausages, grill cheese, a lonely lettuce and 14 kinds of sauce.'));
  }});
defHome('hanno', {title: 'Hanno and Fiete\'s farmhouse', world: 'out', owners: ['Hanno', 'Fiete'], w: 10, d: 7, wall: '#f2e8d6', floor: '#9a6a44', beam: '#5e3c22', trim: '#b8452a',
  hello: () => { const o = ownersOf(HOMES.hanno).filter(n => n.inside).map(n => n.name); return o.length ? `The farmhouse. ${o.join(' and ')} ${o.length > 1 ? 'are' : 'is'} home.` : 'The farmhouse. Hanno and Fiete are out with the pigs.'; },
  spots: {Hanno: {x: -1.6, z: -0.6, yaw: Math.PI / 2, anim: 'sit'}, Fiete: {x: 2.6, z: 1.2, yaw: -0.6, anim: 'kneel'}}, night: {Hanno: {x: -3.6, z: -1.3, yaw: 0, anim: 'sleep'}, Fiete: {x: 3.9, z: -1.7, yaw: 0, anim: 'sleep'}},
  talk: {Hanno: ['Coffee? The Kachelofen keeps the whole house warm.', 'Fiete drew all of those pig pictures.', 'Those rosettes? Frieda won Best Sow three years running!'], Fiete: ['Look, my tractor can pull TWO pigs!', 'I drew Lotti. She is the spotty one.', 'Papa snores louder than the pigs.']},
  furnish(R) {
    R.window(-2.6); R.window(1.4, 1.3);
    R.bed(-3.6, -1.3, 2.2, 1.4, '#b8452a'); R.bed(3.9, -1.7, 1.6, 0.95, '#3f8f5a', '#fff');
    R.box(1.3, 1.6, 1.0, '#3f7f8a', -0.6, 0.8, -2.85); for (let i = 0; i < 4; i++) R.box(1.32, 0.04, 1.02, '#2f6a74', -0.6, 0.3 + i * 0.4, -2.85, false); // Kachelofen
    R.table(-0.6, -0.6, 1.6, 0.9, '#8a5a36'); R.chair(-1.6, -0.6, Math.PI / 2); R.chair(0.4, -0.6, -Math.PI / 2); mugAt(R, -1.0, 0.8, -0.6); R.cyl(0.18, 0.18, 0.04, '#d9a52f', -0.4, 0.82, -0.5);
    R.rug(2.0, 1.6, '#3f8f5a', 2.6, 1.3, '#a5d8a0'); const tr = new THREE.Group(); tr.position.set(2.9, 0, 1.5); tr.rotation.y = 0.5; R.g.add(tr); add(box(0.3, 0.14, 0.18), '#e2453a', 0, 0.12, 0, tr); add(box(0.12, 0.12, 0.14), '#e2453a', -0.06, 0.24, 0, tr); [[0.1, 0.08], [-0.1, 0.1]].forEach(([x, r]) => [-1, 1].forEach(s => { const w = add(cyl(r, r, 0.04, 12), '#2a2a2a', x, r, s * 0.1, tr, false); w.rotation.x = Math.PI / 2; }));
    for (let i = 0; i < 3; i++) { const pg = new THREE.Group(); pg.position.set(2.2 + i * 0.25, 0, 1.1 + (i % 2) * 0.2); R.g.add(pg); add(sph(1, 10), '#f6b8c0', 0, 0.08, 0, pg).scale.set(0.07, 0.06, 0.1); }
    [2.5, 3.4, 4.3].forEach((x, i) => R.frame(x, 1.85, 0.42, 0.32, (g, w, h) => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h); g.fillStyle = '#f6a0b0'; g.beginPath(); g.ellipse(w / 2, h / 2 + 6, 30, 20, 0, 0, 7); g.fill(); g.fillStyle = '#e88a9a'; g.beginPath(); g.arc(w / 2 + 28, h / 2 + 2, 9, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(w / 2 + 18, h / 2 - 4, 2.5, 0, 7); g.fill(); if (i === 1) { g.fillStyle = '#222'; g.beginPath(); g.arc(w / 2 - 6, h / 2 + 2, 7, 0, 7); g.fill(); } }));
    [0, 1, 2].forEach(i => R.onWall(M(['#2f5f9a', '#c0392b', '#d9a52f'][i]), -4.95, 1.6 + i * 0.0, 0.2, 0.28, 'left').position.z = -0.6 + i * 0.35);
    R.box(0.6, 0.35, 0.3, '#3a5a3a', 4.6, 0.175, 2.7, false); R.box(0.6, 0.35, 0.3, '#3a5a3a', 4.0, 0.175, 2.7, false); // Gummistiefel
    R.act(2.6, 1.6, 1.1, 'play tractor with Fiete', () => toast('Brrrrm! The tractor pulls three wooden piglets around the rug. Fiete approves.'));
    R.act(-4.3, -0.3, 1.2, 'look at the prize rosettes', () => toast('Best Sow 2023, 2024, 2025: Frieda. Best Piglet Name: "Bömmel" (Fiete).'));
  }});
// --- Hamburg ---
defHome('hein', {title: 'Hein\'s houseboat', world: 'hh', owners: ['Hein'], w: 9, d: 5, wall: '#e8dcc4', floor: '#7a5232', beam: '#1e2a4a', trim: '#1e2a4a', plankLine: '#5e3c22',
  hello: () => HH_NPCS.find(n => n.name === 'Hein').inside ? 'Hein\'s houseboat. It rocks gently. Mind your head!' : 'Hein is at his kiosk. His houseboat is never locked.',
  spots: {Hein: {x: 1.8, z: -0.4, yaw: Math.PI / 2, anim: 'sitread'}}, night: {Hein: {x: -3.0, z: -1.0, yaw: Math.PI / 2, anim: 'sleep'}},
  talk: {Hein: ['Forty years at sea, now I sell fish rolls. Best decision ever.', 'That chart is from my first ship, the Anna Lena.', 'Moin! Kettle is on.']},
  furnish(R, H) {
    [-2.4, 0, 2.4].forEach(x => { R.onWall(M('#c9a66a'), x, 1.6, 0.7, 0.7); R.onWall(VIEW_MAT.hh, x, 1.6, 0.56, 0.56).position.z += 0.005; });
    R.bed(-3.3, -0.9, 1.0, 2.0, '#1e2a4a', '#f2ece0', Math.PI / 2);
    const wh = new THREE.Group(); wh.position.set(3.9, 1.3, -1.9); R.g.add(wh); const rim = add(new THREE.TorusGeometry(0.42, 0.04, 8, 24), '#8a5a36', 0, 0, 0, wh); for (let i = 0; i < 8; i++) { const sp = add(cyl(0.025, 0.025, 1.1, 6), '#8a5a36', 0, 0, 0, wh, false); sp.rotation.z = i * Math.PI / 8; } R.box(0.2, 1.3, 0.2, '#6b4528', 3.9, 0.65, -2.1); H.wheel = wh;
    R.chair(1.8, -0.4, Math.PI / 2, '#5e3c22'); R.table(0.8, -0.4, 0.9, 0.8, '#6b4528'); mugAt(R, 0.7, 0.8, -0.5, '#1e2a4a');
    R.frame(0.9, 1.75, 1.0, 0.6, (g, w, h) => { g.fillStyle = '#e8dcb0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f5f9a'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x < w; x += 6) g.lineTo(x, h * 0.6 + Math.sin(x * 0.1) * 12); g.stroke(); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(w * 0.7, h * 0.4, 4, 0, 7); g.fill(); });
    R.box(0.5, 0.5, 0.5, '#4a7a9a', -1.4, 0.25, 1.6); R.cyl(0.03, 0.03, 1.4, '#6b4528', -4.2, 0.7, 1.6, true);
    const lt = add(sph(0.12, 10), new THREE.MeshBasicMaterial({color: '#ffd27a'}), -1.4, 2.1, 0.0, R.g, false);
    R.act(3.9, -1.1, 1.2, 'spin the ship\'s wheel', () => { H.spin = 2.5; toast('Full steam ahead! (The houseboat stays where it is.)'); });
    R.act(0.9, -1.6, 1.1, 'study the sea chart', () => toast('An old chart of the North Sea. Someone marked "best fish rolls" on Helgoland.'));
  },
  update(dt, H) { H.g.rotation.z = Math.sin(t * 0.9) * 0.012; if (H.wheel) { H.spin = Math.max(0, (H.spin || 0) - dt); H.wheel.rotation.z += dt * H.spin * 3; } }});
defHome('merle', {title: 'Merle\'s flat (7th floor)', world: 'hh', owners: ['Merle'], w: 10, d: 7, wall: '#f4f4f2', floor: '#c9b48a', beam: '#3a4a5a', trim: '#3a4a5a', card: '🛗  Up to the 7th floor …', cardOut: '🛗  Back down …',
  exitAt: () => ({x: TOWER.x + 0.5, z: -1.4}),
  hello: () => HH_NPCS.find(n => n.name === 'Merle').inside ? 'Merle\'s flat. Photos everywhere, and a bike on the wall.' : 'Merle is out jogging. She left the door open for you.',
  spots: {Merle: {x: -2.0, z: 0.6, yaw: 0.4, anim: 'sitread', y: 0}}, night: {Merle: {x: 3.4, z: -1.6, yaw: 0, anim: 'sleep'}},
  talk: {Merle: ['Every photo on that wall is from a sunrise run.', 'Floor seven is perfect: high enough for the view, low enough for the stairs.', 'Want to join my Sunday run along the Elbe?']},
  furnish(R) {
    R.onWall(VIEW_MAT.hh, -1.0, 1.45, 3.2, 1.7); R.onWall(M('#3a4a5a'), -1.0, 1.45, 3.3, 1.8).position.z -= 0.01;
    R.bed(3.4, -1.6, 2.1, 1.4, '#e8743a'); R.sofa(-2.0, 0.4, 0.4, '#5a7a9a', 1.8);
    for (let i = 0; i < 9; i++) R.frame(-1.6 + (i % 3) * 0.5, 1.4 + Math.floor(i / 3) * 0.45, 0.34, 0.26, (g, w, h) => { const c = ['#f2b8a0', '#8fc4ec', '#f6d27a', '#b38fd9'][i % 4]; g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#3a4a5a'; g.fillRect(0, h * 0.7, w, h * 0.3); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w * 0.7, h * 0.4, 8, 0, 7); g.fill(); }, 'left');
    const bk = new THREE.Group(); bk.position.set(2.0, 1.6, -3.38); R.g.add(bk); [-0.45, 0.45].forEach(x => { const wl = add(new THREE.TorusGeometry(0.3, 0.025, 6, 20), '#222', x, 0, 0, bk); }); link([-0.45, 0, 0], [0, 0.25, 0], 0.025, '#e2453a', bk); link([0, 0.25, 0], [0.45, 0, 0], 0.025, '#e2453a', bk); link([-0.1, 0.3, 0], [0.25, 0.3, 0], 0.025, '#222', bk);
    R.shelf(4.6, 1.0, 1.9, 'right', true, 1.6); R.plant(-4.4, 2.6, 1.2); R.lamp(-0.6, -0.4);
    R.box(0.35, 0.25, 0.22, '#222', -0.9, 0.86, 1.3, false); R.table(-0.9, 1.3, 0.9, 0.6, '#f2ece0', 0.8);
    R.act(-4.3, -1.0, 1.2, 'look at Merle\'s photo wall', () => toast('Sunrises over the Elbe, the Michel in fog, a heron on a pontoon. Merle has a good eye.'));
    R.act(-0.9, 1.9, 1.0, 'peek through Merle\'s camera', () => toast('Click! You took a photo of … the ceiling. Merle: "Art!"'));
  }});
defHome('oma', {title: 'Oma Petersen\'s house', world: 'hh', owners: ['Oma Petersen'], w: 9, d: 7, wall: '#f4ead8', floor: '#8a5a36', beam: '#6b2f2a', trim: '#f2ece0',
  hello: () => HH_NPCS.find(n => n.name === 'Oma Petersen').inside ? 'Oma Petersen\'s living room. It smells of tea and butter cake.' : 'Oma Petersen is out walking Krümel. There is cake on the table anyway.',
  spots: {'Oma Petersen': {x: -2.2, z: 0.2, yaw: Math.PI / 2 - 0.3, anim: 'knit'}}, night: {'Oma Petersen': {x: 3.2, z: -1.5, yaw: 0, anim: 'sleep'}},
  talk: {'Oma Petersen': ['Have a piece of Butterkuchen, min Deern. You are too thin.', 'I am knitting Krümel a winter jumper. Red, of course.', 'That clock belonged to my grandfather. It is always four minutes late.', 'Tea with rock candy and cream. Proper Frisian style!']},
  furnish(R, H) {
    R.window(-1.6); R.window(1.4, 1.2);
    R.bed(3.2, -1.5, 2.1, 1.3, '#c0392b', '#fff');
    const arm = new THREE.Group(); arm.position.set(-2.2, 0, 0.2); arm.rotation.y = Math.PI / 2 - 0.3; R.g.add(arm); add(box(0.8, 0.4, 0.75), '#7a3a4a', 0, 0.2, 0, arm); add(box(0.8, 0.7, 0.18), '#7a3a4a', 0, 0.6, -0.32, arm); [-1, 1].forEach(s => add(box(0.14, 0.32, 0.75), '#7a3a4a', s * 0.36, 0.5, 0, arm)); H.cols.push({x: -2.2, z: 0.2, r: 0.5});
    R.table(-0.7, 0.4, 0.9, 0.9, '#6b4528'); R.cyl(0.5, 0.5, 0.01, '#f6f1e6', -0.7, 0.81, 0.4);
    R.cyl(0.16, 0.16, 0.08, '#e8c060', -0.6, 0.85, 0.35); R.box(0.1, 0.04, 0.12, '#e8c060', -0.95, 0.83, 0.6, false); mugAt(R, -0.45, 0.8, 0.6, '#2f5f9a'); mugAt(R, -0.9, 0.8, 0.15, '#2f5f9a');
    R.chair(0.2, 0.4, -Math.PI / 2, '#6b4528');
    R.box(0.5, 2.1, 0.35, '#5e3c22', 4.1, 1.05, -2.9); add(cyl(0.18, 0.18, 0.03, 16), '#f2ece0', 4.1, 1.7, -2.71, R.g, false).rotation.x = Math.PI / 2; H.pend = add(box(0.03, 0.5, 0.02), '#d9a52f', 4.1, 0.9, -2.71, R.g, false);
    for (let i = 0; i < 12; i++) R.onWall(M(i % 2 ? '#ffffff' : '#2f5f9a'), -4.15 + (i % 6) * 0.22, 1.3 + Math.floor(i / 6) * 0.22, 0.2, 0.2); // Friesenkacheln
    R.cyl(0.4, 0.4, 0.14, '#c0392b', 1.6, 0.07, 2.4, true); R.ball(0.24, '#f2e6d0', 1.6, 0.2, 2.4).scale.y = 0.4;
    R.box(1.2, 0.8, 0.4, '#6b4528', -3.6, 0.4, -2.85); const bot = add(sph(1, 12), new THREE.MeshToonMaterial({color: '#bfe6e0', gradientMap: grad, transparent: true, opacity: 0.5}), -3.6, 1.02, -2.85, R.g, false); bot.scale.set(0.3, 0.13, 0.13); R.box(0.2, 0.12, 0.02, '#f2ece0', -3.6, 1.04, -2.85, false);
    [2.6, 3.3].forEach((x, i) => R.frame(x, 1.9, 0.36, 0.44, (g, w, h) => { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a5a4a'; g.beginPath(); g.arc(w / 2, h * 0.4, 16, 0, 7); g.fill(); g.fillRect(w / 2 - 20, h * 0.6, 40, 40); }));
    R.act(-0.7, 1.15, 1.2, 'have a piece of butter cake', () => yum('Mmmh, Butterkuchen! Oma Petersen\'s secret: "More butter."'));
    R.act(4.1, -2.2, 1.1, 'wind the grandfather clock', () => toast('Tick, tock. Still four minutes late. Some things never change.'));
    R.act(-3.6, -2.2, 1.1, 'look at the ship in a bottle', () => toast('A tiny three-master in a bottle. Opa Petersen built it at sea in 1962.'));
  },
  update(dt, H) { if (H.pend) H.pend.rotation.z = Math.sin(t * 2.2) * 0.25; }});
// --- Raja Ampat ---
defHome('yosi', {title: 'Yosi\'s homestay', world: 'ra', owners: ['Yosi'], w: 10, d: 7, wall: '#e8d8b0', wall2: '#dcc894', floor: '#c9a66a', beam: '#6b4528', plankLine: '#a5844a',
  hello: () => RA_NPCS.find(n => n.name === 'Yosi').inside ? 'Yosi\'s homestay. Shoes off, sea breeze on.' : 'Yosi is out. The homestay is always open for guests.',
  spots: {Yosi: {x: 1.4, z: -2.2, yaw: 0, anim: 'cook'}}, night: {Yosi: {x: -3.6, z: -1.4, yaw: 0, anim: 'sleep'}},
  talk: {Yosi: ['Selamat datang! Welcome! Sit, eat!', 'The dive board has today\'s tips. Mantas at the cleaning station this afternoon!', 'My grandmother taught me this sambal. Very spicy. Very good.']},
  furnish(R) {
    R.window(-1.8, 1.8, 1.0); R.window(3.4, 1.2, 1.0);
    R.bed(-3.6, -1.4, 2.0, 1.3, '#d9652f', '#f2e6d0'); add(new THREE.ConeGeometry(0.9, 2.0, 12, 1, true), new THREE.MeshToonMaterial({color: '#ffffff', gradientMap: grad, transparent: true, opacity: 0.35, side: THREE.DoubleSide}), -3.6, 1.6, -1.4, R.g, false);
    R.kitchen(1.4, 2.4, '#b5844a', '#6b4528'); R.rug(3.2, 2.0, '#d9a52f', 0.4, 1.0, '#c0392b');
    R.table(0.4, 1.0, 1.6, 0.9, '#6b4528', 0.35); ['#e2453a', '#f2e6d0', '#e8c060'].forEach((c, i) => R.cyl(0.13, 0.1, 0.06, c, -0.1 + i * 0.45, 0.4, 1.0));
    [[-0.6, 1.0], [1.4, 1.0], [0.4, 1.9]].forEach(([x, z]) => { R.box(0.55, 0.06, 0.55, '#8a3b34', x, 0.03, z, false); R.seat(x, z, Math.atan2(0.4 - x, 1.0 - z), 0.05, {x: x + (x - 0.4) * 0.5, z: z + 0.6}, 'Sitting on the floor cushion. Walk or press F to get up'); });
    R.text('DIVE TIPS', 4.7, 1.9, 1.2, 0.3, '#2fb6c9', '#ffffff', 'right').position.z = 0.6; R.onWall(wallArt((g, w, h) => { g.fillStyle = '#f2ece0'; g.fillRect(0, 0, w, h); g.fillStyle = '#1e2a4a'; g.font = '600 12px sans-serif'; ['Mantas: afternoon', 'Turtles: lagoon', 'Wreck: back side', 'Sharks: reef edge'].forEach((s, i) => g.fillText(s, 8, 20 + i * 20)); }), 0.6, 1.3, 1.2, 0.8, 'right');
    for (let i = 0; i < 3; i++) { R.box(0.25, 0.12, 0.35, ['#e2453a', '#2fb6c9', '#d9a52f'][i], 4.6, 0.3 + i * 0.4, -2.0, false); }
    R.act(4.2, 0.6, 1.3, 'read the dive tips board', () => toast('Yosi\'s tips: mantas in the afternoon, turtles in the lagoon, and the old wreck lies on the back side of the island.'));
    R.act(1.4, -1.4, 1.2, 'taste Yosi\'s sambal', () => yum('Hot hot HOT! Yosi laughs and hands you a coconut.'));
  }});
defHome('daniel', {title: 'Pak Daniel\'s house', world: 'ra', owners: ['Pak Daniel'], w: 8, d: 6, wall: '#6fa8c8', floor: '#b5844a', beam: '#3f6a8a', trim: '#f2ece0', plankLine: '#8a6a3a',
  hello: () => RA_NPCS.find(n => n.name === 'Pak Daniel').inside ? 'Pak Daniel\'s blue house. Nets, rods and a carved boat model.' : 'Pak Daniel is out fishing. Come in anyway.',
  spots: {'Pak Daniel': {x: 1.6, z: 0.2, yaw: -Math.PI / 2, anim: 'kneel'}}, night: {'Pak Daniel': {x: -2.4, z: -1.6, yaw: Math.PI / 2, anim: 'sleep', y: -0.55}},
  talk: {'Pak Daniel': ['I am mending my net. A hole lets the big fish go!', 'I carved this boat when I was a boy.', 'The sea gives what we need. Never take more.']},
  furnish(R) {
    R.window(0.4, 1.2, 0.9);
    R.box(2.0, 0.1, 1.2, '#d9a52f', -2.4, 0.05, -1.6, false); R.box(1.6, 0.1, 0.5, '#e2453a', -2.4, 0.11, -1.6, false); R.seat(-2.4, -1.6, Math.PI / 2, 0.15, {x: -2.4, z: -0.6}, 'A simple sleeping mat. Walk or press F to get up', true);
    const net = add(new THREE.PlaneGeometry(2.6, 1.6, 8, 6), new THREE.MeshToonMaterial({color: '#5a8a6a', gradientMap: grad, wireframe: true}), 2.4, 1.4, -2.9, R.g, false);
    const net2 = add(new THREE.PlaneGeometry(1.4, 1.0, 6, 4), new THREE.MeshToonMaterial({color: '#5a8a6a', gradientMap: grad, wireframe: true}), 1.0, 0.03, 0.2, R.g, false); net2.rotation.x = -Math.PI / 2;
    [[-3.6, 0.6], [-3.6, 1.0]].forEach(([x, z]) => { const rd = R.cyl(0.02, 0.02, 2.4, '#8a6a3a', x, 1.2, z); rd.rotation.z = 0.2; });
    const bt = new THREE.Group(); bt.position.set(-1.4, 0.9, -2.85); R.g.add(bt); add(sph(1, 12), '#8a5a36', 0, 0, 0, bt).scale.set(0.45, 0.08, 0.1); add(box(0.02, 0.4, 0.02), '#6b4528', 0, 0.2, 0, bt, false); add(new THREE.PlaneGeometry(0.3, 0.3), M('#f2ece0'), 0.08, 0.25, 0, bt, false);
    R.box(1.0, 0.8, 0.3, '#6b4528', -1.4, 0.4, -2.85); R.box(0.6, 0.4, 0.4, '#a5844a', 3.2, 0.2, 1.8); R.cyl(0.08, 0.08, 0.2, '#d9a52f', 3.2, 0.5, 1.8);
    R.act(-1.4, -2.1, 1.2, 'admire the carved boat', () => toast('A little outrigger canoe, carved from one piece of wood. Pak Daniel was 12.'));
    R.act(1.0, 0.9, 1.0, 'help mend the net', () => yum('Knot, pull, knot. Pak Daniel nods: "Good hands."'));
  }});
defHome('maya', {title: 'Maya\'s house', world: 'ra', owners: ['Maya'], w: 8, d: 6, wall: '#f2b8a0', floor: '#c9a66a', beam: '#b5602f', trim: '#fff4ea', plankLine: '#a5844a',
  hello: () => RA_NPCS.find(n => n.name === 'Maya').inside ? 'Maya\'s house: shells on every shelf!' : 'Maya is at the beach. Her shell collection is waiting for you.',
  spots: {Maya: {x: 1.8, z: 0.4, yaw: -0.4, anim: 'kneel'}}, night: {Maya: {x: -2.6, z: -1.6, yaw: Math.PI / 2, anim: 'sleep', y: -0.55}},
  talk: {Maya: ['This one is a cowrie. That one is a cone shell, never touch a living one!', 'I drew the dolphins. They are smiling because they are happy.', 'Do you want to fly my kite later?']},
  furnish(R) {
    R.window(0.6, 1.2, 0.9);
    R.box(2.0, 0.12, 1.1, '#2fb6c9', -2.6, 0.06, -1.6, false); R.box(0.5, 0.12, 0.3, '#fff', -3.3, 0.14, -1.6, false); R.seat(-2.6, -1.6, Math.PI / 2, 0.16, {x: -2.6, z: -0.6}, 'Maya\'s sleeping mat. Walk or press F to get up', true);
    R.shelf(2.4, 1.6, 1.4, 'back', false); for (let i = 0; i < 15; i++) { const sh = R.ball(0.06 + (i % 3) * 0.02, ['#f6e7d4', '#f2b8a0', '#e8c060', '#ffffff', '#d9a0c0'][i % 5], 1.8 + (i % 5) * 0.28, 0.4 + Math.floor(i / 5) * 0.35, -2.78); sh.scale.y = 0.6; }
    for (let i = 0; i < 4; i++) R.frame(-2.6 + i * 0.7 + 0.2, 1.9, 0.5, 0.36, (g, w, h) => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h); g.fillStyle = ['#2fb6c9', '#e2453a', '#3f8f5a', '#d9a52f'][i]; g.beginPath(); g.ellipse(w / 2, h / 2, 30, 14, 0.3, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(w / 2 + 18, h / 2 - 3, 3, 0, 7); g.fill(); });
    const kite = add(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshToonMaterial({color: '#e2453a', gradientMap: grad, side: THREE.DoubleSide}), 3.85, 1.7, 1.0, R.g, false); kite.rotation.set(0, -Math.PI / 2, Math.PI / 4);
    R.cyl(0.14, 0.1, 0.2, '#e2453a', 1.4, 0.1, 1.6); R.box(0.04, 0.4, 0.04, '#d9a52f', 1.6, 0.2, 1.7, false);
    R.act(2.4, -2.0, 1.3, 'look at Maya\'s shells', () => toast('Cowries, cone shells, a tiny nautilus and one very suspicious "shell" that is actually a bottle cap.'));
  }});
// Hannahs Haus kommt aus l3_raja3.js (defHome('hannah', ...))
// Bauen der Zimmer: Merker, welches Haus gerade gebaut wird (für Hilfsfunktionen)
// --- Hannahs Strandhaus mit Home-Gym (Raja Ampat, Ostseite) ---
defHome('hannah', {title: 'Hannah\'s home gym', world: 'ra', owners: ['Hannah'], w: 10, d: 7, wall: '#f6f7f6', wall2: '#eef3f4', floor: '#4a4f55', planks: false, beam: '#2fb6c9', trim: '#2a2e33',
  exitAt: () => ({x: HAN.x + 3.5, z: HAN.z}),
  hello: () => RA_NPCS.find(n => n.name === 'Hannah').inside ? 'Hannah\'s home gym! Rack, rower, dumbbells, punching bag. Grab a station!' : 'Hannah is out running. Her gym is open, help yourself!',
  spots: {Hannah: {x: -3.4, z: -2.15, yaw: 0, anim: 'squat'}}, night: {Hannah: {x: 4.0, z: -2.4, yaw: 0, anim: 'sleep'}},
  talk: {Hannah: ['Welcome to the Pain Cave! Just kidding, it is the Fun Cave.', 'Every medal on that shelf is from a race. The little one is my favourite: my first 5k.', 'Try the rower. Ten minutes and you see the ocean in your dreams.', 'Smoothie? The blender is by the window.', 'Rest days are training days too. Says my coach. I ignore her.']},
  furnish(R, H) {
    R.window(2.2, 1.6, 1.0); R.window(-0.9, 1.0, 0.8, 2.0);
    // Spiegelwand links
    R.onWall(new THREE.MeshToonMaterial({color: '#cfe8ef', gradientMap: grad, emissive: '#2a3a40'}), -0.2, 1.25, 4.6, 1.9, 'left');
    R.text('SWEAT. SMILE. REPEAT.', -2.6, 2.35, 2.2, 0.3, '#2fb6c9', '#ffffff', 'back');
    // Kraftstation (Rack) mit Langhantel
    [[-4.1, -2.85], [-2.7, -2.85], [-4.1, -1.65], [-2.7, -1.65]].forEach(([x, z]) => R.box(0.08, 2.3, 0.08, '#2a2e33', x, 1.15, z, false));
    R.box(1.5, 0.06, 0.06, '#2a2e33', -3.4, 2.28, -2.85, false); R.box(1.5, 0.06, 0.06, '#2a2e33', -3.4, 2.28, -1.65, false);
    const bb = R.cyl(0.02, 0.02, 2.2, '#c9d2da', -3.4, 1.42, -1.65); bb.rotation.z = Math.PI / 2; [-1, 1].forEach(s => { [0, 1].forEach(k => { const pl = R.cyl(0.22 - k * 0.04, 0.22 - k * 0.04, 0.05, ['#e2453a', '#2fb6c9'][k], -3.4 + s * (0.85 + k * 0.06), 1.42, -1.65); pl.rotation.z = Math.PI / 2; }); });
    H.cols.push({x0: -4.2, x1: -2.6, z0: -3.0, z1: -2.75}, {x: -4.1, z: -1.65, r: 0.08}, {x: -2.7, z: -1.65, r: 0.08});
    // Klimmzugstange an der Rückwand
    [-0.4, 0.8].forEach(x => R.box(0.06, 0.06, 0.4, '#2a2e33', x, 2.3, -3.2, false)); const pb = R.cyl(0.025, 0.025, 1.3, '#c9d2da', 0.2, 2.3, -3.02); pb.rotation.z = Math.PI / 2;
    // Hantelablage
    R.box(1.6, 0.6, 0.5, '#2a2e33', -1.3, 0.3, -3.1); for (let i = 0; i < 5; i++) [0.45, 0.62].forEach(y => { const dbx = -1.95 + i * 0.32, c = ['#e2453a', '#ff8a3a', '#ffd43b', '#3f8f5a', '#2fb6c9'][i]; const d = R.cyl(0.015, 0.015, 0.26, '#888', dbx, y, -3.0); d.rotation.x = Math.PI / 2; [-0.1, 0.1].forEach(dz => R.cyl(0.06 + i * 0.006, 0.06 + i * 0.006, 0.05, c, dbx, y, -3.0 + dz).rotation.x = Math.PI / 2); });
    // Hantelbank
    R.box(1.3, 0.1, 0.35, '#e2453a', -1.4, 0.48, 0.3); R.box(0.1, 0.45, 0.3, '#2a2e33', -1.9, 0.22, 0.3, false); R.box(0.1, 0.45, 0.3, '#2a2e33', -0.9, 0.22, 0.3, false); H.cols.push({x0: -2.1, x1: -0.7, z0: 0.1, z1: 0.5});
    // Rudergerät
    R.box(2.0, 0.08, 0.22, '#2a2e33', 3.2, 0.25, -0.5); R.box(0.35, 0.08, 0.35, '#1e1e22', 3.4, 0.38, -0.5, false); R.cyl(0.28, 0.28, 0.18, '#2fb6c9', 2.25, 0.45, -0.5, false).rotation.z = Math.PI / 2; H.cols.push({x0: 2.1, x1: 4.3, z0: -0.7, z1: -0.3});
    // Boxsack an der rechten Wand
    R.box(0.08, 0.08, 0.7, '#2a2e33', 4.6, 2.5, 1.8, false); link([4.25, 2.5, 1.8], [4.25, 2.1, 1.8], 0.012, '#888', R.g); const bag = new THREE.Group(); bag.position.set(4.25, 2.1, 1.8); R.g.add(bag); add(cyl(0.24, 0.24, 1.05, 14), '#1e1e22', 0, -0.55, 0, bag); add(cyl(0.245, 0.245, 0.1, 14), '#e2453a', 0, -0.2, 0, bag, false); H.bag = bag; H.cols.push({x: 4.25, z: 1.8, r: 0.3});
    // Kettlebells, Plyo-Box, Matten, Springseil
    [0, 1, 2, 3].forEach(i => { R.ball(0.12 + i * 0.02, ['#2a2e33', '#e2453a', '#ffd43b', '#2fb6c9'][i], -4.4 + i * 0.4, 0.13 + i * 0.02, 1.2); add(new THREE.TorusGeometry(0.08, 0.025, 6, 12), '#2a2e33', -4.4 + i * 0.4, 0.3 + i * 0.04, 1.2, R.g, false); }); H.cols.push({x0: -4.6, x1: -3.0, z0: 1.0, z1: 1.4});
    R.box(0.6, 0.5, 0.6, '#b5844a', -4.0, 0.25, 2.6); R.rug(1.9, 0.7, '#3f8f6a', -1.6, 2.2); [0, 1].forEach(i => R.cyl(0.1, 0.1, 0.65, ['#8a63c9', '#ff6a4a'][i], 1.2 + i * 0.25, 0.1, 2.9).rotation.z = Math.PI / 2);
    // Smoothie-Bar am Fenster, Bett hinten rechts, Medaillen-Regal
    R.box(1.4, 0.9, 0.5, '#f2ece0', 2.2, 0.45, -3.05); R.box(1.44, 0.05, 0.54, '#2fb6c9', 2.2, 0.92, -3.05, false); R.cyl(0.08, 0.1, 0.3, '#c9e8f0', 1.9, 1.1, -3.0); R.cyl(0.06, 0.06, 0.12, '#ffd43b', 2.5, 1.0, -3.0);
    R.bed(4.0, -2.4, 2.0, 1.2, '#2fb6c9', '#ffffff');
    R.box(0.3, 1.4, 1.4, '#f2ece0', 4.8, 0.7, -0.2 + 2.0 - 2.0 + 0.0, false);
    for (let i = 0; i < 5; i++) { const ty = 1.45, tz = -0.75 + i * 0.28; R.cyl(0.05, 0.035, 0.18, '#e8c060', 4.75, ty, tz); R.cyl(0.06, 0.06, 0.03, '#e8c060', 4.75, ty + 0.1, tz); }
    for (let i = 0; i < 6; i++) { const mz = -0.9 + i * 0.3; link([4.92, 2.0, mz], [4.88, 1.7, mz], 0.006, ['#e2453a', '#2fb6c9', '#ffd43b'][i % 3], R.g); R.ball(0.06, i % 2 ? '#e8c060' : '#c9d2da', 4.87, 1.65, mz).scale.z = 0.3; }
    H.cols.push({x0: 4.6, x1: 5.0, z0: -0.9, z1: 0.5});
    // Stationen für dich
    R.act(-3.4, -1.15, 1.0, 'squats at the rack', () => workout('squat', -3.4, -1.2, 0, 'Ten deep squats! Your legs are on fire.'));
    R.act(0.2, -2.6, 0.9, 'pull-ups at the bar', () => workout('pullup', 0.2, -2.75, Math.PI, 'Pull-ups! Chin over the bar, every single one.'));
    R.act(-1.3, -2.4, 1.0, 'curl some dumbbells', () => workout('curl', -1.3, -2.4, 0, 'Bicep curls, left, right, left … looking strong!'));
    R.act(3.0, 0.1, 1.0, 'row on the rowing machine', () => workout('row', 3.4, -0.5, -Math.PI / 2, 'Five hundred metres on the rower. Whoosh!'));
    R.act(3.5, 1.8, 1.0, 'punch the bag', () => workout('punch', 3.5, 1.8, Math.PI / 2, 'Jab, cross, hook! The bag swings like crazy.', () => { H.bagV = 1.3; }));
    R.act(-1.6, 2.2, 1.0, 'jumping jacks on the mat', () => workout('jump', -1.6, 2.2, 0, 'Fifty jumping jacks! Heart rate: high. Mood: higher.'));
    R.act(2.2, -2.5, 1.0, 'blend a mango smoothie', () => { try { noiseHit(actx.currentTime, 'bandpass', 900, 0.8, 0.05, 1.2, bus.fx); } catch (e) {} yum('Bzzzzz! Mango, banana, coconut water. Hannah was right: delicious.'); });
  },
  update(dt, H) { if (H.bag) { H.bagV = (H.bagV || 0) * Math.exp(-dt * 1.5); H.bag.rotation.x = Math.sin(t * 5) * 0.3 * H.bagV; } }});
