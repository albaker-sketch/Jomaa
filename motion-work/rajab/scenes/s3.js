import { bg, say, card, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// «رُوي عن أنس ﵁ أن النبي ﷺ» = سلسلة تنبني من تحت لفوق بخط متقطع ← «إذا دخل رجب» = الهلال يطلع
function node(ctx, cx, cy, w, str, k, o = {}) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= k; X.translate(0, (1 - k) * 40);
  card(ctx, cx - w / 2, cy - 75, w, 150, { fill: o.fill || '#FFFFFF', r: 75, shadow: true, stroke: o.stroke, lw: 3 });
  if (o.saw) { ctx.text(X, str, cx + 50, cy + 4, { family: FAM, weight: 900, size: o.size || 66, color: o.color || P.ink }); ctx.text(X, 'ﷺ', cx - 105, cy + 2, { family: FAM, weight: 700, size: 52, color: o.color || P.ink }); X.restore(); return; }
  ctx.text(X, str, cx, cy + 4, { family: FAM, weight: 900, size: o.size || 66, color: o.color || P.ink });
  X.restore();
}
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s6 = ctx.lineSpan('l6').s, sw = at(t, s6 - 0.3, s6 + 0.2, 'cubicIn');
    if (sw < 1) {
      X.save(); X.globalAlpha = 1 - sw; X.translate(0, -sw * 40);
      say(ctx, t, 'l4', { y: 420, size: 86, weight: 900, maxWidth: 900, accent: [4] });
      const kA = at(t, ctx.wordTime('l4', 4).s - 0.1, ctx.wordTime('l4', 4).s + 0.4, 'expoOut');
      node(ctx, 540, 1300, 640, 'أنس رضي الله عنه', kA, { stroke: P.hi });
      const sN = ctx.wordTime('l5', 1).s;
      X.save(); X.setLineDash([14, 12]); ctx.drawPath(X, [[540, 1220], [540, 930]], at(t, sN - 0.6, sN), { width: 5, color: P.mut }); X.restore();
      const kN = at(t, sN - 0.1, sN + 0.4, 'expoOut');
      node(ctx, 540, 850, 520, 'النبي', kN, { fill: P.acc, color: P.onAcc || P.bg, size: 78, saw: true });
      // سهم «رُوي» صغير على الخط
      const kr = at(t, sN, sN + 0.3);
      ctx.text(X, 'رُوي', 640, 1085, { family: FAM, weight: 700, size: 44, color: P.mut, alpha: kr, align: 'left' });
      X.restore();
    }
    if (t > s6 - 0.2) {
      say(ctx, t, 'l6', { y: 520, size: 100, weight: 900, maxWidth: 900, accent: [4] });
      const w4 = ctx.wordTime('l6', 3).s, k = at(t, w4 - 0.15, w4 + 0.8, 'expoOut');
      // الهلال يطلع من تحت خط الأفق
      X.save(); X.beginPath(); X.rect(0, 0, 1080, 1320); X.clip();
      crescent(ctx, 540, 1320 - 330 * k, 150, k, { color: P.hi, rot: -0.5 });
      X.restore();
      ctx.drawPath(X, [[180, 1320], [900, 1320]], at(t, s6, s6 + 0.6), { width: 4, color: P.ink });
      const w5 = ctx.wordTime('l6', 4).s;
      spark(ctx, 760, 900, 22, at(t, w5, w5 + 0.4, 'expoOut')); spark(ctx, 330, 980, 16, at(t, w5 + 0.15, w5 + 0.55, 'expoOut'));
    }
  } });
