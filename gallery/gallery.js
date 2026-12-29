const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;
const value = (name) => getComputedStyle(root).getPropertyValue(name).trim();

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
const token = (name) => el('span', { className: 'token', textContent: name });
// Filled in by showValues, so a value is never typed twice.
const shown = (name) => {
  const node = el('span', { className: 'value' });
  node.dataset.value = name;
  return node;
};

// Identity: the drawings themselves, so the gallery cannot show an old one

const named = (files) =>
  Object.fromEntries(
    Object.entries(files).map(([path, file]) => [
      path.replace(/.*\/(svg|export)\/|\.\w+$/g, ''),
      file,
    ]),
  );
const drawings = named(
  import.meta.glob('../identity/svg/*.svg', { query: '?raw', import: 'default', eager: true }),
);
const images = named(
  import.meta.glob(['../identity/export/*/icon-512.png', '../identity/export/social/*.png'], {
    query: '?url',
    import: 'default',
    eager: true,
  }),
);
function drawMark(svg) {
  const drawing = new DOMParser().parseFromString(drawings[svg.dataset.mark], 'image/svg+xml');
  svg.setAttribute('viewBox', drawing.documentElement.getAttribute('viewBox'));
  svg.innerHTML = drawing.documentElement.innerHTML;
}

for (const name of ['halo', 'plaits', 'tempctl', 'midimon', 'over', 'llax']) {
  const item = el('li');
  item.innerHTML = `<svg aria-hidden="true" data-mark="${name}" class="icon"></svg>
    <span class="one-colour"><svg aria-hidden="true" data-mark="${name}" class="icon"></svg></span>
    <span class="small"><svg aria-hidden="true" data-mark="${name}-16" style="height: 32px"></svg>
    <svg aria-hidden="true" data-mark="${name}-16" style="height: 16px"></svg>
    <span class="one-colour"><svg aria-hidden="true" data-mark="${name}-16" style="height: 16px"></svg></span></span>
    <span>${name}</span>`;
  $('.products').append(item);
}
for (const name of ['htz', 'halo', 'plaits', 'tempctl', 'midimon', 'over', 'llax']) {
  const icon = el('img', { src: images[`${name}/icon-512`], alt: '', width: 64, height: 64 });
  $('.files').append(el('li', {}, icon, name));
}
for (const [name, alt] of [
  ['htz', 'htz: Small instruments you can play in the browser.'],
  ['post', 'A post title'],
  ['halo', 'halo'],
  ['plaits', 'plaits'],
  ['tempctl', 'tempctl'],
  ['midimon', 'midimon'],
  ['over', 'over'],
  ['llax', 'llax'],
]) {
  const image = el('img', { src: images[`social/${name}`], alt, width: 1200, height: 630 });
  $('.social').append(el('li', {}, image));
}
for (const svg of $$('[data-mark]')) drawMark(svg);

// Colour

for (const [name, job] of [
  ['--well', 'Code blocks, gaps between panels'],
  ['--ground', 'Page, plugin displays'],
  ['--panel', 'Panels'],
  ['--raised', 'Knob caps, icon buttons on hover'],
  ['--line', 'Separators, inactive tracks, the chosen tab'],
]) {
  const item = el('li', {}, token(name), el('span', { textContent: job }), shown(name));
  item.style.background = `var(${name})`;
  $('.surfaces').append(item);
}

const roles = [
  ['--ink', 'Text'],
  ['--muted', 'Secondary text, tree lines'],
  ['--signal', 'You are here: name, current page, focus'],
  ['--action', 'You can use this: links, site controls'],
  ['--shade', 'Shadow under floating things'],
  ['--scrim', 'Page behind a dialog'],
];
const hues = [
  ['--sand', 'Layer A'],
  ['--clay', 'Regular expressions in code'],
  ['--coral', 'Errors, clipping, recording'],
  ['--rose', 'Envelopes, numbers in code'],
  ['--violet', 'Layer C, keywords'],
  ['--blue', 'Layer B, functions'],
  ['--sky', 'Random sources, types'],
  ['--teal', 'LFOs'],
  ['--moss', 'Strings in code'],
];
for (const [list, colours] of [
  ['#roles', roles],
  ['#hues', hues],
]) {
  for (const [name, job] of colours) {
    const chip = el('i');
    chip.style.background = `var(${name})`;
    $(list).append(
      el(
        'li',
        {},
        chip,
        token(name),
        shown(name),
        el('span', { className: 'job', textContent: job }),
      ),
    );
  }
}

