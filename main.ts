// Wallet Horoscopes for Next Week — writes one horoscope line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, Node 22+.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Next week your stars say: sell the coin you swore you'd hold, then watch it pump at 2am.";

// The kit's gate: UTF-8 text, 1-140 characters, not only whitespace,
// single line, at most 20 words.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry must be at most 20 words, got ${words}`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and verify byte-identical output.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: output differs from entry");
}
console.log(LINE);
console.log(`wrote ${LINE.length} chars to ${outFile}`);
