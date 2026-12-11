import { bg, say } from './_lib.js';
// «صنّف جماعة من الأئمة… كتباً ومصنفات» = كتب تنزل وتتراكم
const COL = ['acc', 'ink', 'hi', 'clay', 'ink', 'acc'];
function book(ctx, cx, y, w, col, k, tilt) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.5); X.translate(cx, y - (1 - k) * 260); X.rotate(tilt);
  X.fillStyle = P[col]; X.beginPath(); X.roundRect(-w / 2, -32, w, 64, 10); X.fill();
  X.fillStyle = P.bg; X.fillRect(-w / 2 + 14, -22, w - 40, 44);
  X.fillStyle = P[col]; X.globalAlpha *= 0.6; X.fillRect(-w / 2 + 14, -4, w - 40, 3);
  X.globalAlpha /= 0.6; X.fillStyle = P.hi; X.fillRect(w / 2 - 80, -32, 14, 64);
  X.restore();
}
MOTION.scene({ id: 's5',
  draw(t, lt, ctx) {
    const { at } = ctx; bg(ctx, t);
    say(ctx, t, 'l10', { y: 360, size: 84, weight: 900, maxWidth: 980, accent: [1, 4] });
    say(ctx, t, 'l11', { y: 650, size: 70, weight: 900, maxWidth: 900, accent: [2, 3, 4] });
    const s0 = ctx.wordTime('l10', 1).s, s1 = ctx.wordTime('l11', 2).s;
    for (let i = 0; i < 6; i++) {
      const s = i < 2 ? s0 + i * 0.5 : s1 + (i - 2) * 0.45;
      book(ctx, 540 + [10, -14, 8, -6, 16, -4][i], 1430 - i * 70, [560, 520, 600, 500, 540, 480][i], COL[i], at(t, s - 0.1, s + 0.35, 'expoOut'), [0.02, -0.03, 0.015, -0.02, 0.03, -0.01][i]);
    }
  } });
