// The Funniest Thing Your Phone Would Say — make.fun bounty entry.
// Validates the entry, then writes it to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I know your search history, your 3 a.m. texts, and your 'five minutes away' lies — and I still unlock for your face.";

// The entry must be a single line, 1–200 characters, and not only whitespace.
// This keeps the submission inside the bounty rules: one short sentence,
// no line breaks, no empty or blank-only text.
export function validateEntry(entry: string): void {
  if (typeof entry !== "string" || entry.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`Entry must be 1-200 characters (got ${entry.length}).`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

validateEntry(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters) to ${outputDir}`);
