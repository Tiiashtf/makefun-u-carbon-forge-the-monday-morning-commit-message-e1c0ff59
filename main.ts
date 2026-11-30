// The Monday Morning Commit Message — make.fun entry
// Writes one commit-message line explaining why production broke on Monday
// morning to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: the same bytes on every run. Stdlib only, no network.
// The output directory itself is never removed, only the file is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "revert: Friday's deploy worked all weekend because nobody used prod, then Monday happened.";

// The gate the sealed scorer applies: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, not only whitespace. Fail loudly here rather than
// shipping an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
