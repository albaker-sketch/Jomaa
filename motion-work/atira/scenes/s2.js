import { bg, say } from './_lib.js';
import { node } from './_r.js';
// السند: أبو هريرة ﵁ ← النبي ﷺ
MOTION.scene({ id: 's2',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    say(ctx, t, 'l3', { y: 400, size: 88, weight: 900, maxWidth: 900, accent: [2, 3] });
    const kA = at(t, ctx.wordTime('l3', 2).s - 0.1, ctx.wordTime('l3', 3).s + 0.3, 'expoOut');
    node(ctx, 540, 1330, 680, 'أبو هريرة رضي الله عنه', kA, { stroke: P.hi, size: 62 });
    const sN = ctx.wordTime('l4', 1).s;
    ctx.drawPath(X, [[540, 1250], [540, 1010]], at(t, sN - 0.6, sN), { width: 5, color: P.acc });
    node(ctx, 540, 930, 520, 'النبي', at(t, sN - 0.1, sN + 0.4, 'expoOut'), { fill: P.acc, color: P.onAcc || P.bg, size: 78, saw: true });
    const wq = ctx.wordTime('l4', 6).s;
    say(ctx, t, 'l4', { from: 6, to: 6, y: 690, size: 90, weight: 900, color: P.mut });
  } });
