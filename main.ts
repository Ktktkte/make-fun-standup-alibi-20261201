// Standup Alibi Sprint — v2 entry.
// One-sentence excuse for missing the morning standup meeting.
// Output contract: exactly one sentence, 1-180 chars, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The line is a constant held in this
// file; nothing is read from disk and nothing is written anywhere
// except the output directory.
import { mkdirSync, writeFileSync } from "node:fs";

const ALIBI_LINE =
  "The washing machine finished its spin at 8:57 and vibrated my laptop off the desk into the laundry basket, where it's buried under wet towels until the rinse cycle ends at 9:40.";

function buildEntry(): string {
  const line = ALIBI_LINE.trim();
  if (line.length < 1 || line.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${line.length}`);
  }
  if (line.split(/\s+/).length < 2 || !line.endsWith(".")) {
    throw new Error("entry must be a single finished sentence");
  }
  return line;
}

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, buildEntry(), "utf8");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(outDir);
}

main();
