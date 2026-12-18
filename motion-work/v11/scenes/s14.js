import { paper, sayp, check, outro, FAM } from './_p.js';
// قائمة بالقلم: صادقًا ✓ / نادمًا على معصيتك ✓ / غير عازم على العودة إليها ✓ ← الختام
MOTION.scene({ id: 's14', draw(t, lt, ctx) {
  const { X, P, at } = ctx; paper(ctx, t);
  const e = ctx.lineSpan('l33').e, ko = at(t, e + 0.6, e + 1.3, 'expoInOut');
  X.save(); X.globalAlpha *= 1 - ko;
  const box = (y, s) => { const k = at(t, s - 0.3, s + 0.2, 'backOut'); if (k <= 0) return;
    X.save(); X.globalAlpha *= Math.min(1, k); X.strokeStyle = P.ink; X.lineWidth = 5; X.beginPath(); X.roundRect(830, y - 92, 96, 96, 16); X.stroke(); X.restore(); };
  const a = ctx.lineSpan('l32').s;
  box(560, a + 0.15); check(ctx, 878, 515, 80, at(t, a + 0.3, a + 0.8));
  const k0 = at(t, a + 0.05, a + 0.45, 'expoOut');
  ctx.text(X, 'صادقًا في توبتك', 790, 545, { family: FAM, weight: 900, size: 80, color: P.ink, align: 'right', alpha: k0 });
  box(800, a); check(ctx, 878, 755, 80, at(t, ctx.wordTime('l32', 2).s, ctx.wordTime('l32', 2).s + 0.5));
  sayp(ctx, t, 'l32', { x: 790, y: 785, size: 80, weight: 900, align: 'right', maxWidth: 720, hl: [0] });
  const b = ctx.lineSpan('l33').s;
  box(1040, b); check(ctx, 878, 995, 80, at(t, ctx.wordTime('l33', 4).s, ctx.wordTime('l33', 4).s + 0.5));
  sayp(ctx, t, 'l33', { x: 790, y: 1025, size: 70, weight: 900, align: 'right', maxWidth: 720, hl: [1] });
  X.restore();
  outro(ctx, t, e);
} });
