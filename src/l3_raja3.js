
/* =====================================================================
   RAJA AMPAT TEIL 3: einmal rund um die Insel, die Kamera dreht mit.
   Hannahs Strandhaus an der Ostseite mit Outdoor-Gym (innen: Home-Gym,
   siehe m1_homes.js). Rückseite: Vulkanblick, Schildkrötenbabys,
   Gezeitentümpel mit Krabben, Flaschenpost.
   ===================================================================== */
Object.assign(RAB, {x0: -62, x1: 62, z0: -52});
// Kamerawinkel: vorne wie gehabt, an den Seiten und hinten schaut die Kamera von außen auf die Insel
function raCamYaw() {
  if (place !== 'ra') return 0;
  const a = Math.atan2((P.x - ISL.x) / ISL.rx, (P.z - ISL.z) / ISL.rz);
  return a * smooth(-6, -15, P.z);
}
const elP = (th, s) => ({x: ISL.x + Math.sin(th) * ISL.rx * s, z: ISL.z + Math.cos(th) * ISL.rz * s});

/* ---------- Hannahs Strandhaus (Ostseite, Front zum Meer nach +x) ---------- */
const HAN = {x: 34.6, z: -20.0}, HAN_Y = 1.0;
const HAN_DOOR = {x: HAN.x + 3.2, z: HAN.z};
{
  const g = new THREE.Group(); g.position.set(HAN.x, 0, HAN.z); g.rotation.y = Math.PI / 2; raG.add(g);
  const W = 6.2, D = 5.0;
  // Pfähle und Deck
  [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1]].forEach(([sx, sz]) => add(cyl(0.12, 0.12, 2.2, 8), '#8a6a48', sx * (W / 2 - 0.2), HAN_Y - 1.1, sz * (D / 2 - 0.2), g));
  add(box(W + 0.4, 0.16, D + 1.6), '#b5844a', 0, HAN_Y - 0.08, 0.7, g);
  for (let i = 0; i < 4; i++) add(box(1.6, 0.1, 0.32), '#b5844a', 0, HAN_Y - 0.25 - i * 0.24, D / 2 + 1.7 + i * 0.32, g);
  // Wände weiß, große Glasfront mit Tür
  add(box(W, 2.6, 0.16), '#f6f4ee', 0, HAN_Y + 1.3, -D / 2, g);
  [-1, 1].forEach(sx => add(box(0.16, 2.6, D), '#f6f4ee', sx * W / 2, HAN_Y + 1.3, 0, g));
  const glass = new THREE.MeshToonMaterial({color: '#bfe8f4', gradientMap: grad, transparent: true, opacity: 0.45});
  [-1, 1].forEach(sx => add(box(W / 2 - 0.6, 2.4, 0.06), glass, sx * (W / 4 + 0.3), HAN_Y + 1.2, D / 2, g, false));
  add(box(W, 0.2, 0.2), '#2a2e33', 0, HAN_Y + 2.5, D / 2, g); [-0.62, 0.62].forEach(x => add(box(0.1, 2.4, 0.12), '#2a2e33', x, HAN_Y + 1.2, D / 2, g));
  add(box(1.1, 2.2, 0.05), new THREE.MeshToonMaterial({color: '#ff6a4a', gradientMap: grad}), 0, HAN_Y + 1.1, D / 2 + 0.01, g);
  // durch das Glas sieht man Hanteln und eine Kraftstation
  add(box(1.4, 2.0, 0.6), '#2a2e33', -1.6, HAN_Y + 1.0, 0.6, g); add(cyl(0.025, 0.025, 1.8, 6), '#c9d2da', -1.6, HAN_Y + 1.5, 0.9, g).rotation.z = Math.PI / 2;
  [-0.85, -2.35].forEach(x => add(cyl(0.22, 0.22, 0.06, 16), '#1e1e22', x, HAN_Y + 1.5, 0.9, g).rotation.z = Math.PI / 2);
  add(cyl(0.22, 0.22, 0.9, 12), '#e2453a', 1.8, HAN_Y + 1.2, 0.6, g);
  // Flachdach mit Überstand und Solarpaneel
  add(box(W + 1.0, 0.18, D + 1.4), '#f6f4ee', 0, HAN_Y + 2.7, 0.3, g);
  const sol = add(box(2.4, 0.06, 1.4), '#1e2a4a', -1.2, HAN_Y + 2.9, -0.6, g, false); sol.rotation.x = -0.25;
  add(new THREE.PlaneGeometry(2.2, 0.5), sign('Hannah\'s Beach House', 400, 90, '#2fb6c9', '#ffffff', 34), 0, HAN_Y + 2.95, D / 2 + 0.96, g, false);
  // Surfbrett an der Seitenwand
  const sb = add(sph(1, 16), '#ffd43b', W / 2 + 0.25, HAN_Y + 1.1, 1.0, g); sb.scale.set(0.08, 1.05, 0.28); sb.rotation.x = 0.15;
  raCols.push({x0: HAN.x - D / 2 - 0.15, x1: HAN.x + D / 2 + 0.1, z0: HAN.z - W / 2 - 0.15, z1: HAN.z + W / 2 + 0.15});
}
// Deck und Treppe sind begehbar: Bodenhöhe auf Raja Ampat um Hannahs Veranda erweitern
const _raGroundBase = raGround;
raGround = function (x, z, y) {
  const b = _raGroundBase(x, z, y), dz = Math.abs(z - HAN.z), fx = x - HAN.x;
  if (fx > 2.4 && fx < 4.0 && dz < 3.3) return Math.max(b, HAN_Y);
  if (fx >= 4.0 && fx < 5.5 && dz < 0.85) return Math.max(b, HAN_Y - (fx - 4.0) / 1.5 * (HAN_Y - hRA(HAN.x + 5.5, z)));
  return b;
};
// Outdoor-Gym am Strand: Klimmzugstange, Reifen, Kettlebells, Boxsack, Yogamatte
const PULLBAR = {x: HAN.x + 5.8, z: HAN.z - 4.8}, BAGP = {x: HAN.x + 5.4, z: HAN.z + 5.0};
{
  const y = hRA(PULLBAR.x, PULLBAR.z);
  [-0.65, 0.65].forEach(d => { add(cyl(0.06, 0.07, 2.7, 8), '#2a2e33', PULLBAR.x, y + 1.35, PULLBAR.z + d, raG); raCols.push({x: PULLBAR.x, z: PULLBAR.z + d, r: 0.12}); });
  const bar = add(cyl(0.03, 0.03, 1.4, 8), '#c9d2da', PULLBAR.x, y + 2.62, PULLBAR.z, raG); bar.rotation.x = Math.PI / 2;
  const ty = hRA(HAN.x + 5.6, HAN.z + 3.4), tire = add(new THREE.TorusGeometry(0.5, 0.2, 10, 20), '#2a2a2e', HAN.x + 5.6, ty + 0.2, HAN.z + 3.4, raG); tire.rotation.x = Math.PI / 2; raCols.push({x: HAN.x + 5.6, z: HAN.z + 3.4, r: 0.7});
  [0, 1, 2].forEach(i => { const kx = HAN.x + 4.2 + i * 0.4, kz = HAN.z + 4.2, ky = hRA(kx, kz); add(sph(0.16, 12), ['#e2453a', '#2fb6c9', '#ffd43b'][i], kx, ky + 0.16, kz, raG); add(new THREE.TorusGeometry(0.1, 0.03, 6, 12), '#2a2a2e', kx, ky + 0.36, kz, raG, false); });
  const by = hRA(BAGP.x, BAGP.z);
  link([BAGP.x - 0.6, by, BAGP.z], [BAGP.x - 0.6, by + 2.6, BAGP.z], 0.06, '#2a2e33', raG); link([BAGP.x - 0.6, by + 2.6, BAGP.z], [BAGP.x, by + 2.6, BAGP.z], 0.05, '#2a2e33', raG);
  const bag = new THREE.Group(); bag.position.set(BAGP.x, by + 2.6, BAGP.z); raG.add(bag); link([0, 0, 0], [0, -0.5, 0], 0.015, '#888', bag); add(cyl(0.22, 0.22, 1.0, 14), '#e2453a', 0, -1.0, 0, bag); add(cyl(0.225, 0.225, 0.08, 14), '#1e1e22', 0, -0.55, 0, bag, false);
  raCols.push({x: BAGP.x, z: BAGP.z, r: 0.3}, {x: BAGP.x - 0.6, z: BAGP.z, r: 0.1});
  var HAN_BAG = bag;
  const my = hRA(HAN.x + 5.8, HAN.z + 2.0); add(box(0.7, 0.02, 1.8), '#3f8f6a', HAN.x + 5.8, my + 0.02, HAN.z + 2.0, raG, false).rotation.y = 0;
}
XACT.raPullup = { where: 'ra', label: 'do some pull-ups', test: () => !swimming && !held && dist2(P.x, P.z, PULLBAR.x, PULLBAR.z) < 0.9, run() { workout('pullup', PULLBAR.x, PULLBAR.z, Math.PI / 2, 'Five clean pull-ups on the beach!'); } };
XACT.raBag = { where: 'ra', label: 'punch the boxing bag', test: () => !swimming && !held && dist2(P.x, P.z, BAGP.x - 0.2, BAGP.z) < 1.3, run() { workout('punch', P.x, P.z, Math.atan2(BAGP.x - P.x, BAGP.z - P.z), 'Jab, jab, cross! The bag swings.', () => { HAN_BAG.userData.v = 1.2; }); } };
// Workouts für dich: draußen und in Hannahs Home-Gym
function workout(kind, x, z, faceYaw, msg, onHit) {
  vel.x = vel.z = 0; P.x = x; P.z = z; yaw = faceYaw;
  action = {type: 'custom', t: 0, custom(dt, A) {
    const T = A.t, k = (Math.sin(T * 4.2 - Math.PI / 2) + 1) / 2;
    ch.rig.position.set(0, 0, 0); ch.rig.rotation.set(0, 0, 0);
    if (kind === 'pullup') { ch.armL.rotation.set(-3.05 + k * 0.5, 0, 0.3); ch.armR.rotation.set(-3.05 + k * 0.5, 0, -0.3); ch.legL.rotation.x = ch.legR.rotation.x = -0.5; ch.rig.position.y = 0.25 + k * 0.42; }
    else if (kind === 'squat') { ch.legL.rotation.x = ch.legR.rotation.x = -k * 1.3; ch.rig.position.y = -k * 0.3; ch.rig.rotation.x = k * 0.4; ch.armL.rotation.set(-2.7, 0, 0.6); ch.armR.rotation.set(-2.7, 0, -0.6); }
    else if (kind === 'curl') { ch.armL.rotation.set(-0.2 - k * 2.2, 0, 0.15); ch.armR.rotation.set(-0.2 - (1 - k) * 2.2, 0, -0.15); }
    else if (kind === 'row') { ch.legL.rotation.x = ch.legR.rotation.x = -1.45 + k * 0.9; ch.rig.position.y = -0.32; ch.rig.rotation.x = 0.4 - k * 0.7; ch.armL.rotation.set(-1.5 + k * 0.6, 0, 0.2); ch.armR.rotation.set(-1.5 + k * 0.6, 0, -0.2); }
    else if (kind === 'punch') { const a = Math.sin(T * 8.4) > 0; ch.armL.rotation.set(a ? -1.6 : -0.9, 0, 0.3); ch.armR.rotation.set(a ? -0.9 : -1.6, 0, -0.3); ch.rig.rotation.y = a ? 0.2 : -0.2; if (onHit && Math.floor(T * 2.7) !== A.hit) { A.hit = Math.floor(T * 2.7); onHit(); } }
    else if (kind === 'jump') { ch.rig.position.y = Math.abs(Math.sin(T * 6)) * 0.35; ch.armL.rotation.set(0, 0, 0.3 + k * 2.6); ch.armR.rotation.set(0, 0, -0.3 - k * 2.6); }
    if (T > 3.3) {
      action = null; ch.rig.position.set(0, 0, 0); ch.rig.rotation.set(0, 0, 0); ch.legL.rotation.x = ch.legR.rotation.x = 0;
      workoutN++; heartsAt(P.x, py + 2.1, P.z, 1); toast(msg + `  💪 Workouts today: ${workoutN}`);
      const hn = RA_NPCS.find(n => n.name === 'Hannah');
      const cheer = ['Nice form!', 'Yes! One more set!', 'You are a natural!', 'Core tight, breathe out!', 'That is how we do it!'][workoutN % 5];
      if (place === 'home' && curHome === 'hannah' && hn && hn.inside) say('Hannah', cheer, hn.voice); else if (hn && !hn.inside && place === 'ra' && Math.hypot(hn.x - P.x, hn.z - P.z) < 10) say('Hannah', cheer, hn.voice);
    }
  }};
}
let workoutN = 0;

