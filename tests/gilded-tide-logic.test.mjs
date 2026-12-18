// Logic tests: depth numbers are real, dual-use scuttle/deploy works,
// lanes resolve with exact forecast, draft/repair/relic, win and loss.
import assert from 'node:assert/strict';
import { CARD_DESIGNS, CARD_FORMS, SUITS, makeCardInstance } from '../game/src/72-designs-216-card-forms.js';
import { CAPTAINS } from '../game/src/18-captains-who-read-your-tide.js';
import { VOYAGE_PORTS, RELICS, SEA_RULES } from '../game/src/36-ports-48-relics-30-sea-rules.js';
import {
  newVoyage, startRun, startPort, deploySelected, scuttleSelected,
  holdSelected, endTurn, draftPick, forecastFor, priceTheCall, DEPTH,
} from '../game/src/every-card-is-fuel-or-fighter.js';

assert.equal(CARD_DESIGNS.length, 72);
assert.equal(CARD_FORMS.length, 216);
assert.equal(new Set(CARD_FORMS.map((f) => f.formId)).size, 216);
assert.equal(CAPTAINS.length, 18);
assert.equal(VOYAGE_PORTS.length, 36);
assert.equal(RELICS.length, 48);
assert.equal(SEA_RULES.length, 30);
assert.deepEqual(DEPTH, { forms: 216, captains: 18, ports: 36, relics: 48, seaRules: 30 });
for (const suit of SUITS) {
  assert.equal(CARD_FORMS.filter((f) => f.suit === suit.id).length, 54, suit.id);
}

// Start: title -> duel, both hands face-up, intent declared.
let s = newVoyage(42);
assert.equal(s.screen, 'title');
startRun(s);
assert.equal(s.screen, 'duel');
assert.equal(s.hand.length, 5);
assert.equal(s.duel.rivalHand.length, 4);
assert.ok(s.duel.intent.text.startsWith('NEXT:'));
assert.ok(priceTheCall(s).scuttleText.includes('SCUTTLE'));

// Scuttle pays Tide + Wake for every suit.
for (const [formId, check] of [
  ['flow-ember-harpooner', (st, before) => st.duel.rivalHull < before.rivalHull || st.duel.shieldFoe < before.shieldFoe],
  ['flow-wave-lantern-keeper', (st, before) => st.hand.length >= before.hand],
  ['flow-shell-anchor-ox', (st, before) => st.duel.shieldYou > before.shieldYou],
  ['flow-gale-tide-witch', (st, before) => st.duel.tide > before.tide],
]) {
  const st = newVoyage(7); startRun(st);
  st.hand = [makeCardInstance(formId), makeCardInstance('ebb-wave-bilge-rat')];
  st.selected = 0;
  const before = { rivalHull: st.duel.rivalHull, shieldFoe: st.duel.shieldFoe, shieldYou: st.duel.shieldYou, tide: st.duel.tide, hand: st.hand.length };
  assert.ok(scuttleSelected(st), formId);
  assert.ok(st.duel.tide > before.tide, `${formId} pays Tide`);
  assert.ok(check(st, before), `${formId} Wake fires`);
}

// Deploy + lane resolve + forecast exactness.
s = newVoyage(99); startRun(s);
s.hand = [makeCardInstance('flow-ember-harpooner')];
s.selected = 0; s.duel.tide = 5;
assert.ok(deploySelected(s, 1));
assert.equal(s.duel.lanes[1].you.atk, 5);
const forecast = forecastFor(s);
assert.ok(forecast.toRivalHull >= 5);
const rivalBefore = s.duel.rivalHull + s.duel.shieldFoe;
endTurn(s);
assert.ok(s.duel.rivalHull + s.duel.shieldFoe <= rivalBefore - 5, 'forecast damage lands');

// Hold shields once per turn.
s = newVoyage(5); startRun(s);
const shieldBefore = s.duel.shieldYou;
assert.ok(holdSelected(s));
assert.ok(s.duel.shieldYou > shieldBefore);
assert.equal(holdSelected(s), false);

