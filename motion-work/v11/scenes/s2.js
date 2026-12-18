import { paper, sayp, stain } from './_p.js';
// «فقال: اللهم اغفر لي ذنبي»
MOTION.scene({ id: 's2', draw(t, lt, ctx) {
  paper(ctx, t);
  sayp(ctx, t, 'l3', { y: 520, size: 70, weight: 700, color: ctx.P.mut });
  sayp(ctx, t, 'l4', { y: 760, size: 116, weight: 900, hl: [1] });
  stain(ctx, t, ['l2', 3], ['l7', 4], 3);
} });
