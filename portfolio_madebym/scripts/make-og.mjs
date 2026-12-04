// Slike za deljenje (og:image, 1200 × 630) → public/og/*.jpg
//
// Zakaj Chrome in ne sharp: naslovi so v Big Shoulders Display, ki ni
// sistemska pisava; sharp (librsvg) bi jih tiho izrisal v nadomestni pisavi.
// Chrome brez glave izriše HTML z isto pisavo kot stran. Rezultat je
// commitan, zato gradnja na Vercelu ne potrebuje ne Chroma ne te skripte.
//
// Slike so JEZIKOVNO NEVTRALNE (znak, domena, imena, plakati): ista slika
// služi slovenski in angleški strani, naslov in opis pa prideta iz og:title
// in og:description v jeziku strani. Opis slike (og:image:alt) je v sl.ts in en.ts.
//
// Plakati so celi, brez obreza, prekritja ali filtra (pravilo strani).
//
//   node scripts/make-og.mjs            vse slike
//   node scripts/make-og.mjs home work  samo naštete
//
// Chrome: privzeta pot v Windows ali spremenljivka CHROME.

import sharp from 'sharp';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'og');
const W = 1200;
const H = 630;

const CHROME =
  process.env.CHROME ??
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(
    existsSync,
  );
if (!CHROME) {
  console.error('✘ Chrome ni najden. Nastavi CHROME=<pot do chrome.exe>.');
  process.exit(1);
}

const url = (rel) => pathToFileURL(path.join(ROOT, rel)).href;
const work = (slug) => url(`src/assets/work/${slug}.webp`);
const web = (name) => url(`src/assets/web/${name}.webp`);
const FONTS = 'node_modules/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-';
const BARLOW = 'node_modules/@fontsource/barlow/files/barlow-';

// Isti znak kot src/components/Logo.astro.
const LOGO =
  '<svg class="logo" viewBox="301 363 412 367" fill="currentColor" aria-hidden="true"><path d="M301.3 729.5 415.3 363.5 507 655 598.6 363.75 712.6 729.5Z"/></svg>';
const mark = (size) => `<p class="mark" style="font-size:${size}px">${LOGO}<span>madeby<b>M</b></span></p>`;
const DOMAIN = '<p class="domain">madebymstudio.com</p>';

const css = `
@font-face { font-family: BS; font-weight: 100 900; src: url('${url(FONTS + 'latin-wght-normal.woff2')}'); unicode-range: U+0000-00FF, U+2000-206F, U+20AC; }
@font-face { font-family: BS; font-weight: 100 900; src: url('${url(FONTS + 'latin-ext-wght-normal.woff2')}'); unicode-range: U+0100-02BA; }
@font-face { font-family: Barlow; font-weight: 500; src: url('${url(BARLOW + 'latin-500-normal.woff2')}'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #0a0a0a; color: #f5f5f5; }
body { position: relative; font-family: Barlow, sans-serif; }
.mark { display: flex; align-items: center; gap: 0.3em; font: 700 64px/1 BS; letter-spacing: 0.01em; }
.mark b { font-weight: 900; }
.logo { height: 0.8em; width: auto; }
.domain { font: 500 22px/1 Barlow; color: #a3a3a3; letter-spacing: 0.02em; }
.poster { position: absolute; display: block; outline: 1px solid #262626; box-shadow: 0 20px 40px rgb(0 0 0 / 0.55); }
.title { font: 900 76px/0.95 BS; text-transform: uppercase; letter-spacing: 0.005em; }
.sub { font: 500 22px/1.2 Barlow; color: #a3a3a3; margin-top: 18px; }
`;

// Pahljača kot na domači strani (Hero.astro): vrtišče 2,4 širine pod središčem
// karte, kot 10°. Obseg je ±1,02 w v širino in 1,42 w v višino.
function fan(slugs, w, cx, top) {
  const [l, c, r] = slugs;
  const card = (slug, a, z) =>
    `<img class="poster" src="${work(slug)}" style="width:${w}px;height:${w * 1.25}px;left:${cx - w / 2}px;top:${top + w * 0.04}px;transform-origin:50% calc(50% + ${w * 2.4}px);transform:rotate(${a}deg);z-index:${z}">`;
  return card(l, -10, 1) + card(r, 10, 2) + card(c, 0, 3);
}

// Plakati v vrsti, vsak v svojem razmerju (9:16 ostane 9:16), skupna višina h.
function row(items, h, right, top, gap = 24) {
  let x = right;
  return items
    .slice()
    .reverse()
    .map(({ src, ratio }) => {
      const w = Math.round(h / ratio);
      x -= w;
      const html = `<img class="poster" src="${src}" style="width:${w}px;height:${h}px;left:${x}px;top:${top}px">`;
      x -= gap;
      return html;
    })
    .join('');
}

