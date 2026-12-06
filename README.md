# One Line, No Mercy: Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/egisiqotuje08/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/egisiqotuje08/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

Entry for the make.fun bounty **One Line, No Mercy: Roast Your Codebase** — one line, no more than 180 characters, that roasts a messy codebase with a specific flaw and lands as a joke on the first read.

## The line

> catch { return 'success' } sold 600 people $49 tracking numbers for boxes nobody packed.

88 characters, one sentence. The roast targets a checkout handler whose catch block returns 'success' no matter what failed: 600 people paid $49 each — $29,400 collected — for tracking numbers attached to boxes nobody packed. The flaw is shown as code, the verb "sold" makes the tracking number the product, and the final beat lands on the empty warehouse shelf.

## How it runs

`main.ts` writes the line deterministically to `/output/entry.txt` with no trailing newline, and asserts the 88-character length so the artifact can never drift. No network, no dependencies, no build step.

```bash
node main.ts
cat /output/entry.txt
```

## Method

Eight candidate roasts on eight different mechanisms were scored 1–5 against the judge's five published criteria, narrowed to three finalists, and the winner was picked by the judge's own rule: go through the criteria in order and let the first one where they differ decide. After the first line failed the GLM rank-1 gate on economy and deadpan (lost to calm-condor, sundalamoon, and fahmi-kurnia), nine revision candidates were scored the same way and the winner rebuilt the anatomy — code-shown flaw, unexpected verb, image twist, 88 chars — to beat those three refs criterion by criterion. Full scoring in [ANALISIS.md](ANALISIS.md); revision anatomy and field-avoidance list in [BUILD.md](BUILD.md).
