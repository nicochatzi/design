# htz design language

How htz.dev, the htz plugins and anything after them look. Read this before changing any interface.
This repo is the source of truth: projects install it, and changes are made here.
Values live in `css/`, not in this file. `pnpm gallery` shows them all.

## The idea

Ink, paper, signal. A quiet surface, one name in the signal colour, and something alive drawn in
thin lines. If a screen has a big mono name in sand, a drawing that moves with the sound, and
little else competing with them, it is htz.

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
- In a plugin, a layer's hue tints its badge, value arcs, display and keys together.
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

## Drawing and motion

- Draw with `--rule-thin` to `--rule-thick` lines. The active line is brighter and thicker; its
  neighbours fade.
- Things move because of sound, state or touch. Nothing loops for decoration.
- Interface changes use `--motion`: long enough to follow, short enough not to wait for. It is
  already off when the system asks for reduced motion. Drawings in code must check for that themselves.
- Displays show the real signal or parameters. If one is only schematic, say so in the code.

## Before you finish

1. Run `htz-check`. It finds colours outside `htz.css`, but not colour names, bare numbers or a
   variable with the wrong meaning. Look for those yourself.
2. Text reaches 4.5:1 against its surface.
3. Look at it: dark and light on the website, product size and 390px wide for plugins.
4. Reuse an existing component before adding one: `components/` on the website,
   `shared/ui/instrument/` in software.
