// عالم «رسالة عمر»: مكتب خشب بضوء شمعة، خريطة المدينة ← الشام، رقّ وريشة، وآيات بخط المصحف
import { tokens, FAM } from './_lib.js';
export { FAM };
export const PARCH = '#EADCBC', PINK = '#2A1F18', GOLD = '#D9A955', WAX = '#B5463C', QF = 'Amiri Quran';
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export function desk(ctx, t, warm = 0) {
  const { X, W, H } = ctx;
  X.fillStyle = '#221913'; X.fillRect(0, 0, W, H);
  X.save(); X.strokeStyle = 'rgba(120,85,55,0.10)'; X.lineWidth = 3;
  for (let i = 0; i < 26; i++) { const y0 = i * 78 + 20; X.beginPath(); for (let x = 0; x <= 1080; x += 30) X.lineTo(x, y0 + 10 * Math.sin(x / 170 + i * 1.3) + 6 * Math.sin(x / 53 + i)); X.stroke(); }
  X.restore();
  const f = 1 + 0.03 * Math.sin(t * 7.1) + 0.02 * Math.sin(t * 12.7);
  const g = X.createRadialGradient(540, 700, 80, 540, 800, 1100 * f); g.addColorStop(0, 'rgba(255,190,110,0.20)'); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  if (warm > 0) { const h = X.createLinearGradient(0, 700, 0, 1920); h.addColorStop(0, 'rgba(230,160,80,0)'); h.addColorStop(1, `rgba(230,160,80,${0.35 * warm})`); X.fillStyle = h; X.fillRect(0, 700, W, 1220); }
}

/* كلام السطر كلمة كلمة بأي خط. o: {x,y,size,family,weight,color,accent,accentColor,maxWidth,lh,from,to,out,ink(حبر يظهر بدل الطلوع)} */
const LC = new Map();
export function sayF(ctx, t, id, o = {}) {
  const { X, P, at } = ctx; let tk = tokens(ctx, id); const a = o.from || 0, b = o.to ?? tk.length - 1; tk = tk.slice(a, b + 1);
  const size = o.size || 80, fam = o.family || FAM, key = [id, a, b, size, fam, o.maxWidth, o.weight].join(':');
  if (!LC.has(key)) LC.set(key, ctx.text.layout(X, tk.map(w => w.w).join(' '), { family: fam, weight: o.weight || 700, size, maxWidth: o.maxWidth || 900, lineHeight: o.lh || 1.5 }));
  const L = LC.get(key), kOut = o.out != null ? at(t, o.out, o.out + 0.35, 'cubicIn') : 0; if (kOut >= 1) return null;
  return ctx.text.drawLayout(X, L, o.x ?? 540, o.y, { align: o.align || 'center', perWord: (i) => {
    const w = tk[i], k = at(t, w.s - 0.1, w.s + (o.ink ? 0.5 : 0.3), o.ink ? 'cubicOut' : 'expoOut');
    if (k <= 0) return { alpha: 0 };
    const acc = (o.accent || []).includes(i + a), col = acc ? (o.accentColor || P.acc) : (o.color || P.ink);
    return o.ink ? { reveal: k, alpha: 1 - kOut, color: col } : { clipUp: 1, dy: (1 - k) * size * 0.6 - kOut * 30, alpha: 1 - kOut, color: col };
  } });
}

