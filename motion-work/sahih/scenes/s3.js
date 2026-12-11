import { bg, say, frame, mark, orn, FAM } from './_lib.js';
// «فعليكم أيها المسلمون بسُنّة رسولكم ﷺ» داخل إطار ✓ ← «تفلحوا وتسعدوا» ← الختام
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const e = ctx.lineSpan('l11').e, outro = at(t, e + 0.6, e + 1.3, 'expoInOut');
    X.save(); X.globalAlpha = 1 - outro;
    say(ctx, t, 'l9', { y: 400, size: 88, weight: 900, maxWidth: 900, accent: [2] });
    const s10 = ctx.lineSpan('l10').s;
    frame(ctx, 110, 560, 860, 380, at(t, s10 - 0.4, s10 + 0.8, 'cubicOut'));
    say(ctx, t, 'l10', { y: 760, size: 96, weight: 900, maxWidth: 780, accent: [0] });
    mark(ctx, 540, 1000, 46, at(t, ctx.wordTime('l10', 0).s + 0.2, ctx.wordTime('l10', 0).s + 0.7), true);
    say(ctx, t, 'l11', { y: 1210, size: 100, weight: 900, maxWidth: 820, accent: [0, 1] });
    orn(ctx, 540, 1400, at(t, ctx.wordTime('l11', 1).s, ctx.wordTime('l11', 1).s + 1.0), { scale: 1.1 });
    X.restore();
    if (outro > 0) {
      const lg = ctx.img('logo'), k = outro;
      if (lg) { const w = 520, h = w * lg.height / lg.width; X.save(); X.globalAlpha = k; X.translate(540, 740); const sc = 0.94 + 0.06 * k; X.scale(sc, sc); X.drawImage(lg, -w / 2, -h / 2, w, h); X.restore(); }
      const s2 = e + 1.1;
      ctx.text(X, 'تابعني لتتعلم المزيد', 540, 1180 + (1 - at(t, s2, s2 + 0.4, 'expoOut')) * 40, { family: FAM, weight: 900, size: 84, color: P.ink, alpha: at(t, s2, s2 + 0.4) });
      ctx.text(X, '@aj_albaker', 540, 1290, { family: FAM, weight: 700, size: 60, color: P.acc, alpha: at(t, s2 + 0.2, s2 + 0.6), dir: 'ltr' });
      ctx.text(X, 'شاركني تعليقك', 540, 1400, { family: FAM, weight: 700, size: 54, color: P.mut, alpha: at(t, s2 + 0.4, s2 + 0.8) });
    }
  } });
