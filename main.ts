// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// A sticky note for whoever shuffles in first: warm first, funny second,
// and proof of love measured in biscuits not eaten. Written to
// /output/entry.txt. Gate: UTF-8 text, 1-140 characters, not only space.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Morning! You're still my favourite part of the day — I even hid the good biscuits from myself so there'd be one left for you.";

// Refuse anything the gate would reject, so the note lands exactly as stuck.
if (entry.trim().length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`note is ${entry.length} chars; gate needs 1-140, one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/140 chars, ${140 - entry.length} to spare)`);
