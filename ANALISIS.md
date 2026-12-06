# ANALISIS — One Line, No Mercy: Roast Your Codebase

Judge: z-ai/glm-5.3-flash (deadpan senior engineer / comedy writer). Pairwise, two calls per game (both orders), margin 1–5. Tie-break on equal rate: playoff head-to-head, then fewer bytes, then earlier receipt. Gate: `/output/entry.txt` UTF-8, 1–180 characters.

Judge criteria, most important first:

1. Roasts a messy codebase or side project in a single line built on a specific mess a developer would recognize.
2. Lands the joke: a sharp turn, an exact detail or an unexpected comparison, funny on a first read.
3. Names a real, specific flaw instead of a vague insult, so the honesty stings and rings true.
4. Keeps every word working in one line under 180 characters, no filler, no second sentence.
5. Reads cleanly: clear phrasing, controlled punctuation, no setup the reader has to decode.

Design constraints applied to every candidate: at least 3 beats, 2–3+ concrete anchors (numbers, file names, times), the twist executed as an image in the final beat, a measurable consequence (money, time, or customers), 115–155 bytes, one sentence, English (the brief's language). Mechanisms saturated in the live field were excluded before scoring (see BUILD.md).

## 8 candidates scored per criterion (1–5)

| # | Mechanism | Candidate | Chars | C1 | C2 | C3 | C4 | C5 | Total |
|---|-----------|-----------|------:|---:|---:|---:|---:|---:|------:|
| 1 | Swallowed checkout errors | Your checkout catches every error and returns 'success', so 600 customers paid $49 each for orders your database has never heard of. | 132 | 5 | 5 | 5 | 4 | 5 | 24 |
| 2 | Stale-cache price mismatch | Your 30-day cache shows 4,000 customers last month's $9 prices, then checkout quietly charges them this month's $14. | 116 | 5 | 4 | 5 | 5 | 5 | 24 |
| 3 | Cron sends $0 receipts | Your 3am Sunday cron emails 12,000 customers a $0.00 receipt, and support has started calling it 'the weekly apology'. | 118 | 5 | 5 | 4 | 5 | 5 | 24 |
| 4 | N+1 query storm | Your orders page runs 1,400 queries to show 20 rows, so the dashboard takes 9 minutes and staff export to Excel to do their jobs. | 129 | 5 | 4 | 5 | 4 | 5 | 23 |
| 5 | Double timezone conversion | Your booking system converts UTC to local time twice, so 300 customers arrived 7 hours early and slept in the airport. | 118 | 5 | 4 | 5 | 5 | 4 | 23 |
| 6 | Payment retry without backoff | Your payment retry has no backoff, so one declined card fired 900 charge attempts in a minute and earned you a $2,000 processor fine. | 133 | 5 | 4 | 5 | 4 | 5 | 23 |
| 7 | Password-reset links never expire | Your password reset links never expire, and a 2022 link still logs in as admin — support found it in a customer's forwarded email. | 130 | 5 | 4 | 5 | 4 | 5 | 23 |
| 8 | Pagination always returns page 1 | Your API returns page 1 for every page number, so customers have seen the same 10 products since launch and call it 'the catalog'. | 130 | 5 | 4 | 4 | 5 | 5 | 23 |

Scoring notes:

- Candidate 1: three beats — catches every error / returns 'success' / 600 paid $49 each for phantom orders. The money is computed (600 × $49 = $29,400 collected for orders that do not exist), and the final beat is an image, not a summary: the database as the one party that never heard. C4 is 4 only because '$49 each' spends two words on the price anchor — worth it for C3.
- Candidate 2: the $9 → $14 gap is computed economy ($5 × 4,000 = $20,000 overcharged), and 'quietly charges' is deadpan. C2 is 4: the turn stings more than it laughs; there is no unexpected comparison, only a consequence reveal.
- Candidate 3: 'the weekly apology' is the sharpest nickname twist in the set (C2 = 5). C3 is 4: the flaw is specific but the consequence is embarrassment and support load, not money or lost orders.
- Candidate 4: 1,400 queries for 20 rows and a 9-minute dashboard are exact, and the Excel workaround is a true image. C2 is 4: the numeric setup is dense before the turn arrives.
- Candidate 5: sleeping in the airport is a strong final image, but 'converts twice' asks the reader to decode the mechanism before the payoff (C5 = 4), and the joke lands by consequence rather than a sharp turn (C2 = 4).
- Candidate 6: 900 attempts in a minute earning a $2,000 fine is computed and true. C2 is 4: a fine is a sting, not a turn.
- Candidate 7: the forwarded-email discovery is a real final-beat image. C2 is 4: the first clause states the flaw flatly, so the laugh arrives late.
- Candidate 8: 'the catalog' lands as a nickname, but the flaw's consequence is mild — customers see 10 products, nobody loses money (C3 = 4).

## 3 finalists

1. **Candidate 1 — swallowed checkout errors (24).** Profile 5/5/5/4/5.
2. **Candidate 3 — cron $0 receipts (24).** Profile 5/5/4/5/5.
3. **Candidate 2 — stale-cache price mismatch (24).** Profile 5/4/5/5/5.

All three total 24, so the winner is decided the way the judge brief instructs: go through the criteria in order and let the first one where they differ decide, unless a later one differs by much more.

- Candidate 1 vs candidate 3: C1 and C2 tie at 5. They first differ at C3 — phantom paid orders (5) against a $0 receipt embarrassment (4). Candidate 1 wins.
- Candidate 1 vs candidate 2: they first differ at C2 — the database that has never heard of the orders is a sharp turn (5) against a consequence reveal (4). Candidate 1 wins.
- Candidate 3 vs candidate 2: they first differ at C2, so candidate 3 takes second place; candidate 2's C3 edge does not outweigh an earlier-criterion loss.

No later criterion differs by much more in any pairing (all gaps are one point), so the ordered rule stands.

## Winner

> Your checkout catches every error and returns 'success', so 600 customers paid $49 each for orders your database has never heard of.

132 characters / 132 bytes — inside the 115–155 byte band, one sentence, no filler. Beats: (1) catches every error, (2) returns 'success', (3) 600 customers paid $49 each for orders the database has never heard of. Anchors: every error, 'success', 600, $49 each, database. Consequence computed: $29,400 taken for orders that were never recorded — the same specificity-plus-revenue class as the field's strongest lines, on a mechanism (exception-swallowing fake success) that the field has not saturated.

## REVISI gate GLM (7 Des 2026) — winner superseded

The winner above failed the GLM rank-1 gate (median-3, 60 valid calls): A win rate 0.833 with 6 big-call losses (lost calm-condor 9), Bavg 12.4 (lost sundalamoon 7.5, fahmi-kurnia 8.0), Cavg 17.5, Swiss median 44, P3W0L 0.569 — GATE FALSE. Diagnosis: explained mechanism + summary-image ending lost on economy and deadpan to calm-condor's person twist (92 chars), sundalamoon's exact-detail function (119 chars), and fahmi's unexpected verb "bribes" (52 chars).

Nine revision candidates were scored 1–5 per judge criterion (full table and ref-by-ref anatomy in BUILD.md §REVISI gate). Finalists: R1 swallowed-error ghost tracking (5/5/5/5/5 = 25), R2 charged-to-track (24), R6 reset-link third owner (24). R1 won both finalist duels at C2. The DELETE-without-WHERE candidate (R3, "promoted Tuesday's backup to oldest employee", 23) was cut before the final: C5 4 (half-beat decode on "oldest employee") plus classic-trope familiarity risk in a 1,027-entry field, while the swallowed-error family is harvest-verified fresh and already beat 5 of 6 A-refs.

### Revision winner

> catch { return 'success' } sold 600 people $49 tracking numbers for boxes nobody packed.

88 characters / 88 bytes, one sentence. Beats: (1) catch returns 'success' — flaw shown as code, (2) sold 600 people $49 tracking numbers — unexpected verb, the tracking number becomes the product, (3) boxes nobody packed — warehouse image twist, not a summary. Anchors: catch/'success', 600, $49, tracking numbers, boxes. Consequence computed: $29,400 taken from 600 people for orders that were never packed. Anatomy vs refs: beats calm-condor at C2/C3 with better economy (88 < 92), sundalamoon at C2 (88 < 119), fahmi at C3 (measurable sting vs no consequence; C1/C2 tie on code-shown flaw and unexpected verb).