// Type

for (const [name, sample] of [
  ['--type-name', 'plaits'],
  ['--type-24', 'Section heading on the website'],
  ['--type-20', 'Name in a plugin header'],
  ['--type-16', 'Text on the website, made to be read'],
  ['--type-14', 'Panel heading, secondary text on the website'],
  ['--type-13', 'Tabs and subheadings in a plugin'],
  ['--type-12', 'Labels, controls and sentences in a plugin'],
  ['--type-11', 'Hints and units. Nothing is smaller.'],
]) {
  const text = el('p', { textContent: sample });
  text.style.fontSize = `var(${name})`;
  $('.types').append(el('li', { className: name.slice(2) }, token(name), shown(name), text));
}

for (const [name, use] of [
  ['regular', 'Reading'],
  ['medium', 'Plugin labels'],
  ['semibold', 'Controls, headings'],
  ['bold', 'Names'],
]) {
  const samples = ['mono', 'label'].map((face) => {
    const sample = el('span', { textContent: use });
    sample.style.cssText = `font-family: var(--face-${face}); font-weight: var(--weight-${name})`;
    return sample;
  });
  $('.weights').append(el('li', {}, token(`--weight-${name}`), ...samples));
}
const italic = el('span', { textContent: 'Comments' });
italic.style.fontStyle = 'italic';
$('.weights').append(el('li', {}, el('span', { textContent: 'Italic, mono only' }), italic));

// Space

for (const [step, job] of [
  ['2'],
  ['seam', 'Between plugin panels'],
  ['4'],
  ['6'],
  ['8'],
  ['control', 'Inside controls'],
  ['12'],
  ['panel', 'Inside plugin panels'],
  ['16'],
  ['24'],
  ['32'],
  ['48'],
  ['64'],
]) {
  const name = `--space-${step}`;
  const bar = el('i');
  bar.style.width = `var(${name})`;
  $('.spaces').append(
    el('li', {}, token(name), shown(name), bar, el('span', { textContent: job ?? '' })),
  );
}

for (const [size, job] of [
  ['compact', 'Plugins'],
  ['regular', 'Website'],
  ['touch', 'Navigation on a phone'],
]) {
  const name = `--control-${size}`;
  const button = el('button', { type: 'button', textContent: job });
  button.className = `button ${size}`;
  $('.heights').append(el('li', {}, button, token(name), shown(name)));
}

// Buttons: every kind, state and height

const states = [
  ['Off', {}],
  ['Hover', {}],
  ['On', { ariaPressed: 'true' }],
  ['Focus', {}],
  ['Unavailable', { disabled: true }],
];
for (const [list, className] of [
  ['#actions', 'button'],
  ['#icons', 'icon-button'],
  ['#segments', ''],
]) {
  for (const [size, place] of [
    ['compact', 'Plugins'],
    ['regular', 'Website'],
    ['touch', 'Navigation on a phone'],
  ]) {
    const row = el('div', { className: list === '#segments' ? `segments ${size}` : 'row' });
    for (const [text, props] of states) {
      const button = el('button', { type: 'button', textContent: text, ...props });
      button.className = className && `${className} ${size}`;
      button.dataset.show = text.toLowerCase();
      if (list !== '#icons') {
        row.append(button);
        continue;
      }
      button.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><use href="#next" /></svg>';
      button.ariaLabel = `Next, ${text.toLowerCase()}`;
      row.append(el('span', { className: 'named' }, button, text));
    }
    const label = el('p', {}, `${place} `, token(`--control-${size}`));
    $(list).append(el('li', {}, label, row));
  }
}

// Plugin panel. The curve is a real two-pole response.

