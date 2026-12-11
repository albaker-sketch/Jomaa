import { bg, say, card, FAM } from './_lib.js';
import { crescent } from './_r.js';
// «ينقل حديثاً ضعيفاً» = رسالة تنتقل من جوال لجوال (فقاعات محوّلة) ← «دعاءً في شهر رجب» = ورقة التقويم
function bubble(ctx, x, y, k, i) {
  const { X, P } = ctx; if (k <= 0) return;
  const w = 600, h = 170;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.3); X.translate((1 - k) * 160, 0);
  card(ctx, x - w / 2, y, w, h, { fill: '#FFFFFF', r: 34, shadow: true });
  // ذيل الفقاعة
  X.fillStyle = '#FFFFFF'; X.beginPath(); X.moveTo(x + w / 2 - 40, y + h - 2); X.lineTo(x + w / 2 + 14, y + h + 22); X.lineTo(x + w / 2 - 6, y + h - 30); X.fill();
  // «محوّلة» سهم صغير
  X.strokeStyle = P.mut; X.lineWidth = 4; X.lineCap = 'round'; X.lineJoin = 'round';
  const ax = x + w / 2 - 60, ay = y + 42; X.beginPath(); X.moveTo(ax, ay + 12); X.quadraticCurveTo(ax - 4, ay, ax - 26, ay); X.moveTo(ax - 18, ay - 8); X.lineTo(ax - 28, ay); X.lineTo(ax - 18, ay + 8); X.stroke();
  // أسطر نص (رمزية)
  X.fillStyle = P.hi; X.globalAlpha *= 0.55;
  for (const [dx, ww, dy] of [[40, 380, 82], [40, 300, 118]]) { X.beginPath(); X.roundRect(x + w / 2 - dx - ww, y + dy, ww, 16, 8); X.fill(); }
  X.restore();
}
MOTION.scene({ id: 's2',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s3 = ctx.lineSpan('l3').s, sw = at(t, s3 - 0.4, s3 + 0.1, 'cubicIn');
    // ① النقل
    if (sw < 1) {
      X.save(); X.globalAlpha = 1 - sw; X.translate(0, -sw * 40);
      say(ctx, t, 'l2', { y: 470, size: 96, weight: 900, maxWidth: 900, accent: [2, 3] });
      const s0 = ctx.wordTime('l2', 1).s;
      for (let i = 0; i < 3; i++) bubble(ctx, 560 - i * 40, 720 + i * 230, at(t, s0 - 0.1 + i * 0.45, s0 + 0.35 + i * 0.45, 'expoOut'), i);
      X.restore();
    }
    // ② دعاء في رجب
    if (t > s3 - 0.3) {
      say(ctx, t, 'l3', { y: 470, size: 92, weight: 900, maxWidth: 900, accent: [1, 5] });
      const kr = at(t, ctx.wordTime('l3', 4).s - 0.2, ctx.wordTime('l3', 5).s + 0.3, 'expoOut');
      if (kr > 0) {
        const w = 460, h = 560, x = 540 - w / 2, y = 760 + (1 - kr) * 60;
        X.save(); X.globalAlpha = kr;
        card(ctx, x, y, w, h, { fill: '#FFFFFF', r: 36, shadow: true });
        X.save(); X.beginPath(); X.roundRect(x, y, w, 120, [36, 36, 0, 0]); X.fillStyle = P.acc; X.fill(); X.restore();
        for (const d of [-1, 1]) { X.fillStyle = P.ink; X.beginPath(); X.roundRect(540 + d * 120 - 10, y - 26, 20, 60, 10); X.fill(); }
        ctx.text(X, 'شهر', 540, y + 80, { family: FAM, weight: 700, size: 52, color: P.onAcc || P.bg });
        crescent(ctx, 540, y + 230, 60, at(t, ctx.wordTime('l3', 5).s - 0.05, ctx.wordTime('l3', 5).s + 0.6, 'expoOut'), { color: P.hi });
        ctx.text(X, 'رجب', 540, y + 440, { family: FAM, weight: 900, size: 170, color: P.ink });
        X.restore();
      }
    }
  } });
