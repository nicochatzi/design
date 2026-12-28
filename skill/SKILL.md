---

name: htz-design
description: The htz design language. Use when creating or changing anything people see from htz - htz.dev, the plugins (such as halo and plaits), their web apps, demos, pages, documents or images - and when choosing colours, type, spacing or motion, using the htz name, logo or product icons, or writing its error messages, release notes and descriptions.
---

# htz design

1. **Read `DESIGN.md`** in full. In a project that installs the system it is
   `node_modules/@htz/design/DESIGN.md`, which matches the version in use. Otherwise it is
   `../DESIGN.md` from this file's real location. Values are beside it in `css/htz.css` and
   `css/scale.css`.
2. **Reuse before adding.** Search the project for an existing component, then for a variable. Never
   write a colour value, and take sizes, spacing and motion from `scale.css`.
3. **Run the check:** `pnpm exec htz-check` from the project root. Fix what it finds. If a value truly
   cannot use a variable, put `htz-allow: <reason>` in a comment on the line or the line above.
4. **Look at the result** in a browser: dark and light on the website, product size and 390px wide for
   plugins. Compare it with "The idea" in `DESIGN.md`. If you could not look, say so.

## Names, icons and images

Read "Identity" in `DESIGN.md` before using or drawing any of these, and `VOICE.md` before writing words
people will read. In a project, all paths start at `node_modules/@htz/design/`.

| You need                              | Use                                                               |
| ------------------------------------- | ----------------------------------------------------------------- |
| The htz name or symbol on a page      | `identity/svg/lockup.svg`, `wordmark.svg` or `symbol.svg`, inline |
| An icon at 16, 32 or 48px             | The `-16.svg` drawing, never the large one made smaller           |
| Favicon, web app, plugin icon, avatar | `identity/export/<htz or product>/`. Copy the files as they are   |
| A link preview                        | `identity/export/social/`, or `htz-export` with your own data     |
| A product page                        | `gallery/product.html` and `gallery/product.css` as the start     |
| An error, release note or description | `VOICE.md`                                                        |

- Never redraw, recolour or retype the marks, and never invent an icon in a product repo. A new product's
  icon is drawn in this repo with the steps in `DESIGN.md`, and the owner decides.
- Never write that a product is for sale, released or downloadable unless the owner said so.

If the project does not install `@htz/design` yet, follow its own copy of the rules and say so. Do not
copy files from here into it.

## When something is missing

Build it in the product, from the shared variables. Propose it here only if a second product would
use it, or the owner asks:

1. Work on a branch in the htz design repo, never in `node_modules`.
2. Change `css/`, `identity/` or `DESIGN.md`, give a new rule its reason, and show it in `gallery/`.
3. Run `pnpm run export` if a drawing or colour changed, then `pnpm run check`. Look at the gallery in dark and light at 1280 and 390px.
4. Open a pull request with before and after images. The owner decides.

Keep secrets, client details and unreleased work out of this repo. It is public.
