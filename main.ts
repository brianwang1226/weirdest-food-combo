// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// One line defending crisps in a sandwich: the crunch is the whole
// argument, and the kicker is a fresh metaphor, not an explanation.
// Deterministic, stdlib only, no network, no reads outside this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: a defense, not a list. Beat 1 names the combo and
// the rule (11 crisps, one per bite — texture, countable). Beat 2 is
// the fresh image (a sandwich without crunch is a letter without a
// stamp). Premise check: "crisps in a sandwich" is not in
// used-premises.md, not in the brief's examples (pickles in a milkshake,
// ketchup on scrambled eggs, cereal with orange juice), and the board
// had 0 submissions when this was written.
const ENTRY =
  "I put crisps in my sandwich — 11 crisps, one per bite — because a sandwich without crunch is a letter without a stamp.";

// Kit gate (competition.yaml): UTF-8 text, 1-199 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
// 118 chars = 59.3% of the 199 gate (winner-study target: 50-65%).
const chars = [...ENTRY];
const blank = ENTRY.trim() === "";
if (chars.length < 1 || chars.length > 199 || blank) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-199 chars, non-blank).`,
  );
  process.exit(1);
}

// The brief wants one tight sentence, not two claims. The character
// gate alone would let a second sentence through, so enforce it here:
// split on sentence-ending punctuation and require exactly one
// non-empty piece. (The two em-dashes are not sentence ends.)
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim() !== "");
if (sentences.length !== 1) {
  console.error(
    `entry rejected by local gate: ${sentences.length} sentences ` +
      `(must be exactly 1).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated line.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error(
    `entry mismatch after write: wrote ${JSON.stringify(ENTRY)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
  process.exit(1);
}

console.log(`wrote ${chars.length} characters to ${outPath} (verified)`);
