// One Emoji, One Dream Vacation — hand-in program (Node 22, no dependencies).
//
// Writes exactly one emoji to <output>/entry.txt: a sunrise over the sea.
// The pick: it is a single, plain dream-vacation postcard (criterion 1),
// vivid at a glance (criterion 2), specific — one sunrise, one ocean —
// rather than a generic holiday (criterion 3), and it reads instantly on
// any screen (criterion 5). It is also a single code point, 4 bytes, so it
// wins the smaller-text tie-break against variation-selector emojis.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 8
// characters, not only white space. This program writes the emoji alone,
// with no trailing newline, and validates the output before exiting.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🌅"; // U+1F305 SUNRISE — one code point, 4 bytes UTF-8.

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// The output directory is a mount point in the grader sandbox: empty its
// contents entry by entry, never remove the directory itself.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

// Fail fast on anything that would break the gate.
if ([...EMOJI].length !== 1) fail("entry is not exactly one character");
if (EMOJI.trim().length === 0) fail("entry is only white space");
if (Buffer.byteLength(EMOJI, "utf8") > 8) fail("entry is too long");

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");

// Read back what was written and confirm it is exactly the entry.
const written = readFileSync(outPath, "utf8");
if (written !== EMOJI) fail("entry.txt does not match the entry");

console.log(`Wrote ${outPath}: ${written} (${Buffer.byteLength(written, "utf8")} bytes)`);
