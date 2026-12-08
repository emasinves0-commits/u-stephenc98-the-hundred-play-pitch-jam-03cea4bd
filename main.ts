// Pitch Jam entry emitter — revision R6 finalist S5 "The Proofreader".
// Writes the four-line pitch to entry.txt inside the grader output dir.
// Runtime contract: node:fs only, so the file runs identically under
// bun and under node --experimental-strip-types. S5 vs R5c: named
// human moment (Mara flips with her headlines), named daily target
// (Survivors' column — a Clean Page), street stake, rule stated in demo.
import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const pitchLines: string[] = [
  "Name: The Proofreader — edit tomorrow before it happens",
  "Hook: Every night you proofread tomorrow's newspaper, and every word you cut is an event that will never happen.",
  'Core loop: First 30 seconds: the headline reads "ferry sinks, Mara drowns"; cut "sinks" and it reprints "ferry docks, Mara waves" — every headline with Mara\'s name flips with her: "Mara\'s stall floods" becomes "Mara\'s stall opens."',
  'Why replay: Each night deals a page from word-slots — who, verb, where — so one cut flips every headline with that name, and words cut tonight become tomorrow\'s ink: cut "rain," drought two pages later. The names are your street: tomorrow you walk past them all. Same page daily, ranked by fewest cuts: three cuts, all five names in the Survivors\' column — a Clean Page one word away.',
];

function emitPitch(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, pitchLines.join("\n") + "\n", "utf8");
  chmodSync(target, 0o644);
}

emitPitch();
