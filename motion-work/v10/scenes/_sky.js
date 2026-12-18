// عالم «الليل والنهار»: سماء واحدة متصلة عبر كل المشاهد، يتحكم فيها ضوء النهار D(t) المربوط بتوقيت الكلمات
import { say, FAM } from './_lib.js';
import { crescent, spark } from './_r.js';

const KF = [[0, 0], [19.55, 0], [19.9, 1], [20.6, 1], [21.5, 0.06], [24.4, 0.06], [26.6, 1], [35.22, 1], [35.5, 0], [35.85, 0], [36.15, 1], [36.9, 1], [37.9, 0.16], [44.6, 0.16], [46.5, 1], [999, 1]];
const sm = x => x * x * (3 - 2 * x);
export function D(t) {
  for (let i = 1; i < KF.length; i++) if (t <= KF[i][0]) { const [a, da] = KF[i - 1], [b, db] = KF[i]; return da + (db - da) * sm((t - a) / (b - a)); }
  return 1;
}
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export function mix(a, b, k) { const A = hex(a), B = hex(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',') + ')'; }
const tk = d => sm(Math.min(1, Math.max(0, (d - 0.38) / 0.24)));
/* ألوان النص حسب الضوء */
export const ink = t => mix('#EDE6D3', '#243950', tk(D(t)));
export const acc = t => mix('#E2C47E', '#6A2537', tk(D(t)));
export const mut = t => mix('#9DAABA', '#8C8068', tk(D(t)));

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const R = rng(7), STARS = Array.from({ length: 140 }, () => ({ x: R() * 1080, y: 160 + R() * 1180, r: 1.2 + R() * 2.6, p: R() * 6.28, f: 0.8 + R() * 1.6 }));
const BIG = [[150, 420], [930, 640], [120, 980], [960, 1180], [380, 230], [700, 1320]];

export const duneB = (x, t) => 1470 + 46 * Math.sin(x / 250 + 1 + t * 0.012) + 22 * Math.sin(x / 97 + 2);
export const duneF = (x, t) => 1600 + 40 * Math.sin(x / 190 + 2.4 - t * 0.018) + 16 * Math.sin(x / 71);

const cl = x => Math.min(1, Math.max(0, x));
export const moonK = t => 1 - sm(cl((D(t) - 0.15) / 0.4));
export function moonPos(t) { return [900, 262 + 160 * (1 - moonK(t))]; }
export const sunK = t => sm(cl((D(t) - 0.3) / 0.6));
export function sunPos(t) { return [180, 280 + 260 * (1 - sunK(t))]; }

export function sky(ctx, t) {
  const { X, W, H } = ctx, d = D(t);
  const g = X.createLinearGradient(0, 0, 0, 1600);
  g.addColorStop(0, mix('#0B1523', '#F5F0E6', d)); g.addColorStop(1, mix('#22344B', '#E5D8BD', d));
  X.fillStyle = g; X.fillRect(0, 0, W, H);
  // شفق الفجر عند الأفق
  const dawn = 4 * d * (1 - d);
  if (dawn > 0.01) { const h = X.createLinearGradient(0, 0, 0, 1550); h.addColorStop(0, `rgba(196,120,110,${0.18 * dawn})`); h.addColorStop(0.55, `rgba(222,150,108,${0.35 * dawn})`); h.addColorStop(1, `rgba(236,170,100,${0.75 * dawn})`); X.fillStyle = h; X.fillRect(0, 0, W, 1550); }
  // نجوم
  const ns = 1 - Math.min(1, d * 1.6);
  if (ns > 0.01) {
    X.fillStyle = '#F3EBD6';
    for (const s of STARS) { X.globalAlpha = ns * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.f + s.p))); X.beginPath(); X.arc(s.x, s.y, s.r, 0, 6.283); X.fill(); }
    X.globalAlpha = 1;
    BIG.forEach(([x, y], i) => spark(ctx, x, y, 16, ns * (0.55 + 0.45 * Math.sin(t * 1.3 + i * 1.7)), '#F3EBD6'));
  }
  // الهلال ينزل والشمس تطلع
  const [mx, my] = moonPos(t); if (moonK(t) > 0.01) crescent(ctx, mx, my, 66, 1, { color: '#EEE3C4', rot: -0.45, alpha: moonK(t) });
  const [sx, sy] = sunPos(t);
  if (sunK(t) > 0.01) {
    X.save(); X.globalAlpha *= sunK(t); X.translate(sx, sy); X.rotate(t * 0.15); X.strokeStyle = 'rgba(214,150,70,0.55)'; X.lineWidth = 5; X.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; X.beginPath(); X.moveTo(98 * Math.cos(a), 98 * Math.sin(a)); X.lineTo(128 * Math.cos(a), 128 * Math.sin(a)); X.stroke(); }
    X.rotate(-t * 0.15); X.fillStyle = mix('#C9843F', '#E2A64E', d); X.beginPath(); X.arc(0, 0, 76, 0, 6.283); X.fill(); X.restore();
  }
  // كثبان + مسجد صغير
  const cB = mix('#18273A', '#DAC7A0', d), cF = mix('#0F1A28', '#C8AF82', d);
  X.fillStyle = cB; X.beginPath(); X.moveTo(0, H); for (let x = 0; x <= 1080; x += 20) X.lineTo(x, duneB(x, t)); X.lineTo(1080, H); X.fill();
  const bx = 250, by = duneB(bx, t) + 14; X.fillStyle = cF;
  X.beginPath(); X.arc(bx, by - 46, 46, Math.PI, 0); X.fill(); X.fillRect(bx - 56, by - 50, 112, 60);
  X.fillRect(bx + 74, by - 176, 20, 186); X.beginPath(); X.moveTo(bx + 70, by - 176); X.lineTo(bx + 84, by - 206); X.lineTo(bx + 98, by - 176); X.fill(); X.fillRect(bx + 68, by - 132, 32, 8);
  X.fillStyle = cF; X.beginPath(); X.moveTo(0, H); for (let x = 0; x <= 1080; x += 20) X.lineTo(x, duneF(x, t)); X.lineTo(1080, H); X.fill();
}

