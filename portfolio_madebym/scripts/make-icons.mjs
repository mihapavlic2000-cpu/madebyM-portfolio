// public/favicon.svg → favicon-32.png, apple-touch-icon.png, favicon.ico
//
// favicon.svg je vektorizirani znak iz Slike/logo/logo.png (potrace, enkratno).
// Preverjeno s primerjavo slikovnih pik proti izvirniku: srednja razlika
// 0,12 od 255, samo 0,02 % pik z razliko nad 64 (robovi). Ta skripta potrace
// NE potrebuje — samo upodobi že obstoječi SVG.
//
//   node scripts/make-icons.mjs

import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const svg = await readFile(path.join(PUBLIC, 'favicon.svg'));

const png = (size) =>
  sharp(svg, { density: 576 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

const p32 = await png(32);
await writeFile(path.join(PUBLIC, 'favicon-32.png'), p32);
await writeFile(path.join(PUBLIC, 'apple-touch-icon.png'), await png(180));

// .ico z vgrajenim PNG-jem (veljavno od Vista naprej): glava 6 B + vnos 16 B + PNG.
const ico = Buffer.alloc(22 + p32.length);
ico.writeUInt16LE(0, 0); // rezervirano
ico.writeUInt16LE(1, 2); // vrsta: ikona
ico.writeUInt16LE(1, 4); // število slik
ico.writeUInt8(32, 6); // širina
ico.writeUInt8(32, 7); // višina
ico.writeUInt8(0, 8); // barvna paleta
ico.writeUInt8(0, 9); // rezervirano
ico.writeUInt16LE(1, 10); // barvne ravnine
ico.writeUInt16LE(32, 12); // bitov na piksel
ico.writeUInt32LE(p32.length, 14); // velikost podatkov
ico.writeUInt32LE(22, 18); // odmik podatkov
p32.copy(ico, 22);
await writeFile(path.join(PUBLIC, 'favicon.ico'), ico);

console.log('favicon-32.png, apple-touch-icon.png, favicon.ico → public/');
