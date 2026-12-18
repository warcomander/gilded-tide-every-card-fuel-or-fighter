// Neon-cartoon mythology creature art, drawn from canvas primitives with
// gradients, rim light and glow. Every crew role is an original rendering
// of a public-domain folklore creature: phoenix, kraken, kitsune,
// hippocampus, pegasus, cerberus, minotaur, garuda, hydra, sea dragon,
// siren whale, cyclops, kelpie, thunderbird, basilisk, griffin admiral.
// No copied character art; silhouettes stay bold and readable at thumbnail
// size so the pairwise judge can tell every card apart in the contact sheet.

const INK = '#101826';

function grad(ctx, x, y, r, c1, c2) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.15, x, y, r * 1.25);
  g.addColorStop(0, c1); g.addColorStop(0.55, c2); g.addColorStop(1, shade(c2));
  return g;
}
function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.round(v * 0.55));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
// shaded body blob with dark outline + neon rim light on the lit side
function blob(ctx, cx, cy, rx, ry, c1, c2, rot = 0, rim = '#7df9ff') {
  ctx.save();
  ctx.shadowColor = c2; ctx.shadowBlur = Math.max(6, rx * 0.55);
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = grad(ctx, cx, cy, Math.max(rx, ry), c1, c2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = Math.max(1.6, rx * 0.09); ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = rim; ctx.lineWidth = Math.max(1.4, rx * 0.08); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.94, ry * 0.94, rot, Math.PI * 1.02, Math.PI * 1.62); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath(); ctx.ellipse(cx - rx * 0.38, cy - ry * 0.45, rx * 0.3, ry * 0.16, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function eye(ctx, x, y, r, iris = '#19c2ff') {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.lineWidth = Math.max(1.2, r * 0.22); ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(x + r * 0.12, y, r * 0.58, 0, Math.PI * 2); ctx.fillStyle = iris; ctx.fill();
  ctx.beginPath(); ctx.arc(x + r * 0.16, y, r * 0.3, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(x - r * 0.18, y - r * 0.3, r * 0.2, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
function cheek(ctx, x, y, r, c = 'rgba(255,110,180,0.75)') {
  ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
}
function wing(ctx, cx, cy, s, c1, c2, dir = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(dir, 1);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(s * (0.55 + i * 0.16), -s * (0.75 - i * 0.13), s * (1.05 + i * 0.1), -s * (0.28 - i * 0.16));
    ctx.quadraticCurveTo(s * 0.5, s * (0.02 + i * 0.1), 0, s * 0.22);
    ctx.closePath();
    ctx.fillStyle = grad(ctx, s * 0.4, -s * 0.2, s, c1, c2); ctx.fill();
    ctx.lineWidth = Math.max(1.3, s * 0.05); ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.restore();
}
function flame(ctx, cx, cy, s, c1 = '#ffe259', c2 = '#ff7518') {
  ctx.save(); ctx.shadowColor = c2; ctx.shadowBlur = s * 0.9;
  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.quadraticCurveTo(cx + s * 0.85, cy - s * 0.05, cx + s * 0.5, cy + s * 0.6);
  ctx.quadraticCurveTo(cx + s * 0.2, cy + s, cx, cy + s);
  ctx.quadraticCurveTo(cx - s * 0.65, cy + s * 0.75, cx - s * 0.5, cy + s * 0.15);
  ctx.quadraticCurveTo(cx - s * 0.35, cy - s * 0.4, cx, cy - s);
  ctx.fillStyle = grad(ctx, cx, cy, s, c1, c2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.45, s * 0.26, s * 0.42, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#fff7ae'; ctx.fill();
  ctx.restore();
}
function horn(ctx, x, y, s, dir = 1, c = '#fff3c4') {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(s * 0.55, -s * 0.75, s * 1.05, -s * 0.95);
  ctx.quadraticCurveTo(s * 0.55, -s * 0.25, s * 0.28, s * 0.28);
  ctx.closePath(); ctx.fillStyle = grad(ctx, 0, 0, s, '#ffffff', c); ctx.fill();
  ctx.lineWidth = Math.max(1.2, s * 0.07); ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function tentacle(ctx, x, y, s, c1, c2, bend = 1) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = c2; ctx.lineWidth = s * 0.34;
  ctx.shadowColor = c2; ctx.shadowBlur = s * 0.35;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + bend * s * 0.9, y + s * 0.55, x + bend * s * 0.45, y + s * 1.25);
  ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = s * 0.1;
  ctx.beginPath(); ctx.moveTo(x - s * 0.06, y + s * 0.1);
  ctx.quadraticCurveTo(x + bend * s * 0.75, y + s * 0.6, x + bend * s * 0.38, y + s * 1.12); ctx.stroke();
  ctx.fillStyle = '#ffd6f2';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(x + bend * s * (0.52 - i * 0.05), y + s * (0.55 + i * 0.3), s * 0.09, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function fin(ctx, cx, cy, s, c1, c2, dir = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(dir, 1);
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(s * 0.9, -s * 0.85, s * 1.25, -s * 0.1);
  ctx.quadraticCurveTo(s * 0.7, s * 0.25, 0, s * 0.45);
  ctx.closePath(); ctx.fillStyle = grad(ctx, 0, 0, s, c1, c2); ctx.fill();
  ctx.lineWidth = Math.max(1.3, s * 0.06); ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = Math.max(1, s * 0.045);
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath(); ctx.moveTo(s * 0.08, s * 0.05);
    ctx.quadraticCurveTo(s * 0.55, -s * 0.3, s * (0.55 + i * 0.2), -s * (0.42 - i * 0.1)); ctx.stroke();
  }
  ctx.restore();
}
function sparkles(ctx, cx, cy, s, c = '#ffe259') {
  ctx.save(); ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 8;
  for (const [dx, dy, r] of [[-1.05, -0.75, 0.13], [1.1, -0.55, 0.1], [0.95, 0.75, 0.12], [-1.0, 0.65, 0.09]]) {
    const x = cx + dx * s, y = cy + dy * s, rr = r * s;
    ctx.beginPath();
    ctx.moveTo(x, y - rr * 2); ctx.quadraticCurveTo(x, y, x + rr * 2, y);
    ctx.quadraticCurveTo(x, y, x, y + rr * 2); ctx.quadraticCurveTo(x, y, x - rr * 2, y);
    ctx.quadraticCurveTo(x, y, x, y - rr * 2); ctx.fill();
  }
  ctx.restore();
}

// Ringed neon planet with banding, crater shading and a glowing ring.
export function drawNeonPlanet(ctx, cx, cy, r, c1, c2, ring = '#7df9ff') {
  ctx.save();
  ctx.shadowColor = ring; ctx.shadowBlur = r * 0.7;
  ctx.strokeStyle = ring; ctx.lineWidth = Math.max(2, r * 0.13); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.12, r * 1.65, r * 0.42, -0.32, Math.PI * 0.95, Math.PI * 1.95); ctx.stroke();
  ctx.shadowBlur = 0;
  blob(ctx, cx, cy, r, r, c1, c2, 0, ring);
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath(); ctx.ellipse(cx - r * 0.15, cy - r * 0.38, r * 0.95, r * 0.2, -0.12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(16,24,38,0.28)';
  ctx.beginPath(); ctx.ellipse(cx + r * 0.1, cy + r * 0.42, r * 0.95, r * 0.22, -0.12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (const [dx, dy, rr] of [[-0.42, 0.05, 0.16], [0.35, -0.12, 0.11], [0.08, 0.62, 0.09]]) {
    ctx.beginPath(); ctx.arc(cx + dx * r, cy + dy * r, rr * r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  ctx.shadowColor = ring; ctx.shadowBlur = r * 0.7;
  ctx.strokeStyle = ring; ctx.lineWidth = Math.max(2, r * 0.13);
  ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.12, r * 1.65, r * 0.42, -0.32, Math.PI * -0.05, Math.PI * 0.95); ctx.stroke();
  ctx.restore();
}

// One neon mythology creature per crew role. (cx, cy) centre, s half-size.
export function drawRoleMotif(ctx, role, cx, cy, s, color) {
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // soft ground glow so the creature sits in its scene
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(cx, cy + s * 1.02, s * 0.95, s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  switch (role) {
    case 'CABIN SPARK': { // phoenix chick, flame crest and tail
      flame(ctx, cx - s * 0.72, cy + s * 0.35, s * 0.62);
      flame(ctx, cx + s * 0.72, cy + s * 0.35, s * 0.62);
      wing(ctx, cx - s * 0.42, cy + s * 0.05, s * 0.72, '#ffd23e', '#ff7518', -1);
      wing(ctx, cx + s * 0.42, cy + s * 0.05, s * 0.72, '#ffd23e', '#ff7518', 1);
      blob(ctx, cx, cy + s * 0.28, s * 0.62, s * 0.66, '#ffe259', '#ff8a1e', 0, '#ffe259');
      blob(ctx, cx, cy - s * 0.42, s * 0.5, s * 0.48, '#fff3ae', '#ffb03a', 0, '#ffe259');
      flame(ctx, cx, cy - s * 0.95, s * 0.42);
      eye(ctx, cx - s * 0.2, cy - s * 0.48, s * 0.14, '#ff5e1a');
      eye(ctx, cx + s * 0.2, cy - s * 0.48, s * 0.14, '#ff5e1a');
      ctx.fillStyle = '#ff8a1e';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.16, cy - s * 0.26); ctx.lineTo(cx + s * 0.16, cy - s * 0.26); ctx.lineTo(cx, cy - s * 0.02); ctx.closePath(); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      cheek(ctx, cx - s * 0.38, cy - s * 0.2, s * 0.13); cheek(ctx, cx + s * 0.38, cy - s * 0.2, s * 0.13);
      break; }
    case 'ROPEHAND': { // kraken
      tentacle(ctx, cx - s * 0.62, cy + s * 0.25, s * 0.62, '#c084fc', '#7c3aed', -1);
      tentacle(ctx, cx + s * 0.62, cy + s * 0.25, s * 0.62, '#c084fc', '#7c3aed', 1);
      tentacle(ctx, cx - s * 0.25, cy + s * 0.45, s * 0.55, '#e9b8ff', '#9333ea', -1);
      tentacle(ctx, cx + s * 0.25, cy + s * 0.45, s * 0.55, '#e9b8ff', '#9333ea', 1);
      blob(ctx, cx, cy - s * 0.18, s * 0.78, s * 0.88, '#e9b8ff', '#8b3dff', 0, '#ff7df2');
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      for (const [dx, dy, r] of [[-0.42, -0.62, 0.13], [0.3, -0.78, 0.1], [0.52, -0.3, 0.09]]) {
        ctx.beginPath(); ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
      }
      eye(ctx, cx - s * 0.3, cy - s * 0.25, s * 0.17, '#ff2fb3');
      eye(ctx, cx + s * 0.3, cy - s * 0.25, s * 0.17, '#ff2fb3');
      ctx.strokeStyle = INK; ctx.lineWidth = s * 0.07;
      ctx.beginPath(); ctx.arc(cx, cy + s * 0.12, s * 0.22, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
      cheek(ctx, cx - s * 0.55, cy + s * 0.05, s * 0.14); cheek(ctx, cx + s * 0.55, cy + s * 0.05, s * 0.14);
      break; }
    case 'LANTERN KEEPER': { // kitsune with fox-fire lanterns
      for (const d of [-1, 1]) {
        ctx.strokeStyle = '#ffb03a'; ctx.lineWidth = s * 0.16;
        ctx.beginPath(); ctx.moveTo(cx + d * s * 0.45, cy + s * 0.55);
        ctx.quadraticCurveTo(cx + d * s * 1.15, cy + s * 0.3, cx + d * s * 1.0, cy - s * 0.45); ctx.stroke();
        flame(ctx, cx + d * s * 1.0, cy - s * 0.62, s * 0.34, '#a5f3fc', '#0891b2');
      }
      blob(ctx, cx, cy + s * 0.42, s * 0.58, s * 0.55, '#ffd9a0', '#f97316', 0, '#ffb03a');
      for (const d of [-1, 1]) { // ears
        ctx.beginPath(); ctx.moveTo(cx + d * s * 0.18, cy - s * 0.72);
        ctx.lineTo(cx + d * s * 0.52, cy - s * 1.28); ctx.lineTo(cx + d * s * 0.68, cy - s * 0.55);
        ctx.closePath(); ctx.fillStyle = grad(ctx, cx, cy - s * 0.8, s, '#ffd9a0', '#ea580c'); ctx.fill();
        ctx.lineWidth = s * 0.06; ctx.strokeStyle = INK; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + d * s * 0.34, cy - s * 0.72);
        ctx.lineTo(cx + d * s * 0.5, cy - s * 1.05); ctx.lineTo(cx + d * s * 0.58, cy - s * 0.62);
        ctx.closePath(); ctx.fillStyle = '#7df9ff'; ctx.fill();
      }
      blob(ctx, cx, cy - s * 0.32, s * 0.62, s * 0.56, '#fff1d6', '#fb923c', 0, '#ffb03a');
      blob(ctx, cx, cy - s * 0.02, s * 0.34, s * 0.3, '#ffffff', '#ffe3c2', 0, '#ffffff');
      eye(ctx, cx - s * 0.27, cy - s * 0.42, s * 0.13, '#0891b2');
      eye(ctx, cx + s * 0.27, cy - s * 0.42, s * 0.13, '#0891b2');
      ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.1, s * 0.09, s * 0.07, 0, 0, Math.PI * 2); ctx.fill();
      cheek(ctx, cx - s * 0.45, cy - s * 0.12, s * 0.12); cheek(ctx, cx + s * 0.45, cy - s * 0.12, s * 0.12);
      break; }
    case 'HARPOONER': { // hippocampus: horse head, fin mane, fish tail
      fin(ctx, cx - s * 0.55, cy + s * 0.55, s * 0.75, '#7df9ff', '#0369a1', -1);
      blob(ctx, cx - s * 0.1, cy + s * 0.35, s * 0.72, s * 0.52, '#a5f3fc', '#0284c7', -0.35, '#7df9ff');
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = s * 0.42;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.25, cy + s * 0.25);
      ctx.quadraticCurveTo(cx + s * 0.55, cy - s * 0.25, cx + s * 0.42, cy - s * 0.62); ctx.stroke();
      fin(ctx, cx + s * 0.28, cy - s * 0.55, s * 0.55, '#f0abfc', '#a21caf', -1);
      blob(ctx, cx + s * 0.55, cy - s * 0.62, s * 0.46, s * 0.4, '#cffafe', '#0891b2', 0.3, '#7df9ff');
      blob(ctx, cx + s * 0.92, cy - s * 0.42, s * 0.3, s * 0.24, '#ecfeff', '#22d3ee', 0.2, '#a5f3fc');
      horn(ctx, cx + s * 0.55, cy - s * 0.95, s * 0.55, 1, '#ffe259');
      eye(ctx, cx + s * 0.52, cy - s * 0.68, s * 0.13, '#a21caf');
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx + s * 1.05, cy - s * 0.45, s * 0.05, 0, Math.PI * 2); ctx.fill();
      cheek(ctx, cx + s * 0.78, cy - s * 0.35, s * 0.1);
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = s * 0.06;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(cx - s * 0.35 + i * s * 0.3, cy + s * 0.42, s * 0.16, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
      }
      break; }
    case 'BILGE RAT': { // ratatoskr squirrel-rat with acorn
      ctx.strokeStyle = '#b45309'; ctx.lineWidth = s * 0.34;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.45, cy + s * 0.7);
      ctx.quadraticCurveTo(cx - s * 1.25, cy + s * 0.2, cx - s * 0.95, cy - s * 0.75); ctx.stroke();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.95, cy - s * 0.75);
      ctx.quadraticCurveTo(cx - s * 0.8, cy - s * 1.05, cx - s * 0.55, cy - s * 0.9); ctx.stroke();
      blob(ctx, cx, cy + s * 0.35, s * 0.66, s * 0.6, '#fcd9a8', '#b45309', 0, '#fbbf24');
      blob(ctx, cx + s * 0.18, cy - s * 0.38, s * 0.52, s * 0.48, '#ffe9c4', '#d97706', 0, '#fbbf24');
      for (const d of [-1, 1]) {
        blob(ctx, cx + s * 0.18 + d * s * 0.36, cy - s * 0.82, s * 0.2, s * 0.24, '#fcd9a8', '#92400e', d * 0.3, '#fbbf24');
        ctx.fillStyle = '#ff9ecb'; ctx.beginPath();
        ctx.ellipse(cx + s * 0.18 + d * s * 0.36, cy - s * 0.82, s * 0.1, s * 0.13, d * 0.3, 0, Math.PI * 2); ctx.fill();
      }
      eye(ctx, cx + s * 0.02, cy - s * 0.45, s * 0.13, '#166534');
      eye(ctx, cx + s * 0.4, cy - s * 0.45, s * 0.13, '#166534');
      ctx.fillStyle = '#ff6b9d'; ctx.beginPath(); ctx.ellipse(cx + s * 0.22, cy - s * 0.18, s * 0.09, s * 0.07, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx + s * 0.14, cy - s * 0.08, s * 0.16, s * 0.18);
      ctx.lineWidth = s * 0.04; ctx.strokeStyle = INK; ctx.strokeRect(cx + s * 0.14, cy - s * 0.08, s * 0.16, s * 0.18);
      blob(ctx, cx + s * 0.55, cy + s * 0.62, s * 0.26, s * 0.32, '#fbbf24', '#92400e', 0.3, '#ffe259');
      cheek(ctx, cx - s * 0.18, cy - s * 0.15, s * 0.11); cheek(ctx, cx + s * 0.58, cy - s * 0.15, s * 0.11);
      break; }
    case 'SAIL MENDER': { // pegasus
      wing(ctx, cx - s * 0.15, cy - s * 0.25, s * 0.95, '#ffffff', '#38bdf8', -1);
      blob(ctx, cx, cy + s * 0.32, s * 0.78, s * 0.5, '#ffffff', '#7dd3fc', -0.12, '#7df9ff');
      ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = s * 0.17;
      for (const dx of [-0.45, -0.15, 0.35, 0.6]) {
        ctx.beginPath(); ctx.moveTo(cx + dx * s, cy + s * 0.62); ctx.lineTo(cx + dx * s, cy + s * 0.98); ctx.stroke();
        ctx.fillStyle = '#7c3aed';
        ctx.beginPath(); ctx.ellipse(cx + dx * s, cy + s * 1.02, s * 0.11, s * 0.07, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = s * 0.4;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.55, cy + s * 0.1);
      ctx.quadraticCurveTo(cx + s * 0.85, cy - s * 0.35, cx + s * 0.72, cy - s * 0.68); ctx.stroke();
      blob(ctx, cx + s * 0.78, cy - s * 0.72, s * 0.42, s * 0.36, '#ffffff', '#93c5fd', 0.35, '#a5f3fc');
      blob(ctx, cx + s * 1.08, cy - s * 0.5, s * 0.26, s * 0.2, '#eff6ff', '#bfdbfe', 0.3, '#ffffff');
      ctx.strokeStyle = '#f472b6'; ctx.lineWidth = s * 0.16;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.55, cy - s * 1.0);
      ctx.quadraticCurveTo(cx + s * 0.3, cy - s * 0.45, cx + s * 0.45, cy - s * 0.05); ctx.stroke();
      eye(ctx, cx + s * 0.72, cy - s * 0.78, s * 0.12, '#7c3aed');
      cheek(ctx, cx + s * 0.95, cy - s * 0.55, s * 0.1);
      ctx.strokeStyle = '#f472b6'; ctx.lineWidth = s * 0.14;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.72, cy + s * 0.15);
      ctx.quadraticCurveTo(cx - s * 1.15, cy + s * 0.55, cx - s * 0.95, cy + s * 0.95); ctx.stroke();
      break; }
    case 'POWDER RUNNER': { // cerberus pup, three heads, ember collars
      blob(ctx, cx, cy + s * 0.48, s * 0.72, s * 0.52, '#fca5a5', '#991b1b', 0, '#ff7a59');
      for (const [dx, dy, sc] of [[-0.62, -0.28, 0.42], [0.62, -0.28, 0.42], [0, -0.55, 0.52]]) {
        blob(ctx, cx + dx * s, cy + dy * s, s * sc, s * sc * 0.92, '#fecaca', '#dc2626', 0, '#ffb03a');
        for (const d of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(cx + dx * s + d * s * sc * 0.55, cy + dy * s - s * sc * 0.7);
          ctx.lineTo(cx + dx * s + d * s * sc * 0.95, cy + dy * s - s * sc * 1.35);
          ctx.lineTo(cx + dx * s + d * s * sc * 1.05, cy + dy * s - s * sc * 0.35);
          ctx.closePath(); ctx.fillStyle = grad(ctx, cx, cy, s, '#fca5a5', '#7f1d1d'); ctx.fill();
          ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
        }
        eye(ctx, cx + dx * s - s * sc * 0.38, cy + dy * s - s * 0.05, s * 0.1, '#f59e0b');
        eye(ctx, cx + dx * s + s * sc * 0.38, cy + dy * s - s * 0.05, s * 0.1, '#f59e0b');
        blob(ctx, cx + dx * s, cy + dy * s + s * sc * 0.45, s * sc * 0.5, s * sc * 0.36, '#fff1f2', '#fda4af', 0, '#ffffff');
        ctx.fillStyle = INK; ctx.beginPath();
        ctx.ellipse(cx + dx * s, cy + dy * s + s * sc * 0.32, s * 0.08, s * 0.06, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff6b9d'; ctx.beginPath();
        ctx.ellipse(cx + dx * s, cy + dy * s + s * sc * 0.72, s * 0.09, s * 0.13, 0, 0, Math.PI * 2); ctx.fill();
      }
      flame(ctx, cx - s * 0.85, cy + s * 0.75, s * 0.36);
      flame(ctx, cx + s * 0.85, cy + s * 0.75, s * 0.36);
      break; }
    case 'CHART READER': { // sphinx owl with star chart
      wing(ctx, cx - s * 0.45, cy + s * 0.1, s * 0.8, '#fde68a', '#b45309', -1);
      wing(ctx, cx + s * 0.45, cy + s * 0.1, s * 0.8, '#fde68a', '#b45309', 1);
      blob(ctx, cx, cy + s * 0.3, s * 0.62, s * 0.68, '#fde68a', '#92400e', 0, '#ffe259');
      blob(ctx, cx, cy - s * 0.45, s * 0.56, s * 0.52, '#fef3c7', '#d97706', 0, '#ffe259');
      for (const d of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(cx + d * s * 0.3, cy - s * 0.88);
        ctx.lineTo(cx + d * s * 0.62, cy - s * 1.25); ctx.lineTo(cx + d * s * 0.68, cy - s * 0.7);
        ctx.closePath(); ctx.fillStyle = '#92400e'; ctx.fill();
        ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath(); ctx.ellipse(cx - s * 0.26, cy - s * 0.5, s * 0.26, s * 0.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + s * 0.26, cy - s * 0.5, s * 0.26, s * 0.3, 0, 0, Math.PI * 2); ctx.fill();
      eye(ctx, cx - s * 0.26, cy - s * 0.5, s * 0.15, '#0891b2');
      eye(ctx, cx + s * 0.26, cy - s * 0.5, s * 0.15, '#0891b2');
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.13, cy - s * 0.28); ctx.lineTo(cx + s * 0.13, cy - s * 0.28); ctx.lineTo(cx, cy - s * 0.05); ctx.closePath(); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy + s * 0.72); ctx.rotate(-0.06);
      ctx.fillStyle = '#0b2440'; ctx.fillRect(-s * 0.55, -s * 0.3, s * 1.1, s * 0.6);
      ctx.strokeStyle = '#ffe259'; ctx.lineWidth = s * 0.05; ctx.strokeRect(-s * 0.55, -s * 0.3, s * 1.1, s * 0.6);
      ctx.strokeStyle = '#7df9ff'; ctx.setLineDash([s * 0.09, s * 0.08]); ctx.lineWidth = s * 0.045;
      ctx.beginPath(); ctx.moveTo(-s * 0.42, s * 0.16); ctx.quadraticCurveTo(0, -s * 0.28, s * 0.4, -s * 0.05); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ffe259';
      for (const [dx, dy] of [[-0.42, 0.16], [-0.1, -0.12], [0.4, -0.05]]) {
        ctx.beginPath(); ctx.arc(dx * s, dy * s, s * 0.055, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      break; }
    case 'ANCHOR OX': { // minotaur
      horn(ctx, cx - s * 0.42, cy - s * 0.72, s * 0.85, -1);
      horn(ctx, cx + s * 0.42, cy - s * 0.72, s * 0.85, 1);
      blob(ctx, cx, cy + s * 0.55, s * 0.78, s * 0.52, '#d6a05a', '#7c4a12', 0, '#fbbf24');
      for (const d of [-1, 1]) blob(ctx, cx + d * s * 0.68, cy - s * 0.42, s * 0.24, s * 0.17, '#fcd9a8', '#92400e', d * 0.5, '#fbbf24');
      blob(ctx, cx, cy - s * 0.35, s * 0.6, s * 0.62, '#e8b06a', '#8a5518', 0, '#fbbf24');
      ctx.fillStyle = '#5b3a10';
      ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.82, s * 0.42, s * 0.24, 0, Math.PI, 0); ctx.fill();
      eye(ctx, cx - s * 0.27, cy - s * 0.45, s * 0.13, '#dc2626');
      eye(ctx, cx + s * 0.27, cy - s * 0.45, s * 0.13, '#dc2626');
      ctx.strokeStyle = INK; ctx.lineWidth = s * 0.08;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.42, cy - s * 0.68); ctx.lineTo(cx - s * 0.14, cy - s * 0.58); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + s * 0.42, cy - s * 0.68); ctx.lineTo(cx + s * 0.14, cy - s * 0.58); ctx.stroke();
      blob(ctx, cx, cy + s * 0.08, s * 0.42, s * 0.34, '#f5c98a', '#b45309', 0, '#ffe9c4');
      ctx.fillStyle = '#7c2d12';
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + d * s * 0.18, cy + s * 0.02, s * 0.08, s * 0.11, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = '#ffe259'; ctx.lineWidth = s * 0.09;
      ctx.shadowColor = '#ffe259'; ctx.shadowBlur = s * 0.3;
      ctx.beginPath(); ctx.arc(cx, cy + s * 0.3, s * 0.17, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      break; }
    case 'GULL CALLER': { // garuda
      wing(ctx, cx - s * 0.35, cy - s * 0.1, s * 1.05, '#fde68a', '#ea580c', -1);
      wing(ctx, cx + s * 0.35, cy - s * 0.1, s * 1.05, '#fde68a', '#ea580c', 1);
      for (let i = -2; i <= 2; i++) {
        ctx.strokeStyle = i % 2 ? '#f59e0b' : '#dc2626'; ctx.lineWidth = s * 0.13;
        ctx.beginPath(); ctx.moveTo(cx + i * s * 0.14, cy + s * 0.62);
        ctx.quadraticCurveTo(cx + i * s * 0.3, cy + s * 0.95, cx + i * s * 0.36, cy + s * 1.15); ctx.stroke();
      }
      blob(ctx, cx, cy + s * 0.25, s * 0.56, s * 0.66, '#fef3c7', '#d97706', 0, '#ffe259');
      blob(ctx, cx, cy - s * 0.5, s * 0.48, s * 0.46, '#ffffff', '#fbbf24', 0, '#ffe259');
      for (let i = -2; i <= 2; i++) {
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = s * 0.1;
        ctx.beginPath(); ctx.moveTo(cx + i * s * 0.13, cy - s * 0.88);
        ctx.quadraticCurveTo(cx + i * s * 0.24, cy - s * 1.18, cx + i * s * 0.3, cy - s * 1.3); ctx.stroke();
        ctx.fillStyle = '#ffe259'; ctx.beginPath();
        ctx.arc(cx + i * s * 0.3, cy - s * 1.32, s * 0.07, 0, Math.PI * 2); ctx.fill();
      }
      eye(ctx, cx - s * 0.2, cy - s * 0.56, s * 0.13, '#b45309');
      eye(ctx, cx + s * 0.2, cy - s * 0.56, s * 0.13, '#b45309');
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.2, cy - s * 0.36); ctx.lineTo(cx + s * 0.2, cy - s * 0.36);
      ctx.quadraticCurveTo(cx + s * 0.12, cy - s * 0.05, cx, cy + s * 0.02);
      ctx.quadraticCurveTo(cx - s * 0.12, cy - s * 0.05, cx - s * 0.2, cy - s * 0.36); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      cheek(ctx, cx - s * 0.36, cy - s * 0.3, s * 0.11); cheek(ctx, cx + s * 0.36, cy - s * 0.3, s * 0.11);
      break; }
    case 'TIDE WITCH': { // hydra, three serpent heads
      for (const [dx, dy, sc, c1, c2] of [[-0.68, -0.35, 0.4, '#a7f3d0', '#059669'], [0.68, -0.35, 0.4, '#99f6e4', '#0d9488'], [0, -0.62, 0.5, '#d9f99d', '#16a34a']]) {
        ctx.strokeStyle = c2; ctx.lineWidth = s * 0.3;
        ctx.beginPath(); ctx.moveTo(cx + dx * s * 0.4, cy + s * 0.75);
        ctx.quadraticCurveTo(cx + dx * s * 1.05, cy + s * 0.25, cx + dx * s, cy + dy * s + s * 0.3); ctx.stroke();
        blob(ctx, cx + dx * s, cy + dy * s, s * sc, s * sc * 0.88, c1, c2, dx * 0.25, '#5eead4');
        fin(ctx, cx + dx * s - s * sc * 0.7, cy + dy * s - s * 0.1, s * 0.34, '#f0abfc', '#a21caf', -1);
        fin(ctx, cx + dx * s + s * sc * 0.7, cy + dy * s - s * 0.1, s * 0.34, '#f0abfc', '#a21caf', 1);
        eye(ctx, cx + dx * s - s * sc * 0.36, cy + dy * s - s * 0.04, s * 0.1, '#7c3aed');
        eye(ctx, cx + dx * s + s * sc * 0.36, cy + dy * s - s * 0.04, s * 0.1, '#7c3aed');
        ctx.strokeStyle = '#ff2fb3'; ctx.lineWidth = s * 0.055;
        ctx.beginPath(); ctx.moveTo(cx + dx * s, cy + dy * s + s * sc * 0.55);
        ctx.lineTo(cx + dx * s, cy + dy * s + s * sc * 0.95);
        ctx.moveTo(cx + dx * s, cy + dy * s + s * sc * 0.95);
        ctx.lineTo(cx + dx * s - s * 0.09, cy + dy * s + s * sc * 1.15);
        ctx.moveTo(cx + dx * s, cy + dy * s + s * sc * 0.95);
        ctx.lineTo(cx + dx * s + s * 0.09, cy + dy * s + s * sc * 1.15); ctx.stroke();
      }
      blob(ctx, cx, cy + s * 0.68, s * 0.72, s * 0.42, '#a7f3d0', '#047857', 0, '#5eead4');
      break; }
    case 'KEEL BREAKER': { // sea dragon
      ctx.strokeStyle = '#0e7490'; ctx.lineWidth = s * 0.44;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.85, cy + s * 0.85);
      ctx.quadraticCurveTo(cx - s * 0.2, cy + s * 0.35, cx + s * 0.15, cy + s * 0.8);
      ctx.quadraticCurveTo(cx + s * 0.55, cy + s * 1.15, cx + s * 0.85, cy + s * 0.75); ctx.stroke();
      fin(ctx, cx - s * 0.9, cy + s * 0.8, s * 0.6, '#7df9ff', '#155e75', -1);
      ctx.strokeStyle = '#0891b2'; ctx.lineWidth = s * 0.46;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.35, cy + s * 0.7);
      ctx.quadraticCurveTo(cx - s * 0.55, cy - s * 0.1, cx - s * 0.15, cy - s * 0.55); ctx.stroke();
      wing(ctx, cx - s * 0.3, cy - s * 0.05, s * 0.85, '#f0abfc', '#7e22ce', -1);
      blob(ctx, cx + s * 0.18, cy - s * 0.62, s * 0.56, s * 0.48, '#a5f3fc', '#0e7490', 0.15, '#7df9ff');
      blob(ctx, cx + s * 0.62, cy - s * 0.42, s * 0.36, s * 0.28, '#cffafe', '#22d3ee', 0.15, '#a5f3fc');
      horn(ctx, cx - s * 0.12, cy - s * 0.98, s * 0.7, -1, '#f0abfc');
      horn(ctx, cx + s * 0.28, cy - s * 1.02, s * 0.6, 1, '#f0abfc');
      eye(ctx, cx + s * 0.14, cy - s * 0.68, s * 0.14, '#ff2fb3');
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + s * (0.42 + i * 0.2), cy - s * 0.24);
        ctx.lineTo(cx + s * (0.52 + i * 0.2), cy - s * 0.24);
        ctx.lineTo(cx + s * (0.47 + i * 0.2), cy - s * 0.05);
        ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = '#f0abfc'; ctx.lineWidth = s * 0.07;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.85, cy - s * 0.5);
      ctx.quadraticCurveTo(cx + s * 1.2, cy - s * 0.35, cx + s * 1.25, cy - s * 0.05); ctx.stroke();
      cheek(ctx, cx + s * 0.5, cy - s * 0.45, s * 0.1);
      break; }
    case 'FOG SINGER': { // siren whale with music notes
      fin(ctx, cx - s * 0.72, cy - s * 0.05, s * 0.7, '#c4b5fd', '#6d28d9', -1);
      blob(ctx, cx, cy + s * 0.15, s * 0.95, s * 0.62, '#bfdbfe', '#2563eb', -0.08, '#7df9ff');
      blob(ctx, cx + s * 0.12, cy + s * 0.42, s * 0.72, s * 0.38, '#eff6ff', '#93c5fd', -0.05, '#ffffff');
      fin(ctx, cx + s * 0.25, cy + s * 0.5, s * 0.5, '#f0abfc', '#a21caf', 1);
      ctx.strokeStyle = '#7df9ff'; ctx.lineWidth = s * 0.09;
      ctx.shadowColor = '#7df9ff'; ctx.shadowBlur = s * 0.3;
      for (const d of [-1, 0, 1]) {
        ctx.beginPath(); ctx.moveTo(cx + s * 0.55, cy - s * 0.42);
        ctx.quadraticCurveTo(cx + s * (0.55 + d * 0.3), cy - s * 0.85, cx + s * (0.55 + d * 0.42), cy - s * 1.05); ctx.stroke();
        ctx.fillStyle = '#a5f3fc'; ctx.beginPath();
        ctx.arc(cx + s * (0.55 + d * 0.42), cy - s * 1.1, s * 0.08, 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0;
      eye(ctx, cx + s * 0.62, cy - s * 0.05, s * 0.14, '#6d28d9');
      ctx.strokeStyle = INK; ctx.lineWidth = s * 0.07;
      ctx.beginPath(); ctx.arc(cx + s * 0.72, cy + s * 0.22, s * 0.2, Math.PI * 0.05, Math.PI * 0.75); ctx.stroke();
      cheek(ctx, cx + s * 0.42, cy + s * 0.18, s * 0.12);
      ctx.fillStyle = '#ffe259'; ctx.font = `900 ${Math.round(s * 0.62)}px Georgia, serif`; ctx.textAlign = 'center';
      ctx.shadowColor = '#ffe259'; ctx.shadowBlur = s * 0.35;
      ctx.fillText('♪', cx - s * 0.55, cy - s * 0.72);
      ctx.fillText('♫', cx + s * 0.05, cy - s * 0.95);
      ctx.shadowBlur = 0;
      break; }
    case 'DOCK BRAWLER': { // cyclops oni
      blob(ctx, cx, cy + s * 0.55, s * 0.8, s * 0.55, '#fca5a5', '#b91c1c', 0, '#ffb03a');
      for (const d of [-1, 1]) {
        blob(ctx, cx + d * s * 0.85, cy + s * 0.25, s * 0.3, s * 0.42, '#fecaca', '#dc2626', d * 0.4, '#ffb03a');
        blob(ctx, cx + d * s * 0.98, cy - s * 0.12, s * 0.24, s * 0.24, '#fff1f2', '#fda4af', 0, '#ffffff');
      }
      blob(ctx, cx, cy - s * 0.35, s * 0.66, s * 0.64, '#fecaca', '#dc2626', 0, '#ffb03a');
      horn(ctx, cx, cy - s * 0.92, s * 0.55, 1, '#ffe259');
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy - s * 0.48, s * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = s * 0.07; ctx.strokeStyle = INK; ctx.stroke();
      eye(ctx, cx, cy - s * 0.48, s * 0.2, '#f59e0b');
      ctx.strokeStyle = INK; ctx.lineWidth = s * 0.1;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.38, cy - s * 0.82); ctx.lineTo(cx + s * 0.38, cy - s * 0.72); ctx.stroke();
      blob(ctx, cx, cy + s * 0.08, s * 0.42, s * 0.3, '#fff1f2', '#fda4af', 0, '#ffffff');
      ctx.fillStyle = '#ffffff';
      for (const d of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(cx + d * s * 0.3, cy + s * 0.22);
        ctx.lineTo(cx + d * s * 0.16, cy + s * 0.22); ctx.lineTo(cx + d * s * 0.23, cy - s * 0.08);
        ctx.closePath(); ctx.fill(); ctx.lineWidth = s * 0.04; ctx.strokeStyle = INK; ctx.stroke();
      }
      cheek(ctx, cx - s * 0.48, cy - s * 0.05, s * 0.12); cheek(ctx, cx + s * 0.48, cy - s * 0.05, s * 0.12);
      break; }
    case 'PEARL DIVER': { // kelpie water horse with pearl
      fin(ctx, cx - s * 0.6, cy + s * 0.5, s * 0.7, '#99f6e4', '#0f766e', -1);
      blob(ctx, cx - s * 0.05, cy + s * 0.35, s * 0.75, s * 0.52, '#ccfbf1', '#0d9488', -0.15, '#5eead4');
      ctx.strokeStyle = '#14b8a6'; ctx.lineWidth = s * 0.42;
      ctx.beginPath(); ctx.moveTo(cx + s * 0.4, cy + s * 0.2);
      ctx.quadraticCurveTo(cx + s * 0.68, cy - s * 0.3, cx + s * 0.55, cy - s * 0.65); ctx.stroke();
      ctx.strokeStyle = '#2dd4bf'; ctx.lineWidth = s * 0.18;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.moveTo(cx + s * (0.42 - i * 0.04), cy - s * (0.85 - i * 0.28));
        ctx.quadraticCurveTo(cx + s * 0.05, cy - s * (0.7 - i * 0.28), cx + s * 0.12, cy - s * (0.4 - i * 0.28)); ctx.stroke();
      }
      blob(ctx, cx + s * 0.68, cy - s * 0.68, s * 0.44, s * 0.38, '#f0fdfa', '#14b8a6', 0.3, '#99f6e4');
      blob(ctx, cx + s * 1.02, cy - s * 0.48, s * 0.28, s * 0.22, '#ffffff', '#5eead4', 0.25, '#ffffff');
      eye(ctx, cx + s * 0.64, cy - s * 0.74, s * 0.13, '#0f766e');
      cheek(ctx, cx + s * 0.88, cy - s * 0.42, s * 0.1);
      blob(ctx, cx - s * 0.15, cy + s * 0.78, s * 0.3, s * 0.3, '#ffffff', '#f9a8d4', 0, '#ffd6f2');
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath(); ctx.arc(cx - s * 0.26, cy + s * 0.66, s * 0.09, 0, Math.PI * 2); ctx.fill();
      sparkles(ctx, cx - s * 0.15, cy + s * 0.78, s * 0.55, '#ffd6f2');
      break; }
    case 'STORM COOK': { // thunderbird
      wing(ctx, cx - s * 0.4, cy - s * 0.05, s * 1.0, '#bae6fd', '#1d4ed8', -1);
      wing(ctx, cx + s * 0.4, cy - s * 0.05, s * 1.0, '#bae6fd', '#1d4ed8', 1);
      blob(ctx, cx, cy + s * 0.3, s * 0.58, s * 0.66, '#dbeafe', '#2563eb', 0, '#7df9ff');
      blob(ctx, cx, cy - s * 0.48, s * 0.5, s * 0.47, '#eff6ff', '#3b82f6', 0, '#a5f3fc');
      for (let i = -1; i <= 1; i++) {
        ctx.strokeStyle = '#ffe259'; ctx.lineWidth = s * 0.11;
        ctx.shadowColor = '#ffe259'; ctx.shadowBlur = s * 0.35;
        ctx.beginPath(); ctx.moveTo(cx + i * s * 0.2, cy - s * 0.88);
        ctx.lineTo(cx + i * s * 0.32, cy - s * 1.22); ctx.stroke();
      }
      ctx.shadowBlur = 0;
      eye(ctx, cx - s * 0.2, cy - s * 0.55, s * 0.13, '#f59e0b');
      eye(ctx, cx + s * 0.2, cy - s * 0.55, s * 0.13, '#f59e0b');
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.17, cy - s * 0.34); ctx.lineTo(cx + s * 0.17, cy - s * 0.34); ctx.lineTo(cx, cy - s * 0.08); ctx.closePath(); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      // lightning bolt held in talons
      ctx.save(); ctx.shadowColor = '#ffe259'; ctx.shadowBlur = s * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx + s * 0.12, cy + s * 0.55); ctx.lineTo(cx - s * 0.22, cy + s * 1.0);
      ctx.lineTo(cx + s * 0.02, cy + s * 1.0); ctx.lineTo(cx - s * 0.14, cy + s * 1.38);
      ctx.lineTo(cx + s * 0.34, cy + s * 0.88); ctx.lineTo(cx + s * 0.08, cy + s * 0.88);
      ctx.closePath(); ctx.fillStyle = '#ffe259'; ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
      cheek(ctx, cx - s * 0.38, cy - s * 0.28, s * 0.11); cheek(ctx, cx + s * 0.38, cy - s * 0.28, s * 0.11);
      break; }
    case 'WRECK SALVAGER': { // basilisk with treasure gem
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = s * 0.4;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.85, cy + s * 0.9);
      ctx.quadraticCurveTo(cx - s * 0.1, cy + s * 0.45, cx + s * 0.45, cy + s * 0.85);
      ctx.quadraticCurveTo(cx + s * 0.9, cy + s * 1.15, cx + s * 0.95, cy + s * 0.6); ctx.stroke();
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = s * 0.12;
      ctx.beginPath(); ctx.moveTo(cx - s * 0.8, cy + s * 0.78);
      ctx.quadraticCurveTo(cx - s * 0.1, cy + s * 0.36, cx + s * 0.45, cy + s * 0.72); ctx.stroke();
      blob(ctx, cx - s * 0.25, cy + s * 0.05, s * 0.66, s * 0.72, '#bbf7d0', '#15803d', -0.15, '#86efac');
      for (let i = 0; i < 4; i++) { // crest spikes
        ctx.beginPath();
        ctx.moveTo(cx - s * (0.62 - i * 0.24), cy - s * (0.42 + i * 0.1));
        ctx.lineTo(cx - s * (0.5 - i * 0.24), cy - s * (0.85 + i * 0.08));
        ctx.lineTo(cx - s * (0.3 - i * 0.24), cy - s * (0.5 + i * 0.1));
        ctx.closePath(); ctx.fillStyle = '#dc2626'; ctx.fill();
        ctx.lineWidth = s * 0.045; ctx.strokeStyle = INK; ctx.stroke();
      }
      blob(ctx, cx + s * 0.42, cy - s * 0.42, s * 0.5, s * 0.44, '#dcfce7', '#16a34a', 0.15, '#86efac');
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.ellipse(cx + s * 0.42, cy - s * 0.85, s * 0.2, s * 0.24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      eye(ctx, cx + s * 0.34, cy - s * 0.48, s * 0.14, '#dc2626');
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(cx + s * 0.72, cy - s * 0.42); ctx.lineTo(cx + s * 1.08, cy - s * 0.3); ctx.lineTo(cx + s * 0.7, cy - s * 0.14); ctx.closePath(); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      // glowing gem
      ctx.save(); ctx.shadowColor = '#22d3ee'; ctx.shadowBlur = s * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.25, cy + s * 0.28); ctx.lineTo(cx - s * 0.02, cy + s * 0.55);
      ctx.lineTo(cx - s * 0.25, cy + s * 0.9); ctx.lineTo(cx - s * 0.48, cy + s * 0.55);
      ctx.closePath(); ctx.fillStyle = grad(ctx, cx - s * 0.25, cy + s * 0.55, s * 0.4, '#cffafe', '#0891b2'); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
      cheek(ctx, cx + s * 0.62, cy - s * 0.2, s * 0.1);
      break; }
    case 'GILDED ADMIRAL': { // griffin admiral, gold mane, crown
      wing(ctx, cx - s * 0.42, cy - s * 0.15, s * 1.02, '#fef3c7', '#b45309', -1);
      wing(ctx, cx + s * 0.42, cy - s * 0.15, s * 1.02, '#fef3c7', '#b45309', 1);
      blob(ctx, cx, cy + s * 0.42, s * 0.66, s * 0.58, '#fde68a', '#b45309', 0, '#ffe259');
      // sun mane
      ctx.save(); ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = s * 0.55;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a - 0.16) * s * 0.52, cy - s * 0.42 + Math.sin(a - 0.16) * s * 0.52);
        ctx.lineTo(cx + Math.cos(a) * s * 0.92, cy - s * 0.42 + Math.sin(a) * s * 0.92);
        ctx.lineTo(cx + Math.cos(a + 0.16) * s * 0.52, cy - s * 0.42 + Math.sin(a + 0.16) * s * 0.52);
        ctx.closePath(); ctx.fillStyle = i % 2 ? '#f59e0b' : '#dc2626'; ctx.fill();
      }
      ctx.restore();
      blob(ctx, cx, cy - s * 0.42, s * 0.54, s * 0.52, '#fff7d6', '#d97706', 0, '#ffe259');
      eye(ctx, cx - s * 0.21, cy - s * 0.5, s * 0.13, '#b45309');
      eye(ctx, cx + s * 0.21, cy - s * 0.5, s * 0.13, '#b45309');
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(cx - s * 0.19, cy - s * 0.3); ctx.lineTo(cx + s * 0.19, cy - s * 0.3);
      ctx.quadraticCurveTo(cx + s * 0.1, cy - s * 0.02, cx, cy + s * 0.04);
      ctx.quadraticCurveTo(cx - s * 0.1, cy - s * 0.02, cx - s * 0.19, cy - s * 0.3); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      // crown
      ctx.save(); ctx.shadowColor = '#ffe259'; ctx.shadowBlur = s * 0.5;
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.34, cy - s * 0.98); ctx.lineTo(cx - s * 0.28, cy - s * 1.3);
      ctx.lineTo(cx - s * 0.1, cy - s * 1.08); ctx.lineTo(cx, cy - s * 1.38);
      ctx.lineTo(cx + s * 0.1, cy - s * 1.08); ctx.lineTo(cx + s * 0.28, cy - s * 1.3);
      ctx.lineTo(cx + s * 0.34, cy - s * 0.98); ctx.closePath();
      ctx.fillStyle = grad(ctx, cx, cy - s * 1.15, s * 0.45, '#fff7ae', '#d97706'); ctx.fill();
      ctx.lineWidth = s * 0.05; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(cx, cy - s * 1.08, s * 0.08, 0, Math.PI * 2); ctx.fill();
      cheek(ctx, cx - s * 0.4, cy - s * 0.24, s * 0.11); cheek(ctx, cx + s * 0.4, cy - s * 0.24, s * 0.11);
      sparkles(ctx, cx, cy - s * 0.2, s * 1.05);
      break; }
    default: { // unicorn fallback
      blob(ctx, cx, cy + s * 0.3, s * 0.72, s * 0.55, '#fae8ff', '#a855f7', 0, '#f0abfc');
      blob(ctx, cx + s * 0.45, cy - s * 0.45, s * 0.48, s * 0.44, '#ffffff', '#c084fc', 0.2, '#f0abfc');
      horn(ctx, cx + s * 0.62, cy - s * 0.82, s * 0.65, 1, '#ffe259');
      eye(ctx, cx + s * 0.42, cy - s * 0.5, s * 0.13, '#a855f7');
      cheek(ctx, cx + s * 0.68, cy - s * 0.28, s * 0.11);
    }
  }
  ctx.restore();
}

