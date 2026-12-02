
/* =====================================================================
   SPIEL-LOGIK
   ===================================================================== */
const BIN = {x0: -6, x1: 6, z0: -5, z1: 4.7};
function resolve(p, r, list, B) {
  let nx = 0, nz = 0;
  for (const c of list) {
    if (c.ell) {
      const ex = (p.x - c.x) / c.rx, ez = (p.z - c.z) / c.rz, d = Math.hypot(ex, ez), m = 1 + r / ((c.rx + c.rz) / 2);
      if (d < m && d > 1e-5) { p.x = c.x + ex / d * m * c.rx; p.z = c.z + ez / d * m * c.rz; nx += ex / d; nz += ez / d; }
    } else if (c.r) {
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = r + c.r;
      if (d < m && d > 1e-5) { const ux = dx / d, uz = dz / d; p.x = c.x + ux * m; p.z = c.z + uz * m; nx += ux; nz += uz; }
    } else {
      const cx = Math.max(c.x0, Math.min(p.x, c.x1)), cz = Math.max(c.z0, Math.min(p.z, c.z1));
      const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
      if (d < r) {
        if (d > 1e-5) { const ux = dx / d, uz = dz / d; p.x = cx + ux * r; p.z = cz + uz * r; nx += ux; nz += uz; }
        else {
          const a = [p.x - c.x0, c.x1 - p.x, p.z - c.z0, c.z1 - p.z], m = Math.min(...a), i = a.indexOf(m);
          if (i === 0) { p.x = c.x0 - r; nx -= 1; } else if (i === 1) { p.x = c.x1 + r; nx += 1; }
          else if (i === 2) { p.z = c.z0 - r; nz -= 1; } else { p.z = c.z1 + r; nz += 1; }
        }
      }
    }
  }
  if (p.x < B.x0 + r) { p.x = B.x0 + r; nx += 1; }
  if (p.x > B.x1 - r) { p.x = B.x1 - r; nx -= 1; }
  if (p.z < B.z0 + r) { p.z = B.z0 + r; nz += 1; }
  if (p.z > B.z1 - r) { p.z = B.z1 - r; nz -= 1; }
  const l = Math.hypot(nx, nz); return l > 0 ? {x: nx / l, z: nz / l} : null;
}
const puffs = [];
for (let i = 0; i < 14; i++) {
  const m = new THREE.Mesh(sph(1, 8), new THREE.MeshBasicMaterial({color: 0xfff6ea, transparent: true, opacity: 0}));
  m.visible = false; scene.add(m); puffs.push({m, life: 0});
}
let puffI = 0, puffTimer = 0;
function puff(x, z, y) { const p = puffs[puffI++ % puffs.length]; p.life = 0.5; p.m.visible = true; p.m.position.set(x + (Math.random() - .5) * .2, y + 0.08, z + (Math.random() - .5) * .2); }

