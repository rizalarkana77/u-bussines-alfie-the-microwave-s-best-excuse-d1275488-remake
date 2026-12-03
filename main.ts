// The Microwave's Best Excuse (remake) - one-line entry program.
// Node 22, standard library only, no network.
//
// The competition wants one line (max 280 characters): the excuse a
// microwave offers when the food comes out cold. This program writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt and checks the gate:
// plain ASCII, single line, 1-280 characters, not blank.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I beeped three times, spun for two minutes, and your burrito is still frozen in the middle - at some point this is a you problem.";

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(folder, { recursive: true });
const target = join(folder, "entry.txt");
writeFileSync(target, LINE, "utf8");

const back = readFileSync(target, "utf8");
const bytes = Buffer.byteLength(back, "utf8");

// Named gate checks so a failure points at the exact rule that broke.
const rules: Array<[string, boolean]> = [
  ["length within 1-280 characters", back.length >= 1 && back.length <= 280],
  ["plain ASCII only", bytes === back.length && !/[^\x00-\x7F]/.test(back)],
  ["single line, no line breaks", !back.includes("\n") && !back.includes("\r")],
  ["not blank", back.trim().length > 0],
  ["no leading or trailing whitespace", back === back.trim()],
  ["file content equals the entry line", back === LINE],
];
for (const [name, passed] of rules) {
  if (!passed) throw new Error(`gate failed: ${name}`);
}

// Byte-level read-back: the final byte on disk is the period, so no
// trailing newline can sneak into the judged bytes.
const rawBytes = readFileSync(target);
if (rawBytes.length !== bytes || rawBytes[rawBytes.length - 1] === 0x0a) {
  throw new Error("verify failed: unexpected trailing byte");
}
if (!Buffer.from(back, "utf8").equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("verify failed: read-back byte mismatch");
}

console.log("ok " + back.length + " chars, " + bytes + " bytes: " + back);
