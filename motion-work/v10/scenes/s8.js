import { sky, sayc, mut, acc, outroDraw } from './_sky.js';
import { orn } from './_lib.js';
// شروق: «ومع ذلك يدعونا إلى استغفاره ويعدنا بمغفرته» والشمس تطلع ← الختام على النهار
MOTION.scene({ id: 's8',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    const e = ctx.lineSpan('l13').e, outro = at(t, e + 0.6, e + 1.3, 'expoInOut');
    X.save(); X.globalAlpha *= 1 - outro;
    sayc(ctx, t, 'l12', { from: 0, to: 1, y: 470, size: 84, weight: 800, color: mut(t) });
    sayc(ctx, t, 'l12', { from: 2, to: 4, y: 660, size: 90, weight: 900, maxWidth: 960, accent: [4] });
    sayc(ctx, t, 'l13', { y: 890, size: 112, weight: 900, accent: [1] });
    orn(ctx, 540, 1070, at(t, ctx.wordTime('l13', 1).s, ctx.wordTime('l13', 1).s + 1.0), { scale: 1.1 });
    X.restore();
    outroDraw(ctx, t, e);
  } });
