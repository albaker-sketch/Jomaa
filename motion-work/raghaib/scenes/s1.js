import { bg, say, frame, card, orn, FAM } from './_lib.js';
import { crescent } from './_r.js';
// الهوك: «في هذا الشهر» = ورقة تقويم «شهر رجب» ← «صلاة الرغائب» تنكشف داخل إطار
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    say(ctx, t, 'l1', { to: 7, y: 330, size: 80, weight: 900, maxWidth: 900, accent: [2] });
    // ورقة التقويم
    const wm = ctx.wordTime('l1', 6).s, kr = at(t, wm - 0.15, wm + 0.45, 'expoOut');
    if (kr > 0) {
      const w = 320, h = 330, x = 540 - w / 2, y = 545 + (1 - kr) * 50;
      X.save(); X.globalAlpha *= kr;
      card(ctx, x, y, w, h, { fill: '#FFFFFF', r: 30, shadow: true });
      X.save(); X.beginPath(); X.roundRect(x, y, w, 90, [30, 30, 0, 0]); X.fillStyle = P.acc; X.fill(); X.restore();
      for (const d of [-1, 1]) { X.fillStyle = P.ink; X.beginPath(); X.roundRect(540 + d * 85 - 8, y - 20, 16, 46, 8); X.fill(); }
      ctx.text(X, 'شهر', 540, y + 50, { family: FAM, weight: 700, size: 44, color: P.onAcc || P.bg });
      ctx.text(X, 'رجب', 540, y + 240, { family: FAM, weight: 900, size: 120, color: P.ink });
      X.restore();
      crescent(ctx, 540, y + 140, 34, at(t, wm + 0.1, wm + 0.6, 'expoOut'), { color: P.hi });
    }
    say(ctx, t, 'l1', { from: 8, to: 9, y: 945, size: 60, weight: 700, color: P.mut });
    // «صلاة الرغائب»: إطار + كشف من اليمين لليسار
    const ws = ctx.wordTime('l1', 10).s;
    frame(ctx, 110, 1000, 860, 330, at(t, ws - 0.6, ws + 0.4, 'cubicOut'));
    const kt = at(t, ws - 0.05, ctx.wordTime('l1', 11).e - 0.1, 'cubicInOut');
    if (kt > 0) {
      X.save(); X.beginPath(); X.rect(960 - 840 * kt, 1005, 840 * kt + 10, 320); X.clip();
      const L = this.L || (this.L = ctx.text.layout(X, 'صلاة الرغائب', { family: FAM, weight: 900, size: 130, maxWidth: 820 }));
      ctx.text.drawLayout(X, L, 540, 1210, { align: 'center', perWord: i => ({ color: i === 1 ? P.acc : P.ink }) });
      X.restore();
    }
    orn(ctx, 540, 1440, at(t, 0, 1.2), { scale: 0.9 });
  } });
