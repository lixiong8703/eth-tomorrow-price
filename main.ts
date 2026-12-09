import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpest ETH call for the next trading day (2026-12-10), authored in this
// session and anchored to a live CoinGecko snapshot: ETH $1,414.44,
// 24h -2.68%, queried 2026-12-09T06:50:44Z (13:50:44 WIB).
const ENTRY =
  "ETH falls to $1,350 on Dec 10 as U.S. spot ETH ETF outflows accelerate after a -2.68% day; this call is invalidated if ETH trades above $1,455.";

function main(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry length ${chars} outside 1-240 characters`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Create the output directory if needed, but never remove it: the grader
  // owns /output itself, this program only places entry.txt inside it.
  mkdirSync(outDir, { recursive: true });
  // Write the entry exactly as authored: no trailing newline.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
