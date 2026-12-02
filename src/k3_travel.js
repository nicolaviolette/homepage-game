
/* =====================================================================
   ORTE und FLÜGE: Berge, Hütte, Museum, Hamburg
   ===================================================================== */
function setPlace(to) {
  place = to;
  interior.visible = to === 'in'; outG.visible = to === 'out'; musG.visible = to === 'museum'; hhG.visible = to === 'hh'; raG.visible = to === 'ra'; aptG.visible = to === 'apt'; homeG.visible = to === 'home'; if (to !== 'home') homeRoomsOff();
  if (to === 'apt') drawHarbourView(); // Elbblick sofort da, nicht erst nach dem nächsten Himmels-Update
  skyG.visible = to === 'out' || to === 'hh' || to === 'ra';
  scene.fog = skyG.visible ? fog : null; scene.background = null; uwNow = false;
  if (to === 'hh') hhG.add(plane); else if (to === 'out') airG.add(plane); else if (to === 'ra') raG.add(plane);
  planeGearFor(to); swimming = false; swimIn = false;
  flyers.visible = to !== 'ra' && (season === 'autumn' || season === 'spring');
}
const isOutside = () => place === 'out' || place === 'hh' || place === 'ra';
const groundY = (x, z) => place === 'ra' ? (onJetty(x, z) ? RA_JETTY.y : Math.max(hRA(x, z), SURF)) : place === 'hh' ? 0 : place === 'out' ? hWalk(x, z) : 0;
const G0 = rwY;
const ROUTES = {
  scenic: {place: 'out', land: true, park: PARK, pts: [
    [PARK.x, G0, RW.z], [100, G0, RW.z], [110, G0, RW.z], [118, G0 + 0.4, RW.z], [126, G0 + 2.5, RW.z], [136, 6, RW.z - 1], [152, 13, -6], [162, 20, -34], [146, 26, -66], [100, 30, -86], [40, 31, -90],
    [-20, 33, -84], [-72, 37, -60], [-110, 40, -20], [-104, 34, 22], [-70, 28, 34], [-10, 26, 34], [40, 22, 32], [92, 17, 30], [140, 13, 24], [168, 10, 10], [172, 8, RW.z + 1],
    [152, 5, RW.z], [136, 2.6, RW.z], [127, G0 + 0.6, RW.z], [118, G0, RW.z], [106, G0, RW.z], [PARK.x + 0.01, G0, RW.z]],
    msgs: [[0.16, 'Wheee! Look, your hut on the ridge!'], [0.36, 'Down there: the village and the lake.'], [0.5, 'There is the summit cross!'], [0.75, 'Lining up for landing …']]},
  toHH: {place: 'out', land: false, next: 'arriveHH', card: '✈  Flying north to Hamburg …', pts: [
    [PARK.x, G0, RW.z], [100, G0, RW.z], [110, G0, RW.z], [118, G0 + 0.4, RW.z], [126, G0 + 2.5, RW.z], [136, 6, RW.z - 1], [152, 13, -6], [168, 24, -30], [185, 34, -70]],
    msgs: [[0.1, 'Bye bye mountains!']]},
  arriveHH: {place: 'hh', land: true, v0: 24, park: HH_PARK, pts: [
    [200, 34, -40], [170, 22, -18], [140, 12, 0], [116, 5, HHRW.z], [102, 1.4, HHRW.z], [95, 0.25, HHRW.z], [86, 0, HHRW.z], [72, 0, HHRW.z], [HH_PARK.x + 0.01, 0, HHRW.z]],
    msgs: [[0.02, 'Moin Hamburg! Cranes, ships and the Elbe below.']]},
  harbour: {place: 'hh', land: true, park: HH_PARK, pts: [
    [HH_PARK.x, 0, HHRW.z], [66, 0, HHRW.z], [78, 0, HHRW.z], [88, 1, HHRW.z], [100, 6, 4], [122, 16, -10], [112, 22, -40], [60, 24, -56], [0, 25, -42], [-50, 27, -26], [-84, 26, 4], [-62, 22, 30], [0, 20, 30], [60, 16, 26], [112, 12, 20], [134, 8, 9], [118, 4, HHRW.z], [102, 1.4, HHRW.z], [95, 0.25, HHRW.z], [86, 0, HHRW.z], [72, 0, HHRW.z], [HH_PARK.x + 0.01, 0, HHRW.z]],
    msgs: [[0.2, 'Over the container cranes!'], [0.4, 'Look, the Michel tower.'], [0.55, 'The concert hall glitters on the water.'], [0.8, 'Back to the airstrip …']]},
  toHome: {place: 'hh', land: false, next: 'arriveHome', card: '✈  Flying south to the mountains …', pts: [
    [HH_PARK.x, 0, HHRW.z], [66, 0, HHRW.z], [78, 0, HHRW.z], [88, 1, HHRW.z], [100, 6, 4], [125, 16, -12], [152, 28, -42], [182, 36, -80]],
    msgs: [[0.1, 'Tschüss Hamburg!']]},
  arriveHome: {place: 'out', land: true, v0: 22, park: PARK, pts: [
    [215, 30, -40], [195, 17, -6], [174, 8, RW.z + 1], [152, 5, RW.z], [136, 2.6, RW.z], [127, G0 + 0.6, RW.z], [118, G0, RW.z], [106, G0, RW.z], [PARK.x + 0.01, G0, RW.z]],
    msgs: [[0.05, 'Home sweet home: the mountains!']]}
};
const curves = {};
function routeCurve(k) { if (!curves[k]) { const c = new THREE.CatmullRomCurve3(ROUTES[k].pts.map(p => new THREE.Vector3(...p)), false, 'centripetal'); curves[k] = {c, len: c.getLength()}; } return curves[k]; }
let flight = null, engine = null;
function engineStart() {
  if (!actx) return; const o = actx.createOscillator(), o2 = actx.createOscillator(), f = actx.createBiquadFilter(), g = actx.createGain(), lfo = actx.createOscillator(), lg = actx.createGain();
  o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = 55; o2.frequency.value = 27.5; f.type = 'lowpass'; f.frequency.value = 600; g.gain.value = 0.0001;
  lfo.frequency.value = 14; lg.gain.value = 0.02; lfo.connect(lg); lg.connect(g.gain);
  o.connect(f); o2.connect(f); f.connect(g); g.connect(bus.fx); o.start(); o2.start(); lfo.start();
  engine = {o, o2, f, g, lfo};
}
function engineSet(k) { if (!engine) return; const n = actx.currentTime; engine.o.frequency.setTargetAtTime(55 + k * 70, n, 0.3); engine.o2.frequency.setTargetAtTime(27.5 + k * 35, n, 0.3); engine.f.frequency.setTargetAtTime(500 + k * 900, n, 0.3); engine.g.gain.setTargetAtTime(0.05 + k * 0.07, n, 0.3); engine.lfo.frequency.setTargetAtTime(14 + k * 20, n, 0.3); }
function engineStop() { if (!engine) return; const e = engine, n = actx.currentTime; e.g.gain.setTargetAtTime(0.0001, n, 0.4); setTimeout(() => { [e.o, e.o2, e.lfo].forEach(o => { try { o.stop(); } catch (er) {} }); }, 1500); engine = null; }
function parkPlaneAt(pk) { plane.position.set(pk.x, place === 'out' ? rwY - 0.03 : 0, pk.z); plane.rotation.set(-0.06, pk.yaw, 0); }
function startRoute(k) {
  const r = ROUTES[k], cv = routeCurve(k);
  flight = Object.assign(flight || {}, {key: k, r, c: cv.c, len: cv.len, s: 0, v: r.v0 || 0, phase: 'roll', said: {}, bank: 0, turn: 0, cam: null});
  if (flight.yaw === undefined) flight.yaw = Math.PI / 2;
}
function beginFlight(k, next, card) {
  if (flight || transition) return; if (riding) dismount(); if (seat) standUp();
  transition = 1; fadeEl.classList.add('on');
  setTimeout(() => {
    startRoute(k); flight.yaw = Math.PI / 2; flight.nextKey = next || ROUTES[k].next; flight.cardTxt = card || ROUTES[k].card;
    player.scale.setScalar(0.62); scarf.visible = true; engineStart(); engineSet(0.2);
    fadeEl.classList.remove('on'); setTimeout(() => { transition = 0; }, 300);
    toast('Seatbelt on … propeller spinning … here we go!');
  }, 420);
}
function updateFlight(dt) {
  const F = flight; F.t = (F.t || 0) + dt;
  if (F.phase === 'roll') {
    const vmax = 26, acc = 6, dec = 4.2, rem = F.len - F.s;
    F.v = F.r.land ? Math.min(vmax, F.v + acc * dt, Math.sqrt(2 * dec * Math.max(0, rem)) + 0.6) : Math.min(vmax, F.v + acc * dt);
    F.s = Math.min(F.len, F.s + F.v * dt);
    const u = F.s / F.len, p = F.c.getPointAt(u), tg = F.c.getTangentAt(u);
    plane.position.copy(p);
    const yawT = Math.atan2(tg.x, tg.z); let dy = yawT - F.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    F.turn = lerpA(F.turn, dy / Math.max(dt, 1e-3), Math.min(1, dt * 2)); F.yaw = yawT;
    const gY = F.r.place === 'out' ? G0 : 0, ground = p.y < gY + 0.3;
    if (F.r.water && ground && F.v > 3 && Math.random() < dt * 8) { raRipple(p.x - Math.sin(F.yaw) * 1.5, p.z - Math.cos(F.yaw) * 1.5, 0.6 + Math.random() * 0.6); if (!F.splashed && F.r.land && p.x < 60) { F.splashed = true; SFX.splash(0.14); } }
    F.bank = lerpA(F.bank, ground ? 0 : Math.max(-0.7, Math.min(0.7, -F.turn * 0.9)), Math.min(1, dt * 2));
    plane.rotation.set(ground && F.v < 12 ? -0.06 : -Math.asin(Math.max(-1, Math.min(1, tg.y))), F.yaw, F.bank);
    engineSet(Math.min(1, F.v / vmax) * (ground && u > 0.5 ? 0.4 : 1));
    (F.r.msgs || []).forEach(([k, m]) => { if (u > k && !F.said[k]) { F.said[k] = true; toast(m); } });
    if (F.s >= F.len - 0.05) {
      if (F.r.land) { if (F.v < 1) { F.phase = 'turn'; F.t = 0; F.y0 = F.yaw; } }
      else { F.phase = 'transfer'; F.t = 0; $('#fadeTxt').textContent = F.cardTxt || F.r.card || ''; fadeEl.classList.add('on'); }
    }
  } else if (F.phase === 'transfer') {
    const p = F.c.getPointAt(1), tg = F.c.getTangentAt(1); plane.position.addScaledVector(tg, F.v * dt);
    if (F.t > 2.2 && !F.switched) {
      F.switched = true; const nx = F.nextKey || F.r.next; setPlace(ROUTES[nx].place); startRoute(nx);
      const p0 = flight.c.getPointAt(0); plane.position.copy(p0); camT.x = p0.x; camT.z = p0.z;
      if (nx === 'arriveHH') { vel.x = vel.z = 0; }
      setTimeout(() => { fadeEl.classList.remove('on'); setTimeout(() => { $('#fadeTxt').textContent = ''; }, 400); }, 50);
    }
  } else if (F.phase === 'turn') {
    const k = smooth(0, 1, F.t / 2.4), pk = F.r.park;
    plane.position.set(pk.x, F.r.place === 'out' ? G0 : 0, pk.z); F.yaw = lerpA(F.y0, F.y0 + Math.PI, k); plane.rotation.set(-0.06, F.yaw, 0); engineSet(0.15);
    if (k >= 1) endFlight();
  }
  prop.rotation.z += dt * (18 + F.v * 2.2); propDisc.material.opacity = Math.min(0.35, F.v / 40);
  scarfBits.forEach((b, i) => { b.position.set(Math.sin(t * 14 + i) * 0.05 * (i + 1), 1.72 + Math.sin(t * 11 + i * 1.3) * 0.04 * i, -0.55 - i * 0.18); b.rotation.y = Math.sin(t * 12 + i) * 0.3; });
  if (Math.random() < dt * 0.25 && F.v > 15 && actx) noiseHit(actx.currentTime, 'lowpass', 500, 0.5, 0.05, 1.2, bus.fx);
}
function flightPose() {
  plane.updateMatrixWorld(true); tmpV.set(0, 0.95, -0.38); plane.localToWorld(tmpV);
  player.position.copy(tmpV); player.quaternion.copy(plane.quaternion);
  ch.legL.rotation.x = ch.legR.rotation.x = -1.45; ch.rig.rotation.set(0, 0, 0); ch.rig.position.y = 0;
  ch.armL.rotation.set(-0.9, 0, 0.3); ch.armR.rotation.set(waveT > 0 ? 0 : -0.9, 0, waveT > 0 ? -2.6 + Math.sin(t * 14) * 0.3 : -0.3);
}
const fCam = new THREE.Vector3(), fLook = new THREE.Vector3(), fwd = new THREE.Vector3();
function flightCam(dt) {
  fwd.set(Math.sin(flight.yaw), 0, Math.cos(flight.yaw));
  const want = tmpV.copy(plane.position).addScaledVector(fwd, -11); want.y += 4.2;
  want.y = Math.max(want.y, (place === 'out' ? hAt(want.x, want.z) : place === 'ra' ? Math.max(0, hRA(want.x, want.z)) : 0) + 1.5);
  if (!flight.cam) { flight.cam = true; fCam.copy(want); }
  fCam.lerp(want, 1 - Math.exp(-dt * 2.5));
  fLook.copy(plane.position).addScaledVector(fwd, 5); fLook.y += 1.2;
  camera.position.copy(fCam); camera.lookAt(fLook);
}
function endFlight() {
  const F = flight, pk = F.r.park, arrivedHH = F.key === 'arriveHH', arrivedRA = F.key === 'arriveRA';
  engineStop(); scarf.visible = false; player.scale.setScalar(1); player.quaternion.identity();
  transition = 1; fadeEl.classList.add('on');
  setTimeout(() => {
    flight = null; parkPlaneAt(pk); prop.rotation.z = 0; propDisc.material.opacity = 0;
    P.x = pk.ex !== undefined ? pk.ex : pk.x - 0.6; P.z = pk.ez !== undefined ? pk.ez : pk.z - 3.9; py = groundY(P.x, P.z); floorY = py; yaw = 0; vel.x = vel.z = 0; camT.x = P.x; camT.z = P.z; camT.y = py;
    fadeEl.classList.remove('on'); setTimeout(() => { transition = 0; }, 300);
    if (arrivedRA) toast('Selamat datang! Walk down the jetty. Swim out from the beach and press Shift to dive.');
    else if (arrivedHH) {
      if (season !== 'winter' && Math.random() < 0.55) { raining = true; weatherT = 70 + Math.random() * 40; toast('Moin! Hamburg welcomes you with a little drizzle. Typical!'); }
      else toast('Moin! Welcome to Hamburg. Hein\'s fish rolls are just down the promenade.');
    } else toast(place === 'hh' ? 'Smooth landing at the Elbe Airstrip!' : 'Smooth landing! Welcome back to Summit Airfield.');
  }, 420);
}
function openFlights() {
  openMenu({title: 'Summit Airfield', sub: 'Where would you like to fly today?', sections: [{h: 'Flights', items: [
    {icon: '✈️', name: 'Scenic round', desc: 'over the valley, the lake and the summit', tag: 'about 1 min', pick: () => beginFlight('scenic')},
    {icon: '⚓', name: 'Hamburg', desc: 'harbour, Elbe and fish rolls', tag: 'now boarding', pick: () => beginFlight('toHH')},
    {icon: '🏝️', name: 'Raja Ampat', desc: 'jungle island, coral reefs and diving', tag: 'now boarding', pick: () => beginFlight('toHH', 'arriveRA', '✈  Flying east to Raja Ampat …')},
    {icon: '🗺️', name: 'New places', desc: 'more destinations are being built', tag: 'coming soon', disabled: true}
  ]}]});
}
function openFlightsHH() {
  openMenu({title: 'Elbe Airstrip', sub: 'Moin! Where to?', sections: [{h: 'Flights', items: [
    {icon: '🏔️', name: 'Fly home', desc: 'back to the mountains and your hut', pick: () => beginFlight('toHome')},
    {icon: '🚢', name: 'Harbour round', desc: 'cranes, ships and the concert hall from above', tag: 'about 1 min', pick: () => beginFlight('harbour')},
    {icon: '🏝️', name: 'Raja Ampat', desc: 'jungle island, coral reefs and diving', pick: () => beginFlight('toHome', 'arriveRA', '✈  Flying far east to Raja Ampat …')}
  ]}]});
}
XACT.fly = { where: 'out', label: 'board the biplane', test: () => !flight && !held && onGround && dist2(P.x, P.z, PARK.x, PARK.z) < 4.3, run: openFlights };
XACT.flyhh = { where: 'hh', label: 'board the biplane', test: () => !flight && !held && dist2(P.x, P.z, HH_PARK.x, HH_PARK.z) < 4.3, run: openFlightsHH };
XACT.flyhhheld = { where: 'hh', label: 'board the biplane (finish your snack first)', test: () => !flight && !!held && dist2(P.x, P.z, HH_PARK.x, HH_PARK.z) < 4.3, run() { toast('Hands full! Finish your snack first, then fly.'); } };

