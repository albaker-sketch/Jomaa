import { bg, say, frame, orn } from './_lib.js';
import { crescent, spark } from './_r.js';
// الهوك: «أحدثه بعض الناس في هذا الشهر» + هلال ← «صلاة الرغائب» تنكتب بالقلم داخل إطار
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, at, FX } = ctx; bg(ctx, t);
    say(ctx, t, 'l1', { to: 7, y: 380, size: 84, weight: 900, maxWidth: 900, accent: [2] });
    const wm = ctx.wordTime('l1', 7).s;
    say(ctx, t, 'l1', { from: 8, to: 9, y: 820, size: 62, weight: 700, color: P.mut });
    crescent(ctx, 540, 640, 72, at(t, wm - 0.2, wm + 0.6, 'expoOut'), { color: P.hi });
    spark(ctx, 650, 590, 18, at(t, wm + 0.1, wm + 0.5, 'expoOut')); spark(ctx, 430, 700, 12, at(t, wm + 0.2, wm + 0.6, 'expoOut'));
    const ws = ctx.wordTime('l1', 10).s;
    frame(ctx, 110, 900, 860, 380, at(t, ws - 0.6, ws + 0.4, 'cubicOut'));
    if (t > ws - 0.1) FX.qalamWrite(ctx, t, { text: 'صلاة الرغائب', s: ws - 0.05, x: 540, y: 1120, size: 150, per: 0.05, accent: [1], nib: false });
    orn(ctx, 540, 1420, at(t, 0, 1.2), { scale: 1 });
  } });
