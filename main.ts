// Technically True: The Late Excuse Open
// One line, at most 180 characters: a late excuse resting on a claim
// that can really be true. The opener below sets up the literal truth —
// arriving somewhere punctually is not the same as arriving here.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener =
  "Sorry I'm late — I arrived at the wrong building right on time,";

// The punch: the punctuality was real, it was just spent in the wrong
// place — so the claim "already punctual once today" is literally true,
// and the excuse still has to be said with a straight face at the door.
const punch = " so technically I've already been punctual once today.";

const line = validate(opener + punch);

// Self-check mirroring the gate: UTF-8 text, 1–180 characters,
// a single line, not only whitespace.
function validate(line: string): string {
  if (line.trim().length === 0) throw new Error("entry is blank");
  if (line.includes("\n") || line.includes("\r"))
    throw new Error("entry must be one line");
  const chars = [...line].length;
  if (chars < 1 || chars > 180)
    throw new Error(`entry is ${chars} characters, limit is 180`);
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${[...line].length} characters to entry.txt`);
