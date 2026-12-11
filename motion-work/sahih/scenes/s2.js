import { bg, say, card, mark, FAM } from './_lib.js';
import { stamp } from './_r.js';
// ابن حجر: قائمة أربعة — فضل رجب · صيامه · صيام شيء منه · قيام ليلة مخصوصة — وعلى كل وحدة ✗ مع «حديث صحيح»
MOTION.scene({ id: 's2',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    say(ctx, t, 'l4', { y: 320, size: 88, weight: 900, maxWidth: 900, accent: [1, 2, 3] });
    say(ctx, t, 'l5', { from: 0, to: 2, y: 470, size: 60, weight: 700, color: P.mut });
    const rows = [['فضل شهر رجب', ctx.wordTime('l5', 3).s], ['صيامه', ctx.wordTime('l6', 1).s], ['صيام شيء منه', ctx.wordTime('l7', 1).s], ['قيام ليلة مخصوصة فيه', ctx.wordTime('l8', 2).s]];
    const wh = ctx.wordTime('l8', 6).s;
    rows.forEach(([str, s], i) => {
      const k = at(t, s - 0.1, s + 0.35, 'expoOut'); if (k <= 0) return;
      const y = 560 + i * 165;
      X.save(); X.globalAlpha = k; X.translate((1 - k) * 60, 0);
      card(ctx, 150, y, 780, 130, { fill: '#FFFFFF', r: 30, shadow: true });
      X.restore();
      ctx.text(X, str, 820 + (1 - k) * 60, y + 68, { family: FAM, weight: 900, size: 58, color: P.ink, align: 'right', alpha: k, maxWidth: 490 });
      mark(ctx, 215, y + 65, 38, at(t, wh + i * 0.15, wh + 0.4 + i * 0.15), false);
    });
    // «حديث صحيح يصلح للحجة»
    say(ctx, t, 'l8', { from: 6, to: 9, y: 1290, size: 66, weight: 900, maxWidth: 820, accent: [6, 7] });
    const kl = at(t, wh + 0.8, wh + 1.3);
    if (kl > 0) ctx.drawPath(X, [[870, 1395], [210, 1395]], kl, { width: 6, color: P.acc });
  } });
