// The Funniest One-Line Excuse for Being Late
// One line, sent exactly as a real person would send it.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I left on time, then the neighbor's dog escaped " +
  "and I spent 20 minutes as the street's slowest, most committed cowboy.";

// Gate: a single non-blank line of 1..140 characters.
if (!excuse.trim() || excuse.includes("\n") || excuse.length > 140) {
  throw new Error(`excuse fails the gate: ${excuse.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(excuse);
