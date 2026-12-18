import { paper, sayp, ruqaa, check } from './_p.js';
// «فقال الله تبارك وتعالى: اعمل ما شئت فقد غفرت لك» بالرقعة + صح أخضر كبير على صفحة نظيفة
MOTION.scene({ id: 's6', draw(t, lt, ctx) {
  const { X, P, at } = ctx; paper(ctx, t);
  sayp(ctx, t, 'l14', { y: 380, size: 70, weight: 700, color: P.mut });
  const a = ctx.lineSpan('l15'), b = ctx.lineSpan('l16');
  ruqaa(ctx, t, 'اعمل ما شِئت', 540, 680, a.s, { size: 160, dur: a.e - a.s });
  ruqaa(ctx, t, 'فقد غفرت لك', 540, 920, b.s, { size: 160, dur: b.e - b.s });
  const s = ctx.wordTime('l16', 2).s, k = at(t, s + 0.1, s + 0.8, 'cubicOut');
  if (k > 0) { X.save(); X.globalAlpha *= Math.min(1, k * 2); X.strokeStyle = P.acc; X.lineWidth = 6; X.beginPath(); X.arc(540, 1200, 120 * at(k, 0, 0.5, 'backOut'), 0, 6.283); X.stroke(); X.restore(); }
  check(ctx, 540, 1200, 150, at(t, s + 0.4, s + 1.0, 'cubicOut'));
} });
