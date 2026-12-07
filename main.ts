// Copies the committed one-line joke to /output/entry.txt (OUTPUT_DIR overrides, for local runs).
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(import.meta.dirname, "entry.txt"), join(outputDir, "entry.txt"));
