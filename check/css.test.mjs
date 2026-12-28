import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (name) =>
  readFileSync(new URL(`../css/${name}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const htz = read('htz.css');
const scale = read('scale.css');

const block = (selector) => {
  const body = htz.match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`))[1];
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
};

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

const hues = ['sand', 'clay', 'coral', 'rose', 'violet', 'blue', 'sky', 'teal', 'moss'];
for (const [theme, selector] of [
  ['dark', ':root'],
  ['light', '\\.light'],
]) {
  test(`${theme} text reaches 4.5:1 on every surface`, () => {
    const colours = block(selector);
    const pairs = ['well', 'ground', 'panel', 'raised'].flatMap((surface) =>
      ['ink', 'muted', ...hues].map((text) => [text, surface]),
    );
    // --line is a hover surface too, but only for ink.
    for (const [text, surface] of [...pairs, ['ink', 'line']]) {
      const ratio = contrast(colours[text], colours[surface]);
      assert.ok(ratio >= 4.5, `--${text} on --${surface} is ${ratio.toFixed(2)}`);
    }
  });
}

const mix = (over, under, amount) =>
  `#${[1, 3, 5]
    .map((i) => {
      const [a, b] = [over, under].map((hex) => Number.parseInt(hex.slice(i, i + 2), 16));
      return Math.round(a * amount + b * (1 - amount))
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;
for (const [theme, selector, action] of [
  ['dark', ':root', 'teal'],
  ['light', '\\.light', 'violet'],
]) {
  test(`${theme} button text reaches 4.5:1 when the button is on`, () => {
    const colours = block(selector);
    assert.equal(colours.action, `var(--${action})`);
    for (const tone of [action, 'ink']) {
      for (const surface of ['ground', 'panel']) {
        const ratio = contrast(colours[tone], mix(colours[tone], colours[surface], 0.1));
        assert.ok(ratio >= 4.5, `--${tone} on its tint over --${surface} is ${ratio.toFixed(2)}`);
      }
    }
  });
}

test('a chosen segment stands out from its surface in both themes', () => {
  for (const selector of [':root', '\\.light']) {
    const { line, ground, panel, ink, muted } = block(selector);
    assert.ok(contrast(line, ground) >= 1.6, 'chosen segment');
    assert.ok(contrast(line, panel) >= 1.5, 'chosen icon button');
    assert.ok(contrast(ink, muted) >= 1.6, 'chosen text against the rest');
  }
});

test('both themes define the same colours', () => {
  assert.deepEqual(Object.keys(block(':root')), Object.keys(block('\\.light')));
});

test('htz.css and scale.css only set variables, so they restyle nothing', () => {
  for (const css of [htz, scale]) {
    const rest = css
      .replace(/--[\w-]+:[^;]+;/g, '')
      .replace(/@media[^{]+/g, '')
      .replace(/:root|\.light|[{}\s]/g, '');
    assert.equal(rest, '');
  }
});

test('no name collides with Tailwind 4 or the plugins', () => {
  // Tailwind's theme namespaces, then the names the plugins already use for something else.
  const taken =
    /^(text|font|leading|tracking|spacing|radius|shadow|inset-shadow|drop-shadow|color|ease|animate|blur|breakpoint|container|aspect|perspective|max-width|default|tw)(-|$)|^(gap|dial|mono|accent|display|lifted|focus|ok|warn|clip)$/;
  const names = [...`${htz}${scale}`.matchAll(/--([\w-]+):/g)].map((m) => m[1]);
  assert.ok(names.length > 40);
  assert.deepEqual(
    names.filter((name) => taken.test(name)),
    [],
  );
  const inHtz = Object.keys(block(':root'));
  const inScale = new Set([...scale.matchAll(/--([\w-]+):/g)].map((m) => m[1]));
  assert.deepEqual(
    inHtz.filter((name) => inScale.has(name)),
    [],
  );
});
