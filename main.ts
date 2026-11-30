/**
 * main.ts - make.fun bounty entry runner
 *
 * Writes this entry's one word for Monday to entry.txt in the output
 * directory (MAKEFUN_OUTPUT_DIR). The text is 6 characters, inside the
 * sealed gate of 1 to 16 characters for /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "reboot";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 16) {
    process.stderr.write(
      `Entry must be 1 to 16 characters, got ${ENTRY_TEXT.length}\n`,
    );
    process.exit(1);
  }

  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Error writing entry.txt: ${message}\n`);
    process.exit(1);
  }
}

main();
