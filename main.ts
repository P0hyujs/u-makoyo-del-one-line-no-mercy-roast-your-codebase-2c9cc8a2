// One Line, No Mercy: Roast Your Codebase
// Writes the roast to entry.txt in $MAKEFUN_OUTPUT_DIR (default ./out).
// Pure Node stdlib, deterministic, no network.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Your 4,000-line doEverything() has a comment saying 'temporary fix' dated 2023, and it now owns the company.";

// Gate self-check (RULES.txt): 1-180 chars, one line, one sentence, non-blank.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`gate: length ${LINE.length} outside 1-180`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("gate: entry must be a single non-blank line");
}
const sentenceEnds = (LINE.match(/\./g) || []).length;
if (sentenceEnds !== 1 || !LINE.endsWith(".")) {
  throw new Error("gate: entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars) to ${outDir}`);
