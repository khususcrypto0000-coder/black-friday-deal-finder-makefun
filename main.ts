// DealHawk entrypoint: copies app/ and screenshots/ to the output
// directory and writes dossier.json with buildDossier.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
// Never deletes the output directory: the grader mounts it.
import { mkdirSync, cpSync, writeFileSync } from "node:fs";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync("app", `${out}/app`, { recursive: true });
cpSync("screenshots", `${out}/screenshots`, { recursive: true });
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(`${out}/dossier.json`, dossier);
console.log(`DealHawk dossier written to ${out}/dossier.json (${dossier.length} bytes)`);
