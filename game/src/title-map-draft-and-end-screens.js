// Title + 36-port voyage map, draft-rare-or-repair, and win/loss screens
// with the voyage ledger. Every screen repeats the depth strip, so the
// numbers in the title are visible proof on each screenshot.
import { drawCardFace, drawCaptainPortrait, drawRoleMotif, drawNeonPlanet, roundRect } from './card-face-fuel-strip-and-fighter.js';
import { drawBanner, drawDepthStrip, drawHarbourBackdrop } from './sea-table-bright-dashboard.js';
import { VOYAGE_PORTS } from './36-ports-48-relics-30-sea-rules.js';
import { CAPTAINS } from './18-captains-who-read-your-tide.js';

function panel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(247,232,195,0.97)';
  roundRect(ctx, x, y, w, h, 18); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#123a4a'; ctx.stroke();
}
function wrap(ctx, text, x, y, maxWidth, lineHeight, maxLines = 5) {
  const words = String(text).split(' ');
  const lines = []; let line = '';
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`.trim()).width > maxWidth && line) { lines.push(line); line = word; }
    else line = `${line} ${word}`.trim();
  }
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
}
function bigButton(ctx, view, x, y, w, h, label, action, arg, color) {
  ctx.save();
  ctx.shadowColor = 'rgba(10,30,40,0.4)'; ctx.shadowBlur = 7; ctx.shadowOffsetY = 4;
  roundRect(ctx, x, y, w, h, 12); ctx.fillStyle = color; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.lineWidth = 2.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
  ctx.font = `900 ${label.length > 30 ? 16 : 19}px Georgia, serif`;
  wrap(ctx, label, x + w / 2, y + h / 2 + 7 - (label.length > 44 ? 18 : 0), w - 20, 20, 3);
  ctx.restore();
  view.hits.push({ x, y, w, h, action, arg });
}
export function drawTitleAndVoyageMap(ctx, state, view, t = 0) {
  view.hits = [];
  drawHarbourBackdrop(ctx, t);
  drawBanner(ctx, 'GILDED TIDE', '36 PORTS · FINAL: THE GILDED ADMIRAL');
  panel(ctx, 36, 74, 560, 592);
  ctx.textAlign = 'left'; ctx.fillStyle = '#8c2f12';
  ctx.font = '900 64px Georgia, serif';
  ctx.fillText('GILDED TIDE', 66, 152);
  ctx.fillStyle = '#123a4a'; ctx.font = '900 27px Georgia, serif';
  wrap(ctx, 'EVERY CARD IS FUEL OR A FIGHTER', 66, 196, 500, 34, 2);
  ctx.font = '700 19px Georgia, serif'; ctx.fillStyle = '#22303a';
  wrap(ctx, 'Deploy your ace into a lane — or scuttle it for Tide and its Wake. '
    + 'A dead hand does not exist here, only an expensive choice. '
    + 'Read the captain\u2019s face-up hand, price the forecast, sail 36 ports.', 66, 268, 500, 27, 5);
  ctx.font = '900 18px Georgia, serif'; ctx.fillStyle = '#0d7a6a';
  wrap(ctx, 'DEPLOY to PORT / HELM / STARBOARD — or SCUTTLE for +1 TIDE + WAKE', 66, 412, 500, 26, 2);
  ctx.fillStyle = '#7a3fa0';
  wrap(ctx, 'Keywords: ANCHOR survives · SURGE strikes now · SALVAGE draws · BROADSIDE splashes', 66, 472, 500, 26, 2);
  bigButton(ctx, view, 66, 540, 500, 64, 'SET SAIL — PORT 1 [ENTER]', 'start', 0, '#b42318');
  ctx.fillStyle = '#22303a'; ctx.font = '700 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Mouse or keys 1–7 select · Q/W/E deploy · S scuttle · H hold · Space end turn', 316, 640);
  // voyage map right
  panel(ctx, 624, 74, 620, 592);
  ctx.fillStyle = '#123a4a'; ctx.textAlign = 'left';
  ctx.font = '900 26px Georgia, serif';
  ctx.fillText('THE VOYAGE — 36 PORTS', 656, 118);
  ctx.font = '700 15px Georgia, serif'; ctx.fillStyle = '#5c4a12';
  ctx.fillText('duels · elites · rests · drafts · the Admiralty at port 36', 656, 144);
  VOYAGE_PORTS.forEach((port, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 676 + col * 96 + (row % 2 ? 22 : 0);
    const y = 196 + row * 72;
    if (i > 0) {
      const pcol = (i - 1) % 6, prow = Math.floor((i - 1) / 6);
      const px = 676 + pcol * 96 + (prow % 2 ? 22 : 0);
      const py = 196 + prow * 72;
      ctx.strokeStyle = 'rgba(18,58,74,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.beginPath(); ctx.arc(x, y, port.type === 'boss' ? 27 : 21, 0, Math.PI * 2);
    ctx.fillStyle = port.type === 'boss' ? '#c9920e' : port.type === 'elite' ? '#b42318'
      : port.type === 'rest' ? '#0d7a6a' : port.type === 'draft' ? '#7a3fa0' : '#1668b4';
    ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
    ctx.font = '900 16px Georgia, serif';
    ctx.fillText(String(port.port), x, y + 6);
    if (port.port === 18) {
      ctx.fillStyle = '#123a4a'; ctx.font = '900 12.5px Georgia, serif';
      ctx.fillText(port.name, x, y + 42);
    }
  });
  drawCaptainPortrait(ctx, CAPTAINS[17], 1198, 622, 30);
  ctx.fillStyle = '#8c6a0e'; ctx.font = '900 16px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('THE GILDED ADMIRAL waits', 1160, 628);
  drawDepthStrip(ctx);
}
export function drawDraftAndLedger(ctx, state, view, t = 0) {
  view.hits = [];
  drawHarbourBackdrop(ctx, t);
  drawBanner(ctx, 'DRAFT A RARE — OR REPAIR THE HULL', `PORT ${state.port} CLEARED`);
  panel(ctx, 36, 74, 880, 592);
  ctx.fillStyle = '#123a4a'; ctx.textAlign = 'left';
  ctx.font = '900 30px Georgia, serif';
  ctx.fillText('CHOOSE ONE — FUEL AND FIGHTER BOTH', 64, 124);
  state.draft.cards.forEach((card, i) => {
    drawCardFace(ctx, card, 76 + i * 196, 150, 178, 300, { selected: i === 0 });
    bigButton(ctx, view, 76 + i * 196, 466, 178, 52, `DRAFT [${i + 1}]`, 'draft', i, '#0d7a6a');
  });
  bigButton(ctx, view, 676, 150, 212, 92, `🔧 REPAIR +${state.draft.repair} HULL [4]`, 'draft', 3, '#1668b4');
  if (state.draft.relic) {
    bigButton(ctx, view, 676, 262, 212, 120,
      `✦ RELIC: ${state.draft.relic.name} — ${state.draft.relic.text} [5]`, 'draft', 4, '#7a3fa0');
  }
  ctx.fillStyle = '#22303a'; ctx.font = '700 17px Georgia, serif';
  wrap(ctx, state.log, 64, 566, 820, 24, 3);
  // mythology crew parade fills the panel foot
  [['CABIN SPARK', 170], ['ROPEHAND', 360], ['GULL CALLER', 550], ['KEEL BREAKER', 740]]
    .forEach(([role, px]) => drawRoleMotif(ctx, role, px, 614, 28, '#7c3aed'));
  // ledger right
  panel(ctx, 944, 74, 300, 592);
  ctx.fillStyle = '#8c2f12'; ctx.font = '900 25px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('VOYAGE LEDGER', 970, 122);
  ctx.fillStyle = '#22303a'; ctx.font = '700 18px Georgia, serif';
  const rows = [
    `Ports cleared: ${state.ledger.portsCleared} of 36`,
    `Cards deployed: ${state.ledger.deployed}`,
    `Cards scuttled for Tide: ${state.ledger.scuttled}`,
    `Aces scuttled: ${state.ledger.acesScuttled}`,
    `Wake hull damage: ${state.ledger.wakeHull}`,
    `Drafts taken: ${state.ledger.drafts}`,
    `Hull: ${Math.max(0, state.playerHull)} / ${state.playerHullMax}`,
    `Deck: ${state.deck.length + state.hand.length} cards`,
    `Relics: ${state.relics.length} of 48`,
  ];
  rows.forEach((row, i) => ctx.fillText(row, 970, 168 + i * 36));
  ctx.font = '900 16px Georgia, serif'; ctx.fillStyle = '#123a4a';
  ctx.fillText('RELICS ABOARD', 970, 512);
  ctx.font = '700 14.5px Georgia, serif'; ctx.fillStyle = '#22303a';
  if (!state.relics.length) ctx.fillText('none yet — draft one instead of a card', 970, 540);
  state.relics.slice(-5).forEach((relic, i) => wrap(ctx, `✦ ${relic.name}`, 970, 540 + i * 24, 252, 20, 1));
  drawNeonPlanet(ctx, 1094, 612, 28, '#f0abfc', '#7c3aed', '#7df9ff');
  drawDepthStrip(ctx);
}
function drawEndPanel(ctx, state, x, won) {
  panel(ctx, x, 96, 580, 548);
  ctx.textAlign = 'center';
  ctx.fillStyle = won ? '#0d7a6a' : '#b42318';
  ctx.font = '900 44px Georgia, serif';
  ctx.fillText(won ? '🏆 THE TIDE IS YOURS' : '💀 HULL BROKEN', x + 290, 176);
  drawCaptainPortrait(ctx, CAPTAINS[won ? 17 : Math.min(16, state.port - 1)], x + 290, 292, 74);
  ctx.fillStyle = '#123a4a'; ctx.font = '900 21px Georgia, serif';
  wrap(ctx, won ? 'THE GILDED ADMIRAL strikes his colours at port 36.'
    : `Your hull breaks at port ${state.port} of 36. The tide keeps the rest.`,
  x + 290, 410, 500, 28, 2);
  ctx.fillStyle = '#22303a'; ctx.font = '700 18px Georgia, serif';
  const rows = [
    `ports cleared ${state.ledger.portsCleared} of 36 · deployed ${state.ledger.deployed}`,
    `scuttled ${state.ledger.scuttled} cards for Tide · aces scuttled ${state.ledger.acesScuttled}`,
    `wake hull damage ${state.ledger.wakeHull} · relics ${state.relics.length} of 48`,
  ];
  rows.forEach((row, i) => ctx.fillText(row, x + 290, 478 + i * 32));
  drawRoleMotif(ctx, won ? 'GILDED ADMIRAL' : 'ROPEHAND', x + 290, 588, 32, won ? '#d97706' : '#7c3aed');
}
export function drawWinAndLossScreens(ctx, state, view, t = 0) {
  view.hits = [];
  drawHarbourBackdrop(ctx, t);
  drawBanner(ctx, 'EVERY CARD IS FUEL OR A FIGHTER', 'WIN AND LOSS SCREENS');
  drawEndPanel(ctx, state, 36, true);
  drawEndPanel(ctx, state, 664, false);
  drawDepthStrip(ctx);
}
export function drawEndScreen(ctx, state, view, t = 0) {
  view.hits = [];
  drawHarbourBackdrop(ctx, t);
  const won = state.screen === 'win';
  drawBanner(ctx, won ? 'THE TIDE IS YOURS' : 'HULL BROKEN', `PORT ${state.port} OF 36`);
  drawEndPanel(ctx, state, 350, won);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
  ctx.font = '900 19px Georgia, serif';
  ctx.shadowColor = 'rgba(10,30,40,0.8)'; ctx.shadowBlur = 6;
  ctx.fillText('Press ENTER or click to sail again', 640, 672);
  ctx.shadowBlur = 0;
  view.hits.push({ x: 350, y: 96, w: 580, h: 548, action: 'restart', arg: 0 });
  drawDepthStrip(ctx);
}
