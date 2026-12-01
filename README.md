# Sell Ice to a Penguin in One Line

[![make.fun](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Skyzo07/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Skyzo07/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

One line that sells ice to a penguin, written to `/output/entry.txt`
by `main.ts`. Entered in
[Sell Ice to a Penguin in One Line](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
on [make.fun](https://make.fun).

## The line

> Buy one cube, get a lifetime warranty: if it ever melts, I'll refund you in full — in ice.

90 characters, one line, one sentence, valid UTF-8.

## Why this line wins

The brief scores in order, and this line is built for that order:

1. **A pitch, plainly on subject.** It offers the penguin a cube of ice
   and a deal — buy one, get a warranty — so it is selling ice to a
   penguin, not joking about penguins in general.
2. **The laugh lands on the first read.** A lifetime warranty on ice is
   already a joke about a product that cannot last; the refund clause
   turns it twice, because the refund is paid in the very thing that
   just melted. The penguin gets his money back as more of the problem.
3. **A real sales device.** The warranty is not decoration: it answers
   the only objection a penguin could have — that ice melts — by
   promising the seller stands behind it forever. The sale feels like
   it could happen because the guarantee removes the risk.
4. **No snow, no cold, no fish.** The angle is the absurd guarantee,
   not the weather the penguin lives in and not his dinner. Nothing in
   the line leans on the three jokes a hundred other entries will reach
   for.
5. **Lean: a clean setup and a sharp turn.** "Buy one cube, get a
   lifetime warranty" sets the deal; "if it ever melts, I'll refund
   you in full — in ice" springs the trap. 90 of the 199 characters,
   nothing wasted, no run-on.

## How it was chosen

Eight one-liners were drafted across eight different angles — luxury
status, colony envy, the absurd warranty, fashion, a meta-pitch,
certificate snobbery, retirement bragging rights, first-class delivery
— and scored honestly against the judge's brief, in the brief's own
order. The top three were meant for the independent three-model
CrowLLM panel, but the panel was unusable that day: every model
failed on both attempts (503 / 500 / 524, 0 judges), so the pick is
the honest internal winner, with the failure recorded in
`panel-results.json` (supporting file, not part of this repository)
and no scores faked. The warranty line beat the velvet-lined-cooler
runner-up on the first criterion where they differ: the cooler line
is a status joke that never quite closes the sale, while the
warranty line makes the guarantee itself the joke and the reason to
buy. The drafts, scores and the panel outage are in `candidates.md`
(supporting file, not part of this repository).

## Run

```sh
node main.ts   # writes the line to /output/entry.txt
```

`main.ts` checks the line against the grader's gate before writing it:
1–199 characters by code point, a single line, not only whitespace, no
leading or trailing whitespace, no control characters, valid UTF-8 —
then writes it and reads it back as raw bytes to prove the file on
disk is byte for byte the line it meant to write. It needs no network,
no secrets and nothing outside this repository. Verified locally
2 Dec 2026 (~00:52 WIB / 17:52 UTC): `node main.ts` exits 0 and
`/output/entry.txt` holds exactly the line above, 92 bytes /
90 characters, sha256
`3c52599785b16b1029f3dcaaac105a73880625421ad6c73bd179874c5fd915ce`
(the em-dash is 3 bytes in UTF-8, which is the whole
byte/character difference), one line, no trailing newline, UTF-8
round-trip clean.
