import { bg, say, FAM } from './_lib.js';
import { scholar } from './_r.js';
// الحافظ ابن رجب ← «الأحاديث المروية في فضل صلاة الرغائب» ← «في أول جمعة من شهر رجب» = أسبوع وجمعته مضوية
MOTION.scene({ id: 's6',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx; bg(ctx, t);
    say(ctx, t, 'l12', { y: 340, size: 86, weight: 900, maxWidth: 900, accent: [1, 2, 3] });
    const w = ctx.wordTime('l12', 2).s;
    scholar(ctx, 540, 500, 'ابن رجب', at(t, w - 0.15, w + 0.4, 'expoOut'), { w: 480, size: 92 });
    say(ctx, t, 'l13', { y: 1010, size: 66, weight: 900, maxWidth: 900, accent: [4, 5] });
    const s14 = ctx.lineSpan('l14').s, kj = at(t, ctx.wordTime('l14', 2).s - 0.1, ctx.wordTime('l14', 2).s + 0.4, 'expoOut');
    for (let i = 0; i < 7; i++) {
      const k = at(t, s14 - 0.2 + i * 0.05, s14 + 0.2 + i * 0.05, 'expoOut'); if (k <= 0) continue;
      const cx = 900 - i * 120, cy = 1270, fri = i === 5;
      X.save(); X.globalAlpha = k; X.beginPath(); X.roundRect(cx - 50, cy - 50, 100, 100, 18);
      X.fillStyle = fri && kj > 0.5 ? P.acc : '#FFFFFF'; X.fill(); X.lineWidth = 3; X.strokeStyle = P.hi; X.stroke(); X.restore();
    }
    ctx.text(X, 'أول جمعة', 300, 1390, { family: FAM, weight: 900, size: 56, color: P.acc, alpha: kj });
    ctx.text(X, 'من شهر رجب', 760, 1390, { family: FAM, weight: 700, size: 50, color: P.ink, alpha: at(t, ctx.wordTime('l14', 5).s - 0.1, ctx.wordTime('l14', 5).s + 0.3) });
  } });
