import { bg, say, orn } from './_lib.js';
import { crescent, spark } from './_r.js';
// الهوك: هلال رجب يطلع، والجملة، و«من بيننا ومن حولنا» = حلقتين ناس (نقاط) حول نقطة بالنص
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    crescent(ctx, 540, 330, 70, at(t, 0, 0.9, 'expoOut'), { rot: -0.6 });
    spark(ctx, 640, 270, 18, at(t, 0.4, 0.9, 'expoOut')); spark(ctx, 430, 400, 12, at(t, 0.6, 1.1, 'expoOut'));
    say(ctx, t, 'l1', { y: 600, size: 84, weight: 900, maxWidth: 880, accent: [2, 3] });
    const cy = 1150, k0 = at(t, 1.6, 2.1, 'expoOut');
    // النقطة بالنص
    if (k0 > 0) { X.save(); X.fillStyle = P.acc; X.globalAlpha = k0; X.beginPath(); X.arc(540, cy, 26 * (0.95 + 0.05 * k0), 0, 6.283); X.fill(); X.restore(); }
    const rings = [[ctx.wordTime('l1', 5).s, 150, 8, P.ink], [ctx.wordTime('l1', 7).s, 290, 14, P.mut]];
    for (const [s, R, n, col] of rings) {
      const kr = at(t, s - 0.15, s + 0.5, 'expoOut'); if (kr <= 0) continue;
      X.save(); X.strokeStyle = P.hi; X.lineWidth = 2; X.setLineDash([6, 10]); X.globalAlpha = kr * 0.8;
      X.beginPath(); X.arc(540, cy, R * (0.9 + 0.1 * kr), 0, 6.283); X.stroke(); X.restore();
      for (let i = 0; i < n; i++) {
        const ki = at(t, s - 0.1 + i * 0.035, s + 0.3 + i * 0.035, 'expoOut'); if (ki <= 0) continue;
        const a = i / n * 6.283 + t * 0.12 * (R > 200 ? -1 : 1), rr = R * (0.9 + 0.1 * kr);
        X.save(); X.globalAlpha = ki; X.fillStyle = col; X.beginPath(); X.arc(540 + rr * Math.cos(a), cy + rr * Math.sin(a), 17 * ki, 0, 6.283); X.fill(); X.restore();
      }
    }
    orn(ctx, 540, 1510, at(t, 0.2, 1.3), { scale: 0.9, alpha: 0.9 });
  } });
