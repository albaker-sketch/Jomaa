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
