import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What an empty coffee cup would text you at 3 p.m.
// Lowercase late-night-text energy in the afternoon: the cup is
// empty, the water bottle is making eye contact, and the ultimatum
// is refill or lose it to hydration. Jealousy, but make it kitchenware.
// Within the 160-character limit.
const line =
  "u up? it's 3pm, i'm empty, and the water bottle keeps making eye contact. refill me or lose me to hydration.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
