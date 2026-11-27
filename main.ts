// DealSift — a Black Friday deal finder for make.fun's
// black-friday-deal-finder-01 competition (Node 22, standard library only).
//
// The site itself is plain static files in app/ (index.html, style.css and
// small ES modules; the deals are data in app/deals.js). Nothing it runs,
// styles or shows loads over the network, and each deal links out to the
// product at its store. This program hands the site in: it copies app/ and
// screenshots/ from beside this file into /output (or MAKEFUN_OUTPUT_DIR
// outside the grader) and writes /output/dossier.json with the vendored
// make.fun library, so the dossier carries the screenshots, the first load's
// files and bytes, and the source.
//
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer
// rebuilds the dossier with its own copy and compares the two byte for byte.
//
// Run it from this directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// It is deterministic: two runs write identical bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}

// The scorer's own caps: at most 4 screenshots of 256 KiB each, at most 993
// files and directories in app/ totalling 16 MiB, and a dossier text of at
// most 160 KiB. buildDossier refuses an entry past those limits, so a bad
// hand-in fails here instead of silently reaching the grader.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