const P = 1350 / 1080; // 4:5
const S = 1920 / 1080; // 9:16

// size: velikost naslova; naj se najdaljša beseda prilega stolpcu levo od plakatov.
const caseCard = (title, sub, posters, h, size = 76) => `
  <div style="position:absolute;left:64px;top:64px;width:${W - 64 - 64 - posters.reduce((s, p) => s + Math.round(h / p.ratio) + 24, 0)}px">
    <h1 class="title" style="font-size:${size}px">${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}
  </div>
  <div style="position:absolute;left:64px;bottom:64px;display:grid;gap:14px">${mark(40)}${DOMAIN}</div>
  ${row(posters, h, W - 64, (H - h) / 2)}`;

const CARDS = {
  home: `
    <div style="position:absolute;left:64px;top:0;bottom:0;display:grid;align-content:center;gap:22px">
      ${mark(80)}${DOMAIN}
    </div>
    ${fan(['cuber-bravo-celje-4x5', 'kosi', 'kozelj-triglav-olimpija'], 330, W - 56 - 337, (H - 330 * 1.42) / 2)}`,

  work: `
    ${row(
      ['arsenal-watermark', 'saka-watermark', 'italija-francija'].map((s) => ({ src: work(s), ratio: P })),
      420,
      W - 72,
      48,
    )}
    <div style="position:absolute;left:72px;right:72px;bottom:56px;display:flex;align-items:flex-end;justify-content:space-between">
      ${mark(48)}${DOMAIN}
    </div>`,

  websites: `
    <div style="position:absolute;left:64px;top:0;bottom:0;display:grid;align-content:center;gap:22px">
      ${mark(80)}${DOMAIN}
    </div>
    <img class="poster" src="${web('demo-bistro-desktop')}" style="width:640px;height:400px;right:96px;top:96px">
    <img class="poster" src="${web('demo-bistro-mobile')}" style="width:176px;height:381px;right:56px;top:200px;z-index:2;outline:6px solid #1a1a1a">`,

  'case-kozelj': caseCard(
    'Lovro Koželj',
    '',
    [
      { src: work('kozelj-olimpija-celje'), ratio: S },
      { src: work('kozelj-triglav-olimpija'), ratio: P },
    ],
    502,
  ),
  'case-cuber': caseCard(
    'Žiga Cuber Potočnik',
    '',
    [
      { src: work('cuber-bravo-celje'), ratio: S },
      { src: work('cuber-celje-maribor'), ratio: P },
    ],
    502,
  ),
  // Naslovnica sama nosi oznako »Unofficial concept«; ista oznaka je tu, da
  // slika zunaj strani ne izgleda kot delo za klub.
  'case-man-city': caseCard(
    'Manchester City',
    'Unofficial concept',
    [
      { src: work('man-city-naslovnica'), ratio: P },
      { src: work('man-city-gol'), ratio: P },
    ],
    440,
    60,
  ),
};

const only = process.argv.slice(2);
const names = only.length ? only : Object.keys(CARDS);
await mkdir(OUT, { recursive: true });
const tmp = await mkdtemp(path.join(tmpdir(), 'madebym-og-'));

try {
  for (const name of names) {
    if (!CARDS[name]) throw new Error(`ni kartice »${name}«`);
    const html = path.join(tmp, `${name}.html`);
    const png = path.join(tmp, `${name}.png`);
    await writeFile(html, `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${CARDS[name]}</body>`);
    // Lasten profil: brez njega se Chrome priključi že odprtemu brskalniku.
    const r = spawnSync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        `--user-data-dir=${path.join(tmp, 'profile')}`,
        '--allow-file-access-from-files',
        '--virtual-time-budget=4000',
        `--window-size=${W},${H}`,
        `--screenshot=${png}`,
        pathToFileURL(html).href,
      ],
      { encoding: 'utf8', timeout: 60000 },
    );
    if (!existsSync(png)) throw new Error(`Chrome ni izrisal ${name}: ${r.stderr}`);
    const meta = await sharp(png).metadata();
    if (meta.width !== W || meta.height !== H) throw new Error(`${name}: ${meta.width}×${meta.height}, pričakovano ${W}×${H}`);
    const dest = path.join(OUT, `${name}.jpg`);
    await sharp(await readFile(png)).jpeg({ quality: 84, mozjpeg: true }).toFile(dest);
    const kb = Math.round((await readFile(dest)).length / 1024);
    console.log(`${name.padEnd(14)} ${W}×${H}  ${kb} KB`);
  }
} finally {
  await rm(tmp, { recursive: true, force: true });
}
