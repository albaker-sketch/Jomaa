import { sky, duneB, duneF, mix, FAM } from './_sky.js';
import { spark } from './_r.js';
// كفر: ليل بنجوم وهلال، وفجر يطلع من ورا الكثبان — «يا عبادي / إنكم تخطئون بالليل والنهار»
MOTION.scene({ id: 'c1',
  draw(t, lt, ctx) {
    const { X, W, H } = ctx; sky(ctx, 0);
    // شفق الفجر
    const h = X.createLinearGradient(0, 900, 0, 1560); h.addColorStop(0, 'rgba(222,150,108,0)'); h.addColorStop(1, 'rgba(236,166,100,0.85)'); X.fillStyle = h; X.fillRect(0, 900, W, 660);
    // شمس طالعة + أشعة
    X.save(); X.translate(540, 1500); X.strokeStyle = 'rgba(240,190,110,0.7)'; X.lineWidth = 6; X.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 9; X.beginPath(); X.moveTo(170 * Math.cos(a), 170 * Math.sin(a)); X.lineTo(215 * Math.cos(a), 215 * Math.sin(a)); X.stroke(); }
    X.fillStyle = '#E8A84F'; X.beginPath(); X.arc(0, 0, 140, 0, 6.283); X.fill(); X.restore();
    // كثبان فوق الشمس
    X.fillStyle = mix('#18273A', '#DAC7A0', 0.12); X.beginPath(); X.moveTo(0, H); for (let x = 0; x <= 1080; x += 20) X.lineTo(x, duneB(x, 0)); X.lineTo(1080, H); X.fill();
    const cF = mix('#0F1A28', '#C8AF82', 0.08), bx = 250, by = duneB(bx, 0) + 14; X.fillStyle = cF;
    X.beginPath(); X.arc(bx, by - 46, 46, Math.PI, 0); X.fill(); X.fillRect(bx - 56, by - 50, 112, 60);
    X.fillRect(bx + 74, by - 176, 20, 186); X.beginPath(); X.moveTo(bx + 70, by - 176); X.lineTo(bx + 84, by - 206); X.lineTo(bx + 98, by - 176); X.fill(); X.fillRect(bx + 68, by - 132, 32, 8);
    X.beginPath(); X.moveTo(0, H); for (let x = 0; x <= 1080; x += 20) X.lineTo(x, duneF(x, 0)); X.lineTo(1080, H); X.fill();
    // العنوان
    ctx.text(X, 'حديث قدسي', 540, 470, { family: FAM, weight: 700, size: 52, color: '#9DAABA' });
    for (const d of [1, -1]) { X.fillStyle = '#E2C47E'; X.fillRect(540 + d * 160 - (d < 0 ? 90 : 0), 468, 90, 3); }
    ctx.text(X, 'يا عبادي', 540, 680, { family: 'Aref Ruqaa', weight: 700, size: 230, color: '#E2C47E' });
    ctx.text(X, 'إنكم تخطئون', 540, 920, { family: FAM, weight: 900, size: 120, color: '#EDE6D3' });
    ctx.text(X, 'بالليل والنهار', 540, 1080, { family: FAM, weight: 900, size: 120, color: '#E2C47E' });
    spark(ctx, 165, 690, 26, 1, '#F3EBD6'); spark(ctx, 915, 640, 20, 1, '#F3EBD6');
  } });
