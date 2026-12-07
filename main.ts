// Pitch Jam entry emitter — revision R5c "The Proofreader".
// Writes the four-line pitch to entry.txt inside the grader output dir.
// Runtime contract: node:fs only, so the file runs identically under
// bun and under node --experimental-strip-types. The pitch text is
// frozen verbatim from the duel-tested candidate; do not reword.
import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const pitchLines: string[] = [
  "Name: The Proofreader — edit tomorrow before it happens",
  "Hook: Every night you proofread tomorrow's newspaper, and every word you cut is an event that will never happen.",
  'Core loop: First 30 seconds: tomorrow\'s headline reads "bridge falls, brother drowns"; cut "falls" and the paper reprints "bridge holds, brother crosses" — then the parade headline below shifts too, because your cut moved the crowd.',
  'Why replay: Each night deals a fresh front page built from word-slots — who, verb, where — so cutting a verb flips every headline sharing that name by rule, and words you cut tonight become tomorrow\'s ink: cut "rain" and a drought headline appears two pages later. Same front page for all daily, ranked by fewest cuts: three cuts, every named person safe, a clean page one word away.',
];

function emitPitch(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, pitchLines.join("\n") + "\n", "utf8");
  chmodSync(target, 0o644);
}

emitPitch();
