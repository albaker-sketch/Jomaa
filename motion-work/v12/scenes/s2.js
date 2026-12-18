import { desk, sayF, cup } from './_l.js';
// «كان يعرفه فسأل عنه / فأُخبر أن الرجل قد ابتلي بشرب الخمر» — كأس بخط أحمر
MOTION.scene({ id: 's2', draw(t, lt, ctx) {
  const { P, at } = ctx; desk(ctx, t);
  sayF(ctx, t, 'l3', { y: 360, size: 64, weight: 700, maxWidth: 980, color: P.mut, accent: [5, 6], accentColor: P.ink });
  sayF(ctx, t, 'l4', { y: 530, size: 80, weight: 900, maxWidth: 940, accent: [5, 6, 7], accentColor: P.clay });
  const s = ctx.wordTime('l4', 6).s; cup(ctx, 540, 1060, at(t, s, s + 0.6, 'backOut'));
} });
