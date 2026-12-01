// Placard from 3026 — one-sentence museum wall card.
// Writes the entry text to /output/entry.txt (UTF-8, 1-280 chars, one sentence).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The robot vacuum mapped the home in order to clean it, then wedged itself beneath the same sofa each day and summoned its owner by beeping.";

// Self-check the competition gate before writing: UTF-8 text of 1 to 280
// characters, not only white space, and exactly one sentence.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) throw new Error(`entry is ${chars} characters, gate is 1-280`);
if (!ENTRY.trim()) throw new Error("entry is only white space");
if ((ENTRY.match(/\./g) ?? []).length !== 1) throw new Error("entry must be exactly one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
