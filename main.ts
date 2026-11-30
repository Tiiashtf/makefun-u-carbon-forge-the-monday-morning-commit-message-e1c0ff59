// The Monday Morning Commit Message — make.fun entry
// Writes one commit-message line explaining why production broke on Monday
// morning to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: the same bytes on every run. Stdlib only, no network.
// The output directory itself is never removed, only the file is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "revert: Friday's deploy worked all weekend because nobody used prod, then Monday happened.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
