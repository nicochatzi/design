#!/usr/bin/env node
// Fails on colours written outside htz.css.
//
//   htz-check                    every file git knows about, from the current folder down
//   htz-check src ':!src/vendor' only these git pathspecs
//
// Allow one line, with a reason, from the same line or the line above:
//   /* htz-allow: the browser reads this before any CSS loads */
//
// It reads text, so it cannot catch: colour names (black), numbers that only become a colour later
// ([12, 12, 16] or fromRGB(12, 12, 16)), strings built in pieces, images and other binary files,
// Markdown and MDX, or a colour that comes from htz.css but means the wrong thing.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';

const source =
  /\.(css|scss|sass|less|html?|svg|vue|svelte|astro|[cm]?[jt]sx?|json|webmanifest|c|cc|cpp|h|hpp|m|mm|rs|zig|swift|kt|py|sh|glsl|vert|frag|wgsl|metal|maxpat)$/i;

const colour = new RegExp(
  [
    // Not url(#fade), href="#add", &#123; or this.#add
    /(?<![\w&./#-]|url\(["']?|href=\{?["'`])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])/,
    /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(\s*(?:[-+.\d]|none\b)/,
    /(?<![\w-])color\(\s*(?:srgb|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz)/,
    /(?<!\w)0x(?:[\da-f]{8}|[\da-f]{6})(?!\w)/,
  ]
    .map((part) => part.source)
    .join('|'),
  'gi',
);
const allow = /htz-allow:\s*(?!\*\/|-->)\S/;

const paths = process.argv.slice(2);
const files = execFileSync(
  'git',
  ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', ...paths],
  { encoding: 'utf8', maxBuffer: 2 ** 28 },
)
  .split('\0')
  .filter((file) => source.test(file) && basename(file) !== 'htz.css' && existsSync(file));

if (files.length === 0) {
  console.error('htz-check: no source files here to check');
  process.exit(2);
}

let found = 0;
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    // A comment after code covers its own line only; one on a line of its own covers the next.
    const above = lines[i - 1] ?? '';
    if (allow.test(line) || (allow.test(above) && above.search(colour) < 0)) return;
    for (const match of line.matchAll(colour)) {
      found++;
      console.error(`${file}:${i + 1}:${match.index + 1} ${match[0]}`);
    }
  });
}

if (found) {
  console.error(
    `\n${found} colour${found === 1 ? '' : 's'} outside htz.css. Use its variables, or add "htz-allow: <reason>" on the line or the line above.`,
  );
  process.exit(1);
}
console.log(`htz-check: ${files.length} files, no stray colours`);
