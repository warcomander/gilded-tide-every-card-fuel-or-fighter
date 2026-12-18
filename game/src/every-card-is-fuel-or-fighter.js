// GILDED TIDE core: every card is fuel or a fighter. State G is plain
// serializable data; moves are pure transitions on it (boardgame.io-style
// state/moves/phases, no library, offline). Phases: title, duel, draft,
// win, loss. A dead hand does not exist here — only an expensive choice:
// deploy the ace and starve the next wave, or scuttle it for Tide + Wake.
import { CARD_DESIGNS, CARD_FORMS, makeCardInstance, wakeText } from './72-designs-216-card-forms.js';
import { captainForPort } from './18-captains-who-read-your-tide.js';
import { VOYAGE_PORTS, seaRuleForPort } from './36-ports-48-relics-30-sea-rules.js';
import { LANES, damageUnit, forecastLaneResolve, resolveLanes } from './lanes-resolve-port-to-starboard.js';
import { declareCaptainIntent, planCaptainMove, rivalTideForTurn } from './captain-intent-next-then.js';
import { offerDraft } from './draft-rare-or-repair-hull.js';
import { mulberry32, shuffleWithSeed } from './seeded-rng-deterministic.js';

export const DEPTH = { forms: 216, captains: 18, ports: 36, relics: 48, seaRules: 30 };
export const DECISION = 'EVERY CARD IS FUEL OR A FIGHTER';

function relicSum(state, kind) {
  return state.relics.filter((r) => r.kind === kind).reduce((s, r) => s + r.value, 0);
}
function seaValue(state, kind) {
  const rule = state.duel?.seaRule;
  return rule && rule.kind === kind ? rule.value : 0;
}
export function tideCapFor(state) {
  let cap = 8 + relicSum(state, 'tideCap') + seaValue(state, 'tideCap');
  if (state.duel?.captain.traitKind === 'tideCapTax') cap -= 1;
  return Math.max(4, cap);
}
export function handSizeFor(state) { return 5 + relicSum(state, 'handSize'); }
function wakeAmpFor(state) { return relicSum(state, 'wakeAmp') + seaValue(state, 'wakeAmp'); }

function startingDeck(rng) {
  // 24 cards: every suit, mostly FLOW with EBB kindling, costs 0-3.
  const deck = [];
  const suits = ['ember', 'wave', 'shell', 'gale'];
  for (let i = 0; i < 24; i++) {
    const pool = CARD_FORMS.filter((f) => f.suit === suits[i % 4] && f.cost <= 3 && f.tide !== 'gilded');
    deck.push(makeCardInstance(pool[(i * 5 + 2) % pool.length].formId));
  }
  return shuffleWithSeed(deck, rng);
}
function rivalDeckFor(captain, port, rng) {
  const deck = [];
  const suits = [captain.suit, 'ember', 'wave', 'shell', 'gale'];
  for (let i = 0; i < 24; i++) {
    const pool = CARD_FORMS.filter((f) => f.suit === suits[i % suits.length] && f.cost <= 4 && f.tide !== 'gilded');
    deck.push(makeCardInstance(pool[(i * 7 + port) % pool.length].formId));
  }
  return shuffleWithSeed(deck, rng);
}

export function newVoyage(seed = 20261218) {
  const rng = mulberry32(seed);
  const state = {
    screen: 'title', seed, port: 1,
    playerHull: 40, playerHullMax: 40,
    deck: startingDeck(rng), hand: [], discard: [], relics: [],
    duel: null, draft: null, selected: 0,
    ledger: { deployed: 0, scuttled: 0, wakeHull: 0, drafts: 0, portsCleared: 0, acesScuttled: 0 },
    log: 'Sail 36 ports. Every card is fuel or a fighter.',
    rngState: seed,
  };
  state._rng = rng;
  return state;
}
function rngOf(state) {
  if (!state._rng) state._rng = mulberry32(state.seed + state.port * 131 + state.ledger.portsCleared * 17);
  return state._rng;
}
function drawCards(state, who, count) {
  const duel = state.duel;
  const deck = who === 'you' ? state.deck : duel.rivalDeck;
  const hand = who === 'you' ? state.hand : duel.rivalHand;
  for (let i = 0; i < count; i++) {
    if (!deck.length) {
      if (who === 'you' && state.discard.length) {
        state.deck = shuffleWithSeed(state.discard, rngOf(state));
        state.discard = [];
      } else break;
    }
    const pile = who === 'you' ? state.deck : duel.rivalDeck;
    if (pile.length) hand.push(pile.pop());
  }
}

