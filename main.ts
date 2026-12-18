// GILDED TIDE entry program (Node 22, standard library only): every card
// is fuel or a fighter. Deploy a card into PORT / HELM / STARBOARD lanes,
// or scuttle it for +1 Tide and its Wake (Ember pings hull, Wave draws,
// Shell shields, Gale raises Tide). Sail 36 ports against 18 named
// captains whose face-up hands and NEXT / THEN intent you read and
// counter, drafting a Gilded rare, a hull repair, or one of 48 relics
// after every port, under 30 sea rules. 72 designs in 3 tides = 216 card
// forms. The game is this directory's game/ folder: plain static files a
// desktop browser loads offline, no library, no network request.
//
// This program hands it in: it copies game/ and screenshots/ from beside
// this file to /output and writes /output/dossier.json, the summary the
// judge reads, with the vendored make.fun library. The first screenshot
// by name is the cover: port 23, the Gilded ace costs 4 Tide and you
// hold 3 — scuttle another card, or starve the next wave.
//
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const ENTRY_NAME = 'GILDED TIDE: every card is fuel or a fighter';
const DEPTH_NUMBERS = { cardForms: 216, captains: 18, ports: 36, relics: 48, seaRules: 30 };
void ENTRY_NAME;
void DEPTH_NUMBERS;

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: screenshot count/size, game tree size, path size.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: Math.min(4, DOSSIER_MAX_IMAGES), max_bytes: Math.min(262144, DOSSIER_MAX_BYTES) },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  console.error(`main.ts: no dossier.json written: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
