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
 * Posnema: cleanUrls (/foo → foo.html, /foo.html → 308 /foo), trailingSlash
 * false (/foo/ → 308 /foo), 404.html s statusom 404 in glave iz vercel.json.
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

// vercel.json `source` uporablja path-to-regexp; za /(.*) in /_astro/(.*) zadošča to.
// (.*) se loči PRED ubežanjem posebnih znakov: v obratnem vrstnem redu je
// ubežanje naredilo iz (.*) vzorec (\.*) in glave so veljale samo za /
// (izmerjeno 4. 12. 2026: /zasebnost in /delo sta bila v predogledu brez CSP).
const sourceToRegExp = (src) =>
  new RegExp(
    '^' +
      src
        .split('(.*)')
        .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
        .join('(.*)') +
      '$',
  );
const rules = (config.headers ?? []).map((h) => ({ re: sourceToRegExp(h.source), headers: h.headers }));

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

async function resolve(pathname) {
  const safe = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, '');
  const base = join(dist, safe);
  if (base !== dist && !base.startsWith(dist + sep)) return null; // ubežanje iz dist/
  if (safe === '') return join(dist, 'index.html');
  if (await exists(base)) return base;
  if (await exists(base + '.html')) return base + '.html';
  if (await exists(join(base, 'index.html'))) return join(base, 'index.html');
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  let { pathname } = url;

  // vercel.json `redirects` (stari naslovi → novi): permanent → 308, kot Vercel.
  const redirect = (config.redirects ?? []).find((r) => r.source === pathname);
  if (redirect) {
    res.writeHead(redirect.permanent ? 308 : 307, { Location: redirect.destination + url.search, ...headersFor(pathname) });
    return res.end();
  }

  // cleanUrls + trailingSlash:false → trajna preusmeritev (Vercel: 308)
  if (pathname.endsWith('.html') || (pathname.length > 1 && pathname.endsWith('/'))) {
    const clean = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/(.)\/$/, '$1') || '/';
    res.writeHead(308, { Location: clean + url.search, ...headersFor(clean) });
    return res.end();
  }

  const file = await resolve(pathname);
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
