#!/usr/bin/env node
/**
 * Streže dist/ z ISTIMI glavami kot na Vercelu, razen da je v CSP
 * `script-src 'none'` — stran torej teče brez JavaScripta, tako kot pri
 * obiskovalcu, ki mu skripto blokira CSP, se ne naloži ali izklopi.
 *
 *   npm run build
 *   npm run preview:nojs        → http://localhost:5503
 *
 * Kaj mora izmeriti test (v NOVEM zavihku, konzola se ob navigaciji ne čisti):
 *   - document.documentElement.className NE vsebuje »js« (skripta res ni tekla)
 *   - vsa vsebina je vidna, nobenega elementa z opacity 0
 *   - nadzori, ki delajo samo z JS (filtri), so skriti, ne mrtvi
 *   - obrazec je še vedno veljaven običajen POST na Formspree
 * `javascript_tool` teče MIMO CSP strani: njegovo delovanje ne dokazuje, da
 * skripte strani tečejo — to dokaže samo razred na <html>.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));

const csp = config.headers
  .flatMap((h) => h.headers)
  .find((h) => h.key.toLowerCase() === 'content-security-policy')?.value;
if (!csp) throw new Error('vercel.json nima glave Content-Security-Policy.');

const noScript = csp.replace(/script-src[^;]*/, "script-src 'none'");
if (noScript === csp) throw new Error('V CSP ni direktive script-src: ni kaj podmeniti.');

process.env.PORT ??= '5503';
process.env.CSP = noScript;
await import('./preview-headers.mjs');
