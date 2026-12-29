# htz design language

How htz.dev, the htz plugins and anything after them look. Read this before changing any interface.
This repo is the source of truth: projects install it, and changes are made here.
Values live in `css/`, not in this file. `pnpm gallery` shows them all. How to write is in `VOICE.md`.

## The idea

Ink, paper, signal. A quiet surface, one name in the signal colour, and something alive drawn in
thin lines. If a screen has a big mono name in sand, a drawing that moves with the sound, and
little else competing with them, it is htz.

Show, don't tell. Symbols, drawings and controls come first, and words stay hidden until someone asks
for them. A screen needs its name and short labels for its controls. Explanations go behind the info
button. Wording for search engines and screen readers goes in titles, descriptions and accessible names.

## Colour

Use the variables in `css/htz.css`. Never write a colour value anywhere else, so that one edit
changes every product.

| Variable              | Use                                                                    |
| --------------------- | ---------------------------------------------------------------------- |
| `--well`              | Deepest surface: code blocks, gaps between panels                      |
| `--ground`            | Page background, plugin displays                                       |
| `--panel`, `--raised` | Panels, then knob caps and an icon button under the pointer            |
| `--line`              | Thin separators, inactive tracks, the chosen segment or tab            |
| `--ink`, `--muted`    | Text, then secondary text and tree lines                               |
| `--signal`            | You are here: the name, current page, focus, cursor                    |
| `--action`            | You can use this: links and controls on the site                       |
| `--shade`, `--scrim`  | The shadow under a floating thing, and the dimmed page behind a dialog |
| Nine hues             | Data only: voice layers, modulation, syntax, channels                  |

- Dark is the default. `.light` is for the website; plugins are dark only, like the hosts around them.
- Signal is sand on dark and wine on light. Action is teal on dark and violet on light. Sand and
  teal are too close to the text once darkened for paper.
- Colour means something. If everything on a screen is coloured, mute the structure first.
- A hue keeps its meaning within a screen, so it can be learned once.
- Coral is for errors, clipping and recording. Never show an error in sand: sand is the name and the
  focus ring, so it says "you are here", not "this went wrong".
- An error also says in words what happened and what to do. Not everyone can see that it is coral.
- Text reaches 4.5:1 on its surface. On `--line` only ink does, so text on it is ink.
- In a plugin, a layer's hue tints its badge, value arcs, display, meter and keys together. Controls
  that all layers share stay ink, so colour says which part a control belongs to before its label does.
- Code: violet keywords, blue functions, moss strings, rose numbers, sky types, muted comments.

## Type

Sizes, weights and line heights are in `css/scale.css`. Seven sizes and one page name are enough;
more only look like mistakes next to each other.

- JetBrains Mono for names, numbers and code, and for everything on the website.
- Figtree for labels and sentences inside plugins, where space is tight and mono is too wide.
- Plugin text is `--type-12` and website text is `--type-16`: one is scanned, the other is read.
  `--type-12` is a whole pixel size, so it stays sharp, and it still fits a dense panel.
  Nothing goes under `--type-11`, which stops being legible.
- `--type-name` is for the one big name on a page. Two would compete.
- Regular for reading, medium for plugin labels, semibold for controls and headings, bold for names.
- `--lead-name` for names, `--lead-control` for anything on one line, `--lead-text` for sentences.
- Product and page names are lowercase: `plaits`, `halo`, `projects`. Everything else is sentence case.
- No all-caps labels, small headings above headings, or marketing copy. They add noise, not facts.

## Space and size

- Take gaps and padding from `--space-*`. Things that belong together sit closer than things that don't.
- Three steps have one job each, because plugins need them often: `--space-seam` between panels,
  `--space-control` inside controls, `--space-panel` inside panels.
- `--control-compact` is for plugins, where a pointer is precise and space is short.
  `--control-regular` is for the website. `--control-touch` is for anything a finger must hit first
  time, such as navigation on a phone.
- Everything is in px. A project's root font size must not resize a shared control.

## Shape and structure

- Show structure with the file tree on the site and with surface steps in plugins.
- No gradient decoration, or cards inside cards. A second box says nothing the first didn't.
- Shadows only under things that float: menus, help and dialogs. There a shadow is true, because the
  thing covers something else. A panel lies flat, so it has none.
- `--corner` on controls and panels, in plugins and on the site alike, so a control looks the same
  wherever it is. `--corner-outer` on outer panels, and on the
  surface around segments so the two curves stay parallel. `--corner-round` means a
  knob, a badge or a toggle, so shape tells you what a thing is.
- `--rule-thin` for separators. `--rule-thick` for the focus ring, which is `--signal` and sits
  `--space-2` away so that it shows on any surface.
- One large live display per instrument or layer. It is also a control you can drag.

