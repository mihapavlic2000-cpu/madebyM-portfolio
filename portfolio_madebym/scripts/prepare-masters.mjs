// Izvorni plakati (PNG/JPG, ~3 MB, git-ignored v Slike/) → WebP "masters" v
// src/assets/work/. Astro iz njih ob gradnji izpelje AVIF/WebP v vseh širinah.
//
// Zakaj je ta korak ločen od gradnje: izvorniki so javno nevidni (gate je
// .gitignore v korenu delovnega prostora), zato jih Vercel ob gradnji nima.
// Masters so v repozitoriju; izvorniki ostanejo samo na Mihinem disku.
//
// Uporaba:
//   npm run masters                  pretvori vse, ki še ne obstajajo
//   npm run masters -- --force       prepiše tudi obstoječe
//   npm run masters -- kosi leclerc  samo našteti slugi
//
// Parametri so izmerjeni na plakatih z zrnatostjo: q92 drži zrno brez
// blokastih artefaktov v sencah, q85 je že pustil pasove v gradientih.

import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SLIKE = path.join(ROOT, 'Slike');
const OUT = path.join(ROOT, 'src', 'assets', 'work');

const WIDTH = 1080; // plakati so 1080 × 1350 (4:5) ali 1080 × 1920 (9:16); višja ločljivost se ne uporabi nikjer
const QUALITY = 92;

// slug → izvorna datoteka relativno na Slike/.
// Slug je ime datoteke in ključ vnosa v src/content/work/ (ali galerije v
// src/content/cases/). Izvorniki so od 3. 12. 2026 v Mihini ureditvi map pod
// album/ (git jih ignorira). Pokončni 9:16 izvorniki (kozelj matchday) se NE
// obrezujejo: vnos nosi `format: story` in mreža jih pokaže cele.
const CW = 'album/client-work/client work/';
const DP = 'album/demo-projects/narejeni koncepti/';
const MC = 'album/man-city-rebrand/MAN CITY SOCIAL MEDIA REBRAND/';

