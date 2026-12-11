import { bg, say, orn, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// الهوك: «نُهينا» = دائرة منع ترتسم، ثم «العَتيرة» كبيرة داخلها ← «الذبيحة تُذبح في رجب» = هلال وكلمة رجب
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s2 = ctx.lineSpan('l2').s, up = at(t, s2 - 0.3, s2 + 0.4, 'expoInOut');
    say(ctx, t, 'l1', { to: 5, y: 430, size: 84, weight: 900, maxWidth: 900, accent: [2], out: s2 - 0.3 });
    // دائرة المنع
    const kn = at(t, ctx.wordTime('l1', 2).s - 0.1, ctx.wordTime('l1', 2).s + 0.7, 'cubicOut'), cy = 930 - 230 * up, R = 300 - 90 * up;
    const pts = []; for (let i = 0; i <= 64; i++) { const a = -Math.PI / 2 + i / 64 * 6.283; pts.push([540 + R * Math.cos(a), cy + R * Math.sin(a)]); }
    ctx.drawPath(X, pts, kn, { width: 16, color: P.acc, smooth: false });
    const kb = at(t, ctx.wordTime('l1', 2).s + 0.5, ctx.wordTime('l1', 2).s + 0.9, 'cubicOut');
    ctx.drawPath(X, [[540 + R * 0.7, cy - R * 0.7], [540 - R * 0.7, cy + R * 0.7]], kb, { width: 16, color: P.acc });
    const w6 = ctx.wordTime('l1', 6).s, ka = at(t, w6 - 0.1, w6 + 0.45, 'expoOut');
    if (ka > 0) {
      X.save(); X.fillStyle = P.bg; X.globalAlpha = ka * 0.92; X.beginPath(); X.roundRect(540 - 330 * (1 - 0.3 * up), cy - 95 * (1 - 0.3 * up), 660 * (1 - 0.3 * up), 190 * (1 - 0.3 * up), 30); X.fill(); X.restore();
      ctx.text(X, 'العَتيرة', 540, cy + (1 - ka) * 30, { family: FAM, weight: 900, size: 190 * (1 - 0.3 * up), color: P.ink, alpha: ka });
    }
    if (t > s2 - 0.3) {
      say(ctx, t, 'l2', { y: 1120, size: 92, weight: 900, maxWidth: 900, accent: [1, 4] });
      const w4 = ctx.wordTime('l2', 4).s, kc = at(t, w4 - 0.15, w4 + 0.6, 'expoOut');
      crescent(ctx, 540, 1400, 70, kc, { color: P.hi });
      spark(ctx, 640, 1350, 18, at(t, w4 + 0.1, w4 + 0.5, 'expoOut'));
    } else orn(ctx, 540, 1380, at(t, 0, 1.2), { scale: 1 });
  } });
