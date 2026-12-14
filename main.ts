import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my alarm resigned, my cat hid my keys, and my dream promoted me, so I stayed for the ceremony.";

if (line.length < 1 || line.length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`Invalid entry: ${line.length} characters, must be one line of 1-120.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length}-character entry to ${join(outputDir, "entry.txt")}`);