export function startPort(state, port = state.port) {
  const rng = rngOf(state);
  const captain = captainForPort(port);
  const seaRule = seaRuleForPort(port);
  const info = VOYAGE_PORTS[port - 1];
  const hullBonus = info.type === 'elite' ? 8 : info.type === 'boss' ? 14 : info.type === 'rest' ? -4 : 0;
  state.port = port;
  state.screen = 'duel';
  const survivors = state.duel ? state.duel.lanes.map((l) => l.you).filter(Boolean) : [];
  state.deck = shuffleWithSeed([...state.deck, ...state.discard, ...state.hand, ...survivors], rng);
  state.hand = [];
  state.discard = [];
  state.duel = {
    captain, seaRule, portInfo: info,
    rivalHull: captain.baseHull + hullBonus + Math.floor(port / 3),
    rivalHullMax: captain.baseHull + hullBonus + Math.floor(port / 3),
    rivalHand: [], rivalDeck: rivalDeckFor(captain, port, rng),
    lanes: [0, 1, 2].map(() => ({ you: null, foe: null })),
    tide: 4, tideMax: 4, turn: 1, shieldYou: 0, shieldFoe: 0,
    holdUsed: false, firstDeployUsed: false, scuttlesThisTurn: 0,
    chainSuit: null, chainCount: 0, storm: 0, stormDebt: 0,
    intent: null, events: [],
  };
  const duel = state.duel;
  duel.tideMax = Math.min(tideCapFor(state), 4);
  duel.tide = duel.tideMax + relicSum(state, 'startTide');
  duel.shieldYou = relicSum(state, 'startShield') + Math.max(0, seaValue(state, 'startShield'));
  duel.shieldFoe = Math.max(0, seaValue(state, 'startShield'))
    + (captain.traitKind === 'startShield' ? captain.traitValue : 0)
    + (captain.traitKind === 'admiral' ? 3 : 0);
  if (captain.traitKind === 'admiral') duel.rivalHull += 6, duel.rivalHullMax += 6;
  drawCards(state, 'you', handSizeFor(state));
  drawCards(state, 'foe', 4);
  state.selected = 0;
  declareCaptainIntent(duel);
  state.log = `Port ${port} ${info.name}: ${captain.name}. ${seaRule.name} — ${seaRule.text}.`;
  return state;
}
export function startRun(state) {
  state.playerHullMax = 40 + relicSum(state, 'hullMax');
  state.playerHull = state.playerHullMax;
  return startPort(state, 1);
}

