import { bg, frame, FAM } from './_lib.js';
import { crescent } from './_r.js';
// نص الدعاء داخل إطار، كلمة تصحى بوقتها ← طريق الأشهر: رجب ← شعبان ← رمضان
export function months(ctx, t, ks) {
  const { X, P, at } = ctx, xs = [830, 540, 250], names = ['رجب', 'شعبان', 'رمضان'], y = 1270;
  for (let i = 0; i < 2; i++) {
    const k = at(ks[i + 1], 0, 0.6);
    X.save(); X.setLineDash([10, 10]); ctx.drawPath(X, [[xs[i] - 105, y], [xs[i + 1] + 105, y]], k, { width: 4, color: P.hi }); X.restore();
  }
  for (let i = 0; i < 3; i++) {
    const k = ks[i]; if (k <= 0) continue; const last = i === 2;
    X.save(); X.globalAlpha *= Math.min(1, k * 1.4); const s = 0.94 + 0.06 * k; X.translate(xs[i], y); X.scale(s, s);
    X.beginPath(); X.arc(0, 0, 92, 0, 6.283); X.fillStyle = last ? P.acc : '#FFFFFF'; X.fill();
    X.lineWidth = 3; X.strokeStyle = last ? P.acc : P.hi; X.stroke(); X.restore();
    crescent(ctx, xs[i], y - 6, 46, k, { color: last ? P.bg : P.hi });
    ctx.text(X, names[i], xs[i], y + 160, { family: FAM, weight: 900, size: 62, color: last ? P.acc : P.ink, alpha: k });
  }
}
// كشف بالقراءة: الجملة باهتة وكل كلمة تصحى بوقتها (نفس فكرة scrollReveal بوزن خط ثابت)
const LC = {};
export function reveal(ctx, t, id, y, size, acc) {
  const { X, P, at } = ctx, ws = ctx.wordsOf(id), span = ctx.lineSpan(id);
  const L = LC[id] || (LC[id] = ctx.text.layout(X, span.text, { family: FAM, weight: 900, size, maxWidth: 760, lineHeight: 1.45 }));
  const intro = at(t, span.s - 0.6, span.s - 0.1, 'cubicOut'); if (intro <= 0) return;
  ctx.text.drawLayout(X, L, 540, y - (L.lines.length - 1) * L.lh / 2, { align: 'center', perWord: i => {
    const k = at(t, ws[i].s - 0.08, ws[i].s + 0.32, 'cubicOut');
    return { alpha: intro * (0.16 + 0.84 * k), dy: (1 - k) * 8, color: acc.includes(i) && k > 0.5 ? P.acc : P.ink };
  } });
}
MOTION.scene({ id: 's4',
  draw(t, lt, ctx) {
    const { X, P, at, FX } = ctx; bg(ctx, t);
    const s7 = ctx.lineSpan('l7').s;
    frame(ctx, 100, 420, 880, 560, at(t, s7 - 0.4, s7 + 0.9, 'cubicOut'));
    reveal(ctx, t, 'l7', 660, 84, [4, 5]);
    reveal(ctx, t, 'l8', 900, 92, [1]);
    const wt = (l, i) => ctx.wordTime(l, i).s;
    months(ctx, t, [at(t, wt('l7', 4) - 0.1, wt('l7', 4) + 0.4, 'expoOut'), at(t, wt('l7', 5) - 0.1, wt('l7', 5) + 0.4, 'expoOut'), at(t, wt('l8', 1) - 0.1, wt('l8', 1) + 0.4, 'expoOut')]);
  } });
