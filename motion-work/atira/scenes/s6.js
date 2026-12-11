import { bg, say, card, orn, FAM } from './_lib.js';
import { crescent } from './_r.js';
// تعريف «العَتيرة»: ورقة شهر رجب وتنضوي أول 10 أيام ← الختام
MOTION.scene({ id: 's6',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const e = ctx.lineSpan('l11').e, outro = at(t, e + 0.6, e + 1.3, 'expoInOut');
    X.save(); X.globalAlpha = 1 - outro;
    say(ctx, t, 'l11', { y: 380, size: 92, weight: 900, maxWidth: 900, accent: [0, 2, 3] });
    const wr = ctx.wordTime('l11', 2).s, kc = at(t, ctx.lineSpan('l11').s + 0.3, ctx.lineSpan('l11').s + 0.9, 'expoOut');
    if (kc > 0) {
      const x = 130, y = 640 + (1 - kc) * 50, w = 820, h = 640;
      X.save(); X.globalAlpha *= kc; card(ctx, x, y, w, h, { fill: '#FFFFFF', r: 36, shadow: true });
      X.beginPath(); X.roundRect(x, y, w, 140, [36, 36, 0, 0]); X.fillStyle = P.ink; X.fill();
      ctx.text(X, 'رجب', 600, y + 76, { family: FAM, weight: 900, size: 84, color: P.bg });
      X.restore();
      crescent(ctx, 420, y + 70, 36, kc, { color: P.hi });
      // 10 أيام بصفين، من اليمين
      for (let i = 0; i < 10; i++) {
        const col = i % 5, row = (i / 5) | 0, cx = x + w - 110 - col * 150, cy = y + 270 + row * 200;
        const ki = at(t, wr - 0.1 + i * 0.07, wr + 0.3 + i * 0.07, 'expoOut'), kk = at(t, ctx.wordTime('l11', 3).s + i * 0.04, ctx.wordTime('l11', 3).s + 0.3 + i * 0.04);
        X.save(); X.globalAlpha *= Math.max(0.25 * kc, ki);
        X.beginPath(); X.roundRect(cx - 60, cy - 60, 120, 120, 22); X.fillStyle = kk > 0.5 ? P.acc : P.bg; X.fill();
        X.restore();
        ctx.text(X, String(i + 1), cx, cy + 6, { family: 'Inter', weight: 800, size: 58, color: kk > 0.5 ? P.bg : P.ink, alpha: Math.max(0.25 * kc, ki) });
      }
    }
    X.restore();
    if (outro > 0) {
      const lg = ctx.img('logo'), k = outro;
      if (lg) { const w = 520, h = w * lg.height / lg.width; X.save(); X.globalAlpha = k; X.translate(540, 740); const sc = 0.94 + 0.06 * k; X.scale(sc, sc); X.drawImage(lg, -w / 2, -h / 2, w, h); X.restore(); }
      const s = e + 1.1;
      ctx.text(X, 'تابعني لتتعلم المزيد', 540, 1180 + (1 - at(t, s, s + 0.4, 'expoOut')) * 40, { family: FAM, weight: 900, size: 84, color: P.ink, alpha: at(t, s, s + 0.4) });
      ctx.text(X, '@aj_albaker', 540, 1290, { family: FAM, weight: 700, size: 60, color: P.acc, alpha: at(t, s + 0.2, s + 0.6), dir: 'ltr' });
      ctx.text(X, 'شاركني تعليقك', 540, 1400, { family: FAM, weight: 700, size: 54, color: P.mut, alpha: at(t, s + 0.4, s + 0.8) });
    }
  } });
