// 18 named captains. Each sails a suit-biased deck, shows a readable trait,
// and telegraphs NEXT / THEN intent from a face-up hand, so every rival
// choice can be read and countered. The last captain waits at port 36.
export const CAPTAINS = [
  ['MOTHER OF WRECKS', 'ember', 'Her scuttles ping for +1', 'scuttlePing', 1, '#8c2f12', 'wide hat, wreck lantern'],
  ['CAPTAIN IOU', 'gale', 'Starts every duel at +1 Tide', 'startTide', 1, '#4a2a6a', 'ledger coat, coin grin'],
  ['THE FERRYMAN', 'wave', 'Draws an extra card each turn', 'extraDraw', 1, '#123a5c', 'hood, long oar'],
  ['SISTER SHORTCHANGE', 'ember', 'Her first deploy each duel is free', 'freeFirst', 1, '#a03a5c', 'tilted cap, quick hands'],
  ['OLD MAN HARBOR', 'shell', 'His hull starts behind 4 shield', 'startShield', 4, '#1d5c4a', 'white beard, shell pipe'],
  ['MADAME BALLAST', 'shell', 'Her ANCHOR units gain +2 HP', 'anchorHp', 2, '#5c4a12', 'brass goggles, heavy coat'],
  ['THE GULL KING', 'gale', 'His BROADSIDE hits for +1', 'broadside', 1, '#6a6a7a', 'feather crown, beak mask'],
  ['AUNTIE UNDERTOW', 'wave', 'Your first scuttle each turn gives no Wake', 'wakeTax', 1, '#0d4a6a', 'net shawl, stern eyes'],
  ['BROTHER BILGE', 'ember', 'His SURGE units strike for +1', 'surge', 1, '#6a2a12', 'soot face, red scarf'],
  ['THE CARTOGRAPHER', 'wave', 'She always deploys to your weakest lane', 'weakLane', 1, '#2a5c3a', 'map cloak, brass compass'],
  ['CAPTAIN COLD SOUP', 'shell', 'Repairs 1 hull whenever she scuttles', 'scuttleRepair', 1, '#3a5c6a', 'soup ladle, patched hat'],
  ['THE LANTERN THIEF', 'gale', 'Steals 1 Tide when you end with 3+', 'tideSteal', 1, '#2a2a4a', 'dark hood, stolen lantern'],
  ['GRANDMA BROADSIDE', 'ember', 'Her units gain +1 ATK in PORT lane', 'portAtk', 1, '#8c4a12', 'shawl, cannon earrings'],
  ['THE QUIET KEEL', 'shell', 'Takes 1 less hull damage per lane', 'hullArmor', 1, '#1d3a3a', 'plain coat, calm stare'],
  ['SIR SPLASHALOT', 'wave', 'His WAVE units gain +1 HP', 'suitHp', 1, '#1668b4', 'plumed hat, wet boots'],
  ['THE TIDE TAXMAN', 'gale', 'Your Tide cap is 1 lower this duel', 'tideCapTax', 1, '#4a3a12', 'stamp, abacus, thin smile'],
  ['WIDOW WINDSOCK', 'gale', 'Her GALE scuttles raise +1 more Tide', 'galeScuttle', 1, '#7a3fa0', 'windsock scarf, sharp chin'],
  ['THE GILDED ADMIRAL', 'ember', 'Final captain: +6 hull, all traits at half', 'admiral', 6, '#8c6a0e', 'gold epaulettes, mirror mask'],
].map(([name, suit, trait, traitKind, traitValue, color, look], i) => ({
  captainId: i, name, suit, trait, traitKind, traitValue, color, look,
  baseHull: 18 + i,
}));
export function captainForPort(port) {
  if (port >= 36) return CAPTAINS[17];
  return CAPTAINS[(port - 1) % 17];
}
