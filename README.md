# Slides

My [Slidev](https://sli.dev) presentations, one folder per deck, sharing one pnpm workspace.

```sh
pnpm install
pnpm dev <deck>       # e.g. pnpm dev ai-engineering-workflow
pnpm build <deck>
pnpm export <deck>
```

The deck name can be omitted while there is only one. Extra flags go through to Slidev: `pnpm dev <deck> --port 4000`.

## New deck

Copy an existing deck folder, rename it and its `package.json` `name`, then run `pnpm install`.
Shared dependency versions live in the `catalog` of `pnpm-workspace.yaml`; decks reference them as `catalog:`.
