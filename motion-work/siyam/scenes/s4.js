import { bg, say, mark, orn, FAM } from './_lib.js';
// «ما رجب؟» ← كفّتين: الجاهلية تعظّمه / الإسلام تركه ← الختام
function side(ctx, cx, y, title, k, hot) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.3); X.translate(0, (1 - k) * 40);
  X.beginPath(); X.roundRect(cx - 180, y, 360, 450, 36); X.fillStyle = '#FFFFFF'; X.fill(); X.lineWidth = 3; X.strokeStyle = P.hi; X.stroke();
  X.beginPath(); X.roundRect(cx - 180, y, 360, 110, [36, 36, 0, 0]); X.fillStyle = hot ? P.ink : P.acc; X.fill();
  ctx.text(X, title, cx, y + 60, { family: FAM, weight: 900, size: 58, color: P.bg });
  X.restore();
}
MOTION.scene({ id: 's4',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const e = ctx.lineSpan('l8').e, outro = at(t, e + 0.6, e + 1.3, 'expoInOut');
    X.save(); X.globalAlpha = 1 - outro;
    const s7 = ctx.lineSpan('l7').s, up = at(t, s7 - 0.3, s7 + 0.3, 'expoInOut');
    // «ما رجب؟» كبيرة بالنص ثم تطلع فوق
    const kq = at(t, ctx.wordTime('l6', 1).s - 0.1, ctx.wordTime('l6', 1).s + 0.35, 'expoOut');
    say(ctx, t, 'l6', { from: 0, to: 0, y: 560 - 200 * up, size: 70, weight: 700, color: P.mut });
    if (kq > 0) ctx.text(X, 'ما رجب؟', 540, 800 - 330 * up, { family: FAM, weight: 900, size: 200 - 90 * up, color: P.acc, alpha: kq });
    // الكفّتان
    const kj = at(t, ctx.wordTime('l7', 4).s - 0.1, ctx.wordTime('l7', 4).s + 0.4, 'expoOut'), ki = at(t, ctx.wordTime('l8', 2).s - 0.1, ctx.wordTime('l8', 2).s + 0.4, 'expoOut');
    side(ctx, 740, 720, 'الجاهلية', kj, true);
    side(ctx, 330, 720, 'الإسلام', ki, false);
    const kt = at(t, ctx.wordTime('l7', 3).s - 0.1, ctx.wordTime('l7', 3).s + 0.4, 'expoOut');
    if (kj > 0) { ctx.text(X, 'رجب', 740, 960, { family: FAM, weight: 900, size: 110, color: P.ink, alpha: kj });
      ctx.text(X, 'يُعظَّم', 740, 1100, { family: FAM, weight: 900, size: 64, color: P.acc, alpha: kt * kj }); }
    if (ki > 0) { const kx = at(t, ctx.wordTime('l8', 3).s - 0.05, ctx.wordTime('l8', 3).s + 0.4);
      ctx.text(X, 'رجب', 330, 960, { family: FAM, weight: 900, size: 110, color: P.ink, alpha: ki * (1 - 0.6 * kx) });
      ctx.drawPath(X, [[420, 920], [240, 1000]], kx, { width: 10, color: P.acc });
      ctx.text(X, 'تُرك', 330, 1100, { family: FAM, weight: 900, size: 64, color: P.acc, alpha: kx }); }
    say(ctx, t, 'l7', { y: 1300, size: 60, weight: 900, maxWidth: 860, valign: 'center', accent: [5], out: ctx.lineSpan('l8').s - 0.3 });
    if (t > ctx.lineSpan('l8').s - 0.2) say(ctx, t, 'l8', { y: 1300, size: 70, weight: 900, accent: [2, 3] });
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
