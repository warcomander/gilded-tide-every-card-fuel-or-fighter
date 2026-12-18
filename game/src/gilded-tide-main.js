// GILDED TIDE entry point: canvas loop, mouse + keyboard controls.
// Click a card, then DEPLOY it to a lane or SCUTTLE it for Tide + Wake.
// Keys 1-7 select, Q/W/E deploy, S scuttle, H hold, Space end turn,
// Enter start/restart, M mute. Offline, no network requests.
import {
  newVoyage, startRun, deploySelected, scuttleSelected, holdSelected,
  endTurn, draftPick,
} from './every-card-is-fuel-or-fighter.js';
import { drawDuel } from './sea-table-bright-dashboard.js';
import { drawTitleAndVoyageMap, drawDraftAndLedger, drawWinAndLossScreens, drawEndScreen } from './title-map-draft-and-end-screens.js';
import { sceneState } from './screenshot-scenes-crisis-title-draft-ends.js';
import { playDeployBell, playScuttleSplash, playHullThud, playDraftChime, toggleMute } from './sound-bell-wave-and-scuttle.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || 20261218;
const shot = params.get('shot');
let state = shot ? sceneState(shot, seed) : newVoyage(seed);
if (!state) state = newVoyage(seed);
const view = { hits: [] };
const frozen = !!shot;

function act(action, arg) {
  if (action === 'start') { state = newVoyage(seed); startRun(state); playDeployBell(); }
  else if (action === 'restart') { state = newVoyage(seed); startRun(state); playDeployBell(); }
  else if (action === 'select') { state.selected = arg; }
  else if (action === 'deploy') { if (deploySelected(state, arg)) playDeployBell(); }
  else if (action === 'scuttle') { if (scuttleSelected(state)) playScuttleSplash(); }
  else if (action === 'hold') { holdSelected(state); }
  else if (action === 'end') { if (endTurn(state)) playHullThud(); }
  else if (action === 'draft') { if (draftPick(state, arg)) playDraftChime(); }
  if (statusEl) statusEl.textContent = state.log || '';
}
canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1280 / rect.width);
  const y = (event.clientY - rect.top) * (720 / rect.height);
  const hit = [...view.hits].reverse().find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
  if (hit) act(hit.action, hit.arg);
});
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { toggleMute(); return; }
  if (state.screen === 'title' && (key === 'enter' || key === ' ')) { event.preventDefault(); act('start', 0); return; }
  if ((state.screen === 'win' || state.screen === 'loss') && key === 'enter') { act('restart', 0); return; }
  if (state.screen === 'draft') {
    if (['1', '2', '3', '4', '5'].includes(key)) act('draft', Number(key) - 1);
    return;
  }
  if (state.screen !== 'duel') return;
  if (['1', '2', '3', '4', '5', '6', '7'].includes(key)) {
    const index = Number(key) - 1;
    if (index < state.hand.length) state.selected = index;
  } else if (key === 'q') act('deploy', 0);
  else if (key === 'w') act('deploy', 1);
  else if (key === 'e') act('deploy', 2);
  else if (key === 's') act('scuttle', 0);
  else if (key === 'h') act('hold', 0);
  else if (key === ' ') { event.preventDefault(); act('end', 0); }
});
function draw(t) {
  if (shot === 'ends') drawWinAndLossScreens(ctx, state, view, 0);
  else if (state.screen === 'title') drawTitleAndVoyageMap(ctx, state, view, frozen ? 0 : t);
  else if (state.screen === 'draft') drawDraftAndLedger(ctx, state, view, frozen ? 0 : t);
  else if (state.screen === 'win' || state.screen === 'loss') drawEndScreen(ctx, state, view, frozen ? 0 : t);
  else drawDuel(ctx, state, view, frozen ? 0 : t);
}
function frame(t) {
  draw(t);
  if (!frozen) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__gildedTide = {
  get state() { return state; },
  act,
};