/* say بألوان الضوء */
export function sayc(ctx, t, id, o = {}) {
  return say(ctx, t, id, Object.assign({ color: ink(t), accentColor: acc(t) }, o));
}

/* كلمة كبيرة بخط الرقعة تنكشف من اليمين */
export function ruqaa(ctx, t, str, x, y, s, o = {}) {
  const { X, at } = ctx, size = o.size || 180;
  const k = at(t, s - 0.05, s + (o.dur || 0.6), 'cubicOut'); if (k <= 0) return;
  const kOut = o.out != null ? at(t, o.out, o.out + 0.35, 'cubicIn') : 0; if (kOut >= 1) return;
  X.save(); X.font = `700 ${size}px "Aref Ruqaa"`; const w = X.measureText(str).width + 60;
  X.beginPath(); X.rect(x + w / 2 - w * k, 0, w * k + 10, 1920); X.clip();
  ctx.text(X, str, x, y - kOut * 30, { family: 'Aref Ruqaa', weight: 700, size, color: o.color || acc(t), alpha: (1 - kOut) * Math.min(1, k * 2) });
  X.restore();
}

/* حلقات نداء تتسع من نقطة */
export function rings(ctx, cx, cy, t, s, o = {}) {
  const { X } = ctx; const n = o.n || 3, life = o.life || 2.4;
  X.save(); X.strokeStyle = o.color || '#E2C47E'; X.lineWidth = o.lw || 3;
  for (let i = 0; i < n; i++) {
    const u = (t - s - i * (o.gap || 0.45)) / life; if (u <= 0 || u >= 1) continue;
    X.globalAlpha = (o.alpha ?? 0.45) * (1 - u); X.beginPath(); X.arc(cx, cy, (o.r0 || 80) + u * (o.r1 || 380), 0, 6.283); X.stroke();
  }
  X.restore();
}

/* الذنوب: نقاط باهتة تتجمع مع «تخطئون» وتصير نجوم ضوء طالعة مع «أغفر الذنوب جميعاً» */
const R2 = rng(31), SINS = Array.from({ length: 48 }, (_, i) => ({ x: 110 + R2() * 860, y: 1170 + R2() * 230, r: 7 + R2() * 9, d: i * 0.055 + R2() * 0.2, v: 380 + R2() * 520, w: (R2() - 0.5) * 120 }));
export function sins(ctx, t) {
  const { X, at } = ctx, s0 = ctx.wordTime('l4', 1).s, sF = ctx.wordTime('l5', 3).s;
  for (const p of SINS) {
    const kin = at(t, s0 + p.d, s0 + p.d + 0.35, 'backOut'); if (kin <= 0) continue;
    const u = at(t, sF + p.d * 0.5, sF + p.d * 0.5 + 1.6, 'cubicIn');
    if (u >= 1) continue;
    const x = p.x + p.w * u, y = p.y - p.v * u;
    if (u <= 0.02) { X.save(); X.globalAlpha *= 0.85; X.fillStyle = '#8A8790'; X.beginPath(); X.arc(x, y, p.r * kin, 0, 6.283); X.fill(); X.restore(); }
    else spark(ctx, x, y, p.r * 1.9, (1 - u) * Math.min(1, u * 6), '#F0D58F');
  }
}
export { FAM };

/* الختام */
export function outroDraw(ctx, t, e) {
  const { X, P, at } = ctx, outro = at(t, e + 0.6, e + 1.3, 'expoInOut'); if (outro <= 0) return outro;
  const lg = ctx.img('logo');
  if (lg) { const w = 520, h = w * lg.height / lg.width; X.save(); X.globalAlpha = outro; X.translate(540, 740); const sc = 0.94 + 0.06 * outro; X.scale(sc, sc); X.drawImage(lg, -w / 2, -h / 2, w, h); X.restore(); }
  const s2 = e + 1.1;
  ctx.text(X, 'تابعني لتتعلم المزيد', 540, 1180 + (1 - at(t, s2, s2 + 0.4, 'expoOut')) * 40, { family: FAM, weight: 900, size: 84, color: P.ink, alpha: at(t, s2, s2 + 0.4) });
  ctx.text(X, '@aj_albaker', 540, 1290, { family: FAM, weight: 700, size: 60, color: P.acc, alpha: at(t, s2 + 0.2, s2 + 0.6), dir: 'ltr' });
  ctx.text(X, 'شاركني تعليقك', 540, 1400, { family: FAM, weight: 700, size: 54, color: P.mut, alpha: at(t, s2 + 0.4, s2 + 0.8) });
  return outro;
}
