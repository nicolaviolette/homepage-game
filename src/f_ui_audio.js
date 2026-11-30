
/* =====================================================================
   EINGABE, OBERFLÄCHE, TON
   ===================================================================== */
const K = {};
const keymap = {KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', ShiftLeft: 'run', ShiftRight: 'run'};
let started = false, waveT = 0;
function start() { audioInit(); if (!started) { started = true; $('#hint').classList.add('gone'); } }
const wave = () => { waveT = 1.6; start(); };
addEventListener('keydown', e => {
  if (dialogOpen || e.target.tagName === 'INPUT') return;
  if (docOpen) { if (e.key === 'Escape') closeDoc(); else if (e.key === 'ArrowRight') $('#docNext').click(); else if (e.key === 'ArrowLeft') $('#docPrev').click(); return; }
  if (phoneOpen) { if (e.key === 'Escape' || e.code === 'KeyP') closePhone(); return; }
  if (plistOpen) { if (e.key === 'Escape') closePlaylist(); return; }
  if (menuOpen) { if (e.key === 'Escape') closeMenu(); return; }
  const m = keymap[e.code];
  if (m) { K[m] = true; e.preventDefault(); start(); }
  else if (e.code === 'Space') { if (!e.repeat) K.jump = true; K.space = true; e.preventDefault(); start(); }
  else if (e.code === 'KeyE') { if (riding) { start(); ring(); } else wave(); }
  else if (e.code === 'KeyF') { start(); doAction(); }
  else if (e.code === 'KeyM') { start(); toggleSound(); }
  else if (e.code === 'KeyP') { start(); openPhone(); }
  else if (e.code === 'KeyK') { start(); openPhone('map'); }
  else if (e.code === 'KeyT') { start(); fast = !fast; toast(fast ? 'Time-lapse on: a day in a minute' : 'Time-lapse off, back to real time'); if (!fast) timeOffset = 0; skyTimer = 0; }
  else if (e.code === 'KeyR') { start(); raining = !raining; weatherT = raining ? 90 : 160; toast(raining ? (season === 'winter' ? 'It starts to snow' : 'It starts to rain') : (season === 'winter' ? 'The snow stops' : 'The rain stops')); }
});
addEventListener('keyup', e => { const m = keymap[e.code]; if (m) K[m] = false; if (e.code === 'Space') K.space = false; });
addEventListener('blur', () => { for (const k in K) K[k] = false; });
host.addEventListener('pointerdown', () => { host.focus(); start(); });
let zoom = 1;
host.addEventListener('wheel', e => { zoom = Math.max(0.6, Math.min(1.5, zoom + e.deltaY * 0.0012)); }, {passive: true});
$('#waveB').addEventListener('click', () => { if (riding) { start(); ring(); } else wave(); });
$('#jumpB').addEventListener('pointerdown', e => { e.preventDefault(); K.jump = true; start(); });
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => { $('#jumpB').addEventListener(ev, () => { K.space = false; }); $('#waveB').addEventListener(ev, () => { K.dive = false; }); });
$('#jumpB').addEventListener('pointerdown', () => { K.space = true; });
$('#waveB').addEventListener('pointerdown', () => { K.dive = true; });
$('#actB').addEventListener('pointerdown', e => { e.preventDefault(); start(); doAction(); });
const stickEl = $('#stick'), knob = $('#knob'), stick = {x: 0, y: 0, m: 0, id: null};
function stickMove(e) {
  const r = stickEl.getBoundingClientRect(), max = r.width / 2 - 10;
  let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const d = Math.hypot(dx, dy); if (d > max) { dx *= max / d; dy *= max / d; }
  stick.x = dx / max; stick.y = dy / max; stick.m = Math.min(1, d / max);
  knob.style.transform = `translate(${dx}px,${dy}px)`;
}
stickEl.addEventListener('pointerdown', e => { stick.id = e.pointerId; stickEl.setPointerCapture(e.pointerId); stickMove(e); start(); });
stickEl.addEventListener('pointermove', e => { if (e.pointerId === stick.id) stickMove(e); });
const stickEnd = e => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = stick.m = 0; knob.style.transform = ''; };
stickEl.addEventListener('pointerup', stickEnd); stickEl.addEventListener('pointercancel', stickEnd);

const promptEl = $('#prompt'), toastEl = $('#toast'), actB = $('#actB'), bubbleEl = $('#bubble'), fadeEl = $('#fade');
const isTouch = matchMedia('(pointer:coarse)').matches;
let toastT = 0, bubbleT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.hidden = false; toastT = 2.8; }
function say(name, text, voice) { bubbleEl.querySelector('b').textContent = name; bubbleEl.querySelector('span').textContent = text; bubbleEl.hidden = false; bubbleT = 4.5; babble(text, voice); }

