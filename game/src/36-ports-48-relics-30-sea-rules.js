// The voyage: 36 ports to THE GILDED ADMIRAL, 48 relics (16 families x 3
// tiers, every one wired into the rules), and 30 sea rules (10 weathers x
// 3 strengths) that reprice Tide, Wakes and lanes at each port.
const PORT_NAMES = [
  'FIRST LANTERN', 'BILGE MARKET', 'GULL ROOKERY', 'SOUP HARBOR', 'ROPE YARDS',
  'FOG STAIRS', 'PEARL STEPS', 'EMBER DOCKS', 'SHELL COURT', 'GALE TOWERS',
  'WRECK GARDEN', 'TIDE LEDGER', 'ANCHOR FIELD', 'LANTERN ROW', 'COLD CURRENT',
  'BARNACLE GATE', 'HARPOON ALLEY', 'MIRROR BAY', 'SALT CHAPEL', 'KEEL WORKS',
  'STORM KITCHEN', 'DROWNED BELLS', 'MOTHER REEF', 'COIN SHALLOWS', 'NET LOFTS',
  'WIND COURT', 'GLASS HARBOR', 'EMBER CATHEDRAL', 'LAST FERRY', 'GOLDEN BILGE',
  'ADMIRAL STAIRS', 'POWDER STEPS', 'SILENT LANTERNS', 'GILDED GATE', 'MIRROR THRONE',
  'THE ADMIRALTY',
];
export function buildVoyageMap() {
  return PORT_NAMES.map((name, i) => {
    const port = i + 1;
    const type = port === 36 ? 'boss' : port % 9 === 0 ? 'elite'
      : port % 6 === 0 ? 'rest' : port % 4 === 0 ? 'draft' : 'duel';
    return { port, name, type, seaRuleIndex: (port * 7) % 30 };
  });
}
export const VOYAGE_PORTS = buildVoyageMap();

const RELIC_FAMILIES = [
  ['BRASS TIDE GAUGE', 'startTide', 'Start duels with +N Tide'],
  ['DEEP CHANNEL CHART', 'tideCap', 'Tide cap +N'],
  ['SCUTTLE WRENCH', 'scuttleTide', 'Scuttling gives +N extra Tide'],
  ['EMBER BLOWPIPE', 'wakeAmp', 'Wake numbers +N'],
  ['SHELL PLATING', 'startShield', 'Start duels with +N hull shield'],
  ['WIDE HAND SAIL', 'handSize', 'Hand size +N'],
  ['LANE RAM', 'laneAtk', 'Your units +N ATK when lanes resolve'],
  ['REPAIR CRANE', 'repairOnWin', 'Repair +N hull after each win'],
  ['DRAFT LEDGER', 'draftHull', 'Draft repair option +N hull'],
  ['SURGE POWDER', 'surgeDmg', 'SURGE strikes +N'],
  ['ANCHOR CHAIN', 'anchorHp', 'Your ANCHOR units +N HP'],
  ['SALVAGE NET', 'salvageTide', 'SALVAGE also gains +N Tide'],
  ['BROADSIDE BELLS', 'broadsideDmg', 'BROADSIDE hits +N'],
  ['FIRST SAIL DISCOUNT', 'firstDiscount', 'First deploy each turn costs N less'],
  ['THICK HULL TIMBERS', 'hullMax', 'Max hull +N'],
  ['CAPTAIN ECHO', 'holdShield', 'HOLD shields +N more'],
];
export const RELICS = [];
for (const [family, kind, text] of RELIC_FAMILIES) {
  for (let tier = 1; tier <= 3; tier++) {
    RELICS.push({
      relicId: `${family.toLowerCase().replaceAll(' ', '-')}-${tier}`,
      name: `${family} ${['I', 'II', 'III'][tier - 1]}`,
      family, kind, tier, value: tier,
      text: text.replace('N', String(tier)),
    });
  }
}
const WEATHERS = [
  ['TAILWIND', 'tideCap', 1, 'Tide cap +N'], ['HEADWIND', 'tideCap', -1, 'Tide cap -N'],
  ['EMBER RAIN', 'wakeAmp', 1, 'Wakes +N'], ['DEAD CALM', 'wakeAmp', -1, 'Wakes -N'],
  ['SWELL', 'laneAtk', 1, 'Lane attacks +N'], ['GLASS SEA', 'laneAtk', -1, 'Lane attacks -N'],
  ['SHELL FOG', 'startShield', 2, 'Both hulls +N shield'], ['CLEAR SKIES', 'draw', 1, 'Draw +N each turn'],
  ['ROUGH WATER', 'hullDmg', 1, 'Unblocked lane hits +N hull'], ['GILDED DAWN', 'scuttleTide', 1, 'Scuttles +N Tide'],
];
export const SEA_RULES = [];
for (const [weather, kind, per, text] of WEATHERS) {
  for (let strength = 1; strength <= 3; strength++) {
    SEA_RULES.push({
      ruleId: `${weather.toLowerCase().replaceAll(' ', '-')}-${strength}`,
      name: `${weather} ${['I', 'II', 'III'][strength - 1]}`,
      weather, kind, value: per * strength,
      text: text.replace('N', String(Math.abs(per * strength))),
    });
  }
}
export function seaRuleForPort(port) {
  return SEA_RULES[VOYAGE_PORTS[port - 1].seaRuleIndex];
}