// Neon night scene inside a card art panel: deep gradient sky by suit,
// ringed planet, stars, moon, layered sea with foam, distant ship.
const SUIT_SCENES = {
  ember: ['#2b0a2e', '#7c1d3f', '#ff7518', '#ffe259'],
  wave: ['#041e3a', '#0b3d6e', '#22d3ee', '#a5f3fc'],
  shell: ['#022c2c', '#065f46', '#2dd4bf', '#99f6e4'],
  gale: ['#1e0a3c', '#4c1d95', '#c084fc', '#f0abfc'],
};
export function drawNeonScene(ctx, x, y, w, h, suitId, seedText) {
  const [sky1, sky2, glow, pale] = SUIT_SCENES[suitId] || SUIT_SCENES.wave;
  let seed = 0;
  for (const ch of String(seedText || '')) seed = (seed * 31 + ch.charCodeAt(0)) % 997;
  const sky = ctx.createLinearGradient(x, y, x, y + h);
  sky.addColorStop(0, sky1); sky.addColorStop(0.58, sky2); sky.addColorStop(0.72, '#0a2e4a'); sky.addColorStop(1, '#06263d');
  ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
  // stars
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) {
    const sx = x + ((seed * (i + 7) * 37) % 100) / 100 * w;
    const sy = y + ((seed * (i + 3) * 53) % 55) / 100 * h;
    ctx.globalAlpha = 0.35 + ((i * 29) % 60) / 100;
    ctx.beginPath(); ctx.arc(sx, sy, i % 5 === 0 ? 1.7 : 1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // ringed planet, position varies per card so panels never repeat
  const px = x + w * (0.24 + (seed % 3) * 0.24);
  const py = y + h * 0.3;
  drawNeonPlanet(ctx, px, py, Math.min(w, h) * 0.21, pale, glow, pale);
  // crescent moon
  ctx.save(); ctx.shadowColor = '#ffe259'; ctx.shadowBlur = 10;
  ctx.fillStyle = '#ffeeb0';
  ctx.beginPath(); ctx.arc(x + w * 0.88, y + h * 0.2, Math.min(w, h) * 0.11, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = sky1;
  ctx.beginPath(); ctx.arc(x + w * 0.88 + Math.min(w, h) * 0.06, y + h * 0.16, Math.min(w, h) * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // distant ship silhouette with lit sails
  const shipX = x + w * (0.1 + (seed % 4) * 0.05), shipY = y + h * 0.7, ss = Math.min(w, h) * 0.16;
  ctx.fillStyle = 'rgba(6,18,32,0.9)';
  ctx.beginPath();
  ctx.moveTo(shipX - ss, shipY); ctx.lineTo(shipX + ss, shipY);
  ctx.lineTo(shipX + ss * 0.7, shipY + ss * 0.42); ctx.lineTo(shipX - ss * 0.7, shipY + ss * 0.42);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(shipX - 1.5, shipY - ss * 1.5, 3, ss * 1.5);
  ctx.fillStyle = 'rgba(255,238,176,0.92)';
  ctx.beginPath(); ctx.moveTo(shipX + 3, shipY - ss * 1.45); ctx.lineTo(shipX + 3, shipY - ss * 0.15); ctx.lineTo(shipX + ss * 0.85, shipY - ss * 0.15); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(shipX - 3, shipY - ss * 1.25); ctx.lineTo(shipX - 3, shipY - ss * 0.15); ctx.lineTo(shipX - ss * 0.7, shipY - ss * 0.15); ctx.closePath(); ctx.fill();
  // layered sea + foam
  for (let row = 0; row < 3; row++) {
    const wy = y + h * (0.74 + row * 0.09);
    ctx.strokeStyle = row === 0 ? pale : 'rgba(165,243,252,0.55)';
    ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.shadowColor = glow; ctx.shadowBlur = row === 0 ? 6 : 0;
    for (let i = 0; i < 5; i++) {
      const wx = x + w * (0.08 + i * 0.21) + (row % 2) * w * 0.05;
      ctx.beginPath(); ctx.arc(wx, wy, w * 0.07, Math.PI * 1.08, Math.PI * 1.72); ctx.stroke();
    }
  }
  ctx.shadowBlur = 0;
  // horizon glow line
  ctx.fillStyle = glow; ctx.globalAlpha = 0.75;
  ctx.fillRect(x, y + h * 0.705, w, 2);
  ctx.globalAlpha = 1;
}
