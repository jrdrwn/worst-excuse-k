import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I read all three paragraphs twice, drafted a gorgeous reply in my head, then my thumb — drunk on power after one promotion — hit send on 'k' before the rest of my fingers could unionize.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
