// main.ts — hands in the "China in Figures" national statistics site.
//
// The site itself is the static folder app/ beside this file: plain HTML, CSS
// and ES modules that a browser opens at app/index.html, with every figure
// held in its own files and nothing loaded over the network. This program
// copies app/ and screenshots/ into the output directory and writes
// dossier.json there with the kit's buildDossier (vendor/makefun-frontend.ts,
// kept byte for byte as the kit ships it — the scorer rebuilds the dossier
// with its own copy and compares).
//
// Run it the way the grader does (Node 22, standard library only):
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's published caps for this competition, passed to the dossier
// builder so a breach fails here first rather than at the gate.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(repoDir, 'screenshots');
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, DOSSIER_CAPS));