/* خريطة: الشام فوق والمدينة تحت وطريق منقّط */
export const SHAM = [700, 820], MAD = [370, 1370];
const CTRL = [180, 1000];
export function routePt(u) { const [ax, ay] = MAD, [bx, by] = SHAM, [cx, cy] = CTRL; const v = 1 - u; return [v * v * ax + 2 * v * u * cx + u * u * bx, v * v * ay + 2 * v * u * cy + u * u * by]; }
export function map(ctx, t, k) {
  const { X, at } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.5);
  // ورقة الخريطة
  X.fillStyle = 'rgba(234,220,188,0.07)'; X.strokeStyle = 'rgba(217,169,85,0.35)'; X.lineWidth = 3; X.beginPath(); X.roundRect(110, 680, 860, 840, 30); X.fill(); X.stroke();
  X.strokeStyle = 'rgba(217,169,85,0.12)'; X.lineWidth = 2; for (let i = 1; i < 6; i++) { X.beginPath(); X.moveTo(110 + i * 143, 680); X.lineTo(110 + i * 143, 1520); X.stroke(); }
  // الطريق
  const n = 40, ku = at(k, 0.2, 1); X.fillStyle = GOLD;
  for (let i = 0; i <= n * ku; i++) { const [x, y] = routePt(i / n); X.beginPath(); X.arc(x, y, 5, 0, 6.283); X.fill(); }
  X.restore();
  pin(ctx, ...MAD, 'المدينة', at(k, 0.1, 0.5, 'backOut'), 'below');
  pin(ctx, ...SHAM, 'الشام', at(k, 0.6, 1, 'backOut'), 'above');
}
function pin(ctx, x, y, name, k, pos) {
  const { X } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k); X.fillStyle = WAX; X.beginPath(); X.arc(x, y, 18 * k, 0, 6.283); X.fill();
  X.strokeStyle = GOLD; X.lineWidth = 3; X.beginPath(); X.arc(x, y, 30 * k, 0, 6.283); X.stroke(); X.restore();
  ctx.text(X, name, x, pos === 'below' ? y + 80 : y - 52, { family: FAM, weight: 700, size: 46, color: GOLD, alpha: Math.min(1, k) });
}

export function person(ctx, x, y, k, col, s = 1) {
  const { X } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k); X.translate(x, y); X.scale(s * k, s * k); X.fillStyle = col;
  X.beginPath(); X.arc(0, -20, 15, 0, 6.283); X.fill(); X.beginPath(); X.arc(0, 22, 26, Math.PI, 0); X.fill(); X.restore();
}

/* رقّ: ورقة بلفّتين فوق وتحت. k يفتح من النص */
export function scroll(ctx, cx, cy, w, h, k) {
  const { X } = ctx; if (k <= 0) return; const hh = h * k;
  X.save(); X.fillStyle = PARCH; X.shadowColor = 'rgba(0,0,0,0.35)'; X.shadowBlur = 40; X.shadowOffsetY = 16;
  X.beginPath(); X.rect(cx - w / 2, cy - hh / 2, w, hh); X.fill(); X.shadowColor = 'transparent';
  X.strokeStyle = 'rgba(138,106,69,0.45)'; X.lineWidth = 3; X.strokeRect(cx - w / 2 + 26, cy - hh / 2 + 10, w - 52, hh - 20);
  for (const d of [-1, 1]) { const y = cy + d * hh / 2; const g = X.createLinearGradient(0, y - 26, 0, y + 26); g.addColorStop(0, '#C9B48A'); g.addColorStop(0.5, '#F3E7CB'); g.addColorStop(1, '#B49A6C'); X.fillStyle = g; X.beginPath(); X.roundRect(cx - w / 2 - 22, y - 26, w + 44, 52, 26); X.fill(); }
  X.restore();
}

/* ريشة كتابة عند نقطة */
export function quill(ctx, x, y, k) {
  const { X } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 2); X.translate(x, y); X.rotate(-0.7);
  X.fillStyle = '#F3EAD6'; X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(30, -60, 40, -170, 10, -260); X.bezierCurveTo(-20, -180, -30, -70, 0, 0); X.fill();
  X.strokeStyle = 'rgba(42,31,24,0.6)'; X.lineWidth = 3; X.beginPath(); X.moveTo(0, 0); X.lineTo(8, -240); X.stroke();
  X.strokeStyle = 'rgba(42,31,24,0.25)'; X.lineWidth = 2; for (let i = 1; i < 9; i++) { const yy = -40 - i * 22; X.beginPath(); X.moveTo(3, yy); X.lineTo(22, yy - 14); X.moveTo(3, yy); X.lineTo(-16, yy - 12); X.stroke(); }
  X.restore();
}

