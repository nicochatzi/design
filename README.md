# htz design

The shared design system for htz: language, identity and components. The components do not exist yet.

- `DESIGN.md`: the idea, the rules and the reasons
- `VOICE.md`: how to write names, errors and release notes
- `css/`: colours, scales and fonts
- `identity/`: the wordmark, symbol and product icons, and the images exported from them
- `gallery/`: everything on one page, and the product page template
- `check/`: finds colours written outside `htz.css`
- `skill/`: instructions for Claude Code and Codex

## Use it

Install a fixed commit or tag as a Git dependency. There is no build step and nothing runs on install.

```css
@import "@htz/design/fonts.css";
@import "@htz/design/htz.css";
@import "@htz/design/scale.css";
```

These only set variables and load fonts, so nothing changes until you use them. Dark is the default;
put `class="light"` on `<html>` for light.

Drawings and images are at `@htz/design/identity/…`; `DESIGN.md` says which to use where.

Fail on stray colours with `htz-check`, or `htz-check src ':!src/vendor'` for certain paths.

The code is MIT licensed; the htz name and logo are not covered. JetBrains Mono and Figtree are under the SIL Open Font License. A product that ships the font files must
also ship `@htz/design/fonts-licence.txt`.

## Work on it

```sh
pnpm install
pnpm gallery     # open the gallery
pnpm run export  # make the images again after changing a drawing, a colour or a line
pnpm run check   # formatting, tests, colours and a gallery build; CI runs the same
```
