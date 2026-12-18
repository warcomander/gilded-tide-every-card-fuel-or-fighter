// Deterministic screenshot scenes, rendered by the game's own code:
// cover = port 23 crisis (ace costs 4, you hold 3 Tide — scuttle another
// card or starve), then title/map, draft/ledger, win+loss diptych.
import { makeCardInstance } from './72-designs-216-card-forms.js';
import { newVoyage, startPort } from './every-card-is-fuel-or-fighter.js';
import { declareCaptainIntent } from './captain-intent-next-then.js';
import { offerDraft } from './draft-rare-or-repair-hull.js';
import { mulberry32 } from './seeded-rng-deterministic.js';

export function coverCrisisState(seed = 20261218) {
  const state = newVoyage(seed);
  state.playerHull = 17;
  state.relics = [];
  startPort(state, 23);
  const duel = state.duel;
  duel.turn = 5;
  duel.tideMax = 6;
  duel.tide = 3;
  duel.rivalHull = 14;
  duel.rivalHullMax = 24;
  duel.shieldYou = 3;
  duel.shieldFoe = 2;
  duel.lanes = [
    { you: makeCardInstance('flow-shell-anchor-ox'), foe: makeCardInstance('flow-ember-harpooner') },
    { you: null, foe: makeCardInstance('gilded-ember-keel-breaker') },
    { you: makeCardInstance('flow-gale-gull-caller'), foe: null },
  ];
  duel.lanes[0].you.hp = 4;
  duel.lanes[0].foe.hp = 2;
  duel.lanes[1].foe.hp = 5;
  state.hand = [
    makeCardInstance('gilded-ember-harpooner'),
    makeCardInstance('flow-wave-lantern-keeper'),
    makeCardInstance('ebb-shell-bilge-rat'),
    makeCardInstance('flow-gale-tide-witch'),
    makeCardInstance('ebb-ember-powder-runner'),
  ];
  duel.rivalHand = [
    makeCardInstance('flow-ember-dock-brawler'),
    makeCardInstance('gilded-wave-chart-reader'),
    makeCardInstance('ebb-gale-storm-cook'),
    makeCardInstance('flow-shell-sail-mender'),
  ];
  duel.chainSuit = 'ember';
  duel.chainCount = 2;
  duel.storm = 2;
  duel.stormDebt = 1;
  state.selected = 0;
  state.ledger = { deployed: 31, scuttled: 18, wakeHull: 22, drafts: 9, portsCleared: 22, acesScuttled: 2 };
  declareCaptainIntent(duel);
  state.log = 'Your GILDED ace costs 4 Tide, you hold 3. Scuttle the Bilge Rat (+1 Tide, shield) — then deploy her to HELM.';
  return state;
}
export function titleSceneState(seed = 20261218) {
  const state = newVoyage(seed);
  state.screen = 'title';
  return state;
}
export function draftSceneState(seed = 20261218) {
  const state = coverCrisisState(seed);
  state.screen = 'draft';
  state.draft = offerDraft(state, mulberry32(seed + 7));
  state.draft.cards = [
    makeCardInstance('gilded-ember-keel-breaker'),
    makeCardInstance('gilded-wave-tide-witch'),
    makeCardInstance('gilded-shell-anchor-ox'),
  ];
  state.log = 'MOTHER REEF cleared. Draft a Gilded rare, repair +6 hull, or take the relic.';
  return state;
}
export function endsSceneState(seed = 20261218) {
  const state = coverCrisisState(seed);
  state.screen = 'win';
  state.port = 23;
  state.ledger.portsCleared = 36;
  return state;
}
export function sceneState(name, seed) {
  if (name === 'cover') return coverCrisisState(seed);
  if (name === 'title') return titleSceneState(seed);
  if (name === 'draft') return draftSceneState(seed);
  if (name === 'ends') return endsSceneState(seed);
  return null;
}
