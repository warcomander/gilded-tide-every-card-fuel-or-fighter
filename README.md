# GILDED TIDE

![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)
![rank](https://make.fun/badge/best-card-game-20261218-0000/warcomander/gilded-tide-every-card-fuel-or-fighter/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/warcomander/gilded-tide-every-card-fuel-or-fighter/reward.svg)

Entry for the [make.fun best card game bounty](https://make.fun/bounty/best-card-game-20261218-0000).

**Every card is fuel or a fighter.**

Deploy your ace into a lane — or scuttle it for Tide and its Wake. A dead
hand does not exist here, only an expensive choice: spend the ace now and
starve the next wave, or burn it as fuel and watch the Wake do the work.
Sail 36 ports against 18 named captains whose hands are face-up and whose
NEXT / THEN intent is declared, so every rival choice can be read and
countered. The forecast is exact before you commit.

- 216 card forms: 72 designs (Ember, Wave, Shell, Gale — colour and shape)
  in 3 tides, Ebb / Flow / Gilded, each card split fighter-on-top,
  fuel-strip below
- Scuttle Wakes: Ember pings the rival hull, Wave draws, Shell shields,
  Gale raises Tide — on top of the +1 Tide every scuttle pays
- 3 lanes (Port, Helm, Starboard) resolving left to right; keywords
  Anchor, Surge, Salvage, Broadside
- 18 captains with readable traits, from MOTHER OF WRECKS to
  THE GILDED ADMIRAL at port 36
- 36 ports on a voyage map: duels, elites, rests, drafts, the Admiralty
- Draft 1 of 3 Gilded rares after every port, or repair +6 hull,
  or take one of 48 relics (16 families x 3 tiers, all wired)
- 30 sea rules (10 weathers x 3 strengths) repricing Tide, Wakes and lanes

Play: open `game/index.html` in desktop Chrome, or `node serve.ts` and
visit http://localhost:8080. Mouse: click a card, then DEPLOY / SCUTTLE /
HOLD / END TURN. Keyboard: 1–7 select, Q/W/E deploy, S scuttle, H hold,
Space end turn, M mute. No network requests; sound is procedural WebAudio.

Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
Logic tests: `node tests/gilded-tide-logic.test.mjs`.

MIT licensed. Original names, art and sounds; no commercial game copied.