export const MASTERS = {
  // — naročila (vrstni red: Miha, 4. 12. 2026) —
  'kozelj-olimpija-celje': CW + 'kozelj matchday.png',
  // 9:16 izvirnik (`format: story`): Miha 4. 12. 2026 ga je želel v študiji
  // in v mreži. 4:5 različica s sivima kopijama ob straneh ostane SAMO v
  // pahljači na vrhu domače strani (heroImage v vnosu), da se ta ne spremeni.
  'cuber-bravo-celje': CW + 'cuber glavna1.png',
  'cuber-bravo-celje-4x5': 'album/client-work/hero/cuber glavna1 4x5.png',
  'kosi': CW + 'kosi.png',
  'kozelj-triglav-olimpija': CW + 'kozelj olimpija 2.png',
  'cuber-celje-maribor': CW + 'cuber glavna.png',
  'arsenal-watermark': CW + 'arsenal watermark.png',
  'saka-watermark': CW + 'saka watermark.png',
  'derbi-do-minho-noc': CW + 'derbi night.png',
  'derbi-do-minho': CW + 'derbi bright.png',

  // — lastni koncepti —
  'endrick': DP + 'endrick.png',
  'bellingham': DP + 'belingham.png',
  'leclerc': DP + 'leclerc.png',
  'ekitike-psg-liverpool': DP + 'ekitikike pt22.jpg',
  'liverpool-atletico': DP + 'van dijk matchday.png',
  'verstappen': DP + '1leclerc2.png',
  'haaland-ribic': DP + 'haaland fisherman.png',
  'el-clasico': DP + 'barca rm final.png',
  'japonska': DP + 'japan.png',
  'mbappe': DP + 'mbappe.png',
  'brazilija': DP + 'brazil.png',
  'norris': DP + 'norris.png',
  'saliba': DP + 'saliba.png',
  'vn-kitajske': DP + 'chinese grand prix7.png',
  'yildiz': DP + 'yildiz.png',
  'ucilnica': DP + 'teacher.png',
  'psg-roma': DP + 'psgvsroma.png',
  'cherki': DP + 'cherki.png',
  'de-jong': DP + 'frenkie.png',
  'doku': DP + 'doku.png',
  'ronaldinho': DP + 'ronaldinho.png',
  'belgija-spanija': DP + 'belgium.png',
  'garnacho': DP + 'garmacho.png',
  'depay': DP + 'depay.png',
  'anglija-francija': DP + 'england.png',
  'estevao': DP + 'estevao.png',
  'dybala': DP + 'dybala.png',
  'italija-francija': DP + 'italy.png',
  'balde': DP + 'balde.png',
  'man-utd-tretji-dres': DP + 'man utd.png',
  'nico-paz': DP + 'nico paz5.png',
  'ronaldo': DP + 'ron.png',
  'pogba': DP + 'pogba.png',
  'francija-spanija': DP + 'france.png',
  'enzo-fernandez': DP + 'enzo.png',
  'psg-slovan': DP + 'psg vs slovan 3.png',
  'gabriel-jesus': DP + 'gabriel jesus.png',
  'lamine-yamal-lovec': DP + 'lakine hunter.png',
  'madueke': DP + 'madueke.png',
  'messi': DP + 'messi.png',
  'ngumoha': DP + 'ngumoha2.png',
  'psg-pariz': DP + 'psg.png',
  'raphinha': DP + 'raphinha.png',
  'palmeiras': DP + 'rio.png',
  'real-madrid-psv': DP + 'rm finmal.png',
  'tottenham-dres': DP + 'spurs 1.png',
  'tottenham-dres-detajl': DP + 'spurs 3.png',
  'barcelona-crno-belo': DP + 'lamie lewa.png',
  'arsenal-gostujoci-dres': DP + 'arsenal new kit.png',
  'bruno-fernandes': DP + 'bruno.png',
  // Miha je naložil 4. 12. 2026; na domači strani namesto El Clásica.
  'spanija-anglija': DP + 'spain_vs_england.png',
  'nico-williams': DP + 'fre.png',

  // — Man City Social Media Rebrand (neuradni koncept; študija primera) —
  // Brez različic GOAL2/3 in STARTIN 11 - 2…8: iste predloge z drugim igralcem.
  'man-city-naslovnica': MC + 'COVER.png',
  'man-city-barve': MC + 'COLORS.png',
  'man-city-pisave': MC + 'FONT USE.png',
  'man-city-razpored': MC + 'FIXTURE.png',
  'man-city-matchday': MC + 'MATCHDAY-MAN CITY.png',
  'man-city-postava': MC + 'STARTIN 11.png',
  'man-city-gol': MC + 'GOAL.png',
  'man-city-igralec-tekme': MC + 'NEW SIGNING.png',
  'man-city-menjava': MC + 'SUBS.png',
  'man-city-koncni-izid': MC + 'FULL TIME.png',
};

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter((a) => !a.startsWith('--'));
const slugs = only.length ? only : Object.keys(MASTERS);

await mkdir(OUT, { recursive: true });

let made = 0;
let skipped = 0;
let missing = 0;
const rows = [];

for (const slug of slugs) {
  const rel = MASTERS[slug];
  if (!rel) {
    console.error(`✘ ${slug}: ni v MASTERS`);
    missing++;
    continue;
  }
  const src = path.join(SLIKE, rel);
  const dest = path.join(OUT, `${slug}.webp`);
  if (!existsSync(src)) {
    console.error(`✘ ${slug}: izvornik manjka (${rel})`);
    missing++;
    continue;
  }
  if (existsSync(dest) && !force) {
    skipped++;
    continue;
  }
  const meta = await sharp(src).metadata();
  await sharp(src)
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
    .toFile(dest);
  const out = await sharp(dest).metadata();
  const kb = Math.round((await stat(dest)).size / 1024);
  rows.push(`${slug.padEnd(26)} ${meta.width}×${meta.height} → ${out.width}×${out.height}  ${String(kb).padStart(4)} KB`);
  made++;
}

rows.forEach((r) => console.log(r));
console.log(`\nustvarjeno ${made} · preskočeno ${skipped} (že obstaja) · manjka ${missing}`);
if (missing) process.exitCode = 1;
