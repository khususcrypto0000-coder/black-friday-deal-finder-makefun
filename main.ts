// DealHawk hand-in program: copies the static site and its screenshots
// into the grader's output directory, then writes the dossier summary.
// Every path is resolved from this file's own location, so the program
// works no matter which working directory the grader starts it from.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const siteSource = join(repoRoot, "app");
const shotsSource = join(repoRoot, "screenshots");
const siteTarget = join(outputDir, "app");
const shotsTarget = join(outputDir, "screenshots");

mkdirSync(outputDir, { recursive: true });
mkdirSync(shotsTarget, { recursive: true });
cpSync(siteSource, siteTarget, { recursive: true });
if (existsSync(shotsSource)) {
  cpSync(shotsSource, shotsTarget, { recursive: true });
}

const dossierBytes = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossierBytes);
console.log(`DealHawk dossier ready: ${dossierBytes.length} bytes in ${outputDir}`);
