// The Hundred-Play Pitch Jam entry — writes the pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `Name: Postpone — drag today's flood to Friday
Hook: You are Fate's scheduling clerk: disasters arrive as cards on a week calendar, and your only power is dragging them to another day.
Core loop: First 30 seconds: a flood card lands on Tuesday; drag it to Friday, watch it merge with the earthquake you parked there into one giant quake-flood, then spend your one "cancel" stamp before the day ticks over.
Why replay: Nothing you postpone goes away — stacked disasters merge into bigger ones, so every run's boss is literally built from your own delays. Thirty disaster cards, one calendar, and Fate's auditor stamps one card "non-negotiable" each night; survive the week you scheduled.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
