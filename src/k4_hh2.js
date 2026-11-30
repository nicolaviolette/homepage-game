
/* =====================================================================
   HAMBURG 2: Museumskai, Elbblick-Turm mit Fahrstuhl, Hausboot,
   Stadthaus, Nachbarn (Hein, Merle, Oma Petersen mit Krümel)
   ===================================================================== */
HHB.x0 = -89.5;
add(box(36, 1, 17), cobble, -83, -0.5, 5.3, hhG).receiveShadow = true;
add(box(22, 0.6, 3.6), '#ddd2bd', MUSH.x, -0.3, -4.6, hhG);
hhCols.push(...musExtCols);
for (let x = -86; x <= -59; x += 9) { add(cyl(0.16, 0.2, 0.45, 12), '#2b2b30', x, 0.22, -2.55, hhG); hhCols.push({x, z: -2.55, r: 0.25}); }

/* ---------- Elbblick-Turm ---------- */
const TOWER = {x: 15, z: -9.4, w: 10, d: 10, floors: 14, fh: 3.1};
const towerCanvas = canvasOnly(256, 512, () => {});
const towerTex = new THREE.CanvasTexture(towerCanvas);
function drawTower(night) {
  const g = towerCanvas.getContext('2d'), w = 256, h = 512, fl = TOWER.floors, fh = h / fl;
  g.fillStyle = '#7f9fb8'; g.fillRect(0, 0, w, h);
  for (let f = 0; f < fl; f++) for (let i = 0; i < 8; i++) {
    const lit = night > 0.3 && ((f * 7 + i * 3) % 5 < 2 || f === fl - 12);
    g.fillStyle = f === fl - 12 && night > 0.3 ? '#ffd88a' : lit ? '#ffe2a8' : ['#a8c8e0', '#b8d4ea', '#98b8d0'][(f + i) % 3];
    g.fillRect(i * 32 + 2, f * fh + 4, 28, fh - 10);
  }
  g.fillStyle = '#e8eef4'; for (let f = 0; f < fl; f++) g.fillRect(0, f * fh + fh - 6, w, 4);
  towerTex.needsUpdate = true;
}
drawTower(0);
let towerNight = -1;
{
  const g = new THREE.Group(); g.position.set(TOWER.x, 0, TOWER.z); hhG.add(g); const H = TOWER.floors * TOWER.fh;
  add(box(TOWER.w + 1.6, 1.4, TOWER.d + 1.6), '#6b6a66', 0, HW_Y + 0.3, 0, g);
  add(box(TOWER.w, H, TOWER.d), new THREE.MeshToonMaterial({map: towerTex, gradientMap: grad, emissive: '#ffffff', emissiveMap: towerTex, emissiveIntensity: 0.15}), 0, H / 2 + 0.3, 0, g);
  for (let f = 1; f < TOWER.floors; f += 1) add(box(TOWER.w + 0.8, 0.12, TOWER.d + 0.8), '#e8eef4', 0, 0.3 + f * TOWER.fh, 0, g, false);
  add(box(TOWER.w + 0.6, 0.5, TOWER.d + 0.6), '#2b3a4a', 0, H + 0.55, 0, g);
  add(sph(1, 10), '#3f8a3a', 2.5, H + 1.4, -2, g).scale.set(1, 0.8, 1); add(cyl(0.1, 0.12, 0.8, 6), '#6b4528', 2.5, H + 0.9, -2, g);
  add(box(3, 2.6, 0.12), new THREE.MeshToonMaterial({color: '#2a4a6a', gradientMap: grad, transparent: true, opacity: 0.85}), 0, 1.6, TOWER.d / 2 + 0.06, g, false);
  add(box(0.08, 2.6, 0.14), '#c9ccd2', 0, 1.6, TOWER.d / 2 + 0.08, g, false);
  add(box(4.2, 0.18, 1.6), '#2b3a4a', 0, 3.1, TOWER.d / 2 + 0.75, g);
  add(new THREE.PlaneGeometry(3.4, 0.5), sign('Elbblick Tower', 512, 76, '#2b3a4a', '#ffffff', 46), 0, 3.5, TOWER.d / 2 + 0.07, g, false);
  add(box(3.6, 0.15, 2.2), '#9a948a', 0, 0.05, TOWER.d / 2 + 1.0, g);
  hhCols.push({x0: TOWER.x - TOWER.w / 2 - 0.8, x1: TOWER.x + TOWER.w / 2 + 0.8, z0: TOWER.z - TOWER.d / 2 - 0.8, z1: TOWER.z + TOWER.d / 2 + 0.1});
}
/* ---------- Heins Hausboot ---------- */
const BOAT = {x: -29.5, z: -6.2};
const boatG = new THREE.Group(); boatG.position.set(BOAT.x, HW_Y, BOAT.z); hhG.add(boatG);
{
  add(box(6.4, 1.0, 2.8), '#2f5f9a', 0, 0.2, 0, boatG); add(box(6.5, 0.15, 2.9), '#f2f0e8', 0, 0.75, 0, boatG);
  add(box(3.6, 1.8, 2.2), '#f6efe2', -0.4, 1.7, 0, boatG); const rf = add(box(4.0, 0.15, 2.6), '#c0392b', -0.4, 2.7, 0, boatG); rf.rotation.z = 0.05;
  [-1.6, -0.4, 0.8].forEach(x => { add(cyl(0.22, 0.22, 0.05, 14), '#2a3a4a', x, 1.8, 1.12, boatG, false).rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(0.22, 0.04, 6, 14), '#d9b46a', x, 1.8, 1.13, boatG, false); });
  [2.2, 2.7].forEach(x => { add(cyl(0.14, 0.12, 0.25, 8), '#a5662a', x, 0.95, 0.9, boatG); add(sph(0.18, 8), x > 2.4 ? '#e2452a' : '#ffd43b', x, 1.15, 0.9, boatG); });
  add(cyl(0.08, 0.08, 0.6, 8), '#2b2b30', -1.6, 2.9, -0.6, boatG); link([2.9, 0.8, 0], [2.9, 2.4, 0], 0.03, '#8a8a8a', boatG); add(new THREE.PlaneGeometry(0.6, 0.4), new THREE.MeshBasicMaterial({color: 0x2f5f9a, side: THREE.DoubleSide}), 3.2, 2.2, 0, boatG, false);
  add(new THREE.PlaneGeometry(1.6, 0.36), sign('Hein\'s boat', 320, 72, '#f6efe2', '#2f5f9a', 40), -0.4, 2.3, 1.13, boatG, false);
  const gw = add(box(1.1, 0.08, 2.4), '#8a5a36', 1.2, 0.55, 2.4, boatG); gw.rotation.x = -0.25;
}
const boatSmoke = Array.from({length: 4}, (_, i) => ({m: add(sph(0.2, 8), smokeMat.clone(), 0, -50, 0, hhG, false), t: i / 4}));
/* ---------- Oma Petersens Stadthaus ---------- */
const OMA_DOOR = {x: -88.2, z: 2.2};
{
  const g = new THREE.Group(); g.position.set(-92.5, 0, 2.2); hhG.add(g);
  add(box(8, 7, 8), brick, 0, 3.5, 0, g);
  const sh = new THREE.Shape(); sh.moveTo(-4, 0); sh.lineTo(4, 0); sh.lineTo(0, 3); sh.closePath(); const gb = add(new THREE.ExtrudeGeometry(sh, {depth: 8, bevelEnabled: false}), brick, 0, 7, -4, g);
  [-1, 1].forEach(sz => { const r = add(box(0.25, 8.6, 5.2), '#5a3a2a', 0, 8.4, sz * 2.0, g); r.rotation.x = sz * 0.93; r.rotation.z = Math.PI / 2; r.rotation.y = 0; });
  add(box(0.12, 2.2, 1.1), '#2f5f4a', 4.02, 1.2, 0, g); add(box(0.14, 0.12, 1.3), '#f2e6d0', 4.05, 2.35, 0, g);
  [[-2.2, 2], [2.2, 2], [-2.2, 4.6], [0, 4.6], [2.2, 4.6]].forEach(([z, y]) => { add(box(0.08, 1.1, 0.8), '#2a3a4a', 4.02, y, z, g, false); add(box(0.1, 0.1, 1.0), '#f2e6d0', 4.04, y + 0.6, z, g, false); add(box(0.25, 0.2, 0.9), '#6b4528', 4.15, y - 0.55, z, g); for (let i = 0; i < 3; i++) add(sph(0.1, 6), ['#e2452a', '#ff8fb0', '#ffd43b'][i], 4.2, y - 0.38, z - 0.3 + i * 0.3, g); });
  add(new THREE.PlaneGeometry(0.7, 0.22), sign('Petersen', 256, 72, '#f6efe2', '#3a2a20', 40), 4.06, 2.0, 0.8, g, false).rotation.y = Math.PI / 2;
  hhCols.push({x0: -96.5, x1: -88.4, z0: -1.8, z1: 6.2});
}

