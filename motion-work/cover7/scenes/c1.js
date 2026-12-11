import { bg, orn, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// كفر صلاة الرغائب — بيج (نفس ستايل الكفرات المعتمدة): هلال · «صلاة» · «الرغائب» كبيرة · ختم «بدعة منكرة»
function star(X, r, a, col) { X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineWidth = 8; X.translate(540, 960);
  for (const r0 of [0, Math.PI / 4]) { X.beginPath(); for (let i = 0; i < 4; i++) { const q = r0 + i * Math.PI / 2; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.stroke(); } X.restore(); }
MOTION.scene({ id: 'c1', start: 0, end: 1,
  draw(t, lt, ctx) {
    const { X, P } = ctx;
    bg(ctx, 3, { pat: 0.12 });
    X.save(); X.translate(540, 960); X.rotate(Math.PI / 8); X.fillStyle = 'rgba(106,37,55,0.08)'; X.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 330 : 470, q = i * Math.PI / 8; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.fill(); X.restore();
    star(X, 470, 0.5, P.hi);
    crescent(ctx, 540, 560, 70, 1, { color: P.hi, rot: -0.6 });
    spark(ctx, 645, 505, 18, 1); spark(ctx, 425, 615, 12, 1);
    ctx.text(X, 'صلاة', 540, 780, { family: FAM, weight: 900, size: 130, color: P.ink });
    ctx.text(X, 'الرغائب', 540, 1030, { family: FAM, weight: 900, size: 230, color: P.acc });
    X.save(); X.translate(540, 1275); X.rotate(-0.07);
    X.fillStyle = P.bg; X.beginPath(); X.roundRect(-290, -80, 580, 160, 20); X.fill();
    X.strokeStyle = P.acc; X.lineWidth = 8; X.stroke();
    X.lineWidth = 3; X.beginPath(); X.roundRect(-274, -64, 548, 128, 13); X.stroke();
    ctx.text(X, 'بدعة منكرة', 0, 4, { family: FAM, weight: 900, size: 100, color: P.acc });
    X.restore();
    orn(ctx, 540, 1440, 1, { scale: 1.1 });
  } });
