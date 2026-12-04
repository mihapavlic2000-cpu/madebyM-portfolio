#!/usr/bin/env node
/**
 * Po gradnji preveri, da CSP v vercel.json res pokriva to, kar je v dist/.
 *
 * Zakaj obstaja: zastarela zgoščena vrednost vgrajene skripte NE javi napake.
 * Brskalnik skripto tiho zavrne, `html.js` se nikoli ne nastavi in stran izgleda
 * kot da nima JavaScripta. Isto velja za vgrajen slog ali rokovalnik dogodkov:
 * CSP ju utiša brez opozila v gradnji. Ta skripta ta tri tiha odpovedovanja
 * spremeni v glasen neuspeh gradnje.
 *
 * Preveri za vsako dist/**.html:
 *   1. vsaka vgrajena izvršljiva skripta ima SHA-256 v script-src (in obratno:
 *      zgoščena vrednost brez skripte pomeni, da sta se razšla),
 *   2. ni vgrajenih <style> blokov, atributov style="", rokovalnikov on*="" in
 *      povezav javascript:,
 *   3. skripte, slogi, slike in okvirji nimajo tujega izvora, obrazec pa kaže
 *      samo na izvor iz form-action.
 *
 * Teče kot del `npm run build`. Ne nadomešča meritve v brskalniku (0 kršitev
 * CSP, fetch na formspree.io mora oditi, tuj izvor mora pasti): glej CLAUDE.md.
 */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const errors = [];
const fail = (msg) => errors.push(msg);

// ── CSP iz vercel.json ─────────────────────────────────────────────────────
const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
const rule = (config.headers ?? []).find((h) => h.source === '/(.*)');
const csp = rule?.headers.find((h) => h.key.toLowerCase() === 'content-security-policy');
if (!csp) {
  console.error('✘ vercel.json nima glave Content-Security-Policy za /(.*)');
  process.exit(1);
}

const directives = Object.fromEntries(
  csp.value
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const [name, ...values] = d.split(/\s+/);
      return [name, values];
    }),
);
const allowedHashes = new Set(
  (directives['script-src'] ?? []).filter((v) => /^'sha256-/.test(v)).map((v) => v.slice(8, -1)),
);
const formOrigins = directives['form-action'] ?? [];

// ── Pregled dist/ ──────────────────────────────────────────────────────────
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
}

let files;
try {
  files = htmlFiles(dist);
} catch {
  console.error('✘ dist/ ne obstaja. Najprej `astro build`.');
  process.exit(1);
}

const seenHashes = new Map(); // hash → v katerih datotekah
let inlineCount = 0;
const isExternal = (url) => /^(https?:)?\/\//i.test(url);

for (const file of files) {
  const rel = relative(root, file).replaceAll('\\', '/');
  const raw = readFileSync(file, 'utf8');
  const noComments = raw.replace(/<!--[\s\S]*?-->/g, '');

  // 1) Skripte
  for (const m of noComments.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const body = m[2];
    const src = attrs.match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i)?.[1];
    if (src) {
      if (isExternal(src)) fail(`${rel}: skripta s tujega izvora (${src})`);
      continue;
    }
    const type = attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1]?.toLowerCase();
    const executable = !type || type === 'module' || type === 'text/javascript' || type === 'application/javascript';
    if (!executable) continue; // npr. application/ld+json: podatki, ne koda
    inlineCount++;
    const hash = createHash('sha256').update(body, 'utf8').digest('base64');
    seenHashes.set(hash, [...(seenHashes.get(hash) ?? []), rel]);
    if (!allowedHashes.has(hash)) {
      fail(`${rel}: vgrajena skripta nima zgoščene vrednosti v script-src → dodaj 'sha256-${hash}'`);
    }
  }

  // Od tu naprej skripte ne štejejo (njihovo besedilo lahko vsebuje oznake).
  const markup = noComments.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script></script>');

  // 2) Vgrajeno, kar style-src / script-src utišata
  if (/<style\b/i.test(markup)) fail(`${rel}: vgrajen <style> blok (style-src 'self' ga zavrne)`);
  if (/<[a-z][^>]*\sstyle\s*=/i.test(markup)) fail(`${rel}: atribut style="" (style-src 'self' ga zavrne)`);
  if (/<[a-z][^>]*\son[a-z]+\s*=/i.test(markup)) fail(`${rel}: rokovalnik on*="" (script-src ga zavrne)`);
  if (/\b(?:href|src|action)\s*=\s*["']\s*javascript:/i.test(markup)) fail(`${rel}: povezava javascript:`);

  // 3) Izvori
  for (const m of markup.matchAll(/<link\b[^>]*>/gi)) {
    const href = m[0].match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
    const rel2 = m[0].match(/\brel\s*=\s*["']([^"']+)["']/i)?.[1] ?? '';
    if (href && isExternal(href) && !/canonical|alternate/i.test(rel2)) {
      fail(`${rel}: <link rel="${rel2}"> s tujega izvora (${href})`);
    }
  }
  for (const m of markup.matchAll(/<(img|source|iframe|video|audio|embed|object)\b[^>]*>/gi)) {
    const url = m[0].match(/\b(?:src|srcset|data)\s*=\s*["']([^"']+)["']/i)?.[1];
    if (url && /(^|,\s*)(https?:)?\/\//i.test(url)) fail(`${rel}: <${m[1]}> s tujega izvora (${url})`);
  }
  for (const m of markup.matchAll(/<form\b[^>]*>/gi)) {
    const action = m[0].match(/\baction\s*=\s*["']([^"']+)["']/i)?.[1];
    if (action && isExternal(action) && !formOrigins.some((o) => action.startsWith(o))) {
      fail(`${rel}: obrazec kaže na ${action}, form-action dovoljuje samo ${formOrigins.join(' ') || 'nič'}`);
    }
  }
}

// Obratna smer: zgoščena vrednost brez skripte je zastarela (ali pa je skripta izginila).
for (const h of allowedHashes) {
  if (!seenHashes.has(h)) fail(`vercel.json: 'sha256-${h}' ne ustreza nobeni vgrajeni skripti (zastarela?)`);
}

// ── Izpis ──────────────────────────────────────────────────────────────────
console.log(
  `CSP: ${files.length} strani, ${inlineCount} vgrajenih skript, ${allowedHashes.size} zgoščenih vrednosti v vercel.json.`,
);
if (errors.length) {
  console.error('\n' + errors.map((e) => `✘ ${e}`).join('\n'));
  console.error(`\n${errors.length} napak. Objava s tem CSP bi tiho zlomila stran.`);
  process.exit(1);
}
console.log('✔ CSP se ujema z izdelkom.');
