import { bg, frame, say, FAM } from './_lib.js';
import { months, reveal } from './s4.js';
// قلبة صفحة من الدعاء ← نفس الإطار صغير وعليه ختم «ضعيف»
function duaStatic(ctx, t, sc, a) {
  const { X, P } = ctx;
  X.save(); X.globalAlpha *= a; X.translate(540, 700); X.scale(sc, sc); X.translate(-540, -700);
  frame(ctx, 100, 420, 880, 560, 1);
  reveal(ctx, 1e9, 'l7', 660, 84, [4, 5]); reveal(ctx, 1e9, 'l8', 900, 92, [1]);
  X.restore();
}
MOTION.scene({ id: 's5', transition: { type: 'cut' },
  draw(t, lt, ctx) {
    const { X, P, at, FX } = ctx, s0 = ctx.scene.start;
    const A = () => { bg(ctx, t); duaStatic(ctx, t, 1, 1); months(ctx, t, [1, 1, 1]); };
    const B = () => {
      bg(ctx, t);
      say(ctx, t, 'l9', { y: 400, size: 100, weight: 900, maxWidth: 900, accent: [2] });
      const ws = ctx.wordTime('l9', 2).s;
      duaStatic(ctx, t, 0.78, 1 - 0.45 * at(t, ws - 0.1, ws + 0.3));
      const k = at(t, ws - 0.08, ws + 0.22, 'expoOut');
      if (k > 0) {
        X.save(); X.globalAlpha = Math.min(1, k * 1.5); X.translate(560, 1180); X.rotate(-0.14); const s = 1.18 - 0.18 * k; X.scale(s, s);
        X.strokeStyle = P.acc; X.lineWidth = 9; X.beginPath(); X.roundRect(-250, -105, 500, 210, 22); X.stroke();
        X.lineWidth = 3; X.beginPath(); X.roundRect(-232, -87, 464, 174, 14); X.stroke();
        ctx.text(X, 'ضعيف', 0, 6, { family: FAM, weight: 900, size: 140, color: P.acc });
        X.restore();
      }
    };
    FX.pageTurnRTL(ctx, t, { s: s0, dur: 0.8, A, B });
  } });