function applyHullDamage(state, side, amount) {
  const duel = state.duel;
  if (amount <= 0) return 0;
  if (side === 'foe' && duel.captain.traitKind === 'hullArmor') amount = Math.max(0, amount - 1);
  const shieldKey = side === 'you' ? 'shieldYou' : 'shieldFoe';
  const absorbed = Math.min(duel[shieldKey], amount);
  duel[shieldKey] -= absorbed;
  const through = amount - absorbed;
  if (side === 'you') state.playerHull -= through;
  else duel.rivalHull -= through;
  return through;
}
function onUnitDeath(state, side, unit) {
  if (unit.keyword !== 'SALVAGE') return;
  if (side === 'you') {
    drawCards(state, 'you', 1);
    state.duel.tide += 1 + relicSum(state, 'salvageTide');
    state.log = `SALVAGE: ${unit.name} sinks, you draw 1 and gain Tide.`;
  } else {
    drawCards(state, 'foe', 1);
  }
}
function deployEffects(state, side, laneIndex, card) {
  const duel = state.duel;
  const theirs = side === 'you' ? 'foe' : 'you';
  if (card.keyword === 'BROADSIDE') {
    const dmg = 1 + (side === 'you' ? relicSum(state, 'broadsideDmg')
      : duel.captain.traitKind === 'broadside' ? duel.captain.traitValue : 0);
    for (let i = 0; i < 3; i++) {
      const target = duel.lanes[i][theirs];
      if (target && damageUnit(target, dmg)) {
        duel.lanes[i][theirs] = null;
        onUnitDeath(state, theirs, target);
      }
    }
    duel.events.push(`BROADSIDE: ${card.name} splashes every rival unit for ${dmg}`);
  }
  if (card.keyword === 'SURGE') {
    const bonus = side === 'you' ? relicSum(state, 'surgeDmg')
      : duel.captain.traitKind === 'surge' ? duel.captain.traitValue : 0;
    const power = card.atk + bonus;
    const defender = duel.lanes[laneIndex][theirs];
    if (defender) {
      if (damageUnit(defender, power)) {
        duel.lanes[laneIndex][theirs] = null;
        onUnitDeath(state, theirs, defender);
      }
      duel.events.push(`SURGE: ${card.name} strikes ${defender.name} for ${power} on deploy`);
    } else {
      const through = applyHullDamage(state, theirs, power);
      duel.events.push(`SURGE: ${card.name} strikes the hull for ${through} on deploy`);
    }
  }
}
export function deployCostFor(state, card) {
  let cost = card.cost;
  if (!state.duel.firstDeployUsed) cost -= relicSum(state, 'firstDiscount');
  return Math.max(0, cost);
}
export function deploySelected(state, laneIndex) {
  const duel = state.duel;
  const card = state.hand[state.selected];
  if (!card || state.screen !== 'duel') return false;
  if (duel.lanes[laneIndex].you) { state.log = `${LANES[laneIndex]} lane is occupied.`; return false; }
  const cost = deployCostFor(state, card);
  if (duel.tide < cost) {
    state.log = `Need ${cost - duel.tide} more Tide — scuttle any other card for +1 Tide and its Wake.`;
    return false;
  }
  duel.tide -= cost;
  duel.firstDeployUsed = true;
  state.hand.splice(state.selected, 1);
  const chainBonus = duel.chainSuit === card.suit ? duel.chainCount : 0;
  const unit = { ...card, atk: card.atk + chainBonus, hp: card.hp + (card.keyword === 'ANCHOR' ? relicSum(state, 'anchorHp') : 0) };
  duel.chainSuit = card.suit; duel.chainCount = chainBonus + 1;
  unit.maxHp = unit.hp;
  duel.lanes[laneIndex].you = unit;
  state.ledger.deployed++;
  state.selected = Math.max(0, Math.min(state.selected, state.hand.length - 1));
  state.log = `Deployed ${card.name} to ${LANES[laneIndex]} for ${cost} Tide${chainBonus ? `, TIDE CHAIN +${chainBonus} ATK` : ''}.`;
  deployEffects(state, 'you', laneIndex, unit);
  checkDuelEnd(state);
  if (state.screen === 'duel') declareCaptainIntent(duel);
  return true;
}
export function scuttleSelected(state) {
  const duel = state.duel;
  const card = state.hand[state.selected];
  if (!card || state.screen !== 'duel') return false;
  state.hand.splice(state.selected, 1);
  state.discard.push(card);
  state.ledger.scuttled++;
  if (card.atk >= 7) state.ledger.acesScuttled++;
  let gained = 1 + relicSum(state, 'scuttleTide') + seaValue(state, 'scuttleTide');
  const wakeTaxed = duel.captain.traitKind === 'wakeTax' && duel.scuttlesThisTurn === 0;
  duel.scuttlesThisTurn++;
  if (duel.chainSuit === card.suit) duel.chainCount++; else { duel.chainSuit = card.suit; duel.chainCount = 1; }
  duel.storm++;
  if (duel.storm >= 3) { duel.storm = 0; duel.stormDebt++; }
  const wake = Math.max(1, card.wake + wakeAmpFor(state));
  let wakeDone = '';
  if (!wakeTaxed) {
    if (card.suit === 'ember') {
      const through = applyHullDamage(state, 'foe', wake);
      state.ledger.wakeHull += through;
      wakeDone = `Wake pings rival hull for ${through}`;
    } else if (card.suit === 'wave') {
      const draws = Math.min(3, wake);
      drawCards(state, 'you', draws);
      wakeDone = `Wake draws ${draws}`;
    } else if (card.suit === 'shell') {
      duel.shieldYou += wake;
      wakeDone = `Wake shields your hull +${wake}`;
    } else {
      gained += wake;
      wakeDone = `Wake raises the Gale`;
    }
  } else wakeDone = 'AUNTIE UNDERTOW taxes the first Wake — no Wake this scuttle';
  duel.tide = Math.min(tideCapFor(state) + 3, duel.tide + gained);
  state.selected = Math.max(0, Math.min(state.selected, state.hand.length - 1));
  state.log = `Scuttled ${card.name}: +${gained} Tide. ${wakeDone}.`;
  checkDuelEnd(state);
  if (state.screen === 'duel') declareCaptainIntent(duel);
  return true;
}
export function holdSelected(state) {
  const duel = state.duel;
  const card = state.hand[state.selected];
  if (!card || state.screen !== 'duel' || duel.holdUsed) return false;
  duel.holdUsed = true;
  const shield = 2 + relicSum(state, 'holdShield');
  duel.shieldYou += shield;
  state.log = `Hold ${card.name} for the next wave: hull shield +${shield}.`;
  return true;
}
function laneMods(state, side) {
  const duel = state.duel;
  return {
    laneAtk: seaValue(state, 'laneAtk') + (side === 'you' ? relicSum(state, 'laneAtk') : 0),
    hullDmg: seaValue(state, 'hullDmg'),
  };
}
export function forecastFor(state) {
  const duel = state.duel;
  const yours = forecastLaneResolve(duel.lanes, 'you', laneMods(state, 'you').laneAtk, laneMods(state, 'you').hullDmg);
  const foes = forecastLaneResolve(yours.lanesAfter, 'foe', laneMods(state, 'foe').laneAtk, laneMods(state, 'foe').hullDmg);
  return { toRivalHull: yours.hullDamage, toYourHull: foes.hullDamage, kills: yours.kills, foeKills: foes.kills };
}
function rivalAct(state) {
  const duel = state.duel;
  let tide = rivalTideForTurn(duel);
  let guard = 0; let deploys = 0;
  while (guard++ < 5 && deploys < 2) {
    const plan = planCaptainMove(duel);
    if (plan.kind === 'deploy' && plan.card.cost <= tide) {
      tide -= plan.card.cost;
      duel.rivalHand.splice(plan.index, 1);
      const unit = { ...plan.card };
      if (unit.keyword === 'ANCHOR' && duel.captain.traitKind === 'anchorHp') unit.hp += duel.captain.traitValue;
      if (unit.suit === duel.captain.suit && duel.captain.traitKind === 'suitHp') unit.hp += 1;
      if (plan.lane === 0 && duel.captain.traitKind === 'portAtk') unit.atk += 1;
      unit.maxHp = unit.hp;
      duel.lanes[plan.lane].foe = unit; deploys++;
      duel.events.push(`${duel.captain.name} deploys ${unit.name} to ${LANES[plan.lane]}`);
      deployEffects(state, 'foe', plan.lane, unit);
      if (checkDuelEnd(state)) return;
    } else if (plan.kind === 'scuttle') {
      const card = duel.rivalHand.splice(plan.index, 1)[0];
      let gained = 1;
      if (card.suit === 'ember') {
        const ping = card.wake + (duel.captain.traitKind === 'scuttlePing' ? 1 : 0);
        applyHullDamage(state, 'you', ping);
        duel.events.push(`${duel.captain.name} scuttles ${card.name}: Wake pings your hull ${ping}`);
      } else if (card.suit === 'wave') { drawCards(state, 'foe', Math.min(2, card.wake)); }
      else if (card.suit === 'shell') { duel.shieldFoe += card.wake; }
      else gained += card.wake + (duel.captain.traitKind === 'galeScuttle' ? 1 : 0);
      if (duel.captain.traitKind === 'scuttleRepair') duel.rivalHull = Math.min(duel.rivalHullMax, duel.rivalHull + 1);
      tide += gained;
      if (checkDuelEnd(state)) return;
      if (!duel.rivalHand.some((c) => c.cost <= tide)) break;
    } else break;
  }
}
export function endTurn(state) {
  const duel = state.duel;
  if (!duel || state.screen !== 'duel') return false;
  duel.events = [];
  const yourEvents = resolveLanes(duel, 'you', laneMods(state, 'you'),
    (side, unit) => onUnitDeath(state, side, unit),
    (side, amount) => applyHullDamage(state, side, amount));
  duel.events.push(...yourEvents);
  if (checkDuelEnd(state)) return true;
  if (duel.captain.traitKind === 'tideSteal' && duel.tide >= 3) {
    duel.tide -= 1;
    duel.events.push('THE LANTERN THIEF steals 1 of your unspent Tide');
  }
  rivalAct(state);
  if (state.screen !== 'duel') return true;
  const foeEvents = resolveLanes(duel, 'foe', laneMods(state, 'foe'),
    (side, unit) => onUnitDeath(state, side, unit),
    (side, amount) => applyHullDamage(state, side, amount));
  duel.events.push(...foeEvents);
  if (checkDuelEnd(state)) return true;
  duel.turn++; duel.chainSuit = null; duel.chainCount = 0;
  duel.tideMax = Math.min(tideCapFor(state), duel.tideMax + 1);
  duel.tide = duel.tideMax;
  duel.holdUsed = false;
  duel.firstDeployUsed = false;
  duel.scuttlesThisTurn = 0;
  const drawCount = Math.max(0, handSizeFor(state) - state.hand.length) + Math.max(0, seaValue(state, 'draw'));
  drawCards(state, 'you', drawCount);
  const rivalDraw = Math.max(0, 4 - duel.rivalHand.length)
    + (duel.captain.traitKind === 'extraDraw' ? 1 : 0);
  drawCards(state, 'foe', rivalDraw);
  state.selected = Math.max(0, Math.min(state.selected, state.hand.length - 1));
  declareCaptainIntent(duel);
  state.log = duel.events[duel.events.length - 1] || `Turn ${duel.turn}: Tide rises to ${duel.tideMax}.`;
  return true;
}
export function checkDuelEnd(state) {
  const duel = state.duel;
  if (!duel) return false;
  if (state.playerHull <= 0) {
    state.screen = 'loss';
    state.log = `Your hull breaks at port ${state.port}. The tide keeps the rest.`;
    return true;
  }
  if (duel.rivalHull <= 0) {
    state.ledger.portsCleared = Math.max(state.ledger.portsCleared, state.port);
    if (state.port >= 36) {
      state.screen = 'win';
      state.log = 'THE GILDED ADMIRAL strikes his colours. The tide is yours.';
    } else {
      state.playerHull = Math.min(state.playerHullMax, state.playerHull + 12 + relicSum(state, 'repairOnWin'));
      state.draft = offerDraft(state, rngOf(state));
      state.screen = 'draft';
      state.log = `${duel.captain.name} sunk at port ${state.port}. Draft a rare, repair, or take a relic.`;
    }
    return true;
  }
  return false;
}
export function draftPick(state, choice) {
  if (state.screen !== 'draft' || !state.draft) return false;
  if (choice >= 0 && choice < 3) {
    state.deck.push(state.draft.cards[choice]);
    state.log = `Drafted ${state.draft.cards[choice].name} — fuel or fighter, your call.`;
  } else if (choice === 3) {
    const repair = state.draft.repair + relicSum(state, 'draftHull');
    state.playerHull = Math.min(state.playerHullMax, state.playerHull + repair);
    state.log = `Repaired +${repair} hull instead of drafting.`;
  } else if (choice === 4 && state.draft.relic) {
    state.relics.push(state.draft.relic);
    if (state.draft.relic.kind === 'hullMax') {
      state.playerHullMax += state.draft.relic.value;
      state.playerHull += state.draft.relic.value;
    }
    state.log = `Took relic ${state.draft.relic.name}: ${state.draft.relic.text}.`;
  } else return false;
  state.ledger.drafts++;
  state.draft = null;
  startPort(state, state.port + 1);
  return true;
}
export function priceTheCall(state) {
  const duel = state.duel;
  const card = state.hand[state.selected];
  if (!card || !duel) return null;
  const cost = deployCostFor(state, card);
  const forecast = forecastFor(state);
  return {
    card, cost, affordable: duel.tide >= cost, tide: duel.tide,
    deployText: duel.tide >= cost
      ? `DEPLOY ${card.name} — ${cost} Tide, ${card.atk}/${card.hp} ${card.keyword}`
      : `DEPLOY needs ${cost} Tide, you hold ${duel.tide} — scuttle another card first`,
    scuttleText: wakeText(card),
    holdText: duel.holdUsed ? 'HOLD already used this turn' : `HOLD it — shield +${2 + relicSum(state, 'holdShield')}, keep the ace`,
    forecast,
  };
}
export { CARD_DESIGNS, wakeText };
