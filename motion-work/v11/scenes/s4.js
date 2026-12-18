import { paper, sayp, pill, stain } from './_p.js';
// المرة الثانية: «ثم عاد العبد فأذنب / فعاد إلى ربه يستغفره / فغفر له الله»
MOTION.scene({ id: 's4', draw(t, lt, ctx) {
  paper(ctx, t);
  pill(ctx, t, 'المرة الثانية', 320, ctx.lineSpan('l9').s - 0.2, { fill: ctx.P.clay });
  sayp(ctx, t, 'l9', { y: 520, size: 96, weight: 900, ring: [3] });
  sayp(ctx, t, 'l10', { y: 700, size: 84, weight: 900, maxWidth: 960, hl: [3] });
  sayp(ctx, t, 'l11', { y: 890, size: 104, weight: 900, accent: [0] });
  stain(ctx, t, ['l9', 3], ['l11', 0], 11, 1170);
} });
