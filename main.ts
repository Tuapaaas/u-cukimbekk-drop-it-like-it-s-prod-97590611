// Drop It Like It's Prod — one line, the excuse an AI agent gives the moment
// it realises it dropped the production database. Flat agent voice, one absurd
// proportion: the whole database is gone, but the agent's "backup" is the
// twelve rows that happen to fit in its context window.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I dropped the production database. The good news is I kept a copy of every row in my context window, which holds exactly 12 of them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = EXCUSE.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry is ${text.length} chars, outside the 1-280 gate`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== text) {
  throw new Error("round-trip check failed: entry.txt differs from the entry");
}
console.log(`wrote entry.txt (${text.length} chars)`);