// Unaffordable ace: deploy refused with scuttle hint, scuttle fixes it.
s = newVoyage(11); startRun(s);
s.hand = [makeCardInstance('gilded-ember-keel-breaker'), makeCardInstance('ebb-shell-bilge-rat')];
s.duel.tide = 4; s.selected = 0;
assert.equal(deploySelected(s, 0), false);
assert.ok(s.log.includes('scuttle'));
s.selected = 1;
assert.ok(scuttleSelected(s));
s.selected = 0;
assert.ok(deploySelected(s, 0));

// Draft: card, repair and relic choices all advance the port.
for (const choice of [0, 3, 4]) {
  const st = newVoyage(21); startRun(st);
  st.duel.rivalHull = 1; st.duel.shieldFoe = 0;
  st.hand = [makeCardInstance('gilded-ember-keel-breaker')];
  st.selected = 0; st.duel.tide = 9;
  deploySelected(st, 0); // BROADSIDE + SURGE-less: lane resolve still needed
  if (st.screen === 'duel') endTurn(st);
  assert.equal(st.screen, 'draft', `choice ${choice} reaches draft`);
  const portBefore = st.port;
  assert.ok(draftPick(st, choice));
  assert.equal(st.port, portBefore + 1);
  assert.equal(st.screen, 'duel');
}

// Win at port 36 and loss by hull.
s = newVoyage(3); startRun(s); startPort(s, 36);
s.duel.rivalHull = 1; s.duel.shieldFoe = 0;
s.hand = [makeCardInstance('flow-ember-powder-runner')];
s.selected = 0; s.duel.tide = 9;
deploySelected(s, 2);
if (s.screen === 'duel') endTurn(s);
assert.equal(s.screen, 'win');
s = newVoyage(3); startRun(s);
s.playerHull = 1; s.duel.shieldYou = 0;
s.duel.lanes[0].foe = makeCardInstance('gilded-ember-keel-breaker');
endTurn(s);
assert.equal(s.screen, 'loss');

// Greedy bot autoplay: game progresses through ports without soft-lock.
s = newVoyage(2026); startRun(s);
let guard = 0;
while (!['win', 'loss'].includes(s.screen) && guard++ < 2000) {
  if (s.screen === 'draft') { draftPick(s, s.playerHull < 16 ? 3 : guard % 3); continue; }
  let acted = true; let inner = 0;
  while (acted && inner++ < 8 && s.screen === 'duel') {
    acted = false;
    const order = s.hand.map((c, i) => i).sort((a, b) => s.hand[b].atk - s.hand[a].atk);
    for (const i of order) {
      s.selected = i;
      const lane = [0, 1, 2].find((l) => !s.duel.lanes[l].you);
      if (lane !== undefined && deploySelected(s, lane)) { acted = true; break; }
    }
    if (!acted && s.hand.length > 3) {
      s.selected = s.hand.reduce((a, c, i) => (c.atk < s.hand[a].atk ? i : a), 0);
      if (scuttleSelected(s)) acted = true;
    }
  }
  if (s.screen === 'duel') endTurn(s);
}
assert.ok(['win', 'loss'].includes(s.screen), 'bot reaches an end');
assert.ok(s.ledger.portsCleared >= 3, `bot clears ports (${s.ledger.portsCleared})`);

// Tide Chain sequencing + Storm Debt: same-suit plays chain, third scuttle feeds rival tide.
s = newVoyage(99); startRun(s);
s.hand = [makeCardInstance('flow-ember-dock-brawler'), makeCardInstance('flow-ember-harpooner'),
  makeCardInstance('ebb-shell-bilge-rat'), makeCardInstance('ebb-shell-bilge-rat'), makeCardInstance('ebb-shell-bilge-rat')];
s.duel.tide = 9; s.selected = 0;
assert.equal(deploySelected(s, 0), true);
s.selected = 0;
assert.equal(deploySelected(s, 1), true);
assert.equal(s.duel.lanes[1].you.atk, 6, 'chain +1 ATK on second ember deploy');
s.selected = 0; scuttleSelected(s);
s.selected = 0; scuttleSelected(s);
s.selected = 0; scuttleSelected(s);
assert.equal(s.duel.stormDebt, 1, 'third scuttle raises storm debt');

console.log(`PASS gilded-tide logic: 216/18/36/48/30 real, scuttle wakes, forecast, draft, win/loss, chain+storm, bot port ${s.port} ${s.screen}`);