/* ---------- Hannah ---------- */
const LOOK_HANNAH = {skin: '#e9b892', hair: '#7a4a28', brow: '#4a2a16', pants: '#1e2a4a', top: M('#ff6a4a'), pony: true, headband: '#2fb6c9'};
// Laufrunde um die ganze Insel, mit Abstand zu Häusern und Tempel
const RA_OBST = () => [[VILLAGE[0].x, VILLAGE[0].z, 4.5], [VILLAGE[1].x, VILLAGE[1].z, 4.5], [HOME_RA.x, HOME_RA.z, 5], [HAN.x, HAN.z, 4.4], [26, -12, 6.6], [BOP.x, BOP.z, 2]];
const ISL_LOOP = [];
for (let i = 0; i < 32; i++) {
  const th = i / 32 * Math.PI * 2;
  for (const s of [0.935, 0.9, 0.97, 1.0, 0.87, 1.03]) { const p = elP(th, s); if (RA_OBST().every(([x, z, r]) => Math.hypot(p.x - x, p.z - z) > r)) { ISL_LOOP.push([p.x, p.z]); break; } }
}
makeNpc({
  name: 'Hannah', look: LOOK_HANNAH, group: raG, list: RA_NPCS, groundFn: raN, hut: {door: HAN_DOOR}, yard: {x: HAN.x + 4.2, z: HAN.z + 1.2}, voice: [640, 320],
  acts: [
    {id: 'run', x: ISL_LOOP[8][0], z: ISL_LOOP[8][1], yaw: 0, dur: [55, 75], anim: 'jog', jog: ISL_LOOP.slice(8).concat(ISL_LOOP.slice(0, 8)).reverse()},
    {id: 'pullups', x: PULLBAR.x, z: PULLBAR.z, yaw: Math.PI / 2, dur: [9, 12], anim: 'pullup'},
    {id: 'pushups', x: HAN.x + 5.8, z: HAN.z + 1.6, yaw: Math.PI / 2, dur: [8, 11], anim: 'pushup'},
    {id: 'squats', x: HAN.x + 6.4, z: HAN.z - 2.4, yaw: Math.PI / 2, dur: [8, 11], anim: 'squat'},
    {id: 'stretch', x: HAN.x + 5.8, z: HAN.z + 2.3, yaw: Math.PI / 2, dur: [10, 14], anim: 'yoga'},
    {id: 'inside', x: HAN_DOOR.x, z: HAN_DOOR.z, yaw: -Math.PI / 2, dur: [14, 20], inside: true}
  ],
  greet: h => h < 7 ? 'Morning! Already did my first lap.' : h < 12 ? 'Hey! Perfect time for a workout!' : h < 18 ? 'Hi! Want to train with me?' : 'Evening! Recovery time … or one more set?',
  intro: 'I am Hannah! I live in the beach house on the east side. Home gym inside, ocean gym outside.',
  lines: {
    run: ['One lap around the island is about two kilometres. I do five.', 'Run with me! Just follow the beach.', 'Hi! … can\'t talk … running!'],
    pullups: ['Twelve … thirteen … fourteen!', 'Pull-ups with an ocean view. Best gym in the world.'],
    pushups: ['Drop and give me ten! Just kidding. Unless …?', 'Push-ups in the sand are extra hard. Good!'],
    squats: ['Leg day, every day.', 'Deep squats, happy knees.'],
    stretch: ['Stretching is the secret. Nobody believes me.', 'Breathe in … and out … like the waves.']
  },
  general: () => ['My home gym has everything: rack, rower, dumbbells and a punching bag.', 'You can use the pull-up bar on the beach any time!', 'The turtles on the back beach hatch at night. I always slow down there.', 'Smoothie tip: mango, banana, a bit of coconut water. Thank me later.', 'Yosi says I run faster than his boat.', 'Want to know a secret? The view from the volcano side is the best.']
});

