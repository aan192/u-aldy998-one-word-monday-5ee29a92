/**
 * main.ts - One word Monday entry: reboot
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MONDAY_WORD = "reboot";

function getMondayWord(): string {
  if (MONDAY_WORD.length < 1 || MONDAY_WORD.length > 16) {
    throw new Error(`Length must be between 1 and 16, got ${MONDAY_WORD.length}`);
  }
  return MONDAY_WORD;
}

function main(): void {
  const word = getMondayWord();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
  } catch {
    // Fallback if /output is not writable in local test runs
  }

  process.stdout.write(word + "\n");
}

main();
