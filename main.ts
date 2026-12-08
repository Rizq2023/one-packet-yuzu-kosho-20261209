// One packet of instant noodles, lifted by a single condiment.
// The whole entry is the sentence below; this program only has to
// place it where the harness looks for it, unchanged every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_LIMIT = 180;

const sentence =
  "Stir a pea-sized dab of yuzu kosho in off the heat: lemon-peel perfume and green-chili bite cut the fatty broth, leaving springy strands bright, salty, restaurant-sharp.";

function assertGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > CHARACTER_LIMIT) {
    throw new Error(`entry is ${text.length} chars, limit is ${CHARACTER_LIMIT}`);
  }
}

function assertCleanWhitespace(text: string): void {
  // The gate counts characters, so stray padding would waste budget
  // and a line break would break the one-sentence shape.
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\r\n\t]/.test(text)) {
    throw new Error("entry must stay on one line without tabs");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain doubled spaces");
  }
}

assertGate(sentence);
assertCleanWhitespace(sentence);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, sentence, "utf8");

// Read the file back and compare it byte for byte with the sentence
// we meant to ship, so a truncated or mangled write fails loudly
// here instead of silently reaching the judge.
const writtenBack = readFileSync(OUTPUT_PATH, "utf8");
if (writtenBack !== sentence) {
  throw new Error("read-back does not match the entry sentence");
}
console.log(`wrote ${sentence.length} characters to ${OUTPUT_PATH}`);
