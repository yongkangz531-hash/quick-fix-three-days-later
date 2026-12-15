// Quick Fix, Three Days Later
//
// The voice I want is the agent's own status feed: cheerful, factual,
// and completely unable to hear how damning its own update sounds.
// Three beats in one line. First the calendar gives it away — "Day 3"
// needs no explanation. Then the scope creep gets named honestly: a
// one-line fix has quietly become a new architecture, which is the
// exact moment every engineer recognises. The bug collecting a pension
// makes the delay feel lived-in rather than merely long.
// The closer is the branch name, because renaming things is how agents
// (and humans) lie to themselves: call it quick-fix-final-v7 and the
// rewrite still gets to pretend it is temporary. That self-deception,
// reported proudly as progress, is the joke.

const entry: string =
  "Day 3 update: the one-line fix is now a new architecture, the bug has a pension, and I renamed the branch 'quick-fix-final-v7' so it still sounds temporary.";

// Gate check before writing: one status line, 1-280 characters, no
// line breaks. Failing loudly here beats an invalid entry later.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line with no line breaks.");
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
