import { sky, sayc, ink, acc, mix, D } from './_sky.js';
import { crescent } from './_r.js';
// «يعلم ربنا أننا نخطئ بالليل والنهار» + قرص يوم كامل يدور، والسماء تنقلب ليل ثم نهار مع الكلمتين
MOTION.scene({ id: 's6',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    sayc(ctx, t, 'l8', { y: 480, size: 104, weight: 900, accent: [1] });
    sayc(ctx, t, 'l9', { y: 700, size: 92, weight: 900, maxWidth: 900, accent: [2, 3] });
    const s = ctx.wordTime('l9', 0).s, k = at(t, s - 0.2, s + 0.6, 'backOut'); if (k <= 0) return;
    const cx = 540, cy = 1130, r = 165;
    X.save(); X.translate(cx, cy); X.scale(k, k);
    const rot = -Math.PI / 2 + 2 * Math.PI * at(t, ctx.wordTime('l9', 2).s - 0.15, ctx.wordTime('l9', 3).s + 0.35, 'cubicInOut');
    X.rotate(rot);
    X.fillStyle = '#17273B'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, Math.PI / 2, 3 * Math.PI / 2); X.fill();
    X.fillStyle = '#F2E7CE'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); X.fill();
    X.fillStyle = '#E2A64E'; X.beginPath(); X.arc(r * 0.5, 0, 30, 0, 6.283); X.fill();
    X.restore();
    X.save(); X.translate(cx, cy); X.scale(k, k); X.rotate(rot); crescent(ctx, -r * 0.5, 0, 34, 1, { color: '#EEE3C4', rot: 0.3 }); X.restore();
    X.save(); X.translate(cx, cy); X.scale(k, k); X.strokeStyle = ink(t); X.lineWidth = 5; X.beginPath(); X.arc(0, 0, r + 14, 0, 6.283); X.stroke();
    X.fillStyle = acc(t); X.beginPath(); X.moveTo(0, -r - 4); X.lineTo(-16, -r - 34); X.lineTo(16, -r - 34); X.fill(); X.restore();
  } });
