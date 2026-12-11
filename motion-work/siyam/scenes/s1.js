import { bg, say, card, orn, FAM } from './_lib.js';
import { crescent } from './_r.js';
// الهوك: «تخصيص رجب بالصيام» = ورقة تقويم رجب، وتحتها كبسولة «صيام» تنختم عليها
MOTION.scene({ id: 's1',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    say(ctx, t, 'l1', { y: 380, size: 92, weight: 900, maxWidth: 1000, accent: [1, 2] });
    const kr = at(t, 0.1, 0.8, 'expoOut');
    const w = 460, h = 520, x = 540 - w / 2, y = 640 + (1 - kr) * 60;
    X.save(); X.globalAlpha *= kr;
    card(ctx, x, y, w, h, { fill: '#FFFFFF', r: 36, shadow: true });
    X.save(); X.beginPath(); X.roundRect(x, y, w, 120, [36, 36, 0, 0]); X.fillStyle = P.acc; X.fill(); X.restore();
    for (const d of [-1, 1]) { X.fillStyle = P.ink; X.beginPath(); X.roundRect(540 + d * 120 - 10, y - 26, 20, 60, 10); X.fill(); }
    ctx.text(X, 'شهر', 540, y + 66, { family: FAM, weight: 700, size: 52, color: P.onAcc || P.bg });
    ctx.text(X, 'رجب', 540, y + 330, { family: FAM, weight: 900, size: 170, color: P.ink });
    X.restore();
    crescent(ctx, 540, y + 190, 44, at(t, 0.4, 1.0, 'expoOut'), { color: P.hi });
    const ws = ctx.wordTime('l1', 2).s, ks = at(t, ws - 0.1, ws + 0.35, 'expoOut');
    if (ks > 0) { X.save(); X.globalAlpha = ks; X.translate(540, 1270 + (1 - ks) * 30);
      X.fillStyle = P.ink; X.beginPath(); X.roundRect(-170, -60, 340, 120, 60); X.fill(); X.restore();
      ctx.text(X, 'صيام', 540, 1274 + (1 - ks) * 30, { family: FAM, weight: 900, size: 76, color: P.bg, alpha: ks }); }
    orn(ctx, 540, 1440, at(t, 0.2, 1.4), { scale: 0.9 });
  } });
