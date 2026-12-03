// Planet Earth v2.0 Patch Notes — make.fun entry (program/v1).
//
// Writes a single patch note for Planet Earth v2.0 to /output/entry.txt.
// The text is a fixed constant: no network, no clock, no randomness, so
// every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const PATCH_NOTE =
  "v2.0: added an undo button for emails sent in anger. Known issue: the button only works before you press send.";

// Gate self-check: the sealed scorer accepts 1–180 characters of UTF-8
// text, not only whitespace, on a single line. Fail loudly instead of
// writing an invalid entry.
if (PATCH_NOTE.length < 1 || PATCH_NOTE.length > 180) {
  throw new Error(`patch note is ${PATCH_NOTE.length} chars, outside the 1-180 gate`);
}
if (PATCH_NOTE.trim().length === 0) {
  throw new Error("patch note is only whitespace");
}
if (PATCH_NOTE.includes("\n") || PATCH_NOTE.includes("\r")) {
  throw new Error("patch note must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PATCH_NOTE, "utf8");