const P = {x: 0, z: 2.6}, vel = {x: 0, z: 0}, camT = {x: 0, y: 0, z: 1}, camOff = {y: 9.2, z: 10.6, look: 0.6};
let camYaw = 0; // Kamera dreht sich auf Raja Ampat um die Insel mit
let place = 'in', level = 0, floorY = 0, py = 0, vy = 0, onGround = true, yaw = Math.PI, phase = 0, squash = 0, blinkT = 2.5, blinking = 0, t = 0;
let fireBoost = 0, plantJoy = 0, waterings = 0;
const myCan = new THREE.Group(); ch.armR.add(myCan); myCan.position.set(0, -0.3, 0.12); myCan.visible = false;
add(cyl(0.1, 0.11, 0.2, 12), '#7fa3b8', 0, 0, 0, myCan); link([0, 0.02, 0.08], [0, 0.1, 0.3], 0.02, '#7fa3b8', myCan); add(new THREE.TorusGeometry(0.07, 0.015, 6, 12), '#7fa3b8', 0, 0.1, -0.08, myCan);
const carryLog = add(cyl(0.08, 0.08, 0.5, 10), '#8a5a36', 0, 0.6, 0.42, ch.rig); carryLog.rotation.z = Math.PI / 2; carryLog.visible = false;
const fireN = a => 0.5 + 0.25 * Math.sin(t * 7.1 + a) + 0.15 * Math.sin(t * 13.3 + a * 2) + 0.1 * Math.sin(t * 23.7 + a * 3);
let riding = false, bikeState = 'attic', pedal = 0, seat = null, seatBlend = 0, lastSeatCam = [-1.6, 2.5, 2.0, -5.88, 1.7, 1.0];
const SEATS = {
  sofa: {cam: [-1.6, 2.5, 2.0, -5.88, 1.7, 1.0], x: -3.05, z: 1.0, yaw: -Math.PI / 2, y: 0.32, out: {x: -3.0, z: 2.75}, msg: 'Couch time! Walk or press F to get up'},
  desk: {x: TX, z: TZ + 0.85, yaw: Math.PI, y: 0.22, out: {x: TX, z: TZ + 1.55}, msg: 'Time to work! Walk or press F to get up'},
  bed: {x: 4.95, z: BZ + 0.71, yaw: 0, y: 1.0, out: {x: 3.55, z: BZ + 0.6}, msg: 'Good night … walk or press F to get up'}
};
Object.assign(SEATS, BAR_SEATS);
function sitDown(k) {
  seat = k; const s = SEATS[k]; vel.x = vel.z = 0; P.x = s.x; P.z = s.z; yaw = s.yaw; toast(s.msg);
  duvet.visible = k === 'bed'; lapScreen.material = k === 'desk' ? lapOn : lapOff;
  if (k === 'desk') setTimeout(openDoc, 650);
}
function standUp() {
  const s = SEATS[seat]; P.x = s.out.x; P.z = s.out.z; py = s.outdoor ? hWalk(P.x, P.z) : s.standY !== undefined ? s.standY : seat === 'bed' ? Y2 : 0; onGround = true;
  closeDoc(); seat = null; duvet.visible = false; lapScreen.material = lapOff; ch.head.rotation.x = 0; zzz.forEach(z => { z.s.visible = false; });
}
let mapT = 0;
let action = null, curAct = null, transition = 0, weatherT = 50 + Math.random() * 40, skyTimer = 0, summitShown = false, wxT = 0;
const axis = new THREE.Vector3(), tmpV = new THREE.Vector3();
const clock = new THREE.Clock();
const fog = new THREE.Fog(0xd8eeff, 60, 320);
const groundAt = (x, z, y) => place === 'in' ? groundIn(x, z, y) : place === 'out' ? hWalk(x, z) : place === 'ra' ? raGround(x, z, y) : 0;
let iceShown = false;
const ACT_LABEL = {snowball: 'roll a snowball', snowtop: 'put a ball on top', records: 'open the playlist at the record player', water: 'water the plant', stoke: 'open the stove and add wood', sofa: 'sit on the sofa', desk: 'sit at the desk', bed: 'snuggle into bed', stand: 'get up', takebike: 'take your gravel bike outside', ride: 'get on the bike', dismount: 'get off', climb: 'climb the bouldering wall', pole: 'spin on the pole'};
const npcList = () => place === 'hh' ? HH_NPCS : place === 'ra' ? RA_NPCS : place === 'out' ? NPCS : [];
const npcHome = n => n && HOME_OF[n.name];
function npcTalkKnock() {
  const L = npcList();
  for (let i = 0; i < L.length; i++) { const n = L[i]; if (!n.inside && !n.noTalk && Math.hypot(P.x - n.x, P.z - n.z) < 2.6) return 'talk:' + i; }
  for (let i = 0; i < L.length; i++) { const d = L[i].hut.door; if (Math.hypot(P.x - d.x, P.z - d.z) < 1.9) return 'knock:' + i; }
  return null;
}
function availableAction() {
  if (action || dialogOpen || transition || phoneOpen || docOpen || plistOpen || menuOpen || flight) return null;
  if (place === 'in') {
    if (seat) return 'stand';
    if (!onGround) return null;
    if (level === 0) {
      const xi = xAvail('in'); if (xi) return xi;
      if (Math.hypot(P.x + 5.05, P.z + 2.95) < 1.3) return 'stoke';
      const dRec = Math.hypot(P.x - RX, P.z - RZ2), dPl = Math.hypot(P.x - PLX, P.z - PLZ);
      if (dRec < 1.4 && dRec <= dPl) return 'records';
      if (dPl < 1.5) return 'water';
      if (Math.hypot(P.x + 3.0, P.z - 1.0) < 1.9) return 'sofa';
      if (Math.hypot(P.x - TX, P.z - TZ) < 1.7) return 'desk';
      return null;
    }
    if (Math.hypot(P.x - 4.95, P.z - BZ) < 2.5 && !(bikeState === 'attic' && Math.hypot(P.x - 1.3, P.z + 4.72) < 1.5)) return 'bed';
    if (bikeState === 'attic' && Math.hypot(P.x - 1.3, P.z + 4.72) < 1.5) return 'takebike';
    if (P.z < -3.0 && P.x > -4.3 && P.x < -0.9) return 'climb';
    if (Math.hypot(P.x - PX, P.z - PZ) < 1.3) return 'pole';
    return null;
  }
  if (place === 'home') { if (seat) return xAvail('seat') || 'stand'; return xAvail('home'); }
  if (place === 'museum' || place === 'hh' || place === 'ra' || place === 'apt') { if (seat) return xAvail('seat') || 'stand'; return xAvail(place) || (swimming ? null : npcTalkKnock()); }
  if (seat) return xAvail('seat') || 'stand';
  if (!riding) { const xo = xAvail('out'); if (xo) return xo; }
  const ta = npcTalkKnock(); if (ta) return ta;
  if (riding) return 'dismount';
  if (bikeState === 'parked' && onGround && Math.hypot(P.x - parkB.x, P.z - parkB.z) < 1.6) return 'ride';
  if (season === 'winter' && onGround && !onIce() && !held && !inBarn()) { const st = nearStack(); if (st && st.balls.length >= 3) return null; return st ? 'snowtop' : 'snowball'; }
  return null;
}
function doAction() {
  if (!curAct || phoneOpen || docOpen || menuOpen || flight) return;
  if (XACT[curAct]) { XACT[curAct].run(); return; }
  if (curAct === 'snowball' || curAct === 'snowtop') { action = {type: 'snow', t: 0, st: curAct === 'snowtop' ? nearStack() : null}; vel.x = vel.z = 0; return; }
  if (curAct === 'records') { start(); openPlaylist(); return; }
  if (curAct === 'water') { myCan.visible = true; action = {type: 'water', t: 0, sx: P.x, sz: P.z}; vel.x = vel.z = 0; return; }
  if (curAct === 'stoke') {
    let log = pileLogs.find(l => l.visible);
    if (!log) { pileLogs.forEach(l => { l.visible = true; }); toast('Fetched fresh wood from the shed!'); log = pileLogs[0]; }
    log.visible = false; carryLog.visible = true; carryLog.position.z = 0.42;
    action = {type: 'stoke', t: 0, sx: P.x, sz: P.z}; vel.x = vel.z = 0; return;
  }
  if (SEATS[curAct]) { sitDown(curAct); return; }
  if (curAct === 'stand') { standUp(); return; }
  if (curAct.startsWith('talk:')) { talkTo(npcList()[+curAct.slice(5)]); return; }
  if (curAct === 'takebike') { bikeState = 'parked'; bike.visible = false; Object.assign(parkB, {x: 3.3, z: 0.3, yaw: Math.PI / 2}); placeOutBike(); toast('Your gravel bike is now outside your door!'); return; }
  if (curAct === 'ride') { riding = true; bikeState = 'riding'; P.x = parkB.x; P.z = parkB.z; yaw = parkB.yaw; toast('Off you go! E rings the bell, F to get off'); return; }
  if (curAct === 'dismount') { dismount(); return; }
  if (curAct.startsWith('knock:') && npcHome(npcList()[+curAct.slice(6)])) { enterHome(npcHome(npcList()[+curAct.slice(6)])); return; }
  if (curAct.startsWith('knock:')) { const n = npcList()[+curAct.slice(6)]; if (n.inside) { n.t = Math.min(n.t, 1.2); toast(`Knock, knock … ${n.name} is coming out!`); } else toast(`${n.name} is out and about right now.`); return; }
  action = {type: curAct, t: 0, a0: Math.atan2(P.x - PX, P.z - PZ), x: Math.max(-4.0, Math.min(-1.2, P.x))};
  vel.x = vel.z = 0;
}
function runAction(dt) {
  action.t += dt;
  if (action.custom) { action.custom(dt, action); return; }
  if (action.type === 'snow') {
    const T = action.t, k = Math.min(1, T / 1.3), fx = Math.sin(yaw), fz = Math.cos(yaw);
    if (!action.ball) { action.r = SB_R[action.st ? action.st.balls.length : 0]; action.ball = add(sph(1, 16), snowMat, 0, -20, 0, outG); }
    if (!action.st) {
      const sc = action.r * (0.2 + 0.8 * k); P.x += fx * dt * 0.6; P.z += fz * dt * 0.6; py = hAt(P.x, P.z);
      action.ball.scale.setScalar(sc); action.ball.position.set(P.x + fx * (0.55 + sc), py + sc, P.z + fz * (0.55 + sc)); action.ball.rotation.x += dt * 4;
      ch.rig.rotation.x = 0.45; ch.legL.rotation.x = Math.sin(T * 10) * 0.4; ch.legR.rotation.x = -Math.sin(T * 10) * 0.4;
    } else {
      const sc = action.r * Math.min(1, 0.4 + k); action.ball.scale.setScalar(sc);
      action.ball.position.set(lerpA(P.x + fx * 0.55, action.st.x, k), lerpA(py + 0.7, action.st.g.position.y + SB_Y[action.st.balls.length], k), lerpA(P.z + fz * 0.55, action.st.z, k));
      ch.rig.rotation.x = 0.1;
    }
    ch.armL.rotation.set(-1.2, 0, 0.3); ch.armR.rotation.set(-1.2, 0, -0.3);
    if (k >= 1) { outG.remove(action.ball); if (action.st) addBall(action.st); else newStack(P.x + fx * 1.05, P.z + fz * 1.05); action = null; }
    return;
  }
  if (action.type === 'water') {
    const T = action.t, k1 = smooth(0, 1, T / 0.4);
    P.x = lerpA(action.sx, PLX - 0.8, k1); P.z = lerpA(action.sz, PLZ - 0.2, k1); py = 0;
    let d = Math.PI / 2 - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d * Math.min(1, dt * 10);
    const pour = T < 0.5 ? 0 : T < 0.9 ? (T - 0.5) / 0.4 : T < 2.2 ? 1 : T < 2.6 ? 1 - (T - 2.2) / 0.4 : 0;
    ch.armR.rotation.set(-0.6 - 0.6 * pour, 0, -0.25); ch.armL.rotation.set(-0.2, 0, 0.4); myCan.rotation.x = 0.9 * pour;
    if (pour > 0.8 && Math.random() < dt * 35) {
      const dr = drops.find(x => x.life <= 0);
      if (dr) { myCan.updateMatrixWorld(true); myCan.localToWorld(tmpV.set(0, 0.1, 0.32)); dr.m.position.copy(tmpV); dr.v.set(0.5 + Math.random() * 0.3, -0.3, (Math.random() - 0.5) * 0.15); dr.life = 1; }
    }
    if (!action.sfx && T > 0.9) { action.sfx = true; if (actx) noiseHit(actx.currentTime, 'bandpass', 1300, 0.6, 0.06, 1.3, bus.fx); }
    if (!action.done && T > 2.3) {
      action.done = true; waterings++; plantJoy = 1;
      const b = blooms.find(x => !x.visible); if (b) b.visible = true;
      toast(b ? 'The plant is happy and blooms!' : 'The plant is perfectly happy!');
    }
    if (T > 2.8) { action = null; myCan.visible = false; myCan.rotation.x = 0; }
    return;
  }
  if (action.type === 'spiral') {
    const A = action;
    if (A.phase === 'enter') {
      const k = Math.min(1, A.t / 0.3), tg = spPos(A.dir > 0 ? 0 : 1);
      P.x = lerpA(A.sx, tg.x, k); P.z = lerpA(A.sz, tg.z, k); yaw = Math.atan2(tg.x - A.sx, tg.z - A.sz);
      if (k >= 1) { A.phase = 'climb'; A.u = A.dir > 0 ? 0 : 1; }
    } else if (A.phase === 'climb') {
      const hold = A.dir > 0 && !unlocked && A.u >= 0.94;
      if (hold) { A.u = 0.94; if (!dialogOpen) openGate(); }
      else { A.u = Math.max(0, Math.min(1, A.u + A.dir * dt / 3.2)); A.ph += dt * 9; }
      const p = spPos(A.u); P.x = p.x; P.z = p.z; py = Math.min(SP.n, Math.ceil(A.u * SP.n - 1e-6)) * stepH;
      yaw = Math.atan2(Math.cos(p.a), -Math.sin(p.a)) + (A.dir > 0 ? 0 : Math.PI);
      if ((A.dir > 0 && A.u >= 1) || (A.dir < 0 && A.u <= 0)) { A.phase = 'exit'; A.t = 0; A.sx = P.x; A.sz = P.z; }
    } else {
      const k = Math.min(1, A.t / 0.35), tg = A.dir > 0 ? SP_X : SP_E;
      P.x = lerpA(A.sx, tg.x, k); P.z = lerpA(A.sz, tg.z, k); py = A.dir > 0 ? Y2 : 0; A.ph += dt * 9;
      if (Math.hypot(tg.x - A.sx, tg.z - A.sz) > 0.01) yaw = Math.atan2(tg.x - A.sx, tg.z - A.sz);
      if (k >= 1) { action = null; level = A.dir > 0 ? 1 : 0; onGround = true; }
    }
    floorY = py;
    const sw = Math.sin(A.ph) * 0.6; ch.legL.rotation.x = sw; ch.legR.rotation.x = -sw; ch.armL.rotation.x = -sw; ch.armR.rotation.x = sw;
    return;
  }
  if (action.type === 'stoke') {
    const T = action.t, k1 = smooth(0, 1, T / 0.5);
    P.x = lerpA(action.sx, -5.05, k1); P.z = lerpA(action.sz, -2.95, k1); py = 0;
    let d = Math.PI - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d * Math.min(1, dt * 10);
    const open = T < 0.6 ? 0 : T < 1.2 ? (T - 0.6) / 0.6 : T < 2.8 ? 1 : T < 3.4 ? 1 - (T - 2.8) / 0.6 : 0;
    stoveDoor.rotation.y = -1.7 * smooth(0, 1, open);
    if (!action.c1 && T > 0.6) { action.c1 = true; clank(); }
    if (!action.c2 && T > 3.3) { action.c2 = true; clank(); }
    const reach = T < 1.2 ? 0 : T < 2.0 ? (T - 1.2) / 0.8 : T < 2.6 ? 1 - (T - 2.0) / 0.6 : 0;
    ch.rig.position.y = -0.06 * smooth(0, 1, T / 0.6); ch.rig.rotation.x = 0.15 + 0.25 * reach;
    ch.armL.rotation.set(-1.0 - 0.6 * reach, 0, 0.25); ch.armR.rotation.set(-1.0 - 0.6 * reach, 0, -0.25);
    ch.legL.rotation.x = -0.35; ch.legR.rotation.x = 0.25;
    carryLog.position.z = 0.42 + 0.25 * reach;
    if (!action.placed && T > 2.0) {
      action.placed = true; carryLog.visible = false; fireBoost = 1; fireLogs[2].visible = true;
      sparks.forEach(s => { s.life = 0.6 + Math.random() * 0.8; s.m.position.set(-5.05 + (Math.random() - 0.5) * 0.3, 0.6, -3.7); s.v.set((Math.random() - 0.5) * 0.8, 0.8 + Math.random() * 1.2, 0.3 + Math.random() * 0.6); });
      for (let i = 0; i < 8; i++) crackle(0.08);
      toast('Crackle, crackle … nice and warm!');
    }
    if (T > 3.6) { action = null; stoveDoor.rotation.y = 0; carryLog.visible = false; }
    return;
  }
  if (action.type === 'climb') {
    const u = Math.min(1, action.t / 3.6), s = 0.2 + u * 2.0, c = action.t * 7;
    P.x = action.x; P.z = -4.3 + s * Math.sin(BTH) + 0.44 * Math.cos(BTH);
    py = Y2 + 0.1 + s * Math.cos(BTH); yaw = Math.PI;
    ch.armL.rotation.set(-2.7 + Math.sin(c) * 0.45, 0, 0.25); ch.armR.rotation.set(-2.7 - Math.sin(c) * 0.45, 0, -0.25);
    ch.legL.rotation.x = Math.sin(c) * 0.6 - 0.3; ch.legR.rotation.x = -Math.sin(c) * 0.6 - 0.3;
    ch.rig.rotation.x = -BTH; ch.rig.position.y = 0;
    if (u >= 1) { action = null; P.z = -2.3; onGround = false; vy = 1.5; }
  } else {
    const u = Math.min(1, action.t / 2.8), a = action.a0 + action.t * 5.2;
    P.x = PX + Math.sin(a) * 0.42; P.z = PZ + Math.cos(a) * 0.42;
    py = Y2 + Math.sin(u * Math.PI) * 0.9;
    yaw = Math.atan2(Math.cos(a), -Math.sin(a));
    ch.armL.rotation.set(0, 0, 2.75); ch.armR.rotation.set(-0.3, 0, -1.3);
    ch.legL.rotation.x = -1.0; ch.legR.rotation.x = 0.5; ch.rig.rotation.z = -0.28;
    if (u >= 1) { action = null; py = Y2; onGround = true; }
  }
}
function dismount(atHome) {
  riding = false; bikeState = 'parked';
  if (atHome) Object.assign(parkB, {x: 3.3, z: 0.3, yaw: Math.PI / 2});
  else { Object.assign(parkB, {x: P.x, z: P.z, yaw}); P.x += Math.cos(yaw) * 0.8; P.z -= Math.sin(yaw) * 0.8; }
  placeOutBike();
}
let bubbleNpc = null;
function talkTo(n) {
  n.talks++;
  let line;
  if (n.talks === 1) line = n.greet(simNow().getHours()) + ' ' + n.intro;
  else {
    const pool = (n.lines[n.act ? n.act.id : ''] || []).concat(n.general());
    line = pool[Math.floor(Math.random() * pool.length)]; if (line === n.lastLine) line = pool[(pool.indexOf(line) + 1) % pool.length];
  }
  n.lastLine = line; n.talkT = 4.5; bubbleNpc = n; say(n.name, line, n.voice);
}
const PLACE_MSG = {out: 'Left to the summit, right to the neighbours', in: 'The stairs at the back right lead to the hobby room', museum: 'Welcome to the Mountain Museum!', apt: 'Home sweet Hamburg home! Look at that view of the Elbe.'};
const CAM_F = {out: [1, 1], hh: [1, 1], ra: [1, 1], museum: [0.8, 0.55], apt: [0.75, 0.5], in: [0.5, 0.45], home: [0.55, 0.4]};
const CAM_O = {out: {y: 6.5, z: 12.5, look: 1.2}, hh: {y: 6.5, z: 12.5, look: 1.2}, ra: {y: 6.5, z: 12.5, look: 1.2}, museum: {y: 11, z: 14.5, look: 1.0}, apt: {y: 11, z: 13.5, look: 1.0}, in: {y: 9.2, z: 10.6, look: 0.6}, home: {y: 8.6, z: 9.6, look: 0.8}};
function goPlace(to, at, card) {
  if (transition || flight) return;
  transition = 1; fadeEl.classList.add('on'); for (const k in K) K[k] = false;
  if (card) $('#fadeTxt').textContent = card;
  if (riding) dismount(true);
  if (seat) standUp();
  if (held && held.kind === 'bone') dropHeld();
  setTimeout(() => {
    const from = place; setPlace(to);
    if (to === 'out') { P.x = at ? at.x : myHut.door.x; P.z = at ? at.z : myHut.door.z + 1.1; yaw = 0; py = hWalk(P.x, P.z); }
    else if (to === 'museum') { P.x = 0; P.z = 5.8; yaw = Math.PI; py = 0; level = 0; }
    else if (to === 'hh') { P.x = at ? at.x : TOWER.x; P.z = at ? at.z : -1.4; yaw = 0; py = 0; }
    else if (to === 'apt') { P.x = APT_IN.x; P.z = APT_IN.z; yaw = Math.PI / 2; py = 0; level = 0; aptDoorT = 1.6; }
    else if (to === 'home') { const H = HOMES[curHome]; P.x = H.doorX || 0; P.z = H.d / 2 - 1.1; yaw = Math.PI; py = 0; level = 0; }
    else if (to === 'ra') { P.x = at ? at.x : RA_PARK.ex; P.z = at ? at.z : RA_PARK.ez; yaw = 0; py = raGround(P.x, P.z, 1); }
    else { P.x = 0; P.z = 3.7; yaw = Math.PI; py = 0; level = 0; }
    vel.x = vel.z = 0; onGround = true; floorY = py; action = null; camYaw = to === 'ra' ? raCamYaw() : 0;
    const f = CAM_F[to] || [1, 1]; camT.x = P.x * f[0]; camT.z = P.z * f[1]; camT.y = py; Object.assign(camOff, CAM_O[to] || CAM_O.out);
    bubbleEl.hidden = true;
    if (to === 'home') toast(HOMES[curHome].hello());
    else if (PLACE_MSG[to] && !(to === 'out' && from !== 'in')) toast(PLACE_MSG[to]);
    if (to === 'museum' && GBK.owner && GBK.pending.length) setTimeout(() => toast(`${GBK.pending.length} new guestbook ${GBK.pending.length > 1 ? 'entries are' : 'entry is'} waiting for your approval.`), 3000);
    setTimeout(() => { fadeEl.classList.remove('on'); setTimeout(() => { transition = 0; $('#fadeTxt').textContent = ''; }, 300); }, card ? 900 : 0);
  }, 380);
}
function applySeason(s) {
  const old = season; season = s; colorTerrain(); if (typeof buildMapBase === 'function') buildMapBase();
  SNOWCAPS.forEach(c => { c.visible = s === 'winter'; }); ROOF_SNOW.forEach(c => { c.visible = s === 'winter'; });
  groundLeaves.visible = s === 'autumn'; groundPetals.visible = s === 'spring';
  stemIM.visible = headIM.visible = s === 'spring' || s === 'summer';
  worldSeason(s);
  const cols = s === 'autumn' ? LEAF_COLS : PETAL_COLS; for (let i = 0; i < FLY_N; i++) flyers.setColorAt(i, new THREE.Color(cols[i % cols.length]));
  if (flyers.instanceColor) flyers.instanceColor.needsUpdate = true;
  flyers.visible = s === 'autumn' || s === 'spring'; fly.forEach(f => { f.y = -50; });
  rainMat.map = s === 'winter' ? snowTex : rainTex; rainMat.needsUpdate = true;
  if (old === 'winter' && s !== 'winter') clearStacks();
  skyTimer = 0;
}
function travelTo(x, z, where = 'out') {
  closePhone(); if (flight) return;
  if (place === 'home') { toast('Step outside first, then the navi works again.'); return; }
  if ((place === 'hh' || place === 'ra' || place === 'museum') && where !== (place === 'museum' ? 'hh' : place)) { toast(place !== 'ra' ? 'You are in Hamburg! Fly home from the Elbe Airstrip first.' : 'You are in Raja Ampat! Fly home from the jetty first.'); return; }
  if (seat) standUp();
  if (place === 'apt' && where === 'hh') { goPlace('hh', {x, z}, '🛗  Down to the ground floor …'); return; }
  if (place === 'apt') { toast('You are in Hamburg! Fly home from the Elbe Airstrip first.'); return; }
  if (place === 'in') { goPlace('out', {x, z}); return; }
  if (place === 'museum') { goPlace('hh', {x, z}); return; }
  if (transition) return;
  transition = 1; fadeEl.classList.add('on');
  setTimeout(() => {
    P.x = x; P.z = z; py = groundAt(x, z, 0); floorY = py; vel.x = vel.z = 0; onGround = true; camT.x = x; camT.z = z; camT.y = py; yaw = 0;
    fadeEl.classList.remove('on'); setTimeout(() => { transition = 0; }, 300);
  }, 380);
}
function npcPick(n) {
  const inside = n.acts.find(a => a.inside), opts = n.acts.filter(a => a !== n.act);
  const a = raining && inside && Math.random() < 0.5 ? inside : opts[Math.floor(Math.random() * opts.length)];
  n.act = a; n.path = [[n.yard.x, n.yard.z]].concat(a.via || []).concat([[a.x, a.z]]); n.state = 'walk'; n.jogI = 0;
  Object.values(n.props).forEach(p => { p.visible = false; });
}
function npcTurn(n, a, dt) { let d = a - n.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); n.yaw += d * Math.min(1, dt * 8); }
function npcStep(n, tx, tz, sp, dt) { const dx = tx - n.x, dz = tz - n.z, d = Math.hypot(dx, dz); if (d < 0.08) return true; const st = Math.min(d, sp * dt); n.x += dx / d * st; n.z += dz / d * st; npcTurn(n, Math.atan2(dx, dz), dt); return false; }
function updateNpc(n, dt) {
  const dP = Math.hypot(P.x - n.x, P.z - n.z), nearP = !n.inside && dP < 2.8;
  if (dP > 6) n.greeted = false;
  if (nearP && !n.greeted && (!n.act || n.act.anim !== 'hammock' || n.state !== 'do')) { n.greeted = true; n.waveT = 1.4; }
  if (n.talkT > 0) n.talkT -= dt;
  const anim = n.state === 'do' && n.act && !n.inside ? n.act.anim : null;
  const seated = anim === 'sit' || anim === 'guitar', lying = anim === 'hammock';
  let walking = false, running = false;
  if (n.state === 'idle') { n.t -= dt; if (n.t < 0) npcPick(n); }
  else if (n.state === 'walk' && !nearP) {
    if (npcStep(n, n.path[0][0], n.path[0][1], 1.7, dt)) {
      n.path.shift();
      if (!n.path.length) {
        n.state = 'do'; n.t = n.act.dur[0] + Math.random() * (n.act.dur[1] - n.act.dur[0]);
        if (n.act.inside) { n.inside = true; n.g.visible = false; } else if (n.act.prop) n.props[n.act.prop].visible = true;
      }
    } else walking = true;
  } else if (n.state === 'do') {
    if (!nearP) {
      n.t -= dt;
      if (anim === 'jog') { const j = n.act.jog[n.jogI % n.act.jog.length]; if (npcStep(n, j[0], j[1], 3.3, dt)) n.jogI++; else running = true; }
    }
    if (n.t < 0) {
      if (n.inside) { n.inside = false; n.g.visible = true; n.z = n.act.z + 0.3; if (dP < 15) toast(`${n.name} comes out of the hut.`); }
      npcPick(n);
    }
  }
  if ((nearP || n.talkT > 0) && !seated && !lying && anim !== 'pray' && anim !== 'swing') npcTurn(n, Math.atan2(P.x - n.x, P.z - n.z), dt);
  else if (n.state === 'do' && !walking && !running) npcTurn(n, n.act.yaw, dt);
  const r = n.ch;
  n.phase += dt * (running ? 9 : walking ? 5.5 : 0);
  const s = running ? Math.sin(n.phase) * 0.9 : walking ? Math.sin(n.phase) * 0.7 : 0;
  r.legL.rotation.set(s, 0, 0); r.legR.rotation.set(-s, 0, 0); r.armL.rotation.set(-s, 0, ARM); r.armR.rotation.set(s, 0, -ARM);
  r.rig.rotation.set(running ? 0.15 : 0, 0, 0); r.head.rotation.x = 0;
  r.rig.position.y = walking || running ? Math.abs(Math.sin(n.phase)) * (running ? 0.1 : 0.06) : Math.sin(t * 2) * 0.01;
  let rootY = n.groundFn ? n.groundFn(n.x, n.z) : hWalk(n.x, n.z);
  const busyN = nearP || n.talkT > 0;
  if (running) { r.armL.rotation.x = -s - 0.6; r.armR.rotation.x = s - 0.6; }
  if (seated) { r.legL.rotation.x = r.legR.rotation.x = -1.45; r.armL.rotation.x = r.armR.rotation.x = -0.5; rootY += 0.2; }
  if (anim === 'guitar') { r.armR.rotation.set(-0.7 + (busyN ? 0 : Math.sin(t * 14) * 0.22), 0, -0.25); r.armL.rotation.set(-1.15, 0, 0.95); }
  else if (anim === 'water' && !busyN) { r.armR.rotation.x = -0.9; r.armR.rotation.z = -0.3; n.props.can.rotation.x = 0.4 + Math.sin(t * 2) * 0.25; }
  else if (anim === 'chop' && !busyN) { const c = Math.max(0, Math.sin(t * 3.2)); r.armR.rotation.x = r.armL.rotation.x = -0.6 - c * 2.2; r.armL.rotation.z = 0.1; r.armR.rotation.z = -0.1; r.rig.rotation.x = 0.15 - c * 0.15; }
  else if (anim === 'read') { r.armR.rotation.x = r.armL.rotation.x = -1.1; r.armR.rotation.z = -0.15; r.armL.rotation.z = 0.15; r.head.rotation.x = busyN ? 0 : 0.2; }
  else if (anim === 'view' && !busyN && Math.sin(t * 1.5) > 0.6) r.armR.rotation.z = -2.5 + Math.sin(t * 12) * 0.3;
  else if (anim === 'paint' && !busyN) { r.armR.rotation.set(-1.3 + Math.sin(t * 3) * 0.15, 0, -0.3 + Math.cos(t * 3) * 0.15); r.head.rotation.x = 0.05; }
  else if (anim === 'yoga' && !busyN) {
    if (Math.floor(t / 5) % 2) { r.armL.rotation.set(0, 0, 2.9); r.armR.rotation.set(0, 0, -2.9); r.legR.rotation.set(-0.5, 0, -0.7); }
    else { r.armL.rotation.set(0, 0, 1.5); r.armR.rotation.set(0, 0, -1.5); r.legL.rotation.x = -0.45; r.legR.rotation.x = 0.45; }
  }
  else if (anim === 'fish' && !busyN) { r.armR.rotation.set(-1.0 + Math.sin(t * 0.8) * 0.05, 0, -0.2); r.armL.rotation.set(-1.0, 0, 0.3); if (n.props.rod) n.props.rod.rotation.x = -0.3 + Math.sin(t * 0.8) * 0.05; }
  else if (anim === 'dig' && !busyN) { r.legL.rotation.x = r.legR.rotation.x = -1.2; rootY -= 0.28; r.rig.rotation.x = 0.5; r.armL.rotation.set(-1.3 + Math.sin(t * 6) * 0.3, 0, 0.2); r.armR.rotation.set(-1.3 - Math.sin(t * 6) * 0.3, 0, -0.2); }
  else if (anim === 'sweep' && !busyN) { r.armR.rotation.set(-0.7, 0, -0.2 + Math.sin(t * 3) * 0.35); r.armL.rotation.set(-0.8, 0, 0.3 + Math.sin(t * 3) * 0.35); }
  else if (anim === 'feed' && !busyN) { const k = Math.max(0, Math.sin(t * 2.2)); r.armR.rotation.set(-0.4 - k * 1.3, 0, -0.3); }
  else if (anim === 'photo' && !busyN) { r.armR.rotation.set(-1.7, 0, -0.5); r.armL.rotation.set(-1.7, 0, 0.5); r.head.rotation.x = 0.05; }
  else if (anim === 'pray') { const k = (Math.sin(t * 1.6 + n.phase) + 1) / 2; r.legL.rotation.x = r.legR.rotation.x = -1.5; rootY -= 0.32; r.rig.rotation.x = 0.2 + k * 0.7; r.armL.rotation.set(-2.6 - k * 0.3, 0, 0.3); r.armR.rotation.set(-2.6 - k * 0.3, 0, -0.3); }
  else if (anim === 'swing') { const k = Math.sin(t * 1.8); r.legL.rotation.x = r.legR.rotation.x = -1.3 + k * 0.3; r.armL.rotation.set(-2.6, 0, 0.2); r.armR.rotation.set(-2.6, 0, -0.2); rootY += 0.6 + Math.abs(k) * 0.25; n.swingK = k; }
  else if (anim === 'wipe' && !busyN) { r.armR.rotation.set(-1.15 + Math.sin(t * 5) * 0.12, 0, -0.35 + Math.cos(t * 5) * 0.2); r.armL.rotation.set(-1.0, 0, 0.35); r.head.rotation.x = 0.15; }
  else if (anim === 'pour' && !busyN) { const k = Math.max(0, Math.sin(t * 1.3)); r.armR.rotation.set(-1.2, 0, -0.2 - k * 0.5); n.props.bottle.rotation.z = k * 1.4; r.head.rotation.x = 0.2; }
  else if (anim === 'grill' && !busyN) { r.armR.rotation.set(-1.0 - Math.max(0, Math.sin(t * 4)) * 0.6, 0, -0.2); r.armL.rotation.set(-0.4, 0, 0.3); }
  else if (anim === 'pullup' && !busyN) { const k = (Math.sin(t * 2.4 + n.phase) + 1) / 2; r.armL.rotation.set(-3.05 + k * 0.5, 0, 0.3); r.armR.rotation.set(-3.05 + k * 0.5, 0, -0.3); r.legL.rotation.x = r.legR.rotation.x = -0.6; rootY += 0.3 + k * 0.42; }
  else if (anim === 'squat' && !busyN) { const k = (Math.sin(t * 2.2 + n.phase) + 1) / 2; r.legL.rotation.x = r.legR.rotation.x = -k * 1.3; rootY -= k * 0.3; r.rig.rotation.x = k * 0.4; r.armL.rotation.x = r.armR.rotation.x = -1.5; }
  else if (anim === 'pushup' && !busyN) { const k = (Math.sin(t * 2.6 + n.phase) + 1) / 2; r.armL.rotation.set(-1.45 - k * 0.5, 0, 0.25); r.armR.rotation.set(-1.45 - k * 0.5, 0, -0.25); rootY += 0.22 + k * 0.16; }
  if (n.waveT > 0 && !seated && !lying) { n.waveT -= dt; r.armR.rotation.x = 0; r.armR.rotation.z = -2.55 + Math.sin(t * 14) * 0.35; } else if (n.waveT > 0) n.waveT -= dt;
  r.head.rotation.y = (seated || lying) && nearP ? Math.max(-0.9, Math.min(0.9, Math.atan2(P.x - n.x, P.z - n.z) - n.yaw)) : 0;
  r.head.rotation.z = n.talkT > 0 ? Math.sin(t * 9) * 0.06 : 0;
  if (lying) { n.g.rotation.set(-Math.PI / 2, Math.PI / 2, 0); rootY = hAt(n.x, n.z) + 1.12 + Math.sin(t * 1.3) * 0.03; r.armL.rotation.set(0, 0, 0.15); r.armR.rotation.set(0, 0, -0.15); r.legL.rotation.x = r.legR.rotation.x = 0; }
  else if (anim === 'pushup' && !busyN) n.g.rotation.set(Math.PI / 2 - 0.15, n.yaw, 0);
  else n.g.rotation.set(0, n.yaw, 0);
  n.g.position.set(n.x, rootY, n.z);
  n.blink -= dt; r.eyes.forEach(e => { e.scale.y = n.blink < 0.12 || (lying && !busyN) ? 0.12 : 1; }); if (n.blink < 0) n.blink = 2.5 + Math.random() * 3;
  if (anim === 'guitar' && !busyN && dP < 12) { n.strumT -= dt; if (n.strumT < 0) { n.strumT = 0.55; strum(0.035 * (1 - dP / 12)); } }
}
const sunDir = (el, H) => { const e = el * Math.PI / 180; return tmpV.set(Math.sin(H) * Math.cos(e), Math.sin(e), -Math.cos(H) * Math.cos(e)); };

