import { paper, sayp, pill, stain } from './_p.js';
// المرة الثالثة: «ثم عاد فأذنب / ثم عاد إلى الله يستغفره»
MOTION.scene({ id: 's5', draw(t, lt, ctx) {
  paper(ctx, t);
  pill(ctx, t, 'المرة الثالثة', 320, ctx.lineSpan('l12').s - 0.2, { fill: ctx.P.clay });
  sayp(ctx, t, 'l12', { y: 540, size: 104, weight: 900, ring: [2] });
  sayp(ctx, t, 'l13', { y: 730, size: 82, weight: 900, maxWidth: 960, hl: [4] });
  stain(ctx, t, ['l12', 2], ['l13', 4], 23, 1150);
} });
