// Social images, 1200 by 630. One entry of data in, one SVG out. The entry decides the kind:
//   { line }           htz itself
//   { product, line }  a product: its name, its icon and one line
//   { title }          a post
// Text becomes outlines, so the result needs no font.
import { readFileSync } from 'node:fs';
import { create } from 'fontkit';
import { colours, mark } from './marks.mjs';

const width = 1200;
const height = 630;
const edge = 80;
const { ground, ink, signal } = colours;

const fonts = ['latin', 'latin-ext', 'greek', 'cyrillic', 'vietnamese'].map((set) =>
  create(
    readFileSync(
      new URL(
        import.meta.resolve(
          `@fontsource-variable/jetbrains-mono/files/jetbrains-mono-${set}-wght-normal.woff2`,
        ),
      ),
    ),
  ),
);
const weights = {};
function glyph(character, weight) {
  weights[weight] ??= fonts.map((font) => font.getVariation({ wght: weight }));
  const code = character.codePointAt(0);
  const i = fonts.findIndex((font) => font.hasGlyphForCodePoint(code));
  if (i < 0) throw new Error(`JetBrains Mono has no “${character}”. Take it out of the text.`);
  return weights[weight][i].glyphForCodePoint(code);
}

// Every letter in JetBrains Mono is 0.6em wide.
const advance = 0.6;
const lead = 1.2;

// The largest size at which the text fits the box. Text too long for the smallest size is cut,
// with an ellipsis.
export function fit(text, box, sizes) {
  const words = text.normalize('NFC').trim().split(/\s+/);
  for (const size of sizes) {
    const room = Math.floor(box.width / (size * advance));
    const most = Math.floor(box.height / (size * lead));
    const last = size === sizes.at(-1);
    if (!last && words.some((word) => [...word].length > room)) continue;
    const lines = [''];
    for (const word of words) {
      let rest = [...word];
      const line = lines.at(-1);
      if (line && [...line].length + 1 + rest.length <= room) {
        lines[lines.length - 1] += ` ${word}`;
        continue;
      }
      if (line) lines.push('');
      while (rest.length > room) {
        lines[lines.length - 1] = rest.slice(0, room).join('');
        lines.push('');
        rest = rest.slice(room);
      }
      lines[lines.length - 1] = rest.join('');
    }
    if (lines.length <= most) return { size, lines };
    if (last) {
      const end = [...lines[most - 1]].slice(0, room - 1).join('');
      const whole = end.includes(' ') ? end.slice(0, end.lastIndexOf(' ')) : end;
      return { size, lines: [...lines.slice(0, most - 1), `${whole}…`] };
    }
  }
}

// y is the top of the first capital letter. JetBrains Mono capitals are 0.73em high.
function text({ size, lines }, x, y, weight, colour) {
  const k = size / 1000;
  const paths = lines.flatMap((line, row) =>
    [...line].map((character, i) => {
      const at = [x + i * size * advance, y + size * (0.73 + row * lead)];
      return glyph(character, weight)
        .path.scale(k, -k)
        .translate(...at)
        .toSVG();
    }),
  );
  return `<path fill="${colour}" d="${paths.join('')}"/>`;
}
const textHeight = ({ size, lines }) => size * (0.73 + (lines.length - 1) * lead);

const place = (art, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;

// The symbol's rows, carried on across the whole image.
function octaves(top) {
  const rows = 6;
  const gap = 8;
  const high = 36;
  let out = '';
  for (let row = 0; row < rows; row++) {
    const many = 2 ** row;
    const wide = (width - (many - 1) * gap) / many;
    let d = '';
    for (let i = 0; i < many; i++) {
      d += `M${i * (wide + gap)} ${top + row * (high + 14)}h${wide}v${high}h${-wide}z`;
    }
    out += `<path fill="${row ? ink : signal}" d="${d}"/>`;
  }
  return out;
}

const names = [176, 160, 144, 128, 112, 96, 80, 64];
const titles = [96, 88, 80, 72, 64, 56, 48, 44];

export function social({ title, product, line }) {
  let body;
  if (title) {
    const box = { width: width - 2 * edge, height: 360 };
    body = text(fit(title, box, titles), edge, edge, 700, signal);
    body += place(mark('lockup'), edge, height - edge - 75, 1);
  } else if (product) {
    const box = { width: 560, height: 200 };
    const name = fit(product, { ...box, height: 220 }, names);
    const under = edge + textHeight(name) + 48;
    body = text(name, edge, edge, 700, signal);
    body += text(fit(line, box, [36, 32, 28]), edge, under, 400, ink);
    body += place(mark(product), width - edge - 392, (height - 392) / 2, 7);
    body += place(mark('lockup'), edge, height - edge - 60, 0.8);
  } else {
    body = place(mark('wordmark'), edge, 64, 2);
    body += text(
      fit(line, { width: width - 2 * edge, height: 48 }, [36, 32, 28]),
      edge,
      254,
      400,
      ink,
    );
    body += octaves(344);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path fill="${ground}" d="M0 0h${width}v${height}H0z"/>${body}</svg>`;
}
