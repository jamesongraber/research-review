// Draw the podcast cover (public/podcast-cover.jpg, 3000×3000). Run: node scripts/make-cover.mjs
import sharp from 'sharp';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const S = 3000;

// A cloud of "particles" relaxing toward a Gaussian profile: the mean field.
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const gauss = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
const dots = Array.from({ length: 900 }, () => {
  const x = 1500 + gauss() * 520;
  const y = 1880 + gauss() * 260;
  const r = 6 + rand() * 16;
  return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#c7cdf5" opacity="${(0.18 + rand() * 0.5).toFixed(2)}"/>`;
}).join('');
const curve = Array.from({ length: 121 }, (_, i) => {
  const x = 300 + i * 20;
  const y = 2420 - 820 * Math.exp(-(((x - 1500) / 520) ** 2) / 2);
  return `${i ? 'L' : 'M'}${x},${y.toFixed(1)}`;
}).join(' ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1b2266"/><stop offset="1" stop-color="#3346d3"/>
    </linearGradient>
  </defs>
  <rect width="${S}" height="${S}" fill="url(#bg)"/>
  ${dots}
  <path d="${curve}" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round" opacity="0.9"/>
  <line x1="300" y1="2440" x2="2700" y2="2440" stroke="#ffffff" stroke-width="8" opacity="0.5"/>
  <text x="1500" y="760" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="400" font-weight="700" fill="#ffffff">Mean Field</text>
  <text x="1500" y="1000" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="120" fill="#c7cdf5">conversations about the mathematics</text>
  <text x="1500" y="1150" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="120" fill="#c7cdf5">underneath everything else</text>
  <text x="1500" y="2780" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="96" fill="#ffffff" opacity="0.75">RESEARCH REVIEW</text>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toFile(join(root, 'public', 'podcast-cover.jpg'));
console.log('wrote public/podcast-cover.jpg');
