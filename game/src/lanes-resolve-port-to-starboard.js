// Three lanes — PORT, HELM, STARBOARD — resolve left to right at end of
// turn. A unit strikes the unit opposite it; unblocked, it strikes the
// hull. The forecast is exact: it simulates the same resolution the
// end-turn button will run, so the price of every call is readable first.
export const LANES = ['PORT', 'HELM', 'STARBOARD'];

export function damageUnit(unit, amount) {
  if (!unit || amount <= 0) return false;
  unit.hp -= amount;
  if (unit.hp <= 0 && unit.keyword === 'ANCHOR' && !unit.anchorUsed) {
    unit.hp = 1;
    unit.anchorUsed = true;
    return false;
  }
  return unit.hp <= 0;
}
function cloneUnit(unit) { return unit ? { ...unit } : null; }

// Simulate one side's lane resolution on copies. Returns hull damage dealt
// and which opposing units die. laneAtkBonus and hullBonus come from
// relics, sea rules and captain traits, already summed by the caller.
export function forecastLaneResolve(lanes, side, laneAtkBonus = 0, hullBonus = 0) {
  const mine = side === 'you' ? 'you' : 'foe';
  const theirs = side === 'you' ? 'foe' : 'you';
  const sim = lanes.map((lane) => ({ you: cloneUnit(lane.you), foe: cloneUnit(lane.foe) }));
  let hullDamage = 0;
  const kills = [];
  const strikes = [];
  for (let i = 0; i < 3; i++) {
    const attacker = sim[i][mine];
    if (!attacker) continue;
    const power = attacker.atk + laneAtkBonus;
    const defender = sim[i][theirs];
    if (defender) {
      const died = damageUnit(defender, power);
      strikes.push({ lane: i, power, target: defender.name, died });
      if (died) { kills.push(defender.name); sim[i][theirs] = null; }
    } else {
      const dmg = power + hullBonus;
      hullDamage += dmg;
      strikes.push({ lane: i, power: dmg, target: 'HULL', died: false });
    }
  }
  return { hullDamage, kills, strikes, lanesAfter: sim };
}

// Run the real resolution, mutating the duel. onDeath(side, unit) fires for
// SALVAGE and ledger bookkeeping; onHull(side, amount) applies shield/hull.
export function resolveLanes(duel, side, mods, onDeath, onHull) {
  const mine = side === 'you' ? 'you' : 'foe';
  const theirs = side === 'you' ? 'foe' : 'you';
  const events = [];
  for (let i = 0; i < 3; i++) {
    const attacker = duel.lanes[i][mine];
    if (!attacker) continue;
    const power = attacker.atk + (mods.laneAtk || 0);
    const defender = duel.lanes[i][theirs];
    if (defender) {
      const died = damageUnit(defender, power);
      events.push(`${LANES[i]}: ${attacker.name} hits ${defender.name} for ${power}${died ? ' — sunk' : ''}`);
      if (died) {
        duel.lanes[i][theirs] = null;
        onDeath(theirs, defender);
      }
    } else {
      const dmg = power + (mods.hullDmg || 0);
      events.push(`${LANES[i]}: ${attacker.name} strikes the hull for ${dmg}`);
      onHull(theirs, dmg);
    }
  }
  return events;
}