function update(dt) {
  t += dt;
  if (fast) timeOffset += dt * 1440 * 1000;
  weatherT -= dt * (fast ? 20 : 1);
  if (weatherT <= 0) { raining = !raining; weatherT = raining ? 70 + Math.random() * 90 : 130 + Math.random() * 200; }
  const rt = raining ? 1 : 0; rainVis += (rt - rainVis) * Math.min(1, dt * 0.4);
  skyTimer -= dt;
  if (skyTimer <= 0) { drawLandscape(); if (place === 'apt') drawHarbourView(); skyTimer = fast ? 0.2 : (Math.abs(rainVis - rt) > 0.02 ? 0.5 : 15); }
  if (gateCool > 0) gateCool -= dt;
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) toastEl.hidden = true; }

  // Bewegung
  if (flight) updateFlight(dt);
  if (seat && !dialogOpen && !menuOpen && (K.up || K.down || K.left || K.right || stick.m > 0.4)) standUp();
  const busy = dialogOpen || !!action || !!transition || !!seat || phoneOpen || docOpen || plistOpen || menuOpen || !!flight;
  let ix = 0, iz = 0;
  if (!busy) {
    ix = (K.right ? 1 : 0) - (K.left ? 1 : 0) + stick.x; iz = (K.down ? 1 : 0) - (K.up ? 1 : 0) + stick.y;
    const il = Math.hypot(ix, iz); if (il > 1) { ix /= il; iz /= il; }
    if (camYaw) { const c = Math.cos(camYaw), s = Math.sin(camYaw), rx = ix * c + iz * s; iz = -ix * s + iz * c; ix = rx; } // Steuerung folgt der Kamera
  }
  const run = K.run || stick.m > 0.97, sp = riding ? (run ? 10 : 7) : swimming ? (run ? 3.0 : 2.4) : (run ? 5.6 : 3.0), ice = onIce(), acc = 1 - Math.exp(-dt * (ice ? 1.4 : 12));
  if (ice && !iceShown && Math.hypot(vel.x, vel.z) > 1) { iceShown = true; toast('Wheee! The pond is frozen. Time to slide!'); }
  vel.x += (ix * sp - vel.x) * acc; vel.z += (iz * sp - vel.z) * acc;
  if (action || seat || flight) { vel.x = vel.z = 0; }
  else {
    const ox = P.x; P.x += vel.x * dt; if (groundAt(P.x, P.z, py) > py + 0.45) { P.x = ox; vel.x = 0; }
    const oz = P.z; P.z += vel.z * dt; if (groundAt(P.x, P.z, py) > py + 0.45) { P.z = oz; vel.z = 0; }
    level = place === 'in' && py > Y2 - 0.6 ? 1 : 0;
    if (place === 'in') resolve(P, 0.42, level ? cols1 : cols0, BIN);
    else if (place === 'museum') resolve(P, 0.42, musCols, MUSB);
    else if (place === 'hh') resolve(P, 0.42, hhCols.concat(HH_NPCS.filter(n => !n.inside).map(n => ({x: n.x, z: n.z, r: 0.45}))), HHB);
    else if (place === 'apt') resolve(P, 0.42, aptCols, APTB);
    else if (place === 'home') resolve(P, 0.42, homeCols(), homeBounds());
    else if (place === 'ra') resolve(P, 0.42, raCols.concat(py > 0.5 ? raDeckCols : [], flight ? [] : [{x: plane.position.x, z: plane.position.z, r: 1.5}], RA_NPCS.filter(n => !n.inside && !n.noTalk).map(n => ({x: n.x, z: n.z, r: 0.45}))), RAB);
    else resolve(P, riding ? 0.55 : 0.42, colsOut.concat(season === 'winter' ? [] : [POND_COL], cows.map(c => ({x: c.x + Math.sin(c.yaw) * 0.3, z: c.z + Math.cos(c.yaw) * 0.3, r: 0.7})), stacks.map(st => ({x: st.x, z: st.z, r: 0.5})), NPCS.filter(n => !n.inside && !(n.state === 'do' && n.act && n.act.anim === 'hammock')).map(n => ({x: n.x, z: n.z, r: 0.45}))), OB);
    const fl = groundAt(P.x, P.z, py);
    if (place === 'ra' && raSwimNow(fl)) { swimStep(dt, busy); floorY = py; }
    else {
      if (swimming) { swimming = false; swimIn = false; }
      if (K.jump && onGround && !busy) { vy = riding ? 4.5 : 6.2; onGround = false; }
      if (onGround) { if (fl >= py - 0.35) py = fl; else { onGround = false; vy = 0; } }
      if (!onGround) { vy -= 20 * dt; py += vy * dt; if (py <= fl) { py = fl; vy = 0; onGround = true; squash = 1; } }
      floorY = fl;
    }
    if (place === 'in' && !transition) {
      const inw = (SP.cx - P.x) * vel.x + (SP.cz - P.z) * vel.z;
      if (level === 0 && Math.hypot(P.x - SP_E.x, P.z - SP_E.z) < 0.6 && inw > 0.5) action = {type: 'spiral', dir: 1, phase: 'enter', t: 0, sx: P.x, sz: P.z, ph: 0};
      else if (level === 1 && Math.hypot(P.x - SP_X.x, P.z - SP_X.z) < 0.6 && inw > 0.5) action = {type: 'spiral', dir: -1, phase: 'enter', t: 0, sx: P.x, sz: P.z, ph: 0};
    }
    if (!transition) {
      if (place === 'in' && level === 0 && P.z > 4.15 && Math.abs(P.x) < 1.2 && vel.z > 0.8) goPlace('out');
      else if (place === 'out' && Math.abs(P.x - myHut.door.x) < 0.9 && P.z < myHut.door.z + 0.75 && vel.z < -0.8) goPlace('in');
      else if (place === 'hh' && Math.abs(P.x - MUS_DOOR.x) < 1.3 && P.z < -2.2 && vel.z < -0.8) goPlace('museum');
      else if (place === 'hh' && Math.abs(P.x - TOWER.x) < 1.2 && P.z < -2.2 && vel.z < -0.8) goPlace('apt', null, '🛗  Up to the 12th floor … ding!');
      else if (place === 'museum' && P.z > 6.6 && Math.abs(P.x) < 2.5 && vel.z > 0.8) goPlace('hh', {x: MUS_DOOR.x, z: -1.4});
    }
  }
  K.jump = false;
  const speed = Math.hypot(vel.x, vel.z);
  if (speed > 0.15) { let d = Math.atan2(vel.x, vel.z) - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d * Math.min(1, dt * 14); }

  // Animation der eigenen Figur
  const k = Math.min(1, speed / 3);
  phase += dt * speed * 3.4;
  const s = Math.sin(phase) * 0.75 * k, ka = 1 - Math.exp(-dt * 14);
  if (onGround) { ch.legL.rotation.x = s; ch.legR.rotation.x = -s; ch.armL.rotation.x = -s; ch.armR.rotation.x = s; }
  else {
    ch.legL.rotation.x = lerpA(ch.legL.rotation.x, -0.6, ka); ch.legR.rotation.x = lerpA(ch.legR.rotation.x, 0.35, ka);
    ch.armL.rotation.x = lerpA(ch.armL.rotation.x, 0, ka); ch.armR.rotation.x = lerpA(ch.armR.rotation.x, 0, ka);
  }
  ch.armL.rotation.y = ch.armR.rotation.y = 0;
  const lift = onGround ? 0 : 0.9;
  ch.armL.rotation.z = lerpA(ch.armL.rotation.z, ARM + lift, ka);
  if (waveT > 0) { waveT -= dt; ch.armR.rotation.z = lerpA(ch.armR.rotation.z, -2.55 + Math.sin(t * 14) * 0.35, ka); ch.armR.rotation.x = 0; ch.head.rotation.z = lerpA(ch.head.rotation.z, -0.12, ka); }
  else { ch.armR.rotation.z = lerpA(ch.armR.rotation.z, -ARM - lift, ka); ch.head.rotation.z = lerpA(ch.head.rotation.z, 0, ka); }
  ch.head.rotation.x = lerpA(ch.head.rotation.x, 0, ka);
  ch.head.rotation.y = speed < 0.15 ? Math.sin(t * 0.7) * 0.12 : lerpA(ch.head.rotation.y, 0, ka);
  ch.rig.position.y = Math.abs(Math.sin(phase)) * 0.07 * k + (speed < 0.15 ? Math.sin(t * 2.2) * 0.012 : 0);
  ch.rig.rotation.x = lerpA(ch.rig.rotation.x, Math.min(1, speed / 5.6) * 0.14, ka);
  ch.rig.rotation.z = lerpA(ch.rig.rotation.z, 0, ka);
  squash = Math.max(0, squash - dt * 5);
  ch.rig.scale.set(1 + squash * 0.1, 1 - squash * 0.16, 1 + squash * 0.1);
  if (action) runAction(dt);
  if (riding) {
    pedal += dt * speed * 2.2;
    ch.legL.rotation.x = -1.1 + Math.sin(pedal) * 0.45; ch.legR.rotation.x = -1.1 - Math.sin(pedal) * 0.45;
    ch.armL.rotation.set(-1.25, 0, 0.25); ch.armR.rotation.set(-1.25, 0, -0.25);
    ch.rig.rotation.x = 0.22; ch.rig.position.y = 0;
    outBike.position.set(P.x + Math.sin(yaw) * 0.22, py, P.z + Math.cos(yaw) * 0.22); outBike.rotation.set(0, yaw - Math.PI / 2, 0);
    outWheels.forEach(w => { w.rotation.z -= speed * dt / 0.37; });
  }
  if (seat) {
    const S0 = SEATS[seat]; if (S0.outdoor) { floorY = hAt(S0.x, S0.z); py = floorY + S0.y; } else { py = S0.y + (seat === 'bed' ? Y2 : 0); floorY = S0.floor !== undefined ? S0.floor : level ? Y2 : 0; }
    if (seat === 'bed' || S0.lie) {
      ch.legL.rotation.x = ch.legR.rotation.x = 0; ch.armL.rotation.set(0, 0, 0.15); ch.armR.rotation.set(0, 0, -0.15);
      ch.rig.rotation.set(0, 0, 0); ch.rig.position.y = Math.sin(t * 1.2) * 0.015; ch.head.rotation.set(0, 0, 0);
      if (seat === 'bed') zzz.forEach(z => { z.t = (z.t + dt * 0.3) % 1; z.s.visible = true; z.s.position.set(4.95 + z.t * 0.5 + Math.sin(z.t * 6) * 0.1, 1.9 + z.t * 1.2, BZ - 0.55); z.s.scale.setScalar(0.2 + z.t * 0.25); z.s.material.opacity = Math.sin(z.t * Math.PI); });
    } else {
      ch.legL.rotation.x = ch.legR.rotation.x = -1.45; ch.rig.rotation.x = 0; ch.rig.position.y = 0;
      if (seat === 'desk') {
        const tp = Math.sin(t * 18) * 0.06; ch.armL.rotation.set(-1.2 + tp, 0, 0.2); ch.armR.rotation.set(-1.2 - tp, 0, -0.2); ch.head.rotation.x = 0.12;
        if (actx && Math.random() < dt * 9) noiseHit(actx.currentTime, 'highpass', 3500, 0.7, 0.025, 0.03, bus.fx);
      } else { ch.armL.rotation.set(-0.45, 0, 0.35); ch.armR.rotation.set(-0.45, 0, -0.35); }
    }
  }
  if (phoneOpen && !action) { ch.armR.rotation.set(-1.35, 0, -0.1); ch.armL.rotation.set(-0.9, 0, 0.35); ch.head.rotation.x = 0.28; }
  if (swimming) swimPose(dt);
  updateHeld(dt); updateLantern(dt);
  player.position.set(P.x, py + (riding ? 0.72 : 0), P.z); player.rotation.set(seat && (seat === 'bed' || SEATS[seat].lie) ? -Math.PI / 2 : 0, yaw, 0);
  if (flight) flightPose();
  blinkT -= dt; if (blinkT < 0) { blinking = 0.13; blinkT = 2 + Math.random() * 3; }
  blinking = Math.max(0, blinking - dt); ch.eyes.forEach(e => { e.scale.y = blinking > 0 || (seat && (seat === 'bed' || SEATS[seat].lie)) ? 0.12 : 1; });

  // Hinweise
  const na = availableAction();
  if (na !== curAct) {
    curAct = na; promptEl.hidden = !na; actB.classList.toggle('on', !!na);
    if (na) promptEl.textContent = (isTouch ? 'Tap Go!: ' : 'Press F: ') + (na.startsWith('talk:') ? `talk to ${npcList()[+na.slice(5)].name}` : na.startsWith('knock:') ? (npcHome(npcList()[+na.slice(6)]) ? `go inside: ${HOMES[npcHome(npcList()[+na.slice(6)])].title}` : `knock at ${npcList()[+na.slice(6)].name}'s door`) : XACT[na] ? xLabel(na) : ACT_LABEL[na]);
  }
  puffTimer -= dt;
  if (onGround && speed > 4.3 && puffTimer < 0) { puffTimer = 0.11; puff(P.x - vel.x * 0.06, P.z - vel.z * 0.06, py); }
  for (const p of puffs) {
    if (p.life <= 0) continue;
    p.life -= dt; const a = Math.max(0, p.life / 0.5);
    p.m.material.opacity = a * 0.8; p.m.scale.setScalar(0.08 + (1 - a) * 0.16); p.m.position.y += dt * 0.25;
    if (p.life <= 0) p.m.visible = false;
  }

  // Licht nach Tageszeit
  const day = env.day, night = 1 - smooth(0.15, 0.7, day);
  hemi.color.copy(toC(mixc(env.mid, [255, 244, 230], 0.55))); hemi.groundColor.copy(toC(mixc([40, 30, 40], [110, 90, 70], day)));
  hemi.intensity = 0.3 + 0.5 * day;
  sun.color.copy(env.el > 0 ? toC(mixc(hx('#ffb070'), hx('#fff4e0'), smooth(2, 20, env.el))) : toC(hx('#9fb4ff')));
  if (place === 'in' || place === 'museum' || place === 'apt' || place === 'home') {
    const yo = place === 'in' && level ? Y2 : 0; sun.position.set(4, 11 + yo, 7); sun.target.position.set(0, yo, 0); sun.intensity = 0.12 + 0.55 * day;
    winLight.intensity = 0.35 * day; winLight.color.copy(toC(env.hor));
  } else {
    const d = env.el > -2 ? sunDir(Math.max(env.el, 4), env.H) : sunDir(35, env.H > 0 ? env.H - Math.PI : env.H + Math.PI);
    sun.position.set(P.x + d.x * 40, py + d.y * 40, P.z + d.z * 40); sun.target.position.set(P.x, py, P.z);
    sun.intensity = env.el > -2 ? 0.2 + 0.75 * day : 0.22; winLight.intensity = 0;
  }
  const flick = 0.85 + Math.sin(t * 13) * 0.08 + Math.sin(t * 7.3) * 0.07;
  lanternLights.forEach(l => { l.intensity = 0.25 + 1.0 * night; });
  fireBoost = Math.max(0, fireBoost - dt / 14); if (fireBoost < 0.15) fireLogs[2].visible = false;
  fireLight.intensity = (0.6 + 0.8 * night) * (0.75 + 0.4 * fireN(0)) * (1 + 0.9 * fireBoost);
  if (place === 'in' && level === 0) {
    flames.forEach(fl => {
      const n = fireN(fl.ph);
      fl.m.scale.set(fl.s * (0.9 + 0.2 * Math.sin(t * 9 + fl.ph)) * (1 + 0.3 * fireBoost), Math.min(0.22, fl.s * (0.75 + 0.6 * n) * (1 + 0.45 * fireBoost)), 0.02);
      fl.m.position.x = -5.05 + fl.dx + Math.sin(t * 3 + fl.ph) * 0.012;
    });
    emberMat.color.setRGB(1, 0.28 + 0.18 * fireN(5), 0.06); fireMat.color.setRGB(0.22 + 0.12 * fireN(1) + 0.2 * fireBoost, 0.07, 0.02);
    candleFlame.scale.set(1, 1.2 + 0.5 * fireN(8), 1);
    plantJoy = Math.max(0, plantJoy - dt * 0.8);
    leaves.scale.setScalar(1 + Math.min(0.3, waterings * 0.05) + Math.sin(t * 12) * 0.06 * plantJoy);
    drops.forEach(dr => { if (dr.life <= 0) { dr.m.visible = false; return; } dr.life -= dt; dr.v.y -= 9.8 * dt; dr.m.position.addScaledVector(dr.v, dt); dr.m.visible = true; if (dr.m.position.y < 0.5) dr.life = 0; });
    sparks.forEach(s => { if (s.life <= 0) { s.m.visible = false; return; } s.life -= dt; s.m.visible = true; s.v.y -= dt * 0.6; s.m.position.addScaledVector(s.v, dt); });
    if (actx && Math.random() < dt * (4 + 10 * fireBoost)) crackle(0.06 * Math.max(0, 1 - Math.hypot(P.x + 5.05, P.z + 3.8) / 9) + 0.004);
  }
  upLight.intensity = 0.35 + 0.8 * night; bedLight.intensity = 0.3 + 0.6 * night;
  lampGlass.emissiveIntensity = 0.3 + 0.7 * night; lampOut.emissiveIntensity = 0.2 + 0.9 * night;
  outLights.forEach(l => { l.intensity = 1.3 * night; });
  winMat.color.copy(toC(mixc(hx('#9fc3d9'), hx('#ffcf7a'), night)));

  if (place === 'in') {
    up.visible = py > 2.8 || camT.y > 2.8;
    rainMat.opacity = 0.8 * rainVis; rainTex.offset.y += dt * 1.6; snowTex.offset.y += dt * 0.25; snowTex.offset.x += dt * 0.03;
    if (level === 0 && !action) {
      const damp = Math.exp(-dt * 1.1); bv.x *= damp; bv.z *= damp; bp.x += bv.x * dt; bp.z += bv.z * dt;
      const dx = bp.x - P.x, dz = bp.z - P.z, d = Math.hypot(dx, dz), md = 0.42 + BR;
      if (d < md && d > 1e-5 && py < 0.7) {
        const nx = dx / d, nz = dz / d; bp.x = P.x + nx * md; bp.z = P.z + nz * md;
        const rel = vel.x * nx + vel.z * nz;
        bv.x = nx * (Math.max(rel, 0) * 1.5 + 0.6) + vel.x * 0.3; bv.z = nz * (Math.max(rel, 0) * 1.5 + 0.6) + vel.z * 0.3;
      }
      const n = resolve(bp, BR, ballCols, BIN);
      if (n) { const vn = bv.x * n.x + bv.z * n.z; if (vn < 0) { bv.x -= 1.7 * vn * n.x; bv.z -= 1.7 * vn * n.z; } }
      const bs2 = Math.hypot(bv.x, bv.z); ball.position.set(bp.x, BR, bp.z);
      if (bs2 > 0.01) { axis.set(bv.z / bs2, 0, -bv.x / bs2); ball.rotateOnWorldAxis(axis, bs2 * dt / BR); }
    }
    const now = simNow(), mins = now.getMinutes() + now.getSeconds() / 60;
    mHand.rotation.z = -mins / 60 * Math.PI * 2; hHand.rotation.z = -((now.getHours() % 12) + mins / 60) / 12 * Math.PI * 2;
    if (tvCanvas) { tvT += dt; if (tvT > 0.12) { tvT = 0; drawTV(t); } }
  } else if (place === 'out' || place === 'hh' || place === 'ra') {
    skyMat.uniforms.top.value.copy(toC(env.top)); skyMat.uniforms.mid.value.copy(toC(env.mid)); skyMat.uniforms.hor.value.copy(toC(env.hor));
    fog.color.copy(toC(env.hor)); fog.far = 320 - 170 * rainVis; fog.near = 60 - 30 * rainVis;
    starMat.opacity = env.stars;
    const sd = sunDir(env.el, env.H); sunDisc.position.set(camera.position.x + sd.x * 360, camera.position.y + sd.y * 360, camera.position.z + sd.z * 360);
    sunDisc.visible = env.el > -3 && rainVis < 0.8; sunDisc.material.color.copy(toC(mixc(hx('#ff9a50'), hx('#fff2c8'), smooth(0, 15, env.el))));
    const md2 = sunDir(-env.el, env.H > 0 ? env.H - Math.PI : env.H + Math.PI); moonDisc.position.set(camera.position.x + md2.x * 360, camera.position.y + md2.y * 360, camera.position.z + md2.z * 360);
    moonDisc.visible = env.el < -2 && rainVis < 0.8;
    cloudMat.color.copy(toC(mixc(mixc(hx('#3a4256'), hx('#ffffff'), day), hx('#8a919c'), rainVis * 0.7)));
    clouds.forEach((c, i) => { c.position.x += dt * (1.2 + i * 0.1); if (c.position.x > 190) c.position.x = -190; });
    skyDome.position.copy(camera.position); starPoints.position.copy(camera.position);
    const winter = season === 'winter' && place !== 'ra';
    rainLines.material.opacity = winter ? 0 : 0.55 * rainVis;
    snowPts.material.opacity = winter ? 0.9 * rainVis : 0;
    if (winter && rainVis > 0.01) {
      snowPts.position.set(camT.x, camT.y, camT.z); const sa = snowGeo.attributes.position.array;
      for (let i = 0; i < SN; i++) { let y = sa[i * 3 + 1] - dt * (1.2 + (i % 5) * 0.15); if (y < -2) y += 24; sa[i * 3 + 1] = y; sa[i * 3] += Math.sin(t * 0.8 + i) * dt * 0.3; }
      snowGeo.attributes.position.needsUpdate = true;
    }
    if (flyers.visible) {
      const gust = Math.max(0, Math.sin(t * 0.37) + Math.sin(t * 0.83 + 1)), wind = season === 'autumn' ? 2.6 + gust * 1.6 : 1.2;
      fly.forEach((f, i) => {
        if (f.y < camT.y - 1.5 || f.x > camT.x + 24) { f.x = camT.x - 24 + Math.random() * (f.y < -40 ? 48 : 6); f.y = camT.y + 0.5 + Math.random() * 6; f.z = camT.z - 14 + Math.random() * 22; }
        f.x += wind * f.sp * dt; f.y += (-0.45 * f.sp + Math.sin(t * 2 + f.ph) * 0.5) * dt; f.z += Math.sin(t * 1.3 + f.ph) * 0.5 * dt;
        dummyS.position.set(f.x, f.y, f.z); dummyS.rotation.set(t * 3 + f.ph, t * 2 + f.ph, 0);
        const pet = season === 'spring'; dummyS.scale.set(pet ? 0.05 : 0.1, 0.012, pet ? 0.04 : 0.07); dummyS.updateMatrix(); flyers.setMatrixAt(i, dummyS.matrix);
      });
      flyers.instanceMatrix.needsUpdate = true;
    }
    if (!winter && rainVis > 0.01) {
      rainLines.position.set(camT.x, camT.y, camT.z); const a = rainGeo.attributes.position.array;
      for (let i = 0; i < RN; i++) { let y = a[i * 6 + 1] - dt * 18; if (y < -2) y += 24; a[i * 6 + 1] = y; a[i * 6 + 4] = y - 0.6; }
      rainGeo.attributes.position.needsUpdate = true;
    }
    if (place === 'out') {
    NPCS.forEach(n => updateNpc(n, dt));
    const jg = NPCS[2], grilling = jg && jg.state === 'do' && jg.act && jg.act.anim === 'grill';
    grillSmoke.forEach(p => { p.t += dt * 0.35; if (p.t > 1) p.t -= 1; p.m.visible = grilling; p.m.position.set(46.9 + Math.sin(p.t * 4 + t) * 0.15, 1.0 + p.t * 2.2, 1.0); p.m.scale.setScalar(0.6 + p.t * 1.6); p.m.material.opacity = 0.35 * (1 - p.t); });
    const beeOn = env.day > 0.3 && rainVis < 0.5 && (season === 'spring' || season === 'summer'); let nearBee = 99;
    for (const b of bees) {
      b.g.visible = beeOn; if (!beeOn) continue;
      const a = t * b.w + b.ph, x = b.cx + Math.cos(a) * b.r, z = b.cz + Math.sin(a * 1.3) * b.r * 0.7;
      b.g.position.set(x, b.cy + 0.9 + Math.sin(t * 3 + b.ph) * 0.22, z);
      b.g.rotation.y = Math.atan2(-Math.sin(a) * b.r, Math.cos(a * 1.3) * b.r * 0.9);
      b.wl.rotation.z = 0.4 + Math.sin(t * 70 + b.ph) * 0.6; b.wr.rotation.z = -b.wl.rotation.z;
      nearBee = Math.min(nearBee, Math.hypot(P.x - x, P.z - z));
    }
    setGain('buzz', 0.025 * Math.max(0, 1 - nearBee / 6));
    const ct = myHut.chimneyTop;
    smoke.forEach(p => {
      p.t += dt * 0.16; if (p.t > 1) p.t -= 1;
      p.m.position.set(ct.x + Math.sin(p.t * 3 + t * 0.5) * 0.3 + p.t * 1.6, ct.y + p.t * 4.5, ct.z);
      p.m.scale.setScalar(0.5 + p.t * 2.2); p.m.material.opacity = 0.4 * (1 - p.t) * (1 - rainVis * 0.5);
    });
    }
    if (!summitShown && place === 'out' && P.x < -55 && P.x > -62) { summitShown = true; toast('Summit reached! What a view.'); }
  }
  if (place !== 'in') {
    if (!bubbleEl.hidden) {
      bubbleT -= dt;
      if (bubbleT <= 0 || !bubbleNpc || bubbleNpc.inside || (place !== 'out' && NPCS.includes(bubbleNpc))) bubbleEl.hidden = true;
      else {
        tmpV.set(bubbleNpc.x, bubbleNpc.g.position.y + 2.55, bubbleNpc.z).project(camera);
        bubbleEl.style.left = ((tmpV.x + 1) / 2 * host.clientWidth) + 'px'; bubbleEl.style.top = ((1 - tmpV.y) / 2 * host.clientHeight) + 'px';
      }
    }
  }

  updateWorld(dt);
  // Kamera
  const tgt = place === 'home' ? {y: 8.6, z: 9.6, look: 0.8, fx: 0.55, fz: 0.4, lz: 1.2} : place === 'apt' ? {y: 11, z: 13.5, look: 1.0, fx: 0.75, fz: 0.5, lz: 1.5} : place === 'ra' ? (swimming && py < SURF - 0.3 ? {y: 2.4, z: 7.5, look: 0.6, fx: 1, fz: 1, lz: 1.4} : {y: 6.5, z: 12.5, look: 1.2, fx: 1, fz: 1, lz: 2.5}) : place === 'museum' ? {y: 11, z: 14.5, look: 1.0, fx: 0.8, fz: 0.55, lz: 1.5} : place === 'hh' ? {y: 6.5, z: 12.5, look: 1.2, fx: 1, fz: 1, lz: 2.5} : place === 'out' ? (inBarn() ? {y: 6.2, z: 9.5, look: 1.1, fx: 1, fz: 1, lz: 2.2} : {y: 6.5, z: 12.5, look: 1.2, fx: 1, fz: 1, lz: 2.5}) : level ? {y: 6.2, z: 12, look: 1.6, fx: 0.5, fz: 0.45, lz: 0.6} : {y: 9.2, z: 10.6, look: 0.6, fx: camera.aspect < 1 ? 0.9 : 0.5, fz: 0.45, lz: 0.6};
  const ck = 1 - Math.exp(-dt * 4);
  camOff.y += (tgt.y - camOff.y) * ck; camOff.z += (tgt.z - camOff.z) * ck; camOff.look += (tgt.look - camOff.look) * ck;
  camT.x += (P.x * tgt.fx - camT.x) * ck; camT.z += (P.z * tgt.fz - camT.z) * ck; camT.y += (floorY - camT.y) * ck;
  const zz = zoom * (camera.aspect < 1 ? 1.15 : 1);
  if (seat && SEATS[seat].cam) lastSeatCam = SEATS[seat].cam;
  seatBlend += ((seat && SEATS[seat].cam ? 1 : 0) - seatBlend) * Math.min(1, dt * 2.5);
  { let dy = (place === 'ra' && !flight ? raCamYaw() : 0) - camYaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); camYaw += dy * (1 - Math.exp(-dt * 2.2)); if (Math.abs(camYaw) < 1e-4) camYaw = 0; }
  const cyS = Math.sin(camYaw), cyC = Math.cos(camYaw);
  let cx = camT.x + cyS * camOff.z * zz, cy = camT.y + camOff.y * zz, cz = camT.z + cyC * camOff.z * zz, lx = camT.x - cyS * tgt.lz, ly = camT.y + camOff.look, lz = camT.z - cyC * tgt.lz;
  if (seatBlend > 0.001) {
    const b = smooth(0, 1, seatBlend);
    const sc = lastSeatCam; cx = lerpA(cx, sc[0], b); cy = lerpA(cy, sc[1], b); cz = lerpA(cz, sc[2], b); lx = lerpA(lx, sc[3], b); ly = lerpA(ly, sc[4], b); lz = lerpA(lz, sc[5], b);
  }
  camera.position.set(cx, cy, cz); camera.lookAt(lx, ly, lz);
  if (flight) flightCam(dt);
  raUnderwater();

  // Ton
  const barD = Math.hypot(P.x - BARX, P.z + 1.5);
  setGain('music', !musicOn ? 0 : place === 'home' ? 0.3 : place === 'in' ? (level === 0 ? 0.9 : 0.55) : place === 'museum' ? 0.35 : place === 'apt' ? 0.6 : place === 'out' && barD < 14 ? 0.4 * (1 - barD / 14) : 0);
  if (musicOn && place === 'in') platter.rotation.y -= dt * 3.5;
  setGain('rain', rainVis > 0.05 && (season !== 'winter' || place === 'ra') && !uwNow ? (isOutside() ? 0.28 : place === 'museum' ? 0.06 : level ? 0.24 : 0.13) * rainVis : 0);
  const gustA = season === 'autumn' ? 0.25 * Math.max(0, Math.sin(t * 0.37) + Math.sin(t * 0.83 + 1)) : 0;
  setGain('amb', place === 'ra' ? (uwNow ? 0.1 : 0.5) : place === 'hh' ? 0.6 + gustA : place === 'out' ? ({spring: 0.5, summer: 0.42, autumn: 0.75, winter: 0.55}[season] + gustA) : (season === 'autumn' ? 0.08 + gustA * 0.3 : 0));
  if (place !== 'out') setGain('buzz', 0);

  mapT -= dt; if (mapT <= 0) { mapT = 0.15; if (phoneOpen && curApp === 'map') drawNavi(); }
  wxT -= dt;
  if (wxT <= 0) {
    wxT = fast ? 0.25 : 1;
    const n = simNow(), hh = String(n.getHours()).padStart(2, '0'), mm = String(n.getMinutes()).padStart(2, '0');
    const sNow = seasonMode === 'auto' ? seasonOf(n) : seasonMode; if (sNow !== season) applySeason(sNow);
    const w = raining ? (season === 'winter' ? 'snow' : 'rain') : env.el < -6 ? 'night' : env.el < 6 ? (env.H < 0 ? 'sunrise' : 'sunset') : 'sunny';
    $('#wx').textContent = `${SEASON_EN[season]} · ${hh}:${mm} · ${w}${fast ? ' · time-lapse' : ''}`;
    if (phoneOpen) { updatePhoneClock(); if (curApp && APPS[curApp].live) openApp(curApp); }
  }
}
function frame() {
  update(Math.min(clock.getDelta(), 0.05));
  if (wantShot) { wantShot = false; phoneProp.visible = false; renderer.render(scene, camera); takeShot(); phoneProp.visible = phoneOpen; }
  renderer.render(scene, camera); renderCSS();
  requestAnimationFrame(frame);
}
function resize() {
  const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
}
const ro = new ResizeObserver(resize); ro.observe(host); resize();
applySeason(seasonMode === 'auto' ? seasonOf(simNow()) : seasonMode);
drawLandscape();
frame();
}
