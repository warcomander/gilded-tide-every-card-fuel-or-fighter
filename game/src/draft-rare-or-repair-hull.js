// After every port: draft 1 of 3 rare cards into your deck, OR repair
// +6 hull, OR take a relic. The card you draft is fuel and fighter both —
// it can be scuttled the turn it clogs your hand, so no draft is ever dead.
import { CARD_FORMS, makeCardInstance } from './72-designs-216-card-forms.js';
import { RELICS } from './36-ports-48-relics-30-sea-rules.js';
import { pickWithSeed } from './seeded-rng-deterministic.js';

export function offerDraft(state, rng) {
  const rares = CARD_FORMS.filter((f) => f.tide === 'gilded' && f.cost >= 2 && f.cost <= 5);
  const cards = [];
  const seen = new Set();
  while (cards.length < 3) {
    const form = pickWithSeed(rares, rng);
    if (seen.has(form.formId)) continue;
    seen.add(form.formId);
    cards.push(makeCardInstance(form.formId));
  }
  const owned = new Set(state.relics.map((r) => r.relicId));
  const relicPool = RELICS.filter((r) => !owned.has(r.relicId));
  const relic = relicPool.length ? pickWithSeed(relicPool, rng) : null;
  return { cards, relic, repair: 6 };
}