## Buttons

An outline points at the few things that act. Outlining every button made dense plugin panels busy,
so there are three kinds, and only the first has a border.

- **Action buttons** have a text label and do something: Generate, Freeze, Save scene. They are
  outlined.
- **Icon buttons**, including previous and next arrows, have no border. The icon is enough, and it
  always has a name for screen readers. The site's `[ ]` theme switch is one; its brackets stay.
- **Segmented choices and tabs** sit together on one shared surface, because they are one control with
  several answers. The surface is `--ground` on a panel and `--panel` on the page, so it always shows.
  The chosen one is a shaded step, not a border.

Panels, displays, dialogs, notices and other containers never get an outline: surface steps separate
those.

Tone is `--action` on the site and `--ink` in plugins, where a hue means data.

| State        | Action button                                                | Icon button                          | Segment or tab                               |
| ------------ | ------------------------------------------------------------ | ------------------------------------ | -------------------------------------------- |
| Off          | Tone text, `--rule-thin` border in `--muted` at 40%, no fill | `--muted` icon, no fill              | `--muted` text, no fill                      |
| Hover        | Border takes the tone                                        | `--raised` fill, icon takes the tone | Text turns `--ink`, no fill                  |
| On or chosen | Border takes the tone, tone fills it at 10%                  | `--line` fill, `--ink` icon          | `--line` fill, `--ink` text                  |
| Focus        | The state it is in, plus the focus ring                      | Same                                 | Same, with no gap, so it covers no neighbour |
| Unavailable  | The whole button at 40%, and it ignores the pointer          | Same                                 | Same                                         |

- A chosen state always changes two things, the fill and the text or icon. Either alone is too faint,
  most of all on paper. Never use `--raised` for it: that step is for hover.
- Hover never looks chosen, so you can tell where the pointer is from what is on.
- `--line` carries `--ink` only. `--muted` and the hues do not reach 4.5:1 on it.
- All three heights share these states. Compact uses `--type-12` and `--space-control` at the sides,
  regular `--type-14` and `--space-12`, touch `--type-14` and `--space-16`. An icon button is square.
  A segmented control is that height in total, with `--space-2` around its segments.

## Plugin panels

One panel had equal knobs in an even grid with gaps between them. It looked like a toolkit demo,
because nothing said what mattered. These rules keep a panel ranked, full and our own.

- **Two knob sizes.** Large for the one to three controls a person reaches for first, small for the
  rest. Size is the ranking, so equal knobs claim equal weight. A third size looks like a mistake.
- **No empty space.** The display takes what its panel has left, and panels take what the window has
  left. An empty area looks like something that failed to load.
- **The window resizes.** Lay it out with flex and grid, never fixed positions, and stack the panels
  when it is narrow. Save the size with the plugin's state, so a session opens as it was left.
- **The display is the product's own drawing** of what it does to the sound. If it could be a
  screenshot of another maker's device, draw another.
- **A number that follows the sound is a meter.** Nobody reads digits that change every frame. It
  takes its layer's hue and stands upright beside the display it measures, as tall as the display.
  Under a label or in a header it reads as part of the title. One that goes both ways fills from a
  mark in its middle, up for more and down for less. The exact value is its tooltip and what a screen
  reader hears.
- **A layer's badge mutes it.** The badge already names the layer, so muting needs no second switch.
  Muted, the badge is the chosen step, `--line` with `--ink`, and the layer's display, meter and knobs
  fade to 40% but keep working, so a muted layer can still be set.
- **A knob's label turns into its value** under the pointer, on focus and while it turns, so there is
  no row of numbers under the knobs. Double-click puts a knob that has a middle back there.
- **An effect's power button is bypass.** It is an icon button in the header, on while the effect works.
- **Presets are one control**, in the header and the same in every plugin: previous, name, next, import
  and export on one surface, like segments. The name opens the whole list as a menu, under group
  headings when presets have groups. Arrows alone make someone step through every preset to find one.
- **A menu item has a segment's states.** The chosen one also has a check mark: in a long list the
  shaded step alone is slow to find.

## Drawing and motion

- Draw with `--rule-thin` to `--rule-thick` lines. The active line is brighter and thicker; its
  neighbours fade.
- Things move because of sound, state or touch. Nothing loops for decoration.
- Interface changes use `--motion`: long enough to follow, short enough not to wait for. It is
  already off when the system asks for reduced motion. Drawings in code must check for that themselves.
- Displays show the real signal or parameters. If one is only schematic, say so in the code.

## Identity

The drawings are in `identity/svg/` and hold no colours: ink parts take the text colour and signal parts
take `--signal`. Put them inline so they follow the theme, with a name for screen readers, or hidden from them next to the same word.