/* ---------- Nachbarn in Hamburg ---------- */
const hhG0 = () => 0;
const mkCamera = g => { add(box(0.14, 0.1, 0.08), '#2b2b30', 0, 0, 0.08, g, false); add(cyl(0.03, 0.03, 0.06, 10), '#4a5a6a', 0, 0, 0.14, g, false).rotation.x = Math.PI / 2; };
const mkBread = g => { add(box(0.16, 0.08, 0.1), '#d9a24a', 0, 0, 0.08, g, false); };
const HEIN = makeNpc({
  name: 'Hein', look: LOOK_HEIN, group: hhG, list: HH_NPCS, groundFn: hhG0, hut: {door: {x: BOAT.x + 1.2, z: -2.4}}, yard: {x: KIOSK.x + 2.6, z: KIOSK.z - 0.4}, voice: [300, 180],
  props: [['spatula', mkSpatula, [0, -0.28, 0.06]], ['bread', mkBread, [0, -0.28, 0.06]]],
  acts: [
    {id: 'kiosk', x: KIOSK.x, z: KIOSK.z - 0.6, yaw: 0, dur: [35, 55], anim: 'wipe', via: [[KIOSK.x + 2.2, KIOSK.z - 0.6]]},
    {id: 'gulls', x: 3, z: -2.3, yaw: Math.PI, dur: [8, 12], prop: 'bread', anim: 'feed'},
    {id: 'view', x: -12, z: -2.2, yaw: Math.PI, dur: [6, 9], anim: 'view'},
    {id: 'inside', x: BOAT.x + 1.2, z: -2.4, yaw: Math.PI, dur: [8, 14], inside: true}
  ],
  greet: h => h < 11 ? 'Moin! Early bird, eh?' : h < 18 ? 'Moin moin!' : 'Moin! Yes, we say Moin in the evening too.',
  intro: 'I am Hein. Fish rolls by day, my houseboat by night.',
  lines: {kiosk: ['Fish rolls don\'t sell themselves!', 'Bismarck or shrimp? Both, of course.'], gulls: ['The seagulls are the real bosses here.', 'Don\'t tell anyone I feed them.'], view: ['Look at that container ship. Huge, eh?', 'The Elbe never gets boring.']},
  general: () => ['A bit of Schietwetter never hurt anyone.', 'My houseboat is the blue one by the landing stages.', 'Merle from the tower jogs past every morning.', 'Oma Petersen has the best-behaved dachshund in town.']
});
const heinAtKiosk = () => HEIN.state === 'do' && HEIN.act && HEIN.act.id === 'kiosk' && !HEIN.inside;
HEIN.x = KIOSK.x; HEIN.z = KIOSK.z - 0.6; HEIN.act = HEIN.acts[0]; HEIN.state = 'do'; HEIN.t = 40;
const LOOK_MERLE = {skin: '#f6d6c0', hair: '#e8c070', brow: '#b8904a', pants: '#2b2b2e', top: M('#3fa0c8'), bun: true};
makeNpc({
  name: 'Merle', look: LOOK_MERLE, group: hhG, list: HH_NPCS, groundFn: hhG0, hut: {door: {x: TOWER.x + 1.4, z: -2.4}}, yard: {x: 22, z: 2.0}, voice: [560, 300],
  props: [['camera', mkCamera, [0, -0.25, 0.05]]],
  acts: [
    {id: 'jog', x: -20, z: 6.5, yaw: 0, dur: [16, 24], anim: 'jog', jog: [[-20, 6.5], [45, 6.5], [45, 8.6], [-20, 8.6]]},
    {id: 'photo', x: 30, z: -2.2, yaw: Math.PI, dur: [6, 10], prop: 'camera', anim: 'photo'},
    {id: 'bench', x: 36, z: 2.25, yaw: Math.PI, dur: [10, 16], anim: 'sit'},
    {id: 'read', x: 12, z: 2.25, yaw: Math.PI, dur: [10, 16], anim: 'sit'},
    {id: 'inside', x: TOWER.x + 1.4, z: -2.4, yaw: Math.PI, dur: [10, 16], inside: true}
  ],
  greet: h => h < 11 ? 'Moin! Just back from my run.' : h < 18 ? 'Hi neighbour!' : 'Evening! Isn\'t the harbour pretty with all the lights?',
  intro: 'I am Merle, I live in the Elbblick Tower too. Floor seven!',
  lines: {jog: ['Can\'t stop, interval training!', 'Ten more minutes!'], photo: ['The light on the cranes is perfect right now.', 'I collect photos of ships. Weird hobby?'], bench: ['Watching ships is the best therapy.', 'That ferry is always on time.'], read: ['This book is about pirates on the Elbe!', 'Just one more chapter …']},
  general: () => ['Your apartment has the better view, I am a bit jealous.', 'Have you tried Hein\'s shrimp roll?', 'The museum on the quay has a whale shark!']
});
const LOOK_OMA = {skin: '#f2cdb8', hair: '#e8e8e8', brow: '#c8c8c8', pants: '#5a4a6a', top: M('#c06a8a'), bun: true, glasses: true};
const OMA = makeNpc({
  name: 'Oma Petersen', look: LOOK_OMA, group: hhG, list: HH_NPCS, groundFn: hhG0, hut: {door: OMA_DOOR}, yard: {x: -84, z: 2.4}, voice: [620, 200],
  props: [['bread', mkBread, [0, -0.28, 0.06]]],
  acts: [
    {id: 'feed', x: -40, z: -2.3, yaw: Math.PI, dur: [10, 14], prop: 'bread', anim: 'feed'},
    {id: 'bench', x: -26, z: 2.25, yaw: Math.PI, dur: [12, 18], anim: 'sit'},
    {id: 'view', x: -66, z: -2.2, yaw: Math.PI, dur: [6, 9], anim: 'view'},
    {id: 'stroll', x: -5, z: 7, yaw: 0, dur: [6, 9], anim: 'view'},
    {id: 'inside', x: OMA_DOOR.x + 0.4, z: OMA_DOOR.z, yaw: -Math.PI / 2, dur: [12, 18], inside: true}
  ],
  greet: h => h < 11 ? 'Moin, min Deern! Up so early?' : h < 18 ? 'Moin! Lovely to see you.' : 'Na, still out? Mind the cold wind!',
  intro: 'I am Oma Petersen, and this is Krümel. We live in the red house at the end.',
  lines: {feed: ['Krümel is jealous of the seagulls.', 'They know me, the cheeky things.'], bench: ['In my day, the cranes were much smaller.', 'Sit with me for a moment, dear.'], view: ['Fifty years I have watched this river.', 'Look, the museum! I donated my grandfather\'s ship in a bottle … or did I lose it?'], stroll: ['Krümel needs his walk, rain or shine.', 'A little stroll keeps you young!']},
  general: () => ['Hein gives me the fish rolls for half price.', 'That Merle is always running. Where to, I wonder?', 'Krümel, sit! … Well, he never listens.'],
  speed: 1.1
});
OMA.speedMul = 0.7;
// Dackel Krümel
const krumel = makeDog(); outG.remove(krumel.g); hhG.add(krumel.g); krumel.g.scale.set(0.85, 0.75, 1.15);
krumel.g.traverse(o => { if (o.material && o.material.color) { const hex = o.material.color.getHexString(); if (hex === 'e0913a') o.material = M('#7a4a22'); else if (hex === 'fbf4ea') o.material = M('#5a3418'); } });
Object.assign(krumel, {x: -83, z: 3.4, yaw: 0, ph: 0, hop: 0, moving: false, pose: 'sit', t: 2});
function updateKrumel(dt) {
  const k = krumel; k.t -= dt; k.hop = Math.max(0, k.hop - dt * 2);
  let tx, tz, moving = false, sp = 1.6;
  if (OMA.inside) { tx = OMA_DOOR.x + 0.8; tz = OMA_DOOR.z + 1.2; } else { const a = OMA.yaw - 1.6; tx = OMA.x + Math.sin(a) * 0.9; tz = OMA.z + Math.cos(a) * 0.9; }
  const d = Math.hypot(tx - k.x, tz - k.z);
  if (d > 0.5 || (k.moving && d > 0.1)) { sp = d > 3 ? 3.2 : 1.6; k.moving = !petStep(k, tx, tz, sp, dt); moving = k.moving; }
  else { k.moving = false; if (k.t < 0) { k.pose = Math.random() < 0.5 ? 'lie' : 'sit'; k.t = 5 + Math.random() * 6; } }
  k.tail.rotation.z = Math.sin(t * (moving ? 10 : 4)) * 0.5; k.tongue.visible = moving && sp > 2;
  k.head.rotation.y = !moving && Math.hypot(P.x - k.x, P.z - k.z) < 4 ? Math.max(-0.7, Math.min(0.7, Math.atan2(P.x - k.x, P.z - k.z) - k.yaw)) : 0;
  petPose(k, moving, sp, dt); k.g.position.y = 0;
}
XACT.krumel = { where: 'hh', label: 'pet Krümel', test: () => !held && Math.hypot(P.x - krumel.x, P.z - krumel.z) < 1.6, run() { krumel.hop = 1; SFX.woof(0.08); heartsAt(krumel.x, 0.8, krumel.z, 2); toast('Krümel wiggles his whole long body. So cute!'); } };
function updateHHExtras(dt) {
  updateKrumel(dt);
  const night = 1 - smooth(0.15, 0.7, env.day), nb = night > 0.3 ? 1 : 0; if (nb !== towerNight) { towerNight = nb; drawTower(night); }
  boatSmoke.forEach(p => { p.t += dt * 0.2; if (p.t > 1) p.t -= 1; p.m.position.set(BOAT.x - 1.6 + Math.sin(p.t * 3) * 0.2, HW_Y + 3.2 + p.t * 2.5, BOAT.z - 0.6); p.m.scale.setScalar(0.4 + p.t * 1.4); p.m.material.opacity = 0.35 * (1 - p.t) * (HEIN.inside ? 1 : 0.3); });
  boatG.rotation.z = Math.sin(t * 0.7) * 0.015; boatG.position.y = HW_Y + Math.sin(t * 0.9) * 0.04;
  if (!HEIN.greetedK && heinAtKiosk() && Math.hypot(P.x - KIOSK.x, P.z - KIOSK.z - 1.5) < 5) { HEIN.greetedK = true; heinSay('Moin moin! Fancy a fish roll?'); }
  if (Math.hypot(P.x - KIOSK.x, P.z - KIOSK.z) > 10) HEIN.greetedK = false;
}

