import { desk, sayF, map, envelope, routePt, SHAM, GOLD } from './_l.js';
// «فلما وصل الكتاب إلى الرجل أخذ يقرأ ويردد» — الظرف يمشي على الطريق من المدينة للشام وينفتح
MOTION.scene({ id: 's6', draw(t, lt, ctx) {
  const { X, P, at } = ctx; desk(ctx, t);
  sayF(ctx, t, 'l12', { y: 330, size: 74, weight: 900, maxWidth: 980, accent: [3] });
  sayF(ctx, t, 'l13', { y: 490, size: 92, weight: 900, accent: [1, 2] });
  map(ctx, t, 1);
  const s = ctx.lineSpan('l12').s, e = ctx.wordTime('l12', 4).s + 0.3, u = at(t, s, e, 'cubicInOut');
  const [x, y] = routePt(u), open = at(t, ctx.wordTime('l13', 1).s - 0.2, ctx.wordTime('l13', 1).s + 0.4);
  const ka = at(t, e - 0.1, e + 0.9);
  if (ka > 0 && ka < 1) { X.save(); X.globalAlpha *= 1 - ka; X.strokeStyle = GOLD; X.lineWidth = 4; X.beginPath(); X.arc(SHAM[0], SHAM[1], 40 + 120 * ka, 0, 6.283); X.stroke(); X.restore(); }
  envelope(ctx, x, y - 70, 0.8 + 0.25 * open, 1, open);
} });
