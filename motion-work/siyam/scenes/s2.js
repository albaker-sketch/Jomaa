import { bg, say, card, mark, FAM } from './_lib.js';
import { stamp } from './_r.js';
// ختم «بدعة محدثة» ← «لم يرد… حديث صحيح» = كرت «حديث صحيح» عليه ✗
MOTION.scene({ id: 's2',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s = ctx.lineSpan('l2').s;
    stamp(ctx, 540, 460, 'بدعة محدثة', at(t, ctx.wordTime('l2', 1).s - 0.1, ctx.wordTime('l2', 1).s + 0.2, 'expoOut'), { w: 640, h: 190, size: 112, rot: -0.05 });
    say(ctx, t, 'l2', { from: 2, to: 6, y: 790, size: 82, weight: 900, maxWidth: 900, accent: [6] });
    const wh = ctx.wordTime('l2', 7).s, kh = at(t, wh - 0.15, wh + 0.35, 'expoOut');
    if (kh > 0) { X.save(); X.globalAlpha = kh; X.translate(0, (1 - kh) * 40);
      card(ctx, 200, 1000, 680, 260, { fill: '#FFFFFF', r: 36, shadow: true, stroke: P.hi, lw: 3 }); X.restore();
      ctx.text(X, 'حديث صحيح', 600, 1130 + (1 - kh) * 40, { family: FAM, weight: 900, size: 92, color: P.ink, alpha: kh }); }
    const wx = ctx.wordTime('l2', 8).e;
    mark(ctx, 300, 1130, 60, at(t, wx - 0.1, wx + 0.4), false);
  } });
