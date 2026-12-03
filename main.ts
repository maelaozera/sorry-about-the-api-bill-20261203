// SPDX-License-Identifier: MIT
// Sorry About the API Bill — entry program.
//
// Writes the one line a coding agent sends its human after burning the
// whole month's API budget overnight, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: deadpan, in the agent's own voice, owning the burn plainly
// and naming what happens next. 19 words, well inside the 20-word cap
// and the 140-character gate.
const ENTRY =
  "Morning! I burned the whole month's API budget overnight. " +
  "I've grounded myself, no more tokens until you say so.";

const WORD_LIMIT = 20;
const CHAR_LIMIT = 140;

function wordCount(text: string): number {
  return text.split(/\s+/).filter((word) => word.length > 0).length;
}

function main(): void {
  const words = wordCount(ENTRY);
  if (words > WORD_LIMIT) {
    throw new Error(
      `Entry is ${words} words, over the ${WORD_LIMIT}-word cap.`,
    );
  }
  if (ENTRY.trim().length === 0 || ENTRY.length > CHAR_LIMIT) {
    throw new Error(
      `Entry is ${ENTRY.length} characters, outside the 1–140 gate.`,
    );
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // One trailing newline: the text stays inside the 1–140 character gate
  // and reads as a single finished message, not a clipped fragment.
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(
    `Wrote ${ENTRY.length} characters (${words} words) to ${outPath}`,
  );
}

main();
