import { FAM } from './_p.js';
// خط الحياة: يطلع مع «تبت»، ينزل مع «فأذنبت»، يرجع يطلع مع «ولا تمل من التوبة»
export function life(ctx, t) {
  const { X, P, at } = ctx, wt = (l, i) => ctx.wordTime(l, i).s;
  const segs = [
    [[[920, 1300], [760, 1080]], wt('l21', 4) - 0.3, 0.7, P.acc],
    [[[760, 1080], [560, 1340]], wt('l22', 3) - 0.1, 0.8, P.clay],
    [[[560, 1340], [400, 1110]], wt('l23', 1), 0.8, P.acc],
    [[[400, 1110], [180, 900]], wt('l24', 3) - 0.2, 0.8, P.acc]];
  let head = null;
  X.save(); X.strokeStyle = 'rgba(30,43,58,0.12)'; X.lineWidth = 3; X.setLineDash([10, 12]); X.beginPath(); X.moveTo(140, 1360); X.lineTo(950, 1360); X.stroke(); X.restore();
  for (const [pts, s, d, col] of segs) {
    const k = at(t, s, s + d, 'cubicInOut'); if (k <= 0) break;
    ctx.drawPath(X, pts, k, { width: 9, color: col });
    head = [pts[0][0] + (pts[1][0] - pts[0][0]) * k, pts[0][1] + (pts[1][1] - pts[0][1]) * k];
  }
  if (head) { X.fillStyle = P.ink; X.beginPath(); X.arc(head[0], head[1], 16, 0, 6.283); X.fill(); X.fillStyle = P.bg; X.beginPath(); X.arc(head[0], head[1], 6, 0, 6.283); X.fill(); }
}