/* =====================================================================
   WOHNUNG im 12. Stock: Eingang, Küche, Wohnzimmer, Sportzimmer,
   Bad, Gästezimmer, Abstellkammer, Fahrstuhl, Elbblick
   ===================================================================== */
const aptG = new THREE.Group(); aptG.visible = false; scene.add(aptG);
const APTB = {x0: -14.8, x1: 14.8, z0: -9.6, z1: 7.3}, aptCols = [];
const APT_IN = {x: -2.9, z: 4.8};
let aptDoorT = 0;
const parquet = texMat(texFrom(floorCanvas, 8, 5), {color: '#f0dcc0'});
add(box(30, 0.2, 18), parquet, 0, -0.1, -1.5, aptG);
const tile = texMat(texFrom(canvasOnly(64, 64, (g, w, h) => { g.fillStyle = '#e8eef2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c8d2d8'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); } }), 7, 9));
add(box(7, 0.02, 9), tile, -11.5, 0.01, 2.5, aptG, false);
const wallA = M('#f4efe8'), WH = 3.2;
const wA = (x0, x1, z0, z1, h = WH, mat = wallA) => { add(box(Math.max(0.15, x1 - x0), h, Math.max(0.15, z1 - z0)), mat, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, aptG); aptCols.push({x0: Math.min(x0, x1) - 0.05, x1: Math.max(x0, x1) + 0.05, z0: Math.min(z0, z1) - 0.05, z1: Math.max(z0, z1) + 0.05}); };
// Glasfront hinten mit Elbblick
const glassAM = new THREE.MeshToonMaterial({color: '#cfeaf8', gradientMap: grad, transparent: true, opacity: 0.18, depthWrite: false});
add(box(30, WH, 0.06), glassAM, 0, WH / 2, -10.05, aptG, false);
for (let x = -15; x <= 15.01; x += 2.5) add(box(0.08, WH, 0.12), '#2b3a4a', x, WH / 2, -10.05, aptG, false);
add(box(30.2, 0.15, 0.2), '#2b3a4a', 0, WH, -10.05, aptG); add(box(30.2, 0.1, 0.2), '#2b3a4a', 0, 0.05, -10.05, aptG);
aptCols.push({x0: -15, x1: 15, z0: -10.3, z1: -9.85});
[-15.05, 15.05].forEach(x => { add(box(0.1, WH, 8), glassAM, x, WH / 2, -6, aptG, false); wA(x - 0.05, x + 0.05, -2, 7.3); aptCols.push({x0: x - 0.2, x1: x + 0.2, z0: -10, z1: -2}); });
add(box(30.2, 0.1, 0.12), '#2b3a4a', 0, 0.05, 7.3, aptG, false);
const harbourCanvas = canvasOnly(1024, 360, () => {}), harbourTex = new THREE.CanvasTexture(harbourCanvas);
function drawHarbourView() {
  const g = harbourCanvas.getContext('2d'), w = 1024, h = 360, night = 1 - smooth(0.15, 0.7, env.day);
  const gr = g.createLinearGradient(0, 0, 0, h * 0.55); gr.addColorStop(0, css(env.top || [120, 170, 220])); gr.addColorStop(1, css(env.hor || [220, 230, 240])); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (env.stars > 0.1) { g.fillStyle = `rgba(255,255,255,${env.stars})`; for (let i = 0; i < 80; i++) g.fillRect((i * 97) % w, (i * 53) % (h * 0.4), 2, 2); }
  g.fillStyle = css(mixc([110, 120, 120], [30, 35, 45], night)); g.fillRect(0, h * 0.5, w, h * 0.08);
  const cont = ['#c0392b', '#2f5f9a', '#3f8f5a', '#d9a52f', '#e2652a'];
  for (let i = 0; i < 110; i++) { g.fillStyle = night > 0.5 ? '#2a2a34' : cont[(i * 7) % 5]; g.fillRect(30 + i * 9, h * 0.5 - 5 - (i % 3) * 4, 8, 4); }
  for (let i = 0; i < 6; i++) { const x = 80 + i * 160; g.strokeStyle = night > 0.5 ? '#1a1a22' : (i % 2 ? '#2f5f9a' : '#c0392b'); g.lineWidth = 3; g.beginPath(); g.moveTo(x, h * 0.5); g.lineTo(x, h * 0.34); g.lineTo(x + 44, h * 0.34); g.moveTo(x - 18, h * 0.34); g.lineTo(x + 10, h * 0.34); g.moveTo(x + 14, h * 0.5); g.lineTo(x + 14, h * 0.34); g.stroke(); if (night > 0.3) { g.fillStyle = '#ff4030'; g.beginPath(); g.arc(x, h * 0.33, 3, 0, 7); g.fill(); } }
  const wg = g.createLinearGradient(0, h * 0.58, 0, h); wg.addColorStop(0, css(mixc([90, 140, 165], [20, 30, 50], night))); wg.addColorStop(1, css(mixc([60, 110, 140], [10, 15, 30], night))); g.fillStyle = wg; g.fillRect(0, h * 0.58, w, h * 0.42);
  g.strokeStyle = `rgba(255,255,255,${0.25 - night * 0.15})`; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = (i * 131) % w, y = h * 0.62 + ((i * 37) % 120); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30, y); g.stroke(); }
  if (night > 0.3) { g.fillStyle = 'rgba(255,210,120,.5)'; for (let i = 0; i < 30; i++) g.fillRect((i * 151) % w, h * 0.6 + (i % 5) * 18, 3, 14); }
  const sx = ((t * 6) % (w + 400)) - 200; g.fillStyle = night > 0.5 ? '#20283a' : '#1e2a4a'; g.fillRect(sx, h * 0.66, 260, 24); g.fillStyle = '#f2f0e8'; g.fillRect(sx + 10, h * 0.66 - 30, 34, 30);
  for (let i = 0; i < 10; i++) { g.fillStyle = cont[i % 5]; g.fillRect(sx + 52 + i * 19, h * 0.66 - 12 - (i % 2) * 10, 17, 12); }
  g.fillStyle = css(mixc([150, 80, 60], [60, 30, 30], night)); g.fillRect(w * 0.78, h * 0.42, 140, 50);
  g.fillStyle = night > 0.4 ? 'rgba(255,220,150,.8)' : '#c8dcea'; g.beginPath(); g.moveTo(w * 0.78, h * 0.42); g.quadraticCurveTo(w * 0.8, h * 0.3, w * 0.82, h * 0.36); g.quadraticCurveTo(w * 0.84, h * 0.28, w * 0.86, h * 0.35); g.quadraticCurveTo(w * 0.88, h * 0.3, w * 0.78 + 140, h * 0.42); g.fill();
  harbourTex.needsUpdate = true;
}
add(new THREE.PlaneGeometry(64, 22.5), new THREE.MeshBasicMaterial({map: harbourTex}), 0, 2, -22, aptG, false);
// Innenwände (Linie z = -2 zwischen vorne und hinten)
wA(-15, -12.2, -2.05, -1.95); wA(-10.8, -8, -2.05, -1.95); wA(4, 15, -2.05, -1.95);
add(box(0.12, WH, 8), new THREE.MeshToonMaterial({color: '#dff2fa', gradientMap: grad, transparent: true, opacity: 0.3, depthWrite: false}), 6, WH / 2, -6, aptG, false); aptCols.push({x0: 5.9, x1: 6.1, z0: -10, z1: -4.6}, {x0: 5.9, x1: 6.1, z0: -3.2, z1: -2});
add(box(0.15, WH, 0.15), '#2b3a4a', 6, WH / 2, -4.6, aptG); add(box(0.15, WH, 0.15), '#2b3a4a', 6, WH / 2, -3.2, aptG);
wA(-8.05, -7.95, -2, 7.3); wA(-4.05, -3.95, -2, -1.5); wA(-4.05, -3.95, 0, 2.5); wA(-8, -4, 2.45, 2.55);
wA(3.95, 4.05, -2, -1); wA(3.95, 4.05, 0.4, 7.3);
// Fahrstuhl
const elev = new THREE.Group(); aptG.add(elev);
add(box(3.8, 0.04, 4.4), '#c9ccd2', -6, 0.02, 4.8, elev, false); add(box(0.08, WH, 4.4), '#b8bcc4', -7.9, WH / 2, 4.8, elev, false);
add(box(0.6, 0.06, 0.4), '#2b2b30', -7.8, 1.2, 5.4, elev, false); add(sph(0.04, 6), new THREE.MeshBasicMaterial({color: 0xffcf7a}), -7.75, 1.25, 5.3, elev, false);
const elDoors = [-1, 1].map(s2 => add(box(0.08, 2.4, 0.85), '#c9ccd2', -4, 1.2, 4.8 + s2 * 0.42, aptG));
add(box(0.1, 0.3, 1.9), '#2b3a4a', -4, 2.55, 4.8, aptG); add(new THREE.PlaneGeometry(0.5, 0.2), new THREE.MeshBasicMaterial({map: canvasTex(64, 24, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 64, 24); g.fillStyle = '#ff7a2a'; g.font = '800 18px monospace'; g.fillText('12', 22, 18); })}), -3.94, 2.55, 4.8, aptG, false).rotation.y = Math.PI / 2;
aptCols.push({x0: -8, x1: -4.1, z0: 2.5, z1: 7.3});
// Eingang
add(box(1.6, 0.02, 1.0), texMat(texFrom(matCanvas)), -2.6, 0.02, 4.8, aptG, false);
add(box(0.4, 0.9, 1.6), '#6b4528', 3.6, 0.45, 5.4, aptG); add(box(0.06, 1.4, 0.9), '#cfe6f2', 3.92, 1.8, 5.4, aptG, false);
[[3.7, 2.2, 3.4], [3.7, 2.2, 3.0]].forEach(([x, y, z], i) => { link([x, 0, z], [x, y, z], 0.03, '#2b2b2e', aptG); add(sph(0.3, 8), i ? '#3f8f5a' : '#c0392b', x, y - 0.4, z, aptG).scale.set(0.6, 1, 0.4); });
add(cyl(0.3, 0.25, 0.5, 12), '#e8e0d2', -3.4, 0.25, 0.9, aptG); add(sph(0.5, 10), '#3f8a3a', -3.4, 0.9, 0.9, aptG); aptCols.push({x: -3.4, z: 0.9, r: 0.35});
aptCols.push({x0: 3.35, x1: 3.9, z0: 4.5, z1: 6.3});
// Küche (links hinten)
add(box(1.0, 0.95, 7), '#f6f4f0', -14.4, 0.48, -6, aptG); add(box(1.1, 0.06, 7.1), '#3a3a3e', -14.4, 0.98, -6, aptG); add(box(0.7, 0.9, 7), '#f6f4f0', -14.6, 2.4, -6, aptG);
add(box(1.0, 2.4, 1.1), '#d8dce2', -14.4, 1.2, -9.2, aptG); add(box(0.04, 1.6, 0.04), '#9aa3ad', -13.88, 1.4, -8.8, aptG, false);
[[-7.8], [-7.2]].forEach(([z]) => add(cyl(0.12, 0.12, 0.02, 14), '#2b2b30', -14.3, 1.02, z, aptG, false));
add(box(0.5, 0.15, 0.6), '#9aa3ad', -14.3, 0.98, -4.6, aptG, false); add(cyl(0.02, 0.02, 0.4, 6), '#c9ccd2', -14.6, 1.2, -4.6, aptG, false);
const coffeeM = new THREE.Group(); coffeeM.position.set(-14.25, 1.0, -3.4); aptG.add(coffeeM); add(box(0.4, 0.45, 0.35), '#2b2b30', 0, 0.22, 0, coffeeM); add(box(0.05, 0.08, 0.1), '#c9ccd2', 0.18, 0.2, 0, coffeeM, false);
aptCols.push({x0: -15, x1: -13.85, z0: -9.8, z1: -2.4});
add(box(1.4, 0.95, 3.6), '#2f3a4a', -10, 0.48, -6, aptG); add(box(1.6, 0.06, 3.8), '#f2f0e8', -10, 0.98, -6, aptG); aptCols.push({x0: -10.8, x1: -9.2, z0: -7.9, z1: -4.1});
[-7.2, -6, -4.8].forEach(z => { add(cyl(0.2, 0.2, 0.06, 12), '#d9a24a', -8.7, 0.75, z, aptG); add(cyl(0.04, 0.04, 0.75, 6), '#2b2b30', -8.7, 0.37, z, aptG); });
[-11, -9].forEach(x => { link([x, WH, -6], [x, 2.2, -6], 0.01, '#2b2b30', aptG); add(new THREE.SphereGeometry(0.25, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), M('#2b2b30'), x, 2.15, -6, aptG, false); add(sph(0.08, 6), new THREE.MeshBasicMaterial({color: 0xfff2c8}), x, 2.05, -6, aptG, false); });
// Wohnzimmer (Mitte hinten)
add(box(9, 0.02, 5), '#c8b89a', 0, 0.02, -6, aptG, false);
add(box(6, 0.45, 1.2), '#5a6a7a', 0, 0.3, -3.7, aptG); add(box(6, 0.8, 0.3), '#4a5a6a', 0, 0.7, -3.2, aptG); add(box(1.2, 0.45, 2.6), '#5a6a7a', -2.4, 0.3, -5.2, aptG);
[-2, 0, 2].forEach(x => add(box(0.9, 0.5, 0.25), ['#e2652a', '#f2e6d0', '#3f8f9a'][(x + 2) / 2], x, 0.75, -3.45, aptG));
aptCols.push({x0: -3.1, x1: 3.1, z0: -4.4, z1: -3.0}, {x0: -3.1, x1: -1.7, z0: -6.6, z1: -3.0});
add(cyl(0.7, 0.7, 0.08, 20), '#8a5a36', 0.6, 0.42, -6.2, aptG); add(cyl(0.08, 0.1, 0.4, 8), '#2b2b30', 0.6, 0.2, -6.2, aptG); aptCols.push({x: 0.6, z: -6.2, r: 0.75});
add(cyl(0.06, 0.06, 0.12, 10), '#fffaf0', 0.4, 0.52, -6.1, aptG); add(cyl(0.09, 0.08, 0.1, 10), '#2f5f9a', 0.85, 0.51, -6.3, aptG);
add(box(0.4, 2.6, 2.2), '#6b4528', 5.3, 1.3, -7.6, aptG); for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) add(box(0.25, 0.3, 0.08), ['#c0392b', '#2f5f9a', '#3f8f5a', '#d9a52f'][(i + k) % 4], 5.2, 0.4 + i * 0.6, -8.4 + k * 0.32, aptG, false);
aptCols.push({x0: 5.05, x1: 5.6, z0: -8.8, z1: -6.4});
[[-4.6, -9.2], [4.4, -9.2]].forEach(([x, z]) => { add(cyl(0.35, 0.28, 0.6, 12), '#e8e0d2', x, 0.3, z, aptG); add(sph(0.6, 10), '#3f8a3a', x, 1.2, z, aptG).scale.y = 1.4; aptCols.push({x, z, r: 0.45}); });
const binoc = new THREE.Group(); binoc.position.set(-1, 0, -9.2); aptG.add(binoc);
[[-0.3, 0.2], [0.3, 0.2], [0, -0.3]].forEach(([x, z]) => link([0, 1.3, 0], [x, 0, z], 0.02, '#2b2b30', binoc)); [-0.08, 0.08].forEach(x => { const b = add(cyl(0.06, 0.07, 0.3, 10), '#2b2b30', x, 1.42, -0.05, binoc); b.rotation.x = Math.PI / 2; }); aptCols.push({x: -1, z: -9.2, r: 0.35});
const aptLight = [[-10, -6], [0, -6], [10, -6], [-11, 2.5], [0, 2.5], [9.5, 2.5]].map(([x, z]) => { const l = new THREE.PointLight(0xffe2b8, 0.5, 10, 2); l.position.set(x, 2.8, z); aptG.add(l); return l; });
// Sportzimmer (rechts hinten)
add(box(8.6, 0.02, 7.6), '#3a4a5a', 10.6, 0.02, -6, aptG, false);
const tread = new THREE.Group(); tread.position.set(8.2, 0, -8.2); aptG.add(tread);
add(box(0.9, 0.25, 2.2), '#2b2b30', 0, 0.12, 0, tread); const belt = add(box(0.7, 0.02, 2.0), '#4a4a50', 0, 0.26, 0, tread, false);
[-0.4, 0.4].forEach(x => link([x, 0.25, -0.9], [x, 1.3, -1.1], 0.04, '#9aa3ad', tread)); add(box(0.9, 0.3, 0.15), '#2b2b30', 0, 1.35, -1.1, tread); aptCols.push({x0: 7.7, x1: 8.7, z0: -9.4, z1: -9.0});
const bag = new THREE.Group(); bag.position.set(13.2, WH, -8.4); aptG.add(bag); link([0, 0, 0], [0, -0.6, 0], 0.015, '#9aa3ad', bag); add(cyl(0.35, 0.35, 1.3, 14), '#c0392b', 0, -1.25, 0, bag); aptCols.push({x: 13.2, z: -8.4, r: 0.45});
add(box(1, 0.02, 2.2), '#8a63c9', 11, 0.03, -4.3, aptG, false);
add(box(0.5, 0.9, 1.4), '#2b2b30', 14.5, 0.45, -4.5, aptG); for (let i = 0; i < 4; i++) { const d = add(cyl(0.08, 0.08, 0.3, 8), '#5a5a62', 14.4, 0.95 + (i % 2) * 0.2, -5 + Math.floor(i / 2) * 0.7, aptG); d.rotation.x = Math.PI / 2; }
aptCols.push({x0: 14.2, x1: 15, z0: -5.3, z1: -3.7});
add(box(0.06, 2.4, 4), '#cfe6f2', 14.9, 1.5, -8, aptG, false);
link([12, 2.6, -3.4], [14.6, 2.6, -3.4], 0.03, '#9aa3ad', aptG);
add(new THREE.PlaneGeometry(1.6, 0.3), sign('Sports room', 320, 60, '#f6efe2', '#3a2a20', 36), 6.08, 2.85, -3.9, aptG, false).rotation.y = Math.PI / 2;
// Bad (links vorne)
add(box(0.06, 2.2, 2.4), new THREE.MeshToonMaterial({color: '#dff2fa', gradientMap: grad, transparent: true, opacity: 0.35, depthWrite: false}), -12.6, 1.1, 5.9, aptG, false); add(box(2.4, 0.06, 2.4), '#e8eef2', -13.8, 0.04, 5.9, aptG, false);
add(cyl(0.2, 0.2, 0.03, 14), '#c9ccd2', -13.8, 2.6, 5.9, aptG, false); link([-13.8, 2.62, 5.9], [-14.8, 2.62, 5.9], 0.02, '#c9ccd2', aptG); aptCols.push({x0: -15, x1: -12.5, z0: 4.65, z1: 7.3});
const tub = new THREE.Group(); tub.position.set(-11.5, 0, 0.4); aptG.add(tub); add(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M('#ffffff'), 0, 0.62, 0, tub).scale.set(0.55, 0.6, 1.0); add(new THREE.TorusGeometry(1, 0.06, 6, 30), '#ffffff', 0, 0.62, 0, tub).scale.set(0.55, 1, 1); tub.children[1].rotation.x = Math.PI / 2;
const tubWater = add(cyl(0.92, 0.92, 0.04, 24), new THREE.MeshToonMaterial({color: '#9fd8f0', gradientMap: grad, transparent: true, opacity: 0.8}), 0, 0.5, 0, tub, false); tubWater.scale.x = 0.52;
const foamB = []; for (let i = 0; i < 9; i++) foamB.push(add(sph(0.12 + (i % 3) * 0.04, 8), '#ffffff', (i % 3 - 1) * 0.16, 0.56, Math.floor(i / 3) * 0.4 - 0.4, tub, false)); foamB.forEach(f => { f.visible = false; });
aptCols.push({x0: -12.1, x1: -10.9, z0: -0.65, z1: 1.45});
add(box(2.4, 0.9, 0.6), '#f6f4f0', -11, 0.45, 6.9, aptG); add(box(2.2, 1.0, 0.04), '#cfe6f2', -11, 1.7, 7.2, aptG, false); [-11.6, -10.4].forEach(x => add(cyl(0.2, 0.16, 0.08, 12), '#ffffff', x, 0.92, 6.9, aptG, false)); aptCols.push({x0: -12.25, x1: -9.75, z0: 6.55, z1: 7.3});
add(box(0.5, 0.45, 0.65), '#ffffff', -8.5, 0.25, 4.4, aptG); add(box(0.5, 0.6, 0.2), '#ffffff', -8.5, 0.6, 4.0, aptG); aptCols.push({x0: -8.8, x1: -8.1, z0: 3.6, z1: 4.8});
add(cyl(0.3, 0.25, 0.5, 12), '#e8e0d2', -9.0, 0.25, 0.0, aptG); add(sph(0.45, 8), '#3f9a5a', -9.0, 0.85, 0.0, aptG);
add(box(0.06, 0.8, 1.4), '#f2e6d0', -14.9, 1.4, 2.2, aptG, false); add(box(0.08, 0.4, 0.9), '#3fa0c8', -14.85, 1.2, 2.2, aptG, false);
add(new THREE.PlaneGeometry(1.2, 0.3), sign('Bathroom', 256, 60, '#f6efe2', '#3a2a20', 36), -11.5, 2.85, -1.88, aptG, false);
// Abstellkammer
for (let i = 0; i < 3; i++) { add(box(0.5, 0.05, 2.0), '#8a6a48', -7.6, 0.5 + i * 0.7, 0.3, aptG); for (let k = 0; k < 3; k++) add(box(0.45, 0.4, 0.5), ['#c9a66a', '#b08a5a', '#d9b88a'][(i + k) % 3], -7.6, 0.75 + i * 0.7, -0.4 + k * 0.65, aptG); }
aptCols.push({x0: -7.95, x1: -7.3, z0: -0.8, z1: 1.4});
add(box(0.3, 1.2, 0.3), '#e2452a', -5.0, 0.6, -1.5, aptG); link([-4.6, 0, -1.6], [-4.7, 1.3, -1.4], 0.02, '#9aa3ad', aptG); add(box(0.6, 0.15, 1.0), '#5a4a6a', -6.2, 0.6, 2.0, aptG);
[-1, 1].forEach(sx => { const s2 = add(box(0.08, 1.8, 0.1), sx < 0 ? '#3f8f5a' : '#d63a32', -5.0 + sx * 0.1, 0.95, 1.9, aptG); s2.rotation.z = 0.08; });
add(new THREE.PlaneGeometry(1.1, 0.26), sign('Storage', 256, 60, '#f6efe2', '#3a2a20', 36), -3.93, 2.4, -0.7, aptG, false).rotation.y = Math.PI / 2;
// Gästezimmer (rechts vorne)
add(box(10.5, 0.02, 8.8), '#d8c8b0', 9.5, 0.02, 2.6, aptG, false);
add(box(2.4, 0.5, 2.8), '#f2e6d0', 12.6, 0.3, 4.6, aptG); add(box(2.4, 0.2, 1.6), '#7fb8e0', 12.6, 0.62, 5.2, aptG); add(box(2.6, 1.1, 0.2), '#8a6a48', 12.6, 0.8, 3.15, aptG); [-0.6, 0.6].forEach(x => add(box(0.8, 0.2, 0.5), '#ffffff', 12.6 + x, 0.65, 3.6, aptG));
aptCols.push({x0: 11.35, x1: 13.85, z0: 3.05, z1: 6.05});
add(box(0.6, 0.6, 0.6), '#8a6a48', 14.4, 0.3, 2.6, aptG); add(cyl(0.12, 0.18, 0.4, 10), '#f2e6d0', 14.4, 0.8, 2.6, aptG); const nl = new THREE.PointLight(0xffcf8a, 0.4, 5, 2); nl.position.set(14.4, 1.2, 2.6); aptG.add(nl);
add(box(2.4, 2.4, 0.7), '#d8c8b0', 7.4, 1.2, 6.9, aptG); add(box(0.02, 2.2, 0.02), '#8a6a48', 7.4, 1.2, 6.54, aptG, false); aptCols.push({x0: 6.15, x1: 8.65, z0: 6.5, z1: 7.3});
[[9, 2.0], [10.6, 2.2]].forEach(([x, y], i) => add(box(0.9, 0.7, 0.04), i ? '#7fb8e0' : '#e2a05a', x, y, 7.26, aptG, false));
add(new THREE.PlaneGeometry(1.3, 0.3), sign('Guest room', 256, 60, '#f6efe2', '#3a2a20', 34), 4.08, 2.4, 2.4, aptG, false).rotation.y = Math.PI / 2;
add(new THREE.PlaneGeometry(1.6, 0.3), sign('Moin, welcome home!', 384, 64, '#f6efe2', '#2f5f9a', 34), 0, 2.85, 7.25, aptG, false).rotation.y = Math.PI;

