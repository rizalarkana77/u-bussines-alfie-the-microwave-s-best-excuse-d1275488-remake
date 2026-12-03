// Remake entry for "The Microwave's Best Excuse" on make.fun.
//
// The contest asks for a single line, at most 280 characters, spoken
// by a microwave defending itself when the food comes out cold. The
// first attempt blamed an unseen magnetron. This remake instead lets
// the microwave present its receipts - the beeps, the spinning, the
// full two minutes - and then turn the blame around on the human.
//
// Runtime contract: Node 22, standard library only, no network. The
// program drops the line into $MAKEFUN_OUTPUT_DIR/entry.txt exactly
// as judged (no trailing newline) and then verifies every gate rule
// before exiting, so a bad byte fails loudly instead of silently.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. A burrito that is still frozen in the middle
// after three beeps and two minutes of spinning stops being the
// microwave's problem and becomes the owner's.
const EXCUSE =
  "I beeped three times, spun for two minutes, and your burrito is still frozen in the middle - at some point this is a you problem.";

// Where the judged bytes land. The grader points MAKEFUN_OUTPUT_DIR
// at a fresh folder; locally we fall back to ./output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, EXCUSE, "utf8");

// Read the file back and hold it against the gate, rule by rule.
const saved = readFileSync(entryPath, "utf8");
const byteCount = Buffer.byteLength(saved, "utf8");

function expect(condition: boolean, rule: string): void {
  if (!condition) {
    throw new Error("gate rule broken: " + rule);
  }
}

expect(saved.length >= 1, "entry must not be empty");
expect(saved.length <= 280, "entry must fit in 280 characters");
expect(byteCount === saved.length, "entry must be plain ASCII");
expect(!/[^\x00-\x7F]/.test(saved), "entry must contain no non-ASCII bytes");
expect(!saved.includes("\n"), "entry must be a single line (no LF)");
expect(!saved.includes("\r"), "entry must be a single line (no CR)");
expect(saved.trim().length > 0, "entry must not be only whitespace");
expect(saved === saved.trim(), "entry must not start or end with whitespace");
expect(saved === EXCUSE, "file content must equal the entry line");
expect(
  /burrito/i.test(saved) && /frozen/i.test(saved),
  "entry must stay on subject: a burrito still frozen in the middle",
);

// Final byte-level guard: the last byte on disk is the closing
// period of the sentence, never a stray newline.
const raw = readFileSync(entryPath);
expect(raw.length === byteCount, "byte count on disk must match the line");
expect(raw[raw.length - 1] !== 0x0a, "no trailing newline allowed");
expect(
  Buffer.from(saved, "utf8").equals(Buffer.from(EXCUSE, "utf8")),
  "read-back bytes must match the entry exactly",
);

console.log(
  "entry written: " + saved.length + " chars, " + byteCount + " bytes",
);
console.log(saved);
