// The drawings in svg/, coloured from htz.css for files that leave the browser.
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const dark = read('../css/htz.css').match(/:root\s*\{([^}]*)\}/)[1];
const variables = Object.fromEntries(
  [...dark.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
);
export const colours = Object.fromEntries(
  Object.entries(variables).map(([name, value]) => [
    name,
    value.startsWith('var(') ? variables[value.slice(6, -1)] : value,
  ]),
);

/** What is inside a drawing, in the dark colours. */
export const mark = (name) =>
  read(`svg/${name}.svg`)
    .replace(/<\/?svg[^>]*>/g, '')
    .replace(/>\s+</g, '><')
    .replaceAll('var(--signal, currentColor)', colours.signal)
    .replaceAll('currentColor', colours.ink)
    .trim();
