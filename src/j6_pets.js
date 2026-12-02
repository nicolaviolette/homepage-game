
/* =====================================================================
   HAUSTIERE: Sarahs Katze Mochi, Jonas' Hund Biscuit, der Knochen
   AQUARIUM in meiner Hütte
   ===================================================================== */
const MILA = NPCS.find(n => n.name === 'Sarah'), JONAS = NPCS.find(n => n.name === 'Jonas');
function legSet(g, pts, col, len, r) { return pts.map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, len, z); g.add(p); add(cyl(r, r * 0.9, len, 8), col, 0, -len / 2, 0, p); add(sph(r * 1.1, 8), col, 0, -len, 0.01, p, false); return p; }); }
/* ---------- Katze ---------- */
function makeCat() {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); outG.add(g);
  const grey = '#9aa0a8', wht = '#f6f4f0';
  add(sph(1, 14), grey, 0, 0.3, 0, b).scale.set(0.17, 0.16, 0.27);
  add(sph(1, 10), wht, 0, 0.26, 0.08, b, false).scale.set(0.12, 0.12, 0.16);
  const head = new THREE.Group(); head.position.set(0, 0.46, 0.26); b.add(head);
  add(sph(0.15, 16), grey, 0, 0, 0, head); add(sph(1, 10), wht, 0, -0.05, 0.08, head, false).scale.set(0.1, 0.07, 0.08);
  [-1, 1].forEach(sx => {
    const e = add(new THREE.ConeGeometry(0.06, 0.12, 4), grey, sx * 0.09, 0.14, -0.01, head); e.rotation.z = -sx * 0.3;
    add(new THREE.ConeGeometry(0.035, 0.07, 4), '#f3b6b0', sx * 0.09, 0.13, 0.015, head, false).rotation.z = -sx * 0.3;
    const eye = add(sph(1, 10), '#3a5a2a', sx * 0.06, 0.02, 0.125, head, false); eye.scale.set(0.03, 0.035, 0.015);
    add(sph(0.008, 6), white, sx * 0.065, 0.035, 0.14, head, false);
    [-0.02, 0.02].forEach(dy => { const w = add(box(0.12, 0.004, 0.004), '#ffffff', sx * 0.11, -0.04 + dy, 0.11, head, false); w.rotation.z = sx * dy * 6; });
  });
  add(sph(0.016, 6), '#f08a8a', 0, -0.03, 0.15, head, false);
  const eyesC = [-1, 1].map(sx => { const a = add(arc(0.025, 0.006), '#2b2b2e', sx * 0.06, 0.02, 0.135, head, false); a.visible = false; return a; });
  const tail = []; let parent = b;
  for (let i = 0; i < 5; i++) { const p = new THREE.Group(); p.position.set(0, i ? 0 : 0.34, i ? -0.09 : -0.24); parent.add(p); add(sph(0.045 - i * 0.004, 8), i === 4 ? wht : grey, 0, 0, -0.045, p, false); tail.push(p); parent = p; }
  const legs = legSet(b, [[0.09, 0.15], [-0.09, 0.15], [0.09, -0.15], [-0.09, -0.15]], grey, 0.18, 0.035);
  legs.forEach(l => l.children[1].material = M(wht));
  return {g, b, head, tail, legs, eyesC};
}
const cat = Object.assign(makeCat(), {name: 'Mochi', x: 36, z: 0.6, yaw: 0, state: 'sit', t: 2, ph: 0, petT: 0, followT: 0, meowT: 8, pose: 'sit'});
/* ---------- Hund ---------- */
function makeDog() {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); outG.add(g);
  const org = '#e0913a', wht = '#fbf4ea';
  add(sph(1, 14), org, 0, 0.3, 0, b).scale.set(0.19, 0.17, 0.36);
  add(sph(1, 12), wht, 0, 0.24, 0.06, b, false).scale.set(0.15, 0.12, 0.28);
  add(sph(1, 10), wht, 0, 0.32, -0.32, b, false).scale.set(0.14, 0.13, 0.08);
  const head = new THREE.Group(); head.position.set(0, 0.5, 0.36); b.add(head);
  add(sph(0.16, 16), org, 0, 0, 0, head); add(sph(1, 12), wht, 0, -0.05, 0.1, head, false).scale.set(0.1, 0.08, 0.12);
  add(sph(0.032, 8), '#2b1d16', 0, -0.02, 0.21, head, false);
  const tongue = add(sph(1, 8), '#f07a8a', 0, -0.1, 0.17, head, false); tongue.scale.set(0.035, 0.015, 0.05);
  [-1, 1].forEach(sx => {
    const e = add(new THREE.ConeGeometry(0.075, 0.2, 4), org, sx * 0.1, 0.17, -0.02, head); e.rotation.z = -sx * 0.35;
    add(new THREE.ConeGeometry(0.045, 0.12, 4), '#f3c6b0', sx * 0.1, 0.15, 0.01, head, false).rotation.z = -sx * 0.35;
    add(sph(0.026, 8), '#1e1a18', sx * 0.065, 0.04, 0.13, head, false); add(sph(0.009, 6), white, sx * 0.07, 0.055, 0.15, head, false);
  });
  const tail = new THREE.Group(); tail.position.set(0, 0.4, -0.36); b.add(tail); add(sph(1, 8), org, 0, 0.04, -0.03, tail, false).scale.set(0.05, 0.08, 0.05);
  const legs = legSet(b, [[0.1, 0.22], [-0.1, 0.22], [0.1, -0.22], [-0.1, -0.22]], org, 0.16, 0.045);
  legs.forEach(l => l.children[1].material = M(wht));
  const mouth = new THREE.Group(); mouth.position.set(0, -0.08, 0.22); head.add(mouth);
  return {g, b, head, tail, legs, tongue, mouth};
}
const dog = Object.assign(makeDog(), {name: 'Biscuit', x: 49, z: 0.8, yaw: 0, state: 'sit', t: 2, ph: 0, petT: 0, chewT: 0, wag: 0, barkT: 6, dig: 0, hop: 0, pose: 'sit'});
/* ---------- Knochen ---------- */
function boneMesh() { const g = new THREE.Group(); add(cyl(0.03, 0.03, 0.34, 8), '#f4ecd8', 0, 0, 0, g, false).rotation.z = Math.PI / 2; [-1, 1].forEach(sx => [-1, 1].forEach(sz => add(sph(0.045, 8), '#f4ecd8', sx * 0.18, 0, sz * 0.03, g, false))); return g; }
const BONE_SPOTS = [[-9.6, 6.6], [6.6, 7.6], [19.6, 6.9], [29.4, 6.3], [45.8, 7.6], [56.2, -1.4], [-14.2, 5.6], [10.2, 4.9], [60.5, 5.4]];
const groundBone = boneMesh(); outG.add(groundBone);
const mound = add(sph(1, 10), '#7a5a3a', 0, -50, 0, outG, false); mound.scale.set(0.3, 0.08, 0.3);
let boneAt = {x: BONE_SPOTS[0][0], z: BONE_SPOTS[0][1]}, boneFound = false;
function placeBone(x, z, buried) { boneAt = {x, z}; groundBone.visible = true; groundBone.position.set(x, hAt(x, z) + (buried ? 0.02 : 0.05), z); groundBone.rotation.set(buried ? 0.4 : 0, Math.random() * 6, 0); mound.position.set(x + 0.1, buried ? hAt(x, z) + 0.01 : -50, z); }
placeBone(boneAt.x, boneAt.z, false);
const dogBone = boneMesh(); dog.mouth.add(dogBone); dogBone.scale.setScalar(0.9); dogBone.visible = false;
/* ---------- Bewegung der Tiere ---------- */
function petStep(a, tx, tz, sp, dt) {
  const dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz); if (d < 0.08) return true;
  const st = Math.min(d, sp * dt); a.x += dx / d * st; a.z += dz / d * st;
  let r = Math.atan2(dx, dz) - a.yaw; r = Math.atan2(Math.sin(r), Math.cos(r)); a.yaw += r * Math.min(1, dt * 8); return false;
}
function petPose(a, moving, speed, dt) {
  a.ph += dt * speed * 9;
  a.legs.forEach((l, i) => { l.rotation.x = moving ? Math.sin(a.ph + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6 : 0; });
  const sitting = !moving && a.pose === 'sit', lying = !moving && a.pose === 'lie';
  a.b.rotation.x = lerpA(a.b.rotation.x, sitting ? -0.45 : 0, Math.min(1, dt * 6));
  a.b.position.y = lerpA(a.b.position.y, lying ? -0.12 : sitting ? -0.04 : 0, Math.min(1, dt * 6));
  a.legs.forEach((l, i) => { if (lying) l.rotation.x = i < 2 ? -1.4 : 1.3; else if (sitting && i >= 2) l.rotation.x = 1.2; });
  a.g.position.set(a.x, hAt(a.x, a.z) + (a.hop ? Math.sin(Math.min(1, a.hop) * Math.PI) * 0.25 : 0), a.z); a.g.rotation.y = a.yaw;
}
function updateCat(dt) {
  const c = cat; c.t -= dt; c.meowT -= dt; c.petT = Math.max(0, c.petT - dt); c.followT = Math.max(0, c.followT - dt);
  let tx, tz, moving = false, sp = 1.4;
  if (c.petT > 0) { c.pose = 'sit'; }
  else {
    if (c.followT > 0 && place === 'out') { const a = yaw + 2.4; tx = P.x + Math.sin(a) * 1.1; tz = P.z + Math.cos(a) * 1.1; }
    else if (MILA.inside) { tx = MILA.hut.door.x - 0.9; tz = MILA.hut.door.z + 0.55; }
    else if (MILA.act && MILA.act.anim === 'hammock' && MILA.state === 'do') { tx = 43.4; tz = -1.6; }
    else { const a = MILA.yaw + 1.6; tx = MILA.x + Math.sin(a) * 1.25; tz = MILA.z + Math.cos(a) * 1.25; }
    const d = Math.hypot(tx - c.x, tz - c.z);
    if (d > 0.5 || (c.moving && d > 0.1)) { sp = d > 4 ? 3.2 : 1.4; c.moving = !petStep(c, tx, tz, sp, dt); moving = c.moving; }
    else { c.moving = false; if (c.t < 0) { c.pose = Math.random() < 0.5 ? 'lie' : 'sit'; c.t = 6 + Math.random() * 8; } }
  }
  const happy = c.petT > 0;
  c.eyesC.forEach(e => { e.visible = happy || (c.pose === 'lie' && !moving); });
  c.head.children.forEach(ch2 => { if (ch2.geometry && ch2.geometry.type === 'SphereGeometry' && ch2.scale.x === 0.03) ch2.visible = !happy; });
  c.tail.forEach((s, i) => { s.rotation.x = (i ? 0.25 : -0.9) + Math.sin(t * (happy ? 6 : 2) + i * 0.6) * 0.15; s.rotation.y = Math.sin(t * 1.5 + i) * 0.2; });
  c.head.rotation.y = !moving && near(c.x, c.z, 4) ? Math.max(-0.8, Math.min(0.8, Math.atan2(P.x - c.x, P.z - c.z) - c.yaw)) : 0;
  c.head.rotation.z = happy ? Math.sin(t * 3) * 0.15 : 0;
  if (c.meowT < 0) { c.meowT = 10 + Math.random() * 18; if (near(c.x, c.z, 7)) SFX.meow(vol(c.x, c.z, 9, 0.1)); }
  petPose(c, moving, sp, dt);
}
function updateDog(dt) {
  const d = dog; d.t -= dt; d.barkT -= dt; d.petT = Math.max(0, d.petT - dt); d.hop = Math.max(0, d.hop - dt * 2);
  let tx, tz, moving = false, sp = 1.8, excited = false;
  const playerBone = held && held.kind === 'bone' && place === 'out' && Math.hypot(P.x - d.x, P.z - d.z) < 10;
  if (d.state === 'chew') {
    d.chewT -= dt; d.pose = 'lie'; d.head.rotation.x = 0.25 + Math.sin(t * 8) * 0.12;
    if (d.chewT < 0) { d.state = 'bury'; const s = BONE_SPOTS[Math.floor(Math.random() * BONE_SPOTS.length)]; d.dx = s[0]; d.dz = s[1]; }
  } else if (d.state === 'bury') {
    if (petStep(d, d.dx, d.dz, 2.4, dt)) { d.state = 'dig'; d.dig = 2.6; } else { moving = true; sp = 2.4; }
  } else if (d.state === 'dig') {
    d.dig -= dt; d.pose = 'stand'; d.legs[0].rotation.x = Math.sin(t * 22) * 0.9; d.legs[1].rotation.x = -Math.sin(t * 22) * 0.9; d.b.rotation.x = 0.3;
    if (Math.random() < dt * 6) { SFX.dig(vol(d.x, d.z, 10, 0.06)); puff(d.x + Math.sin(d.yaw) * 0.3, d.z + Math.cos(d.yaw) * 0.3, hAt(d.x, d.z)); }
    if (d.dig < 0) {
      dogBone.visible = false; placeBone(d.x + Math.sin(d.yaw) * 0.35, d.z + Math.cos(d.yaw) * 0.35, true); d.state = 'sit'; d.t = 3;
      if (near(d.x, d.z, 14)) toast('Biscuit buried the bone! Maybe you can dig it up again …');
    }
  } else if (d.petT > 0) { d.pose = 'sit'; excited = true; }
  else {
    if (playerBone) { excited = true; const a = Math.atan2(d.x - P.x, d.z - P.z); tx = P.x + Math.sin(a) * 1.0; tz = P.z + Math.cos(a) * 1.0; }
    else if (JONAS.inside) { tx = JONAS.hut.door.x + 0.9; tz = JONAS.hut.door.z + 0.6; }
    else if (JONAS.state === 'do' && JONAS.act.anim === 'jog') { const a = JONAS.yaw - 1.4; tx = JONAS.x + Math.sin(a) * 0.9; tz = JONAS.z + Math.cos(a) * 0.9; }
    else if (JONAS.state === 'do' && JONAS.act.anim === 'grill') { tx = 46.0; tz = 0.6; }
    else { const a = JONAS.yaw - 1.7; tx = JONAS.x + Math.sin(a) * 1.3; tz = JONAS.z + Math.cos(a) * 1.3; }
    const dd = Math.hypot(tx - d.x, tz - d.z);
    if (dd > 0.5 || (d.moving && dd > 0.1)) { sp = dd > 3 ? 3.6 : 1.8; d.moving = !petStep(d, tx, tz, sp, dt); moving = d.moving; }
    else {
      d.moving = false;
      if (playerBone) { d.pose = 'sit'; let r = Math.atan2(P.x - d.x, P.z - d.z) - d.yaw; r = Math.atan2(Math.sin(r), Math.cos(r)); d.yaw += r * Math.min(1, dt * 6); if (Math.random() < dt * 0.8) d.hop = 1; }
      else if (d.t < 0) { d.pose = JONAS.act && JONAS.act.anim === 'guitar' ? 'lie' : JONAS.act && JONAS.act.anim === 'grill' ? 'sit' : Math.random() < 0.4 ? 'lie' : 'sit'; d.t = 5 + Math.random() * 8; }
    }
  }
  d.wag = excited || d.state === 'chew' ? 16 : moving ? 8 : 3;
  d.tail.rotation.z = Math.sin(t * d.wag) * (excited ? 0.8 : 0.4);
  d.tongue.visible = excited || moving && sp > 3;
  if (d.state !== 'chew') d.head.rotation.x = 0;
  d.head.rotation.y = !moving && d.state !== 'dig' && near(d.x, d.z, 5) ? Math.max(-0.7, Math.min(0.7, Math.atan2(P.x - d.x, P.z - d.z) - d.yaw)) : 0;
  if (d.barkT < 0) { d.barkT = playerBone ? 3 + Math.random() * 3 : 14 + Math.random() * 20; if (near(d.x, d.z, 12)) SFX.woof(vol(d.x, d.z, 14, 0.15)); }
  if (d.state !== 'dig') petPose(d, moving, sp, dt); else { d.g.position.set(d.x, hAt(d.x, d.z), d.z); d.g.rotation.y = d.yaw; }
}
const nearCat = () => near(cat.x, cat.z, 1.7), nearDog = () => near(dog.x, dog.z, 1.8);
XACT.givebone = { where: 'out', label: 'give the bone to Biscuit', test: () => held && held.kind === 'bone' && nearDog() && dog.state !== 'chew' && dog.state !== 'bury' && dog.state !== 'dig', run() {
  dropHeld(); dogBone.visible = true; dog.state = 'chew'; dog.chewT = 14; dog.hop = 1; SFX.woof(0.2); heartsAt(dog.x, hAt(dog.x, dog.z) + 0.9, dog.z, 3);
  toast(boneFound ? 'Biscuit is over the moon! Chomp, chomp.' : 'Biscuit wags like crazy. Best friends forever!'); boneFound = true; } };
XACT.pickbone = { where: 'out', label: () => mound.position.y > -10 ? 'dig up the bone' : 'pick up the bone', test: () => !held && groundBone.visible && near(boneAt.x, boneAt.z, 1.2), run() {
  groundBone.visible = false; mound.position.y = -50; holdItem('bone', 'bone', boneMesh(), 1); SFX.dig(0.06);
  toast(boneFound ? 'Got the bone again! Biscuit will be thrilled.' : 'A bone! I bet Jonas\' dog Biscuit would love it.'); } };
XACT.petcat = { where: 'out', label: 'pet Mochi', test: () => !held && onGround && nearCat(), run() {
  vel.x = vel.z = 0; yaw = Math.atan2(cat.x - P.x, cat.z - P.z); cat.petT = 3.2; cat.moving = false; SFX.purr(3, 0.08);
  action = {type: 'custom', t: 0, custom(dt, A) {
    ch.rig.position.y = -0.18 * smooth(0, 0.3, A.t); ch.rig.rotation.x = 0.45 * smooth(0, 0.3, A.t); ch.armR.rotation.set(-1.0 + Math.sin(A.t * 7) * 0.25, 0, -0.2); ch.legL.rotation.x = -0.6; ch.legR.rotation.x = 0.3;
    if (!A.h && A.t > 0.6) { A.h = true; heartsAt(cat.x, hAt(cat.x, cat.z) + 0.8, cat.z, 3); }
    if (A.t > 2.2) { action = null; cat.followT = 14; toast('Mochi purrs and decides to follow you for a bit.'); }
  }}; } };
XACT.petdog = { where: 'out', label: 'pet Biscuit', test: () => !held && onGround && nearDog() && dog.state !== 'bury' && dog.state !== 'dig', run() {
  vel.x = vel.z = 0; yaw = Math.atan2(dog.x - P.x, dog.z - P.z); dog.petT = 2.6; dog.moving = false; dog.hop = 1; SFX.woof(0.12);
  action = {type: 'custom', t: 0, custom(dt, A) {
    ch.rig.position.y = -0.18 * smooth(0, 0.3, A.t); ch.rig.rotation.x = 0.45 * smooth(0, 0.3, A.t); ch.armR.rotation.set(-1.0 + Math.sin(A.t * 8) * 0.25, 0, -0.2);
    if (!A.h && A.t > 0.5) { A.h = true; heartsAt(dog.x, hAt(dog.x, dog.z) + 0.9, dog.z, 2); }
    if (A.t > 1.8) { action = null; toast(dog.state === 'chew' ? 'Biscuit wags while chewing happily.' : ['Biscuit rolls over for belly rubs!', 'Good boy, Biscuit!', 'Biscuit licks your hand. Aww.'][Math.floor(Math.random() * 3)]); }
  }}; } };
XACT.dropbone = { where: 'out', label: 'put the bone down', test: () => held && held.kind === 'bone' && onGround, run() { dropHeld(); placeBone(P.x + Math.sin(yaw) * 0.7, P.z + Math.cos(yaw) * 0.7, false); } };
XACT.drophay = { where: 'out', label: 'drop the hay', test: () => held && held.kind === 'hay' && onGround, run() { dropHeld(); SFX.rustle(0.05); } };
XACT.sip = { where: 'any', label: () => isFood() ? 'take a bite' : 'take a sip', test: () => (isDrink() || isFood()) && held.anim <= 0, run: consume };

/* =====================================================================
   AQUARIUM in der Hütte (rechte Wand unter der Uhr)
   ===================================================================== */
const aq = new THREE.Group(); aq.position.set(5.6, 0, -1.3); aq.rotation.y = -Math.PI / 2; inG.add(aq);
const AW = 1.3, AD = 0.52, AH = 0.62, AY = 0.82;
add(box(AW + 0.1, AY, AD + 0.1), '#6b4528', 0, AY / 2, 0, aq); add(box(0.02, AY - 0.2, 0.01), '#4a2f1c', 0, AY / 2, (AD + 0.1) / 2 + 0.005, aq, false);
[-0.3, 0.3].forEach(x => add(sph(0.025, 8), '#d9b46a', x * 0.25, AY / 2, (AD + 0.1) / 2 + 0.02, aq, false));
add(box(AW, 0.08, AD), '#f2dca6', 0, AY + 0.04, 0, aq);
for (let i = 0; i < 14; i++) add(sph(0.02 + Math.random() * 0.015, 6), ['#ffffff', '#d9c7a0', '#9a948a', '#ffb3c6'][i % 4], (Math.random() - 0.5) * (AW - 0.1), AY + 0.085, (Math.random() - 0.5) * (AD - 0.1), aq, false).scale.y = 0.6;
const tankIn = new THREE.Group(); tankIn.position.y = AY + 0.08; aq.add(tankIn);
const sway = [];
const coralBranch = (x, z, col, n = 5, h = 0.18) => { const g = new THREE.Group(); g.position.set(x, 0, z); tankIn.add(g); for (let i = 0; i < n; i++) { const a = i / n * 6.28, tl = 0.6 + Math.random() * 0.4; const b = link([0, 0, 0], [Math.cos(a) * 0.05, h * tl, Math.sin(a) * 0.04], 0.012, col, g); add(sph(0.018, 6), col, Math.cos(a) * 0.05, h * tl, Math.sin(a) * 0.04, g, false); } return g; };
coralBranch(-0.45, -0.12, '#ff7aa8'); coralBranch(0.35, -0.15, '#ff9f43', 6, 0.22); coralBranch(0.52, 0.08, '#c58aff', 4, 0.14);
{ const b = add(sph(0.08, 14), '#f2c94a', -0.15, 0.03, -0.14, tankIn); b.scale.y = 0.6; for (let i = 0; i < 3; i++) add(new THREE.TorusGeometry(0.05 - i * 0.015, 0.006, 4, 14), '#d9a52f', -0.15, 0.06 + i * 0.01, -0.14, tankIn, false).rotation.x = Math.PI / 2; }
for (let i = 0; i < 5; i++) { const x = 0.08 + (i % 3) * 0.045, z = -0.16 + Math.floor(i / 3) * 0.05, h = 0.09 + Math.random() * 0.08; add(cyl(0.018, 0.02, h, 8), '#8a63c9', x, h / 2, z, tankIn, false); add(new THREE.TorusGeometry(0.018, 0.006, 4, 10), '#d8b8ff', x, h, z, tankIn, false).rotation.x = Math.PI / 2; }
const anem = new THREE.Group(); anem.position.set(-0.3, 0, 0.06); tankIn.add(anem); add(cyl(0.05, 0.06, 0.04, 10), '#c9506a', 0, 0.02, 0, anem, false);
for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28, r = 0.03 + (i % 2) * 0.015, p = new THREE.Group(); p.position.set(Math.cos(a) * r, 0.04, Math.sin(a) * r); anem.add(p); add(cyl(0.006, 0.008, 0.09, 4), '#ff9fd0', 0, 0.045, 0, p, false); add(sph(0.01, 5), '#c8ff9a', 0, 0.09, 0, p, false); sway.push({p, a, k: 0.35}); }
for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.position.set(-0.6 + i * 0.05 + (i > 1 ? 1.05 : 0), 0, -0.18 + (i % 2) * 0.04); tankIn.add(p); add(box(0.025, 0.42, 0.006), i % 2 ? '#3fa05a' : '#5fbf6a', 0, 0.21, 0, p, false); sway.push({p, a: i, k: 0.12}); }
{ const fan = add(new THREE.CircleGeometry(0.12, 14, 0, Math.PI), new THREE.MeshToonMaterial({color: '#ff6a4a', gradientMap: grad, side: THREE.DoubleSide}), 0.15, 0.02, -0.22, tankIn, false); }
{ const s = new THREE.Group(); s.position.set(0.25, 0.012, 0.15); s.rotation.x = -Math.PI / 2; tankIn.add(s); for (let i = 0; i < 5; i++) { const a = add(box(0.018, 0.06, 0.008), '#ff6a4a', Math.sin(i * 1.257) * 0.03, Math.cos(i * 1.257) * 0.03, 0, s, false); a.rotation.z = -i * 1.257; } }
const chest = new THREE.Group(); chest.position.set(0.45, 0, -0.02); chest.rotation.y = -0.4; tankIn.add(chest); add(box(0.1, 0.06, 0.07), '#8a5a36', 0, 0.03, 0, chest); const lidC = add(box(0.1, 0.02, 0.07), '#8a5a36', 0, 0.07, -0.02, chest); lidC.rotation.x = -0.6; add(box(0.07, 0.01, 0.05), '#ffd43b', 0, 0.065, 0, chest, false);
const glassM = new THREE.MeshToonMaterial({color: '#e0f4ff', gradientMap: grad, transparent: true, opacity: 0.16, depthWrite: false});
add(box(AW, AH, AD), glassM, 0, AY + AH / 2, 0, aq, false);
const waterM = new THREE.MeshBasicMaterial({color: 0x47b3e0, transparent: true, opacity: 0.24, depthWrite: false});
add(box(AW - 0.03, AH - 0.08, AD - 0.03), waterM, 0, AY + (AH - 0.08) / 2 + 0.01, 0, aq, false);
[[0, AY + AH, 0, AW + 0.04, 0.04, AD + 0.04], [0, AY + 0.01, 0, AW + 0.04, 0.03, AD + 0.04]].forEach(([x, y, z, w, h, d]) => add(box(w, h, d), '#2b2b30', x, y, z, aq, false));
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => add(box(0.025, AH, 0.025), '#2b2b30', sx * AW / 2, AY + AH / 2, sz * AD / 2, aq, false));
add(box(AW + 0.06, 0.05, AD + 0.06), '#2b2b30', 0, AY + AH + 0.045, 0, aq);
const aqLight = new THREE.PointLight(0x7fd8ff, 0.5, 2.2, 2); aqLight.position.set(5.6, AY + AH - 0.05, -1.3); inG.add(aqLight);
add(box(AW - 0.1, 0.01, 0.06), new THREE.MeshBasicMaterial({color: 0xcff4ff}), 0, AY + AH + 0.015, 0, aq, false);
cols0.push({x0: 5.22, x1: 6, z0: -2.02, z1: -0.58});
// Fische
const FB = {x: AW / 2 - 0.1, y0: 0.06, y1: AH - 0.16, z: AD / 2 - 0.08};
function fish(col, len, stripes, tailCol, scale = 1) {
  const g = new THREE.Group(); g.scale.setScalar(scale); tankIn.add(g);
  add(sph(1, 12), col, 0, 0, 0, g, false).scale.set(len * 0.38, len * 0.45, len);
  stripes.forEach(z => add(cyl(len * 0.4, len * 0.4, len * 0.12, 12), '#ffffff', 0, 0, z * len, g, false).rotation.x = Math.PI / 2);
  const tl = add(new THREE.ConeGeometry(len * 0.4, len * 0.6, 4), tailCol || col, 0, 0, -len * 1.15, g, false); tl.rotation.x = -Math.PI / 2; tl.scale.x = 0.25;
  [-1, 1].forEach(sx => add(sph(len * 0.1, 6), '#111', sx * len * 0.25, len * 0.12, len * 0.6, g, false));
  return {g, tl};
}
const fishes = [
  Object.assign(fish('#ff7a1a', 0.05, [0.35, -0.3], '#ff7a1a'), {home: anem.position, r: 0.12, sp: 0.15}),
  Object.assign(fish('#ff8a2a', 0.042, [0.35, -0.3], '#ff8a2a'), {home: anem.position, r: 0.1, sp: 0.18}),
  Object.assign(fish('#2f6fd6', 0.07, [], '#ffd43b'), {home: null, sp: 0.2}),
  ...[0, 1, 2, 3, 4].map(i => Object.assign(fish('#4ad0ff', 0.025, [], '#ff4a5a'), {school: i, sp: 0.25}))
].map(f => Object.assign(f, {x: (Math.random() - 0.5) * 0.8, y: 0.2, z: 0, tx: 0, ty: 0.2, tz: 0, t: 0, yaw: 0}));
const flakes = Array.from({length: 12}, () => ({m: add(box(0.015, 0.003, 0.015), '#ffa62e', 0, -5, 0, tankIn, false), on: false, v: 0}));
const bubbles = Array.from({length: 8}, (_, i) => ({m: add(sph(0.012 + (i % 3) * 0.004, 6), new THREE.MeshBasicMaterial({color: 0xe8fbff, transparent: true, opacity: 0.8}), 0.45, -5, -0.02, tankIn, false), u: i / 8}));
let schoolT = 0; const school = {x: 0.2, y: 0.25, z: 0, tx: 0, ty: 0.25, tz: 0};
const clampF = f => { f.tx = Math.max(-FB.x, Math.min(FB.x, f.tx)); f.ty = Math.max(FB.y0, Math.min(FB.y1, f.ty)); f.tz = Math.max(-FB.z, Math.min(FB.z, f.tz)); };
function updateAquarium(dt) {
  sway.forEach(s => { s.p.rotation.z = Math.sin(t * 1.4 + s.a) * s.k; s.p.rotation.x = Math.cos(t * 1.1 + s.a) * s.k * 0.6; });
  const food = flakes.filter(f => f.on);
  flakes.forEach(f => { if (!f.on) return; f.m.position.y = Math.max(0.01, f.m.position.y - dt * 0.05); f.m.rotation.y += dt * 2; f.m.position.x += Math.sin(t * 2 + f.v) * dt * 0.01; });
  schoolT -= dt; if (schoolT < 0) { schoolT = 2 + Math.random() * 3; school.tx = (Math.random() - 0.5) * 2 * FB.x; school.ty = FB.y0 + Math.random() * (FB.y1 - FB.y0); school.tz = (Math.random() - 0.5) * 2 * FB.z; }
  ['x', 'y', 'z'].forEach(k => { school[k] += (school['t' + k] - school[k]) * Math.min(1, dt * 0.8); });
  fishes.forEach((f, i) => {
    f.t -= dt;
    const fl = food.length ? food.reduce((a, b) => (Math.hypot(a.m.position.x - f.x, a.m.position.y - f.y) < Math.hypot(b.m.position.x - f.x, b.m.position.y - f.y) ? a : b)) : null;
    if (fl) { f.tx = fl.m.position.x; f.ty = fl.m.position.y; f.tz = fl.m.position.z; if (Math.hypot(f.tx - f.x, f.ty - f.y, f.tz - f.z) < 0.03) { fl.on = false; fl.m.position.y = -5; } }
    else if (f.school !== undefined) { const a = f.school * 1.26 + t * 0.6; f.tx = school.x + Math.cos(a) * 0.06; f.ty = school.y + Math.sin(a * 1.3) * 0.03; f.tz = school.z + Math.sin(a) * 0.05; }
    else if (f.t < 0) { f.t = 1.5 + Math.random() * 3; if (f.home) { f.tx = f.home.x + (Math.random() - 0.5) * f.r * 2; f.ty = 0.08 + Math.random() * 0.12; f.tz = f.home.z + (Math.random() - 0.5) * f.r * 2; } else { f.tx = (Math.random() - 0.5) * 2 * FB.x; f.ty = FB.y0 + Math.random() * (FB.y1 - FB.y0); f.tz = (Math.random() - 0.5) * 2 * FB.z; } }
    clampF(f);
    const dx = f.tx - f.x, dy = f.ty - f.y, dz = f.tz - f.z, d = Math.hypot(dx, dy, dz), sp = (fl ? 0.35 : f.sp) * dt;
    if (d > 0.005) { f.x += dx / d * Math.min(d, sp); f.y += dy / d * Math.min(d, sp); f.z += dz / d * Math.min(d, sp); if (Math.hypot(dx, dz) > 0.003) { let a = Math.atan2(dx, dz) - f.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); f.yaw += a * Math.min(1, dt * 6); } }
    f.g.position.set(f.x, f.y, f.z); f.g.rotation.y = f.yaw; f.tl.rotation.y = Math.sin(t * 14 + i) * 0.4;
  });
  bubbles.forEach(b => { b.u += dt * 0.35; if (b.u > 1) b.u -= 1; b.m.position.set(0.45 + Math.sin(b.u * 12) * 0.01, 0.06 + b.u * (AH - 0.16), -0.02); });
  if (actx && Math.random() < dt * 0.4 && Math.hypot(P.x - 5.2, P.z + 1.3) < 3) SFX.bloop(0.015);
}
XACT.fishfeed = { where: 'in', label: 'feed the fish', test: () => level === 0 && !seat && onGround && Math.hypot(P.x - 4.85, P.z + 1.3) < 1.0, run() {
  vel.x = vel.z = 0; yaw = Math.PI / 2;
  action = {type: 'custom', t: 0, custom(dt, A) {
    P.x = lerpA(P.x, 4.75, Math.min(1, dt * 8)); py = 0;
    const k = Math.sin(Math.min(1, A.t / 1.3) * Math.PI); ch.armR.rotation.set(-1.2 - k * 0.6, 0, -0.2 + Math.sin(A.t * 16) * 0.1 * k);
    if (!A.done && A.t > 0.5) { A.done = true; flakes.forEach((f, i) => { f.on = true; f.v = i; f.m.position.set((Math.random() - 0.5) * 0.4 + 0.05, AH - 0.14, (Math.random() - 0.5) * 0.3); }); }
    if (A.t > 1.4) { action = null; toast('Breakfast time! The fish dart up to the flakes.'); }
  }}; } };
