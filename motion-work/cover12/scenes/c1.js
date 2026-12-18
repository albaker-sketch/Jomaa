import { desk, scroll, PINK, QF, GOLD, FAM } from './_l.js';
// كفر: «آية واحدة / أعادته إلى الله» + رقّ عليه ﴿غافر الذنب وقابل التوب﴾
MOTION.scene({ id: 'c1', draw(t, lt, ctx) {
  const { X, P } = ctx; desk(ctx, 0);
  ctx.text(X, 'آية واحدة', 540, 640, { family: FAM, weight: 900, size: 160, color: GOLD });
  ctx.text(X, 'أعادته إلى الله', 540, 820, { family: FAM, weight: 900, size: 112, color: P.ink });
  scroll(ctx, 540, 1130, 820, 250, 1);
  ctx.text(X, 'غَافِرِ الذَّنبِ وَقَابِلِ التَّوْبِ', 540, 1160, { family: QF, weight: 400, size: 92, color: '#2E6A52' });
} });