/* ---------- Palmen an den Seiten und hinten ---------- */
for (let i = 0; i < 22; i++) {
  const th = Math.PI / 2 + 0.25 + i / 22 * (Math.PI * 2 - 0.5) * 0.5 + (i % 2) * 0.03, s = i % 3 === 1 ? 0.86 : 0.9;
  [th, -th].forEach((a, j) => { const p = elP(a, s); if (Math.cos(a) > 0.2) return; if (Math.hypot(p.x - HAN.x, p.z - HAN.z) < 8 || Math.hypot(p.x - 26, p.z + 12) < 9) return; if (rnd() < 0.25) return; palm(p.x, p.z, 0.6 + rnd() * 0.8, Math.atan2(p.x - ISL.x, (p.z - ISL.z) * 2) + Math.PI / 2 + (rnd() - 0.5) * 0.6); });
}

/* ---------- Rückseite: Vulkanblick, Schildkrötenbabys, Gezeitentümpel, Flaschenpost ---------- */
const VBENCH = elP(Math.PI + 0.05, 0.93);
{
  const y = hRA(VBENCH.x, VBENCH.z);
  add(box(1.7, 0.08, 0.45), '#8a6a48', VBENCH.x, y + 0.45, VBENCH.z, raG); add(box(1.7, 0.35, 0.07), '#8a6a48', VBENCH.x, y + 0.7, VBENCH.z + 0.22, raG);
  [-0.7, 0.7].forEach(d => add(box(0.08, 0.45, 0.42), '#6b4a2a', VBENCH.x + d, y + 0.22, VBENCH.z, raG));
  raCols.push({x0: VBENCH.x - 0.9, x1: VBENCH.x + 0.9, z0: VBENCH.z - 0.25, z1: VBENCH.z + 0.3});
  add(box(0.1, 1.5, 0.1), '#6b4a2a', VBENCH.x + 1.6, y + 0.75, VBENCH.z + 0.2, raG);
  const sg = add(new THREE.PlaneGeometry(1.4, 0.4), sign('Volcano View', 280, 80, '#f2e6d0', '#a5442a', 34), VBENCH.x + 1.6, y + 1.45, VBENCH.z + 0.14, raG, false); sg.rotation.y = Math.PI;
  BAR_SEATS.vbench = {cam: [VBENCH.x + 0.6, y + 2.6, VBENCH.z + 3.2, -48, 7, -82], x: VBENCH.x, z: VBENCH.z - 0.05, yaw: Math.PI, y: y + 0.32, gy: 0, floor: y, standY: y, out: {x: VBENCH.x, z: VBENCH.z - 0.85}, msg: 'Watching the volcano smoke over the sea … walk or press F to get up'};
}
XACT.vbench = { where: 'ra', label: 'sit on the bench and watch the volcano', test: () => !swimming && dist2(P.x, P.z, VBENCH.x, VBENCH.z - 0.7) < 1.0, run() { sitDown('vbench'); } };
// Schildkrötenbabys krabbeln vom Nest ins Meer
const NEST_T = elP(Math.PI - 0.32, 0.9);
const hatchlings = Array.from({length: 7}, (_, i) => {
  const g = new THREE.Group(); raG.add(g); add(sph(1, 10), '#4a5a3a', 0, 0.05, 0, g).scale.set(0.07, 0.035, 0.09); add(sph(0.03, 8), '#6a7a5a', 0, 0.05, 0.1, g, false);
  const fl = [-1, 1].map(s => { const f = add(box(0.08, 0.01, 0.03), '#4a5a3a', s * 0.08, 0.04, 0.03, g, false); return f; });
  return {g, fl, t: i / 7, ox: (Math.random() - 0.5) * 1.6};
});
{ const y = hRA(NEST_T.x, NEST_T.z); add(sph(1, 12), '#d8c8a0', NEST_T.x, y - 0.02, NEST_T.z, raG, false).scale.set(0.7, 0.12, 0.7); for (let i = 0; i < 6; i++) add(sph(0.05, 6), '#f6f1e6', NEST_T.x + Math.cos(i) * 0.3, y + 0.05, NEST_T.z + Math.sin(i) * 0.3, raG, false);
  add(box(0.06, 0.6, 0.06), '#6b4a2a', NEST_T.x + 0.9, y + 0.3, NEST_T.z, raG); add(new THREE.PlaneGeometry(0.9, 0.3), sign('Turtle nest. Shh!', 240, 80, '#f2e6d0', '#3f6a3a', 28), NEST_T.x + 0.9, y + 0.62, NEST_T.z - 0.04, raG, false).rotation.y = Math.PI; }
