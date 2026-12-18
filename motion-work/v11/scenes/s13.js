import { paper, sayp } from './_p.js';
// «وكلما وقعت في الذنب / فانهض من جديد ما دمت صادقًا في توبتك» — درج بالقلم ونقطة تطلع عليه
MOTION.scene({ id: 's13', draw(t, lt, ctx) {
  const { X, P, at } = ctx; paper(ctx, t);
  sayp(ctx, t, 'l30', { y: 400, size: 82, weight: 900, maxWidth: 960, ring: [3] });
  sayp(ctx, t, 'l31', { from: 0, to: 2, y: 620, size: 112, weight: 900, maxWidth: 960, accent: [0] });
  sayp(ctx, t, 'l31', { from: 3, to: 7, y: 810, size: 76, weight: 800, maxWidth: 960, hl: [5] });
  const s = ctx.wordTime('l31', 0).s, k = at(t, s - 0.2, s + 1.6, 'cubicInOut');
  const pts = [[900, 1400]]; for (let i = 0; i < 5; i++) { const x = 900 - i * 140, y = 1400 - i * 90; pts.push([x, y - 90], [x - 140, y - 90]); }
  if (k > 0) {
    ctx.drawPath(X, pts, k, { width: 8, color: P.acc, smooth: false });
    const step = Math.min(4, Math.floor(k * 5)), kk = k * 5 - step, x = 830 - step * 140 - kk * 140, y = 1400 - (step + 1) * 90 - 26 - Math.sin(kk * Math.PI) * 50;
    X.fillStyle = P.ink; X.beginPath(); X.arc(x, y, 22, 0, 6.283); X.fill();
  }
} });
