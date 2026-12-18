// Captain intent is declared, never hidden: NEXT is the deploy or scuttle
// the captain will make, THEN is the card after it. The bot plays by the
// same rules as the player — deploy a fighter, or scuttle it for Tide and
// its Wake — choosing from its face-up hand with a readable heuristic.
import { LANES } from './lanes-resolve-port-to-starboard.js';

export function rivalTideForTurn(duel) {
  let tide = Math.min(7, 1 + duel.turn) + (duel.stormDebt || 0); // your scuttles raise the storm that feeds her
  if (duel.captain.traitKind === 'startTide' && duel.turn === 1) tide += duel.captain.traitValue;
  return tide;
}
function bestLaneFor(duel, captain) {
  let best = -1; let bestScore = -Infinity;
  for (let i = 0; i < 3; i++) {
    if (duel.lanes[i].foe) continue;
    const yours = duel.lanes[i].you;
    let score = yours ? 10 - yours.hp : 6; // prefer cracking a weak blocker, else open hull
    if (captain.traitKind === 'weakLane' && yours) score += 4;
    if (captain.traitKind === 'portAtk' && i === 0) score += 3;
    if (score > bestScore) { bestScore = score; best = i; }
  }
  return best;
}
export function planCaptainMove(duel) {
  const tide = rivalTideForTurn(duel);
  const affordable = duel.rivalHand
    .map((card, index) => ({ card, index }))
    .filter(({ card }) => card.cost <= tide)
    .sort((a, b) => (b.card.atk + b.card.hp) - (a.card.atk + a.card.hp));
  const lane = bestLaneFor(duel, duel.captain);
  if (affordable.length && lane >= 0) {
    const { card, index } = affordable[0];
    const then = affordable[1]?.card || duel.rivalHand.find((c) => c !== card) || null;
    return {
      kind: 'deploy', index, lane, card, then,
      text: `NEXT: deploy ${card.name} to ${LANES[lane]} (${card.atk}/${card.hp})`,
      thenText: then ? `THEN: ${then.name} (${then.atk}/${then.hp}, cost ${then.cost})` : 'THEN: scuttle for Tide',
    };
  }
  if (duel.rivalHand.length) {
    const weakest = duel.rivalHand.reduce((a, b) => (a.atk + a.hp <= b.atk + b.hp ? a : b));
    const index = duel.rivalHand.indexOf(weakest);
    return {
      kind: 'scuttle', index, lane: -1, card: weakest, then: null,
      text: `NEXT: scuttle ${weakest.name} for Tide + Wake`,
      thenText: 'THEN: deploy with the raised Tide',
    };
  }
  return { kind: 'pass', index: -1, lane: -1, card: null, then: null, text: 'NEXT: hold course', thenText: 'THEN: draw' };
}
export function declareCaptainIntent(duel) {
  duel.intent = planCaptainMove(duel);
  return duel.intent;
}
