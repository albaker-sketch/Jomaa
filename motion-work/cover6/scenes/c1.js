import { bg, orn, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';
// كفر العتيرة — بيج (نفس ستايل كفر رجب): «مما نُهينا عنه» · دائرة منع وفيها «العَتيرة» · ختم «في رجب»
function star(X, r, a, col) { X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineWidth = 8; X.translate(540, 960);
  for (const r0 of [0, Math.PI / 4]) { X.beginPath(); for (let i = 0; i < 4; i++) { const q = r0 + i * Math.PI / 2; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.stroke(); } X.restore(); }
MOTION.scene({ id: 'c1', start: 0, end: 1,
  draw(t, lt, ctx) {
    const { X, P } = ctx;
    bg(ctx, 3, { pat: 0.12 });
    X.save(); X.translate(540, 960); X.rotate(Math.PI / 8); X.fillStyle = 'rgba(106,37,55,0.08)'; X.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 330 : 470, q = i * Math.PI / 8; X[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } X.closePath(); X.fill(); X.restore();
    star(X, 470, 0.5, P.hi);
    ctx.text(X, 'مما نُهينا عنه', 540, 610, { family: FAM, weight: 900, size: 84, color: P.ink });
    // دائرة المنع
    const cy = 960, R = 250;
    X.save(); X.strokeStyle = P.acc; X.lineWidth = 22; X.globalAlpha = 0.9; X.beginPath(); X.arc(540, cy, R, 0, 6.283); X.stroke();
    X.lineCap = 'round'; X.beginPath(); X.moveTo(540 + R * 0.7, cy - R * 0.7); X.lineTo(540 - R * 0.7, cy + R * 0.7); X.stroke(); X.restore();
    X.save(); X.fillStyle = P.bg; X.globalAlpha = 0.93; X.beginPath(); X.roundRect(170, cy - 100, 740, 200, 30); X.fill(); X.restore();
    ctx.text(X, 'العتيرة', 540, cy + 4, { family: FAM, weight: 900, size: 200, color: P.acc });
    // فتحة واضحة فوق العين (خط Tajawal يصغّرها ويلصقها باللام)
    X.save(); X.font = ctx.font(FAM, 900, 200);
    const W = X.measureText('العتيرة').width, wAl = X.measureText('ال').width, wA = X.measureText('عـ').width;
    const fx = 628, fy = cy - 146;
    X.translate(fx, fy); X.rotate(-0.38); X.fillStyle = P.ink; X.beginPath(); X.roundRect(-30, -9, 60, 18, 9); X.fill(); X.restore();
    // ختم «في رجب» مع هلال
    X.save(); X.translate(540, 1300); X.rotate(-0.06);
    X.fillStyle = P.bg; X.beginPath(); X.roundRect(-230, -72, 460, 144, 20); X.fill();
    X.strokeStyle = P.ink; X.lineWidth = 7; X.stroke();
    X.lineWidth = 3; X.beginPath(); X.roundRect(-216, -58, 432, 116, 13); X.stroke();
    ctx.text(X, 'في رجب', 45, 4, { family: FAM, weight: 900, size: 84, color: P.ink });
    X.restore();
    crescent(ctx, 365, 1312, 34, 1, { color: P.hi, rot: -0.6 });
    spark(ctx, 820, 1180, 18, 1); spark(ctx, 260, 720, 14, 1);
    orn(ctx, 540, 1450, 1, { scale: 1.1 });
  } });
