#!/usr/bin/env node
/**
 * Streže dist/ z ISTIMI glavami in preusmeritvami kot Vercel, da CSP izmeriš
 * lokalno, ne šele po objavi. `astro preview` glav iz vercel.json ne zna.
 *
 *   npm run build
 *   node scripts/preview-headers.mjs            → http://localhost:5502
 *   PORT=5600 node scripts/preview-headers.mjs
 *   CSP="default-src 'none'; script-src 'none'" node scripts/preview-headers.mjs
 *       → strež s PODMENJENIM CSP (npr. test strani brez JavaScripta)
 *
 * Posnema Vercelov VRSTNI RED, ne le pravil: (1) cleanUrls, če je vklopljen,
 * (2) trailingSlash false (/foo/ → 308 /foo), (3) `redirects` po vrsti,
 * (4) obstoječa datoteka, (5) `rewrites`, (6) 404.html s statusom 404.
 * Glave iz vercel.json veljajo po prvotnem naslovu zahteve.
 *
 * Vrstni red je bistven: prejšnja različica je uporabila `redirects` PRED
 * cleanUrls, Vercel pa obratno. Lokalno je bil /client-work.html zato en skok,
 * na živi strani dva (308 /client-work → 308 /en/work), in razlika se ni
 * videla, dokler ni bila izmerjena s `curl -sIL` na objavi (5. 12. 2026).
 * Zato vercel.json od tedaj nima cleanUrls: čiste naslove dela zadnja
 * preusmeritev (/foo.html → /foo) in prepis /foo → /foo.html, posebni stari
 * naslovi pa stojijo PRED njima in pridejo do cilja v enem skoku.
 *
 * Samo za razvoj: HTML in vse brez lastnega Cache-Control dobi `no-store`, da
 * ne meriš prejšnje različice (CLAUDE.md: predpomnilnik je lagal že dvakrat).
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const port = Number(process.env.PORT ?? 5502);
const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// vercel.json `source` uporablja path-to-regexp. Tu je podprto, kar vercel.json
// res uporablja: skupine `(.*)`, imenovani parametri `:ime` in `:ime(vzorec)`
// ter ubežani znaki (`\.`). Skupine se izrežejo PRED ubežanjem posebnih znakov:
// v obratnem vrstnem redu je ubežanje naredilo iz (.*) vzorec (\.*) in glave
// so veljale samo za / (izmerjeno 4. 12. 2026: /zasebnost in /delo sta bila v
// predogledu brez CSP).
function closingParen(src, i) {
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    if (src[j] === '\\') j++;
    else if (src[j] === '(') depth++;
    else if (src[j] === ')' && --depth === 0) return j;
  }
  throw new Error(`vercel.json: nezaprt oklepaj v ${src}`);
}
function sourceToRegExp(src) {
  let re = '';
  for (let i = 0; i < src.length; ) {
    const ch = src[i];
    if (ch === '\\') {
      re += src.slice(i, i + 2);
      i += 2;
    } else if (ch === ':' && /\w/.test(src[i + 1] ?? '')) {
      const name = /^\w+/.exec(src.slice(i + 1))[0];
      i += 1 + name.length;
      let pattern = '[^/]+';
      if (src[i] === '(') {
        const end = closingParen(src, i);
        pattern = src.slice(i + 1, end);
        i = end + 1;
      }
      re += `(?<${name}>${pattern})`;
    } else if (ch === '(') {
      const end = closingParen(src, i);
      re += src.slice(i, end + 1);
      i = end + 1;
    } else {
      re += ch.replace(/[.+*?^${}|[\]]/g, '\\$&');
      i++;
    }
  }
  return new RegExp(`^${re}$`);
}
// `:ime` v cilju dobi vrednost istoimenskega parametra iz vira.
const fillDest = (dest, groups = {}) => dest.replace(/:(\w+)/g, (m, n) => (n in groups ? groups[n] : m));

const rules = (config.headers ?? []).map((h) => ({ re: sourceToRegExp(h.source), headers: h.headers }));
const redirects = (config.redirects ?? []).map((r) => ({ ...r, re: sourceToRegExp(r.source) }));
const rewrites = (config.rewrites ?? []).map((r) => ({ ...r, re: sourceToRegExp(r.source) }));

const exists = async (p) => {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
};

function headersFor(pathname) {
  const out = {};
  for (const r of rules) {
    if (!r.re.test(pathname)) continue;
    for (const { key, value } of r.headers) {
      out[key] = key.toLowerCase() === 'content-security-policy' && process.env.CSP ? process.env.CSP : value;
    }
  }
  if (!out['Cache-Control']) out['Cache-Control'] = 'no-store';
  return out;
}

// Datotečni sistem: točna datoteka, / → index.html, mapa → njen index.html.
// `foo` → `foo.html` samo, kadar je vklopljen cleanUrls (sicer to dela prepis).
async function resolve(pathname) {
  const safe = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, '');
  const base = join(dist, safe);
  if (base !== dist && !base.startsWith(dist + sep)) return null; // ubežanje iz dist/
  if (safe === '') return join(dist, 'index.html');
  if (await exists(base)) return base;
  if (config.cleanUrls && (await exists(base + '.html'))) return base + '.html';
  if (await exists(join(base, 'index.html'))) return join(base, 'index.html');
  return null;
}

const redirectTo = (res, status, location, pathname) => {
  res.writeHead(status, { Location: location, ...headersFor(pathname) });
  res.end();
};

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const { pathname } = url;

  // (1) cleanUrls: Vercelova preusmeritev /foo.html → /foo pride PRED `redirects`.
  if (config.cleanUrls && /(^|\/)index(\.html)?\/?$|\.html\/?$/.test(pathname)) {
    const clean = pathname.replace(/(^|\/)index(\.html)?\/?$/, '$1').replace(/\.html\/?$/, '').replace(/(.)\/$/, '$1') || '/';
    return redirectTo(res, 308, clean + url.search, pathname);
  }
  // (2) trailingSlash: false
  if (config.trailingSlash === false && pathname.length > 1 && pathname.endsWith('/')) {
    return redirectTo(res, 308, pathname.replace(/\/+$/, '') + url.search, pathname);
  }
  // (3) `redirects` po vrsti, prvi zadetek zmaga; permanent → 308, kot Vercel.
  for (const r of redirects) {
    const m = r.re.exec(pathname);
    if (m) return redirectTo(res, r.permanent === false ? 307 : 308, fillDest(r.destination, m.groups) + url.search, pathname);
  }

  // (4) obstoječa datoteka, (5) `rewrites` (šele, ko datoteke ni)
  let file = await resolve(pathname);
  for (const r of file ? [] : rewrites) {
    const m = r.re.exec(pathname);
    if (!m) continue;
    file = await resolve(fillDest(r.destination, m.groups));
    break;
  }
  if (!file) {
    const notFound = join(dist, '404.html');
    res.writeHead(404, { 'Content-Type': MIME['.html'], ...headersFor(pathname) });
    return res.end((await exists(notFound)) ? await readFile(notFound) : 'Not found');
  }

  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream', ...headersFor(pathname) });
  res.end(await readFile(file));
}).listen(port, () => {
  console.log(`dist/ z glavami iz vercel.json: http://localhost:${port}`);
  if (process.env.CSP) console.log(`CSP PODMENJEN: ${process.env.CSP}`);
});
