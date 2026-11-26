# The Excuse That Almost Works

[![make.fun](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5.svg)](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)
[![rank](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/huydieu9296/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)
[![reward](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/huydieu9296/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)

The single line a gamer texts the boss to get out of work during GTA 6 launch week. One line of plain text, at most 20 words, reads like something a real person would send in a hurry — judged by a tired manager who has heard every excuse twice.

## The entry

> My neighbour's locked himself out again and I'm the only one with a spare key, waiting for the locksmith now

20 words, 108 characters, one line. No dead grandmother, no flat tyre, no sudden fever — a boring, specific domestic snag instead. The word "again" does the comedy: this keeps happening, and right now the sender is stuck waiting for a locksmith instead of being at work. No setup, no explanation, no signature, and no mention of the game at all — which is exactly why a manager would almost buy it.

## How it runs

`main.ts` (Node 22+, no network, no dependencies) writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`, and enforces the gates itself before writing: at most 20 words, 1–140 characters, a single line.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the program that writes the entry
- `entry.txt` — the entry text itself
- `package.json` — package metadata
- `LICENSE` — MIT