// Passwort-Tür
let unlocked = false, dialogOpen = false, gateCool = 0;
const gate = $('#gate'), gateForm = $('#gateForm'), pw = $('#pw'), pwMsg = $('#pwMsg');
function openGate() {
  if (dialogOpen || gateCool > 0) return;
  dialogOpen = true; for (const k in K) K[k] = false;
  stick.id = null; stick.x = stick.y = stick.m = 0; knob.style.transform = '';
  pw.value = ''; pwMsg.textContent = ''; gate.hidden = false;
  setTimeout(() => pw.focus(), 30);
}
function closeGate() { dialogOpen = false; gate.hidden = true; gateCool = 1.2; host.focus(); }
gateForm.addEventListener('submit', e => {
  e.preventDefault();
  if (pw.value.trim().toLowerCase() === PASSWORT) {
    unlocked = true; led.material.color.set(0x3ddc84); closeGate(); toast('Door open, welcome to the hobby room!');
  } else {
    pwMsg.textContent = 'Wrong password, try again.';
    gateForm.classList.remove('shake'); void gateForm.offsetWidth; gateForm.classList.add('shake'); pw.select();
  }
});
$('#pwBack').addEventListener('click', () => { closeGate(); if (action && action.type === 'spiral') action.dir = -1; });
gate.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') $('#pwBack').click(); });

