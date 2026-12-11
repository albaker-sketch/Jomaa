import { bg, say, frame } from './_lib.js';
import { scholar, stamp } from './_r.js';
// ابن القيم ← كلامه في إطار: «كل حديث في ذكر صوم رجب وصلاة بعض الليالي» ← ختم «كذب مفترى»
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s2 = ctx.lineSpan('l2').s, out = at(t, s2 - 0.3, s2 + 0.2, 'cubicIn');
    if (out < 1) { X.save(); X.globalAlpha = 1 - out;
      say(ctx, t, 'l1', { y: 400, size: 96, weight: 900, maxWidth: 900, accent: [1, 2] });
      scholar(ctx, 540, 600, 'ابن القيم', at(t, 0.3, 0.9, 'expoOut'), { w: 500, size: 96 });
      X.restore(); }
    if (t > s2 - 0.3) {
      frame(ctx, 100, 300, 880, 640, at(t, s2 - 0.3, s2 + 0.8, 'cubicOut'));
      say(ctx, t, 'l2', { y: 560, size: 84, weight: 900, maxWidth: 780, valign: 'center', accent: [4, 5, 6, 8] });
      say(ctx, t, 'l3', { from: 0, to: 0, y: 1080, size: 70, weight: 700, color: P.mut });
      const w = ctx.wordTime('l3', 1).s;
      stamp(ctx, 540, 1260, 'كذب مفترى', at(t, w - 0.08, w + 0.22, 'expoOut'), { w: 620, h: 190, size: 112, rot: -0.06 });
    }
  } });
