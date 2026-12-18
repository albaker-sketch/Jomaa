import { paper, sayp, FAM } from './_p.js';
// «والله لو تكرّر الذنب مئة مرة أو ألف مرة أو أكثر من ذلك» — عدّاد + علامات عدّ بالقلم تملأ الصفحة
MOTION.scene({ id: 's7', draw(t, lt, ctx) {
  const { X, P, at } = ctx; paper(ctx, t);
  sayp(ctx, t, 'l17', { from: 0, to: 3, y: 390, size: 92, weight: 900, ring: [3] });
  const s100 = ctx.wordTime('l17', 4).s, s1000 = ctx.wordTime('l18', 1).s, sMore = ctx.wordTime('l18', 4).s;
  const n = Math.round(100 * at(t, s100 - 0.1, s100 + 0.6, 'cubicOut') + 900 * at(t, s1000 - 0.1, s1000 + 0.7, 'cubicOut'));
  const kn = at(t, s100 - 0.15, s100 + 0.3, 'expoOut');
  // علامات العد
  const groups = Math.min(40, Math.floor(n / 25));
  X.save(); X.strokeStyle = P.mut; X.lineWidth = 4; X.lineCap = 'round'; X.globalAlpha *= 0.45;
  for (let g = 0; g < groups; g++) {
    const col = g % 8, row = Math.floor(g / 8), x = 860 - col * 96, y = 1130 + row * 64;
    for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(x - i * 14, y); X.lineTo(x - i * 14 + 3, y + 44); X.stroke(); }
    X.beginPath(); X.moveTo(x + 8, y + 34); X.lineTo(x - 52, y + 10); X.stroke();
  }
  X.restore();
  sayp(ctx, t, 'l18', { y: 1030, size: 74, weight: 800, accent: [1, 4] });
  if (kn > 0) {
    const more = at(t, sMore, sMore + 0.4, 'backOut');
    X.save(); X.font = '900 250px "Tajawal"'; const w = X.measureText(String(n)).width; X.restore();
    ctx.text(X, String(n), 540 - more * 60, 760 + (1 - kn) * 60, { family: FAM, weight: 900, size: 250, color: P.ink, alpha: kn, dir: 'ltr' });
    if (more > 0) ctx.text(X, '+', 540 - more * 60 + w / 2 + 75, 745, { family: FAM, weight: 900, size: 200, color: P.acc, alpha: more, dir: 'ltr' });
    ctx.text(X, 'مرة', 540, 900, { family: FAM, weight: 700, size: 70, color: P.mut, alpha: kn });
  }
} });
