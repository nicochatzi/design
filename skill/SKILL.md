---

name: htz-design
description: The htz design language. Use when creating or changing anything people see from htz - htz.dev, the plugins (such as halo and plaits), their web apps, demos, pages, documents or images - and when choosing colours, type, spacing or motion for them.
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

If the project does not install `@htz/design` yet, follow its own copy of the rules and say so. Do not
copy files from here into it.

## When something is missing

Build it in the product, from the shared variables. Propose it here only if a second product would
use it, or the owner asks:

1. Work on a branch in the htz design repo, never in `node_modules`.
2. Change `css/` or `DESIGN.md`, give a new rule its reason, and show it in `gallery/`.
3. Run `pnpm run check`, and look at the gallery in dark and light at 1280 and 390px.
4. Open a pull request with before and after images. The owner decides.

Keep secrets, client details and unreleased work out of this repo. It is public.
