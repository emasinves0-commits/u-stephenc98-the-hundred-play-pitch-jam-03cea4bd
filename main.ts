// The Hundred-Play Pitch Jam entry — writes the pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = `Name: One Pot, Nine Liars
Hook: Nine market vendors sell you magic ingredients, and every one of them lies about what the ingredient does — you cook by tasting, not trusting.
Core loop: First 30 seconds: buy "sweet" emberpepper from smiling Rosa, taste it (it numbs your tongue for ten seconds), adjust the stew for Judge Pell's craving, and serve before the market bell.
Why replay: Ingredient effects reshuffle each run but vendors keep their lying habits — Rosa always swaps sweet and sour, Tomas exaggerates heat — so your recipe book of proven truths grows while their habits rotate weekly. Twenty-seven ingredients, nine named liars, one perfect bowl always one taste away.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, pitch, { encoding: "utf8", mode: 0o644 });