let turtleSeen = false;
// Krabben in den Gezeitentümpeln an der Westseite
const POOLS = elP(-Math.PI / 2 - 0.15, 0.97);
const crabs = Array.from({length: 5}, (_, i) => {
  const g = new THREE.Group(); raG.add(g); add(sph(1, 10), '#d9452f', 0, 0.06, 0, g).scale.set(0.1, 0.05, 0.08);
  [-1, 1].forEach(s => { add(sph(0.035, 6), '#e2553a', s * 0.11, 0.07, 0.07, g, false); add(sph(0.012, 6), '#111', s * 0.03, 0.12, 0.05, g, false); });
  return {g, ph: i * 1.7, cx: POOLS.x + (i % 3 - 1) * 1.2, cz: POOLS.z + (i < 3 ? -1 : 1) * 0.9};
});
{ [[0, 0, 1.0], [1.6, 1.1, 0.7], [-1.4, 1.0, 0.6]].forEach(([dx, dz, r]) => { const y = hRA(POOLS.x + dx, POOLS.z + dz); const p = add(new THREE.CircleGeometry(r, 18), new THREE.MeshToonMaterial({color: '#4fc8d8', gradientMap: grad, transparent: true, opacity: 0.75}), POOLS.x + dx, y + 0.05, POOLS.z + dz, raG, false); p.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 4; i++) add(sph(0.18 + i * 0.03, 7), '#7a7468', POOLS.x + dx + Math.cos(i * 1.7) * r, y + 0.05, POOLS.z + dz + Math.sin(i * 1.7) * r, raG, false).scale.y = 0.5; }); }
// Flaschenpost am Strand im Südwesten
const BOTTLE = elP(Math.PI + 0.62, 0.96);
const bottleM = (() => { const y = hRA(BOTTLE.x, BOTTLE.z); const b = add(cyl(0.07, 0.07, 0.32, 10), new THREE.MeshToonMaterial({color: '#7ac0a0', gradientMap: grad, transparent: true, opacity: 0.7}), BOTTLE.x, y + 0.07, BOTTLE.z, raG, false); b.rotation.z = Math.PI / 2 - 0.1; add(box(0.1, 0.05, 0.05), '#f2e6d0', BOTTLE.x, y + 0.08, BOTTLE.z, raG, false); return b; })();
XACT.bottle = { where: 'ra', label: 'open the message in a bottle', test: () => !swimming && dist2(P.x, P.z, BOTTLE.x, BOTTLE.z) < 1.3, run() {
  const msgs = ['"Whoever finds this: the best mango is at Yosi\'s. – A happy traveller, 2019"', '"Dear sea, please give my flip-flop back. – Maya"', '"I ran around this island 100 times. Your turn! – H."'];
  toast('📜 ' + msgs[(workoutN + Math.floor(t / 60)) % 3]); } };
