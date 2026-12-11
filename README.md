# Slides

My [Slidev](https://sli.dev) presentations, one folder per deck, sharing one pnpm workspace.

```sh
pnpm install
pnpm dev <deck>       # e.g. pnpm dev ai-engineering-workflow
pnpm build <deck>
pnpm export <deck>
```

The deck name can be omitted while there is only one. Extra flags go through to Slidev: `pnpm dev <deck> --port 4000`.

## Site

Every deck is published together at <https://slides.moisesrj.dev>, each one under `/<deck>/`, with an index of all decks at the root.

```sh
pnpm site:build    # every non-draft deck + index + thumbnails into dist/
pnpm site:preview  # serve dist/ locally with the Worker, on http://localhost:8787
pnpm site:deploy   # build and deploy to Cloudflare
```

Headmatter fields the index reads (`title`, `info`, `date`, `draft`) are described in `AGENTS.md`.

## New deck

Copy an existing deck folder, rename it and its `package.json` `name`, then run `pnpm install`.
Shared dependency versions live in the `catalog` of `pnpm-workspace.yaml`; decks reference them as `catalog:`.
