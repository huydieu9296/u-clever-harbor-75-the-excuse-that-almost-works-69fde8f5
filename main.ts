// The Excuse That Almost Works — make.fun text bounty
// Writes the single-line excuse to /output/entry.txt.
//
// The brief: one line of plain text, at most 20 words, the excuse a gamer
// texts the boss to skip work on GTA 6 launch week. It has to read like
// something a real person would send in a hurry, and a tired manager who
// has heard every excuse twice has to almost believe it.
//
// The angle: no dead grandmother, no flat tyre, no sudden fever. A boring,
// specific, domestic snag — the neighbour locked out *again*, and only the
// sender holds the spare key. The "again" does the comedy: this has happened
// before, it will happen again, and right now the sender is stuck waiting
// for a locksmith instead of being at work. Short, plain, no setup, no
// signature, no mention of the game at all — which is exactly why a manager
// would almost buy it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My neighbour's locked himself out again and I'm the only one with a spare key, waiting for the locksmith now";

// Gate checks, enforced before writing anything.
const words = ENTRY.trim().split(/\s+/).length;
if (words > 20) {
  throw new Error(`entry is ${words} words, over the 20-word cap`);
}
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const here = dirname(fileURLToPath(import.meta.url));
void here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars, ${words} words)`);
