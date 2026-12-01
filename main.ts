import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line standup alibi: a domestic robot mishap that physically
// blocks the speaker from joining the call, with a concrete time
// and a payoff that lands at the end of the sentence.
function buildLine(): string {
  return (
    "Sorry I missed standup — my robot vacuum shoved my laptop " +
    "under the couch at 8:57 and parked on it until its battery " +
    "died at 9:12."
  );
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = buildLine();
const len = [...line].length;
if (len < 1 || len > 180 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-180 chars, got ${len}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
