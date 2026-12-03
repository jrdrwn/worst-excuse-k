import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I read all three paragraphs twice, drafted a gorgeous reply in my head, then my thumb — drunk on power after one promotion — hit send on 'k' before the rest of my fingers could unionize.";

// --verify mode: check the entry against the gate (1-280 chars, one line, non-blank).
if (process.argv.includes("--verify")) {
  const len = [...LINE].length;
  const lines = LINE.split("\n").length;
  if (len < 1 || len > 280 || lines !== 1 || LINE.trim().length === 0) {
    console.error(`verify failed: ${len} chars, ${lines} line(s)`);
    process.exit(1);
  }
  console.log(`verify ok: ${len} chars, 1 line, within gate 1-280`);
  process.exit(0);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
