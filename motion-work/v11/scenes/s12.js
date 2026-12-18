import { paper, sayp } from './_p.js';
import { bubble } from './_bub.js';
// «بل استحِ من الله وتب إليه» — الوسوسة تنشطب وتصغر فوق ← «وجاهد نفسك ولا تكن ضعيفًا»
MOTION.scene({ id: 's12', draw(t, lt, ctx) {
  const { P } = ctx; paper(ctx, t);
  bubble(ctx, t, (ks) => {
    sayp(ctx, t, 'l26', { x: 0, y: -60, size: 78, weight: 700, color: P.mut, maxWidth: 740 });
    sayp(ctx, t, 'l27', { x: 0, y: 80, size: 78, weight: 700, color: P.mut, maxWidth: 740 });
  });
  sayp(ctx, t, 'l28', { y: 1000, size: 72, weight: 900, maxWidth: 980, accent: [0], hl: [4] });
  sayp(ctx, t, 'l29', { y: 1200, size: 72, weight: 900, maxWidth: 980, accent: [0, 1] });
} });
