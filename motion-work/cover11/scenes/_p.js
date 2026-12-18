// عالم «صحيفة الأعمال»: ورقة دفتر، الذنب بقعة حبر والمغفرة ممحاة تمسحها، وأقلام تحديد وعلامات يد
import { say, FAM } from './_lib.js';
export { FAM };
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export function paper(ctx, t) {
  const { X, P, W, H } = ctx;
  X.fillStyle = P.bg; X.fillRect(0, 0, W, H);
  X.strokeStyle = 'rgba(30,43,58,0.075)'; X.lineWidth = 2;
  for (let y = 250; y < 1720; y += 78) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
  X.strokeStyle = 'rgba(142,43,43,0.32)'; X.lineWidth = 2.5;
  for (const x of [972, 982]) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, H); X.stroke(); }
  X.fillStyle = '#E2D7C0'; for (let y = 300; y < 1700; y += 260) { X.beginPath(); X.arc(46, y, 15, 0, 6.283); X.fill(); }
}

/* say + قلم تحديد / دائرة يد / خط تحت. o.hl:[i] o.ring:[i] o.uline:[i] (أرقام الكلمات بالسطر) */
export function sayp(ctx, t, id, o = {}) {
  const boxes = say(ctx, t, id, o); if (!boxes) return boxes;
  const a = o.from || 0, kOut = o.out != null ? ctx.at(t, o.out, o.out + 0.35) : 0;
  for (const b of boxes) {
    const wi = b.i + a, w = ctx.wordTime(id, wi), size = b.h / 1.3;
    if ((o.hl || []).includes(wi)) highlight(ctx, b, size, ctx.at(t, w.s + 0.1, w.s + 0.55, 'cubicOut') * (1 - kOut), o.hlColor);
    if ((o.ring || []).includes(wi)) penRing(ctx, b, size, ctx.at(t, w.s + 0.15, w.s + 0.75, 'cubicOut'), o.ringColor || ctx.P.clay, 1 - kOut);
    if ((o.uline || []).includes(wi)) penLine(ctx, b, size, ctx.at(t, w.s + 0.15, w.s + 0.6, 'cubicOut'), o.ulineColor || ctx.P.acc, 1 - kOut);
  }
  return boxes;
}
export function highlight(ctx, b, size, k, col) {
  const { X } = ctx; if (k <= 0) return;
  const xr = b.x + b.w + 12, xl = b.x - 12, x = xr - (xr - xl) * k;
  X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = col || '#F1D15E';
  X.beginPath(); X.moveTo(xr, b.base - size * 0.58); X.lineTo(x, b.base - size * 0.54); X.lineTo(x, b.base + size * 0.14); X.lineTo(xr, b.base + size * 0.1); X.closePath(); X.fill(); X.restore();
}
export function penRing(ctx, b, size, k, col, alpha = 1) {
  if (k <= 0) return; const { X } = ctx; const cx = b.x + b.w / 2, cy = b.base - size * 0.3, rx = b.w / 2 + 26, ry = size * 0.62, pts = [];
  for (let i = 0; i <= 40; i++) { const a = -0.6 - i / 40 * Math.PI * 2.15, j = 1 + 0.04 * Math.sin(i * 1.7); pts.push([cx + rx * j * Math.cos(a), cy + ry * j * Math.sin(a) + i * 0.4]); }
  X.save(); X.globalAlpha *= alpha; ctx.drawPath(X, pts, k, { width: 5, color: col }); X.restore();
}
export function penLine(ctx, b, size, k, col, alpha = 1) {
  if (k <= 0) return; const { X } = ctx; const y = b.base + size * 0.22, pts = [];
  for (let i = 0; i <= 12; i++) pts.push([b.x + b.w + 10 - i / 12 * (b.w + 20), y + 4 * Math.sin(i * 1.3)]);
  X.save(); X.globalAlpha *= alpha; ctx.drawPath(X, pts, k, { width: 6, color: col }); X.restore();
}

