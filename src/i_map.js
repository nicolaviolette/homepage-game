
/* =====================================================================
   KARTE: Minimap und große Karte
   ===================================================================== */
const MAPW = {x0: -106, x1: 134, z0: -12, z1: 14}, MPX = 4;
const mapBase = canvasOnly((MAPW.x1 - MAPW.x0) * MPX, (MAPW.z1 - MAPW.z0) * MPX, () => {});
function buildMapBase() {
  const g = mapBase.getContext('2d'), step = 2;
  const sg = SEASON_GRASS[season].map(hx), cG = mixc(sg[0], [255, 255, 255], season === 'winter' ? 0 : 0.08), cG2 = sg[1], cDry = hx('#a7ad62'), cRock = hx('#9a948a'), cSnow = hx('#eef2f8'), cPath = season === 'winter' ? hx('#cfc6b8') : hx('#d2b583'), cValley = season === 'winter' ? hx('#d5dde8') : hx('#4f7f3e');
  for (let py = 0; py < mapBase.height; py += step) for (let px = 0; px < mapBase.width; px += step) {
    const x = MAPW.x0 + px / MPX, z = MAPW.z0 + py / MPX, h = hAt(x, z);
    let c = mixc(cG, cG2, smooth(-7, -11, z) * 0.6 + smooth(0, 8, h) * 0.2);
    c = mixc(c, cValley, smooth(10, 14, z) * 0.6);
    c = mixc(c, cDry, smooth(8, 14, h) * 0.6); c = mixc(c, cRock, smooth(12, 19, h) * 0.8); c = mixc(c, cSnow, smooth(17, 24, h));
    if (z < -6) c = mixc(c, season === 'winter' ? [150, 165, 185] : [40, 70, 45], smooth(-6, -11, z) * 0.6);
    if (x > -98 && x < AIR.x0 + 2 && Math.abs(z - pathZ(x)) < 0.9) c = cPath;
    if (pondR(x, z) < 0.95) c = season === 'winter' ? hx('#e4f2fa') : hx('#5fb4d8');
    g.fillStyle = css(c); g.fillRect(px, py, step, step);
  }
  const X = x => (x - MAPW.x0) * MPX, Z = z => (z - MAPW.z0) * MPX;
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(X(MW.x0), Z(MW.z0), (MW.x1 - MW.x0) * MPX, (MW.z1 - MW.z0) * MPX);
  g.strokeStyle = '#8a6a48'; g.lineWidth = 2; g.strokeRect(X(MW.x0), Z(MW.z0), (MW.x1 - MW.x0) * MPX, (MW.z1 - MW.z0) * MPX);
  TREES.forEach(tr => { g.fillStyle = season === 'winter' ? '#5f7f6a' : season === 'autumn' ? '#3f6b40' : '#2f6b45'; g.beginPath(); g.arc(X(tr.x), Z(tr.z), 3.2 * tr.s, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.arc(X(tr.x) - 1, Z(tr.z) - 1, 1.3 * tr.s, 0, 7); g.fill(); });
  HUTS.forEach(hu => {
    g.fillStyle = '#6b4632'; g.fillRect(X(hu.x - hu.w / 2 - 0.4), Z(hu.z - hu.d / 2 - 0.4), (hu.w + 0.8) * MPX, (hu.d + 0.8) * MPX);
    g.fillStyle = '#8a5d42'; g.fillRect(X(hu.x - hu.w / 2 - 0.4), Z(hu.z - hu.d / 2 - 0.4), (hu.w + 0.8) * MPX, (hu.d / 2 + 0.4) * MPX);
    g.fillStyle = hu.col; g.fillRect(X(hu.x - 1), Z(hu.z + hu.d / 2) - 3, 2 * MPX, 4);
  });
  g.fillStyle = '#8a5a36'; g.fillRect(X(62.8), Z(-5.9), 10.4 * MPX, 8.6 * MPX); g.fillStyle = '#7a1f3d'; g.fillRect(X(63.6), Z(-6), 8.8 * MPX, 4.4 * MPX);
  g.fillStyle = '#b5452f'; g.fillRect(X(BARN.x0), Z(BARN.z0), (BARN.x1 - BARN.x0) * MPX, (BARN.z1 - BARN.z0) * MPX); g.fillStyle = '#d9c27a'; g.fillRect(X(BARN.x0 + 0.3), Z(BARN.z0 + 0.3), (BARN.x1 - BARN.x0 - 0.6) * MPX, (BARN.z1 - BARN.z0 - 0.6) * MPX);
  g.fillStyle = 'rgba(138,106,74,.55)'; g.fillRect(X(PEN.x0), Z(PEN.z0), (PEN.x1 - PEN.x0) * MPX, (PEN.z1 - PEN.z0) * MPX); g.strokeStyle = '#7a5232'; g.lineWidth = 2; g.strokeRect(X(PEN.x0), Z(PEN.z0), (PEN.x1 - PEN.x0) * MPX, (PEN.z1 - PEN.z0) * MPX);
  g.fillStyle = 'rgba(232,201,138,.5)'; g.fillRect(X(RUN.x0), Z(RUN.z0), (RUN.x1 - RUN.x0) * MPX, (RUN.z1 - RUN.z0) * MPX); g.fillStyle = '#c0392b'; g.fillRect(X(COOP.x - 0.9), Z(COOP.z - 0.7), 1.8 * MPX, 1.4 * MPX);
  g.fillStyle = '#5c5f66'; g.fillRect(X(RW.x0), Z(RW.z - RW.w / 2), (RW.x1 - RW.x0) * MPX, RW.w * MPX); g.fillStyle = '#f2f0e8'; for (let x = RW.x0 + 6; x < RW.x1 - 4; x += 3) g.fillRect(X(x), Z(RW.z) - 1, 1.6 * MPX, 2);
  g.fillStyle = '#b0b4bc'; g.fillRect(X(90.5), Z(-5.7), 9 * MPX, 5.4 * MPX); g.fillStyle = '#f2f0e8'; g.fillRect(X(103.4), Z(-4.7), 2.2 * MPX, 2.2 * MPX);
  g.strokeStyle = '#3a2414'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(sx0), Z(sz0) - 7); g.lineTo(X(sx0), Z(sz0) + 6); g.moveTo(X(sx0) - 4, Z(sz0) - 3); g.lineTo(X(sx0) + 4, Z(sz0) - 3); g.stroke();
}
buildMapBase();
const NPCCOL = {Hannah: '#ff6a4a', Hanno: '#b8452a', Fiete: '#e8743a', Toni: '#2f5f9a', Sarah: '#8a63c9', Jonas: '#d9a52f', Rosa: '#7a1f3d', Hein: '#1e2a4a', Merle: '#3fa0c8', 'Oma Petersen': '#c06a8a', Yosi: '#d9652f', 'Pak Daniel': '#c0392b', Maya: '#ff7aa8'};
let naviView = null;
function fitCanvas(c) { const r = c.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return d; }
function arrow(g, x, y, a, s) {
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#d9652f'; g.strokeStyle = '#fff'; g.lineWidth = Math.max(1.5, s * 0.25); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.7, s * 0.75); g.lineTo(0, s * 0.35); g.lineTo(-s * 0.7, s * 0.75); g.closePath(); g.fill(); g.stroke(); g.restore();
}
function label(g, text, x, y, size) {
  g.font = `800 ${size}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = size * 0.3; g.lineJoin = 'round'; g.strokeStyle = 'rgba(40,25,15,.75)'; g.strokeText(text, x, y); g.fillStyle = '#fff'; g.fillText(text, x, y);
}
function drawOutdoor(g, w, h, view) {
  const s = w / view.w, X = x => (x - view.x0) * s, Z = z => (z - view.z0) * s;
  g.fillStyle = season === 'winter' ? '#dde5ef' : '#5f8f48'; g.fillRect(0, 0, w, h);
  const sx = Math.max(MAPW.x0, view.x0), sz = Math.max(MAPW.z0, view.z0), ex = Math.min(MAPW.x1, view.x0 + view.w), ez = Math.min(MAPW.z1, view.z0 + view.h);
  if (ex > sx && ez > sz) g.drawImage(mapBase, (sx - MAPW.x0) * MPX, (sz - MAPW.z0) * MPX, (ex - sx) * MPX, (ez - sz) * MPX, X(sx), Z(sz), (ex - sx) * s, (ez - sz) * s);
  stacks.forEach(st => { g.fillStyle = '#fff'; g.strokeStyle = '#9fb0c4'; g.lineWidth = 1; g.beginPath(); g.arc(X(st.x), Z(st.z), Math.max(2.5, s * 0.45), 0, 7); g.fill(); g.stroke(); });
  if (!inBarn()) cows.forEach(c => { g.fillStyle = '#fff'; g.strokeStyle = '#a5532f'; g.lineWidth = Math.max(1, s * 0.15); g.beginPath(); g.ellipse(X(c.x), Z(c.z), s * 0.55, s * 0.35, -c.yaw, 0, 7); g.fill(); g.stroke(); });
  if (bikeState === 'parked') { g.fillStyle = '#3f8f5a'; g.beginPath(); g.arc(X(parkB.x), Z(parkB.z), Math.max(2.5, s * 0.35), 0, 7); g.fill(); }
  NPCS.forEach(n => { if (n.inside) return; g.fillStyle = NPCCOL[n.name] || '#666'; g.strokeStyle = '#fff'; g.lineWidth = Math.max(1.5, s * 0.2); g.beginPath(); g.arc(X(n.x), Z(n.z), Math.max(3.5, s * 0.5), 0, 7); g.fill(); g.stroke(); });
  const fs = Math.max(10, Math.min(15, s * 1.4));
  HUTS.forEach(hu => label(g, hu.name === 'My Hut' ? 'You' : hu.name, X(hu.x), Z(hu.z - hu.d / 2) - fs, fs));
  label(g, 'Cow meadow', X((MW.x0 + MW.x1) / 2), Z(MW.z0 + 1.2), fs); label(g, 'Summit', X(sx0), Z(sz0) - fs * 1.6, fs);
  label(g, 'Pigs', X((PEN.x0 + PEN.x1) / 2), Z(PEN.z1) + fs * 0.9, fs); label(g, 'Barn', X(BARN.cx), Z(BARN.z0) - fs * 0.4, fs); label(g, 'Chickens', X((RUN.x0 + RUN.x1) / 2), Z(RUN.z1) + fs * 0.9, fs); label(g, 'Pond', X(POND.x), Z(POND.z + POND.rz) + fs * 0.9, fs);
  label(g, 'Wine bar', X(BARX), Z(-6) - fs * 0.4, fs); label(g, 'Airfield', X(97), Z(-5.7) - fs * 0.4, fs);
  g.fillStyle = '#d63a32'; if (!flight) { g.beginPath(); g.ellipse(X(PARK.x), Z(PARK.z), s * 2.4, s * 0.5, 0, 0, 7); g.fill(); g.fillRect(X(PARK.x - 0.4), Z(PARK.z - 3.2), s * 1.1, s * 6.4); }
  if (place === 'out') arrow(g, X(P.x), Z(P.z), Math.atan2(Math.sin(yaw), -Math.cos(yaw)), Math.max(6, s * 0.75));
}
function drawPlan(g, w, h) {
  const lv = level, s = Math.min(w / 13, h / 11), ox = (w - 12 * s) / 2, oz = (h - 10 * s) / 2, X = x => ox + (x + 6) * s, Z = z => oz + (z + 5) * s;
  const R = (x0, x1, z0, z1, c) => { g.fillStyle = c; g.fillRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s); };
  const C = (x, z, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Z(z), r * s, 0, 7); g.fill(); };
  g.fillStyle = '#2b1d14'; g.fillRect(0, 0, w, h);
  R(-6, 6, -5, 5, lv ? '#c9975f' : '#8a5a36');
  g.strokeStyle = '#4a2f1c'; g.lineWidth = Math.max(2, s * 0.25); g.strokeRect(X(-6), Z(-5), 12 * s, 10 * s);
  const fs = Math.max(9, Math.min(13, s * 0.5)), L = (t, x, z) => label(g, t, X(x), Z(z), fs);
  if (!lv) {
    R(-3.3, 3.3, -5.12, -4.92, '#9fd0ff');
    R(-5.3, -2.9, -0.5, 2.5, '#9c3b2e'); R(-6, -4.15, -5, -3.4, '#55504a'); R(-3.5, -2.45, -0.2, 2.2, '#7a4426'); R(-4.82, -4.08, 0.43, 1.57, '#6b4528');
    R(-6, -5.4, -0.1, 2.1, '#1a1a1e'); R(TX - 1.1, TX + 1.1, TZ - 0.5, TZ + 0.5, '#b07848'); R(TX - 1, TX + 1, TZ + 0.68, TZ + 1.02, '#7a4c2c');
    R(5.35, 6, 0.82, 2.38, '#5e3c22'); R(RX - 0.84, RX + 0.32, RZ2 - 0.27, RZ2 + 0.27, '#3a2414'); C(PLX, PLZ, 0.42, '#4f8f5a'); R(-0.8, 0.8, 3.85, 4.65, '#5a2a22');
    C(SP.cx, SP.cz, 1.3, '#6b4528'); g.strokeStyle = '#3a2414'; g.lineWidth = 1; for (let i = 0; i < SP.n; i++) { const a = SP.a0 + i * SPD; g.beginPath(); g.moveTo(X(SP.cx), Z(SP.cz)); g.lineTo(X(SP.cx + Math.sin(a) * 1.3), Z(SP.cz + Math.cos(a) * 1.3)); g.stroke(); }
    L('Stove', -5.1, -4.2); L('Sofa', -3, 1.0); L('TV', -5.7, -0.5); L('Desk', TX, TZ); L('Stairs', SP.cx, SP.cz); L('Cabinet', 5.2, 1.6); L('Music', RX - 0.3, RZ2 + 0.6); L('Door', 0, 4.25); L('Window', 0, -4.4);
  } else {
    R(-4.4, -0.8, -5, -4.25, '#e2c79a'); R(-4.6, -0.6, -4.25, -1.95, '#2f3a4a'); C(PX, PZ, 0.18, '#e9edf2'); R(-1.45, -0.75, 0.9, 2.7, '#7fb8a4');
    R(4.05, 5.9, BZ - 1.15, BZ + 1.15, '#fbf6ee'); R(4.05, 5.9, BZ + 0.0, BZ + 1.15, '#b23a32'); R(0.6, 2.0, -5, -4.45, '#3f8f5a');
    C(-4.5, 3.4, 0.6, '#c0703a'); R(-6, -5.9, 0.65, 2.55, '#cfe6f2'); C(SP.cx, SP.cz, 1.3, '#2b1d14');
    L('Climbing wall', -2.6, -3.3); L('Pole', PX, PZ - 0.6); L('Bed', 4.95, BZ); L('Bike', 1.3, -4.1); L('Stairs', SP.cx, SP.cz); L('Beanbag', -4.5, 3.4);
  }
  if (place === 'in') arrow(g, X(P.x), Z(P.z), Math.atan2(Math.sin(yaw), -Math.cos(yaw)), Math.max(6, s * 0.45));
}
function drawNavi() {
  const c = document.getElementById('naviC'); if (!c || !c.isConnected) return;
  fitCanvas(c); const g = c.getContext('2d'), w = c.width, h = c.height;
  if (place === 'in') { naviView = null; drawPlan(g, w, h); return; }
  if (place === 'museum') { naviView = null; drawMusPlan(g, w, h); return; }
  if (place === 'hh') { drawHHMap(g, w, h); return; }
  if (place === 'apt') { naviView = null; drawAptPlan(g, w, h); return; }
  if (place === 'home') { naviView = null; drawHomePlan(g, w, h); return; }
  if (place === 'ra') { drawRAMap(g, w, h); return; }
  const vw = naviZoom, vh = vw * h / w, ww = MAPW.x1 - MAPW.x0, wh = MAPW.z1 - MAPW.z0;
  const x0 = vw >= ww ? MAPW.x0 - (vw - ww) / 2 : Math.max(MAPW.x0, Math.min(MAPW.x1 - vw, P.x - vw / 2));
  const z0 = vh >= wh ? MAPW.z0 - (vh - wh) / 2 : Math.max(MAPW.z0, Math.min(MAPW.z1 - vh, P.z - vh / 2));
  naviView = {x0, z0, w: vw, h: vh}; drawOutdoor(g, w, h, naviView);
}
function naviClick(c, e) {
  if (place === 'ra') { const r = c.getBoundingClientRect(), x = RAV.x0 + (e.clientX - r.left) / r.width * RAV.w, z = RAV.z0 + (e.clientY - r.top) / r.height * RAV.h; let best = null, bd = 12; RA_DESTS.forEach(([, , gx, gz]) => { const d = Math.hypot(gx - x, gz - z); if (d < bd) { bd = d; best = [gx, gz]; } }); if (best) travelTo(best[0], best[1], 'ra'); return; }
  if (place === 'hh') { const r = c.getBoundingClientRect(), x = HHV.x0 + (e.clientX - r.left) / r.width * HHV.w, z = HHV.z0 + (e.clientY - r.top) / r.height * HHV.h; let best = null, bd = 12; HH_DESTS.forEach(([, , gx, gz]) => { const d = Math.hypot(gx - x, gz - z); if (d < bd) { bd = d; best = [gx, gz]; } }); if (best) travelTo(best[0], best[1], 'hh'); return; }
  if (!naviView || place !== 'out') return;
  const r = c.getBoundingClientRect(), x = naviView.x0 + (e.clientX - r.left) / r.width * naviView.w, z = naviView.z0 + (e.clientY - r.top) / r.height * naviView.h;
  let best = null, bd = 7;
  DESTS().forEach(([, , gx, gz]) => { const d = Math.hypot(gx - x, gz - z - 2); if (d < bd) { bd = d; best = [gx, gz]; } });
  travelTo(...(best || [Math.max(OB.x0 + 1, Math.min(OB.x1 - 1, x)), Math.max(OB.z0 + 1, Math.min(OB.z1 - 1, z))]));
}

function drawMusPlan(g, w, h) {
  const s = Math.min(w / 32, h / 21), ox = (w - 30 * s) / 2, oz = (h - 19 * s) / 2, X = x => ox + (x + 15) * s, Z = z => oz + (z + 12) * s;
  const R = (x0, x1, z0, z1, c) => { g.fillStyle = c; g.fillRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s); };
  g.fillStyle = '#2b1d14'; g.fillRect(0, 0, w, h); R(-15, 15, -12, 7, '#e2d8c6');
  R(AQ.x0, AQ.x1, AQ.z0, AQ.z1, '#2f8fc8'); R(-9.65, -9.25, -3.2, 3.2, '#b8a890'); R(GB.x - 2.3, GB.x + 2.3, GB.z - 0.2, GB.z + 0.2, '#b08a5a'); R(BOOTH.x - 1.6, BOOTH.x + 1.6, BOOTH.z - 1.1, BOOTH.z - 0.9, '#7fb8e0');
  VIT.forEach(v => R(v.g.position.x - 0.5, v.g.position.x + 0.5, v.g.position.z - 0.5, v.g.position.z + 0.5, coll.donated.includes(v.it.id) ? '#d9b46a' : '#c9bca8'));
  g.fillStyle = '#4f9ad0'; g.beginPath(); g.arc(X(GLB.x), Z(GLB.z), 1.5 * s, 0, 7); g.fill();
  const fs = Math.max(9, Math.min(13, s * 0.55)), L = (t2, x, z) => label(g, t2, X(x), Z(z), fs);
  L('Giant aquarium', 0, -9); L('Globe', GLB.x, GLB.z); L('Travel photos', -12.3, -5); L('Collection', 11, -5.2); L('Prof. Pfiff', CUR.x, CUR.z + 1.4); L('Guestbook', GB.x, GB.z + 1.0); L('Photo booth', BOOTH.x, BOOTH.z); L('Exit', 0, 6.4);
  arrow(g, X(P.x), Z(P.z), Math.atan2(Math.sin(yaw), -Math.cos(yaw)), Math.max(6, s * 0.5));
}
const HHV = {x0: -96, z0: -30, w: 196, h: 42};
function drawHHMap(g, w, h) {
  HHV.h = HHV.w * h / w; HHV.z0 = 4 - HHV.h / 2 - 6;
  const s = w / HHV.w, X = x => (x - HHV.x0) * s, Z = z => (z - HHV.z0) * s;
  g.fillStyle = '#6f9a55'; g.fillRect(0, 0, w, h); g.fillStyle = '#5f8fa8'; g.fillRect(0, Z(-43), w, Z(-3) - Z(-43)); g.fillStyle = '#9a948a'; g.fillRect(0, Z(-3), X(105), Z(13.8) - Z(-3)); g.fillStyle = '#9a9690'; g.fillRect(0, 0, w, Z(-43));
  g.fillStyle = '#7fae5a'; g.fillRect(X(HHRW.x0), Z(HHRW.z - 3.5), (HHRW.x1 - HHRW.x0) * s, 7 * s);
  g.fillStyle = '#8a4430'; [[-52, -9, 11, 9], [-38, -9, 9, 9], [-52, -20, 11, 9], [-38, -19, 9, 8]].forEach(([x, z, ww, d]) => g.fillRect(X(x - ww / 2), Z(z - d / 2), ww * s, d * s));
  g.fillStyle = '#bcd8ea'; g.fillRect(X(33), Z(-19), 14 * s, 10 * s); g.fillStyle = '#d63a32'; g.beginPath(); g.arc(X(LHT.x), Z(LHT.z), Math.max(3, s), 0, 7); g.fill();
  g.fillStyle = '#d8c8a8'; g.fillRect(X(-26), Z(-3.9), 31 * s, 2.6 * s); g.fillStyle = '#2f5f9a'; g.fillRect(X(KIOSK.x - 1.8), Z(KIOSK.z - 1.3), 3.6 * s, 2 * s);
  g.fillStyle = '#ffffff'; g.fillRect(X(ship.position.x - 23), Z(-27.5), 46 * s, 7 * s);
  const fs = Math.max(10, Math.min(14, s * 4)), L = (t2, x, z) => label(g, t2, X(x), Z(z), fs);
  g.fillStyle = '#7f9fb8'; g.fillRect(X(TOWER.x - 5), Z(TOWER.z - 5), 10 * s, 10 * s); g.fillStyle = '#efe6d6'; g.fillRect(X(MUSH.x - 8), Z(MUSH.z - 4), 16 * s, 8 * s); g.fillStyle = '#2f5f9a'; g.fillRect(X(BOAT.x - 3.2), Z(BOAT.z - 1.4), 6.4 * s, 2.8 * s); g.fillStyle = '#8a4430'; g.fillRect(X(-96.5), Z(-1.8), 8 * s, 8 * s);
  HH_NPCS.forEach(n => { if (n.inside) return; g.fillStyle = NPCCOL[n.name] || '#666'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(X(n.x), Z(n.z), 4, 0, 7); g.fill(); g.stroke(); });
  L('Elbe', 70, -30); L('Museum', MUSH.x, MUSH.z - 5); L('Elbblick Tower', TOWER.x, TOWER.z - 6); L('Hein\'s boat', BOAT.x, BOAT.z - 2.4); L('Petersen', -92.5, 7.6); L('Warehouses', -45, -14); L('Concert hall', 40, -14); L('Lighthouse', LHT.x, LHT.z - 2.5); L('Landing stages', -11, -6); L('Fish rolls', KIOSK.x, KIOSK.z + 2.8); L('Elbe Airstrip', 75, HHRW.z + 2.6);
  if (!flight) { g.fillStyle = '#d63a32'; g.beginPath(); g.ellipse(X(HH_PARK.x), Z(HH_PARK.z), s * 2.4, s * 0.5, 0, 0, 7); g.fill(); }
  arrow(g, X(P.x), Z(P.z), Math.atan2(Math.sin(yaw), -Math.cos(yaw)), Math.max(6, s * 1.6));
}

const RAV = {x0: -64, z0: -52, w: 128, h: 100};
function drawRAMap(g, w, h) {
  RAV.h = RAV.w * h / w; RAV.z0 = 12 - RAV.h / 2;
  const s = w / RAV.w, X = x => (x - RAV.x0) * s, Z = z => (z - RAV.z0) * s;
  g.fillStyle = '#1f8fb0'; g.fillRect(0, 0, w, h);
  for (let py2 = 0; py2 < h; py2 += 4) for (let px = 0; px < w; px += 4) { const x = RAV.x0 + px / s, z = RAV.z0 + py2 / s, hh = hRA(x, z); if (hh > -6) { g.fillStyle = hh > 0.25 ? (islS(x, z) < 0.86 ? '#3f8a3a' : '#f2e6c8') : hh > -1.5 ? '#6fd8d8' : '#3fb8c8'; g.fillRect(px, py2, 4, 4); } }
  KARST.forEach(k => { g.fillStyle = '#3f8a3a'; g.beginPath(); g.arc(X(k.x), Z(k.z), k.r * s, 0, 7); g.fill(); });
  g.fillStyle = '#8a6a48'; g.fillRect(X(RA_JETTY.x - 1), Z(RA_JETTY.z0), 2 * s, (RA_JETTY.z1 - RA_JETTY.z0) * s);
  if (!flight) { g.fillStyle = '#d63a32'; g.beginPath(); g.ellipse(X(RA_PARK.x), Z(RA_PARK.z), s * 2.4, s * 0.5, 0, 0, 7); g.fill(); }
  const fs = Math.max(10, Math.min(14, s * 3)), L = (t2, x, z) => label(g, t2, X(x), Z(z), fs);
  g.fillStyle = '#b08a4a'; g.fillRect(X(MYH.x0), Z(MYH.z0), (MYH.x1 - MYH.x0) * s, (MYH.zv - MYH.z0) * s); g.fillStyle = '#a89a80'; g.fillRect(X(TMP.x - 4.5), Z(TMP.z - 4.5), 9 * s, 9 * s); g.fillStyle = '#e8c24a'; g.beginPath(); g.arc(X(TMP.x), Z(TMP.z - 1.2), 4, 0, 7); g.fill(); VILLAGE.forEach(v => { g.fillStyle = '#b08a4a'; g.fillRect(X(v.x - 1.9), Z(v.z - 1.6), 3.8 * s, 3.2 * s); });
  RA_NPCS.forEach(n => { if (n.inside) return; g.fillStyle = NPCCOL[n.name] || '#666'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(X(n.x), Z(n.z), 4, 0, 7); g.fill(); g.stroke(); });
  L('My stilt house', -2, 11.5); L('Temple', TMP.x, TMP.z - 5.5); L('Village', -36, -14.5); L('Volcano ↖', -44, -26);
  L('Jetty', RA_JETTY.x + 3, 8); L('Homestay', YOSI.x, YOSI.z - 1.5); L('Reef', -6, 8); L('Manta point', MANTA_ST.x, MANTA_ST.z); L('Jungle', 0, -16); L('Bird of paradise', BOP.x, BOP.z - 1.5);
  arrow(g, X(P.x), Z(P.z), Math.atan2(Math.sin(yaw), -Math.cos(yaw)), Math.max(6, s * 1.6));
}

function drawAptPlan(g, w, h) {
  const s = Math.min(w / 31, h / 18.5), ox = (w - 30 * s) / 2, oz = (h - 17.4 * s) / 2, X = x => ox + (x + 15) * s, Z = z => oz + (z + 10.1) * s;
  const R = (x0, x1, z0, z1, c) => { g.fillStyle = c; g.fillRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s); };
  g.fillStyle = '#2b1d14'; g.fillRect(0, 0, w, h); R(-15, 15, -10, 7.3, '#e8d8c0'); R(-15, 15, -10.2, -9.9, '#9fd0ff');
  R(-15, -8, -2, 7.3, '#dfe8ee'); R(-8, -4, -2, 2.5, '#c9b89a'); R(-8, -4, 2.5, 7.3, '#c9ccd2'); R(6, 15, -10, -2, '#9aa8b8'); R(4, 15, -2, 7.3, '#e8dcc8');
  const fs = Math.max(9, Math.min(13, s * 0.55)), L = (t2, x, z) => label(g, t2, X(x), Z(z), fs);
  L('Kitchen', -11.5, -6); L('Living room', 0, -6); L('Sports room', 10.5, -6); L('Bathroom', -11.5, 2.5); L('Storage', -6, 0.2); L('Elevator', -6, 4.8); L('Entrance', 0, 4); L('Guest room', 9.5, 2.5); L('Elbe view ↑', 0, -9.2);
  arrow(g, X(P.x), Z(P.z), Math.atan2(Math.sin(yaw), -Math.cos(yaw)), Math.max(6, s * 0.5));
}
