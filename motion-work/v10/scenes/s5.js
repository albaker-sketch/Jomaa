import { sky, sayc, ruqaa, rings, acc } from './_sky.js';
// نهار: «يا الله» بالرقعة كبيرة + «ما أعظم هذا النداء»
MOTION.scene({ id: 's5',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    const s = ctx.wordTime('l6', 0).s;
    rings(ctx, 540, 720, t, ctx.wordTime('l6', 1).s, { n: 3, life: 2.2, r0: 170, r1: 330, color: acc(t), alpha: 0.35 });
    ruqaa(ctx, t, 'يا الله', 540, 720, s, { size: 230, dur: 0.9 });
    sayc(ctx, t, 'l7', { y: 1090, size: 96, weight: 900, maxWidth: 900, accent: [1] });
  } });
