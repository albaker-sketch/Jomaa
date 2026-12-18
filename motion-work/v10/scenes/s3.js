import { sky, sayc, ruqaa, sins, acc } from './_sky.js';
// «يا عبادي» بالرقعة ← «إنكم تخطئون» ← «بالليل» والسماء ليل ← «والنهار» تنقلب نهار. الذنوب نقاط تتجمع تحت
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    ruqaa(ctx, t, 'يا', 760, 470, ctx.wordTime('l3', 0).s, { size: 190, dur: 0.35 });
    ruqaa(ctx, t, 'عبادي', 430, 470, ctx.wordTime('l3', 1).s, { size: 190, dur: 0.6 });
    sayc(ctx, t, 'l4', { from: 0, to: 1, y: 790, size: 100, weight: 900, accent: [1] });
    sayc(ctx, t, 'l4', { from: 2, to: 3, y: 990, size: 124, weight: 900, accent: [2, 3] });
    sins(ctx, t);
  } });
