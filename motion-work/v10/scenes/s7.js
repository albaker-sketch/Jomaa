import { sky, sayc, ink, acc, mut } from './_sky.js';
import { spark } from './_r.js';
// غسق: «ويعلم ضعفنا وتقصيرنا» / «ويعلم ما نخفيه عن أقرب الناس إلينا» — دوائر ناس حول سرّ مخفي، وخيط نور من فوق
MOTION.scene({ id: 's7',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    sayc(ctx, t, 'l10', { y: 430, size: 84, weight: 900, accent: [1, 2] });
    sayc(ctx, t, 'l11', { y: 640, size: 80, weight: 900, maxWidth: 900, accent: [2] });
    const cx = 540, cy = 1170;
    const sH = ctx.wordTime('l11', 2).s, kh = at(t, sH - 0.1, sH + 0.5, 'backOut');
    const sP = ctx.wordTime('l11', 4).s;
    const person = (x, y, k, c) => { if (k <= 0) return; X.save(); X.globalAlpha *= k; X.translate(x, y); X.scale(k, k); X.fillStyle = c; X.beginPath(); X.arc(0, -16, 13, 0, 6.283); X.fill(); X.beginPath(); X.arc(0, 18, 22, Math.PI, 0); X.fill(); X.restore(); };
    [[8, 150], [14, 255]].forEach(([n, rr], j) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n + j * 0.2 + t * 0.03 * (j ? -1 : 1); person(cx + rr * Math.cos(a), cy + rr * 0.62 * Math.sin(a), at(t, sP + j * 0.25 + i * 0.03, sP + j * 0.25 + i * 0.03 + 0.4, 'backOut'), mut(t)); } });
    if (kh > 0) { // قلب مخفي في المنتصف
      X.save(); X.translate(cx, cy); X.scale(kh, kh); X.fillStyle = acc(t); X.beginPath(); X.moveTo(0, 22);
      X.bezierCurveTo(-46, -8, -30, -48, 0, -26); X.bezierCurveTo(30, -48, 46, -8, 0, 22); X.fill(); X.restore();
    }
    const sB = ctx.wordTime('l11', 6).s, kb = at(t, sB - 0.1, sB + 0.7, 'cubicOut');
    if (kb > 0) { ctx.drawPath(X, [[cx, 880], [cx, cy - 46]], kb, { width: 4, color: '#E2C47E' }); spark(ctx, cx, cy - 46, 22, at(t, sB + 0.5, sB + 0.9, 'backOut'), '#F0D58F'); }
  } });
