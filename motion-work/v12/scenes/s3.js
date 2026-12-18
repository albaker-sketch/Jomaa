import { desk, sayF, scroll, quill, PINK } from './_l.js';
// «فدعا عمر كاتبه وأمره أن يكتب إليه / وضمّن رسالته قول الله تعالى» — رقّ ينفتح وريشة تكتب
MOTION.scene({ id: 's3', draw(t, lt, ctx) {
  const { X, P, at } = ctx; desk(ctx, t);
  sayF(ctx, t, 'l5', { y: 310, size: 64, weight: 900, maxWidth: 1000, accent: [1, 2] });
  sayF(ctx, t, 'l6', { y: 470, size: 72, weight: 900, maxWidth: 1000, accent: [1] });
  const s0 = ctx.wordTime('l5', 2).s, k = at(t, s0 - 0.2, s0 + 1.0, 'cubicOut');
  scroll(ctx, 540, 1110, 720, 700, k);
  if (k >= 1) {
    const s1 = ctx.wordTime('l5', 5).s, e1 = ctx.lineSpan('l6').e, rows = 6; let tip = null;
    for (let r = 0; r < rows; r++) {
      const a = s1 + (e1 - s1) * r / rows, b = s1 + (e1 - s1) * (r + 1) / rows, kr = at(t, a, b); if (kr <= 0) break;
      const y = 870 + r * 90, xr = 820, xl = 260 + (r === rows - 1 ? 220 : 0), x = xr - (xr - xl) * kr, pts = [];
      for (let xx = xr; xx >= x; xx -= 8) pts.push([xx, y + 6 * Math.sin(xx / 9 + r) + 3 * Math.sin(xx / 3.7)]);
      if (pts.length > 1) ctx.drawPath(X, pts, 1, { width: 4, color: 'rgba(42,31,24,0.75)' });
      tip = [x, y];
    }
    if (tip) quill(ctx, tip[0], tip[1] - 4, 1);
  }
} });
