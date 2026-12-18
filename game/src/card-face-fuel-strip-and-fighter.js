// Card faces split in two honest halves: the fighter on top (cost, suit
// shape, ATK/HP, keyword) and the fuel strip below (what scuttling it
// pays). Suits are colour + shape, never text alone, legible at thumbnail.
import { suitOf, tideOf, wakeText } from './72-designs-216-card-forms.js';
import { drawRoleMotif, drawNeonScene, drawNeonPlanet } from './neon-mythology-creature-art.js';
export { drawRoleMotif, drawNeonPlanet };

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function drawSuitShape(ctx, shape, cx, cy, s, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  if (shape === 'flame') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - s);
    ctx.quadraticCurveTo(cx + s * 0.9, cy - s * 0.1, cx + s * 0.55, cy + s * 0.55);
    ctx.quadraticCurveTo(cx + s * 0.25, cy + s, cx, cy + s);
    ctx.quadraticCurveTo(cx - s * 0.7, cy + s * 0.8, cx - s * 0.55, cy + s * 0.2);
    ctx.quadraticCurveTo(cx - s * 0.4, cy - s * 0.35, cx, cy - s);
    ctx.fill();
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.45, s * 0.28, s * 0.42, 0, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'crest') {
    ctx.lineWidth = s * 0.34; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * s * 0.75, cy + s * 0.25, s * 0.52, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy - s * 0.55, s * 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'spiral') {
    ctx.lineWidth = s * 0.3; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 5; a += 0.25) {
      const r = s * (0.12 + a / (Math.PI * 5) * 0.85);
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else {
    ctx.lineWidth = s * 0.3; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, s * (0.35 + i * 0.3), i * 2.1, i * 2.1 + Math.PI * 1.25);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, s * 0.18, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function wrapName(ctx, name, maxWidth) {
  const words = name.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`.trim()).width > maxWidth && line) {
      lines.push(line); line = word;
    } else line = `${line} ${word}`.trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}
export function drawCardFace(ctx, card, x, y, w, h, opts = {}) {
  const suit = suitOf(card);
  const tide = tideOf(card);
  const small = w < 110;
  ctx.save();
  if (opts.selected) {
    ctx.shadowColor = '#ffd23e'; ctx.shadowBlur = 22;
  } else if (!opts.flat) {
    ctx.shadowColor = 'rgba(10,30,40,0.45)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
  }
  roundRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = suit.soft; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.lineWidth = opts.selected ? 5 : 3;
  ctx.strokeStyle = opts.selected ? '#ffd23e' : suit.color;
  ctx.stroke();
  // tide band
  ctx.save();
  roundRect(ctx, x, y, w, h, 12); ctx.clip();
  ctx.fillStyle = tide.band;
  ctx.fillRect(x, y, w, small ? 20 : 28);
  // fuel strip
  const stripH = small ? 30 : 44;
  ctx.fillStyle = '#22303a';
  ctx.fillRect(x, y + h - stripH, w, stripH);
  ctx.fillStyle = '#ffb03a';
  ctx.fillRect(x, y + h - stripH, w, 4);
  ctx.restore();
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 ${small ? 12 : 16}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.fillText(tide.name, x + w / 2, y + (small ? 15 : 20));
  // cost orb
  ctx.beginPath(); ctx.arc(x + (small ? 17 : 24), y + (small ? 36 : 48), small ? 14 : 19, 0, Math.PI * 2);
  ctx.fillStyle = '#1668b4'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 ${small ? 17 : 23}px Georgia, serif`;
  ctx.fillText(String(card.cost), x + (small ? 17 : 24), y + (small ? 42 : 56));
  ctx.font = `700 ${small ? 8 : 10}px Georgia, serif`;
  ctx.fillStyle = '#d9ecff';
  ctx.fillText('TIDE', x + (small ? 17 : 24), y + (small ? 58 : 74));
  // art panel: neon-cartoon mythology creature in a night scene with a
  // ringed planet, moon, stars, ship and layered sea — different per card
  const artX = x + 7, artY = y + (small ? 23 : 32);
  const artW = w - 14, artH = small ? 40 : Math.min(126, Math.round(h * 0.37));
  ctx.save();
  roundRect(ctx, artX, artY, artW, artH, 8); ctx.clip();
  drawNeonScene(ctx, artX, artY, artW, artH, card.suit, card.name);
  drawRoleMotif(ctx, card.role, artX + artW / 2, artY + artH * 0.52, artH * 0.4, suit.color);
  ctx.restore();
  roundRect(ctx, artX, artY, artW, artH, 8);
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(125,249,255,0.65)'; ctx.stroke();
  drawSuitShape(ctx, suit.shape, artX + (small ? 11 : 15), artY + artH - (small ? 10 : 13), small ? 8 : 11, suit.color);
  // cost orb over the art corner
  ctx.beginPath(); ctx.arc(x + (small ? 17 : 24), y + (small ? 36 : 48), small ? 14 : 19, 0, Math.PI * 2);
  ctx.fillStyle = '#1668b4'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
  ctx.font = `900 ${small ? 17 : 23}px Georgia, serif`;
  ctx.fillText(String(card.cost), x + (small ? 17 : 24), y + (small ? 42 : 56));
  // name
  ctx.fillStyle = '#22303a';
  ctx.font = `900 ${small ? 9.5 : 13.5}px Georgia, serif`;
  const lines = wrapName(ctx, card.name, w - 10);
  const nameTop = artY + artH + (small ? 11 : 15);
  lines.forEach((line, i) => ctx.fillText(line, x + w / 2, nameTop + i * (small ? 10 : 14)));
  if (h > 240) { // tall draft card: planet emblem fills the mid panel
    drawNeonPlanet(ctx, x + w / 2, y + h * 0.70, 24, '#a5f3fc', suit.color, '#7df9ff');
    drawSuitShape(ctx, suit.shape, x + w / 2, y + h * 0.70, 11, '#ffffff');
  }
  // keyword
  ctx.font = `900 ${small ? 10 : 14}px Georgia, serif`;
  ctx.fillStyle = suit.color;
  ctx.fillText(card.keyword, x + w / 2, y + h - stripH - (small ? 4 : 4));
  // ATK / HP pills, top right, clear of the name
  const pillW = small ? 44 : 56;
  const pillH = small ? 19 : 24;
  ctx.textAlign = 'center';
  ctx.font = `900 ${small ? 12.5 : 16}px Georgia, serif`;
  roundRect(ctx, x + w - pillW - 6, y + (small ? 24 : 34), pillW, pillH, 8);
  ctx.fillStyle = '#b42318'; ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`ATK ${card.atk}`, x + w - pillW / 2 - 6, y + (small ? 38 : 51));
  roundRect(ctx, x + w - pillW - 6, y + (small ? 46 : 62), pillW, pillH, 8);
  ctx.fillStyle = '#0d7a6a'; ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`HP ${card.hp}`, x + w - pillW / 2 - 6, y + (small ? 60 : 79));
  // fuel strip text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = `900 ${small ? 9.5 : 12.5}px Georgia, serif`;
  const wake = wakeText(card).replace('SCUTTLE: ', 'FUEL: ');
  const wakeLines = wrapName(ctx, wake, w - 12);
  wakeLines.slice(0, 2).forEach((line, i) =>
    ctx.fillText(line, x + w / 2, y + h - stripH + (small ? 15 : 19) + i * (small ? 12 : 16)));
  if (opts.tag) {
    ctx.fillStyle = '#b42318';
    roundRect(ctx, x + w / 2 - 44, y - 11, 88, 22, 11); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '900 12px Georgia, serif';
    ctx.fillText(opts.tag, x + w / 2, y + 4);
  }
  ctx.restore();
}
export function drawCaptainPortrait(ctx, captain, cx, cy, r) {
  ctx.save();
  ctx.save();
  ctx.shadowColor = '#7df9ff'; ctx.shadowBlur = r * 0.35;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  const psky = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  psky.addColorStop(0, '#160b36'); psky.addColorStop(0.55, captain.color); psky.addColorStop(1, '#06263d');
  ctx.fillStyle = psky; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 5; ctx.strokeStyle = '#7df9ff'; ctx.stroke();
  ctx.clip();
  // stars + ringed planet behind the captain
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 18; i++) {
    ctx.globalAlpha = 0.4 + ((i * 37) % 55) / 100;
    ctx.beginPath();
    ctx.arc(cx - r + ((i * 53 + captain.captainId * 29) % 100) / 100 * r * 2, cy - r + ((i * 41) % 60) / 100 * r, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawNeonPlanet(ctx, cx + r * 0.58, cy - r * 0.58, r * 0.3, '#f0abfc', '#7c3aed', '#7df9ff');
  ctx.fillStyle = 'rgba(125,249,255,0.2)';
  ctx.fillRect(cx - r, cy + r * 0.62, r * 2, r * 0.4);
  // coat
  ctx.fillStyle = '#22303a';
  ctx.beginPath(); ctx.ellipse(cx, cy + r * 1.05, r * 0.78, r * 0.72, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#ffd23e';
  ctx.fillRect(cx - 3, cy + r * 0.45, 6, r * 0.6);
  // face
  ctx.fillStyle = '#f2c79b';
  ctx.beginPath(); ctx.arc(cx, cy - r * 0.12, r * 0.42, 0, Math.PI * 2); ctx.fill();
  // beard
  ctx.fillStyle = captain.captainId % 3 === 0 ? '#e8e2d4' : '#5c4033';
  ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.22, r * 0.34, r * 0.3, 0, 0, Math.PI); ctx.fill();
  // eyes + grin
  ctx.fillStyle = '#22303a';
  ctx.beginPath(); ctx.arc(cx - r * 0.16, cy - r * 0.18, r * 0.05, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + r * 0.16, cy - r * 0.18, r * 0.05, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#22303a'; ctx.lineWidth = Math.max(2, r * 0.045); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy + r * 0.02, r * 0.18, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.lineWidth = Math.max(2, r * 0.05);
  ctx.beginPath(); ctx.moveTo(cx - r * 0.26, cy - r * 0.3); ctx.lineTo(cx - r * 0.07, cy - r * 0.26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + r * 0.26, cy - r * 0.3); ctx.lineTo(cx + r * 0.07, cy - r * 0.26); ctx.stroke();
  ctx.fillStyle = 'rgba(255,110,180,0.65)';
  ctx.beginPath(); ctx.ellipse(cx - r * 0.3, cy + r * 0.02, r * 0.1, r * 0.06, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + r * 0.3, cy + r * 0.02, r * 0.1, r * 0.06, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c98a5a'; ctx.lineWidth = Math.max(1.6, r * 0.035);
  ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.12); ctx.lineTo(cx - r * 0.05, cy + r * 0.04); ctx.stroke();
  // hat variants
  ctx.fillStyle = captain.captainId === 17 ? '#c9920e' : '#22303a';
  const variant = captain.captainId % 4;
  if (variant === 0) { // wide brim
    ctx.beginPath(); ctx.ellipse(cx, cy - r * 0.48, r * 0.72, r * 0.16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - r * 0.34, cy - r * 0.85, r * 0.68, r * 0.4);
  } else if (variant === 1) { // tricorn
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.75, cy - r * 0.35);
    ctx.quadraticCurveTo(cx, cy - r * 1.05, cx + r * 0.75, cy - r * 0.35);
    ctx.quadraticCurveTo(cx, cy - r * 0.55, cx - r * 0.75, cy - r * 0.35);
    ctx.fill();
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath(); ctx.arc(cx, cy - r * 0.58, r * 0.11, 0, Math.PI * 2); ctx.fill();
  } else if (variant === 2) { // hood / shawl
    ctx.strokeStyle = captain.color; ctx.lineWidth = r * 0.3;
    ctx.beginPath(); ctx.arc(cx, cy - r * 0.1, r * 0.52, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
  } else { // cap + plume
    ctx.beginPath(); ctx.ellipse(cx, cy - r * 0.42, r * 0.5, r * 0.24, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#d94f1e'; ctx.lineWidth = r * 0.09;
    ctx.beginPath(); ctx.moveTo(cx + r * 0.3, cy - r * 0.6);
    ctx.quadraticCurveTo(cx + r * 0.75, cy - r * 0.95, cx + r * 0.6, cy - r * 0.35); ctx.stroke();
  }
  // lantern
  ctx.fillStyle = '#ffd23e';
  roundRect(ctx, cx + r * 0.52, cy + r * 0.28, r * 0.3, r * 0.42, 5); ctx.fill();
  ctx.strokeStyle = '#22303a'; ctx.lineWidth = 3;
  roundRect(ctx, cx + r * 0.52, cy + r * 0.28, r * 0.3, r * 0.42, 5); ctx.stroke();
  // mythology companion per captain suit
  const companion = { ember: 'CABIN SPARK', wave: 'PEARL DIVER', shell: 'ANCHOR OX', gale: 'GULL CALLER' }[captain.suit] || 'GULL CALLER';
  drawRoleMotif(ctx, companion, cx - r * 0.62, cy + r * 0.52, r * 0.3, captain.color);
  ctx.restore();
  ctx.restore();
}
