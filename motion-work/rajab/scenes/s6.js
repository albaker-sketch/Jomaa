import { bg, say, card, orn, FAM } from './_lib.js';
// «ضعّفه ابن رجب وابن حجر» = كرتين للعالمين ← «رحمهم الله تعالى» ← الختام
function scholar(ctx, cx, y, name, k) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.3); X.translate(0, (1 - k) * 50);
  const w = 420, h = 420; card(ctx, cx - w / 2, y, w, h, { fill: '#FFFFFF', r: 36, shadow: true });
  // كتاب مفتوح
  X.save(); X.translate(cx, y + 140); X.strokeStyle = P.ink; X.lineWidth = 4; X.lineJoin = 'round'; X.fillStyle = P.bg;
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(0, -38); X.quadraticCurveTo(d * 50, -58, d * 100, -46); X.lineTo(d * 100, 40); X.quadraticCurveTo(d * 50, 28, 0, 48); X.closePath(); X.fill(); X.stroke(); }
  X.strokeStyle = P.hi; X.lineWidth = 3; for (const d of [-1, 1]) for (const yy of [-20, 0, 20]) { X.beginPath(); X.moveTo(d * 22, yy - 6); X.lineTo(d * 80, yy - 12); X.stroke(); }
  X.restore();
  ctx.text(X, name, cx, y + 310, { family: FAM, weight: 900, size: 84, color: P.acc });
  X.restore();
}
MOTION.scene({ id: 's6',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const e11 = ctx.lineSpan('l11').e, outro = at(t, e11 + 0.6, e11 + 1.3, 'expoInOut');
    X.save(); X.globalAlpha = 1 - outro;
    say(ctx, t, 'l10', { y: 430, size: 104, weight: 900, maxWidth: 900, accent: [0] });
    const wa = ctx.wordTime('l10', 1).s, wb = ctx.wordTime('l11', 0).s;
    scholar(ctx, 775, 640, 'ابن رجب', at(t, wa - 0.15, wa + 0.4, 'expoOut'));
    scholar(ctx, 305, 640, 'ابن حجر', at(t, wb - 0.15, wb + 0.4, 'expoOut'));
    say(ctx, t, 'l11', { from: 2, to: 4, y: 1250, size: 76, weight: 700, color: P.ink, maxWidth: 900 });
    orn(ctx, 540, 1400, at(t, ctx.wordTime('l11', 4).s, ctx.wordTime('l11', 4).s + 1.0), { scale: 1 });
    X.restore();
    if (outro > 0) {
      const lg = ctx.img('logo'), k = outro;
      if (lg) { const w = 520, h = w * lg.height / lg.width; X.save(); X.globalAlpha = k; X.translate(540, 740); const sc = 0.94 + 0.06 * k; X.scale(sc, sc); X.drawImage(lg, -w / 2, -h / 2, w, h); X.restore(); }
      const s = e11 + 1.1;
      ctx.text(X, 'تابعني لتتعلم المزيد', 540, 1180 + (1 - at(t, s, s + 0.4, 'expoOut')) * 40, { family: FAM, weight: 900, size: 84, color: P.ink, alpha: at(t, s, s + 0.4) });
      ctx.text(X, '@aj_albaker', 540, 1290, { family: FAM, weight: 700, size: 60, color: P.acc, alpha: at(t, s + 0.2, s + 0.6), dir: 'ltr' });
      ctx.text(X, 'شاركني تعليقك', 540, 1400, { family: FAM, weight: 700, size: 54, color: P.mut, alpha: at(t, s + 0.4, s + 0.8) });
    }
  } });
