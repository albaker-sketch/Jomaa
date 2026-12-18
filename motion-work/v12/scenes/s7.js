import { desk, sayF, PARCH, PINK, QF, WAX } from './_l.js';
// يردد: ﴿غافر الذنب وقابل التوب﴾ ← «لقد وعدني ربي أن يغفر لي» / ﴿شديد العقاب﴾ ← «لقد حذرني ربي من عقابه» — شريطين رقّ: رجاء وخوف
function strip(ctx, y, k, h = 170) { const { X } = ctx; if (k <= 0) return; const w = 860 * k;
  X.save(); X.fillStyle = PARCH; X.shadowColor = 'rgba(0,0,0,0.3)'; X.shadowBlur = 30; X.shadowOffsetY = 10; X.beginPath(); X.rect(540 - w / 2, y - h / 2, w, h); X.fill(); X.restore(); }
MOTION.scene({ id: 's7', draw(t, lt, ctx) {
  const { X, P, at } = ctx; desk(ctx, t);
  const a = ctx.lineSpan('l14').s, b = ctx.lineSpan('l16').s;
  strip(ctx, 410, at(t, a - 0.4, a + 0.2, 'expoOut'));
  sayF(ctx, t, 'l14', { y: 440, size: 84, family: QF, weight: 400, color: PINK, accent: [0, 2], accentColor: '#2E6A52', ink: 1 });
  sayF(ctx, t, 'l15', { y: 640, size: 72, weight: 900, maxWidth: 980, accent: [4], accentColor: '#8FC7A8' });
  strip(ctx, 920, at(t, b - 0.4, b + 0.2, 'expoOut'));
  sayF(ctx, t, 'l16', { y: 950, size: 88, family: QF, weight: 400, color: WAX, ink: 1 });
  sayF(ctx, t, 'l17', { y: 1150, size: 72, weight: 900, maxWidth: 980, accent: [1, 4], accentColor: '#E07A6C' });
} });