const knobs = [
  ['cutoff', 'Cutoff', (v) => `${Math.round(hertz(v))} Hz`],
  ['resonance', 'Resonance', (v) => `${Math.round(v * 100)}%`],
  ['attack', 'Attack', (v) => `${Math.round(1 + v * v * 999)} ms`],
  ['decay', 'Decay', (v) => `${Math.round(5 + v * v * 1995)} ms`],
  [
    'pan',
    'Pan',
    (v) =>
      v === 0.5
        ? 'Centre'
        : `${Math.round(Math.abs(v - 0.5) * 200)}% ${v < 0.5 ? 'left' : 'right'}`,
  ],
];
// Size ranks them: the two a person reaches for first are large. Pan has a middle.
const large = ['cutoff', 'resonance'];
const middle = ['pan'];
function hertz(v) {
  return 20 * 1000 ** v;
}

function decibels({ cutoff, resonance }, shape, frequency) {
  const q = 0.6 * 14 ** resonance;
  const w = frequency / hertz(cutoff);
  const gain = [1, w / q, w * w][shape] / Math.hypot(1 - w * w, w / q);
  return 20 * Math.log10(Math.max(gain, 1e-4));
}

function response(state, shape) {
  const points = [];
  for (let x = 0; x <= 400; x += 2) {
    const y = 60 - decibels(state, shape, hertz(x / 400)) * 2;
    points.push(`${x},${Math.min(140, Math.max(4, y)).toFixed(1)}`);
  }
  return `M${points.join('L')}`;
}

function addLayer(name, hue, state) {
  const layer = $('#layer').content.cloneNode(true).firstElementChild;
  layer.style.setProperty('--hue', `var(${hue})`);
  const badge = $('.badge', layer);
  badge.textContent = name;
  badge.addEventListener('click', () => {
    badge.ariaPressed = String(layer.classList.toggle('muted'));
    badge.ariaLabel = `${layer.classList.contains('muted') ? 'Unmute' : 'Mute'} layer ${name}`;
  });
  badge.ariaLabel = `Mute layer ${name}`;

  for (const [key, label] of knobs) {
    const knob = el('label', {
      className: `knob ${large.includes(key) ? 'large' : ''} ${middle.includes(key) ? 'middle' : ''}`,
    });
    knob.dataset.knob = key;
    knob.innerHTML = `<span class="dial"><svg viewBox="0 0 42 42" aria-hidden="true">
      <circle class="arc" cx="21" cy="21" r="18" pathLength="360" />
      <circle class="arc on" cx="21" cy="21" r="18" pathLength="360" />
      <circle class="cap" cx="21" cy="21" r="13" /><path class="mark" d="M21 10v6" /></svg>
      <input type="range" min="0" max="1" step="0.01"></span><span>${label}</span><output></output>`;
    $('input', knob).addEventListener('input', (event) => {
      state[key] = event.target.valueAsNumber;
      draw();
    });
    $('input', knob).addEventListener('dblclick', () => {
      if (!middle.includes(key)) return;
      state[key] = 0.5;
      draw();
    });
    $('.knobs', layer).append(knob);
  }
  for (const button of $$('[data-shape]', layer)) {
    button.addEventListener('click', () => {
      state.shape = Number(button.dataset.shape);
      draw();
    });
  }
  const display = $('.display', layer);
  const drag = (event) => {
    if (!event.buttons) return;
    const box = display.getBoundingClientRect();
    const unit = (n) => Math.min(1, Math.max(0, n));
    state.cutoff = unit((event.clientX - box.left) / box.width);
    state.resonance = unit(1 - (event.clientY - box.top) / box.height);
    draw();
  };
  display.addEventListener('pointerdown', (event) => {
    display.setPointerCapture(event.pointerId);
    drag(event);
  });
  display.addEventListener('pointermove', drag);

  function draw() {
    const quiet = [0, 1, 2].filter((shape) => shape !== state.shape);
    $$('.display path', layer).forEach((path, i) => {
      path.setAttribute('d', response(state, [...quiet, state.shape][i]));
    });
    for (const button of $$('[data-shape]', layer)) {
      button.ariaPressed = String(Number(button.dataset.shape) === state.shape);
    }
    for (const [key, , format] of knobs) {
      const knob = $(`[data-knob=${key}]`, layer);
      const input = $('input', knob);
      input.value = state[key];
      input.ariaValueText = format(state[key]);
      $('output', knob).textContent = format(state[key]);
      knob.style.setProperty('--turn', state[key]);
    }
    // A true reading of the curve above, so the meter moves with the knobs: the gallery has no sound.
    const gain = Math.min(24, Math.max(-24, decibels(state, state.shape, 1000)));
    const text = `${gain > 0.05 ? '+' : ''}${gain.toFixed(1)} dB`;
    const meter = $('.meter', layer);
    meter.style.setProperty('--level', gain / 24);
    meter.ariaLabel = `Layer ${name} gain at 1 kHz`;
    meter.ariaValueNow = gain.toFixed(1);
    meter.ariaValueText = meter.title = text;
  }
  draw();
  $('.plugin').append(layer);
}
addLayer('A', '--sand', {
  cutoff: 0.55,
  resonance: 0.45,
  attack: 0.1,
  decay: 0.6,
  pan: 0.5,
  shape: 0,
});
addLayer('B', '--blue', {
  cutoff: 0.4,
  resonance: 0.7,
  attack: 0.4,
  decay: 0.8,
  pan: 0.7,
  shape: 1,
});

