// Card faces split in two honest halves: the fighter on top (cost, suit
// shape, ATK/HP, keyword) and the fuel strip below (what scuttling it
// pays). Suits are colour + shape, never text alone, legible at thumbnail.
import { suitOf, tideOf, wakeText } from './72-designs-216-card-forms.js';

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
// One bold vector emblem per crew role, drawn from primitives so every
// template reads differently at thumbnail size.
export function drawRoleMotif(ctx, role, cx, cy, s, color) {
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const ink = '#22303a', gold = '#c9920e', skin = '#f2c79b';
  const head = (hx, hy, r) => { ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.fill(); };
  const body = (bx, by, bw, bh, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(bx, by, bw, bh, 0, Math.PI, 0); ctx.fill(); };
  switch (role) {
    case 'HARPOONER': case 'KEEL BREAKER': {
      ctx.strokeStyle = ink; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.8, cy + s * 0.9); ctx.lineTo(cx + s * 0.75, cy - s * 0.85); ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.95, cy - s * 1.05); ctx.lineTo(cx + s * 0.45, cy - s * 0.95); ctx.lineTo(cx + s * 0.8, cy - s * 0.5); ctx.closePath(); ctx.fill();
      head(cx - s * 0.35, cy - s * 0.25, s * 0.34); body(cx - s * 0.35, cy + s * 0.95, s * 0.55, s * 0.7, color);
      break; }
    case 'LANTERN KEEPER': case 'CABIN SPARK': {
      ctx.fillStyle = '#ffd23e'; roundRect(ctx, cx - s * 0.42, cy - s * 0.55, s * 0.84, s * 1.1, s * 0.18); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = s * 0.13; roundRect(ctx, cx - s * 0.42, cy - s * 0.55, s * 0.84, s * 1.1, s * 0.18); ctx.stroke();
      drawSuitShape(ctx, 'flame', cx, cy, s * 0.4, '#d94f1e');
      ctx.beginPath(); ctx.arc(cx, cy - s * 0.75, s * 0.3, Math.PI, 0); ctx.stroke();
      break; }
    case 'BILGE RAT': {
      ctx.fillStyle = '#7a6a5a';
      ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.25, s * 0.85, s * 0.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + s * 0.62, cy - s * 0.12, s * 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + s * 0.42, cy - s * 0.55, s * 0.26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8a0b4'; ctx.beginPath(); ctx.arc(cx + s * 0.42, cy - s * 0.55, s * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e8a0b4'; ctx.lineWidth = s * 0.13;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.8, cy + s * 0.4); ctx.quadraticCurveTo(cx - s * 1.3, cy, cx - s * 1.05, cy - s * 0.7); ctx.stroke();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(cx + s * 0.78, cy - s * 0.2, s * 0.09, 0, Math.PI * 2); ctx.fill();
      break; }
    case 'TIDE WITCH': case 'FOG SINGER': {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.moveTo(cx, cy - s * 1.05); ctx.lineTo(cx + s * 0.62, cy - s * 0.05); ctx.lineTo(cx - s * 0.62, cy - s * 0.05); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.02, s * 0.85, s * 0.18, 0, 0, Math.PI * 2); ctx.fill();
      head(cx, cy + s * 0.32, s * 0.36); body(cx, cy + s * 1.1, s * 0.62, s * 0.55, ink);
      ctx.fillStyle = '#ffd23e'; ctx.beginPath(); ctx.arc(cx + s * 0.3, cy - s * 0.62, s * 0.12, 0, Math.PI * 2); ctx.fill();
      break; }
    case 'ANCHOR OX': {
      ctx.strokeStyle = ink; ctx.lineWidth = s * 0.16;
      ctx.beginPath(); ctx.moveTo(cx, cy - s * 0.85); ctx.lineTo(cx, cy + s * 0.7); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - s * 0.95, s * 0.22, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy + s * 0.25, s * 0.78, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
      ctx.fillStyle = color;
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + d * s * 0.78, cy + s * 0.55); ctx.lineTo(cx + d * s * 0.45, cy + s * 0.5); ctx.lineTo(cx + d * s * 0.72, cy + s * 0.95); ctx.closePath(); ctx.fill(); }
      break; }
    case 'GULL CALLER': {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = ink; ctx.lineWidth = s * 0.08;
      ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.15, s * 0.72, s * 0.42, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + s * 0.6, cy - s * 0.3, s * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffb03a';
      ctx.beginPath(); ctx.moveTo(cx + s * 0.9, cy - s * 0.32); ctx.lineTo(cx + s * 1.3, cy - s * 0.18); ctx.lineTo(cx + s * 0.88, cy - s * 0.08); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#9db8c4'; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.arc(cx - s * 0.1, cy - s * 0.05, s * 0.5, Math.PI * 1.1, Math.PI * 1.75); ctx.stroke();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(cx + s * 0.68, cy - s * 0.38, s * 0.08, 0, Math.PI * 2); ctx.fill();
      break; }
    case 'POWDER RUNNER': case 'STORM COOK': {
      ctx.fillStyle = '#8a5a33'; roundRect(ctx, cx - s * 0.62, cy - s * 0.35, s * 1.24, s * 1.25, s * 0.16); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = s * 0.1;
      for (const yy of [-0.05, 0.55]) { ctx.beginPath(); ctx.moveTo(cx - s * 0.62, cy + s * yy); ctx.lineTo(cx + s * 0.62, cy + s * yy); ctx.stroke(); }
      drawSuitShape(ctx, 'flame', cx, cy - s * 0.78, s * 0.42, '#d94f1e');
      break; }
    case 'CHART READER': {
      ctx.fillStyle = '#f7ecd2'; roundRect(ctx, cx - s * 0.85, cy - s * 0.62, s * 1.7, s * 1.24, s * 0.12); ctx.fill();
      ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = s * 0.09; roundRect(ctx, cx - s * 0.85, cy - s * 0.62, s * 1.7, s * 1.24, s * 0.12); ctx.stroke();
      ctx.strokeStyle = color; ctx.lineWidth = s * 0.11; ctx.setLineDash([s * 0.16, s * 0.13]);
      ctx.beginPath(); ctx.moveTo(cx - s * 0.62, cy + s * 0.38); ctx.quadraticCurveTo(cx, cy - s * 0.45, cx + s * 0.55, cy + s * 0.1); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#b42318'; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.42, cy - s * 0.05); ctx.lineTo(cx + s * 0.72, cy + s * 0.25); ctx.moveTo(cx + s * 0.72, cy - s * 0.05); ctx.lineTo(cx + s * 0.42, cy + s * 0.25); ctx.stroke();
      break; }
    case 'PEARL DIVER': case 'WRECK SALVAGER': {
      ctx.fillStyle = '#f2d7e8';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.85, cy + s * 0.55); ctx.quadraticCurveTo(cx, cy - s * 1.05, cx + s * 0.85, cy + s * 0.55); ctx.quadraticCurveTo(cx, cy + s * 0.95, cx - s * 0.85, cy + s * 0.55); ctx.fill();
      ctx.strokeStyle = color; ctx.lineWidth = s * 0.09;
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.62); ctx.lineTo(cx + i * s * 0.36, cy - s * 0.32 + Math.abs(i) * s * 0.17); ctx.stroke(); }
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy + s * 0.3, s * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(cx - s * 0.12, cy + s * 0.16, s * 0.11, 0, Math.PI * 2); ctx.fill();
      break; }
    case 'DOCK BRAWLER': case 'ROPEHAND': case 'SAIL MENDER': {
      head(cx, cy - s * 0.42, s * 0.4); body(cx, cy + s * 1.0, s * 0.72, s * 0.85, color);
      ctx.fillStyle = ink; ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.72, s * 0.52, s * 0.17, 0, Math.PI, 0); ctx.fill();
      ctx.fillRect(cx - s * 0.52, cy - s * 0.76, s * 1.04, s * 0.1);
      ctx.strokeStyle = skin; ctx.lineWidth = s * 0.3;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.55, cy + s * 0.25); ctx.lineTo(cx + s * 0.95, cy - s * 0.35); ctx.stroke();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(cx + s * 0.98, cy - s * 0.42, s * 0.24, 0, Math.PI * 2); ctx.fill();
      if (role === 'ROPEHAND') { ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = s * 0.14; ctx.beginPath(); ctx.arc(cx - s * 0.72, cy + s * 0.45, s * 0.34, 0, Math.PI * 2); ctx.stroke(); }
      if (role === 'SAIL MENDER') { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(cx - s * 0.95, cy + s * 0.8); ctx.lineTo(cx - s * 0.95, cy - s * 0.7); ctx.lineTo(cx - s * 0.3, cy + s * 0.8); ctx.closePath(); ctx.fill(); }
      break; }
    case 'GILDED ADMIRAL': {
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.75, cy + s * 0.15); ctx.lineTo(cx - s * 0.6, cy - s * 0.75); ctx.lineTo(cx - s * 0.2, cy - s * 0.25); ctx.lineTo(cx, cy - s * 0.95); ctx.lineTo(cx + s * 0.2, cy - s * 0.25); ctx.lineTo(cx + s * 0.6, cy - s * 0.75); ctx.lineTo(cx + s * 0.75, cy + s * 0.15); ctx.closePath(); ctx.fill();
      ctx.fillRect(cx - s * 0.75, cy + s * 0.15, s * 1.5, s * 0.3);
      ctx.fillStyle = '#b42318'; ctx.beginPath(); ctx.arc(cx, cy - s * 0.05, s * 0.17, 0, Math.PI * 2); ctx.fill();
      head(cx, cy + s * 0.78, s * 0.3);
      break; }
    default: {
      head(cx, cy - s * 0.3, s * 0.42); body(cx, cy + s * 1.0, s * 0.7, s * 0.85, color);
    }
  }
  ctx.restore();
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
  // art panel: a distinct vector motif per crew role (18 roles), suit
  // shape as a badge in the corner — never the same picture twice
  const artX = x + 7, artY = y + (small ? 23 : 32);
  const artW = w - 14, artH = small ? 30 : 52;
  ctx.save();
  roundRect(ctx, artX, artY, artW, artH, 8); ctx.clip();
  const sky = ctx.createLinearGradient(artX, artY, artX, artY + artH);
  sky.addColorStop(0, '#bfe6f2'); sky.addColorStop(0.62, '#eaf6ee'); sky.addColorStop(0.63, '#2e7fa8'); sky.addColorStop(1, '#1668b4');
  ctx.fillStyle = sky; ctx.fillRect(artX, artY, artW, artH);
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath(); ctx.arc(artX + artW * 0.82, artY + artH * 0.2, small ? 6 : 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(artX + artW * (0.2 + i * 0.3), artY + artH * 0.78, artW * 0.14, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  drawRoleMotif(ctx, card.role, artX + artW / 2, artY + artH * 0.52, Math.min(artW, artH) * 0.42, suit.color);
  ctx.restore();
  roundRect(ctx, artX, artY, artW, artH, 8);
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(34,48,58,0.35)'; ctx.stroke();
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
  const nameTop = artY + artH + (small ? 13 : 17);
  lines.forEach((line, i) => ctx.fillText(line, x + w / 2, nameTop + i * (small ? 11 : 15)));
  // keyword
  ctx.font = `900 ${small ? 10 : 14}px Georgia, serif`;
  ctx.fillStyle = suit.color;
  ctx.fillText(card.keyword, x + w / 2, y + h - stripH - (small ? 5 : 7));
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
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = captain.color; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#f4e3bb'; ctx.stroke();
  ctx.clip();
  // sea + sky inside portrait
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(cx - r, cy + r * 0.35, r * 2, r);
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
  ctx.restore();
}
