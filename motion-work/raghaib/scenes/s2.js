import { bg, say, card } from './_lib.js';
import { stamp } from './_r.js';
// «بدعة منكرة» ختم ← ورقة الحديث وعليها ختم «موضوع» ثم «مكذوب»
function doc(ctx, k) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= k; X.translate(0, (1 - k) * 50);
  card(ctx, 200, 820, 680, 560, { fill: '#FFFFFF', r: 30, shadow: true });
  X.fillStyle = P.hi; X.globalAlpha *= 0.55;
  for (let i = 0; i < 7; i++) { const w = i === 6 ? 300 : 520 - (i % 3) * 40; X.beginPath(); X.roundRect(800 - w, 900 + i * 62, w, 18, 9); X.fill(); }
  X.restore();
}
MOTION.scene({ id: 's2',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s3 = ctx.lineSpan('l3').s;
    say(ctx, t, 'l2', { y: 360, size: 78, weight: 900, maxWidth: 980, accent: [1, 2, 4], out: s3 - 0.3 });
    if (t > s3 - 0.1) say(ctx, t, 'l3', { y: 360, size: 78, weight: 900, maxWidth: 980, accent: [0, 1] });
    const wb = ctx.wordTime('l2', 2).s;
    stamp(ctx, 540, 650, 'بدعة منكرة', at(t, wb - 0.08, wb + 0.22, 'expoOut'), { w: 560, h: 170, size: 96, rot: -0.05 });
    const wd = ctx.wordTime('l2', 3).s;
    doc(ctx, at(t, wd - 0.2, wd + 0.3, 'expoOut'));
    const wm = ctx.wordTime('l2', 4).s, wk = ctx.wordTime('l3', 1).s;
    stamp(ctx, 560, 1040, 'موضوع', at(t, wm - 0.08, wm + 0.22, 'expoOut'), { w: 420, h: 170, size: 104, rot: -0.14 });
    stamp(ctx, 520, 1260, 'مكذوب', at(t, wk - 0.08, wk + 0.22, 'expoOut'), { w: 420, h: 170, size: 104, rot: 0.1, color: P.ink });
  } });
