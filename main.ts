// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry.
// Writes one line (max 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Session expired. For your security, the 20-minute form is gone and you may retype it from memory; the ads, somehow, remember everything.";
const CAP = 199;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
