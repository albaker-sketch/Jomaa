import { bg, orn, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// كفر تخصيص رجب بالصيام — بيج (نفس ستايل الكفرات المعتمدة): هلال · «تخصيص» · «رجب» كبيرة · «بالصيام» · ختم «بدعة محدثة»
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
    ctx.text(X, 'تخصيص', 540, 730, { family: FAM, weight: 900, size: 100, color: P.ink });
    ctx.text(X, 'رجب', 540, 930, { family: FAM, weight: 900, size: 230, color: P.acc });
    ctx.text(X, 'بالصيام', 540, 1120, { family: FAM, weight: 900, size: 100, color: P.ink });
    X.save(); X.translate(540, 1300); X.rotate(-0.07);
    X.fillStyle = P.bg; X.beginPath(); X.roundRect(-280, -72, 560, 144, 20); X.fill();
    X.strokeStyle = P.acc; X.lineWidth = 8; X.stroke();
    X.lineWidth = 3; X.beginPath(); X.roundRect(-264, -56, 528, 112, 13); X.stroke();
    ctx.text(X, 'بدعة محدثة', 0, 4, { family: FAM, weight: 900, size: 90, color: P.acc });
    X.restore();
    orn(ctx, 540, 1450, 1, { scale: 1.1 });
  } });