/* ---------- Ton: alles live erzeugt, keine Dateien ---------- */
let actx = null, soundOn = true, noiseBuf = null;
const bus = {};
const sndBtn = $('#snd');
function toggleSound() {
  soundOn = !soundOn; sndBtn.textContent = soundOn ? 'Sound on' : 'Sound off'; sndBtn.setAttribute('aria-pressed', soundOn);
  if (actx) bus.master.gain.setTargetAtTime(soundOn ? 0.8 : 0, actx.currentTime, 0.15);
}
sndBtn.addEventListener('click', e => { e.stopPropagation(); audioInit(); toggleSound(); host.focus(); });
const freq = m => 440 * Math.pow(2, (m - 69) / 12);
function audioInit() {
  if (actx) { if (actx.state === 'suspended') actx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try { actx = new AC(); } catch (e) { return; }
  const gn = (v, to) => { const n = actx.createGain(); n.gain.value = v; n.connect(to); return n; };
  bus.master = gn(soundOn ? 0.8 : 0, actx.destination);
  const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.3; lp.connect(bus.master);
  bus.music = gn(0, lp); bus.rain = gn(0, bus.master); bus.amb = gn(0, bus.master); bus.fx = gn(0.5, bus.master); bus.buzz = gn(0, bus.master);
  noiseBuf = actx.createBuffer(1, actx.sampleRate * 2, actx.sampleRate);
  const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const loopNoise = (filterType, f, q, gain, dest, brown) => {
    const b = actx.createBuffer(1, actx.sampleRate * 3, actx.sampleRate), d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    const s = actx.createBufferSource(); s.buffer = b; s.loop = true;
    const fl = actx.createBiquadFilter(); fl.type = filterType; fl.frequency.value = f; fl.Q.value = q;
    s.connect(fl); fl.connect(gn(gain, dest)); s.start(); return s;
  };
  // Vinylknistern zur Musik
  const cr = actx.createBuffer(1, actx.sampleRate * 3, actx.sampleRate), cd = cr.getChannelData(0);
  for (let i = 0; i < cd.length; i++) cd[i] = Math.random() < 0.0009 ? (Math.random() * 2 - 1) * 0.8 : (Math.random() * 2 - 1) * 0.015;
  const crs = actx.createBufferSource(); crs.buffer = cr; crs.loop = true; crs.connect(gn(0.35, bus.music)); crs.start();
  // Regen: tiefes Rauschen plus helles Prasseln
  loopNoise('lowpass', 900, 0.5, 0.9, bus.rain, true); loopNoise('bandpass', 4200, 0.6, 0.12, bus.rain, false);
  // Wind draußen
  loopNoise('lowpass', 380, 0.7, 0.5, bus.amb, true);
  // Bienen-Summen
  const bo = actx.createOscillator(); bo.type = 'sawtooth'; bo.frequency.value = 215;
  const bl = actx.createOscillator(); bl.frequency.value = 7; const bg = actx.createGain(); bg.gain.value = 9; bl.connect(bg); bg.connect(bo.frequency);
  const bf = actx.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 480; bf.Q.value = 2.5; bo.connect(bf); bf.connect(bus.buzz); bo.start(); bl.start();
  nextT = actx.currentTime + 0.1;
  setInterval(schedule, 60);
}
function tone(m, t, dur, vol, type = 'sine', det = 0, dest = bus.music, atk = 0.02) {
  const o = actx.createOscillator(); o.type = type; o.frequency.value = freq(m); o.detune.value = det;
  const g = actx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + atk);
  g.gain.exponentialRampToValueAtTime(vol * 0.35, t + Math.min(0.45, dur * 0.5)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
}
function noiseHit(t, type, f, q, vol, dur, dest = bus.music) {
  const s = actx.createBufferSource(); s.buffer = noiseBuf;
  const fl = actx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
  const g = actx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(g); g.connect(dest); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
}
function kick(t) {
  const o = actx.createOscillator(), g = actx.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
  g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(g); g.connect(bus.music); o.start(t); o.stop(t + 0.4);
}
const TRACKS = [
  {name: 'Hut Magic', mood: 'cosy', bpm: 72, ch: [[53, 57, 60, 64, 67], [52, 55, 59, 62, 66], [50, 53, 57, 60, 64], [48, 52, 55, 59, 62]], bass: [41, 40, 38, 36], scale: [72, 74, 76, 79, 81, 84], lead: 0.22, kick: [0, 10], swing: 0.3},
  {name: 'Rainy Day', mood: 'dreamy', bpm: 64, ch: [[57, 60, 64, 67, 71], [53, 57, 60, 64], [50, 53, 57, 60, 64], [52, 56, 59, 62]], bass: [45, 41, 38, 40], scale: [69, 72, 74, 76, 79, 81], lead: 0.15, kick: [0, 9], swing: 0.25},
  {name: 'Sunrise', mood: 'cheerful', bpm: 84, ch: [[48, 52, 55, 59, 62], [45, 48, 52, 55, 59], [50, 53, 57, 60, 64], [43, 47, 50, 53, 57]], bass: [36, 33, 38, 31], scale: [72, 74, 76, 79, 81, 84, 86], lead: 0.32, kick: [0, 8, 10], swing: 0.2},
  {name: 'Fireside', mood: 'jazzy', bpm: 60, ch: [[51, 55, 58, 62, 65], [48, 51, 55, 58, 62], [53, 56, 60, 63, 67], [46, 50, 53, 56, 60]], bass: [39, 36, 41, 34], scale: [70, 72, 75, 77, 79, 82], lead: 0.18, kick: [0], swing: 0.35, brush: true},
  {name: 'Summit Rush', mood: 'upbeat', bpm: 92, ch: [[55, 59, 62, 66], [50, 54, 57, 62], [52, 55, 59, 64], [48, 52, 55, 60]], bass: [43, 38, 40, 36], scale: [74, 76, 79, 81, 83, 86], lead: 0.3, kick: [0, 6, 10], swing: 0.15}
];
let track = 0, musicOn = true, step = 0, nextT = 0;
function playStep(st, time) {
  const T = TRACKS[track], SPB = 60 / T.bpm, S16 = SPB / 4;
  const bar = Math.floor(st / 16), s = st % 16, t = time + (s % 4 === 2 ? S16 * T.swing : 0);
  if (T.kick.includes(s) || (s === 7 && Math.random() < 0.3)) kick(t);
  if (s === 4 || s === 12) noiseHit(t, 'bandpass', T.brush ? 2600 : 1700, T.brush ? 0.5 : 0.8, T.brush ? 0.08 : 0.16, T.brush ? 0.32 : 0.2);
  if (s % 2 === 0) noiseHit(t, 'highpass', 7000, 0.7, (s % 4 === 2 ? 0.05 : 0.03) * (T.brush ? 0.6 : 1), 0.05);
  if (s === 0) T.ch[bar].forEach((m, i) => { tone(m, t + i * 0.014, SPB * 3.6, 0.045, 'sine', Math.random() * 8 - 4); tone(m + 12, t + i * 0.014, SPB * 2, 0.01, 'triangle'); });
  if (s === 6 && Math.random() < 0.5) T.ch[bar].forEach((m, i) => tone(m, t + i * 0.01, SPB * 1.2, 0.025));
  if (s === 0) tone(T.bass[bar], t, SPB * 1.7, 0.16, 'sine', 0, bus.music, 0.03);
  if (s === 10) tone(T.bass[bar], t, SPB * 1.2, 0.12, 'sine', 0, bus.music, 0.03);
  if (s % 4 === 2 && Math.random() < T.lead) tone(T.scale[Math.floor(Math.random() * T.scale.length)], t, SPB * 1.5, 0.03, 'triangle');
}
function schedule() {
  if (!actx) return;
  if (nextT < actx.currentTime - 0.5) nextT = actx.currentTime + 0.05;
  while (nextT < actx.currentTime + 0.3) { if (musicOn) playStep(step, nextT); nextT += 60 / TRACKS[track].bpm / 4; step = (step + 1) % 64; }
  const now = actx.currentTime;
  if (rainVis > 0.3 && Math.random() < 0.5) noiseHit(now + Math.random() * 0.06, 'bandpass', 2000 + Math.random() * 3500, 2, 0.02 * rainVis, 0.03, bus.rain);
  if (place === 'out' && env.day > 0.4 && rainVis < 0.3 && Math.random() < 0.012) chirp(now);
  if (place === 'museum' && Math.random() < 0.004) { const o = actx.createOscillator(), g2 = actx.createGain(); o.frequency.value = 180 + Math.random() * 60; g2.gain.setValueAtTime(0.0001, now); g2.gain.linearRampToValueAtTime(0.012, now + 1); g2.gain.exponentialRampToValueAtTime(0.0001, now + 4); o.connect(g2); g2.connect(bus.fx); o.start(now); o.stop(now + 4.2); }
}
function chirp(t) {
  const n = 2 + Math.floor(Math.random() * 3), base = 2400 + Math.random() * 1400;
  for (let i = 0; i < n; i++) {
    const o = actx.createOscillator(), g = actx.createGain(), tt = t + i * 0.11;
    o.frequency.setValueAtTime(base, tt); o.frequency.exponentialRampToValueAtTime(base * 1.4, tt + 0.07);
    g.gain.setValueAtTime(0.0001, tt); g.gain.linearRampToValueAtTime(0.04, tt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.08);
    o.connect(g); g.connect(bus.amb); o.start(tt); o.stop(tt + 0.1);
  }
}
function moo(vol = 0.25) {
  if (!actx) return; const t = actx.currentTime;
  const o = actx.createOscillator(), f = actx.createBiquadFilter(), g = actx.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(118, t); o.frequency.linearRampToValueAtTime(135, t + 0.4); o.frequency.linearRampToValueAtTime(96, t + 1.3);
  f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(900, t + 0.5); f.frequency.linearRampToValueAtTime(350, t + 1.3);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.25); g.gain.linearRampToValueAtTime(vol * 0.8, t + 1.0); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);
  o.connect(f); f.connect(g); g.connect(bus.fx); o.start(t); o.stop(t + 1.5);
}
function bell(vol = 0.05) {
  if (!actx) return; const t = actx.currentTime;
  [[1180, 1], [2950, 0.4], [4100, 0.2]].forEach(([fq, a]) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = fq; g.gain.setValueAtTime(vol * a, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(g); g.connect(bus.fx); o.start(t); o.stop(t + 0.65); });
}
function crackle(vol) { if (actx) noiseHit(actx.currentTime + Math.random() * 0.03, 'bandpass', 1500 + Math.random() * 3000, 1.5, vol, 0.02 + Math.random() * 0.02, bus.fx); }
function clank() {
  if (!actx) return; const t = actx.currentTime;
  noiseHit(t, 'bandpass', 900, 6, 0.12, 0.25, bus.fx);
  const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 520; g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g); g.connect(bus.fx); o.start(t); o.stop(t + 0.32);
}
function ring() {
  if (!actx) return; const t = actx.currentTime;
  [0, 0.17].forEach(d => [[2650, 1], [5300, 0.3], [7900, 0.12]].forEach(([fq, a]) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = fq; g.gain.setValueAtTime(0.07 * a, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.5); o.connect(g); g.connect(bus.fx); o.start(t + d); o.stop(t + d + 0.55); }));
}
function strum(vol) {
  if (!actx || vol <= 0.002) return; const t = actx.currentTime, chords = [[55, 59, 62, 67], [50, 57, 62, 66], [52, 55, 59, 64], [48, 55, 60, 64]], c = chords[Math.floor(t / 2.2) % 4];
  c.forEach((m, i) => tone(m, t + i * 0.025, 1.4, vol, 'triangle', 0, bus.fx, 0.005));
}
function babble(text, voice = [420, 260]) {
  if (!actx || !soundOn) return; const t = actx.currentTime, n = Math.min(18, Math.ceil(text.length / 3));
  for (let i = 0; i < n; i++) { const o = actx.createOscillator(), g = actx.createGain(), tt = t + i * 0.07; o.type = 'triangle'; o.frequency.value = voice[0] + Math.random() * voice[1]; g.gain.setValueAtTime(0.0001, tt); g.gain.linearRampToValueAtTime(0.05, tt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.06); o.connect(g); g.connect(bus.fx); o.start(tt); o.stop(tt + 0.07); }
}
let lastGains = {};
function setGain(name, v) {
  if (!actx || Math.abs((lastGains[name] ?? -1) - v) < 0.01) return;
  lastGains[name] = v; bus[name].gain.setTargetAtTime(v, actx.currentTime, 0.6);
}
