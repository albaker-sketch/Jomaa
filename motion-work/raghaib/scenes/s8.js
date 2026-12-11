import { bg, say, mark, orn, FAM } from './_lib.js';
// خط زمن: «ظهرت بعد الأربعمئة من الهجرة» ← «لا يعرفها المتقدّمون» ← الختام
MOTION.scene({ id: 's8',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const e = ctx.lineSpan('l19').e, outro = at(t, e + 0.6, e + 1.3, 'expoInOut');
    X.save(); X.globalAlpha = 1 - outro;
    say(ctx, t, 'l17', { y: 380, size: 86, weight: 900, maxWidth: 900, accent: [2, 4] });
    const s = ctx.lineSpan('l17').s, y = 900;
    ctx.drawPath(X, [[960, y], [120, y]], at(t, s + 0.2, s + 1.4, 'cubicOut'), { width: 6, color: P.ink });
    const w4 = ctx.wordTime('l17', 4).s, k4 = at(t, w4 - 0.1, w4 + 0.4, 'expoOut'), mx = 470;
    if (k4 > 0) { X.save(); X.globalAlpha *= k4; X.fillStyle = P.ink; X.fillRect(mx - 4, y - 50 * k4, 8, 100 * k4); X.restore();
      ctx.text(X, '400 هـ', mx, y - 90, { family: FAM, weight: 900, size: 72, color: P.ink, alpha: k4 }); }
    // ظهورها: نقطة عنابية بعد الـ400
    const k5 = at(t, w4 + 0.6, w4 + 1.0, 'expoOut');
    if (k5 > 0) { X.save(); X.globalAlpha *= k5; X.fillStyle = P.acc; X.beginPath(); X.arc(300, y, 30 * k5, 0, 6.283); X.fill(); X.restore();
      ctx.text(X, 'ظهرت', 300, y + 90, { family: FAM, weight: 900, size: 56, color: P.acc, alpha: k5 }); }
    // المتقدّمون: قبل الـ400 ولا يعرفونها
    const wq = ctx.wordTime('l18', 3).s, kq = at(t, wq - 0.1, wq + 0.4, 'expoOut');
    if (kq > 0) { X.save(); X.globalAlpha *= kq * 0.18; X.fillStyle = P.ink; X.beginPath(); X.roundRect(mx + 20, y - 60, 960 - mx - 20, 120, 20); X.fill(); X.restore();
      ctx.text(X, 'المتقدّمون', 715, y + 110, { family: FAM, weight: 900, size: 60, color: P.ink, alpha: kq }); }
    mark(ctx, 715, y, 34, at(t, ctx.wordTime('l18', 1).s + 0.6, ctx.wordTime('l18', 1).s + 1.1), false);
    say(ctx, t, 'l18', { y: 1180, size: 74, weight: 900, maxWidth: 980, accent: [3] });
    say(ctx, t, 'l19', { y: 1310, size: 74, weight: 900, maxWidth: 900 });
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
