
/* =====================================================================
   LEBENSLAUF AM LAPTOP, HANDY, PLAYLIST
   ===================================================================== */
// Lebenslauf: hier kommen später die Seiten deines PDFs als Bilder rein.
// CV_PDF: Pfad zum PDF auf deiner eigenen Website, z. B. 'cv.pdf' (dann gibt's einen Download-Knopf).
const CV_PAGES = [];
const CV_PDF = '';
// Kontaktformular: Adresse eines Formular-Dienstes, der dir die Nachricht per E-Mail schickt,
// z. B. 'https://formspree.io/f/DEINE-ID'. Leer = Formular zeigt nur einen Hinweis und schickt nichts.
const CONTACT_ENDPOINT = '';
const CONTACT_EMAIL = 'hello@your-domain.com';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const docEl = $('#doc'), docImg = $('#docImg'), docPg = $('#docPg'), docDl = $('#docDl');
let docOpen = false, docPage = 0, cvPages = CV_PAGES.slice();
function placeholderPage(n) {
  const w = 827, h = 1170, c = canvasOnly(w, h, () => {}), g = c.getContext('2d');
  g.fillStyle = '#fffdf8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#3f8f5a'; g.fillRect(0, 0, w, n === 1 ? 210 : 100);
  g.fillStyle = '#fff';
  if (n === 1) { g.font = '600 56px Fredoka, Nunito, sans-serif'; g.fillText('Your Name', 70, 112); g.font = '700 26px Nunito, sans-serif'; g.fillText('Curriculum Vitae · placeholder', 72, 160); }
  else { g.font = '600 34px Fredoka, Nunito, sans-serif'; g.fillText('Curriculum Vitae · page 2', 70, 64); }
  const sec = (y, title, rows) => {
    g.fillStyle = '#d9652f'; g.font = '800 26px Nunito, sans-serif'; g.fillText(title, 70, y);
    g.fillStyle = '#eadccd'; g.fillRect(70, y + 14, w - 140, 3);
    rows.forEach((r, i) => { g.fillStyle = '#3a2a20'; g.font = '700 21px Nunito, sans-serif'; g.fillText(r[0], 70, y + 58 + i * 76); g.fillStyle = '#7a6656'; g.font = '400 19px Nunito, sans-serif'; g.fillText(r[1], 70, y + 86 + i * 76); });
  };
  if (n === 1) {
    sec(290, 'Experience', [['2023 – today · Your current role', 'Company, city – your tasks and achievements'], ['2020 – 2023 · Previous role', 'Company, city – short description'], ['2018 – 2020 · First role', 'Company, city – short description']]);
    sec(610, 'Education', [['Degree or apprenticeship', 'University, city – qualification'], ['School', 'City – qualification']]);
    sec(850, 'Skills', [['Languages', 'German, English, …'], ['Tools', 'What you are really good at']]);
  } else {
    sec(180, 'Projects', [['Favourite project', 'What it was about and what you achieved'], ['Another project', 'Short and sweet']]);
    sec(440, 'Hobbies', [['Bouldering', 'Preferably on the board'], ['Pole dance', 'Strength and grace'], ['Gravel biking', 'Preferably in the mountains']]);
  }
  g.fillStyle = '#b0a090'; g.font = '700 17px Nunito, sans-serif'; g.textAlign = 'center';
  g.fillText('Placeholder – your CV will appear here once the PDF is added.', w / 2, h - 50);
  return c.toDataURL('image/png');
}
function showDocPage() {
  docImg.src = cvPages[docPage]; docImg.alt = `CV, page ${docPage + 1}`; docPg.textContent = `${docPage + 1} / ${cvPages.length}`;
  $('#docPrev').disabled = docPage === 0; $('#docNext').disabled = docPage >= cvPages.length - 1;
}
function openDoc() {
  if (docOpen || seat !== 'desk' || phoneOpen) return;
  if (!cvPages.length) cvPages = [placeholderPage(1), placeholderPage(2)];
  docOpen = true; docPage = 0; showDocPage(); docEl.hidden = false; $('#docClose').focus();
  if (CV_PDF && !sandboxed) { docDl.href = CV_PDF; docDl.hidden = false; }
}
function closeDoc() { if (!docOpen) return; docOpen = false; docEl.hidden = true; host.focus(); }
$('#docClose').addEventListener('click', closeDoc);
$('#docPrev').addEventListener('click', () => { if (docPage > 0) { docPage--; showDocPage(); } });
$('#docNext').addEventListener('click', () => { if (docPage < cvPages.length - 1) { docPage++; showDocPage(); } });
docEl.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') closeDoc(); else if (e.key === 'ArrowRight') $('#docNext').click(); else if (e.key === 'ArrowLeft') $('#docPrev').click(); });
docEl.addEventListener('click', e => { if (e.target === docEl) closeDoc(); });

