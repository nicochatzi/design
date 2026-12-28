# How htz writes

The model is `adding-an-app.md` in the website repo: one person showing another how something works.
"Zig grows the branches. React draws them and tells Zig where I put the food."

- Say what happens, in the order it happens. Short sentences, everyday words.
- First person is fine on the site: "I'd get the copy playing first." Not "we": htz is one person.
- Give an opinion as an opinion and a fact as a fact. If something is untested, say so.
- Name the thing you can do or hear, not how good it is.
- Same word for the same thing everywhere. A button called Freeze leads to a message that says frozen.

The one line for htz, wherever a description is needed:

> Small instruments you can play in the browser.

## Names

- **htz**: always lowercase, at the start of a sentence too. Never HTZ, Htz or Hz.
- **htz.dev**: the site. Use it only when you mean the address or the site itself. The maker is htz.
- **Products**: lowercase, in titles and in sentences: "halo has two layers". They are part of the look,
  and one spelling is easier to keep than two. If a sentence looks odd starting with one, turn it
  round: "In halo, each layer…".
- In plugin hosts the maker is `htz` and the plugin is `halo`, so both sort and search as written.
- Code follows its own language: `HaloProcessor` is fine. So is a file format that needs capitals.
- Other people's names keep their own spelling: Tempest, Logic Pro, Ableton Live.
- Before naming a product, say it aloud and search for it with "plugin" and "synth".

## Errors

Say what happened, then what to do. Two sentences at most, and no code unless someone can use it.

| Instead of                     | Write                                                                     |
| ------------------------------ | ------------------------------------------------------------------------- |
| Error: invalid preset version  | Couldn’t open warm-pad.halo. A newer halo saved it, so update halo first. |
| Oops! Something went wrong     | The sound engine stopped. Reload the page to start it again.              |
| MIDI permission denied by user | The browser blocked MIDI. Allow it in the site settings, then try again.  |

- Don't blame, apologise or joke. Someone may be on stage.
- If nothing was lost, say so: "Your last save is safe."
- If you don't know the cause, say what stopped working. Don't guess.

## Release notes

Newest first, in the product's page and in its repo. Write them for someone who plays the thing.

```md
## 0.3.0, 14 March 2027

Each layer now has its own envelope.

- Added: attack and release for each layer.
- Changed: the reverb tail is shorter. Older presets sound drier; raise Decay to get the tail back.
- Fixed: notes no longer hang when you stop the host while holding a chord.
- Known problem: resizing the window in Live 12 can leave a blank edge. Closing and opening it helps.
```

- The first line is the one thing worth knowing. Leave it out if there isn't one.
- Use only the kinds you need, in that order. Every line starts with one of those four words.
- If a saved sound or project changes, say so and say how to get the old result back.
- Leave out refactors and version bumps nobody can hear or see.
- Version numbers have three parts. The first changes when old projects can stop opening or sounding
  the same.

## Avoid

- Marketing words: powerful, seamless, intuitive, unleash, next-generation, considered.
- Claims nobody can check, and "coming soon". Say what exists today.
- Saying something is for sale or ready to download before it is.
- Exclamation marks, all-caps labels, rows of facts joined with dots, and emoji.
- Small headings above headings, and a sentence that repeats its heading.