/* ظرف بختم شمع */
export function envelope(ctx, x, y, s, k, open = 0) {
  const { X } = ctx; if (k <= 0) return;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.5); X.translate(x, y); X.scale(s, s);
  X.fillStyle = PARCH; X.beginPath(); X.roundRect(-90, -58, 180, 116, 8); X.fill();
  X.strokeStyle = 'rgba(138,106,69,0.7)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-90, 58); X.lineTo(0, 0); X.lineTo(90, 58); X.stroke();
  X.fillStyle = '#DCCAA2'; X.beginPath(); X.moveTo(-90, -58); X.lineTo(0, -58 + 70 * (1 - 2 * open)); X.lineTo(90, -58); X.fill(); X.stroke();
  if (open < 0.5) { X.fillStyle = WAX; X.beginPath(); X.arc(0, 8 - 60 * open, 20, 0, 6.283); X.fill(); }
  X.restore();
}

/* كأس (المعصية) — تنكسر مع k2 */
export function cup(ctx, x, y, k, brk = 0) {
  const { X } = ctx; if (k <= 0) return;
  const shape = (g) => { g.beginPath(); g.moveTo(-70, -110); g.lineTo(70, -110); g.bezierCurveTo(70, -20, 30, 10, 10, 20); g.lineTo(10, 90); g.lineTo(55, 110); g.lineTo(-55, 110); g.lineTo(-10, 90); g.lineTo(-10, 20); g.bezierCurveTo(-30, 10, -70, -20, -70, -110); g.closePath(); };
  if (brk <= 0) { X.save(); X.globalAlpha *= Math.min(1, k); X.translate(x, y); X.strokeStyle = WAX; X.lineWidth = 6; shape(X); X.stroke();
    X.fillStyle = 'rgba(181,70,60,0.35)'; X.beginPath(); X.moveTo(-62, -70); X.lineTo(62, -70); X.bezierCurveTo(55, -20, 25, 5, 0, 12); X.bezierCurveTo(-25, 5, -55, -20, -62, -70); X.fill(); X.restore(); return; }
  const R = rng(5);
  for (let i = 0; i < 7; i++) { const a = R() * 6.28, v = 120 + R() * 260, dx = Math.cos(a) * v * brk, dy = Math.sin(a) * v * brk * 0.5 + 500 * brk * brk;
    X.save(); X.globalAlpha *= 1 - brk; X.translate(x + dx, y + dy); X.rotate((R() - 0.5) * 6 * brk); X.strokeStyle = WAX; X.lineWidth = 6; X.beginPath(); X.moveTo(-20 - R() * 20, 0); X.lineTo(R() * 10, -20 - R() * 20); X.lineTo(20 + R() * 20, R() * 10); X.stroke(); X.restore(); }
}

export function outro(ctx, t, e) {
  const { X, P, at } = ctx, k = at(t, e + 0.6, e + 1.3, 'expoInOut'); if (k <= 0) return k;
  const lg = ctx.img('logoSand') || ctx.img('logo');
  if (lg) { const w = 520, h = w * lg.height / lg.width; X.save(); X.globalAlpha = k; X.translate(540, 740); const sc = 0.94 + 0.06 * k; X.scale(sc, sc); X.drawImage(lg, -w / 2, -h / 2, w, h); X.restore(); }
  const s2 = e + 1.1;
  ctx.text(X, 'تابعني لتتعلم المزيد', 540, 1180 + (1 - at(t, s2, s2 + 0.4, 'expoOut')) * 40, { family: FAM, weight: 900, size: 84, color: P.ink, alpha: at(t, s2, s2 + 0.4) });
  ctx.text(X, '@aj_albaker', 540, 1290, { family: FAM, weight: 700, size: 60, color: P.acc, alpha: at(t, s2 + 0.2, s2 + 0.6), dir: 'ltr' });
  ctx.text(X, 'شاركني تعليقك', 540, 1400, { family: FAM, weight: 700, size: 54, color: P.mut, alpha: at(t, s2 + 0.4, s2 + 0.8) });
  return k;
}
