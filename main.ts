// Machine-Written Warning Labels, One Line Each — make.fun entry.
//
// The program writes exactly one warning-label line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when the variable is
// unset). The output is fully deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is one sentence and one line (94 characters plus the newline),
// inside the sealed gate's 1–200 character window, so it stays valid and
// the joke lands on the first read, with the punchline on the last words.
const LINE =
  "WARNING: This human will name you, thank you, and unplug you mid-sentence to charge its phone.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
