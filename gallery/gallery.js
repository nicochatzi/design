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
  ['spread', 'Spread', (v) => `${Math.round(v * 100)}%`],
];
function hertz(v) {
  return 20 * 1000 ** v;
}

function response({ cutoff, resonance }, shape) {
  const q = 0.6 * 14 ** resonance;
  const points = [];
  for (let x = 0; x <= 400; x += 2) {
    const w = hertz(x / 400) / hertz(cutoff);
    const gain = [1, w / q, w * w][shape] / Math.hypot(1 - w * w, w / q);
    const y = 60 - 20 * Math.log10(Math.max(gain, 1e-4)) * 2;
    points.push(`${x},${Math.min(140, Math.max(4, y)).toFixed(1)}`);
  }
  return `M${points.join('L')}`;
}

function addLayer(name, hue, state) {
  const layer = $('#layer').content.cloneNode(true).firstElementChild;
  layer.style.setProperty('--hue', `var(${hue})`);
  $('.badge', layer).textContent = name;

  for (const [key, label] of knobs) {
    const knob = el('label', { className: 'knob' });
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
  }
  draw();
  $('.plugin').append(layer);
}
addLayer('A', '--sand', {
  cutoff: 0.55,
  resonance: 0.45,
  attack: 0.1,
  decay: 0.6,
  spread: 0.3,
  shape: 0,
});
addLayer('B', '--blue', {
  cutoff: 0.4,
  resonance: 0.7,
  attack: 0.4,
  decay: 0.8,
  spread: 0.6,
  shape: 1,
});

const presets = ['Warm pad', 'Glass bell', 'Low tide'];
$$('.stepper button').forEach((button, i) => {
  button.addEventListener('click', () => {
    const name = $('.stepper output');
    const step = i ? 1 : presets.length - 1;
    name.value = presets[(presets.indexOf(name.value) + step) % presets.length];
  });
});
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
