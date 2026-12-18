// أدوات خاصة بفيديو رجب
export function crescent(ctx, cx, cy, r, k, o = {}) {
  const { X, P, at } = ctx; if (k <= 0) return;
  const s = 0.94 + 0.06 * at(k, 0, 1, 'expoOut');
  X.save(); X.globalAlpha *= Math.min(1, k * 1.4) * (o.alpha ?? 1);
  X.translate(cx, cy); X.rotate((o.rot ?? -0.5) - (1 - k) * 0.5); X.scale(s, s);
  X.beginPath(); X.rect(-r * 2, -r * 2, r * 4, r * 4); X.arc(r * 0.42, -r * 0.12, r * 0.86, 0, 6.283); X.clip('evenodd');
  X.beginPath(); X.arc(0, 0, r, 0, 6.283); X.fillStyle = o.color || P.hi; X.fill();
  if (o.ring) { X.lineWidth = 3; X.strokeStyle = P.ink; X.stroke(); }
  X.restore();
}
/* نجمة صغيرة رباعية */
export function spark(ctx, x, y, r, k, col) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= k; X.translate(x, y); X.scale(k, k); X.fillStyle = col || P.hi; X.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.28 : r; X[i ? 'lineTo' : 'moveTo'](rr * Math.sin(a), -rr * Math.cos(a)); }
  X.closePath(); X.fill(); X.restore();
}
import { card, FAM } from './_lib.js';
/* كبسولة اسم. o: {fill,color,stroke,size,saw (يضيف ﷺ)} */
export function node(ctx, cx, cy, w, str, k, o = {}) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.3); X.translate(0, (1 - k) * 40);
  card(ctx, cx - w / 2, cy - 75, w, 150, { fill: o.fill || '#FFFFFF', r: 75, shadow: true, stroke: o.stroke, lw: 3 });
  const sz = o.size || 66, col = o.color || P.ink;
  if (o.saw) { ctx.text(X, str, cx + 50, cy + 4, { family: FAM, weight: 900, size: sz, color: col }); ctx.text(X, 'ﷺ', cx - 105, cy + 2, { family: FAM, weight: 700, size: 52, color: col }); }
  else ctx.text(X, str, cx, cy + 4, { family: FAM, weight: 900, size: sz, color: col });
  X.restore();
}
/* ختم مايل. o: {w,h,size,color,rot} k 0..1 */
export function stamp(ctx, cx, cy, str, k, o = {}) {
  const { X, P } = ctx; if (k <= 0) return; const w = o.w || 500, h = o.h || 200, col = o.color || P.acc;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.5); X.translate(cx, cy); X.rotate(o.rot ?? -0.12); const s = 1.18 - 0.18 * k; X.scale(s, s);
  X.fillStyle = P.bg; X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 22); X.fill();
  X.strokeStyle = col; X.lineWidth = 9; X.stroke();
  X.lineWidth = 3; X.beginPath(); X.roundRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 14); X.stroke();
  ctx.text(X, str, 0, 4, { family: FAM, weight: 900, size: o.size || 120, color: col });
  X.restore();
}
/* كرت عالم بكتاب مفتوح */
export function scholar(ctx, cx, y, name, k, o = {}) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.3); X.translate(0, (1 - k) * 50);
  const w = o.w || 420, h = 420; card(ctx, cx - w / 2, y, w, h, { fill: '#FFFFFF', r: 36, shadow: true });
  X.save(); X.translate(cx, y + 140); X.strokeStyle = P.ink; X.lineWidth = 4; X.lineJoin = 'round'; X.fillStyle = P.bg;
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(0, -38); X.quadraticCurveTo(d * 50, -58, d * 100, -46); X.lineTo(d * 100, 40); X.quadraticCurveTo(d * 50, 28, 0, 48); X.closePath(); X.fill(); X.stroke(); }
  X.strokeStyle = P.hi; X.lineWidth = 3; for (const d of [-1, 1]) for (const yy of [-20, 0, 20]) { X.beginPath(); X.moveTo(d * 22, yy - 6); X.lineTo(d * 80, yy - 12); X.stroke(); }
  X.restore();
  ctx.text(X, name, cx, y + 310, { family: FAM, weight: 900, size: o.size || 84, color: P.acc });
  X.restore();
}
