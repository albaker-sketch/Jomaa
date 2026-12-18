import { paper, FAM } from './_p.js';
// كفر: «هل تعلم أن لك ربًّا / يغفر الذنب؟» — ورقة دفتر نظيفة + قلم تحديد
MOTION.scene({ id: 'c1', draw(t, lt, ctx) {
  const { X, P } = ctx; paper(ctx, t);
  ctx.text(X, 'هل تعلم أن لك', 540, 690, { family: FAM, weight: 900, size: 112, color: P.ink });
  ctx.text(X, 'ربًّا', 540, 945, { family: FAM, weight: 900, size: 150, color: P.ink });
  X.save(); X.font = '700 190px "Aref Ruqaa"'; const w = X.measureText('يغفر الذنب؟').width; X.restore();
  X.fillStyle = '#F1D15E'; X.beginPath(); X.moveTo(540 + w / 2 + 30, 1165); X.lineTo(540 - w / 2 - 30, 1175); X.lineTo(540 - w / 2 - 30, 1265); X.lineTo(540 + w / 2 + 30, 1258); X.closePath(); X.fill();
  ctx.text(X, 'يغفر الذنب؟', 540, 1230, { family: 'Aref Ruqaa', weight: 700, size: 190, color: P.acc });
} });
