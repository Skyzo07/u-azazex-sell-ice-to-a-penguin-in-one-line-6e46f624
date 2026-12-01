// Sell Ice to a Penguin in One Line — entry program.
//
// Writes the pitch to /output/entry.txt, the one text the judge reads.
// No network, no secrets, nothing outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Buy one cube, get a lifetime warranty: if it ever melts, I'll refund you in full \u2014 in ice.";

// The gate the sealed scorer applies: UTF-8 text of 1 to 199 characters,
// not only whitespace, a single line. Check it before writing so a bad
// line fails loudly here instead of silently on the server. The line is
// 90 characters by code point; the em-dash is 3 bytes in UTF-8, so the
// file is 92 bytes — the gate counts characters, not bytes.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`line is ${chars.length} characters, gate needs 1-199`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE !== LINE.trim() || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no surrounding whitespace");
}
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
  throw new Error("line holds a control character");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back as raw bytes and prove the file on disk is byte for byte
// the line we meant to write.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt is not the line");
}
console.log(`wrote ${chars.length} characters to /output/entry.txt`);
