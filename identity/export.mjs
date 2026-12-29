#!/usr/bin/env node
// Makes every exported image from svg/, social.json and htz.css.
//
//   htz-export --all [folder]           everything in export/
//   htz-export posts.json some/folder   only social images, from your own data (see social.mjs)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { colours, mark } from './marks.mjs';

// Optional, so that a project which only needs the CSS and the icons does not install them.
const missing = ['fontkit', '@resvg/resvg-js'].filter((name) => {
  try {
    import.meta.resolve(name);
    return false;
  } catch {
    return true;
  }
});
if (missing.length) {
  console.error(`htz-export needs more packages. Run: pnpm add -D ${missing.join(' ')}`);
  process.exit(1);
}
const { Resvg } = await import('@resvg/resvg-js');
const { social } = await import('./social.mjs');

const png = (svg, width) =>
  new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: false } })
    .render()
    .asPng();

// A drawing in the middle of a dark square. `inset` leaves empty space around the square.
function tile(name, { size, art, inset = 0, corner = 0 }) {
  const small = name.endsWith('-16');
  const side = size - 2 * inset;
  const at = (size - art) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect x="${inset}" y="${inset}" width="${side}" height="${side}" rx="${corner}" fill="${colours.ground}"/><g transform="translate(${at} ${at}) scale(${art / (small ? 16 : 56)})">${mark(name)}</g></svg>`;
}

// 16, 32 and 48 are whole multiples of the 16px drawing, so all three stay sharp.
function ico(svg) {
  const images = [16, 32, 48].map((size) => ({ size, data: png(svg, size) }));
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map(({ data }) => data)]);
}

function save(folder, files) {
  mkdirSync(folder, { recursive: true });
  for (const [name, data] of Object.entries(files)) writeFileSync(join(folder, name), data);
}

function saveSocial(folder, entries) {
  save(
    folder,
    Object.fromEntries(entries.map((entry) => [`${entry.file}.png`, png(social(entry), 1200)])),
  );
}

function exportAll(folder) {
  for (const name of ['htz', 'halo', 'plaits', 'tempctl', 'midimon', 'over', 'llax']) {
    const drawing = name === 'htz' ? 'symbol' : name;
    const favicon = tile(`${drawing}-16`, { size: 16, art: 16, corner: 2 });
    save(join(folder, name), {
      'favicon.svg': favicon.replace(
        '><rect',
        '><!-- htz-allow: exported by @htz/design, which owns these colours --><rect',
      ),
      'favicon.ico': ico(favicon),
      'apple-touch-icon.png': png(tile(drawing, { size: 180, art: 112 }), 180),
      'icon-512.png': png(tile(drawing, { size: 512, art: 280 }), 512),
    });
  }
  save(join(folder, 'htz'), {
    'avatar.png': png(tile('symbol', { size: 1024, art: 560 }), 1024),
  });
  // JUCE makes the .icns and .ico from these. The Mac gets one image only: JUCE stores a small one in
  // a way macOS draws as noise.
  for (const name of ['halo', 'plaits', 'tempctl']) {
    save(join(folder, name), {
      'plugin-mac.png': png(tile(name, { size: 1024, art: 560, inset: 100, corner: 185 }), 1024),
      'plugin-windows.png': png(tile(name, { size: 256, art: 168, corner: 32 }), 256),
      'plugin-windows-16.png': png(tile(`${name}-16`, { size: 16, art: 16, corner: 2 }), 16),
    });
  }
  saveSocial(
    join(folder, 'social'),
    JSON.parse(readFileSync(new URL('social.json', import.meta.url), 'utf8')),
  );
}

const [first, folder] = process.argv.slice(2);
if (first === '--all') {
  exportAll(folder ?? fileURLToPath(new URL('export', import.meta.url)));
} else if (first && folder) {
  saveSocial(folder, JSON.parse(readFileSync(first, 'utf8')));
} else {
  console.error('Use: htz-export --all [folder], or htz-export posts.json some/folder');
  process.exit(2);
}
