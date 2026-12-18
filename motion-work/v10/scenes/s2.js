import { sky, sayc, rings, moonPos, acc, ink } from './_sky.js';
// «يقول سبحانه في الحديث القدسي» داخل نجمة ثمانية ترتسم
MOTION.scene({ id: 's2',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    const s = ctx.lineSpan('l2').s, k = at(t, s - 0.3, s + 1.4, 'cubicOut');
    const pts = []; for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + i * Math.PI / 8, r = i % 2 ? 330 : 400; pts.push([540 + r * Math.cos(a), 900 + r * Math.sin(a)]); }
    ctx.drawPath(X, pts, k, { width: 3, color: acc(t), smooth: false });
    X.save(); X.globalAlpha *= 0.12 * k; X.fillStyle = acc(t); X.beginPath(); pts.forEach(([x, y], i) => X[i ? 'lineTo' : 'moveTo'](x, y)); X.fill(); X.restore();
    sayc(ctx, t, 'l2', { from: 0, to: 1, y: 820, size: 96, weight: 900, accent: [1] });
    sayc(ctx, t, 'l2', { from: 2, to: 4, y: 990, size: 84, weight: 800, accent: [4] });
  } });
