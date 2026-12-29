import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { colours, mark } from '../identity/marks.mjs';
import { fit, social } from '../identity/social.mjs';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const drawings = readdirSync(here('../identity/svg'));
const listed = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
    .map((entry) => join(entry.parentPath, entry.name).slice(folder.length))
    .sort();

test('the exported files are what the script makes, every time', () => {
  const folder = mkdtempSync(join(tmpdir(), 'htz-export-'));
  try {
    const committed = here('../identity/export');
    for (const run of ['first', 'second']) {
      const out = join(folder, run);
      execFileSync(process.execPath, [here('../identity/export.mjs'), '--all', out]);
      assert.deepEqual(listed(out), listed(committed));
      for (const file of listed(out)) {
        const same = readFileSync(out + file).equals(readFileSync(committed + file));
        assert.ok(same, `${file} differs. Run pnpm run export and commit the result.`);
      }
    }
  } finally {
    rmSync(folder, { recursive: true });
  }
});

test('drawings hold no colours of their own', () => {
  for (const file of drawings) {
    const svg = readFileSync(here(`../identity/svg/${file}`), 'utf8');
    for (const [, fill] of svg.matchAll(/(?:fill|stroke|style)="([^"]*)"/g)) {
      assert.ok(['currentColor', 'var(--signal, currentColor)'].includes(fill), `${file}: ${fill}`);
    }
  }
});

test('the name is the same drawing everywhere, with its own z', () => {
  const read = (file) => readFileSync(here(file), 'utf8');
  const wordmark = read('../identity/svg/wordmark.svg').match(/ d="([^"]+)"/)[1];
  assert.ok(read('../gallery/product.html').includes(wordmark), 'product.html has an old wordmark');
  // Two bars, then the slanted piece, with a gap between them.
  const z =
    /19h48\.7v11\.51h-48\.7zM\S+ 63\.49h48\.7v11\.51h-48\.7zM\S+ 35\.38h19\.48L\S+ 58\.62h-19\.48z$/;
  assert.match(wordmark, z);
  assert.match(read('../identity/svg/lockup.svg').match(/ d="([^"]+)"/)[1], z);
});

test('16px drawings are sharp at 1x and 2x, with 1px empty all round', () => {
  const small = drawings.filter((file) => file.endsWith('-16.svg'));
  assert.equal(small.length, 6);
  const allowed = ['ground', 'ink', 'signal'].map((name) => colours[name]);
  for (const file of small) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="${colours.ground}" d="M0 0h16v16H0z"/>${mark(file.slice(0, -4))}</svg>`;
    for (const size of [16, 32]) {
      const { pixels } = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render();
      const edge = size / 16;
      const seen = new Set();
      for (let i = 0; i < pixels.length; i += 4) {
        const colour = `#${pixels.subarray(i, i + 3).toString('hex')}`;
        seen.add(colour);
        assert.ok(allowed.includes(colour), `${file} at ${size}px has a blurred edge, ${colour}`);
        const [x, y] = [(i / 4) % size, Math.floor(i / 4 / size)];
        const outside = Math.min(x, y, size - 1 - x, size - 1 - y) < edge;
        if (outside) assert.equal(colour, colours.ground, `${file} touches the edge`);
      }
      assert.equal(seen.size, 3, `${file} uses ink and signal`);
    }
  }
});

test('titles of any length fit the social image', () => {
  const box = { width: 1040, height: 360 };
  const sizes = [96, 72, 44];
  const long = 'Donaudampfschifffahrtselektrizitätenhauptbetriebswerk';
  for (const title of ['vein', 'word '.repeat(12), 'word '.repeat(300), long, long.repeat(20)]) {
    const { size, lines } = fit(title, box, sizes);
    assert.ok(lines.length * size * 1.2 <= box.height, `${title.slice(0, 20)} is too tall`);
    for (const line of lines) assert.ok([...line].length * size * 0.6 <= box.width, line);
  }
  assert.equal(fit('vein', box, sizes).size, 96);
  assert.equal(fit(' two\n words ', box, sizes).lines.join(' '), 'two words');
  assert.match(fit('word '.repeat(300), box, sizes).lines.at(-1), /word…$/);
  assert.throws(() => social({ title: 'A 🎛 title' }), /has no “🎛”/);
});

test('htz-export makes social images from a data file', () => {
  const folder = mkdtempSync(join(tmpdir(), 'htz-social-'));
  try {
    const data = join(folder, 'posts.json');
    writeFileSync(data, JSON.stringify([{ file: 'one', title: 'One <b>&amp; two' }]));
    execFileSync(process.execPath, [here('../identity/export.mjs'), data, join(folder, 'out')]);
    const png = readFileSync(join(folder, 'out/one.png'));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  } finally {
    rmSync(folder, { recursive: true });
  }
});
