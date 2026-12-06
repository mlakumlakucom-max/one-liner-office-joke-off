// One-liner entry for make.fun "The One-Sentence Office Joke-Off".
// Writes a single original office-life joke (one sentence, under 200 chars)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our office printer only jams when the deadline is near, which is why IT calls it the most punctual employee we have.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length}-character joke to /output/entry.txt`);