/* ---------- Aktionen in der Wohnung ---------- */
const aptAct = (id, label, x, z, r, run) => { XACT[id] = {where: 'apt', label, test: () => !seat && Math.hypot(P.x - x, P.z - z) < r, run}; };
const custom = (dur, fn, done) => { vel.x = vel.z = 0; action = {type: 'custom', t: 0, custom(dt, A) { fn(A.t, dt, A); if (A.t > dur) { action = null; if (done) done(); } }}; };
aptAct('elevator', 'take the elevator down', -3.3, 4.8, 1.0, () => goPlace('hh', {x: TOWER.x, z: -1.4}, '🛗  Down to the ground floor …'));
aptAct('coffee', 'make a coffee', -13.3, -3.4, 1.0, () => { if (held) { toast('Hands full! Finish what you have first.'); return; } yaw = -Math.PI / 2; custom(1.8, tt => { ch.armR.rotation.set(-1.2, 0, -0.2); if (actx && Math.random() < 0.3) noiseHit(actx.currentTime, 'bandpass', 900, 2, 0.02, 0.1, bus.fx); }, () => { const d = makeDrink('cocoa'); d.liq.material = M('#5a3420'); holdItem('drink', 'coffee', d.g, 4); held.name = 'Coffee'; toast('Fresh coffee with a view of the Elbe. Perfect.'); }); });
aptAct('fridge', 'open the fridge', -13.3, -9.0, 1.0, () => toast(['Leftover fish rolls from Hein and a mango from Raja Ampat.', 'Cheese from Rosa\'s bar and a lonely yoghurt.', 'Franzbrötchen. Lots of Franzbrötchen.'][Math.floor(Math.random() * 3)]));
aptAct('sofaview', 'sit on the sofa and enjoy the view', 0, -2.4, 1.3, () => sitDown('aptsofa'));
aptAct('binoculars', 'look through the binoculars', -1, -8.3, 1.0, () => { yaw = Math.PI; toast(['A huge container ship is turning in the harbour!', 'Down there: Hein is feeding the seagulls again.', 'The ferry is heading across the Elbe.', 'You can see the museum on the quay from here.', 'Is that Merle jogging along the promenade?'][Math.floor(Math.random() * 5)]); });
aptAct('treadmill', 'run on the treadmill', 8.2, -7.0, 1.0, () => { P.x = 8.2; P.z = -8.1; yaw = Math.PI; custom(4, (tt) => { const s2 = Math.sin(tt * 12) * 0.8; ch.legL.rotation.x = s2; ch.legR.rotation.x = -s2; ch.armL.rotation.x = -s2 - 0.4; ch.armR.rotation.x = s2 - 0.4; ch.rig.position.y = Math.abs(Math.sin(tt * 12)) * 0.08; py = 0.26; belt.material = M(Math.floor(tt * 10) % 2 ? '#4a4a50' : '#55555c'); }, () => { py = 0; P.z = -6.7; toast('5 km in 4 seconds. New record!'); }); });
aptAct('punch', 'punch the punching bag', 13.2, -7.2, 1.0, () => { yaw = Math.PI; custom(1.8, (tt, dt, A) => { const k = Math.max(0, Math.sin(tt * 9)); ch.armR.rotation.set(-1.5 - k * 0.2, 0, -0.2 + k * 0.3); ch.armL.rotation.set(-1.5 + k * 0.1, 0, 0.4); if (k > 0.95 && !A.hit) { A.hit = true; noiseHit(actx ? actx.currentTime : 0, 'lowpass', 300, 1, 0.12, 0.15, bus.fx); bag.rotation.x = -0.35; } if (k < 0.5) A.hit = false; bag.rotation.x = lerpA(bag.rotation.x, 0, 0.08); }, () => toast('Pow! Pow! Feeling strong.')); });
aptAct('yoga', 'do yoga on the mat', 11, -4.3, 1.0, () => { P.x = 11; P.z = -4.3; yaw = Math.PI; custom(4.5, tt => { const ph = Math.floor(tt / 1.5) % 3; if (ph === 0) { ch.armL.rotation.set(0, 0, 2.9); ch.armR.rotation.set(0, 0, -2.9); } else if (ph === 1) { ch.armL.rotation.set(0, 0, 1.5); ch.armR.rotation.set(0, 0, -1.5); ch.legR.rotation.set(-0.5, 0, -0.7); } else { ch.rig.rotation.x = 0.9; ch.armL.rotation.set(-2.4, 0, 0.2); ch.armR.rotation.set(-2.4, 0, -0.2); } }, () => toast('Namaste. The Elbe flows, and so do you.')); });
aptAct('shower', 'take a shower', -13.8, 4.6, 1.2, () => { P.x = -13.8; P.z = 5.9; yaw = 0; showerT = 4; custom(4, tt => { ch.armL.rotation.set(-2.6, 0, 0.4); ch.armR.rotation.set(-2.6, 0, -0.4); ch.head.rotation.x = -0.3; if (actx && Math.random() < 0.5) noiseHit(actx.currentTime, 'highpass', 3000, 0.7, 0.02, 0.05, bus.fx); }, () => { P.z = 4.3; toast('Ahh, fresh as a North Sea breeze!'); }); });
aptAct('bath', 'take a bubble bath', -11.5, 2.1, 1.0, () => sitDown('aptbath'));
aptAct('guestbed', 'lie down in the guest bed', 12.6, 6.3, 1.4, () => sitDown('aptguest'));
aptAct('storage', 'rummage in the storage room', -6.2, 0.2, 1.4, () => toast(['Old skis, a box of fairy lights and a very dusty board game.', 'Moving boxes labelled "Mountains", "Hamburg" and "Raja Ampat".', 'A vacuum cleaner that has seen better days.'][Math.floor(Math.random() * 3)]));
Object.assign(BAR_SEATS, {
  aptsofa: {x: 0, z: -3.75, yaw: Math.PI, y: 0.3, gy: 0, floor: 0, standY: 0, out: {x: 0, z: -2.4}, msg: 'What a view of the Elbe! Walk or press F to get up', cam: [0, 1.9, -4.7, 0, 0.9, -22]},
  aptbath: {x: -11.5, z: 1.25, yaw: 0, y: 0.55, gy: 0, floor: 0, standY: 0, lie: true, out: {x: -11.5, z: 2.1}, msg: 'Bubble bath! Walk or press F to get out'},
  aptguest: {x: 12.6, z: 5.8, yaw: 0, y: 0.75, gy: 0, floor: 0, standY: 0, lie: true, out: {x: 12.6, z: 6.4}, msg: 'Cosy guest bed … walk or press F to get up'}
});
let showerT = 0;
const showerDrops = Array.from({length: 16}, () => ({m: add(box(0.015, 0.25, 0.015), new THREE.MeshBasicMaterial({color: 0xbfe8ff, transparent: true, opacity: 0.8}), 0, -50, 0, aptG, false), y: 0}));
function updateApt(dt) {
  aptDoorT = Math.max(0, aptDoorT - dt); const open = aptDoorT > 0.3 ? 1 : aptDoorT / 0.3; elDoors.forEach((d, i) => { d.position.z = 4.8 + (i ? 1 : -1) * (0.42 + open * 0.8); });
  showerT = Math.max(0, showerT - dt);
  showerDrops.forEach((d, i) => { if (showerT <= 0) { d.m.position.y = -50; return; } d.y -= dt * 6; if (d.y < 0) d.y = 2.5; d.m.position.set(-13.8 + Math.sin(i * 2.4) * 0.2, d.y, 5.9 + Math.cos(i * 1.7) * 0.2); });
  foamB.forEach((f, i) => { f.visible = seat === 'aptbath'; f.position.y = 0.56 + Math.sin(t * 2 + i) * 0.02; });
  const night = 1 - smooth(0.15, 0.7, env.day); aptLight.forEach(l => { l.intensity = 0.25 + night * 0.6; });
  if (Math.random() < dt * 0.4) drawHarbourView();
}