/* بقعة حبر تنتشر مع الذنب، وممحاة تمسحها مع المغفرة (e 0..1 من اليمين لليسار) */
export function blot(ctx, cx, cy, r, k, e, seed) {
  const { X, P, at } = ctx; if (k <= 0 || e >= 1) return;
  const R = rng(seed), ph = [R() * 6, R() * 6, R() * 6], g = at(k, 0, 1, 'backOut');
  const ex = cx + r * 2.3 - e * r * 4.6;
  X.save();
  if (e > 0) { X.beginPath(); X.rect(0, 0, ex, 1920); X.clip(); }
  X.fillStyle = P.ink; X.globalAlpha *= 0.9; X.beginPath();
  for (let i = 0; i <= 48; i++) { const a = i / 48 * 6.283, rr = r * g * (1 + 0.16 * Math.sin(3 * a + ph[0]) + 0.09 * Math.sin(7 * a + ph[1]) + 0.05 * Math.sin(13 * a + ph[2])); X[i ? 'lineTo' : 'moveTo'](cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
  X.fill();
  for (let i = 0; i < 9; i++) { const a = R() * 6.283, d = r * (1.25 + R() * 0.7) * g, s = r * (0.05 + R() * 0.09) * at(k, 0.3, 1); X.beginPath(); X.arc(cx + d * Math.cos(a), cy + d * Math.sin(a), s, 0, 6.283); X.fill(); }
  X.restore();
  if (e > 0 && e < 1) { // الممحاة
    X.save(); X.translate(ex + 30, cy + Math.sin(e * 40) * 18); X.rotate(-0.25);
    X.fillStyle = '#E79E96'; X.beginPath(); X.roundRect(-38, -40, 76, 90, 12); X.fill();
    X.fillStyle = '#2F5F7E'; X.beginPath(); X.roundRect(-40, -150, 80, 118, 10); X.fill();
    X.fillStyle = 'rgba(255,255,255,0.35)'; X.fillRect(-28, -140, 12, 98);
    X.restore();
    X.fillStyle = 'rgba(200,140,130,0.6)'; const R2 = rng(seed + 9);
    for (let i = 0; i < 8; i++) { const x = ex + 60 + R2() * r * 1.6, y = cy - r * 0.8 + R2() * r * 1.6; X.beginPath(); X.arc(x, y + e * 30, 4, 0, 6.283); X.fill(); }
  }
}

export function check(ctx, x, y, s, k, col) {
  if (k <= 0) return; ctx.drawPath(ctx.X, [[x - s * 0.5, y - s * 0.02], [x - s * 0.15, y + s * 0.36], [x + s * 0.55, y - s * 0.46]], k, { width: s * 0.14, color: col || ctx.P.acc, smooth: false });
}
/* كبسولة صغيرة فوق */
export function pill(ctx, t, str, y, s, o = {}) {
  const { X, P, at } = ctx, k = at(t, s, s + 0.5, 'expoOut'); if (k <= 0) return;
  X.save(); X.globalAlpha *= k * (o.alpha ?? 1); X.translate(0, (1 - k) * 30);
  X.font = `700 50px "Tajawal"`; const w = X.measureText(str).width + 90;
  X.fillStyle = o.fill || P.ink; X.beginPath(); X.roundRect(540 - w / 2, y - 48, w, 92, 46); X.fill();
  ctx.text(X, str, 540, y + 2, { family: FAM, weight: 700, size: 50, color: P.bg });
  X.restore();
}
/* عبارة بالرقعة تنكشف من اليمين */
export function ruqaa(ctx, t, str, x, y, s, o = {}) {
  const { X, P, at } = ctx, size = o.size || 170;
  const k = at(t, s - 0.05, s + (o.dur || 0.8), 'cubicOut'); if (k <= 0) return;
  X.save(); X.font = `700 ${size}px "Aref Ruqaa"`; const w = X.measureText(str).width + 60;
  X.beginPath(); X.rect(x + w / 2 - w * k, 0, w * k + 10, 1920); X.clip();
  ctx.text(X, str, x, y, { family: 'Aref Ruqaa', weight: 700, size, color: o.color || P.acc, alpha: Math.min(1, k * 2) });
  X.restore();
}
/* الختام */
export function outro(ctx, t, e) {
  const { X, P, at } = ctx, k = at(t, e + 0.6, e + 1.3, 'expoInOut'); if (k <= 0) return k;
  const lg = ctx.img('logo');
  if (lg) { const w = 520, h = w * lg.height / lg.width; X.save(); X.globalAlpha = k; X.translate(540, 740); const sc = 0.94 + 0.06 * k; X.scale(sc, sc); X.drawImage(lg, -w / 2, -h / 2, w, h); X.restore(); }
  const s2 = e + 1.1;
  ctx.text(X, 'تابعني لتتعلم المزيد', 540, 1180 + (1 - at(t, s2, s2 + 0.4, 'expoOut')) * 40, { family: FAM, weight: 900, size: 84, color: P.ink, alpha: at(t, s2, s2 + 0.4) });
  ctx.text(X, '@aj_albaker', 540, 1290, { family: FAM, weight: 700, size: 60, color: P.acc, alpha: at(t, s2 + 0.2, s2 + 0.6), dir: 'ltr' });
  ctx.text(X, 'شاركني تعليقك', 540, 1400, { family: FAM, weight: 700, size: 54, color: P.mut, alpha: at(t, s2 + 0.4, s2 + 0.8) });
  return k;
}
/* بقعة مربوطة بكلمتين: [line,i] تظهر، [line,i] تنمسح */
export function stain(ctx, t, ap, er, seed, cy = 1150, r = 105) {
  const a = ctx.wordTime(ap[0], ap[1]).s, b = er ? ctx.wordTime(er[0], er[1]).s + 0.1 : 1e9;
  blot(ctx, 540, cy, r, ctx.at(t, a, a + 0.7), ctx.at(t, b, b + 1.3, 'cubicInOut'), seed);
}
