import { desk, sayF, scroll, PINK, QF, WAX } from './_l.js';
// الآية على الرقّ بخط المصحف: ﴿غَافِرِ الذَّنبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ لَا إِلَٰهَ إِلَّا هُوَ إِلَيْهِ الْمَصِيرُ﴾
MOTION.scene({ id: 's4', draw(t, lt, ctx) {
  const { X, P, at } = ctx; desk(ctx, t);
  scroll(ctx, 540, 900, 880, 1020, 1);
  ctx.text(X, 'سورة غافر', 540, 520, { family: 'Tajawal', weight: 700, size: 44, color: '#8A6A45' });
  sayF(ctx, t, 'l7', { y: 690, size: 96, family: QF, weight: 400, color: PINK, accent: [0, 2], accentColor: '#2E6A52', ink: 1 });
  sayF(ctx, t, 'l8', { y: 900, size: 96, family: QF, weight: 400, color: PINK, accent: [0, 1], accentColor: WAX, ink: 1 });
  sayF(ctx, t, 'l9', { y: 1110, size: 84, family: QF, weight: 400, color: PINK, maxWidth: 780, ink: 1 });
  ctx.text(X, '٣', 540, 1290, { family: QF, weight: 400, size: 60, color: '#8A6A45', alpha: at(t, ctx.lineSpan('l9').e - 0.3, ctx.lineSpan('l9').e + 0.3) });
} });
