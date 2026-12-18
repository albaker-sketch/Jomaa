import { desk, sayF, person, envelope, GOLD } from './_l.js';
// «ثم طلب عمر ممن حوله أن يدعو الله لأخيهم / أن يُقبل بقلبه عليه وأن يتوب الله عليه» — حلقة ناس ودعاء يطلع
MOTION.scene({ id: 's5', draw(t, lt, ctx) {
  const { X, P, at } = ctx; desk(ctx, t);
  sayF(ctx, t, 'l10', { y: 300, size: 66, weight: 900, maxWidth: 980, accent: [6, 8] });
  sayF(ctx, t, 'l11', { y: 570, size: 72, weight: 900, maxWidth: 980, accent: [5] });
  const cx = 540, cy = 1150, sP = ctx.wordTime('l10', 3).s, sD = ctx.wordTime('l10', 6).s;
  envelope(ctx, cx, cy, 0.9, at(t, ctx.lineSpan('l10').s, ctx.lineSpan('l10').s + 0.5, 'backOut'));
  for (let i = 0; i < 12; i++) {
    const a = Math.PI / 2 + i * Math.PI * 2 / 12, x = cx + 290 * Math.cos(a), y = cy + 190 * Math.sin(a);
    person(ctx, x, y, at(t, sP + i * 0.04, sP + i * 0.04 + 0.4, 'backOut'), P.mut, 0.9);
    if (t > sD) for (let j = 0; j < 3; j++) { const u = ((t - sD) * 0.45 + j / 3 + i * 0.13) % 1; X.save(); X.globalAlpha *= (1 - u) * at(t, sD, sD + 0.6) * 0.8; X.fillStyle = GOLD; X.beginPath(); X.arc(x, y - 60 - u * 300, 5, 0, 6.283); X.fill(); X.restore(); }
  }
} });
