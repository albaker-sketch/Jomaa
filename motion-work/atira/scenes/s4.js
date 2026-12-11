import { bg, say, orn } from './_lib.js';
import { scholar } from './_r.js';
// أبو داود رحمه الله يعلّق على الحديث ← «قال بعضهم»
MOTION.scene({ id: 's4',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    say(ctx, t, 'l7', { to: 4, y: 400, size: 92, weight: 900, maxWidth: 900, accent: [1, 2] });
    const wa = ctx.wordTime('l7', 2).s;
    scholar(ctx, 540, 580, 'أبو داود', at(t, wa - 0.15, wa + 0.4, 'expoOut'), { w: 480, size: 92 });
    say(ctx, t, 'l7', { from: 5, y: 1150, size: 70, weight: 700, maxWidth: 900, color: P.ink });
    const s8 = ctx.lineSpan('l8').s;
    // «قال بعضهم» بين علامتي تنصيص
    const k = at(t, s8 - 0.1, s8 + 0.4, 'expoOut');
    say(ctx, t, 'l8', { y: 1320, size: 96, weight: 900, color: P.acc });
  } });
