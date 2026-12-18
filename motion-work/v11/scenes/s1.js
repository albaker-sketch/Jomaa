import { paper, sayp, pill, stain } from './_p.js';
// «حدثنا رسول الله ﷺ عن عبدٍ أذنب ذنبًا» — بقعة حبر على الصفحة
MOTION.scene({ id: 's1', draw(t, lt, ctx) {
  paper(ctx, t);
  pill(ctx, t, 'حديث شريف', 330, 0.1);
  sayp(ctx, t, 'l1', { y: 580, size: 92, weight: 900, accent: [3] });
  sayp(ctx, t, 'l2', { y: 790, size: 104, weight: 900, ring: [3] });
  stain(ctx, t, ['l2', 3], ['l7', 4], 3);
} });
