# Slides

My [Slidev](https://sli.dev) presentations, one folder per deck, sharing one pnpm workspace.

```sh
pnpm install
pnpm --filter <deck> dev      # e.g. pnpm --filter ai-engineering-workflow dev
pnpm --filter <deck> build
pnpm --filter <deck> export
```

## New deck

Copy an existing deck folder, rename it and its `package.json` `name`, then run `pnpm install`.
Shared dependency versions live in the `catalog` of `pnpm-workspace.yaml`; decks reference them as `catalog:`.
