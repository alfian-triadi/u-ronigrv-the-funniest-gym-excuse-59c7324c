import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why this line is funny: the smartwatch plays the proud coach, praising
// 12,000 steps, while the punchline quietly confesses the "training" was
// just repeated trips to the fridge. The watch's praise is the setup; the
// fridge is the payoff, landing on the very last words.
const ENTRY =
  "I was going to the gym, but my smartwatch congratulated me on 12,000 steps and I didn't have the heart to tell it most of those were trips to the fridge.";

const OUT = "/output/entry.txt";

// Gate: the entry must be a single line of 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters; the gate allows 1-200.`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("Entry must be one non-empty line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, ENTRY + "\n", "utf8");

// Round-trip check: read the file back and compare byte for byte.
const back = readFileSync(OUT, "utf8");
if (back !== ENTRY + "\n") {
  throw new Error("Round-trip verification failed: entry.txt does not match the entry.");
}

console.log(`Wrote ${ENTRY.length}-character entry to ${OUT}`);