// Presets: arrows step through the same list the name opens.
const groups = [
  ['Pads', ['Warm pad', 'Low tide', 'Slow dawn']],
  ['Bells', ['Glass bell', 'Thin air']],
];
const presets = groups.flatMap(([, names]) => names);
const menu = $('.presets .menu');
const opener = $('.preset-name');
function choose(name) {
  $('span', opener).textContent = name;
  for (const item of $$('button', menu)) item.ariaChecked = String(item.dataset.name === name);
}
function open(shown) {
  menu.hidden = !shown;
  opener.ariaExpanded = String(shown);
  if (shown) $('[aria-checked=true]', menu).focus();
}
for (const [group, names] of groups) {
  const list = el('div', { role: 'group', ariaLabel: group }, el('span', { textContent: group }));
  for (const name of names) {
    const item = el('button', { type: 'button', role: 'menuitemradio', textContent: name });
    item.dataset.name = name;
    item.insertAdjacentHTML(
      'beforeend',
      '<svg viewBox="0 0 16 16" aria-hidden="true"><use href="#check" /></svg>',
    );
    item.addEventListener('click', () => {
      choose(name);
      open(false);
      opener.focus();
    });
    list.append(item);
  }
  menu.append(list);
}
choose(presets[0]);
opener.addEventListener('click', () => open(menu.hidden));
menu.addEventListener('keydown', (event) => {
  const items = $$('button', menu);
  const step = { ArrowDown: 1, ArrowUp: items.length - 1 }[event.key];
  if (step) {
    event.preventDefault();
    items[(items.indexOf(document.activeElement) + step) % items.length].focus();
  }
  if (event.key === 'Escape') {
    open(false);
    opener.focus();
  }
});
document.addEventListener('pointerdown', (event) => {
  if (!menu.hidden && !event.target.closest('.presets')) open(false);
});
for (const [label, step] of [
  ['Previous preset', presets.length - 1],
  ['Next preset', 1],
]) {
  $(`.presets [aria-label="${label}"]`).addEventListener('click', () => {
    const now = presets.indexOf($('span', opener).textContent);
    choose(presets[(now + step) % presets.length]);
  });
}
for (const tab of $$('.bar .segments button')) {
  tab.addEventListener('click', () => {
    for (const other of $$('.bar .segments button')) other.ariaPressed = String(other === tab);
  });
}

// Motion and theme

$('.mover button').addEventListener('click', ({ currentTarget }) => {
  currentTarget.ariaPressed = String(currentTarget.ariaPressed !== 'true');
});

function showValues() {
  for (const node of $$('[data-value]')) node.textContent = value(node.dataset.value);
  $('.type-name .value').textContent = 'fluid';
}
$('#theme').addEventListener('click', ({ currentTarget }) => {
  const light = root.classList.toggle('light');
  currentTarget.textContent = `Use ${light ? 'dark' : 'light'} theme`;
  showValues();
});
showValues();
