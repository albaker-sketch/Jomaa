import { paper, sayp } from './_p.js';
import { bubble } from './_bub.js';
// «وإياك إياك أن يقول لك الشيطان» + فقاعة وسوسة: «إلى متى تتوب ثم تعود / أما تستحي من الله»
MOTION.scene({ id: 's11', draw(t, lt, ctx) {
  const { P } = ctx; paper(ctx, t);
  sayp(ctx, t, 'l25', { y: 360, size: 76, weight: 900, maxWidth: 960, accent: [0, 1], ring: [5] });
  bubble(ctx, t, () => {
    sayp(ctx, t, 'l26', { x: 0, y: -60, size: 78, weight: 700, color: P.mut, maxWidth: 740 });
    sayp(ctx, t, 'l27', { x: 0, y: 80, size: 78, weight: 700, color: P.mut, maxWidth: 740 });
  });
} });
