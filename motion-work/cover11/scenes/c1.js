import { paper, blot, FAM } from './_p.js';
// كفر: «هل تعلم أن لك ربًّا» (ربًّا بالعنابي) / «يغفر الذنب؟» بالرقعة + قلم تحديد / ممحاة تمسح بقعة حبر
MOTION.scene({ id: 'c1', draw(t, lt, ctx) {
  const { X, P } = ctx; paper(ctx, t);
  const sz = 100, a = 'هل تعلم أن لك', b = 'ربًّا', gap = 32;
  X.save(); X.font = `900 ${sz}px "Tajawal"`; const w1 = X.measureText(a).width, w2 = X.measureText(b).width; X.restore();
  const Wt = w1 + gap + w2, y1 = 760;
  ctx.text(X, a, 540 + Wt / 2 - w1 / 2, y1, { family: FAM, weight: 900, size: sz, color: P.ink });
  ctx.text(X, b, 540 - Wt / 2 + w2 / 2, y1, { family: FAM, weight: 900, size: sz, color: '#6A2537' });
  X.save(); X.font = '700 190px "Aref Ruqaa"'; const w = X.measureText('يغفر الذنب؟').width; X.restore();
  const y2 = 1030;
  X.fillStyle = '#F1D15E'; X.beginPath(); X.moveTo(540 + w / 2 + 30, y2 - 65); X.lineTo(540 - w / 2 - 30, y2 - 55); X.lineTo(540 - w / 2 - 30, y2 + 35); X.lineTo(540 + w / 2 + 30, y2 + 28); X.closePath(); X.fill();
  ctx.text(X, 'يغفر الذنب؟', 540, y2, { family: 'Aref Ruqaa', weight: 700, size: 190, color: P.acc });
  blot(ctx, 540, 1330, 78, 1, 0.55, 3);
} });
