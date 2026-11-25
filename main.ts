// The GPS Swears It Was a Shortcut — the GPS's one-line excuse for sending
// the driver down the wrong road. Writes the excuse to /output/entry.txt.
// The bounty caps the entry at 200 characters; refuse to emit an over-long one.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The map swore this cemetery was a shortcut, and the residents never complain about traffic — they just lie there and judge my routing.";

// The gate checks /output/entry.txt is UTF-8 text of 1 to 200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} characters, outside the 1-200 limit`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line of plain text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
