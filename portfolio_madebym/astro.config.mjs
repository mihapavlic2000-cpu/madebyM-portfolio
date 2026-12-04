// @ts-check
import { defineConfig } from 'astro/config';

// madebyM — statična stran. Brez strežnika, brez Tailwinda.
//
// build.format 'file' + trailingSlash 'never': /zasebnost → dist/zasebnost.html,
// Vercel (cleanUrls) ga servira kot /zasebnost, brez poševnice na koncu.
//
// inlineStylesheets 'never' + assetsInlineLimit 0: nič ni vgrajeno v HTML ali
// data: URI, zato CSP ne potrebuje 'unsafe-inline' za sloge in skripte
// (edina izjema je ena vgrajena skripta v <head>, ki jo CSP pokrije z zgoščeno
// vrednostjo SHA-256 — glej scripts/check-csp.mjs).
export default defineConfig({
  site: 'https://www.madebymstudio.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
  server: { port: 5500 },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
