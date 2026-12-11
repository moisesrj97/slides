# Slides

Slidev decks, one folder per deck, in one pnpm workspace. A folder is a deck when it has a `slides.md`.
See `README.md` for the commands.

## Publishing

All decks are published together at https://slides.moisesrj.dev by a Cloudflare Worker (`wrangler.jsonc`).

- A deck is served at `/<folder name>/`, so renaming a deck folder breaks every link already shared to it.
- The home page lists the decks, newest first, with a thumbnail of their first slide. It reads the headmatter (the frontmatter of the first slide):
  - `title`: card title (defaults to the folder name).
  - `info`: one-line description, as plain text.
  - `date`: `YYYY-MM-DD`, the date the talk was given; it orders the list.
  - `draft: true`: the deck is neither built nor deployed, so it is not online at all. Use it for a deck in progress.
- Reference files from `public/` with an absolute path in markdown or template attributes (`<img src="/me.png">`): Slidev prefixes them with the deck's base. A path built in JavaScript (`:src="'/me.png'"`) is not prefixed and breaks once deployed.
- `worker/index.js` only runs when no file matches: it answers a page load on `/<deck>/<slide>` with that deck's `index.html`. Do not add `_redirects`: on Workers they override existing files.
