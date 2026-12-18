import { paper, sayp } from './_p.js';
import { life } from './_life.js';
// «فيا من أذنبت ثم تبت / ثم غلبتك نفسك فأذنبت مرة أخرى» — خط حياة بالقلم يطلع وينزل
MOTION.scene({ id: 's9', draw(t, lt, ctx) {
  paper(ctx, t);
  sayp(ctx, t, 'l21', { y: 420, size: 96, weight: 900, accent: [4] });
  sayp(ctx, t, 'l22', { y: 620, size: 78, weight: 900, maxWidth: 960, ring: [3] });
  life(ctx, t);
} });
