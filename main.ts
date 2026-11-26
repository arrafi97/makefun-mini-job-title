// make.fun entry: "Weirdest Job Title: Blind Judge Showdown"
// Writes one job title (60 characters or fewer) to <output>/entry.txt.
// Node 22 standard library only, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Junior Vice President, Apologies to the Office Printer";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 60 || LINE.trim() === "" || LINE.includes("\n")) {
  throw new Error(`entry must be 1-60 characters on one line, got ${chars}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
