import { bg, frame, say, FAM } from './_lib.js';
import { stamp } from './_r.js';
// نص الحديث في إطار: «لا فَرَع ولا عَتيرة» + كرتين مشطوبين ← ختم «متفق عليه»
function crossed(ctx, cx, cy, str, k, kx) {
  const { X, P } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.3); X.translate(0, (1 - k) * 40);
  X.beginPath(); X.arc(cx, cy, 150, 0, 6.283); X.fillStyle = '#FFFFFF'; X.fill(); X.lineWidth = 4; X.strokeStyle = P.hi; X.stroke();
  ctx.text(X, str, cx, cy + 4, { family: FAM, weight: 900, size: 74, color: P.ink });
  X.restore();
  if (kx > 0) { ctx.drawPath(X, [[cx + 106, cy - 106], [cx - 106, cy + 106]], kx, { width: 12, color: P.acc }); }
}
MOTION.scene({ id: 's3',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s5 = ctx.lineSpan('l5').s;
    frame(ctx, 100, 300, 880, 360, at(t, s5 - 0.4, s5 + 0.8, 'cubicOut'));
    say(ctx, t, 'l5', { y: 495, size: 104, weight: 900, maxWidth: 860, accent: [1, 3] });
    const w = i => ctx.wordTime('l5', i).s;
    crossed(ctx, 760, 970, 'الفَرَع', at(t, w(1) - 0.15, w(1) + 0.35, 'expoOut'), at(t, w(1) + 0.25, w(1) + 0.6));
    crossed(ctx, 320, 970, 'العَتيرة', at(t, w(3) - 0.15, w(3) + 0.35, 'expoOut'), at(t, w(3) + 0.35, w(3) + 0.7));
    const s6 = ctx.lineSpan('l6').s;
    stamp(ctx, 540, 1340, 'متفق عليه', at(t, s6 - 0.08, s6 + 0.22, 'expoOut'), { w: 560, h: 190, size: 104, color: P.ink, rot: -0.07 });
  } });
