import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const command = join(import.meta.dirname, 'htz-check.mjs');

function check(files, ...args) {
  const cwd = mkdtempSync(join(tmpdir(), 'htz-check-'));
  try {
    execFileSync('git', ['init', '-q'], { cwd });
    for (const [name, text] of Object.entries(files)) writeFileSync(join(cwd, name), text);
    return spawnSync(process.execPath, [command, ...args], { cwd, encoding: 'utf8' });
  } finally {
    rmSync(cwd, { recursive: true });
  }
}

const caught = [
  'color: #abc;',
  'color: #abcd;',
  'color: #A1B2C3;',
  'box-shadow: 0 0 4px #000000aa;',
  'color: rgb(1 2 3);',
  'color: rgba(1, 2, 3, 0.5);',
  'color: hsl(20deg 10% 10%);',
  'color: oklch(0.7 0.1 20);',
  'color: OKLCH(70% 0.1 20);',
  'color: color(display-p3 1 0 0);',
  '<b class="bg-[#fff]">',
  'const c = 0xff0c0c10;',
  'const c = 0x0c0c10;',
];
for (const line of caught) {
  test(`fails on ${line}`, () => {
    const { status, stderr } = check({ 'a.tsx': `\n${line}\n` });
    assert.equal(status, 1);
    assert.match(stderr, /a\.tsx:2:\d+ /);
  });
}

const passed = [
  'color: var(--ink);',
  'color: color-mix(in oklab, var(--line) 84%, var(--ink));',
  'color: rgb(from var(--ink) r g b / 0.5);',
  'fill: url(#fade);',
  '<a href="#add">add</a>',
  'this.#add();',
  '&#123;',
  'const mask = 0xff;',
];
for (const line of passed) {
  test(`passes ${line}`, () => {
    const { status, stderr } = check({ 'a.tsx': line });
    assert.equal(status, 0, stderr);
  });
}

test('skips htz.css', () => {
  assert.equal(check({ 'htz.css': '--ink: #fff;', 'a.css': '' }).status, 0);
});

test('an exception needs a reason and covers one line', () => {
  assert.equal(check({ 'a.css': '/* htz-allow: print */\ncolor: #000;' }).status, 0);
  assert.equal(check({ 'a.css': 'color: #000; /* htz-allow: print */' }).status, 0);
  assert.equal(check({ 'a.css': '/* htz-allow: */\ncolor: #000;' }).status, 1);
  assert.equal(check({ 'a.html': '<!-- htz-allow: -->\n<b color="#000">' }).status, 1);
  assert.equal(check({ 'a.css': 'color: #000; /* htz-allow: print */\ncolor: #fff;' }).status, 1);
});

test('takes git pathspecs, and fails when nothing matches', () => {
  const files = { 'a.css': 'color: #000;', 'b.css': '' };
  assert.equal(check(files, '.', ':!a.css').status, 0);
  assert.equal(check(files, 'missing').status, 2);
});
