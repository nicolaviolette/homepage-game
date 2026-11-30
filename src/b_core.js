{
/* =====================================================================
   EINSTELLUNGEN
   ===================================================================== */
// YouTube-Video für den Fernseher: nur die ID eintragen, z. B. 'dQw4w9WgXcQ'.
// In der Claude-Vorschau sind YouTube-Einbettungen gesperrt, auf deiner eigenen Website läuft es.
const VIDEO_ID = '';
const PASSWORT = 'vamos';

/* ---------- Grundgerüst ---------- */
const $ = s => document.querySelector(s);
const host = $('#scene');
const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x000000, 0);
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 900);

/* ---------- Helfer ---------- */
const grad = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 190, 190, 190, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const matCache = {};
const M = c => matCache[c] || (matCache[c] = new THREE.MeshToonMaterial({color: c, gradientMap: grad}));
const white = new THREE.MeshBasicMaterial({color: 0xffffff});
function add(geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = true) {
  const m = new THREE.Mesh(geo, typeof mat === 'string' ? M(mat) : mat);
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 24) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, s = 24) => new THREE.SphereGeometry(r, s, Math.round(s * 0.75));
const arc = (r, tube) => new THREE.TorusGeometry(r, tube, 8, 18, Math.PI);
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
function canvasOnly(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function texFrom(canvas, rx = 1, ry = 1, ox = 0, oy = 0) {
  const t = new THREE.CanvasTexture(canvas); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.offset.set(ox, oy); t.anisotropy = 4; return t;
}
const texMat = (t, extra = {}) => new THREE.MeshToonMaterial(Object.assign({map: t, gradientMap: grad}, extra));
const UP = new THREE.Vector3(0, 1, 0);
function link(a, b, r, mat, parent) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), v = B.clone().sub(A), len = v.length();
  const m = add(cyl(r, r, len, 6), mat, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, parent, false);
  m.quaternion.setFromUnitVectors(UP, v.normalize()); return m;
}
let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const css = c => `rgb(${c.map(v => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerpA = (a, b, k) => a + (b - a) * k;
const toC = c => new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255);

/* ---------- Zeit, Sonne, Wetter ---------- */
let timeOffset = 0, fast = false, raining = false, rainVis = 0;
const simNow = () => new Date(Date.now() + timeOffset);
function sunAt(d) {
  // Sonnenstand für Hamburg (53,55° N, 9,99° O) inklusive Zeitgleichung
  const lat = 53.55 * Math.PI / 180, lon = 9.99;
  const N = (d - new Date(d.getFullYear(), 0, 0)) / 864e5;
  const gq = 2 * Math.PI / 365 * (N - 1);
  const decl = 0.006918 - 0.399912 * Math.cos(gq) + 0.070257 * Math.sin(gq) - 0.006758 * Math.cos(2 * gq) + 0.000907 * Math.sin(2 * gq) - 0.002697 * Math.cos(3 * gq) + 0.00148 * Math.sin(3 * gq);
  const eot = 229.18 * (0.000075 + 0.001868 * Math.cos(gq) - 0.032077 * Math.sin(gq) - 0.014615 * Math.cos(2 * gq) - 0.040849 * Math.sin(2 * gq));
  const solar = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600 + lon / 15 + eot / 60;
  const H = (solar - 12) * 15 * Math.PI / 180;
  const el = Math.asin(Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(H));
  return {el: el * 180 / Math.PI, H: Math.atan2(Math.sin(H), Math.cos(H))};
}
const SKY = [
  [-90, '#060a1a', '#0b1430', '#141d3d'],
  [-14, '#0a1230', '#142046', '#222b58'],
  [-6, '#1c2858', '#3d4580', '#9a5f7e'],
  [-1, '#33498a', '#8a6aa0', '#ff9466'],
  [4, '#4a78c0', '#d7a08e', '#ffc47e'],
  [14, '#5596df', '#9ccbf0', '#ffe6c2'],
  [35, '#3f8ae0', '#86c2f2', '#d8eeff']
].map(([e, a, b, c]) => ({e, c: [hx(a), hx(b), hx(c)]}));
function skyAt(el) {
  let i = 0; while (i < SKY.length - 2 && el > SKY[i + 1].e) i++;
  const A = SKY[i], B = SKY[i + 1], t = Math.max(0, Math.min(1, (el - A.e) / (B.e - A.e)));
  return A.c.map((c, k) => mixc(c, B.c[k], t));
}
// Jahreszeiten: 'auto' folgt dem Kalender, sonst fest eingestellt
let seasonMode = 'auto';
const seasonOf = d => { const m = d.getMonth(); return m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'summer' : m >= 8 && m <= 10 ? 'autumn' : 'winter'; };
const SEASON_EN = {spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter'};
let season = seasonOf(new Date());
const SEAS_NEAR = {spring: ['#4f8a46', '#101a24'], summer: ['#3d5c45', '#101a24'], autumn: ['#7a6236', '#16141a'], winter: ['#dfe7ef', '#3a4566']};
const env = {el: 20, H: 0, day: 1, glow: 0, top: hx('#5596df'), mid: hx('#9ccbf0'), hor: hx('#d8eeff'), stars: 0};

/* ---------- gemaltes Panorama für die Fenster ---------- */
const LW = 1024, LH = 512, HOR = 420;
function ridge(base, amp, peaks, rough) {
  const pk = Array.from({length: peaks}, () => ({x: rnd() * LW, h: amp * (0.45 + rnd() * 0.55), w: 70 + rnd() * 150}));
  const pts = [];
  for (let x = 0; x <= LW; x += 8) {
    let y = 0;
    for (const p of pk) y = Math.max(y, p.h * (1 - Math.abs(x - p.x) / p.w));
    y += Math.sin(x * 0.045 + base) * rough + (rnd() - 0.5) * rough;
    pts.push([x, base - Math.max(0, y)]);
  }
  return pts;
}
const LAYERS = [
  {base: 345, amp: 250, snow: 0.6, haze: 0.32, day: hx('#a9bdd6'), night: hx('#2a3658'), pts: ridge(345, 250, 7, 6)},
  {base: 385, amp: 190, snow: 0.55, haze: 0.16, day: hx('#6f8bab'), night: hx('#1c2648'), pts: ridge(385, 190, 8, 7)},
  {base: 430, amp: 90, snow: 0, haze: 0.05, day: hx('#3d5c45'), night: hx('#101a24'), pts: ridge(430, 90, 12, 5)}
];
LAYERS[2].trees = LAYERS[2].pts.map(() => 10 + rnd() * 12);
const landCanvas = canvasOnly(LW, LH, () => {});
const lg = landCanvas.getContext('2d');
const starPts = Array.from({length: 150}, () => [rnd() * LW, rnd() * 300, 0.5 + rnd() * 1.3, rnd()]);
const landTexs = [];
function drawLandscape() {
  const s = sunAt(simNow()); env.el = s.el; env.H = s.H;
  const day = smooth(-9, 10, s.el), glow = Math.max(0, 1 - Math.abs(s.el - 1.5) / 7.5), rv = rainVis;
  let [top, mid, hor] = skyAt(s.el);
  const gray = mixc(hx('#262b36'), hx('#9aa3b0'), day);
  top = mixc(top, gray, rv * 0.75); mid = mixc(mid, gray, rv * 0.75); hor = mixc(hor, mixc(gray, [255, 255, 255], 0.15), rv * 0.75);
  Object.assign(env, {day: day * (1 - rv * 0.35), glow: glow * (1 - rv), top, mid, hor, stars: (1 - smooth(-14, -4, s.el)) * (1 - rv)});
  const gr = lg.createLinearGradient(0, 0, 0, HOR);
  gr.addColorStop(0, css(top)); gr.addColorStop(0.6, css(mid)); gr.addColorStop(1, css(hor));
  lg.fillStyle = gr; lg.fillRect(0, 0, LW, LH);
  if (env.stars > 0.01) {
    lg.fillStyle = '#fff';
    for (const [x, y, r, tw] of starPts) { lg.globalAlpha = env.stars * (0.45 + tw * 0.55); lg.beginPath(); lg.arc(x, y, r, 0, 7); lg.fill(); }
    lg.globalAlpha = 1;
  }
  if (s.el > -4 && rv < 0.9) {
    const sx = LW * (0.5 + s.H / Math.PI * 0.62), sy = HOR - 60 - s.el * 9;
    const halo = lg.createRadialGradient(sx, sy, 6, sx, sy, 130);
    halo.addColorStop(0, `rgba(255,236,190,${0.7 * (1 - rv)})`); halo.addColorStop(1, 'rgba(255,200,140,0)');
    lg.fillStyle = halo; lg.fillRect(sx - 130, sy - 130, 260, 260);
    lg.globalAlpha = 1 - rv; lg.fillStyle = css(mixc(hx('#ff9a50'), hx('#fff6d8'), smooth(0, 15, s.el)));
    lg.beginPath(); lg.arc(sx, sy, 22, 0, 7); lg.fill(); lg.globalAlpha = 1;
  }
  if (s.el < -2 && rv < 0.9) {
    const mH = s.H > 0 ? s.H - Math.PI : s.H + Math.PI, mx = LW * (0.5 + mH / Math.PI * 0.62), my = 80 + Math.abs(mH) / Math.PI * 200;
    lg.globalAlpha = 1 - rv; lg.fillStyle = '#fff3cf'; lg.beginPath(); lg.arc(mx, my, 18, 0, 7); lg.fill();
    lg.fillStyle = css(top); lg.beginPath(); lg.arc(mx - 8, my - 5, 16, 0, 7); lg.fill(); lg.globalAlpha = 1;
  }
  LAYERS[2].day = hx(SEAS_NEAR[season][0]); LAYERS[2].night = hx(SEAS_NEAR[season][1]);
  LAYERS.forEach((L, i) => {
    let col = mixc(L.night, L.day, day);
    col = mixc(col, hor, L.haze + rv * 0.25);
    col = mixc(col, hx('#ff8a6a'), glow * (0.22 - i * 0.07));
    const poly = () => { lg.beginPath(); lg.moveTo(0, LH); L.pts.forEach(([x, y]) => lg.lineTo(x, y)); lg.lineTo(LW, LH); lg.closePath(); };
    lg.fillStyle = css(col); poly(); lg.fill();
    const snowFrac = L.snow ? (season === 'winter' ? 0.03 : season === 'summer' ? L.snow : L.snow * 0.85) : 0;
    if (snowFrac) {
      let sc = mixc(hx('#3c4a70'), hx('#f6f9ff'), day); sc = mixc(sc, hx('#ffb0b8'), glow * 0.65); sc = mixc(sc, hor, rv * 0.3);
      lg.save(); lg.beginPath(); lg.rect(0, 0, LW, L.base - L.amp * snowFrac); lg.clip();
      lg.fillStyle = css(sc); poly(); lg.fill(); lg.restore();
    }
    if (L.trees) {
      lg.fillStyle = css(mixc(col, [0, 0, 0], 0.25));
      L.pts.forEach(([x, y], k) => { if (k % 2) return; const th = L.trees[k]; lg.beginPath(); lg.moveTo(x - 5, y + 4); lg.lineTo(x, y - th); lg.lineTo(x + 5, y + 4); lg.fill(); });
    }
  });
  if (rv > 0.01) { lg.fillStyle = css(gray); lg.globalAlpha = 0.35 * rv; lg.fillRect(0, 0, LW, LH); lg.globalAlpha = 1; }
  landTexs.forEach(t => t.needsUpdate = true);
  document.body.style.background = `linear-gradient(${css(top)}, ${css(hor)})`;
}
const rainCanvas = canvasOnly(128, 128, (g, w, h) => {
  g.strokeStyle = 'rgba(220,235,255,.55)'; g.lineWidth = 1.2;
  for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + 9 + Math.random() * 8); g.stroke(); }
});
const rainTex = texFrom(rainCanvas, 5, 2);
const snowCanvas = canvasOnly(128, 128, (g, w, h) => { g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 0.8 + Math.random() * 1.6, 0, 7); g.fill(); } });
const snowTex = texFrom(snowCanvas, 5, 2);
const rainMat = new THREE.MeshBasicMaterial({map: rainTex, transparent: true, opacity: 0, depthWrite: false});

/* ---------- Licht ---------- */
const hemi = new THREE.HemisphereLight(0xfff4e6, 0x6a5040, 0.7); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1d6, 0.8);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006;
Object.assign(sun.shadow.camera, {left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80});
scene.add(sun); scene.add(sun.target);
const winLight = new THREE.DirectionalLight(0xd8eeff, 0.3); winLight.position.set(0, 6, -14); scene.add(winLight);

/* ---------- Holz-Texturen ---------- */
const logCanvas = canvasOnly(256, 256, (g, w, h) => {
  for (let i = 0; i < 4; i++) {
    const y0 = i * 64, gr = g.createLinearGradient(0, y0, 0, y0 + 64);
    gr.addColorStop(0, '#4a2d18'); gr.addColorStop(0.15, '#86562f'); gr.addColorStop(0.5, '#a8744a'); gr.addColorStop(0.85, '#7a4d2b'); gr.addColorStop(1, '#402613');
    g.fillStyle = gr; g.fillRect(0, y0, w, 64);
    g.strokeStyle = 'rgba(60,35,15,.25)'; g.lineWidth = 1.5;
    for (let j = 0; j < 4; j++) { const yy = y0 + 14 + j * 11 + Math.random() * 4; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(80, yy + 3, 170, yy - 3, w, yy); g.stroke(); }
    g.fillStyle = 'rgba(70,40,20,.5)'; g.beginPath(); g.ellipse(40 + Math.random() * 170, y0 + 32, 7, 4, 0, 0, 7); g.fill();
    g.fillStyle = '#2b190c'; g.fillRect(0, y0 + 62, w, 2);
  }
});
const logMat = (w, h, y0 = 0) => texMat(texFrom(logCanvas, w / 3, h / 1.28, 0, (y0 / 1.28) % 1));
const plankCanvas = (bg, pal) => canvasOnly(512, 512, (g, w) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, w);
  for (let r = 0; r < 6; r++) {
    let x = -((r * 131) % 220);
    while (x < w) {
      const L = 200 + Math.floor(Math.random() * 3) * 70;
      g.fillStyle = pal[Math.floor(Math.random() * pal.length)]; g.fillRect(x + 2, r * 85 + 2, L - 4, 81);
      g.strokeStyle = 'rgba(50,28,12,.18)'; g.lineWidth = 2;
      for (let j = 0; j < 4; j++) { const yy = r * 85 + 14 + j * 18 + Math.random() * 6; g.beginPath(); g.moveTo(x + 8, yy); g.bezierCurveTo(x + L * .3, yy + 4, x + L * .6, yy - 4, x + L - 8, yy); g.stroke(); }
      g.fillStyle = '#3a2412'; g.beginPath(); g.arc(x + 10, r * 85 + 20, 2.5, 0, 7); g.arc(x + 10, r * 85 + 66, 2.5, 0, 7); g.fill();
      x += L;
    }
  }
});
const floorCanvas = plankCanvas('#4a2e1a', ['#8a5a36', '#7d5030', '#956340', '#734a2c', '#86583a']);
const upFloorCanvas = plankCanvas('#5a3a22', ['#b07e4e', '#a57347', '#bb8957', '#9c6c42']);
const boardCanvas = canvasOnly(256, 256, (g, w, h) => {
  const pal = ['#c8945e', '#bf8b55', '#d09c66', '#c49058'];
  for (let i = 0; i < 4; i++) { g.fillStyle = pal[i]; g.fillRect(i * 64, 0, 64, h); g.fillStyle = 'rgba(70,40,20,.45)'; g.fillRect(i * 64, 0, 2, h); }
  g.strokeStyle = 'rgba(90,55,25,.18)';
  for (let i = 0; i < 16; i++) { const x = Math.random() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 4, 80, x - 4, 170, x, h); g.stroke(); }
});
const stoneCanvas = canvasOnly(128, 128, (g, w, h) => {
  g.fillStyle = '#6b6660'; g.fillRect(0, 0, w, h);
  const c = ['#8c867e', '#9a948b', '#7d776f', '#a8a197', '#857f77'];
  for (let y = 0; y < h; y += 22) for (let x = -((y / 22) % 2) * 18; x < w; x += 36) {
    g.fillStyle = c[Math.floor(Math.random() * c.length)];
    g.beginPath(); g.ellipse(x + 18, y + 11, 16, 9.5, 0, 0, 7); g.fill();
  }
});
const shingleCanvas = canvasOnly(128, 128, (g, w, h) => {
  g.fillStyle = '#3e2a1e'; g.fillRect(0, 0, w, h);
  const c = ['#6b4632', '#5e3d2b', '#74503a', '#553726'];
  for (let r = 0; r < 8; r++) for (let x = -(r % 2) * 8; x < w; x += 16) {
    g.fillStyle = c[Math.floor(Math.random() * c.length)]; g.fillRect(x + 1, r * 16 + 1, 14, 15);
  }
});
const edge = M('#5e3c22');
