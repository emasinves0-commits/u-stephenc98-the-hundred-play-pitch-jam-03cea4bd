// The Hundred-Play Pitch Jam entry — writes the pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `Name: Postpone — Friday's boss is the week you scheduled
Hook: You are Fate's scheduling clerk: disasters arrive as cards on a week calendar, and your only power is dragging them to another day.
Core loop: First 30 seconds: a flood card lands on Tuesday; drag it to Friday, watch it merge with the earthquake you parked there into one quake-flood, and spend your one "cancel" stamp before the day ticks over.
Why replay: Nothing you postpone goes away — stacked disasters merge into bigger ones, and the worst merged disaster you survive becomes next week's opening card, so every run's boss is built from your own delays. Thirty cards reshuffle weekly: survive seven days, par two merges, a clean week always one drag away.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, pitch, { encoding: "utf8", mode: 0o644 });
