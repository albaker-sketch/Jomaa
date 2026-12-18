import { desk, sayF, cup, GOLD, outro } from './_l.js';
// «فما زال يردد الآيات على نفسه حتى بكى» دمعة تنزل ← «وترك معصيته» الكأس تنكسر ← «وحسّن التوبة» نور فجر من تحت ← الختام
MOTION.scene({ id: 's8', draw(t, lt, ctx) {
  const { X, P, at } = ctx;
  const sT = ctx.wordTime('l19', 3).s, e = ctx.lineSpan('l19').e, ko = at(t, e + 0.6, e + 1.3, 'expoInOut');
  desk(ctx, t, at(t, sT - 0.2, sT + 1.5, 'cubicOut'));
  X.save(); X.globalAlpha *= 1 - ko;
  sayF(ctx, t, 'l18', { y: 380, size: 80, weight: 900, maxWidth: 940, accent: [7] });
  sayF(ctx, t, 'l19', { y: 640, size: 96, weight: 900, maxWidth: 940, accent: [3], accentColor: GOLD });
  const sB = ctx.wordTime('l18', 7).s, sK = ctx.wordTime('l19', 0).s;
  const kc = at(t, ctx.lineSpan('l18').s, ctx.lineSpan('l18').s + 0.6), brk = at(t, sK + 0.1, sK + 1.3, 'cubicIn');
  cup(ctx, 540, 1150, kc, brk);
  const u = at(t, sB, sB + 1.0, 'cubicIn');
  if (u > 0 && brk <= 0) { const y = 800 + u * 230; X.save(); X.globalAlpha *= 1 - at(u, 0.85, 1); X.fillStyle = '#9CC4D8'; X.beginPath(); X.moveTo(540, y - 34); X.bezierCurveTo(556, y - 8, 566, y + 6, 540, y + 16); X.bezierCurveTo(514, y + 6, 524, y - 8, 540, y - 34); X.fill(); X.restore(); }
  const kr = at(t, sT, sT + 1.4, 'cubicOut');
  if (kr > 0) { X.save(); X.globalAlpha *= kr; X.fillStyle = GOLD; X.beginPath(); X.arc(540, 1560 + (1 - kr) * 120, 150, Math.PI, 0); X.fill();
    X.strokeStyle = GOLD; X.lineWidth = 6; X.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 9; X.beginPath(); X.moveTo(540 + 185 * Math.cos(a), 1560 + 185 * Math.sin(a)); X.lineTo(540 + 235 * Math.cos(a), 1560 + 235 * Math.sin(a)); X.stroke(); } X.restore(); }
  X.restore();
  outro(ctx, t, e);
} });
