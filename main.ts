// One-Line Slogan for make.fun — Best Line Wins $2
//
// Entry: "One line. One winner. make.fun." (32 chars, one line, no trailing
// newline). This program writes exactly that line, UTF-8, and exits 0.
//
// Output path, in order: MAKEFUN_OUTPUT_DIR (entry.txt inside it) ->
// OUTPUT_PATH -> argv[2] (a directory -> entry.txt inside it, otherwise the
// file itself) -> /output/entry.txt. Deterministic: byte-identical output
// on every run.

import { writeFileSync, existsSync, statSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

// Script directory derived from the module URL (ES module scope has no
// __filename), so paths resolve from this file's location, not the cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const ENTRY = "One line. One winner. make.fun.";

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return join(makefunDir, "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return outputPath;
  }

  const arg = process.argv[2];
  if (arg) {
    const target = resolve(arg);
    if (existsSync(target) && statSync(target).isDirectory()) {
      return join(target, "entry.txt");
    }
    return target;
  }

  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
process.exit(0);
