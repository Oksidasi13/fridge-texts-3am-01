import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for a sharper turn: the midnight fridge-stare is rarely about
// hunger, so the line calls that out, gets a little needy, then lands
// on the one thing actually on offer.
const line =
  "you're not hungry. you're checking if your life changed since midnight. it hasn't. stay anyway. there's yogurt.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

try {
  const localDir = join(process.cwd(), "output");
  mkdirSync(localDir, { recursive: true });
  writeFileSync(join(localDir, "entry.txt"), `${line}\n`, "utf8");
} catch {
  // Best-effort local copy only; the graded output above is what counts.
}
