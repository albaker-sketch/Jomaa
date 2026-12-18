import { paper, blot, pill, highlight, FAM } from './_p.js';
// كفر: صحيفة — «أذنب عبدي ذنبًا» + بقعة حبر تنمسح بالممحاة + «اعمل ما شئت فقد غفرت لك» بالرقعة
MOTION.scene({ id: 'c1', draw(t, lt, ctx) {
  const { X, P } = ctx; paper(ctx, t);
  pill(ctx, 5, 'حديث شريف', 400, 0);
  ctx.text(X, 'أذنب عبدي ذنبًا', 540, 600, { family: FAM, weight: 900, size: 104, color: P.ink });
  // دائرة قلم حول «ذنبًا»
  const pts = []; for (let i = 0; i <= 40; i++) { const a = -0.6 - i / 40 * Math.PI * 2.15; pts.push([282 + 104 * Math.cos(a), 585 + 72 * Math.sin(a) + i * 0.4]); }
  ctx.drawPath(X, pts, 1, { width: 6, color: P.clay });
  blot(ctx, 540, 840, 92, 1, 0.5, 3);
  ctx.text(X, 'اعمل ما شِئت', 540, 1170, { family: 'Aref Ruqaa', weight: 700, size: 160, color: P.acc });
  ctx.text(X, 'فقد غفرت لك', 540, 1390, { family: 'Aref Ruqaa', weight: 700, size: 160, color: P.acc });
} });
