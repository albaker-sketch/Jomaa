import { paper, sayp, stain } from './_p.js';
// «فقال تبارك وتعالى: أذنب عبدي ذنبًا فعلم أن له ربًا يغفر الذنب ويأخذ بالذنب» — الممحاة تمسح البقعة مع «يغفر الذنب»
MOTION.scene({ id: 's3', draw(t, lt, ctx) {
  paper(ctx, t);
  sayp(ctx, t, 'l5', { y: 330, size: 64, weight: 700, color: ctx.P.mut });
  sayp(ctx, t, 'l6', { y: 500, size: 96, weight: 900, ring: [2] });
  sayp(ctx, t, 'l7', { y: 680, size: 78, weight: 900, maxWidth: 960, hl: [3, 4] });
  sayp(ctx, t, 'l8', { y: 860, size: 80, weight: 800, color: ctx.P.mut });
  stain(ctx, t, ['l2', 3], ['l7', 4], 3);
} });