/* ---------- Handy ---------- */
const phoneEl = $('#phone'), phHome = $('#phHome'), phApp = $('#phApp'), phBody = $('#phBody'), phTitle = $('#phTitle'), phHomeBtn = $('#phHomeBtn'), phoneB = $('#phoneB');
let phoneOpen = false, curApp = null, photos = [], wantShot = false, naviZoom = 30;
const phoneProp = new THREE.Group(); ch.armR.add(phoneProp); phoneProp.position.set(0.02, -0.3, 0.06); phoneProp.visible = false;
add(box(0.12, 0.2, 0.02), '#1b1b1f', 0, 0, 0, phoneProp, false);
add(new THREE.PlaneGeometry(0.1, 0.17), new THREE.MeshBasicMaterial({color: 0x9fd0ff}), 0, 0, 0.011, phoneProp, false);
function openPhone(app) {
  if (dialogOpen || docOpen || transition) return;
  if (!phoneOpen) { phoneOpen = true; for (const k in K) K[k] = false; phoneEl.hidden = false; phoneProp.visible = true; phoneB.setAttribute('aria-pressed', true); updatePhoneClock(); }
  if (app) openApp(app); else { goHome(); phoneEl.querySelector('.app').focus(); }
}
function closePhone() { if (!phoneOpen) return; phoneOpen = false; phoneEl.hidden = true; curApp = null; phoneProp.visible = false; phoneB.setAttribute('aria-pressed', false); host.focus(); }
function goHome() { curApp = null; phApp.hidden = true; phHome.hidden = false; phHomeBtn.classList.remove('dark'); }
function updatePhoneClock() {
  const n = simNow(), t2 = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
  $('#phTime').textContent = t2; $('#phClock').textContent = t2;
  $('#phDate').textContent = n.toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'});
}
const hm = d => d ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : '–';
function sunTimes(d) {
  const base = new Date(d); base.setHours(0, 0, 0, 0); let rise = null, set = null, prev = null;
  for (let m = 0; m <= 1440; m += 2) {
    const dd = new Date(base.getTime() + m * 60000), e = sunAt(dd).el;
    if (prev !== null) { if (prev < -0.83 && e >= -0.83 && !rise) rise = dd; if (prev >= -0.83 && e < -0.83 && rise && !set) set = dd; }
    prev = e;
  }
  return {rise, set};
}
const ACT_TXT = {run: 'is running around the island', pullups: 'is doing pull-ups on the beach', pushups: 'is doing push-ups', squats: 'is doing squats', stretch: 'is stretching on the beach', hens: 'is feeding the chickens', hens2: 'is feeding the chickens', eggs: 'is collecting eggs', pigfeed: 'is feeding the pigs', scratch: 'is scratching the pigs', fork: 'is forking fresh straw', tireswing: 'is on the tire swing', chase: 'is chasing the piglets', piglets: 'is feeding the piglets', bales: 'is reading on the hay bales', garden: 'is watering the garden', bench: 'is sitting on the bench', chop: 'is chopping wood', mail: 'is checking the mail', view: 'is enjoying the view', paint: 'is painting the mountains', yoga: 'is doing yoga', hammock: 'is napping in the hammock', grill: 'is grilling', guitar: 'is playing guitar', jog: 'is jogging', kiosk: 'is selling fish rolls', gulls: 'is feeding the seagulls', photo: 'is taking photos of ships', read: 'is reading on a bench', feed: 'is feeding the seagulls', stroll: 'is out for a stroll', host: 'is at the homestay', cook: 'is cooking', sweep: 'is sweeping the beach', pray: 'is at the temple', fish: 'is fishing on the jetty', mend: 'is mending the net', sandcastle: 'is building a sandcastle', shells: 'is collecting shells', swing: 'is on the swing', worship: 'is worshipping you', serve: 'is behind the bar', serve2: 'is behind the bar', pour: 'is pouring wine', shelf: 'is sorting the wine shelf', barrel: 'is checking the barrels', tables: 'is clearing the terrace'};
const npcStatus = n => n.inside ? 'is at home' : n.state === 'walk' ? 'is on the way' : n.act && ACT_TXT[n.act.id] ? ACT_TXT[n.act.id] : 'is outside';
const NPC_COL = {Hannah: '#ff6a4a', Hanno: '#b8452a', Fiete: '#e8743a', Toni: '#2f5f9a', Sarah: '#8a63c9', Jonas: '#d9a52f', Rosa: '#7a1f3d', Hein: '#1e2a4a', Merle: '#3fa0c8', 'Oma Petersen': '#c06a8a', Yosi: '#d9652f', 'Pak Daniel': '#c0392b', Maya: '#ff7aa8'};
function legal(b, parts) { parts.forEach(([tag, text]) => b.append(el(tag === 'note' ? 'p' : tag, tag === 'note' ? 'note' : null, text))); }
const SVG = {
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  rain: '<path d="M7 16h10a4 4 0 0 0 0-8 5 5 0 0 0-9.5 1.5A3.3 3.3 0 0 0 7 16z"/><path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2"/>',
  snow: '<path d="M7 15h10a4 4 0 0 0 0-8 5 5 0 0 0-9.5 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M9 18.5v.1M13 19.5v.1M17 18.5v.1M11 21.5v.1M15 21.5v.1"/>'
};
const DESTS = () => place === 'ra' ? RA_DESTS.map(d => d.concat('ra')) : place === 'hh' || place === 'apt' || place === 'museum' ? HH_DESTS.map(d => d.concat('hh')) : [['Home', 'in front of your door', 0, 1.2], ...NPCS.filter(n => n.name !== 'Rosa').map(n => [n.name, `${n.name}'s hut`, n.yard.x + 1.2, n.yard.z + 1.6]), ['Pond', 'ducks, frogs and a turtle', POND.x - 1.5, 1.9], ['Barn & chickens', 'cows, hay and fresh eggs', BARN.cx, 1.6], ['Cow meadow', 'Berta, Lotte and Resi', -29, 2.6], ['Summit', 'cross, bench and marmots', -56, 4], ['Wine bar', 'Rosa\'s Alpenglow', BARX + 1.4, 3.2], ['Airfield', 'biplane, scenic flights and Hamburg', PARK.x - 1, PARK.z - 3.9], ['Viewpoint', 'behind the summit', -86, 3.2]];
function goRow(b, name, sub, x, z, where) { const r = el('div', 'row'); r.append(el('span', 'lbl', sub), el('span', 'val', name)); const go = el('button', 'mini go', 'Go'); go.onclick = () => travelTo(x, z, where); r.append(go); b.append(r); }
function optList(b, items, cur, onPick) {
  items.forEach(([id, title, sub]) => {
    const o = el('button', 'opt'); o.setAttribute('aria-pressed', id === cur);
    const tx = el('span'); tx.append(el('b', null, title), el('small', null, sub)); o.append(tx); o.onclick = () => onPick(id); b.append(o);
  });
}
const APPS = {
  kontakt: {title: 'Contact', render(b) {
    b.append(el('p', 'lead', 'Drop me a message, I would love to hear from you!'));
    const f = el('form', 'cform'); f.noValidate = true;
    const field = (label, tag, attrs) => { const l = el('label', null, label), i = el(tag); Object.assign(i, attrs); l.append(i); f.append(l); return i; };
    const nm = field('Your name', 'input', {type: 'text', name: 'name', autocomplete: 'name', maxLength: 80});
    const em = field('Your email', 'input', {type: 'email', name: 'email', autocomplete: 'email', maxLength: 120});
    const msg = field('Message', 'textarea', {name: 'message', rows: 4, maxLength: 2000});
    const hp = el('input'); Object.assign(hp, {type: 'text', name: '_gotcha', tabIndex: -1, autocomplete: 'off'}); hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true'); f.append(hp);
    const cl = el('label', 'consent'), cb = el('input'); cb.type = 'checkbox'; cl.append(cb, el('span', null, 'I agree that my details are stored to answer my message (see Privacy).')); f.append(cl);
    const send = el('button', 'send', 'Send message'); send.type = 'submit'; f.append(send);
    const st = el('p', 'status'); st.setAttribute('aria-live', 'polite'); f.append(st);
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const data = {name: nm.value.trim(), email: em.value.trim(), message: msg.value.trim()};
      if (!data.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) || data.message.length < 5) { st.textContent = 'Please fill in your name, a valid email and a message.'; return; }
      if (!cb.checked) { st.textContent = 'Please tick the consent box first.'; return; }
      if (hp.value) return;
      if (!CONTACT_ENDPOINT || sandboxed) { st.textContent = `The form is not online yet, so nothing was sent. For now, write to ${CONTACT_EMAIL}.`; return; }
      send.disabled = true; st.textContent = 'Sending …';
      try {
        const res = await fetch(CONTACT_ENDPOINT, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data)});
        if (res.ok) { st.textContent = 'Thank you! Your message is on its way.'; f.reset(); } else st.textContent = `That did not work. Please write to ${CONTACT_EMAIL}.`;
      } catch (err) { st.textContent = `No connection. Please write to ${CONTACT_EMAIL}.`; }
      send.disabled = false;
    });
    b.append(f);
    const r = el('div', 'row'); r.append(el('span', 'lbl', 'Or email me directly'), el('span', 'val', CONTACT_EMAIL));
    const cp = el('button', 'mini', 'Copy'); cp.onclick = () => { if (navigator.clipboard) navigator.clipboard.writeText(CONTACT_EMAIL).then(() => { cp.textContent = 'Copied!'; }, () => { cp.textContent = 'Not here'; }); }; r.append(cp); b.append(r);
  }},
  impressum: {title: 'Legal notice', render(b) {
    legal(b, [['h3', 'Information according to § 5 DDG'], ['p', 'First name Last name'], ['p', 'Sample Street 1'], ['p', '12345 Sample City'], ['p', 'Germany'],
      ['h3', 'Contact'], ['p', `Email: ${CONTACT_EMAIL}`], ['p', 'Phone: +49 123 4567890'],
      ['h3', 'Responsible for content according to § 18 (2) MStV'], ['p', 'First name Last name, address as above'],
      ['h3', 'Liability for content and links'], ['p', 'The content of this site was created with care. The operators of linked external sites are solely responsible for their content.'],
      ['note', 'Template: please fill in your real details before going live and have it checked legally.']]);
  }},
  datenschutz: {title: 'Privacy', render(b) {
    legal(b, [['p', 'Last updated: November 2026'],
      ['h3', '1. Controller'], ['p', `First name Last name, Sample Street 1, 12345 Sample City, ${CONTACT_EMAIL}`],
      ['h3', '2. Hosting and server log files'], ['p', 'This site is hosted on GitHub Pages (GitHub Inc., USA). When you visit it, GitHub stores technically necessary data such as IP address, time and browser type. GitHub is certified under the EU-US Data Privacy Framework. Legal basis: Art. 6 (1) (f) GDPR (secure operation of the website).'],
      ['h3', '3. No cookies, no tracking'], ['p', 'This site sets no cookies and uses no analytics. The game, music and photos run locally in your browser. Your game progress (collection, dive log) is saved only in your own browser and never sent anywhere.'],
      ['h3', '4. Contact form and email'], ['p', 'If you write to me, I only use your details to answer your message (Art. 6 (1) (b) and (f) GDPR). Form messages are forwarded to my email by a form service.'],
      ['h3', '5. External content'], ['p', 'Fonts and the 3D library are stored on this site itself, so no third-party servers are contacted for them. Only an embedded YouTube video (privacy-enhanced mode) is loaded from YouTube, which then receives your IP address.'],
      ['h3', '6. Your rights'], ['p', 'You have the right to access, rectification, erasure, restriction of processing, data portability and objection, and to lodge a complaint with a data protection authority.'],
      ['note', 'Template: please adapt it to your real website, host and form service and have it checked.']]);
  }},
  wetter: {title: 'Weather', live: true, render(b) {
    const night = env.el < -4, snow = season === 'winter';
    const cond = raining ? (snow ? 'Snow' : 'Rain') : night ? 'Clear night' : env.el < 6 ? (env.H < 0 ? 'Sunrise' : 'Sunset') : 'Sunny';
    const base = {spring: 3, summer: 12, autumn: 0, winter: -7}[season], temp = Math.round(base + 8 * env.day - 2 * rainVis), st = sunTimes(simNow());
    const top = el('div', 'wx'); top.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${raining ? (snow ? SVG.snow : SVG.rain) : night ? SVG.moon : SVG.sun}</svg>`;
    const tx = el('div'); tx.append(el('div', 'temp', `${temp}°`), el('div', null, `${cond} · ${SEASON_EN[season]}`)); top.append(tx); b.append(top);
    [['Time', hm(simNow())], ['Sunrise', hm(st.rise)], ['Sunset', hm(st.set)], ['Sun height', `${Math.round(env.el)}°`]].forEach(([l, v]) => { const r = el('div', 'row'); r.append(el('span', 'lbl', l), el('span', 'val', v)); b.append(r); });
    const ctl = el('div', 'row');
    const rb = el('button', 'mini', raining ? `Stop the ${snow ? 'snow' : 'rain'}` : `Let it ${snow ? 'snow' : 'rain'}`); rb.onclick = () => { raining = !raining; weatherT = raining ? 90 : 160; openApp('wetter'); };
    const fb = el('button', 'mini', fast ? 'Time-lapse off' : 'Time-lapse on'); fb.onclick = () => { fast = !fast; if (!fast) timeOffset = 0; skyTimer = 0; openApp('wetter'); };
    ctl.append(rb, fb); b.append(ctl);
    b.append(el('p', 'note', 'Sun times are calculated for Hamburg.'));
  }},
  seasons: {title: 'Seasons', render(b) {
    b.append(el('p', null, `It is ${SEASON_EN[season].toLowerCase()} in your valley.`));
    optList(b, [['auto', 'Automatic', `follows the calendar (now: ${SEASON_EN[seasonOf(simNow())]})`], ['spring', 'Spring', 'blossom petals in the breeze'], ['summer', 'Summer', 'flowers, bees and cows'], ['autumn', 'Autumn', 'windy, with falling leaves'], ['winter', 'Winter', 'snow, and you can build snowmen']], seasonMode,
      id => { seasonMode = id; const s = id === 'auto' ? seasonOf(simNow()) : id; if (s !== season) applySeason(s); toast(`Season: ${SEASON_EN[s]}`); openApp('seasons'); });
  }},
  map: {title: 'Map', render(b) {
    const wrap = el('div', 'navi'), c = el('canvas'); c.id = 'naviC'; c.setAttribute('aria-label', 'Map'); wrap.append(c);
    const zm = el('div', 'zoom'), zi = el('button', 'mini', '+'), zo = el('button', 'mini', '–');
    zi.setAttribute('aria-label', 'Zoom in'); zo.setAttribute('aria-label', 'Zoom out');
    zi.onclick = () => { naviZoom = Math.max(14, naviZoom / 1.4); drawNavi(); }; zo.onclick = () => { naviZoom = Math.min(130, naviZoom * 1.4); drawNavi(); };
    zm.append(zi, zo); wrap.append(zm); b.append(wrap);
    b.append(el('p', 'note', place === 'out' || place === 'hh' || place === 'ra' ? 'Tap a place on the map or pick a destination to travel there.' : place === 'museum' ? 'Mountain Museum – pick a destination to head back outside.' : (level ? 'Attic' : 'Ground floor') + ' – go outside to use the navigation.'));
    c.addEventListener('click', e => naviClick(c, e));
    b.append(el('h3', null, 'Destinations'));
    DESTS().forEach(([n, sub, x, z, w]) => goRow(b, n, sub, x, z, w));
    requestAnimationFrame(drawNavi);
  }},
  nachbarn: {title: 'Neighbours', live: true, render(b) {
    (npcList().length ? npcList() : NPCS).forEach(n => {
      const r = el('div', 'row'), name = el('span', 'val'), dot = el('span', 'dot'); dot.style.background = NPC_COL[n.name] || '#999';
      name.append(dot, document.createTextNode(n.name)); r.append(el('span', 'lbl', npcStatus(n)), name);
      const go = el('button', 'mini go', 'Go'); go.onclick = () => travelTo(n.yard.x + 1.2, n.yard.z + 1.6, place === 'hh' || place === 'ra' ? place : 'out'); r.append(go); b.append(r);
    });
  }},
  kamera: {title: 'Camera', render(b) {
    b.append(el('p', null, 'Take a photo of your world. This phone window will not be in the picture.'));
    const sh = el('button', 'shutter'); sh.setAttribute('aria-label', 'Take photo'); sh.onclick = () => { wantShot = true; }; b.append(sh);
    b.append(el('h3', null, `Gallery (${photos.length})`));
    if (!photos.length) b.append(el('p', 'note', 'No photos yet. Tap the shutter!'));
    const gal = el('div', 'gal');
    photos.forEach((p, i) => { const im = el('img'); im.src = p; im.alt = `Photo ${i + 1}`; im.onclick = () => showPhoto(i); gal.append(im); });
    b.append(gal);
  }},
  steuerung: {title: 'Controls', render(b) {
    const row = (keys, text) => { const r = el('div', 'keyrow'), k = el('span', 'k'); keys.forEach(x => k.append(el('kbd', null, x))); r.append(k, el('span', null, text)); b.append(r); };
    b.append(el('h3', null, 'Keyboard'));
    row(['W', 'A', 'S', 'D'], 'walk (or arrow keys)'); row(['⇧'], 'run'); row(['Space'], 'jump'); row(['E'], 'wave, ring the bell on the bike');
    row(['F'], 'talk, sit down, water, stoke the fire, pick music, climb …'); row(['P'], 'phone in and out'); row(['K'], 'map'); row(['M'], 'sound on or off'); row(['Space'], 'in the water: swim up'); row(['⇧'], 'in the water: dive down');
    row(['T'], 'time-lapse: a day in a minute'); row(['R'], 'rain or snow on or off'); row(['Wheel'], 'zoom');
    b.append(el('h3', null, 'Phone and tablet'));
    row(['Joystick'], 'bottom left to walk, pull all the way to run'); row(['Jump!'], 'jump'); row(['Wave'], 'wave or ring'); row(['Go!'], 'appears when you can do something');
    b.append(el('h3', null, 'Good to know'));
    b.append(el('p', null, 'The doormat at the front leads outside. The spiral staircase at the back right goes up to the hobby room, and you know the password.'));
    b.append(el('p', null, 'Pick your music at the record player at the front right.'));
    b.append(el('p', null, 'Outside: feed the ducks at the pond, pet Mochi and Biscuit, find Biscuit\'s bone, fetch hay for the cows in the barn and collect eggs at the chicken coop.'));
    b.append(el('p', null, 'At the Alpenglow wine bar Rosa serves drinks and food. Sit down and enjoy, or press F for a sip. The biplane at the airfield takes you on a scenic round.'));
    b.append(el('p', null, 'In winter the pond freezes over. Go sliding!'));
    b.append(el('p', null, 'Behind the summit is the Mountain Museum: travel photos, a giant aquarium, a globe, a photo booth and the guestbook. Twelve treasures are hidden in the world, bring them to Professor Pfiff.'));
    b.append(el('p', null, 'The biplane flies you to Hamburg and to Raja Ampat. Watch out for the seagulls when you eat a fish roll!'));
    b.append(el('p', null, 'In Raja Ampat, wade into the sea to swim. Shift (or the Wave button) dives down, Space (or Jump!) swims up. Yosi keeps your dive log.'));
    b.append(el('p', null, 'A hint appears at the bottom whenever you can interact with something.'));
  }}
};
function showPhoto(i) {
  phTitle.textContent = `Photo ${i + 1}`; phBody.innerHTML = '';
  const im = el('img', 'big'); im.src = photos[i]; im.alt = `Photo ${i + 1}`; phBody.append(im);
  const r = el('div', 'row'), bk = el('button', 'mini', 'Back to camera'), del = el('button', 'mini', 'Delete');
  bk.onclick = () => openApp('kamera'); del.onclick = () => { photos.splice(i, 1); openApp('kamera'); }; r.append(bk, del); phBody.append(r);
}
function openApp(id) {
  curApp = id; phTitle.textContent = APPS[id].title; const keep = phBody.scrollTop; phBody.innerHTML = ''; APPS[id].render(phBody);
  phHome.hidden = true; phApp.hidden = false; phHomeBtn.classList.add('dark'); phBody.scrollTop = APPS[id].live ? keep : 0;
}
phoneEl.querySelectorAll('.app').forEach(b => b.addEventListener('click', () => { openApp(b.dataset.app); $('#phBack').focus(); }));
$('#phBack').addEventListener('click', goHome);
phHomeBtn.addEventListener('click', goHome);
phoneEl.addEventListener('click', e => { if (e.target === phoneEl) closePhone(); });
phoneEl.addEventListener('keydown', e => { e.stopPropagation(); const typing = /INPUT|TEXTAREA/.test(e.target.tagName); if (e.key === 'Escape' || (!typing && e.code === 'KeyP')) closePhone(); });
phoneB.addEventListener('click', e => { e.stopPropagation(); start(); if (phoneOpen) closePhone(); else openPhone(); });
function takeShot() {
  try { photos.unshift(renderer.domElement.toDataURL('image/jpeg', 0.85)); if (photos.length > 12) photos.pop(); } catch (e) {}
  const scr = phoneEl.querySelector('.screen'); scr.classList.remove('flash'); void scr.offsetWidth; scr.classList.add('flash');
  if (actx) { noiseHit(actx.currentTime, 'highpass', 2500, 0.7, 0.12, 0.05, bus.fx); noiseHit(actx.currentTime + 0.09, 'highpass', 2000, 0.7, 0.08, 0.05, bus.fx); }
  if (curApp === 'kamera') openApp('kamera');
}

/* ---------- Playlist am Plattenspieler ---------- */
const plistEl = $('#plist'), plBody = $('#plBody'), plStop = $('#plStop');
let plistOpen = false;
function renderPlaylist() {
  plBody.innerHTML = '';
  TRACKS.forEach((tr, i) => {
    const b = el('button', 'trk'); b.setAttribute('aria-pressed', musicOn && track === i);
    const txt = el('span'); txt.append(el('b', null, tr.name), el('small', null, `${tr.mood} · ${tr.bpm} BPM`));
    b.append(el('span', 'vinyl'), txt); b.onclick = () => selectTrack(i); plBody.append(b);
  });
  plStop.textContent = musicOn ? 'Stop' : 'Play';
}
function selectTrack(i) { audioInit(); track = i; step = 0; musicOn = true; renderPlaylist(); toast(`Now playing: ${TRACKS[i].name}`); }
function openPlaylist() { if (plistOpen) return; plistOpen = true; for (const k in K) K[k] = false; renderPlaylist(); plistEl.hidden = false; const cur = plBody.querySelector('[aria-pressed=true]'); (cur || $('#plClose')).focus(); }
function closePlaylist() { if (!plistOpen) return; plistOpen = false; plistEl.hidden = true; host.focus(); }
$('#plClose').addEventListener('click', closePlaylist);
plStop.addEventListener('click', () => { audioInit(); musicOn = !musicOn; renderPlaylist(); });
$('#plNext').addEventListener('click', () => selectTrack((track + 1) % TRACKS.length));
plistEl.addEventListener('click', e => { if (e.target === plistEl) closePlaylist(); });
plistEl.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') closePlaylist(); });
