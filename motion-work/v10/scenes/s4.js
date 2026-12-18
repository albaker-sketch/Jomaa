import { sky, sayc, sins } from './_sky.js';
// ليل هادئ: «وأنا أغفر الذنوب جميعاً» — النقاط تطير نجوم ضوء ← «فاستغفروني أغفر لكم» والفجر يطلع
MOTION.scene({ id: 's4',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    sayc(ctx, t, 'l5', { from: 0, to: 3, y: 520, size: 82, weight: 900, maxWidth: 900, accent: [1, 3] });
    sayc(ctx, t, 'l5', { from: 4, to: 4, y: 830, size: 136, weight: 900, accent: [4] });
    sayc(ctx, t, 'l5', { from: 5, to: 6, y: 1020, size: 112, weight: 900, accent: [5] });
    sins(ctx, t);
  } });
