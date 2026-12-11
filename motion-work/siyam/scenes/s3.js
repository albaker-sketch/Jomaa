import { bg, say, FAM } from './_lib.js';
import { node } from './_r.js';
// عمر ﵁ ← «يضرب أكُفّ الرجال في صوم رجب حتى يضعوها في الطعام» = صحن، والأيدي تنزل له
function hand(ctx, x, y, rot, k) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.5); X.translate(x, y); X.rotate(rot);
  X.fillStyle = '#D4AC85'; X.strokeStyle = P.ink; X.lineWidth = 3;
  X.beginPath(); X.roundRect(-46, -10, 92, 110, 34); X.fill(); X.stroke();          // الكف
  for (let i = 0; i < 4; i++) { X.beginPath(); X.roundRect(-44 + i * 23, 80, 20, 62 - Math.abs(i - 1.5) * 8, 10); X.fill(); X.stroke(); }  // الأصابع
  X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(-52, -120, 104, 118, 16); X.fill(); X.stroke();   // كم الثوب
  X.restore();
}
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s4 = ctx.lineSpan('l4').s, up = at(t, s4 - 0.3, s4 + 0.4, 'expoInOut');
    say(ctx, t, 'l3', { y: 380, size: 92, weight: 900, maxWidth: 900, accent: [2], out: s4 - 0.3 });
    const kA = at(t, ctx.wordTime('l3', 2).s - 0.15, ctx.wordTime('l3', 2).s + 0.4, 'expoOut');
    node(ctx, 540, 700 - 340 * up, 640, 'عمر رضي الله عنه', kA, { fill: P.acc, color: P.onAcc || P.bg, size: 68 });
    say(ctx, t, 'l4', { y: 540, size: 60, weight: 900, maxWidth: 1000, accent: [1, 2] });
    say(ctx, t, 'l5', { y: 700, size: 70, weight: 900, maxWidth: 1000, accent: [3] });
    // الضربة على «يضرب»: ارتجاف بسيط
    const wb = ctx.wordTime('l4', 0).s, sh = Math.exp(-12 * Math.max(0, t - wb)) * (t > wb ? 1 : 0) * Math.sin((t - wb) * 60) * 10;
    // الأيدي: ترتفع (صائمين) ثم تنزل للصحن
    const s5 = ctx.lineSpan('l5').s, kh = at(t, ctx.wordTime('l4', 1).s - 0.1, ctx.wordTime('l4', 1).s + 0.4, 'expoOut');
    const down = at(t, ctx.wordTime('l5', 1).s - 0.1, ctx.wordTime('l5', 1).s + 0.6, 'cubicInOut');
    const kd = at(t, ctx.wordTime('l5', 3).s - 0.4, ctx.wordTime('l5', 3).s + 0.2, 'expoOut');
    if (kd > 0) { X.save(); X.globalAlpha = kd; X.fillStyle = 'rgba(36,57,80,0.12)'; X.beginPath(); X.ellipse(540, 1350, 300, 50, 0, 0, 6.283); X.fill();
      X.fillStyle = '#FFFFFF'; X.strokeStyle = P.hi; X.lineWidth = 6; X.beginPath(); X.ellipse(540, 1320, 280, 70, 0, 0, 6.283); X.fill(); X.stroke();
      X.fillStyle = P.hi; X.beginPath(); X.ellipse(540, 1305, 170, 38, 0, Math.PI, 0); X.fill(); X.restore();
      ctx.text(X, 'الطعام', 540, 1460, { family: FAM, weight: 900, size: 52, color: P.acc, alpha: kd }); }
    const hy = 940 + 170 * down;
    hand(ctx, 400 + sh + 40 * down, hy, -0.18 + 0.1 * down, kh);
    hand(ctx, 680 - sh - 40 * down, hy + 10, 0.18 - 0.1 * down, kh);
  } });
