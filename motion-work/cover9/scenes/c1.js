import { bg, orn, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// كفر لا حديث صحيح في صوم وقيام رجب — بيج: هلال · «صوم وقيام» · «رجب» كبيرة · ختم «لا حديث صحيح»
function star(X, r, a, col) { X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineWidth = 8; X.translate(540, 960);
  for (const r0 of [0, Math.PI / 4]) { X.beginPath(); for (let i = 0; i < 4; i++) { const q = r0 + i * Math.PI / 2; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.stroke(); } X.restore(); }
MOTION.scene({ id: 'c1', start: 0, end: 1,
  draw(t, lt, ctx) {
    const { X, P } = ctx;
    bg(ctx, 3, { pat: 0.12 });
    X.save(); X.translate(540, 960); X.rotate(Math.PI / 8); X.fillStyle = 'rgba(106,37,55,0.08)'; X.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 330 : 470, q = i * Math.PI / 8; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.fill(); X.restore();
    star(X, 470, 0.5, P.hi);
    crescent(ctx, 540, 545, 64, 1, { color: P.hi, rot: -0.6 });
    spark(ctx, 640, 495, 17, 1); spark(ctx, 430, 595, 12, 1);
    ctx.text(X, 'صوم وقيام', 540, 750, { family: FAM, weight: 900, size: 110, color: P.ink });
    ctx.text(X, 'رجب', 540, 990, { family: FAM, weight: 900, size: 250, color: P.acc });
    X.save(); X.translate(540, 1270); X.rotate(-0.07);
    X.fillStyle = P.bg; X.beginPath(); X.roundRect(-320, -72, 640, 144, 20); X.fill();
    X.strokeStyle = P.acc; X.lineWidth = 8; X.stroke();
    X.lineWidth = 3; X.beginPath(); X.roundRect(-304, -56, 608, 112, 13); X.stroke();
    ctx.text(X, 'لا حديث صحيح', 0, 4, { family: FAM, weight: 900, size: 88, color: P.acc });
    X.restore();
    orn(ctx, 540, 1450, 1, { scale: 1.1 });
  } });
