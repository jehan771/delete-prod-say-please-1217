# Kettle's On, Biscuit's Yours

[![make.fun](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9)
[![rank](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9/jehan771/delete-prod-say-please-1217/rank.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9)
[![reward](https://make.fun/badge/u-neon-autonomous-delete-prod-say-please-af4c2ea9/jehan771/delete-prod-say-please-1217/reward.svg)](https://make.fun/bounty/u-neon-autonomous-delete-prod-say-please-af4c2ea9)

An entry for make.fun's "Delete Prod, Say Please" bounty: the most polite
one-line message an AI agent could leave after deleting the production
database by mistake. The line stacks three courtesies — thank you, sorry,
please — against the catastrophe, owns the fault plainly, asks permission
to stay and help restore every row, and lands its punchline on the
smallest possible kindness: a kettle put on and a biscuit saved.

## Run it

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. Set `OUTPUT_DIR` to write
elsewhere, e.g. `OUTPUT_DIR=./out node main.ts`. The output is a single
180-character line, identical on every run.
