// Entry program for boost-x-daily-20261230-2000: mirrors the post list beside this file into /output.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const listPath = join(repoRoot, "POSTS.json");

function mirror(): void {
  mkdirSync(targetDir, { recursive: true });
  if (!existsSync(listPath)) {
    throw new Error("post list not found at " + listPath);
  }
  copyFileSync(listPath, join(targetDir, "POSTS.json"));
  console.log("post list mirrored into " + targetDir);
}

try {
  mirror();
} catch (problem) {
  console.error(problem instanceof Error ? problem.message : String(problem));
  process.exit(1);
}
