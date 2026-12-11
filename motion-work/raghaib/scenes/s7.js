import { bg, say } from './_lib.js';
import { stamp } from './_r.js';
// «كذب · باطل · لا تصح» ثلاث أختام ← «بدعة عند جمهور العلماء» = أغلب الدوائر تتلوّن
MOTION.scene({ id: 's7',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s16 = ctx.lineSpan('l16').s, out = at(t, s16 - 0.3, s16 + 0.2, 'cubicIn');
    say(ctx, t, 'l15', { y: 380, size: 96, weight: 900, maxWidth: 900, accent: [0, 1, 3], out: s16 - 0.3 });
    if (out < 1) {
      X.save(); X.globalAlpha = 1 - out;
      const w = i => ctx.wordTime('l15', i).s;
      stamp(ctx, 560, 700, 'كذب', at(t, w(0) - 0.08, w(0) + 0.22, 'expoOut'), { w: 380, h: 170, size: 110, rot: -0.1 });
      stamp(ctx, 510, 960, 'باطل', at(t, w(1) - 0.08, w(1) + 0.22, 'expoOut'), { w: 380, h: 170, size: 110, rot: 0.08, color: P.ink });
      stamp(ctx, 550, 1220, 'لا تصح', at(t, w(2) - 0.08, w(2) + 0.22, 'expoOut'), { w: 460, h: 170, size: 110, rot: -0.06 });
      X.restore();
    }
    if (t > s16 - 0.2) {
      say(ctx, t, 'l16', { y: 420, size: 92, weight: 900, maxWidth: 900, accent: [2, 4, 5] });
      const wj = ctx.wordTime('l16', 4).s;
      for (let i = 0; i < 15; i++) {
        const r = (i / 5) | 0, c = i % 5, cx = 780 - c * 120, cy = 820 + r * 170;
        const k = at(t, s16 + 0.4 + i * 0.04, s16 + 0.8 + i * 0.04, 'expoOut'), on = i < 12 && t > wj + i * 0.04;
        if (k <= 0) continue;
        X.save(); X.globalAlpha = k; X.fillStyle = on ? P.acc : P.hi;
        X.beginPath(); X.arc(cx, cy - 22, 26, 0, 6.283); X.fill();
        X.beginPath(); X.roundRect(cx - 42, cy + 12, 84, 58, [30, 30, 8, 8]); X.fill(); X.restore();
      }
    }
  } });
