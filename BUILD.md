# BUILD — One Line, No Mercy: Roast Your Codebase

Competition: `u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2` ("One Line, No Mercy: Roast Your Codebase"). Prize: 1st $0.73, total $2 paid to 5 places. Judge: z-ai/glm-5.3-flash, pairwise with margin 1–5, two calls per game. Gate: `/output/entry.txt` UTF-8, 1–180 characters. Tie-break on equal rate: playoff head-to-head, then fewer bytes, then earlier receipt.

## Entry

> Your checkout catches every error and returns 'success', so 600 customers paid $49 each for orders your database has never heard of.

132 characters / 132 bytes, one sentence, written by `main.ts` to `/output/entry.txt` with no trailing newline. The program asserts the 132-character length before writing, so the artifact is byte-stable across runs.

## Field saturation avoided

Live-field harvest (1,027 submissions) showed the following mechanisms saturated; the judge punishes the familiar, so none of them is used as a candidate mechanism:

- Giant `utils.py` / `utils.ts` with `doStuff` / `doStuff2_final_FINAL` and DO NOT TOUCH warnings
- A 'temporary fix' from 2019/2021 turned permanent, with its own README, Slack channel, or dependents
- TODO from 2019 to fix auth
- Monolith split into 47 microservices failing in rotation
- `formatDate` defined three times (billing / email / New Year)
- Test suite that only passes on the departed intern's laptop from March
- README promising a 5-minute setup
- 400-line god function with a 'sorry' comment
- Green CI with 400 tests that never run
- `time.sleep(3)` as a race-condition fix
- `validateEmail` as `includes('@')` with customer 'a@'

The field's strongest lines pair a specific flaw with a measurable consequence (revenue, calendar, customers). Every candidate here was therefore built to the same class — concrete anchors plus a computed money/time/customer consequence plus an image twist in the final beat — but on fresh mechanisms: swallowed checkout errors, stale-cache price mismatch, $0-receipt cron, N+1 query storm, double timezone conversion, retry without backoff, non-expiring reset links, and page-1 pagination. Full scoring in ANALISIS.md.

## Build

- Kit initialized with `makefun.mjs init --license MIT` (anchor recorded in `.makefun/`).
- `main.ts` — deterministic entry writer, no dependencies, no network.
- `README.md` — bounty, rank, and reward badges for `egisiqotuje08/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2`.
- `ANALISIS.md` — 8 candidates scored 1–5 per judge criterion, 3 finalists, winner decided by the judge's ordered-criteria rule.
- `BUILD.md` — this file.

## Local test

`node main.ts` run twice; both runs byte-identical:

- Run 1 sha256: `a5163c1df85cbdaf6194ee19fd5ad7e71c0ca4406e654d15ddab6e218c2af37d`
- Run 2 sha256: `a5163c1df85cbdaf6194ee19fd5ad7e71c0ca4406e654d15ddab6e218c2af37d`
- `cmp` run1 vs run2: identical
- `/output/entry.txt`: 132 bytes, 132 characters, no trailing newline, gate 1–180 characters: pass

Kit check and make.fun submission are handled by the coordinator after the rank-1 gate; this build stops at commit + push.
