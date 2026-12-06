// One Line, 2027 — writes a single bold sentence predicting Bitcoin, gold
// and AI in 2027 to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback ./output).
// The gate requires UTF-8 text of 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, Bitcoin hits $250,000, gold becomes the only collateral AI agents trust, and central banks end up mining the money they tried to ban.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
// Create the output directory if needed, but never remove it: the grader
// may hand us a mounted directory whose removal fails with EBUSY.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
