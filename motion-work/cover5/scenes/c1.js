import { bg, orn, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// كفر رجب — بيج (نفس ستايل الكفر المعتمد): هلال · «اللهم بارك لنا في» · «رجب» كبيرة · ختم «حديث ضعيف»
function star(X, r, a, col) { X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineWidth = 8; X.translate(540, 960);
  for (const r0 of [0, Math.PI / 4]) { X.beginPath(); for (let i = 0; i < 4; i++) { const q = r0 + i * Math.PI / 2; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.stroke(); } X.restore(); }
MOTION.scene({ id: 'c1', start: 0, end: 1,
  draw(t, lt, ctx) {
    const { X, P } = ctx;
    bg(ctx, 3, { pat: 0.12 });
    X.save(); X.translate(540, 960); X.rotate(Math.PI / 8); X.fillStyle = 'rgba(106,37,55,0.08)'; X.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 330 : 470, q = i * Math.PI / 8; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.fill(); X.restore();
    star(X, 470, 0.5, P.hi);
    crescent(ctx, 540, 560, 78, 1, { color: P.hi, rot: -0.6 });
    spark(ctx, 650, 500, 20, 1); spark(ctx, 420, 620, 13, 1);
    ctx.text(X, 'اللهم بارك لنا في', 540, 780, { family: FAM, weight: 900, size: 80, color: P.ink });
    ctx.text(X, 'رجب', 540, 1060, { family: FAM, weight: 900, size: 270, color: P.acc });
    // ختم «حديث ضعيف»
    X.save(); X.translate(540, 1270); X.rotate(-0.08);
    X.fillStyle = P.bg; X.beginPath(); X.roundRect(-320, -80, 640, 160, 20); X.fill();
    X.strokeStyle = P.acc; X.lineWidth = 8; X.stroke();
    X.lineWidth = 3; X.beginPath(); X.roundRect(-304, -64, 608, 128, 13); X.stroke();
    ctx.text(X, 'حديث ضعيف', 0, 4, { family: FAM, weight: 900, size: 96, color: P.acc });
    X.restore();
    orn(ctx, 540, 1430, 1, { scale: 1.1 });
  } });