function updatePets(dt) { if (place === 'out') { updateCat(dt); updateDog(dt); } }
function worldSeason(s) { pondSeason(s); cowsSeason(s); }
function updateWorld(dt) {
  updateFx(dt);
  if (place === 'out') { updatePond(dt); updateAnimals(dt); updatePets(dt); updateBar(dt); updateAir(dt); updateMuseumOutside(dt); updateFarm(dt); }
  else if (place === 'hh') updateHamburg(dt);
  else if (place === 'ra') { updateRaja(dt); updateRaja3(dt); updateReef(dt); }
  else if (place === 'apt') updateApt(dt);
  else if (place === 'home') updateHome(dt);
  else if (place === 'museum') updateMuseum(dt);
  else if (level === 0) updateAquarium(dt);
}

/* ---------- Laterne für die eigene Figur bei Dunkelheit ---------- */
const lanternG = new THREE.Group(); ch.armL.add(lanternG); lanternG.position.set(0, -0.3, 0.04); lanternG.visible = false;
{
  link([0, 0, 0], [0, -0.1, 0], 0.008, '#2b2b2e', lanternG);
  add(new THREE.TorusGeometry(0.04, 0.008, 6, 12, Math.PI), '#2b2b2e', 0, -0.1, 0, lanternG, false);
  add(new THREE.ConeGeometry(0.09, 0.07, 6), '#2b2b2e', 0, -0.15, 0, lanternG, false);
  add(cyl(0.065, 0.065, 0.14, 6), new THREE.MeshToonMaterial({color: '#fff2c0', emissive: '#ffb24a', emissiveIntensity: 1.2, gradientMap: grad}), 0, -0.25, 0, lanternG, false);
  [0, 1, 2].forEach(i => add(box(0.012, 0.15, 0.012), '#2b2b2e', Math.sin(i * 2.09) * 0.066, -0.25, Math.cos(i * 2.09) * 0.066, lanternG, false));
  add(cyl(0.08, 0.08, 0.02, 6), '#2b2b2e', 0, -0.33, 0, lanternG, false);
}
const lanternFlame = lanternG.children[3];
const lanternLight = new THREE.PointLight(0xffb866, 0, 9, 2); scene.add(lanternLight);
let lanternK = 0;
function updateLantern(dt) {
  const want = isOutside() && !flight && !swimming && env.el < -3.5 && !inBarn();
  lanternK = lerpA(lanternK, want ? 1 : 0, Math.min(1, dt * 2.5));
  lanternG.visible = lanternK > 0.05;
  if (!lanternG.visible) { lanternLight.intensity = 0; return; }
  if (!action && !seat && !(held && held.kind === 'food')) { ch.armL.rotation.x = lerpA(ch.armL.rotation.x, -0.45, 0.4); ch.armL.rotation.z = 0.22; }
  lanternG.rotation.x = -ch.armL.rotation.x + Math.sin(t * 6) * 0.08 * Math.min(1, Math.hypot(vel.x, vel.z) / 3); lanternG.rotation.z = -ch.armL.rotation.z;
  lanternG.updateMatrixWorld(true); lanternG.localToWorld(lanternLight.position.set(0, -0.25, 0));
  const fl = 0.9 + Math.sin(t * 11) * 0.06 + Math.sin(t * 23) * 0.04;
  lanternLight.intensity = 1.25 * lanternK * fl; lanternFlame.material.emissiveIntensity = 0.8 + 0.6 * fl;
}
