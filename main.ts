// One-liner entry for make.fun "The One-Sentence Office Joke-Off".
// Writes a single original office-life joke (one sentence, under 200 chars)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our office printer only jams when the deadline is near, which is why IT calls it the most punctual employee we have.";

// The gate requires 1-199 characters, exactly one sentence, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`Joke must be 1-199 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0 || (JOKE.match(/\./g) ?? []).length !== 1) {
  throw new Error("Joke must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length}-character joke to /output/entry.txt`);
