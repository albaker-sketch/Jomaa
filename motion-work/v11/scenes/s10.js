import { paper, sayp } from './_p.js';
import { life } from './_life.js';
// «لا تستسلم للشيطان / ولا تمل من التوبة» — الخط يرجع يطلع
MOTION.scene({ id: 's10', draw(t, lt, ctx) {
  paper(ctx, t);
  sayp(ctx, t, 'l23', { y: 460, size: 92, weight: 900, maxWidth: 960, accent: [1] });
  sayp(ctx, t, 'l24', { y: 680, size: 92, weight: 900, maxWidth: 960, hl: [3] });
  life(ctx, t);
} });