// Schluck oder Bissen zuletzt prüfen, damit Sitzplätze Vorrang haben
{ const s = XACT.sip; delete XACT.sip; XACT.sip = s; }

function openFlightsRA() {
  openMenu({title: 'Raja Ampat Jetty', sub: 'Where to next?', sections: [{h: 'Flights', items: [
    {icon: '🏔️', name: 'Fly home', desc: 'back to the mountains and your hut', pick: () => beginFlight('depRA', 'arriveHome', '✈  Flying home to the mountains …')},
    {icon: '🏝️', name: 'Island round', desc: 'mushroom islands and jungle from above', tag: 'about 1 min', pick: () => beginFlight('raRound')},
    {icon: '⚓', name: 'Hamburg', desc: 'harbour, Elbe and fish rolls', pick: () => beginFlight('depRA', 'arriveHH', '✈  Flying to Hamburg …')}
  ]}]});
}
XACT.flyra = { where: 'ra', label: 'board the seaplane', test: () => !flight && !held && !swimming && dist2(P.x, P.z, RA_PARK.ex, RA_PARK.ez) < 1.6, run: openFlightsRA };
XACT.flyraheld = { where: 'ra', label: 'board the seaplane (finish your snack first)', test: () => !flight && !!held && !swimming && dist2(P.x, P.z, RA_PARK.ex, RA_PARK.ez) < 1.6, run() { toast('Hands full! Finish your snack first, then fly.'); } };
