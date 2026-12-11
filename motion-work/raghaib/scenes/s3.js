import { bg, say } from './_lib.js';
import { scholar } from './_r.js';
// الإمام النووي رحمه الله ← «هذه الصلاة المبتدعة التي تُسمّى الرغائب»
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { at } = ctx; bg(ctx, t);
    say(ctx, t, 'l4', { y: 380, size: 90, weight: 900, maxWidth: 900, accent: [1, 2] });
    const w = ctx.wordTime('l4', 2).s;
    scholar(ctx, 540, 580, 'النووي', at(t, w - 0.15, w + 0.4, 'expoOut'), { w: 480, size: 96 });
    say(ctx, t, 'l5', { y: 1180, size: 80, weight: 900, maxWidth: 900, accent: [2, 5] });
  } });