**Symbol.** One bar, then two, then four. Each row repeats twice as often as the one above, which is an
octave, and frequency is what hertz counts. It also branches like the file tree.

**Wordmark.** The h and t are JetBrains Mono Bold as outlines, with even gaps. The z is our own: two level
bars and a slanted piece between them that touches neither, like the rows of the symbol. Its bars are as
thick as the crossbar of the t. No font has this z, so always use the drawing for the name as a mark.
In a sentence, htz is ordinary text.

**Lockup.** The symbol stands on the baseline and is exactly as tall as the z, so its top bar runs on
into the crossbar of the t. Don't resize or respace the parts; use `lockup.svg`.

| Use                                             | File            | Smallest               |
| ----------------------------------------------- | --------------- | ---------------------- |
| First meeting: about page, post images, a video | `lockup.svg`    | 24px high              |
| Where htz is already known, or space is short   | `wordmark.svg`  | 16px high              |
| A square: avatar, large icon                    | `symbol.svg`    | 28px                   |
| A square of 16px, or 32 and 48                  | `symbol-16.svg` | 16px, whole multiples  |
| A product                                       | its own icon    | the same as the symbol |

- Clear space on every side is half the symbol's height. Beside a product name in a plugin header, a
  normal gap is enough.
- In colour, only the top bar and the letters are `--signal`; the other bars are ink. That works on
  `--well`, `--ground` and `--panel`, dark and light.
- In one colour, set `--signal: currentColor` on it. Use this for print, engraving, a stamp, or on a
  photo, in ink or in paper and nothing else.
- Icons outside a page sit on a `--ground` square, dark everywhere, so they look the same in every tab.
- Don't redraw, tilt, outline, animate for decoration, close the gaps in the z, or set the mark in a font.

**Product icons** share the symbol's bars. To draw the next one:

1. Pick one thing the product shows or does: halo is a ring, plaits is woven strands, tempctl is six
   pads, midimon is notes on a roll, over is sheets laid over each other, llax is a post passing in front of a mountain. Never an initial, a knob or a waveform: every product has those.
2. Use a grid of 14 by 14. In `name.svg` a step is 4 units, so the drawing is 56 by 56 and reaches two
   opposite edges.
3. Only upright and level rectangles, 2 or more steps thick, with 1 step between neighbours. No curves
   or diagonals. Five to nine pieces.
4. One thing is signal: the note that sounds, the pad you hit, one strand. All the rest is ink.
5. It must read in one colour. If it only works because of the signal part, change the shapes. That is
   why plaits crosses upright and level strands: rows alone looked like a brick wall.
6. Draw `name-16.svg` for 16px: 1px empty all round and every edge on a whole pixel. Don't scale down.
7. Put it beside the others at 16px. If two can be mixed up, change the new one.

Then add its name to `identity/export.mjs` and a line to `identity/social.json`, and run `pnpm run export`.

**Exported files** are in `identity/export/`. Never edit them.

| Folder or file                                  | For                                                   |
| ----------------------------------------------- | ----------------------------------------------------- |
| `*/favicon.svg`, `favicon.ico`                  | Browser tabs. Link both; the `.ico` is for older ones |
| `*/apple-touch-icon.png`                        | Home screen on iPhone and iPad                        |
| `*/icon-512.png`                                | Web app manifest, with purpose `any maskable`         |
| `*/plugin-mac.png`                              | `ICON_BIG` in JUCE on the Mac. Give no `ICON_SMALL`   |
| `*/plugin-windows.png`, `plugin-windows-16.png` | `ICON_BIG` and `ICON_SMALL` in JUCE on Windows        |
| `htz/avatar.png`                                | GitHub and other profiles, square or round            |
| `social/*.png`                                  | Link previews for the site and each product           |

Finder shows the plugin icon on a standalone app. It draws `.vst3` and `.component` files as plain
documents whatever icon they hold.

**Social images** are 1200 by 630 and made from data. For posts, write a list such as
`[{ "file": "my-post", "title": "How a growing branch makes a sound" }]` and run
`pnpm exec htz-export posts.json public/social`. It needs two packages that `@htz/design` does not install
for you: `pnpm add -D fontkit @resvg/resvg-js`. A long title gets smaller, down to 44px, and only then is cut.

**Product page:** start from `gallery/product.html`. Everything marked as a placeholder must be replaced
or removed before the page goes out.

## Before you finish

1. Run `htz-check`. It finds colours outside `htz.css`, but not colour names, bare numbers or a
   variable with the wrong meaning. Look for those yourself.
2. Text reaches 4.5:1 against its surface.
3. Look at it: dark and light on the website, product size and 390px wide for plugins.
4. Reuse an existing component before adding one: `components/` on the website,
   `shared/ui/instrument/` in software.
