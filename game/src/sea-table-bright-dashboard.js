// The sea table: bright layered harbour dashboard. Cover crisis reads in
// five seconds — banner decision, captain portrait + face-up rival hand,
// three lanes with units and arrows, your hand split fighter/fuel, and a
// priced YOUR CALL panel with intent and exact forecast. Depth numbers
// repeat as HUD strip on every screen.
import { drawCardFace, drawCaptainPortrait, drawRoleMotif, drawNeonPlanet, drawSuitShape, roundRect } from './card-face-fuel-strip-and-fighter.js';
import { drawNeonScene } from './neon-mythology-creature-art.js';
import { suitOf } from './72-designs-216-card-forms.js';
import { LANES } from './lanes-resolve-port-to-starboard.js';
import { DEPTH, forecastFor, priceTheCall } from './every-card-is-fuel-or-fighter.js';

export const DEPTH_STRIP = `${DEPTH.forms} CARD FORMS · ${DEPTH.captains} CAPTAINS · ${DEPTH.ports} PORTS · ${DEPTH.relics} RELICS · ${DEPTH.seaRules} SEA RULES`;
export function drawHarbourBackdrop(ctx, t = 0) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#1b0f3d'); sky.addColorStop(0.34, '#3b2a6e');
  sky.addColorStop(0.55, '#7c3f6e'); sky.addColorStop(0.68, '#14586e'); sky.addColorStop(1, '#06263d');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 720);
  // stars, ringed neon planet, crescent moon, clouds
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.3 + ((i * 37) % 65) / 100;
    ctx.beginPath(); ctx.arc((i * 173) % 1280, 56 + ((i * 97) % 230), i % 7 === 0 ? 2 : 1.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.save(); ctx.shadowColor = '#ffe259'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#ffeeb0';
  ctx.beginPath(); ctx.arc(150, 105, 30, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = '#24124d';
  ctx.beginPath(); ctx.arc(166, 94, 27, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (const [cx, cy, s] of [[180, 92, 46], [520, 70, 36], [880, 104, 52]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, s, s * 0.36, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + s * 0.6, cy + 6, s * 0.7, s * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // distant port skyline + lighthouse
  ctx.fillStyle = 'rgba(10,16,38,0.82)';
  const roofs = [40, 90, 150, 230, 320, 430, 540, 660, 770, 880, 990, 1100];
  roofs.forEach((x, i) => {
    const h = 54 + ((i * 37) % 70);
    ctx.fillRect(x, 300 - h, 64, h);
    ctx.beginPath(); ctx.moveTo(x - 6, 300 - h); ctx.lineTo(x + 32, 300 - h - 26); ctx.lineTo(x + 70, 300 - h); ctx.fill();
  });
  ctx.fillStyle = '#ffe259';
  roofs.forEach((x, i) => { for (let wy = 0; wy < 3; wy++) for (let wx = 0; wx < 3; wx++) {
    if ((i * 7 + wy * 3 + wx) % 3) ctx.fillRect(x + 10 + wx * 18, 300 - (54 + ((i * 37) % 70)) + 18 + wy * 22, 7, 9);
  } });
  ctx.fillStyle = '#f4e3bb'; ctx.fillRect(1216, 150, 30, 150);
  ctx.fillStyle = '#b42318'; ctx.fillRect(1216, 180, 30, 22); ctx.fillRect(1216, 226, 30, 22);
  ctx.fillStyle = 'rgba(255,210,62,0.35)';
  ctx.beginPath(); ctx.moveTo(1231, 142); ctx.lineTo(1020, 210); ctx.lineTo(1020, 280); ctx.fill();
  // sea waves
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let row = 0; row < 7; row++) {
    const y = 330 + row * 52;
    for (let x = -40; x < 1300; x += 92) {
      const off = Math.sin(t / 700 + row + x / 90) * 7;
      ctx.beginPath(); ctx.arc(x + off, y, 26, Math.PI * 1.08, Math.PI * 1.72); ctx.stroke();
    }
  }
  // deck planks at the bottom
  ctx.fillStyle = 'rgba(92,58,32,0.9)'; ctx.fillRect(0, 684, 1280, 36);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 86) { ctx.beginPath(); ctx.moveTo(x, 684); ctx.lineTo(x - 18, 720); ctx.stroke(); }
}
export function drawBanner(ctx, left, right) {
  ctx.fillStyle = '#123a4a'; ctx.fillRect(0, 0, 1280, 52);
  ctx.fillStyle = '#ffd23e'; ctx.fillRect(0, 52, 1280, 4);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 29px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(left, 18, 37);
  ctx.fillStyle = '#ffd23e'; ctx.textAlign = 'right';
  ctx.font = '900 25px Georgia, serif';
  ctx.fillText(right, 1262, 36);
}
export function drawDepthStrip(ctx) {
  ctx.fillStyle = '#123a4a'; ctx.fillRect(0, 686, 1280, 34);
  ctx.fillStyle = '#ffd23e';
  ctx.font = '900 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(DEPTH_STRIP, 640, 710);
}
function hullBar(ctx, x, y, w, value, max, color, label) {
  ctx.fillStyle = 'rgba(18,58,74,0.85)';
  roundRect(ctx, x, y, w, 26, 8); ctx.fill();
  const frac = Math.max(0, Math.min(1, value / Math.max(1, max)));
  ctx.fillStyle = color;
  if (frac > 0) { roundRect(ctx, x + 3, y + 3, (w - 6) * frac, 20, 6); ctx.fill(); }
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 16px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(`${label} ${Math.max(0, value)} / ${max}`, x + w / 2, y + 19);
}
function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`.trim()).width > maxWidth && line) { lines.push(line); line = word; }
    else line = `${line} ${word}`.trim();
  }
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return Math.min(lines.length, maxLines);
}
function drawUnitTile(ctx, unit, x, y, w, h, foe) {
  const suit = suitOf(unit);
  ctx.save();
  ctx.shadowColor = 'rgba(10,30,40,0.4)'; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
  roundRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = suit.soft; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.lineWidth = 4; ctx.strokeStyle = foe ? '#b42318' : '#0d7a6a'; ctx.stroke();
  ctx.save();
  roundRect(ctx, x + 6, y + 6, 58, h - 12, 8); ctx.clip();
  drawNeonScene(ctx, x + 6, y + 6, 58, h - 12, unit.suit, unit.name);
  drawRoleMotif(ctx, unit.role, x + 35, y + h / 2, 25, suit.color);
  ctx.restore();
  drawSuitShape(ctx, suit.shape, x + 15, y + 15, 8, suit.color);
  ctx.fillStyle = '#22303a'; ctx.textAlign = 'left';
  const words = unit.name.split(' ');
  ctx.font = '900 12.5px Georgia, serif';
  ctx.fillText(words.slice(0, 2).join(' '), x + 70, y + 22);
  let roleSize = 11.5;
  ctx.font = `900 ${roleSize}px Georgia, serif`;
  while (ctx.measureText(words.slice(2).join(' ')).width > 62 && roleSize > 8) {
    roleSize -= 0.5; ctx.font = `900 ${roleSize}px Georgia, serif`;
  }
  ctx.fillText(words.slice(2).join(' '), x + 70, y + 38);
  ctx.font = '900 11px Georgia, serif'; ctx.fillStyle = suit.color;
  ctx.fillText(unit.keyword, x + 70, y + h - 12);
  ctx.textAlign = 'right';
  ctx.font = '900 18px Georgia, serif';
  ctx.fillStyle = '#b42318'; ctx.fillText(`ATK ${unit.atk}`, x + w - 10, y + 34);
  ctx.fillStyle = unit.hp <= 2 ? '#b42318' : '#0d7a6a';
  ctx.fillText(`HP ${unit.hp}`, x + w - 10, y + 64);
  ctx.restore();
}
function button(ctx, view, x, y, w, h, label, action, arg, color, enabled = true) {
  ctx.save();
  ctx.shadowColor = 'rgba(10,30,40,0.35)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = enabled ? color : '#8a97a0'; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
  ctx.font = `900 ${label.length > 34 ? 14.5 : 16.5}px Georgia, serif`;
  wrapText(ctx, label, x + w / 2, y + h / 2 + 6 - (label.length > 42 ? 8 : 0), w - 18, 18, 2);
  ctx.restore();
  if (enabled) view.hits.push({ x, y, w, h, action, arg });
}
export function drawDuel(ctx, state, view, t = 0) {
  const duel = state.duel;
  view.hits = [];
  drawHarbourBackdrop(ctx, t);
  drawBanner(ctx, 'EVERY CARD IS FUEL OR A FIGHTER', `PORT ${state.port} OF 36`);
  // left captain panel
  ctx.fillStyle = 'rgba(247,232,195,0.96)';
  roundRect(ctx, 8, 62, 196, 616, 16); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#123a4a'; ctx.stroke();
  drawCaptainPortrait(ctx, duel.captain, 106, 132, 58);
  ctx.fillStyle = '#123a4a'; ctx.textAlign = 'center';
  ctx.font = '900 19px Georgia, serif';
  wrapText(ctx, duel.captain.name, 106, 212, 182, 21, 2);
  ctx.font = 'italic 700 13.5px Georgia, serif'; ctx.fillStyle = '#5c4a12';
  wrapText(ctx, duel.captain.trait, 106, 252, 178, 17, 3);
  hullBar(ctx, 18, 302, 176, duel.rivalHull, duel.rivalHullMax, '#b42318', 'RIVAL HULL');
  ctx.fillStyle = '#123a4a'; ctx.font = '900 15px Georgia, serif';
  ctx.fillText(`🛡 shield ${duel.shieldFoe}`, 106, 348);
  ctx.fillStyle = '#e8f4f8'; roundRect(ctx, 16, 360, 180, 64, 10); ctx.fill();
  ctx.fillStyle = '#1668b4'; ctx.font = '900 15px Georgia, serif';
  ctx.fillText(`🌊 ${duel.seaRule.name}`, 106, 382);
  ctx.font = '700 13.5px Georgia, serif'; ctx.fillStyle = '#22303a';
  wrapText(ctx, duel.seaRule.text, 106, 402, 168, 16, 2);
  hullBar(ctx, 18, 440, 176, state.playerHull, state.playerHullMax, '#0d7a6a', 'YOUR HULL');
  ctx.fillStyle = '#123a4a'; ctx.font = '900 15px Georgia, serif';
  ctx.fillText(`🛡 shield ${duel.shieldYou}`, 106, 486);
  // tide orbs
  ctx.font = '900 16px Georgia, serif';
  ctx.fillText(`TIDE ${duel.tide} / ${duel.tideMax}`, 106, 518);
  for (let i = 0; i < Math.min(11, Math.max(duel.tide, duel.tideMax)); i++) {
    ctx.beginPath(); ctx.arc(34 + i * 15, 538, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = i < duel.tide ? '#1e9bd7' : 'rgba(18,58,74,0.25)'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }
  ctx.fillStyle = '#22303a'; ctx.font = '700 14px Georgia, serif';
  ctx.font = '700 13.5px Georgia, serif';
  ctx.fillText(`deck ${state.deck.length} · discard ${state.discard.length}`, 106, 568);
  ctx.fillText(`relics ${state.relics.length}/48 · STORM ${duel.storm}/3`, 106, 588);
  ctx.fillText(`CHAIN ${duel.chainSuit ? duel.chainSuit.toUpperCase() + ' x' + duel.chainCount : '—'} · scuttled ${state.ledger.scuttled}`, 106, 608);
  ctx.fillText(`deployed ${state.ledger.deployed}`, 106, 628);
  ctx.font = '900 14px Georgia, serif'; ctx.fillStyle = '#8c6a0e';
  ctx.fillText(`TURN ${duel.turn} · ${duel.portInfo.name}`, 106, 644);
  // rival hand face-up
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
  ctx.font = '900 16px Georgia, serif';
  ctx.shadowColor = 'rgba(6,10,30,0.9)'; ctx.shadowBlur = 6;
  ctx.fillText(`${duel.captain.name}'S HAND — FACE-UP, READ IT AND COUNTER`, 216, 80);
  ctx.shadowBlur = 0;
  duel.rivalHand.slice(0, 5).forEach((card, i) => {
    drawCardFace(ctx, card, 216 + i * 112, 88, 104, 128, { flat: true });
  });
  // deck backs
  for (let i = 0; i < 2; i++) {
    const x = 796 + i * 76;
    roundRect(ctx, x, 88, 68, 128, 10);
    ctx.fillStyle = i ? '#8c2f12' : '#1668b4'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#f4e3bb'; ctx.stroke();
    drawNeonPlanet(ctx, x + 34, 138, 20, i ? '#fda4af' : '#a5f3fc', i ? '#be123c' : '#0369a1', '#ffe259');
    drawSuitShape(ctx, i ? 'flame' : 'crest', x + 34, 138, 10, '#ffffff');
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
    ctx.font = '900 12px Georgia, serif';
    ctx.fillText(i ? 'RIVAL' : 'YOUR', x + 34, 190);
    ctx.fillText('DECK', x + 34, 206);
  }
  // lanes
  const laneX = [216, 460, 704];
  for (let i = 0; i < 3; i++) {
    const x = laneX[i];
    ctx.fillStyle = 'rgba(18,58,74,0.72)';
    roundRect(ctx, x, 226, 232, 222, 14); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(244,227,187,0.9)'; ctx.stroke();
    ctx.fillStyle = '#ffd23e'; ctx.textAlign = 'center';
    ctx.font = '900 19px Georgia, serif';
    ctx.fillText(`⚓ ${LANES[i]} LANE`, x + 116, 250);
    const foe = duel.lanes[i].foe;
    const you = duel.lanes[i].you;
    if (foe) drawUnitTile(ctx, foe, x + 14, 258, 204, 78, true);
    else {
      ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2.5;
      roundRect(ctx, x + 14, 258, 204, 78, 12); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '700 14px Georgia, serif';
      ctx.fillText('open water — hull exposed', x + 116, 302);
    }
    // clash arrow
    const pulse = 1 + Math.sin(t / 280 + i) * 0.12;
    ctx.fillStyle = foe && you ? '#ffd23e' : 'rgba(255,255,255,0.65)';
    ctx.font = `900 ${Math.round(24 * pulse)}px Georgia, serif`;
    ctx.fillText(foe && you ? 'CLASH!' : you ? '⬆ STRIKES HULL' : foe ? '⬇ STRIKES YOU' : '· · ·', x + 116, 356);
    if (you) drawUnitTile(ctx, you, x + 14, 364, 204, 78, false);
    else {
      ctx.setLineDash([7, 6]); ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 2.5;
      roundRect(ctx, x + 14, 364, 204, 78, 12); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#ffd9a0'; ctx.font = '900 15px Georgia, serif';
      ctx.fillText(`DEPLOY HERE [${'QWE'[i]}]`, x + 116, 408);
      view.hits.push({ x: x + 14, y: 364, w: 204, h: 78, action: 'deploy', arg: i });
    }
  }
  // your hand
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
  ctx.font = '900 16px Georgia, serif';
  ctx.shadowColor = 'rgba(10,30,40,0.7)'; ctx.shadowBlur = 5;
  ctx.fillText('YOUR HAND — CLICK A CARD, THEN DEPLOY IT OR SCUTTLE IT FOR TIDE + WAKE', 216, 468);
  ctx.shadowBlur = 0;
  const handCards = state.hand.slice(0, 7);
  const cardW = Math.min(138, Math.floor(720 / Math.max(1, handCards.length)) - 8);
  handCards.forEach((card, i) => {
    const selected = i === state.selected;
    const bob = selected ? Math.sin(t / 240) * 4 - 8 : 0;
    const x = 216 + i * (cardW + 8);
    drawCardFace(ctx, card, x, 476 + bob, cardW, 196, { selected });
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
    ctx.font = '900 14px Georgia, serif';
    ctx.shadowColor = 'rgba(10,30,40,0.8)'; ctx.shadowBlur = 4;
    ctx.fillText(String(i + 1), x + cardW / 2, 486 + bob);
    ctx.shadowBlur = 0;
    view.hits.push({ x, y: 476 + bob, w: cardW, h: 196, action: 'select', arg: i });
  });
  // right YOUR CALL panel
  ctx.fillStyle = 'rgba(247,232,195,0.98)';
  roundRect(ctx, 952, 62, 320, 616, 16); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#123a4a'; ctx.stroke();
  ctx.fillStyle = '#8c2f12'; ctx.textAlign = 'left';
  ctx.font = '900 21px Georgia, serif';
  ctx.fillText('YOUR CALL', 972, 98);
  const call = priceTheCall(state);
  const forecast = forecastFor(state);
  ctx.fillStyle = '#123a4a'; ctx.font = '900 15px Georgia, serif';
  ctx.fillText('CAPTAIN INTENT — READABLE', 972, 126);
  ctx.font = '700 14.5px Georgia, serif'; ctx.fillStyle = '#b42318';
  wrapText(ctx, duel.intent?.text || '', 972, 148, 284, 18, 2);
  ctx.fillStyle = '#22303a';
  wrapText(ctx, duel.intent?.thenText || '', 972, 188, 284, 18, 2);
  ctx.fillStyle = '#123a4a'; ctx.font = '900 15px Georgia, serif';
  ctx.fillText('FORECAST — EXACT NUMBERS', 972, 232);
  ctx.font = '700 15px Georgia, serif'; ctx.fillStyle = '#22303a';
  wrapText(ctx, `End turn now: your lanes deal ${forecast.toRivalHull} to rival hull`
    + `${forecast.kills.length ? `, sink ${forecast.kills.join(', ')}` : ''};`
    + ` rival lanes answer ${forecast.toYourHull} to your hull`
    + `${forecast.foeKills.length ? `, sink ${forecast.foeKills.join(', ')}` : ''}.`,
  972, 254, 284, 19, 4);
  if (call) {
    ctx.fillStyle = '#123a4a'; ctx.font = '900 15px Georgia, serif';
    wrapText(ctx, call.deployText, 972, 338, 284, 19, 2);
  }
  ctx.fillStyle = '#123a4a'; ctx.font = '900 14px Georgia, serif';
  ctx.fillText('DEPLOY SELECTED TO:', 972, 374);
  const laneNames = ['PORT', 'HELM', 'STARB.'];
  for (let i = 0; i < 3; i++) {
    const occupied = !!duel.lanes[i].you;
    button(ctx, view, 972 + i * 98, 382, 92, 46,
      occupied ? `${laneNames[i]} FULL` : `${laneNames[i]} [${'QWE'[i]}]`,
      'deploy', i, '#0d7a6a', !occupied && !!call?.affordable);
  }
  button(ctx, view, 972, 438, 284, 52, call ? `${call.scuttleText} [S]` : 'SCUTTLE', 'scuttle', 0, '#d94f1e');
  button(ctx, view, 972, 500, 284, 46, call ? `${call.holdText} [H]` : 'HOLD', 'hold', 0, '#1668b4', !duel.holdUsed);
  button(ctx, view, 972, 556, 284, 52, 'END TURN — LANES RESOLVE [SPACE]', 'end', 0, '#8c6a0e');
  ctx.fillStyle = '#22303a'; ctx.font = 'italic 700 13.5px Georgia, serif'; ctx.textAlign = 'left';
  wrapText(ctx, state.log, 972, 634, 284, 17, 3);
  drawDepthStrip(ctx);
}
