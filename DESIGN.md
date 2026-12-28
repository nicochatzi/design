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
| `--panel`, `--raised` | Panels, then knob caps and other solid parts                           |
| `--line`              | Thin separators, inactive tracks, a menu row under the pointer         |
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
  wherever it is. `--corner-outer` on outer panels only. `--corner-round` means a
  knob, a badge or a toggle, so shape tells you what a thing is.
- `--rule-thin` for separators. `--rule-thick` for the focus ring, which is `--signal` and sits
  `--space-2` away so that it shows on any surface.
- One large live display per instrument or layer. It is also a control you can drag.

## Buttons

Buttons are outlined everywhere. An outline marks something you can press without adding another
surface, so a panel full of buttons stays quiet and the drawing stays the brightest thing on it.

Only buttons get an outline, including a row of them for exclusive choices. Panels, displays,
dialogs, notices and other containers never do: surface steps separate those. If everything had an
outline, it would no longer say "press this".

A button has one tone: `--action` on the site, `--ink` in plugins, where a hue means data.

| State       | Look                                                                |
| ----------- | ------------------------------------------------------------------- |
| Off         | Text in the tone, `--rule-thin` border in `--muted` at 40%, no fill |
| Hover       | The border takes the tone                                           |
| On          | The border takes the tone, and the tone fills the button at 10%     |
| Focus       | The state it is in, plus the focus ring                             |
| Unavailable | The whole button at 40%, and it does not answer the pointer         |

- Hover has no fill and on does, so a button under the pointer never looks switched on.
- All three heights share these states. Compact uses `--type-12` and `--space-control` at the sides,
  regular `--type-14` and `--space-12`, touch `--type-14` and `--space-16`.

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
