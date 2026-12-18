// فقاعة وسوسة الشيطان: متقطعة ترتجف، تنشطب مع «بل» وتصغر فوق
export function bubble(ctx, t, draw) {
  const { X, P, at } = ctx, s0 = ctx.wordTime('l26', 0).s, k = at(t, s0 - 0.5, s0, 'expoOut'); if (k <= 0) return;
  const sB = ctx.wordTime('l28', 0).s, kx = at(t, sB - 0.25, sB + 0.25, 'cubicOut'), ks = at(t, sB + 0.35, sB + 1.0, 'cubicInOut');
  const sc = (0.9 + 0.1 * k) * (1 - 0.45 * ks), cy = 760 - 420 * ks, jx = Math.sin(t * 23) * 2.2 * (1 - ks), jy = Math.cos(t * 19) * 2.2 * (1 - ks);
  X.save(); X.globalAlpha *= k; X.translate(540 + jx, cy + jy); X.scale(sc, sc);
  X.fillStyle = 'rgba(140,128,104,0.08)'; X.strokeStyle = P.mut; X.lineWidth = 4; X.setLineDash([16, 12]);
  X.beginPath(); X.roundRect(-410, -220, 820, 400, 60); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-250, 180); X.lineTo(-330, 270); X.lineTo(-170, 180); X.stroke(); X.setLineDash([]);
  draw(ks);
  if (kx > 0) {
    ctx.drawPath(X, [[380, -190], [-380, 150]], kx, { width: 12, color: P.clay });
    ctx.drawPath(X, [[-380, -190], [380, 150]], at(t, sB, sB + 0.4, 'cubicOut'), { width: 12, color: P.clay });
  }
  X.restore();
}