// Wegweiser für die Inselrunde
[elP(0.55, 0.95), elP(-0.55, 0.95)].forEach((p, i) => { const y = hRA(p.x, p.z); add(box(0.1, 1.5, 0.1), '#6b4a2a', p.x, y + 0.75, p.z, raG); raCols.push({x: p.x, z: p.z, r: 0.15});
  add(new THREE.PlaneGeometry(1.5, 0.38), sign(i ? '← Island loop' : 'Island loop →', 300, 76, '#f2e6d0', '#3f6a3a', 32), p.x, y + 1.4, p.z + 0.07, raG, false); });
RA_DESTS.push(['Hannah\'s beach house', 'east side, with outdoor gym', HAN.x + 4.6, HAN.z], ['Volcano View', 'bench on the back beach', VBENCH.x, VBENCH.z - 1.0], ['Turtle nest', 'back beach', NEST_T.x, NEST_T.z - 1.2], ['Tide pools', 'west side, crabs!', POOLS.x + 2.0, POOLS.z]);

function updateRaja3(dt) {
  // Boxsack schwingt aus
  const bag = HAN_BAG; bag.userData.v = (bag.userData.v || 0) * Math.exp(-dt * 1.6); bag.rotation.x = Math.sin(t * 5) * 0.25 * bag.userData.v;
  // Schildkrötenbabys
  const ny = hRA(NEST_T.x, NEST_T.z);
  hatchlings.forEach(h => {
    h.t += dt * 0.035; if (h.t > 1) { h.t -= 1; h.ox = (Math.random() - 0.5) * 1.6; }
    const dirx = Math.sin(Math.PI - 0.32), dirz = Math.cos(Math.PI - 0.32), d = h.t * 6.5;
    const x = NEST_T.x + dirx * d + h.ox * (0.3 + h.t), z = NEST_T.z + dirz * d, y = hRA(x, z);
    h.g.visible = y > SURF - 0.05; h.g.position.set(x, Math.max(y, SURF) , z); h.g.rotation.y = Math.atan2(dirx, dirz) + Math.sin(t * 6 + h.ox * 9) * 0.2;
    h.fl.forEach((f, i) => { f.rotation.y = Math.sin(t * 10 + i * 3 + h.ox * 7) * 0.6; });
  });
  if (!turtleSeen && Math.hypot(P.x - NEST_T.x, P.z - NEST_T.z) < 5) { turtleSeen = true; toast('Baby turtles! They wobble from their nest straight into the sea. 🐢'); }
  // Krabben laufen seitwärts hin und her, flüchten vor dir
  crabs.forEach(c => {
    const flee = Math.hypot(P.x - c.cx, P.z - c.cz) < 2.2;
    c.ph += dt * (flee ? 3 : 0.6);
    const x = c.cx + Math.sin(c.ph) * (flee ? 1.4 : 0.6), z = c.cz + (flee ? Math.sign(c.cz - P.z || 1) * 0.6 : 0);
    c.g.position.set(x, hRA(x, z) + 0.01, z); c.g.rotation.y = 0;
  });
  bottleM.rotation.y = Math.sin(t * 0.8) * 0.15;
}
