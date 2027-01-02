DD.def(X=>{const {MOVES,SIG}=X;
/* a4: ท่าซิกเนเจอร์ 12 คน  P22 P99 R26 P287 P247 P138 P19 P448 P419 P415 R14 P227 */
{
  const H = MOVES.h, { K, S, A, arm, PT, REST, fly, headPt, handPt, hop, pulse, wob, add, EZ, cl, lp, onHead, TAU } = H, { sin, cos, PI, max, min, abs, hypot } = Math, RAD = PI / 180;
  /* วางจุด (dx,dy) ของมือให้แตะ (X,Y) พอดี */
  const W = (X, Y, ha, dx, dy, ex, ey) => { const c = cos(ha * RAD), s = sin(ha * RAD), x = X - (dx * c - dy * s), y = Y - (dx * s + dy * c), l = hypot(ex - x, ey - y); if (l > 154) { ex = x + (ex - x) * 154 / l; ey = y + (ey - y) * 154 / l; } return [x, y, ex, ey, ha]; };
  const on = (t, a, b, f = .22) => cl((t - a) / f) * cl((b - t) / f);
  const hd = (p, t, r, x, y) => { if (r) p.head.rot += K(t, ...r); if (x) p.head.x += K(t, ...x); if (y) p.head.y += K(t, ...y); };
  const bod = (p, t, hip, lean) => { if (hip) p.hip += K(t, ...hip); if (lean) p.lean += K(t, ...lean); };
  const leg = (p, L, R, sq) => { const l = H.legs(p); if (L) Object.assign(l.L, L); if (R) Object.assign(l.R, R); if (sq != null) l.squat = cl(sq); };
  const eye = (p, l, r) => { p.face.eyeL = l; p.face.eyeR = r === undefined ? l : r; };
  /* ค้างโพสแบบยังหายใจ: สะโพก ลำตัว หัว เหลื่อมกัน */
  const live = (p, t, t0, a = 1) => { const k = cl((t - t0) / .5) * a, w = (t - t0) * TAU / 2.5; H.breathe(p, t, 2.7, .7); p.hip += 4 * k * sin(w); p.lean -= .7 * k * sin(w - .5); p.head.rot += 1.5 * k * sin(w - 1); p.head.x += 1.6 * k * sin(w - .8); return [3 * k * sin(w - 1.3), 3 * k * sin(w * 2 - .6)]; };
  const cam = (...k) => t => { const v = K(t, ...k.map(q => [q[0], [q[1], q[2], q[3] || 543, q[4] || 0], q[5]])); return { z: v[0], y: v[1], x: v[2], rot: v[3] }; };
  const { glow, al, mix, rn, poly } = SIG;
  const mirx = x => 1086 - x, LOW = [418, 806, 438, 694, 14];

  /* ================= P22 ซัมเมอร์: ปกหนังทับทิม แคคตัสออกดอก ================= */
  /* ดอกแคคตัสยักษ์บานหลังตัว o = 0 ตูม 1 บาน */
  const bloom = (g, W, H, t, C, o, h) => { g.save(); g.translate(W / 2, H * .4); for (let r = 2; r >= 0; r--) { const n = 13, L = H * (.24 + r * .12) * lp(.35, 1, o), w = W * (.085 + r * .03); for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU + r * .24 + sin(t * .5 + r) * .03 + (1 - o) * .5); const q = g.createLinearGradient(0, 0, 0, -L); q.addColorStop(0, mix(C[1], C[3], .35)); q.addColorStop(1, mix(C[3], C[2], .25 + (2 - r) * .18)); g.fillStyle = q; g.globalAlpha = .55 + (2 - r) * .1; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w, -L * .35, -w * .8, -L * .82, 0, -L); g.bezierCurveTo(w * .8, -L * .82, w, -L * .35, 0, 0); g.fill(); g.globalAlpha = .5 + h * .4; g.lineWidth = W * .004; g.strokeStyle = '#e9b596'; g.stroke(); g.restore(); } } g.restore(); glow(g, W / 2, H * .4, W * .5, C[2], .4 + h * .3); };
  /* ผ้านวมข้าวหลามตัดกุ๊นโรสโกลด์ แสงอุ่นกลางห้อง */
  const quilt = (g, W, H, t, C, h) => { const s = W / 4.2; for (let y = -1; y < H / s * 2 + 1; y++) for (let x = -1; x < 6; x++) { const cx = (x + (y & 1) * .5) * s, cy = y * s * .62, d = hypot(cx - W / 2, cy - H * .42) / W, a = .24 * (.5 + .5 * sin(d * 7 - t * 2.2)); g.fillStyle = al(C[2], .05 + a + h * .1); poly(g, [[cx, cy - s * .58], [cx + s * .46, cy], [cx, cy + s * .58], [cx - s * .46, cy]]); g.fillStyle = al('#f0c3a4', .75); g.beginPath(); g.arc(cx + s * .5, cy, W * .007, 0, 7); g.fill(); } glow(g, W / 2, H * .42, W * .6, C[2], .5 + .1 * sin(t * 2.4) + h * .2); };
  /* เติมข้างกระโปรงที่ชั้นแขนของเครื่องวาดกัดหายไปตอนยกมือ (วาดหลังตัว เห็นเฉพาะช่องที่แหว่ง) */
  H.sprite('a4_hem', g => { const q = g.createLinearGradient(-40, 0, 50, 0); q.addColorStop(0, '#9a3c49'); q.addColorStop(.35, '#a03c4a'); q.addColorStop(.6, '#8f2c3c'); q.addColorStop(1, '#8a2738'); g.fillStyle = q; g.beginPath(); g.moveTo(14, -72); g.bezierCurveTo(4, -40, -22, 0, -32, 62); g.lineTo(60, 66); g.lineTo(60, -72); g.fill(); g.lineWidth = 1.4; g.strokeStyle = '#d99a78'; g.beginPath(); g.moveTo(24, -70); g.quadraticCurveTo(6, -10, 0, 64); g.stroke(); });
  const hem = p => { return; const q = Object.assign({}, p, { lean: 0 }); [0, 1].forEach(k => { const a = H.place(q, k ? 690 : 396, 836); p.fx.push({ k: k ? 'a4_hemR' : 'a4_hem', x: a.x, y: a.y, r: 40, a: 1, rot: 0, s: 0, z: 'back' }); }); };
  H.sprite('a4_hemR', g => { g.scale(-1, 1); const q = g.createLinearGradient(-40, 0, 50, 0); q.addColorStop(0, '#9a3c49'); q.addColorStop(.35, '#a03c4a'); q.addColorStop(.6, '#8f2c3c'); q.addColorStop(1, '#8a2738'); g.fillStyle = q; g.beginPath(); g.moveTo(14, -72); g.bezierCurveTo(4, -40, -22, 0, -32, 62); g.lineTo(60, 66); g.lineTo(60, -72); g.fill(); g.lineWidth = 1.4; g.strokeStyle = '#d99a78'; g.beginPath(); g.moveTo(24, -70); g.quadraticCurveTo(6, -10, 0, 64); g.stroke(); });
  SIG.add('P22', {
    a: { n: 'ลืมคิว แต่ไม่ลืมสวย', dur: 4.6, hit: 1.75, bits: 'petal', c: ['#6b4038', '#c08a74', '#fff0d6', '#f3c9a6'],
      bg: (g, W, H, t, C, h) => bloom(g, W, H, t, C, K(t, [.9, 0], [1.75, .12], [2.25, 1, 'back']), h),
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2), sh = pulse(t, 2.75, .2) + pulse(t, 3.15, .2) * .8;
        hd(p, t, [[0, 0], [.45, -8, 'back'], [.95, -7], [1.38, 5], [1.78, -9, 'back'], [3.3, -7], [3.75, 8, 'back'], [4.6, 7]], [[0, 0], [.45, -8, 'back'], [1.35, 4], [1.8, -5, 'back'], [3.75, 4]], [[0, 0], [.4, -4, 'out'], [1.35, 15], [1.78, -9, 'back'], [3.2, -6], [3.8, 0]]);
        bod(p, t, [[0, 0], [.5, 8], [1.3, -12], [1.68, 20, 'back'], [3.5, 18], [3.9, -12, 'back'], [4.6, -11]], [[0, 0], [.5, 2], [1.3, 2.5], [1.74, -4, 'back'], [3.5, -3.4], [3.95, 2.4, 'back']]); p.head.y += sh * 3; p.chest += sh * .5;
        leg(p, { x: K(t, [1.4, 0], [1.75, -14, 'back']) }, { x: K(t, [1.4, 0], [1.75, 22, 'back'], [3.5, 22], [3.9, 6]), knee: K(t, [1.5, 0], [1.8, .35], [3.5, .35], [3.9, 0]) }, K(t, [.9, 0], [1.32, .22], [1.68, 0, 'back']));
        const lip = W(528, 470, 214, 0, 70, 418, 686), dn = [470, 756, 420, 700, -30], col = [410, 628, 350, 738, 168], f = d => { const v = A(t - d, [0, REST], [.42, d ? [470, 730, 424, 700, -50] : lip, 'back', 24], [.95, d ? [470, 730, 424, 700, -50] : lip], [1.36, dn, 'io', 20], [1.75, col, 'back', 24], [4.6, col]); v[1] -= sh * 12; v[3] -= sh * 8; v[1] += dy; return v; };
        p.L = arm(f(0), S(t, [0, 'rest'], [.15, 'flat:back'], [1.2, 'fist']), 'face'); p.R = arm(f(.04), S(t, [0, 'rest'], [1.2, 'fist']), S(t, [0, 'body'], [1.5, 'face']), 1); p.L = onHead(p, p.L, on(t, .25, 1.05, .15));
        eye(p, S(t, [0, null], [.28, 'wide'], [.95, 'close'], [1.95, 'half'], [3.1, null], [3.75, 'happy'])); p.face.mouth = S(t, [0, null], [.28, 'o'], [1, 'u'], [1.75, 'smirk'], [3.7, 'laugh']); p.face.brow = S(t, [0, null], [.28, 'up'], [1, null], [1.9, 'cocky'], [3.6, null]); p.look = { x: S(t, [0, 0], [.3, 1], [.95, 0]), y: 0 }; p.face.blush = .4; p.hair.swing = K(t, [1.3, .3], [1.8, -.8, 'snap'], [2.7, 0]); p.hair.lift = pulse(t, 1.75, .3) * .6; hem(p); return p; },
      cam: cam([0, 1.1, 720], [1.5, 1.05, 740], [1.8, 1.62, 560, 543, -4, 'snap'], [4.6, 1.85, 520, 543, 2]) },
    b: { n: 'มานี่ เดี๋ยวกอดเอง', dur: 3.1, hit: 1.1, bits: 'glitter', c: ['#7a4a44', '#cf9a86', '#fff2dc', '#f6c9a4'], bg: quilt,
      pose(t) {
        const p = H.base(); H.breathe(p, t, 2.6, .8); const s = sin((t - 1.2) * TAU / 1.5) * K(t, [1.2, 0], [1.7, 1]);
        p.hip = -s * 11; p.lean = s * 2.6; hd(p, t, [[0, 0], [.5, -5, 'back'], [1.18, 9, 'back'], [3.1, 8]], [[.5, 0], [1.2, 7, 'back']], [[0, 0], [.5, -8, 'out'], [1.18, 10, 'back'], [3.1, 8]]); p.head.rot += sin((t - 1.45) * TAU / 1.5) * 4 * K(t, [1.2, 0], [1.8, 1]); p.chest += pulse(t, .5, .4) * .6;
        leg(p, { x: K(t, [.3, 0], [.6, -12], [1.1, 0]), lift: max(0, s) * 10 }, { x: K(t, [.3, 0], [.6, 12], [1.1, 0]), lift: max(0, -s) * 10 }, K(t, [0, 0], [.25, .12], [.6, 0], [1.1, .1, 'back'], [3.1, .06]));
        const op = [322, 600, 398, 640, 112], hg = (k) => [582, 680 + k, 446, 742, 222], f = (d, k) => A(t - d, [0, REST], [.2, [450, 780, 436, 694, -20]], [.58, op, 'back', 20], [.74, add(op, [-6, -6])], [1.1, hg(k), 'back', 0], [3.1, hg(k)]);
        const a = f(0, 0), b = f(.06, 10); a[0] += s * 3; b[0] -= s * 3; p.L = arm(a, S(t, [0, 'rest'], [.28, 'open:palm'], [.95, 'flat:back']), 'body'); p.R = arm(b, S(t, [0, 'rest'], [.28, 'open:palm'], [.98, 'flat:back']), 'body', 1);
        eye(p, S(t, [0, null], [.3, 'sparkle'], [1, 'close'], [2.3, 'happy'])); p.face.mouth = S(t, [0, null], [.3, 'a'], [1, 'smile'], [2.3, 'laugh']); p.face.blush = .7; hem(p); return p; },
      cam: cam([0, 1.15, 700], [.6, 1.1, 710], [1.15, 1.6, 560, 543, 0, 'out'], [3.1, 1.75, 540]) }
  });

  /* ================= P99 ลินลิน: คอพลีตตั้ง โค้งแล้วดัง ================= */
  /* พัดพลีตคลี่ออกหลังตัว */
  const pleat = (g, W, H, t, C, o, h) => { g.save(); g.translate(W / 2, H * .62); const n = 30, a0 = PI * .62 * o, R = H * .72; for (let i = 0; i < n; i++) { const a = lp(-a0, a0, i / n), b = lp(-a0, a0, (i + 1) / n), w = 1 + .02 * sin(t * 3 + i); g.fillStyle = i % 2 ? '#f0cda6' : '#d99a8c'; g.globalAlpha = .9; poly(g, [[0, 0], [sin(a) * R * w, -cos(a) * R * w], [sin((a + b) / 2) * R * 1.05 * w, -cos((a + b) / 2) * R * 1.05 * w], [sin(b) * R * w, -cos(b) * R * w]]); } g.globalAlpha = .8; g.strokeStyle = '#fff2d8'; g.lineWidth = W * .006; for (const r of [.93, .5]) { g.beginPath(); g.arc(0, 0, R * r, -PI / 2 - a0, -PI / 2 + a0); g.stroke(); } g.restore(); glow(g, W / 2, H * .4, W * .55, C[2], .34 + h * .35); };
  const voice = (g, W, H, t, C, h) => { const ox = -W * .08, oy = H * .36; for (let i = 9; i >= 0; i--) { const u = ((t * .5 + i / 10) % 1), r = W * (.15 + u * 1.5), sq = 1 + .05 * sin(t * 9 + i * 2); g.lineWidth = W * lp(.1, .02, u); g.strokeStyle = al(i % 2 ? C[2] : C[3], (1 - u) * .42 + h * .1); g.beginPath(); g.ellipse(ox, oy, r, r * sq, 0, -1.2, 1.2); g.stroke(); } glow(g, W * .5, H * .4, W * .6, C[2], .35); };
  SIG.add('P99', {
    a: { n: 'ขอโทษค่ะ พอดีเสียงมันดัง', dur: 4.7, hit: 1.95, bits: 'confetti', c: ['#4a2434', '#a9656a', '#fff0d8', '#f4c9a0'], bg: (g, W, H, t, C, h) => pleat(g, W, H, t, C, K(t, [1.75, 0], [2.3, 1, 'back']), h),
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.2), b = K(t, [.2, 0], [.8, 1], [1.45, 1.04], [1.9, 0, 'out']), sm = K(t, [3.2, 0], [3.55, 1], [3.95, .25]), rap = (t > 2 && t < 3.1 ? abs(sin((t - 2) * 9)) : 0);
        p.sy = 1 - .035 * b; hd(p, t, [[0, 0], [.8, 0], [1.5, 3], [1.97, 10, 'back'], [3.1, 8], [3.5, -7, 'back'], [4.7, -6]], [[1.5, 0], [1.97, 7, 'back'], [3.1, 6], [3.5, -4]], [[1.5, 0], [1.97, -12, 'back'], [3, -7], [3.5, 0]]); p.head.y += b * 64 + sm * 13 + rap * 3;
        bod(p, t, [[1.5, 0], [1.9, -18, 'back'], [3.1, -16], [3.5, 14, 'back'], [4.7, 13]], [[1.5, 0], [1.94, 4, 'back'], [3.1, 3.5], [3.5, -2.5, 'back']]); leg(p, { x: K(t, [1.5, 0], [1.88, -22, 'back'], [3.2, -22], [3.6, 0]) }, { x: K(t, [1.5, 0], [1.88, 14, 'back'], [3.2, 14], [3.6, 4]) }, .34 * b + rap * .04 + sm * .06);
        const cz = [498, 772, 437, 690, -42], deep = [502, 744, 424, 692, -40], mic = [478, 560, 378, 640, 234], out = [336, 498, 386, 606, 150], ch = W(mirx(552), 462, 200, -15, 92, 404, 700);
        const a = A(t, [0, cz], [.8, deep], [1.5, deep], [1.68, [420, 700, 400, 690, 120], 'in', 10], [1.95, mic, 'back', 0], [3.1, mic], [3.55, [430, 700, 412, 712, 170], 'io', 20], [4.7, [430, 700, 412, 712, 170]]); a[1] += rap * 4 + dy * .5;
        const c = A(t, [0, cz], [.8, deep], [1.5, deep], [1.72, [400, 720, 410, 690, 60], 'in', 10], [2, out, 'back', 20], [3.1, add(out, [4, 6])], [3.58, ch, 'io', 20], [4.7, ch]); c[1] -= rap * 8;
        p.L = arm(a, S(t, [0, 'rest'], [1.74, 'grip']), S(t, [0, 'body'], [1.62, 'face'])); if (t > 1.74) p.prop.L = 'mic'; p.R = arm(c, S(t, [0, 'rest'], [1.62, 'open:palm'], [3.25, 'point']), S(t, [0, 'body'], [1.62, 'face']), 1); p.R = onHead(p, p.R, on(t, 3.4, 9));
        eye(p, S(t, [0, null], [.35, 'close'], [1.95, null], [3.25, 'close'], [3.75, 'half'], [4.15, null])); p.face.mouth = S(t, [0, null], [.3, 'u'], [1.85, 'a'], [2.3, 'e'], [2.5, 'a'], [2.72, 'o'], [2.9, 'a'], [3.15, 'smirk']); p.face.brow = S(t, [0, 'sad'], [1.85, 'angry'], [3.2, 'cocky']); p.face.blush = .5; p.hair.swing = pulse(t, 1.95, .3) * .6; return p; },
      cam: cam([0, 1.1, 740], [1.6, 1.25, 720], [1.98, 1.36, 590, 535, 5, 'snap'], [3.1, 1.42, 570, 538, 3], [3.7, 1.75, 520], [4.7, 1.85, 510]) },
    b: { n: 'ว่าไงนะคะ ไม่ได้ยินเลย', dur: 3, hit: 1, bits: 'ribbon', c: ['#7a4a52', '#d09a90', '#fff0d6', '#f5c2a4'], bg: voice,
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 1.2, .6), nod = pulse(t, 1.7, .2) + pulse(t, 2.1, .2);
        bod(p, t, [[0, 0], [.55, -10], [.96, 26, 'back'], [3, 24]], [[0, 0], [.55, 3.5], [1, -8.5, 'back'], [3, -8]]); hd(p, t, [[0, 0], [.55, 6], [1.04, -9, 'back'], [3, -8]], [[.55, 4], [1.04, -10, 'back']], [[.5, 4], [1.05, 2]]); p.head.rot -= nod * 3; p.head.x -= nod * 4;
        leg(p, { x: K(t, [.5, 0], [.9, -12]), knee: .25 * K(t, [.5, 0], [1, 1]) }, { x: K(t, [.5, 0], [.95, 44, 'back']), lift: pulse(t, .78, .18) * 18 }, K(t, [.2, 0], [.55, .12], [.9, 0, 'back']));
        const ear = W(404, 424, 196, -4, 52, 346, 640), bk = [330, 716, 400, 650, 62]; const a = A(t, [0, REST], [.5, [400, 740, 410, 690, 40]], [1, ear, 'back', 30], [3, ear]); a[4] -= nod * 9;
        p.L = onHead(p, arm(a, S(t, [0, 'rest'], [.6, 'cup:palm']), 'face'), on(t, .75, 9)); p.R = arm(A(t, [0, REST], [.55, [460, 760, 430, 700, -20]], [1.08, bk, 'back', 16], [3, add(bk, [-4, -8])]), S(t, [0, 'rest'], [.6, 'open']), 'body', 1);
        eye(p, S(t, [0, null], [.5, 'close'], [1.05, 'half'], [2.35, null])); p.look = { x: S(t, [0, 0], [1.05, -1], [2.35, 0]), y: 0 }; p.face.mouth = S(t, [0, null], [.9, 'o'], [1.5, 'smile'], [2.3, 'smirk']); p.face.brow = S(t, [0, null], [.9, 'up'], [2.3, 'cocky']); p.face.blush = .3; return p; },
      cam: cam([0, 1.05, 740], [.8, 1.08, 730], [1.05, 1.42, 590, 520, -4, 'snap'], [3, 1.55, 560, 510, -3]) }
  });

  /* ================= R26 ริวกิ: นับวัน แผ่นกระดูกแตก ================= */
  const shard = (g, W, H, t, C, h) => { const o = K(t, [0, .16], [2.3, .22], [2.5, 1, 'out'], [4.8, 1.08]); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + rn(i) * .22, d = W * (.16 + rn(i + 9) * .3) * o + W * .1, L = H * (.2 + rn(i + 20) * .32), w = W * (.03 + rn(i + 33) * .09), x = W / 2 + cos(a) * d, y = H * .42 + sin(a) * d; g.save(); g.translate(x, y); g.rotate(a + PI / 2 + sin(t * .7 + i) * .02); const b = i % 3; g.fillStyle = b === 0 ? al('#d9d4cc', .82) : b === 1 ? al('#6d6a74', .6) : al('#17151c', .85); poly(g, [[-w * .6, 0], [0, -L], [w, -L * .2], [w * .3, L * .12]]); g.strokeStyle = al('#eef1f7', .55 + h * .4); g.lineWidth = W * .003; g.stroke(); g.restore(); } glow(g, W / 2, H * .4, W * .5, C[2], .3 + h * .5); };
  /* ปฏิทินวงเดือน: ขีดสามสิบขีดค่อยๆ ดับ เหลือพระจันทร์ */
  const month = (g, W, H, t, C, h) => { SIG.scenes.stars(g, W, H, t * .5, C, h); const x = W / 2, y = H * .37, R = W * .43; glow(g, x, y, W * .7, C[2], .35 + h * .15); g.save(); g.translate(x, y); g.fillStyle = al(C[2], .22); g.beginPath(); g.arc(0, 0, R * .84, 0, 7); g.fill(); for (let i = 0; i < 30; i++) { g.save(); g.rotate(i / 30 * TAU); const a = cl((t - .9 - i * .045) / .2); g.fillStyle = al(C[2], lp(.9, .25, a)); g.fillRect(-W * .006, -R - W * .05 * lp(1, .5, a), W * .012, W * .05 * lp(1, .5, a)); g.restore(); } g.restore(); };
  SIG.add('R26', {
    a: { n: 'รอมาเก้าปี เพื่อวินาทีนี้', dur: 4.8, hit: 2.35, bits: 'snow', c: ['#24222b', '#57545f', '#e6e9f2', '#b9b3aa'], bg: shard,
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.6, .8), b1 = pulse(t, .42, .14) + pulse(t, .92, .14) + pulse(t, 1.42, .14);
        hd(p, t, [[0, 4], [1.6, 5], [2, 7], [2.38, -8, 'back'], [3.5, -6], [3.9, 7, 'io'], [4.8, 6]], [[1.9, 3], [2.38, -5, 'back'], [3.9, 4]], [[0, 16], [1.5, 14], [2, 22], [2.38, 3, 'back'], [3.6, 2], [4, -5]]); p.head.y += b1 * 4;
        bod(p, t, [[0, -6], [1.9, -10], [2.3, 20, 'back'], [3.6, 18], [4, 14]], [[0, 1], [2, 4], [2.34, -5, 'back'], [3.6, -4], [4, -2]]); leg(p, { x: K(t, [1.9, 0], [2.3, -34, 'back']), lift: pulse(t, 2.12, .2) * 24 }, { x: K(t, [1.9, 0], [2.3, 24, 'back']), knee: .3 * K(t, [2, 0], [2.35, 1]) }, K(t, [1.6, 0], [2.02, .3], [2.3, .08, 'back']));
        const n = [396, 560, 388, 680, 178], pk = W(486, 392, 190, -2, 62, 384, 640), sw = [424, 320, 366, 452, 200], a = A(t, [0, n], [1.7, add(n, [2, 4])], [2.02, [470, 690, 412, 716, 200], 'io', 0], [2.35, pk, 'back', 30], [3.45, pk], [3.95, sw, 'io', 34], [4.8, add(sw, [-6, 14])]); a[1] -= b1 * 12; a[4] += b1 * 8;
        p.L = onHead(p, arm(a, S(t, [0, 'fist'], [.3, 'three'], [.82, 'peace'], [1.32, 'point'], [1.78, 'fist'], [2.2, 'peek'], [3.62, 'open:back']), 'face'), on(t, 2.25, 9, .15));
        p.R = arm(A(t, [0, LOW], [1.7, LOW], [2.05, [470, 740, 420, 700, -40]], [2.42, [328, 740, 394, 664, 54], 'back', 12], [3.6, [334, 746, 396, 668, 50]], [4.1, PT.hip, 'io'], [4.8, PT.hip]), S(t, [0, 'rest'], [2.1, 'open'], [3.7, 'fist']), 'body', 1);
        eye(p, S(t, [0, 'down'], [1.75, 'close'], [2.35, 'glare'], [3.5, 'close'], [3.95, 'half'], [4.4, null])); p.face.mouth = S(t, [0, null], [3.9, 'smirk']); p.face.brow = S(t, [0, null], [2.2, 'angry'], [3.6, 'cocky']); p.hair.swing = K(t, [2, 0], [2.4, .9, 'snap'], [3.3, 0], [3.9, -.5], [4.6, 0]); p.hair.lift = pulse(t, 2.4, .3) * .7 + K(t, [3.6, 0], [4, .5], [4.8, .2]); return p; },
      cam: cam([0, 1.55, 560], [1.8, 1.7, 560], [2.15, 1.35, 620], [2.4, 1.44, 590, 550, -6, 'snap'], [3.5, 1.52, 570, 550, -4], [4.8, 1.95, 500, 543, 2]) },
    b: { n: 'เดือนนี้ ไม่รับสายนะครับ', dur: 3.2, hit: 1, bits: 'none', c: ['#1f2436', '#4a5068', '#f0e6d2', '#aeb6cc'], bg: month,
      pose(t) {
        const p = H.base(); H.breathe(p, t, 2.9, 1); const s = sin((t - 1) * TAU / 2.6) * K(t, [1, 0], [1.6, 1]);
        bod(p, t, [[0, 0], [.5, 8], [1, -18, 'back'], [3.2, -17]], [[0, 0], [.5, -2], [1.02, 4.5, 'back'], [3.2, 4]]); hd(p, t, [[0, 0], [.5, -5], [1.08, 7, 'back'], [3.2, 6]], null, [[0, 0], [.45, 10], [1.05, -9, 'back'], [3.2, -6]]); p.lean += s * 1.2; p.head.rot += s * 1.6; p.hip -= s * 4;
        leg(p, { x: K(t, [.55, 0], [.95, 40, 'back']), lift: pulse(t, .76, .2) * 20 + K(t, [.8, 0], [1, 6]), knee: .15 }, { x: K(t, [.5, 0], [.9, -8]) }, K(t, [.1, 0], [.5, .1], [.9, 0]));
        const up = [438, 400, 344, 486, 236], f = d => A(t - d, [0, REST], [.45, [440, 760, 426, 700, 0]], [.72, [352, 560, 366, 640, 160], 'in', 20], [1, up, 'back', 6], [3.2, up]); const a = f(0), b = f(.05); a[3] += s * 4; b[3] -= s * 4; const z = t > .74 ? 'back' : 'body';
        p.L = onHead(p, arm(a, 'rest', z), on(t, .8, 9)); p.R = onHead(p, arm(b, 'rest', z, 1), on(t, .85, 9));
        const o = t > 2.1 ? 'half' : 'close'; eye(p, S(t, [0, null], [.4, 'close']), S(t, [0, null], [.4, 'close'], [2.1, 'half'], [2.3, null], [2.9, 'close'])); p.face.mouth = S(t, [0, null], [.3, 'yawn'], [.95, 'smile'], [2.1, 'smirk'], [2.9, 'smile']); return p; },
      cam: cam([0, 1.1, 720], [.8, 1.1, 720], [1.05, 1.45, 570, 543, 3, 'out'], [3.2, 1.6, 540, 543, 1]) }
  });

  /* ================= P287 เอลิน ================= */
  SIG.add('P287', {
    a: { n: 'เราเหรอ? ก็เราอยู่แล้ว', dur: 4.9, hit: 2.6, bits: 'petal', c: ['#4c2030', '#b0657a', '#ffe3d6', '#a53d56'], scene: 'curtain',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.8, .7), cz = K(t, [2.1, 0], [2.6, 1, 'back'], [3.7, 1], [4.1, .25]);
        hd(p, t, [[0, 0], [.5, 8, 'back'], [1.1, -5], [1.6, 4], [2.15, 0], [2.64, 11, 'back'], [3.8, 9], [4.2, -8, 'back'], [4.9, -7]], [[0, 0], [.5, 5], [1.1, -5], [2.1, 0], [2.64, 6, 'back'], [4.2, -5]], [[0, 0], [.5, 3], [1.55, -6, 'out'], [2.1, 4], [2.64, 8], [4.1, 0]]); bod(p, t, [[0, 0], [.5, -8], [1.1, 7], [2.1, 0], [2.55, -14, 'back'], [3.8, -13], [4.2, 12, 'back']], [[0, 0], [1.55, 2, 'out'], [2.1, 1], [2.6, 3, 'back'], [4.2, -2]]);
        leg(p, { x: 0, knee: cz * .25 }, { x: cz * 42, lift: cz * 14, knee: .3 * cz }, cz * .46);
        const me = W(498, 632, 246, -15, 92, 380, 704), mo = W(534, 476, 222, 0, 66, 424, 694), sk = [376, 806, 352, 694, -14], ck = W(470, 470, 192, 4, 74, 392, 672);
        const a = A(t, [0, REST], [.48, me, 'back', 14], [1.3, me], [1.6, mo, 'back', 10], [2.05, mo], [2.58, sk, 'back', 30], [3.75, sk], [4.25, ck, 'io', 30], [4.9, ck]); a[1] += pulse(t, .75, .12) * 6 + dy * .4; const b = A(t, [0, REST], [1.3, REST], [1.64, [486, 700, 424, 708, -74], 'back', 10], [2.1, [486, 700, 424, 708, -74]], [2.62, add(sk, [-6, -10]), 'back', 20], [3.8, add(sk, [-6, -10])], [4.3, [480, 712, 420, 706, -72], 'io', 10], [4.9, [480, 712, 420, 706, -72]]);
        p.L = onHead(p, arm(a, S(t, [0, 'rest'], [.25, 'point'], [1.42, 'flat:back'], [2.3, 'fist'], [3.95, 'flat:palm']), S(t, [0, 'body'], [.25, 'face'], [2.35, 'body'], [3.85, 'face'])), max(on(t, 1.5, 2.1, .1), on(t, 4.05, 9))); p.R = arm(b, S(t, [0, 'rest'], [2.3, 'fist'], [3.95, 'rest']), 'body', 1);
        eye(p, S(t, [0, null], [1.5, 'wide'], [2.1, 'close'], [2.75, 'half'], [3.3, null], [4.1, 'half'], [4.5, null])); p.look = { x: S(t, [0, 0], [.85, -1], [1.18, 1], [1.5, 0]), y: 0 }; p.face.mouth = S(t, [0, null], [.35, 'o'], [1.5, 'gasp'], [2.1, 'smile'], [2.7, 'smirk']); p.face.brow = S(t, [0, null], [.35, 'up'], [2.1, null], [2.75, 'cocky']); p.face.blush = K(t, [0, .3], [1.6, .9]); p.hair.swing = K(t, [2.1, 0], [2.4, -.7], [2.7, .8, 'snap'], [3.6, 0], [4.2, -.4], [4.9, 0]); return p; },
      cam: cam([0, 1.3, 690], [1.5, 1.42, 660], [2.3, 1.1, 730], [2.66, 1.3, 680, 543, 4, 'snap'], [3.7, 1.34, 670, 543, 3], [4.3, 1.75, 570], [4.9, 1.85, 555]) },
    b: { n: 'คำนี้ให้ห้าดาว', dur: 3.1, hit: 1.3, bits: 'glitter', c: ['#6a3340', '#cf8c8a', '#fff0d8', '#ffc98f'], scene: 'city',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 1.5, .8);
        bod(p, t, [[0, 0], [.5, -9], [1.1, -11], [1.32, 18, 'back'], [3.1, 16]], [[0, 0], [1.1, 2.6], [1.34, -4.5, 'back'], [3.1, -3.6]]); hd(p, t, [[0, 0], [.55, 6], [1.12, 8], [1.38, -10, 'back'], [3.1, -8]], [[.5, 3], [1.38, -6, 'back']], [[0, 0], [.55, 5], [1.12, 10], [1.4, -9, 'back'], [3.1, -5]]);
        leg(p, { x: K(t, [1, 0], [1.3, -12]) }, { x: K(t, [1, 0], [1.3, 20, 'back']), lift: K(t, [1.05, 0], [1.3, 34, 'back'], [2.1, 30], [2.5, 0]), knee: K(t, [1.05, 0], [1.3, .55], [2.1, .5], [2.5, .2]) }, K(t, [.6, 0], [1.1, .1], [1.3, 0]));
        const lip = W(530, 482, 216, -6, 78, 416, 690), fl = [350, 506, 384, 626, 150], a = A(t, [0, REST], [.55, lip, 'io', 34], [1.08, add(lip, [2, 3])], [1.3, fl, 'back', 10], [3.1, add(fl, [-4, -6])]); a[4] += wob(t, 1.32, 2.4, 3) * 14; a[1] += dy;
        p.L = onHead(p, arm(a, S(t, [0, 'rest'], [.3, 'blow'], [1.16, 'open:palm']), 'face'), on(t, .4, 1.25, .12)); const pl = [362, 668, 412, 728, 96]; p.R = arm(A(t, [0, REST], [.4, pl, 'back', 10], [3.1, pl]), S(t, [0, 'rest'], [.2, 'open:palm']), 'body', 1); p.R.to.y += dy;
        eye(p, S(t, [0, 'sparkle'], [.45, 'close'], [1.5, 'close'], [2, 'happy'], [2.6, null])); p.face.mouth = S(t, [0, 'smile'], [.45, 'kiss'], [1.26, 'a'], [1.65, 'smile'], [2, 'laugh'], [2.6, 'smile']); p.face.blush = .6; p.hair.swing = K(t, [1.1, 0], [1.4, .32, 'snap'], [2.3, 0]);
        const q = handPt(p, 'L', 0, 110); for (let i = 0; i < 5; i++) fly(p, t, 1.32 + i * .07, 1.1, 'spark', { x: q.x + cos(i * 2.4) * 30, y: q.y - 10 + sin(i * 2.4) * 30 }, { dx: cos(i * 2.4) * (40 + i * 16), dy: sin(i * 2.4) * (40 + i * 16) - 20, r0: 9, r: 14 + i % 3 * 8, w: 0, ph: i }); return p; },
      cam: cam([0, 1.3, 680], [1.1, 1.5, 640], [1.34, 1.42, 640, 530, -4, 'snap'], [3.1, 1.5, 620, 530, -2]) }
  });

  /* ================= P247 วาเลน: แจ็กเก็ตแข่ง ================= */
  SIG.add('P247', {
    a: { n: 'เข้าเส้นชัยแบบผมไม่เสียทรง', dur: 4.5, hit: 2.1, bits: 'confetti', c: ['#22304c', '#5f7fa6', '#eaf6ff', '#a7cfe6'], scene: 'tiles',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.4, .8); p.sx = SIG.spin(t, .95, 1.75, 1);
        bod(p, t, [[0, 0], [.4, 14, 'back'], [.75, 13], [1, 0], [1.85, -8], [2.08, 22, 'back'], [3.4, 20], [3.8, -10, 'back']], [[0, 0], [.4, -3, 'back'], [.95, 3], [1.8, 2], [2.1, -4, 'back'], [3.4, -3.4], [3.8, 2, 'back']]); hd(p, t, [[0, 0], [.42, -8, 'back'], [.75, -7], [.95, 4], [1.85, 6], [2.14, -7, 'back'], [3.4, -6], [3.85, 9, 'back']], [[.4, -5], [1, 0], [2.14, -3], [3.85, 6]], [[.8, 0], [1, 8], [1.9, 10], [2.14, -7, 'back'], [3.8, 2]]);
        leg(p, { x: K(t, [1.7, 0], [2.06, -40, 'back'], [3.5, -40], [3.85, -6]) }, { x: K(t, [1.7, 0], [2.06, 34, 'back'], [3.5, 34], [3.85, 14]), knee: K(t, [1.8, 0], [2.1, .35], [3.5, .35], [3.85, 0]) }, K(t, [.7, 0], [.98, .16], [1.2, 0], [1.7, .0], [1.88, .26], [2.1, 0, 'back'])); p.y = -12 * pulse(t, 1.35, .4);
        const mir = [358, 560, 392, 660, 130], tk = [492, 660, 420, 708, 236], up = [392, 268, 374, 430, 184], ck = W(462, 462, 226, -15, 92, 378, 640), a = A(t, [0, REST], [.4, mir, 'back', 14], [.75, mir], [1, tk, 'io', 10], [1.8, tk], [1.94, [368, 520, 376, 630, 168], 'in', 10], [2.12, up, 'back', 8], [3.35, add(up, [-3, 8])], [3.85, ck, 'io', 50], [4.5, ck]);
        p.L = onHead(p, arm(a, S(t, [0, 'rest'], [.2, 'open:palm'], [.9, 'fist'], [1.95, 'point']), 'face'), on(t, 3.7, 9)); p.R = arm(A(t, [0, REST], [.45, LOW], [1, add(tk, [0, 8]), 'io', 10], [1.8, add(tk, [0, 8])], [2.05, PT.hip, 'back', 20], [4.5, PT.hip]), S(t, [0, 'rest'], [.9, 'fist']), 'body', 1);
        eye(p, S(t, [0, null], [.55, 'wide'], [.9, 'close'], [2.1, null], [2.5, 'sparkle'], [3.5, null], [3.85, null])); p.look = { x: S(t, [0, 0], [.2, 1], [.55, -1], [.9, 0]), y: 0 }; p.face.mouth = S(t, [0, 'smile'], [.55, 'o'], [.95, 'i'], [2.1, 'laugh'], [3.6, 'smile']); p.face.brow = S(t, [0, null], [.55, 'up'], [1, null], [2.1, 'cocky'], [3.6, null]); p.face.blush = .4; p.hair.lift = pulse(t, 2.1, .3) * .7; p.hair.swing = K(t, [1.6, 0], [1.9, 1], [2.3, -.5, 'snap'], [3, 0]); return p; },
      cam: cam([0, 1.1, 720], [1.8, 1.05, 740], [2.14, 1.34, 560, 530, -5, 'snap'], [3.4, 1.4, 545, 530, -3], [3.9, 1.8, 540], [4.5, 1.88, 535]) },
    b: { n: 'เจอกันโค้งหน้า', dur: 2.8, hit: 1, bits: 'ember', c: ['#4e3350', '#c9857c', '#fff1dc', '#ffc9a0'], scene: 'beams',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 1.2);
        bod(p, t, [[0, 0], [.5, 12], [1, -20, 'back'], [2.8, -18]], [[0, 0], [.5, -3], [1.02, 5.5, 'back'], [2.8, 4.6]]); hd(p, t, [[0, 0], [.5, -6], [.82, -7], [1.06, 9, 'back'], [2.8, 7]], [[.5, -5], [1.06, 6, 'back']], [[.5, 7], [1.06, -4, 'back']]);
        leg(p, { x: K(t, [.6, 0], [.98, -30, 'back']), lift: K(t, [.6, 0], [.98, 16, 'back'], [2.8, 12]), knee: .45 * K(t, [.6, 0], [1, 1]) }, { x: K(t, [.6, 0], [1, 6]) }, K(t, [.2, 0], [.5, .1], [.9, 0]));
        const br = W(440, 346, 216, 0, 92, 362, 560), fl = [338, 414, 358, 556, 158], a = A(t, [0, REST], [.3, PT.side, 'io', 20], [.55, br, 'out', 0], [.84, br], [1.02, fl, 'back', 4], [2.8, add(fl, [-2, 10])]); a[4] += wob(t, 1.02, 2.6, 3.4) * 16;
        p.L = onHead(p, arm(a, S(t, [0, 'rest'], [.2, 'peace']), 'face'), on(t, .45, .95, .1)); p.R = arm(A(t, [0, REST], [.6, [470, 742, 412, 690, -50], 'io', 10], [2.8, [470, 742, 412, 690, -50]]), 'rest', 'body', 1);
        eye(p, S(t, [0, null], [.35, 'half'], [1, null])); if (t > 1.02 && t < 1.75) p.face.eyeR = 'wink'; p.face.mouth = S(t, [0, null], [.35, 'smirk'], [1, 'smile'], [1.9, 'smirk']); p.face.brow = 'cocky'; p.face.blush = .3; p.hair.swing = K(t, [.8, 0], [1.1, -.8, 'snap'], [2, 0]);
        const q = handPt(p, 'L', -8, 104); fly(p, t, 1.02, .6, 'spark', q, { dx: -46, dy: -40, r0: 14, r: 34, w: 0 }); fly(p, t, 1.1, .6, 'spark', q, { dx: -70, dy: 14, r0: 8, r: 16, w: 0 }); return p; },
      cam: cam([0, 1.1, 720], [.85, 1.25, 680], [1.04, 1.5, 560, 525, 5, 'snap'], [2.8, 1.62, 545, 525, 3]) }
  });

  /* ================= P138 กิ๊ฟ: รันเวย์รถสองแถว เสียงทะลุเครื่องยนต์ ================= */
  SIG.add('P138', {
    a: { n: 'ชิดในหน่อยค่ะ คนสวยจะเดิน', dur: 5, hit: 2.4, bits: 'glitter', c: ['#33252f', '#8d5f68', '#ffe9d2', '#f0c09c'], scene: 'flash',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.7, .8), wk = K(t, [0, 1], [1.85, 1], [2.1, 0]), w = t * TAU / 1.1;
        p.x = K(t, [0, 110], [2, 0, 'io']); p.hip = 17 * sin(w) * wk; p.lean = -2.2 * sin(w - .3) * wk; p.head.rot = 2.4 * sin(w - .7) * wk; p.y = -abs(sin(w)) * 5 * wk;
        bod(p, t, [[1.8, 0], [2.12, 26, 'back'], [3.5, 24], [3.9, 22]], [[1.8, 0], [2.3, -5, 'back'], [5, -4]]); hd(p, t, [[1.8, 0], [2.15, 8], [2.44, -9, 'back'], [3.4, -8], [3.8, 5, 'io'], [4.4, -5, 'back']], [[1.8, 0], [2.15, 14], [2.44, -5, 'back'], [3.8, 6], [4.4, -3]], [[0, -5], [2.15, -3], [2.44, -9, 'back'], [5, -6]]);
        leg(p, { x: -sin(w) * 10 * wk, lift: max(0, cos(w)) * 15 * wk }, { x: -sin(w) * 10 * wk + K(t, [1.9, 0], [2.2, 20, 'back']), lift: max(0, -cos(w)) * 15 * wk });
        const un = W(548, 508, 256, 0, 72, 404, 634), sh = W(452, 586, 190, 0, 74, 372, 706), R = A(t, [0, [412, 790, 428, 690, 18]], [1.9, [404, 790, 424, 690, 20]], [2.15, [398, 660, 390, 690, 200], 'io', 20], [2.42, un, 'back', 0], [3.45, un], [3.75, add(sh, [14, 4]), 'io', 20], [3.92, add(sh, [-26, -14]), 'snap', 0], [4.08, add(sh, [14, 2])], [4.24, add(sh, [-34, -18]), 'snap', 0], [4.75, [392, 752, 388, 684, 34], 'io', 30], [5, [392, 752, 388, 684, 34]]); if (t < 1.9) R[0] += sin(w) * 14;
        p.R = onHead(p, arm(R, S(t, [0, 'rest'], [1.95, 'flat:back'], [4.35, 'open']), S(t, [0, 'body'], [1.95, 'face']), 1), on(t, 2.25, 3.5, .15)); p.L = arm(add(PT.hip, [0, dy * .5]), 'fist', 'body');
        eye(p, S(t, [0, 'half'], [1.7, 'close'], [2.44, 'half'], [3.2, null], [3.7, 'half'], [4.4, null])); p.look = { x: S(t, [0, 0], [3.7, 1], [4.35, 0]), y: 0 }; p.face.mouth = S(t, [0, null], [2.4, 'smirk'], [3.7, 'u'], [4.3, 'smirk']); p.face.brow = 'cocky'; p.face.blush = .2; p.hair.swing = K(t, [2, 0], [2.5, .7, 'snap'], [3.2, 0]); return p; },
      cam: cam([0, 1, 760], [2, 1.15, 720], [2.46, 1.68, 560, 543, -5, 'snap'], [3.5, 1.78, 540, 543, -3], [5, 1.9, 520, 543, 1]) },
    b: { n: 'โน้ตนี้ไม่ต้องใช้ไมค์', dur: 3.3, hit: 1.2, bits: 'ember', c: ['#26363c', '#63878a', '#fff0cf', '#f6c88c'], scene: 'rays',
      pose(t) {
        const p = H.base(), v = on(t, 1.2, 2.45, .15), vb = sin(t * 38) * v; H.breathe(p, t, 3, .2); p.chest = K(t, [0, 0], [.85, 1], [1.25, .9], [2.45, .2]);
        bod(p, t, [[0, 0], [.85, -8], [1.2, 16, 'back'], [2.45, 20], [2.7, 10, 'back']], [[0, 0], [.85, 3], [1.24, -5, 'back'], [2.45, -6.5], [2.7, 1, 'back']]); hd(p, t, [[0, 0], [.85, 4], [1.28, -10, 'back'], [2.45, -13], [2.72, 6, 'back']], [[.85, 2], [1.28, -6, 'back'], [2.45, -8], [2.72, 3]], [[0, 0], [.85, 10], [1.28, -9, 'back'], [2.45, -13], [2.72, 3, 'back']]); p.head.rot += vb * .5;
        leg(p, null, { x: K(t, [.85, 0], [1.2, 18, 'back']) }, K(t, [.2, 0], [.85, .12], [1.2, 0]));
        const be = [498, 742, 424, 712, -72], top = [330, 452, 370, 588, 148], L = A(t, [0, REST], [.8, be, 'io', 10], [.98, [392, 660, 400, 690, 120], 'in', 10], [1.26, top, 'back', 14], [2.45, add(top, [-6, -18])], [2.68, [366, 540, 386, 664, 176], 'snap', 0], [3.3, [368, 546, 386, 666, 176]]); L[4] += vb * 3;
        p.L = arm(L, S(t, [0, 'rest'], [.3, 'flat:back'], [.95, 'open:palm'], [2.55, 'fist']), S(t, [0, 'body'], [.9, 'face'])); p.R = arm(A(t, [0, REST], [.8, add(be, [-4, -30]), 'io', 10], [3.3, [500, 690, 424, 712, -96]]), S(t, [0, 'rest'], [.3, 'flat:back']), 'body', 1);
        eye(p, S(t, [0, null], [.4, 'close'], [2.68, 'half'], [3, null])); p.face.mouth = S(t, [0, null], [.4, 'o'], [1.15, 'a'], [2.55, 'smirk']); p.face.brow = S(t, [0, null], [.9, 'sad'], [2.6, 'cocky']); p.face.blush = .3; p.hair.swing = K(t, [1, 0], [1.4, .6], [2.5, .3], [2.75, -.5, 'snap'], [3.3, 0]); return p; },
      cam: cam([0, 1.2, 700], [.95, 1.5, 620], [1.24, 1.36, 590, 530, -5, 'snap'], [2.45, 1.55, 560, 525, -6], [2.7, 1.72, 550, 540, 1, 'snap'], [3.3, 1.76, 545]) }
  });

  /* ================= P19 ฮ่องเต้: เรื่องผีตีสอง เทลโค้ตเที่ยงคืน ================= */
  SIG.add('P19', {
    a: { n: 'ผีที่ไหน หล่อขนาดนี้', dur: 4.8, hit: 2, bits: 'glitter', c: ['#15132a', '#4b2340', '#f3dcc0', '#9c3a55'], scene: 'stars',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.3, .8);
        bod(p, t, [[0, 8], [1.3, 14], [1.95, -20, 'back'], [3.1, -18], [3.6, 12, 'io']], [[0, -2], [1.4, -4], [1.98, 5.5, 'back'], [3.1, 4.6], [3.6, -2, 'io']]); hd(p, t, [[0, -3], [1.4, -8], [2.04, 8, 'back'], [3.1, 7], [3.6, -6, 'io']], [[0, 0], [1.4, -4], [2.04, 6, 'back'], [3.6, -3]], [[0, 10], [1.4, 15], [2.04, -7, 'back'], [3.1, -4], [3.6, 4], [4.2, 0]]);
        leg(p, { x: K(t, [1.5, 0], [1.9, -36, 'back'], [3.2, -34], [3.6, 0]) }, { x: K(t, [1.5, 0], [1.9, 10], [3.2, 10], [3.6, 16]), knee: .2 }, K(t, [0, .1], [1.45, .2], [1.95, .04, 'back'], [3.5, 0]));
        const cape = [548, 494, 412, 566, 262], out = [314, 560, 388, 624, 108], gl = W(434, 398, 236, -15, 92, 356, 566), a = A(t, [0, [470, 700, 420, 704, 230]], [.5, cape, 'io', 0], [1.5, add(cape, [5, 4])], [1.72, [430, 590, 396, 660, 190], 'in', 0], [2, out, 'back', 6], [3.1, add(out, [-4, 10])], [3.6, gl, 'io', 20], [4.8, gl]); const ps = pulse(t, 3.95, .16); a[1] -= ps * 6; a[0] += ps * 3; p.head.y -= ps * 3;
        p.L = onHead(p, arm(a, S(t, [0, 'flat:back'], [1.74, 'open'], [3.3, 'point']), 'face'), max(on(t, .3, 1.7, .15) * .8, on(t, 3.4, 9))); p.R = arm(A(t, [0, LOW], [1.5, LOW], [2.06, [500, 676, 424, 712, -104], 'back', 10], [3.2, [500, 676, 424, 712, -104]], [3.7, [472, 742, 412, 696, -46]], [4.8, [472, 742, 412, 696, -46]]), S(t, [0, 'rest'], [1.7, 'flat:back'], [3.4, 'rest']), 'body', 1);
        eye(p, S(t, [0, 'close'], [.75, 'glare'], [1.6, 'close'], [2.05, 'half'], [3.2, null])); p.look = { x: S(t, [0, 0], [.95, -1], [1.3, 0]), y: 0 }; p.face.mouth = S(t, [0, null], [1.95, 'smirk'], [4, 'smile']); p.face.brow = S(t, [0, null], [.75, 'cocky']); p.face.blush = K(t, [3.4, 0], [4, .5]); p.hair.swing = K(t, [1.6, 0], [2.1, -1, 'snap'], [3, 0]); p.hair.lift = pulse(t, 2.02, .3) * .6; return p; },
      cam: cam([0, 1.5, 570], [1.5, 1.72, 530], [1.8, 1.3, 620], [2.04, 1.42, 600, 520, 5, 'snap'], [3.1, 1.48, 590, 520, 3], [3.7, 1.8, 520], [4.8, 1.92, 505]) },
    b: { n: 'เชิญครับ ก่อนตีสอง', dur: 3.2, hit: 1.2, bits: 'petal', c: ['#2a1230', '#7a2a44', '#f7d9c0', '#c9566c'], scene: 'silk',
      pose(t) {
        const p = H.base(), b = K(t, [.45, 0], [1.2, 1, 'back'], [3.2, .92]); H.breathe(p, t, 2.8, .6); const s = sin((t - 1.2) * TAU / 2.4) * K(t, [1.2, 0], [1.7, 1]);
        p.hip = -22 * b - s * 4; p.lean = 8.5 * b + K(t, [0, 0], [.45, -3], [.9, 0]) + s * .8; hd(p, t, [[0, 0], [.45, -5], [1.26, 6, 'back'], [1.9, 5], [2.25, -11, 'back'], [3.2, -10]], [[.45, 0], [1.2, 10]], [[0, 0], [.45, -7], [1.24, 34, 'back'], [1.95, 32], [2.3, 12, 'back'], [3.2, 12]]);
        leg(p, { x: -6 * b, knee: .2 * b }, { x: 52 * b, knee: .35 * b }, .3 * b);
        const o1 = [352, 600, 396, 652, 130], fl = [332, 492, 372, 608, 142], L = A(t, [0, REST], [.45, o1, 'io', 14], [.72, [400, 560, 400, 672, 200], 'io', 0], [1.22, fl, 'back', 20], [3.2, add(fl, [-4, -8])]); L[4] += s * 5;
        p.L = arm(L, S(t, [0, 'rest'], [.25, 'open:palm']), S(t, [0, 'body'], [.3, 'face'])); p.R = arm(A(t, [0, REST], [.5, LOW], [1.16, [516, 690, 424, 722, -96], 'io', 14], [3.2, [516, 690, 424, 722, -96]]), S(t, [0, 'rest'], [.6, 'flat:back']), 'body', 1);
        eye(p, S(t, [0, null], [.9, 'close'], [2.25, 'half'], [2.7, null])); p.face.mouth = S(t, [0, null], [.9, 'smile'], [2.25, 'smirk']); p.face.brow = S(t, [0, null], [2.2, 'cocky']); p.face.blush = .3; p.hair.swing = K(t, [.8, 0], [1.3, .7, 'snap'], [2, 0]); return p; },
      cam: cam([0, 1, 760], [.9, 1.05, 745], [1.24, 1.2, 690, 535, 3, 'snap'], [2.1, 1.28, 670, 540, 2], [3.2, 1.55, 590, 560, 0]) }
  });

  /* ================= P448 โทนี่: ด้นกลอน ร่ายมือร่วมสมัย ================= */
  /* ชั่วคราว: ถ้าแก้ rig.js แล้ว (ผิวแขนใน a2_osiris ไปอยู่แผ่นตัว) ลบ hips ได้เลย  จีบข้างสะโพกผ้าเขียว: คลุมมือเดิมที่ค้างอยู่บนแผ่นตัวเสื้อของชุดนี้ตอนยกแขน */
  const pan = k => g => { g.scale(k, 1); const q = g.createLinearGradient(-34, 0, 22, 0); q.addColorStop(0, '#0e2925'); q.addColorStop(.22, '#16362f'); q.addColorStop(.42, '#2a4c43'); q.addColorStop(.62, '#14332e'); q.addColorStop(.8, '#14332e'); q.addColorStop(1, '#14332e00'); g.fillStyle = q; g.beginPath(); g.moveTo(20, -78); g.bezierCurveTo(2, -74, -24, -62, -31, -42); g.bezierCurveTo(-36, -20, -34, 4, -28, 26); g.bezierCurveTo(-22, 48, -14, 64, -4, 79); g.lineTo(22, 79); g.lineTo(22, -78); g.fill(); };
  H.sprite('a4_panL', pan(1)); H.sprite('a4_panR', pan(-1));
  const hips = (p, t) => { return; const q = Object.assign({}, p, { lean: 0 }), a = cl((t - .04) / .05); if (a > 0) [0, 1].forEach(k => { const c = H.place(q, k ? 632 : 454, 852); p.fx.push({ k: k ? 'a4_panR' : 'a4_panL', x: c.x, y: c.y, r: 58, a, rot: 0, s: 0 }); }); };
  SIG.add('P448', {
    a: { n: 'วาดมือหนึ่งที เงียบทั้งงาน', dur: 4.9, hit: 2.45, bits: 'petal', c: ['#5a2a1c', '#c07a4a', '#ffe9c2', '#f0b070'], scene: 'sun',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.8, .9), s = K(t, [0, 0], [.8, 1], [1.6, -1], [2.1, -.8], [2.42, 1, 'back'], [4.9, .94]);
        p.hip += -18 * s; p.lean += 3.4 * s; hd(p, t, [[0, 0], [.95, 7], [1.75, -7], [2.2, -6], [2.52, 9, 'back'], [3.6, 7], [4, -5, 'io']], [[.9, 5], [1.7, -5], [2.5, 6, 'back'], [4, -3]], [[2, 0], [2.2, 7], [2.52, -5, 'back']]);
        const ft = K(t, [2.15, 0], [2.45, 1, 'back'], [3.6, 1], [3.95, 0]); leg(p, { x: 0, knee: .25 * ft }, { x: 30 * ft, lift: 46 * ft, knee: .6 * ft }, K(t, [0, 0], [.4, .16], [.8, .05], [1.2, .18], [1.6, .05], [2.15, .24], [2.45, .1, 'back'], [3.9, .05]));
        const hi = [350, 462, 366, 596, 148], mid = [356, 570, 396, 668, 168], lo = [324, 690, 396, 664, 138], fr = [470, 640, 414, 716, 200];
        const L = A(t, [0, REST], [.4, fr, 'io', 10], [.9, mid, 'io', 20], [1.3, lo, 'io', 10], [1.75, fr, 'io', 20], [2.1, add(fr, [6, 12])], [2.47, hi, 'back', 30], [3.7, hi], [4.2, [392, 580, 388, 690, 186], 'io', 0], [4.9, [392, 580, 388, 690, 186]]), R = A(t, [0, REST], [.45, LOW], [.95, [470, 690, 418, 712, 230], 'io', 10], [1.3, fr], [1.8, mid, 'io', 20], [2.15, [430, 720, 412, 706, 160]], [2.53, lo, 'back', 14], [3.7, lo], [4.25, [468, 700, 416, 716, 236], 'io'], [4.9, [468, 700, 416, 716, 236]]);
        L[4] += sin(t * 2.8) * 6; R[4] -= sin(t * 2.8 - .6) * 6; L[1] += dy; R[1] -= dy; p.L = arm(L, S(t, [0, 'rest'], [.2, 'flat:palm'], [2.25, 'wing'], [3.9, 'flat:palm']), S(t, [0, 'body'], [.2, 'face'])); p.R = arm(R, S(t, [0, 'rest'], [.3, 'flat:palm'], [2.25, 'wing'], [3.9, 'flat:palm']), S(t, [0, 'body'], [.5, 'face']), 1);
        eye(p, S(t, [0, null], [.4, 'close'], [2.5, null], [3.3, 'happy'], [4.1, null])); p.face.mouth = S(t, [0, null], [.3, 'smile'], [2.5, 'smirk'], [3.3, 'smile']); p.face.brow = S(t, [0, null], [2.45, 'up'], [3.3, null]); p.face.blush = .4; p.hair.swing = K(t, [0, 0], [.9, .5], [1.7, -.6], [2.5, .9, 'back'], [3.3, 0]); hips(p, t); return p; },
      cam: cam([0, 1.12, 720], [2.1, 1.08, 730], [2.5, 1.26, 660, 535, 4, 'snap'], [3.7, 1.32, 640, 538, 3], [4.9, 1.75, 550]) },
    b: { n: 'รับมุกหน่อย ส่งให้แล้ว', dur: 3, hit: 1.4, hit2: .55, bits: 'confetti', c: ['#173a36', '#3f7a68', '#ffe6bc', '#e0955a'], scene: 'rings',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 1.7, .9), c1 = pulse(t, .55, .14) + pulse(t, .92, .14);
        bod(p, t, [[0, 0], [.55, -14, 'back'], [.92, 12, 'back'], [1.15, 14], [1.4, 24, 'back'], [3, 22]], [[0, 0], [.55, 2, 'back'], [.92, -2, 'back'], [1.15, -3], [1.42, 5.5, 'back'], [3, 5]]); hd(p, t, [[0, 0], [.55, -7, 'back'], [.92, 7, 'back'], [1.46, -11, 'back'], [3, -9]], [[1.1, 0], [1.46, -9, 'back']], null); p.head.y += c1 * 7;
        leg(p, { x: K(t, [1.1, 0], [1.4, -34, 'back']), lift: pulse(t, .92, .18) * 18, knee: .2 }, { lift: pulse(t, .55, .18) * 18, x: K(t, [1.1, 0], [1.4, 14]) }, c1 * .08 + K(t, [1, 0], [1.18, .14], [1.4, .03, 'back']));
        const cl1 = [466, 620, 400, 716, 206], cr = [528, 632, 424, 738, 212], g = 46 * (1 - cl(c1 * 1.6)) * K(t, [.2, 1], [1.1, 1], [1.25, 0]);
        const L = A(t, [0, REST], [.35, cl1, 'io', 10], [1.15, cl1], [1.42, [312, 590, 392, 644, 116], 'back', 6], [3, [314, 596, 392, 646, 114]]), R = A(t, [0, REST], [.35, cr, 'io', 10], [1.15, cr], [1.46, [580, 676, 446, 738, 238], 'back', 0], [3, [580, 680, 446, 740, 238]]); L[0] -= g; R[0] -= g; L[1] += dy;
        p.L = arm(L, S(t, [0, 'rest'], [.18, 'flat:palm'], [1.2, 'open:palm']), S(t, [0, 'body'], [.18, 'face'])); p.R = arm(R, S(t, [0, 'rest'], [.18, 'flat:back'], [1.2, 'open:palm']), S(t, [0, 'body'], [.18, 'face']), 1);
        eye(p, S(t, [0, null], [.4, 'happy'], [1.2, 'close'], [1.45, null], [2.3, 'happy'])); p.face.mouth = S(t, [0, null], [.45, 'i'], [.75, 'a'], [1.1, 'o'], [1.4, 'laugh'], [2.1, 'smirk']); p.face.brow = S(t, [0, null], [1.4, 'up'], [2.1, null]); p.face.blush = .4; p.hair.swing = K(t, [1.1, 0], [1.5, .9, 'snap'], [2.3, 0]); hips(p, t); return p; },
      cam: cam([0, 1.3, 660], [1.15, 1.36, 640], [1.44, 1.36, 620, 505, -5, 'snap'], [3, 1.46, 600, 505, -3]) }
  });

  /* ================= P419 ไอซ์: เกราะหนัง ================= */
  SIG.add('P419', {
    a: { n: 'เสื้อไม่ต้องบาง ใจก็บางได้', dur: 4.8, hit: 2.15, bits: 'ember', c: ['#241c2c', '#5c4660', '#ffe2cf', '#c98a9a'], scene: 'beams',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.5, .6), pl = pulse(t, .75, .2) + pulse(t, 1.15, .2), st = K(t, [1.75, 0], [2.12, 1, 'back'], [3.4, 1], [3.8, .15]);
        p.head.y = 0; hd(p, t, [[0, 4], [1.4, 6], [1.8, 0], [2.2, 0], [2.7, 0], [2.95, 12, 'back'], [3.25, -9, 'back'], [3.55, 0], [3.95, 9, 'back']], [[3.5, 0], [3.95, 6]], [[0, 14], [1.4, 14], [1.8, -8], [2.2, 9, 'back'], [3.4, 4], [3.95, 2]]); bod(p, t, [[0, 10], [1.4, 9], [1.8, -8], [2.15, 0], [3.5, 0], [3.95, -14, 'back']], [[0, -2], [1.4, -2], [1.85, 3], [2.15, 0], [3.95, 2]]); p.chest += K(t, [1.8, .2], [2.15, 1, 'back'], [3.4, .4]);
        leg(p, { x: -46 * st }, { x: 46 * st + 0, lift: K(t, [1.5, 0], [1.86, 64, 'io'], [2.12, 0, 'in']), knee: K(t, [1.5, 0], [1.86, .7], [2.12, .2]) }, .18 * st + pulse(t, 2.25, .2) * .14);
        const fi = [452, 596, 388, 700, 196], gr = W(610, 654, 262, 0, 52, 452, 716), vL = [338, 742, 350, 624, 10], nk = [428, 500, 340, 590, 236], L = A(t, [0, fi], [1.45, fi], [1.85, [420, 560, 352, 650, 200], 'io', 0], [2.15, vL, 'back', 20], [3.35, vL], [3.95, nk, 'io', 30], [4.8, nk]), R = A(t, [0, gr], [1.45, gr], [1.85, [420, 560, 352, 650, 200], 'io', 40], [2.19, vL, 'back', 20], [3.4, vL], [3.95, REST]); R[1] += pl * 12; R[0] += pl * -6; L[1] -= pl * 5;
        p.L = arm(L, S(t, [0, 'fist'], [3.55, 'rest']), S(t, [0, 'face'], [2.1, 'body'], [3.6, 'back'])); p.L = onHead(p, p.L, on(t, 3.8, 9)); p.R = arm(R, S(t, [0, 'grip'], [1.6, 'fist'], [3.6, 'rest']), S(t, [0, 'face'], [2.1, 'body']), 1);
        eye(p, S(t, [0, 'down'], [1.5, 'close'], [2.15, 'glare'], [2.8, 'close'], [3.4, null], [4, 'happy'])); p.face.mouth = S(t, [0, null], [.65, 'grit'], [1.35, null], [2.15, 'smirk'], [2.8, null], [3.95, 'laugh']); p.face.brow = S(t, [0, null], [2.1, 'angry'], [3.4, null]); p.look = { x: S(t, [0, 0], [3.5, .9], [3.95, 0]), y: 0 }; p.face.blush = K(t, [3.4, 0], [3.9, 1]); return p; },
      cam: cam([0, 1.7, 590], [1.4, 1.75, 580], [1.85, 1.1, 720], [2.18, 1.4, 620, 543, 0, 'snap'], [3.4, 1.46, 600], [3.95, 1.55, 560, 512, 3], [4.8, 1.64, 545, 512, 2]) },
    b: { n: 'ไหล่นี้ว่าง ซบได้', dur: 2.9, hit: .9, bits: 'bubble', c: ['#3a2b44', '#8f6f8c', '#ffe9dc', '#f2b6b4'], scene: 'rings',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 1.1, .8), fx = pulse(t, 1.25, .16);
        bod(p, t, [[0, 0], [.45, -8], [.88, 18, 'back'], [2.9, 15]], [[0, 0], [.45, 3], [.92, -3.5, 'back'], [1.6, -3], [1.95, -5]]); hd(p, t, [[0, 0], [.45, 4], [.95, 6, 'back'], [1.6, 5], [2, -12, 'back'], [2.9, -11]], [[.95, 4], [1.6, 4], [2, -14, 'back']], [[.45, 6], [.95, -3], [2, 6]]);
        leg(p, { x: K(t, [.4, 0], [.85, -26, 'back']) }, { x: K(t, [.4, 0], [.85, 18, 'back']), knee: .25 }, K(t, [.1, 0], [.45, .14], [.85, 0, 'back']));
        const fl = [338, 478, 312, 596, 198], ch = [404, 548, 342, 656, 196], L = A(t, [0, REST], [.45, [372, 720, 356, 650, 30], 'io', 10], [.9, fl, 'back', 26], [1.6, add(fl, [2, -2])], [2, ch, 'back', 0], [2.9, ch]); L[1] -= fx * 10; L[0] += fx * 4; p.L = arm(L, S(t, [0, 'rest'], [.3, 'fist']), 'face'); p.L.hs = 1.04;
        p.R = arm(A(t, [0, REST], [.5, LOW], [.95, [470, 752, 396, 690, -46], 'back', 12], [2.9, [470, 752, 396, 690, -46]]), 'rest', 'body', 1);
        eye(p, S(t, [0, null], [.4, 'close'], [.9, 'half'], [1.6, null], [2, 'close'], [2.5, null])); if (t > 2.4) p.face.eyeR = 'wink'; p.face.mouth = S(t, [0, null], [.4, 'grit'], [.9, 'smirk'], [1.95, 'smile']); p.face.brow = S(t, [0, null], [.9, 'cocky'], [1.9, null]); p.face.blush = K(t, [1.6, .1], [2, .9]); const q = { x: 326, y: 480 }; fly(p, t, .94, .6, 'spark', q, { dx: -30, dy: -26, r0: 12, r: 30, w: 0 }); return p; },
      cam: cam([0, 1.15, 700], [.6, 1.12, 700], [.94, 1.45, 580, 515, -4, 'snap'], [1.7, 1.5, 575, 515, -3], [2.9, 1.72, 545, 510, -1]) }
  });

  /* ================= P415 ทีม: ขอไฟดวงเดียว ================= */
  const spot = (g, W, H, t, C, h) => { const off = K(t, [.62, 0], [.66, 1, 'lin'], [2.3, 1], [2.36, .35, 'lin']), o = K(t, [2.28, 0], [2.36, 1, 'lin']); if (t < .66) SIG.scenes.beams(g, W, H, t, C, 0); g.fillStyle = al('#14080c', off * .62); g.fillRect(0, 0, W, H); if (o > 0) { const w = W * .5, x = W * .5, q = g.createLinearGradient(0, 0, 0, H * .92); q.addColorStop(0, al(C[2], .85 * o)); q.addColorStop(1, al(C[2], .16 * o)); g.fillStyle = q; poly(g, [[x - W * .05, -5], [x + W * .05, -5], [x + w, H * .9], [x - w, H * .9]]); g.save(); g.translate(x, H * .9); g.scale(1, .17); glow(g, 0, 0, w * 1.1, C[2], .85 * o); g.restore(); for (let i = 0; i < 26; i++) { const u = (rn(i) + t * .06) % 1; g.fillStyle = al(C[2], .7 * sin(u * PI) * o); g.beginPath(); g.arc(x + (rn(i + 40) - .5) * w * 1.5 * u, u * H * .85, W * .005, 0, 7); g.fill(); } } };
  SIG.add('P415', {
    a: { n: 'ดีดนิ้วที ไฟเหลือเราคนเดียว', dur: 4.9, hit: 2.35, bits: 'none', c: ['#3a0f14', '#7c2a2c', '#fff0d8', '#e07a62'], bg: spot,
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.7, .7), lu = K(t, [1.95, 0], [2.33, 1, 'back'], [3.5, 1], [4, .1]); p.sx = SIG.spin(t, 1.05, 1.9, 1);
        bod(p, t, [[0, 0], [.4, 12, 'back'], [.95, 10], [1.1, 0], [2, 8], [2.33, -20, 'back'], [3.5, -19], [4, 12]], [[0, 0], [.4, -2.5], [1, 3], [2, -3], [2.35, 4, 'back'], [3.5, 3.4], [4, -2]]); hd(p, t, [[0, 0], [.42, -6, 'back'], [1, 4], [2.02, -4], [2.42, 8, 'back'], [3.4, 7], [4, -7, 'back']], [[.4, -3], [2.4, 5], [4, -4]], [[.6, 0], [1, 8], [2, 12], [2.42, -11, 'back'], [3.3, -9], [3.9, 4], [4.3, 0]]);
        leg(p, { x: -58 * lu, knee: .55 * lu }, { x: 46 * lu, knee: .2 * lu }, K(t, [.7, 0], [1, .16], [1.25, 0], [1.9, 0], [2.02, .3], [2.34, .46, 'back'], [3.5, .44], [4, 0])); p.y = -14 * pulse(t, 1.48, .4);
        const sn = [374, 500, 376, 630, 178], tk = [494, 668, 420, 712, 238], up = [424, 262, 380, 416, 186], ct = [500, 640, 408, 708, 236], L = A(t, [0, REST], [.42, sn, 'back', 16], [.72, sn], [1.05, tk, 'io', 10], [1.95, tk], [2.1, [360, 540, 376, 640, 168], 'in', 14], [2.38, up, 'back', 12], [3.3, add(up, [-2, -4])], [3.9, ct, 'io', 60], [4.9, ct]); L[4] += pulse(t, .62, .1) * -18;
        p.L = arm(L, S(t, [0, 'rest'], [.2, 'fist'], [.62, 'gun'], [.95, 'fist'], [2.1, 'open:back'], [3.34, 'fist']), 'face'); p.R = arm(A(t, [0, REST], [.45, LOW], [1.05, add(tk, [0, 8]), 'io', 10], [1.95, add(tk, [0, 8])], [2.4, [326, 704, 390, 646, 66], 'back', 10], [3.4, [330, 712, 392, 650, 62]], [4, PT.hip, 'io'], [4.9, PT.hip]), S(t, [0, 'rest'], [.9, 'fist'], [2.1, 'open'], [3.7, 'fist']), 'body', 1);
        eye(p, S(t, [0, null], [.5, 'half'], [.95, 'close'], [3.1, 'half'], [3.5, null])); p.face.mouth = S(t, [0, null], [.45, 'smirk'], [1, null], [2.35, 'o'], [2.9, 'smile'], [3.9, 'smirk']); p.face.brow = S(t, [0, 'cocky'], [1, null], [3.8, 'cocky']); p.hair.swing = K(t, [1.8, 0], [2.1, 1], [2.45, -.6, 'snap'], [3.2, 0]); p.hair.lift = pulse(t, 2.35, .35) * .1; fly(p, t, .62, .5, 'spark', { x: 366, y: 400 }, { dx: 0, dy: -8, r0: 20, r: 44, w: 0 }); return p; },
      cam: cam([0, 1.3, 640], [.7, 1.35, 630], [1.2, 1.05, 740], [2.1, 1.02, 750], [2.4, 1.16, 680, 543, 3, 'snap'], [3.4, 1.24, 660, 543, 1], [4, 1.68, 570], [4.9, 1.78, 550]) },
    b: { n: 'กรอบนี้ มีไว้ใส่หน้าเรา', dur: 3, hit: 1.2, bits: 'glitter', c: ['#2b2028', '#8a4a48', '#ffe4cf', '#e8a08c'], scene: 'frames',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 1.4, .6), k = pulse(t, .42, .16) + pulse(t, .8, .16);
        bod(p, t, [[0, 0], [.42, 14, 'snap'], [.62, 14], [.8, -14, 'snap'], [1, -14], [1.2, 20, 'back'], [3, 18]], [[0, 0], [.42, -2.5, 'snap'], [.62, -2.5], [.8, 2.5, 'snap'], [1, 2.5], [1.22, -4, 'back'], [3, -3.4]]); hd(p, t, [[0, 0], [.44, 6, 'snap'], [.64, 6], [.82, -6, 'snap'], [1.02, -6], [1.26, 8, 'back'], [2.1, 7], [2.5, 3]], [[1.02, 0], [1.26, 4]], [[1, 0], [1.1, 6], [1.26, -2, 'back']]);
        leg(p, { x: K(t, [1, 0], [1.2, -18, 'back']) }, { x: K(t, [1, 0], [1.2, 30, 'back']), knee: .4 * K(t, [1, 0], [1.2, 1]) }, k * .1);
        const ov = [446, 250, 360, 400, 250], un = W(560, 526, 264, 0, 74, 400, 612), vt = [370, 500, 372, 634, 180];
        const L = A(t, [0, REST], [.42, vt, 'snap', 16], [.6, vt], [.8, un, 'snap', 0], [.98, un], [1.09, vt, 'lin', 16], [1.24, ov, 'out', 10], [3, ov]), R = A(t, [0, REST], [.42, un, 'snap', 10], [.6, un], [.8, vt, 'snap', 0], [.98, vt], [1.24, un, 'back', 0], [3, un]);
        p.L = onHead(p, arm(L, S(t, [0, 'rest'], [.2, 'flat:back']), 'face'), on(t, 1.1, 9) * .8); p.R = onHead(p, arm(R, S(t, [0, 'rest'], [.2, 'flat:back']), 'face', 1), on(t, 1.1, 9) * .8);
        eye(p, S(t, [0, null], [.4, 'half'], [1, 'close'], [1.24, null], [2.2, 'half'], [2.6, null])); p.look = { x: 0, y: 0 }; p.face.mouth = S(t, [0, null], [1.2, 'smirk'], [2.2, 'smile']); p.face.brow = S(t, [0, null], [.4, 'cocky'], [2.2, null]); p.face.blush = .25; p.hair.swing = K(t, [1, 0], [1.3, .7, 'snap'], [2, 0]); return p; },
      cam: cam([0, 1.3, 620], [1.05, 1.34, 600], [1.24, 1.66, 480, 543, 4, 'snap'], [3, 1.78, 470, 543, 1]) }
  });

  /* ================= R14 พอร์ช: เวลาสี่นาที ================= */
  const clock = (g, W, H, t, C, h) => { const x = W / 2, y = H * .4, R = W * .56; glow(g, x, y, W * .8, C[2], .3 + h * .25); g.save(); g.translate(x, y); g.lineWidth = W * .012; g.strokeStyle = al(C[3], .8); g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); g.lineWidth = W * .004; g.beginPath(); g.arc(0, 0, R * .93, 0, 7); g.stroke(); for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * TAU); g.fillStyle = al(i % 5 ? C[2] : C[3], i % 5 ? .4 : .95); g.fillRect(-W * (i % 5 ? .002 : .007), -R * .9, W * (i % 5 ? .004 : .014), R * (i % 5 ? .05 : .12)); g.restore(); } const a = K(t, [0, 0], [2, .22, 'lin'], [2.5, TAU * .9, 'out'], [4.8, TAU * 1.15, 'lin']), hand = (r, l, w, c) => { g.save(); g.rotate(r); g.fillStyle = c; poly(g, [[-w, R * .1], [0, -l], [w, R * .1]]); g.restore(); }; g.fillStyle = al(C[2], .16 + h * .2); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R * .88, -PI / 2, -PI / 2 + min(TAU * .999, a)); g.fill(); hand(a, R * .84, W * .014, al(C[2], .9)); hand(a / 12 + 5, R * .55, W * .02, al(C[3], .9)); g.restore(); };
  SIG.add('R14', {
    a: { n: 'ให้สี่นาที รักให้ทันนะครับ', dur: 4.7, hit: 2.05, bits: 'glitter', c: ['#141f38', '#3e5478', '#fbf0dc', '#dcb778'], bg: clock,
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.3, .8), tug = pulse(t, 3.65, .15) + pulse(t, 3.95, .15);
        bod(p, t, [[0, 0], [.5, 10], [1.5, 9], [2.02, -19, 'back'], [3, -18], [3.5, 12, 'io']], [[0, 0], [.5, -2], [1.6, -3], [2.06, 4, 'back'], [3, 3.4], [3.5, -2, 'io']]); hd(p, t, [[0, 0], [.5, -7], [1.1, -7], [1.4, 2], [1.75, 4], [2.1, 10, 'back'], [3, 8], [3.5, -6, 'io'], [4.3, 5, 'back']], [[.5, -6], [1.4, 0], [2.1, 6, 'back'], [3.5, -2]], [[0, 0], [.5, 14], [1.1, 14], [1.4, 0], [1.8, 6], [2.1, -7, 'back'], [3.4, -4], [4, -6]]);
        leg(p, { x: K(t, [1.6, 0], [2, -10]) }, { x: K(t, [1.6, 0], [2, 34, 'back'], [3.1, 34], [3.5, 8]), knee: K(t, [1.6, 0], [2, .3], [3.1, .3], [3.5, 0]) }, K(t, [1.4, 0], [1.78, .12], [2.02, 0, 'back']));
        const wt = [490, 648, 380, 690, 258], sn = [358, 484, 364, 622, 172], bt = W(516, 556, 232, -6, 70, 390, 690), L = A(t, [0, REST], [.48, wt, 'back', 10], [1.35, wt], [1.76, [404, 620, 384, 700, 180], 'io', 0], [2.05, sn, 'back', 12], [3.05, sn], [3.5, bt, 'io', 20], [4.7, bt]); L[0] += tug * 7; const tp = pulse(t, .78, .09) + pulse(t, 1, .09), ta = W(566, 632, 236, -15, 92, 420, 740);
        p.L = arm(L, S(t, [0, 'rest'], [.25, 'fist'], [1.5, 'fist'], [2.05, 'gun'], [3.25, 'grip']), S(t, [0, 'body'], [.25, 'face'])); const R = A(t, [0, REST], [.55, add(ta, [-20, 20]), 'io', 10], [1.15, add(ta, [-20, 20])], [1.75, LOW, 'io', 10], [2.1, [462, 756, 408, 690, -36], 'back'], [4.7, [462, 756, 408, 690, -36]]); R[0] += tp * 18; R[1] -= tp * 18; p.R = arm(R, S(t, [0, 'rest'], [.3, 'point'], [1.5, 'rest']), S(t, [0, 'body'], [.3, 'face'], [1.5, 'body']), 1); p.head.x -= tug * 3;
        eye(p, S(t, [0, null], [.35, 'down'], [1.3, null], [1.75, 'close'], [2.05, null], [3.35, 'close'], [3.8, 'half'], [4.25, null])); p.face.mouth = S(t, [0, null], [1.25, 'u'], [1.7, null], [2.05, 'smirk']); p.face.brow = S(t, [0, null], [1.3, 'up'], [1.75, null], [2.05, 'cocky']); p.face.blush = .2; p.hair.swing = K(t, [1.7, 0], [2.15, -.7, 'snap'], [2.9, 0]); const q = { x: 352, y: 390 }; fly(p, t, 2.05, .5, 'spark', q, { dx: 0, dy: -6, r0: 20, r: 46, w: 0 }); for (let i = 0; i < 4; i++) fly(p, t, 2.07, .6, 'spark', q, { dx: cos(-2.7 + i * .8) * 90, dy: sin(-2.7 + i * .8) * 90, r0: 7, r: 14, w: 0, ph: i }); return p; },
      cam: cam([0, 1.2, 700], [.55, 1.6, 580], [1.4, 1.66, 560], [1.8, 1.3, 620], [2.08, 1.5, 560, 525, 5, 'snap'], [3.05, 1.55, 550, 525, 3], [4.7, 1.9, 510]) },
    b: { n: 'หมดเวลา จูบนี้ขอคืน', dur: 3.4, hit: 1.55, bits: 'snow', c: ['#1b2740', '#5d6f92', '#fff2da', '#e9c48e'], scene: 'city',
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.4, .7);
        /* ส่งจูบ → ชำเลืองนาฬิกา → คว้าคืนกลางอากาศ → เก็บใส่กระเป๋าเวสต์ */
        bod(p, t, [[0, 0], [.35, -8], [.72, 10, 'back'], [1.25, 12], [1.52, -24, 'back'], [2, -22], [2.5, 14, 'io']], [[0, 0], [.72, 2], [1.28, 4.5], [1.56, -7.5, 'back'], [2, -6.5], [2.5, 2, 'io']]); hd(p, t, [[0, 0], [.35, 5], [.74, -6, 'back'], [1.28, 4], [1.6, -8, 'back'], [2, -7], [2.55, 7, 'back']], [[1.28, 4], [1.6, -8, 'back'], [2.5, 3]], [[0, 0], [.35, 7], [.74, -3], [1.28, 4], [1.6, -3, 'back'], [2.5, 4], [2.9, -2]]);
        leg(p, { x: K(t, [1.25, 0], [1.5, -46, 'back'], [2, -44], [2.45, 0]), knee: K(t, [1.25, 0], [1.5, .5, 'back'], [2, .5], [2.45, 0]), lift: pulse(t, 1.38, .14) * 20 }, { x: K(t, [1.25, 0], [1.5, 26, 'back'], [2, 26], [2.45, 12]) }, K(t, [1, 0], [1.28, .1], [1.52, .2, 'back'], [2, .18], [2.45, 0]));
        const lip = W(528, 468, 214, -4, 72, 414, 688), go = [392, 590, 394, 704, 156], wd = [440, 640, 392, 724, 200], gr = [316, 500, 366, 622, 146], pk = [474, 690, 384, 742, 282], L = A(t, [0, REST], [.32, lip, 'io', 30], [.52, lip], [.76, go, 'back', 6], [1.08, go], [1.28, wd, 'io', 0], [1.55, gr, 'back', 6], [2, gr], [2.48, pk, 'io', 26], [3.4, pk]); L[0] += pulse(t, 2.72, .14) * 6 + pulse(t, 2.98, .14) * 6;
        p.L = onHead(p, arm(L, S(t, [0, 'rest'], [.12, 'blow'], [.6, 'open:palm'], [1.52, 'fist'], [2.55, 'flat:back']), S(t, [0, 'body'], [.1, 'face'])), on(t, .2, .62, .1)); p.R = arm([462, 762, 396, 692, -32], 'rest', 'body', 1);
        eye(p, S(t, [0, null], [.25, 'close'], [.7, null], [1.5, null], [2.2, 'half'], [3.2, null])); if (t > 2.6 && t < 3.15) p.face.eyeR = 'wink'; p.look = { x: S(t, [0, 0], [1, -1], [2, 0]), y: 0 }; p.face.mouth = S(t, [0, null], [.2, 'kiss'], [.72, 'smile'], [1.1, 'u'], [1.55, 'smirk']); p.face.brow = S(t, [0, null], [1, 'up'], [1.55, 'cocky']); p.face.blush = .25; p.hair.swing = K(t, [1.25, 0], [1.62, .9, 'snap'], [2.4, 0]);
        const u = cl((t - .66) / .89); if (u > 0 && u < 1) p.fx.push({ k: 'kiss', x: lp(430, 292, sin(u * PI * .5)), y: lp(470, 410, u) - sin(u * PI) * 60, r: lp(14, 34, cl(u * 3)), a: 1, rot: -10 + sin(u * 9) * 8, s: 0 }); return p; },
      cam: cam([0, 1.5, 560], [.7, 1.4, 590, 530], [1.3, 1.3, 620, 525], [1.58, 1.42, 580, 510, -5, 'snap'], [2, 1.46, 575, 512, -4], [2.55, 1.72, 550, 543, 1], [3.4, 1.8, 540]) }
  });

  /* ================= P227 ภู่กัน: กรอบประตู มัดหมี่ ================= */
  const door = (g, W, H, t, C, h) => { const o = K(t, [1.5, .12], [2.4, 1, 'out']), x0 = W * .5 - W * .33 * o, x1 = W * .5 + W * .4 * o, y0 = H * .05, q = g.createLinearGradient(0, y0, 0, H * .9); q.addColorStop(0, al(C[2], .95)); q.addColorStop(1, al(mix(C[2], C[3], .5), .8)); g.fillStyle = q; g.fillRect(x0, y0, x1 - x0, H * .85); poly(g, [[x0, H * .9], [x1, H * .9], [x1 + W * .22, H], [x0 - W * .22, H]]); glow(g, W / 2, H * .4, W * .75, C[2], .3 * o + h * .3); g.fillStyle = mix(C[0], C[3], .35); g.fillRect(x0 - W * .05, y0 - H * .02, W * .05, H * .87); g.fillRect(x1, y0 - H * .02, W * .05, H * .87); g.fillRect(x0 - W * .05, y0 - H * .03, x1 - x0 + W * .1, H * .03); g.fillStyle = al('#ffe7bd', .5); g.fillRect(x0 - W * .01, y0, W * .01, H * .85); g.fillRect(x1, y0, W * .01, H * .85); };
  SIG.add('P227', {
    a: { n: 'ขอสิบวิ ขาสั่น แต่หล่อ', dur: 5, hit: 2.45, bits: 'glitter', c: ['#2a1c1a', '#6a3f2c', '#ffe3b4', '#d99a5c'], bg: door,
      pose(t) {
        const p = H.base(), [dx, dy] = live(p, t, 2.8, .6), ln = K(t, [2, 0], [2.45, 1, 'back'], [5, .97]), tr = sin(t * 34) * on(t, .3, 1.9, .3);
        p.lean += -6.5 * ln; p.hip += 30 * ln; hd(p, t, [[0, 0], [.45, 9, 'back'], [1.3, 7], [1.75, 2], [2.1, 5], [2.5, -5, 'back'], [3.5, -4], [4, 6, 'io']], [[.45, 9, 'back'], [1.7, 0], [2.5, -4], [4, 3]], [[0, 0], [.45, 4], [1.75, 12], [2.1, 13], [2.5, -5, 'back'], [4, 2]]); bod(p, t, [[0, 0], [.45, -8, 'back'], [1.9, 0]], [[0, 0], [.45, 2.5], [1.9, 0]]);
        leg(p, { x: tr * 1.6, knee: abs(tr) * .06 }, { x: -46 * ln - tr * 1.6, lift: pulse(t, 2.25, .22) * 20 + 4 * ln, knee: .2 * ln }, K(t, [1.5, 0], [2.05, .12], [2.4, 0]));
        const blk = [414, 560, 392, 692, 178], jam = [318, 438, 346, 574, 176], L = A(t, [0, REST], [.42, blk, 'back', 14], [1.3, add(blk, [-4, 6])], [1.9, [430, 740, 410, 700, 20], 'io', 30], [2.1, [400, 720, 396, 690, 60]], [2.45, jam, 'back', 26], [5, jam]); p.L = arm(L, S(t, [0, 'rest'], [.15, 'open:palm'], [1.55, 'rest'], [2.1, 'flat:back']), S(t, [0, 'body'], [.15, 'face'])); p.L.hs = K(t, [.1, 1], [.45, 1.32, 'back'], [1.3, 1.3], [1.7, 1]);
        const gl = W(434, 396, 236, -15, 92, 356, 566), R = A(t, [0, REST], [2, REST], [2.5, [462, 760, 404, 692, -36], 'io', 10], [3.4, [462, 760, 404, 692, -36]], [3.95, gl, 'io', 60], [5, gl]); const ps = pulse(t, 4.3, .18); R[1] += ps * 5; p.R = onHead(p, arm(R, S(t, [0, 'rest'], [3.55, 'point']), S(t, [0, 'body'], [3.55, 'face']), 1), on(t, 3.75, 9));
        eye(p, S(t, [0, null], [.3, 'close'], [1.4, 'half'], [1.9, 'close'], [2.5, 'half'], [3.6, null])); p.look = { x: S(t, [0, 0], [1.4, 1], [1.9, 0]), y: 0 }; p.face.mouth = S(t, [0, null], [.3, 'wavy'], [1.5, 'u'], [2.45, 'smirk'], [4.2, 'smile']); p.face.brow = S(t, [0, null], [.3, 'sad'], [1.9, null], [2.45, 'cocky']); p.face.blush = K(t, [.2, .2], [.5, .8], [2, .8], [2.6, .2]); return p; },
      cam: cam([0, 1.6, 540], [.5, 1.7, 540], [1.5, 1.5, 580], [2.1, 1.1, 720], [2.5, 1.36, 600, 520, -3, 'snap'], [3.5, 1.38, 590, 520, -2], [5, 1.46, 565, 538]) },
    b: { n: 'กางลายให้ดูทั้งผืน', dur: 3.3, hit: 1.4, bits: 'ribbon', c: ['#1d2840', '#48608a', '#ffe2b6', '#d08a54'], scene: 'silk',
      pose(t) {
        const p = H.base(); H.breathe(p, t, 2.8, .7); p.sx = SIG.spin(t, .35, 1.12, 1); const s = sin((t - 1.4) * TAU / 2.2) * K(t, [1.4, 0], [1.8, 1]);
        bod(p, t, [[0, 0], [.35, -8], [1.1, 8], [1.38, -16, 'back'], [3.3, -15]], [[0, 0], [.35, 3], [1.1, -3], [1.42, 3.4, 'back'], [3.3, 3]]); hd(p, t, [[0, 0], [1.1, 6], [1.46, -8, 'back'], [3.3, -7]], [[1.1, 4], [1.46, -5, 'back']], [[0, 0], [.35, 6], [1.1, 9], [1.46, -8, 'back'], [3.3, -5]]); p.lean += s * 1.2; p.hip -= s * 5;
        leg(p, { x: K(t, [1, 0], [1.38, -12]) }, { x: K(t, [1, 0], [1.38, 42, 'back']), knee: .2 }, K(t, [.1, 0], [.35, .14], [.6, 0], [1.1, .14], [1.38, 0, 'back']));
        const tk = [480, 690, 420, 712, -76], hi = [300, 548, 386, 590, 112], lo = [316, 700, 396, 642, 70], L = A(t, [0, REST], [.35, tk, 'io', 8], [1.08, tk], [1.4, hi, 'back', 10], [3.3, hi]), R = A(t, [0, REST], [.35, tk, 'io', 8], [1.12, tk], [1.46, lo, 'back', 10], [3.3, lo]); L[1] += s * 18; L[4] += s * 10; R[1] -= s * 18; R[4] -= s * 10;
        p.L = arm(L, S(t, [0, 'rest'], [1.1, 'flat:back']), 'body'); p.R = arm(R, S(t, [0, 'rest'], [1.1, 'flat:back']), 'body', 1);
        eye(p, S(t, [0, null], [.3, 'close'], [1.45, 'half'], [2.3, null])); p.face.mouth = S(t, [0, null], [1.4, 'smirk'], [2.4, 'smile']); p.face.brow = S(t, [0, null], [1.4, 'cocky']); p.face.blush = .2; return p; },
      cam: cam([0, 1, 760], [1.1, 1, 760], [1.44, 1.1, 680, 538, 4, 'snap'], [3.3, 1.14, 660, 538, 2]) }
  });
}

});
