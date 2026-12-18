import { desk, sayF, map, person, SHAM, GOLD, FAM } from './_l.js';
// «يروى أن عمر بن الخطاب رضي الله عنه افتقد رجلًا من أهل الشام» — خريطة، ورجل الشام يختفي ويبقى مكانه «؟»
MOTION.scene({ id: 's1', draw(t, lt, ctx) {
  const { X, P, at } = ctx; desk(ctx, t);
  sayF(ctx, t, 'l1', { y: 300, size: 60, weight: 700, maxWidth: 980, color: P.mut, accent: [2, 3, 4], accentColor: P.ink });
  sayF(ctx, t, 'l2', { y: 440, size: 84, weight: 900, maxWidth: 960, accent: [1, 5] });
  map(ctx, t, at(t, 0.2, 2.4, 'cubicOut'));
  const s = ctx.wordTime('l2', 0).s, kp = at(t, 2.2, 2.6, 'backOut') * (1 - at(t, s + 0.2, s + 0.8));
  person(ctx, SHAM[0] + 80, SHAM[1] + 20, kp, P.ink, 0.9);
  const kq = at(t, s + 0.6, s + 1.1, 'backOut');
  if (kq > 0) { X.save(); X.globalAlpha *= Math.min(1, kq); X.setLineDash([8, 8]); X.strokeStyle = GOLD; X.lineWidth = 3; X.beginPath(); X.arc(SHAM[0] + 80, SHAM[1] + 10, 46, 0, 6.283); X.stroke(); X.restore();
    ctx.text(X, '؟', SHAM[0] + 80, SHAM[1] + 34, { family: FAM, weight: 900, size: 70 * kq, color: GOLD }); }
} });
