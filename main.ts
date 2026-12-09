import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone knows everything: search history, 3 a.m. texts, the
// "five minutes away" lies — and it still unlocks for your face.
// Loyal to the end, even to a human it has every reason to judge.
// One idea, the phone's voice, twist in the last clause.
const ENTRY =
  "I know your search history, your 3 a.m. texts, and your 'five minutes away' lies — and I still unlock for your face.";

// --- validation gate: MIN_CHARS–MAX_CHARS, single line, no padding ---
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(entry: string): void {
  if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}–${MAX_CHARS} chars, got ${entry.length}`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.trim() !== entry) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
