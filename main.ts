// Pitch Jam entry emitter — revision R6 draft-1 "The Proofreader".
// Writes the four-line pitch to entry.txt inside the grader output dir.
// Runtime contract: node:fs only, so the file runs identically under
// bun and under node --experimental-strip-types. R6 fixes vs R5c:
// a named human moment in the demo (Mara) and a named daily target
// (all five names in the Survivors' column — a Clean Page).
import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const pitchLines: string[] = [
  "Name: The Proofreader — edit tomorrow before it happens",
  "Hook: Every night you proofread tomorrow's newspaper, and every word you cut is an event that will never happen.",
  'Core loop: First 30 seconds: the headline reads "ferry sinks, Mara drowns"; cut "sinks" and it reprints "ferry docks, Mara waves" — and the market headline below flips from "Mara\'s stall floods" to "Mara\'s stall opens," because Mara lived to open it.',
  'Why replay: Each night deals a fresh front page built from word-slots — who, verb, where — so cutting a verb flips every headline sharing that name, and words cut tonight become tomorrow\'s ink: cut "rain" and drought two pages later. Same page for all daily, ranked by fewest cuts: three cuts, all five names in the Survivors\' column — a Clean Page one word away.',
];

function emitPitch(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, pitchLines.join("\n") + "\n", "utf8");
  chmodSync(target, 0o644);
}

emitPitch();
