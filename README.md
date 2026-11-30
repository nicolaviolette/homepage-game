# My Mountain Hut

An interactive 3D personal website in a cozy little-world style: a mountain hut with a village, a pond, a barn, a wine bar and an airfield. A biplane flies you to Hamburg (harbour, museum, a flat in the Elbblick Tower) and to Raja Ampat (jungle island, diving, stilt house, volcano and temple).

**Live:** https://nicolaviolette.github.io/homepage-game/

## How it is built
- `index.html` is the finished page. It is built from the parts in `src/`.
- After changing anything in `src/`, run `sh build.sh` to rebuild `index.html`.
- `vendor/three.min.js` is three.js r128 (MIT license). `fonts/` holds Fredoka and Nunito (SIL Open Font License). Both are stored here, so the page loads nothing from other servers.

## Things to fill in (in `src/`)
| What | Where |
|---|---|
| YouTube video for the TV | `VIDEO_ID` in `b_core.js` |
| CV as PDF | put `cv.pdf` next to `index.html`, set `CV_PDF` in `h_phone.js` |
| Email and contact form (e.g. Formspree) | `CONTACT_EMAIL`, `CONTACT_ENDPOINT` in `h_phone.js` |
| Legal notice and privacy policy | `impressum` and `datenschutz` in `h_phone.js` |
| Travel photos | `TRAVEL` in `k1_museum.js` (`src` per photo, images in a `photos/` folder) |

The guestbook needs a small online database. It runs in the Claude preview, but not on GitHub Pages yet.
