// 72 card designs in 3 tides = 216 forms. Every card has two honest uses:
// DEPLOY it as a fighter in a lane, or SCUTTLE it for +1 Tide and its Wake.
// Suits are told apart by colour AND shape: Ember flame, Wave crest,
// Shell spiral, Gale swirl. The Wake is what a scuttled card does on the
// way down: Ember pings the rival hull, Wave draws, Shell shields, Gale
// raises more Tide. Ebb forms are cheap and frail, Gilded forms cost more
// and hit harder with a stronger Wake.
export const SUITS = [
  { id: 'ember', name: 'EMBER', color: '#d94f1e', soft: '#ffe3d3', shape: 'flame', wakeVerb: 'PING HULL' },
  { id: 'wave', name: 'WAVE', color: '#1668b4', soft: '#d9ecff', shape: 'crest', wakeVerb: 'DRAW' },
  { id: 'shell', name: 'SHELL', color: '#0d7a6a', soft: '#d6f3ec', shape: 'spiral', wakeVerb: 'SHIELD HULL' },
  { id: 'gale', name: 'GALE', color: '#7a3fa0', soft: '#efdefa', shape: 'swirl', wakeVerb: 'RAISE TIDE' },
];
export const TIDES = [
  { id: 'ebb', name: 'EBB', costDelta: -1, atkDelta: -1, hpDelta: -1, wakeDelta: -1, band: '#8fb6c9' },
  { id: 'flow', name: 'FLOW', costDelta: 0, atkDelta: 0, hpDelta: 0, wakeDelta: 0, band: '#2e7fa8' },
  { id: 'gilded', name: 'GILDED', costDelta: 1, atkDelta: 2, hpDelta: 2, wakeDelta: 2, band: '#c9920e' },
];
export const KEYWORDS = {
  ANCHOR: 'Survives the first lethal blow at 1 HP',
  SURGE: 'Strikes its lane the moment it deploys',
  SALVAGE: 'On death: draw 1 and gain 1 Tide',
  BROADSIDE: 'On deploy: 1 damage to every rival unit',
};
// 18 crew roles x 4 suits = 72 designs. Role sets the stat line and keyword;
// suit sets the Wake. Names are original to this game.
const ROLES = [
  ['CABIN SPARK', 1, 2, 2, 'SURGE'], ['ROPEHAND', 1, 1, 4, 'ANCHOR'],
  ['LANTERN KEEPER', 2, 3, 3, 'SALVAGE'], ['HARPOONER', 3, 5, 3, 'BROADSIDE'],
  ['BILGE RAT', 0, 1, 1, 'SALVAGE'], ['SAIL MENDER', 2, 2, 5, 'ANCHOR'],
  ['POWDER RUNNER', 2, 4, 2, 'SURGE'], ['CHART READER', 2, 2, 4, 'SALVAGE'],
  ['ANCHOR OX', 3, 3, 7, 'ANCHOR'], ['GULL CALLER', 1, 2, 3, 'BROADSIDE'],
  ['TIDE WITCH', 3, 4, 4, 'SALVAGE'], ['KEEL BREAKER', 4, 7, 4, 'BROADSIDE'],
  ['FOG SINGER', 2, 3, 4, 'ANCHOR'], ['DOCK BRAWLER', 2, 4, 3, 'SURGE'],
  ['PEARL DIVER', 3, 3, 5, 'SALVAGE'], ['STORM COOK', 1, 3, 2, 'BROADSIDE'],
  ['WRECK SALVAGER', 3, 4, 5, 'SALVAGE'], ['GILDED ADMIRAL', 5, 9, 6, 'ANCHOR'],
];
function wakeBaseFor(suitId) {
  return { ember: 2, wave: 1, shell: 4, gale: 1 }[suitId];
}
export const CARD_DESIGNS = [];
for (const [role, cost, atk, hp, keyword] of ROLES) {
  for (const suit of SUITS) {
    CARD_DESIGNS.push({
      designId: `${suit.id}-${role.toLowerCase().replaceAll(' ', '-')}`,
      name: `${suit.name} ${role}`, role, suit: suit.id,
      cost, atk, hp, keyword, wakeBase: wakeBaseFor(suit.id),
    });
  }
}
export function buildAllCardForms() {
  const forms = [];
  for (const design of CARD_DESIGNS) {
    for (const tide of TIDES) {
      forms.push({
        formId: `${tide.id}-${design.designId}`,
        designId: design.designId,
        name: `${tide.name} ${design.name}`,
        role: design.role, suit: design.suit, tide: tide.id,
        cost: Math.max(0, design.cost + tide.costDelta),
        atk: Math.max(1, design.atk + tide.atkDelta),
        hp: Math.max(1, design.hp + tide.hpDelta),
        keyword: design.keyword,
        wake: Math.max(1, design.wakeBase + tide.wakeDelta),
      });
    }
  }
  return forms;
}
export const CARD_FORMS = buildAllCardForms();
export const FORM_BY_ID = new Map(CARD_FORMS.map((f) => [f.formId, f]));
let uidCounter = 1;
export function makeCardInstance(formId) {
  const form = FORM_BY_ID.get(formId);
  if (!form) throw new Error(`unknown card form ${formId}`);
  return { ...form, uid: uidCounter++, maxHp: form.hp };
}
export function wakeText(card) {
  const suit = SUITS.find((s) => s.id === card.suit);
  if (card.suit === 'ember') return `SCUTTLE: +1 TIDE, PING HULL ${card.wake}`;
  if (card.suit === 'wave') return `SCUTTLE: +1 TIDE, DRAW ${card.wake}`;
  if (card.suit === 'shell') return `SCUTTLE: +1 TIDE, SHIELD +${card.wake}`;
  return `SCUTTLE: +${1 + card.wake} TIDE (${suit.wakeVerb})`;
}
export function suitOf(card) { return SUITS.find((s) => s.id === card.suit); }
export function tideOf(card) { return TIDES.find((t) => t.id === card.tide); }
