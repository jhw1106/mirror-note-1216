// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Writes one bathroom-mirror note for whoever finds it in the morning to /output/entry.txt for the judge to weigh.
// Gate: UTF-8 text, 1-140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Morning! You're still my favourite part of the day \u2014 I even hid the good biscuits from myself so there'd be one left for you.";

// Refuse anything the gate would reject, so the text lands exactly as written.
if (entry.trim().length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars; gate needs 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/140 chars)`);
