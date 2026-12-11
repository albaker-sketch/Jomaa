import { bg, say, card, FAM } from './_lib.js';
// تعريف «الفَرَع»: كرت تعريف ← «أول» = رقم 1 ← «يُلقى جلده على الشجر» = شجرة ترتسم
function tree(ctx, cx, base, k, kl) {
  const { X, P } = ctx;
  ctx.drawPath(X, [[cx, base], [cx + 6, base - 120], [cx - 4, base - 230]], k, { width: 22, color: P.ink });
  ctx.drawPath(X, [[cx, base - 150], [cx + 90, base - 230]], ctx.at(k, 0.4, 1), { width: 12, color: P.ink });
  ctx.drawPath(X, [[cx, base - 120], [cx - 80, base - 200]], ctx.at(k, 0.5, 1), { width: 12, color: P.ink });
  const kc = ctx.at(k, 0.6, 1, 'expoOut');
  if (kc > 0) { X.save(); X.globalAlpha = kc; X.fillStyle = P.hi;
    for (const [dx, dy, r] of [[0, -320, 120], [-110, -260, 90], [110, -260, 90], [-50, -380, 80], [60, -390, 80]]) { X.beginPath(); X.arc(cx + dx, base + dy, r * (0.9 + 0.1 * kc), 0, 6.283); X.fill(); }
    X.restore(); }
  // الجلد على الغصن: قطعة بلون العنابي تنزل وتتعلّق
  if (kl > 0) { X.save(); X.translate(cx + 80, base - 225 - (1 - kl) * 120); X.globalAlpha = Math.min(1, kl * 1.5); X.rotate(0.12);
    X.fillStyle = P.acc; X.beginPath(); X.moveTo(-50, 0); X.quadraticCurveTo(0, -14, 50, 0); X.lineTo(40, 90); X.quadraticCurveTo(0, 110, -42, 86); X.closePath(); X.fill(); X.restore(); }
  ctx.drawPath(X, [[cx - 230, base], [cx + 230, base]], k, { width: 4, color: P.hi });
}
MOTION.scene({ id: 's5',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    const s9 = ctx.lineSpan('l9').s, kc = at(t, s9 - 0.2, s9 + 0.4, 'expoOut');
    // كرت التعريف
    if (kc > 0) { X.save(); X.globalAlpha = kc; card(ctx, 110, 300, 860, 520, { fill: '#FFFFFF', r: 36, shadow: true });
      X.beginPath(); X.roundRect(110, 300, 860, 150, [36, 36, 0, 0]); X.fillStyle = P.acc; X.fill();
      ctx.text(X, 'الفَرَع', 540, 385, { family: FAM, weight: 900, size: 100, color: P.onAcc || P.bg }); X.restore(); }
    say(ctx, t, 'l9', { from: 1, to: 4, x: 540, y: 560, size: 80, weight: 900, maxWidth: 780, accent: [4] });
    say(ctx, t, 'l9', { from: 5, to: 7, x: 540, y: 720, size: 64, weight: 700, maxWidth: 780, color: P.mut });
    // ① «أول»
    const w1 = ctx.wordTime('l9', 1).s, k1 = at(t, w1 - 0.1, w1 + 0.4, 'expoOut');
    if (k1 > 0) { X.save(); X.globalAlpha = k1; X.translate(880, 330); X.fillStyle = P.ink; X.beginPath(); X.arc(0, 0, 58 * (0.95 + 0.05 * k1), 0, 6.283); X.fill(); X.restore();
      ctx.text(X, '1', 880, 336, { family: 'Inter', weight: 900, size: 70, color: P.bg, alpha: k1 }); }
    // ② الشجرة
    const s10 = ctx.lineSpan('l10').s;
    say(ctx, t, 'l10', { y: 930, size: 62, weight: 900, maxWidth: 980, accent: [5] });
    const wt = ctx.wordTime('l10', 5).s, wl = ctx.wordTime('l10', 2).s;
    tree(ctx, 540, 1490, at(t, s10 + 0.2, wt + 0.3, 'cubicOut'), at(t, wl, wl + 0.6, 'expoOut'));
  } });
