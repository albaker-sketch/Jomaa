import { paper, sayp } from './_p.js';
import { mark } from './_lib.js';
// «وتاب في كل مرة توبة صادقة / قبلت توبته» + ختم قبول
MOTION.scene({ id: 's8', draw(t, lt, ctx) {
  const { at } = ctx; paper(ctx, t);
  sayp(ctx, t, 'l19', { y: 470, size: 94, weight: 900, maxWidth: 900, hl: [4, 5] });
  sayp(ctx, t, 'l20', { y: 820, size: 140, weight: 900, accent: [0] });
  const s = ctx.wordTime('l20', 1).s; mark(ctx, 540, 1150, 110, at(t, s, s + 0.9), true);
} });
