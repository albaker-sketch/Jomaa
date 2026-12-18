import { sky, sayc, rings, moonPos, acc, mut, FAM } from './_sky.js';
// ليل: «واسمعوا إلى ربكم وهو يناديكم» — حلقات نداء من الهلال، ثم أعلم / أبصر / أخبر
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, at } = ctx; sky(ctx, t);
    const [mx, my] = moonPos(t);
    rings(ctx, mx, my, t, ctx.wordTime('l1', 4).s, { n: 4, life: 2.6, r1: 520 });
    sayc(ctx, t, 'l1', { from: 0, to: 4, y: 470, size: 88, weight: 900, maxWidth: 860, accent: [2] });
    const rows = [[5, 7, 790], [8, 9, 960], [10, 13, 1130]];
    rows.forEach(([a, b, y], i) => {
      const s = ctx.wordTime('l1', a).s, k = at(t, s - 0.2, s + 0.5, 'cubicOut');
      if (k > 0) { X.save(); X.globalAlpha *= k * 0.6; X.fillStyle = acc(t); X.translate(540, y - 86); X.rotate(Math.PI / 4); X.fillRect(-7, -7, 14, 14); X.restore(); }
      sayc(ctx, t, 'l1', { from: a, to: b, y, size: 80, weight: 800, maxWidth: 880, accent: [a + 1] });
    });
  } });
