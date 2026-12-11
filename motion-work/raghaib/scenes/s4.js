import { bg, say, frame } from './_lib.js';
// كلام النووي في إطار: أربع جمل تتراكم، والقديمة تبهت
MOTION.scene({ id: 's4',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    frame(ctx, 90, 280, 900, 1180, at(t, ctx.scene.start - 0.2, ctx.scene.start + 1.0, 'cubicOut'));
    const rows = [['l6', 500, [0, 1]], ['l7', 760, [1, 2]], ['l8', 1010, [2, 3]], ['l9', 1240, [1, 2]]];
    rows.forEach(([id, y, acc], i) => {
      const nxt = rows[i + 1] ? ctx.lineSpan(rows[i + 1][0]).s : 1e9, dim = 1 - 0.55 * at(t, nxt - 0.2, nxt + 0.3);
      say(ctx, t, id, { y, size: i === 0 ? 80 : 72, weight: 900, maxWidth: 800, accent: acc, dim: () => dim });
    });
  } });
