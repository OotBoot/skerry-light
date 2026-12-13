'use strict';
// Skerry Clash: the third set (v254), part b: its cards' portraits (into RL_ART, as src/rlart.js paints the others) and
// their 3D models and motions (into RL3_MODELS and RL3_ANIM, as src/rl3d.js builds the others).
(() => {
  const W = rlMat;
  // ---------- small painting tools of this part ----------
  // a handbell, its grip on (x, y), its mouth turned up and over by rot
  const bell2 = (g, x, y, s, rot) => {
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    rlaLimb(g, [[0, 6], [0, -1]], 2.6, '#5a3a20');
    rlaPoly(g, [[-2.4, -1], [2.4, -1], [4, -5], [5.5, -10], [8, -13.5], [-8, -13.5], [-5.5, -10], [-4, -5]], rlaLin(g, -8, -2, 8, -14, ['#fff0b0', '#d8a030', '#6a4410']), null, 1);
    rlaEll(g, 0, -13.6, 8.2, 2.2, rlaLin(g, -8, -14, 8, -13, ['#ffe8a0', '#a8761e']), null, 0.9); rlaEll(g, 0, -13.8, 6.4, 1.3, '#2a1808', false); rlaEll(g, 1.5, -13.4, 1.6, 1.1, '#5a4a3a', false);
    g.restore();
  };
  // a little four-point star (a stun, a glint)
  const star4 = (g, x, y, r, col) => { rlaGlow(g, x, y, r * 2.2, col, 0.7); rlaPoly(g, [[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]], '#fffbe8', false); };
  // a note of a song, a black head and a stem (two joined if beam)
  const note = (g, x, y, s, beam) => {
    const one = (a, b) => { rlaEll(g, a, b, 2.2 * s, 1.6 * s, '#fff4dc', 'rgba(20,12,8,0.8)', 0.8, -0.4); rlaLimb(g, [[a + 2 * s, b - 0.4 * s], [a + 2 * s, b - 9 * s]], 0.8 * s, '#fff4dc', 'rgba(20,12,8,0.8)'); };
    one(x, y); if (beam) { one(x + 6 * s, y + 1.5 * s); rlaPoly(g, [[x + 1.6 * s, y - 9.6 * s], [x + 8.4 * s, y - 8.1 * s], [x + 8.4 * s, y - 6.3 * s], [x + 1.6 * s, y - 7.8 * s]], '#fff4dc', 'rgba(20,12,8,0.8)', 0.7); }
    else rlaLimb(g, [[x + 2 * s, y - 9 * s], [x + 4.5 * s, y - 6 * s]], 0.8 * s, '#fff4dc', false);
  };
  // a great pale moth, its body on (x, y), s its size, turned a radians (0: head up)
  const moth = (g, x, y, s, a) => {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
    for (const sd of [-1, 1]) {
      rlaPoly(g, [[sd * 1, 1], [sd * 9, 3], [sd * 12, 8], [sd * 8, 12], [sd * 2, 7]], rlaLin(g, 0, 0, sd * 12, 10, ['#e8dcbc', '#b8a480']), null, 0.8);
      rlaPoly(g, [[sd * 1, -2], [sd * 8, -11], [sd * 17, -13], [sd * 20, -9], [sd * 15, -1], [sd * 3, 3]], rlaLin(g, 0, -12, sd * 20, 0, ['#fff8e4', '#e0d0a8', '#a08a60']), null, 0.9);
      g.strokeStyle = 'rgba(90,70,40,0.5)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(sd * 4, -4); g.quadraticCurveTo(sd * 11, -8, sd * 17, -6); g.stroke();
      rlaEll(g, sd * 11, -6, 2.4, 2.4, '#5a4028', false); rlaEll(g, sd * 11, -6, 1.3, 1.3, '#e8b060', false); rlaEll(g, sd * 6, 7, 1.4, 1.4, '#7a5a3a', false);
      g.strokeStyle = 'rgba(30,20,10,0.75)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(sd * 0.6, -7); g.quadraticCurveTo(sd * 4, -13, sd * 7, -14); g.stroke();
      for (let k = 1; k < 5; k++) { const t = k / 5, px = sd * (0.6 + 6.4 * t), py = -7 - 7 * t; g.beginPath(); g.moveTo(px, py); g.lineTo(px + sd * 1.2, py + 1); g.stroke(); }
    }
    rlaEll(g, 0, 1, 2, 6, rlaLin(g, -2, 0, 2, 0, ['#e8d8b8', '#8a7458']), null, 0.8); rlaEll(g, 0, -5.6, 2, 1.8, '#d8c8a0', null, 0.7);
    g.fillStyle = '#100a08'; g.fillRect(-1.4, -6.4, 0.8, 0.8); g.fillRect(0.6, -6.4, 0.8, 0.8);
    g.restore();
  };
  // a wicker crab pot, its foot on (x, y), w wide
  const pot = (g, x, y, w) => {
    const h = w * 0.62;
    g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * 0.5); g.bezierCurveTo(x - w / 2, y - h * 1.15, x + w / 2, y - h * 1.15, x + w / 2, y - h * 0.5); g.lineTo(x + w / 2, y); g.closePath();
    g.fillStyle = rlaLit(g, x - w / 2, y - h, x + w / 2, y, '#a8824a', 0.45); g.fill(); g.strokeStyle = 'rgba(20,12,6,0.8)'; g.lineWidth = 1.1; g.stroke();
    g.save(); g.clip(); g.strokeStyle = 'rgba(60,36,14,0.55)'; g.lineWidth = 0.5;
    for (let i = -6; i <= 6; i++) { const bx = x + i * w / 12; g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(bx - i * 0.3, y - h * 0.8, x + i * w / 40, y - h); g.stroke(); }
    for (let k = 1; k < 8; k++) { const yy = y - k * h / 8; g.beginPath(); g.moveTo(x - w / 2, yy); g.lineTo(x + w / 2, yy); g.stroke(); }
    g.restore();
    rlaEll(g, x, y - h * 0.86, w * 0.16, w * 0.06, '#1a0e06', 'rgba(60,36,14,0.9)', 1);
  };

  // ---------- portraits ----------
  Object.assign(RL_ART, {
    bellman(g, R) {
      rlaSky(g, '#24243e', '#6a5a6e', '#d89a6a', 60); rlaSea(g, 60, '#3a3a4a', '#161822', R, 'rgba(255,200,150,0.3)');
      rlaBank(g, 88, '#3e3a3a', R);
      const m = rlaMan(g, { x: 42, y: 97, s: 1.2, coat: '#3a3040', legs: '#24222a', skin: '#d8a880', hat: 'hood', hatc: '#4a3e52', face: 1, pose: 'raise', long: 1, belt: '#5a3a20', scarf: '#9a2a24' });
      // his handbell, rung overhead: its peal in rings, and the stun in stars
      const [bx, by] = m.hand; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (let k = 0; k < 4; k++) { g.strokeStyle = 'rgba(255,230,160,' + (0.8 - k * 0.16) + ')'; g.lineWidth = 2 - k * 0.3; g.beginPath(); g.arc(bx + 7, by - 12, 12 + k * 7, -1.9, 0.6); g.stroke(); } g.restore();
      rlaGlow(g, bx + 7, by - 12, 18, '#ffd880', 0.6); bell2(g, bx, by, 1.15, 0.55);
      star4(g, 86, 46, 3.4, '#ffe8a0'); star4(g, 78, 60, 2.4, '#ffe8a0'); star4(g, 92, 30, 2, '#ffe8a0');
    },
    tidewright(g, R) {
      // half above the water and half under it: dusk over the race, green deep below
      rlaSky(g, '#2a3250', '#7a6a7a', '#e0a070', 44); rlaSun(g, 20, 36, 4, '#ffd8a0');
      g.fillStyle = rlaLin(g, 0, 44, 0, 100, ['#2e6a6a', '#16404a', '#08202a']); g.fillRect(0, 44, 100, 56);
      g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { g.globalAlpha = 0.08; g.fillStyle = '#c8ffe8'; const x = 10 + i * 26; g.beginPath(); g.moveTo(x, 46); g.lineTo(x + 7, 46); g.lineTo(x - 4, 100); g.lineTo(x - 12, 100); g.closePath(); g.fill(); } g.restore();
      // the swimmer, down along the race and turning up again: striped costume, red cap
      const sp = rlaBez([84, 92], [66, 90], [40, 70], [30, 48], 10);
      rlaLimb(g, [[78, 88], [92, 80], [99, 84]], 5, '#d8a880'); rlaLimb(g, [[76, 92], [90, 96], [98, 92]], 5, '#c89870');
      rlaTube(g, sp, 14, 12, rlaLit(g, 30, 46, 84, 94, '#2a3a6a', 0.4));
      for (let i = 2; i < 9; i += 2) { const a = sp[i], b = sp[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); rlaLimb(g, [[a[0] - dy / l * 6, a[1] + dx / l * 6], [a[0] + dy / l * 6, a[1] - dx / l * 6]], 2.2, '#e8e4d8', false); }
      // the arm reaching on ahead and up through the skin of the water, and the other along his side
      rlaLimb(g, [[38, 60], [50, 66], [60, 72]], 4.4, '#c89870');
      rlaLimb(g, [[32, 50], [22, 34], [8, 40]], 4.6, '#e0b48c'); rlaEll(g, 7.5, 40.5, 2.6, 2.6, '#e0b48c');
      rlaEll(g, 28, 44, 7.2, 7.6, rlaRad(g, 26, 41, 0, 9, ['#f0c8a0', '#d8a880', '#8a5a3a']));
      rlaPoly(g, [[21, 42], [22, 37], [27, 35], [34, 37], [36, 42], [28, 40]], '#c8302a');
      g.fillStyle = '#18100a'; g.fillRect(31, 44, 1.2, 1.2);
      // the surface broken where he comes up: a ring of foam and spray
      g.fillStyle = rlaLin(g, 0, 43, 0, 47, ['rgba(220,240,240,0.0)', 'rgba(220,240,240,0.45)']); g.fillRect(0, 43, 100, 3);
      for (let i = 0; i < 9; i++) rlaEll(g, 14 + i * 3.6, 45.5 + Math.sin(i * 1.7) * 0.6, 2.6, 1.1, 'rgba(240,250,255,0.8)', false);
      for (let i = 0; i < 16; i++) { const a = -Math.PI * R(), d = 10 + R() * 9; rlaEll(g, 29 + Math.cos(a) * d, 44 + Math.sin(a) * d * 0.7, 0.5 + R() * 0.9, 0.5 + R() * 0.9, 'rgba(240,250,255,0.85)', false); }
      rlaBubbles(g, R, 22, 34, 90, 60, 98);
    },
    apothecary(g, R) {
      rlaSky(g, '#22304a', '#5a5a72', '#c89a7a', 60); rlaSea(g, 60, '#2e3e52', '#141e2c', R);
      rlaBank(g, 88, '#3a3a3e', R);
      const m = rlaMan(g, { x: 36, y: 96, s: 1.15, coat: '#2e4436', legs: '#26262c', skin: '#e0b48c', hat: 'tophat', hatc: '#1e1e24', face: 1, pose: 'throw', long: 1, scarf: '#ece8e0', buttons: '#c8a050', item: 'vial', item2: 'bag' });
      const [hx, hy] = m.head; g.strokeStyle = '#e8d8a0'; g.lineWidth = 0.5; g.beginPath(); g.arc(hx + m.hr * 0.5, hy - m.hr * 0.05, m.hr * 0.3, 0, 6.2832); g.stroke();
      // a bottle in flight, its trail of drops, and the splash where the last one burst
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(160,255,140,0.4)'; g.lineWidth = 1.2; g.setLineDash([1.5, 2.5]); g.beginPath(); g.moveTo(m.hand[0], m.hand[1] - 8); g.quadraticCurveTo(50, -4, 66, 24); g.stroke(); g.restore();
      g.save(); g.translate(68, 27); g.rotate(0.9); rlaGlow(g, 0, 0, 12, '#a0ff90', 0.8);
      rlaPoly(g, [[-1.2, -7], [1.2, -7], [1.2, -3.5], [3.6, 0], [3.6, 5], [-3.6, 5], [-3.6, 0], [-1.2, -3.5]], rlaRad(g, -1, 1, 0, 5, ['#f0fff0', '#7aee7a', '#2a8a3a']), '#14301a', 0.8); rlaEll(g, 0, -7.6, 1.4, 1, '#8a6a42', false); g.restore();
      const sx = 78, sy = 84; rlaGlow(g, sx, sy - 4, 24, '#90ff70', 0.75);
      g.save(); g.globalCompositeOperation = 'lighter'; rlaEll(g, sx, sy + 2, 16, 3.4, 'rgba(150,255,120,0.45)', false); g.restore();
      for (let i = 0; i < 12; i++) { const a = -0.2 - R() * 2.7, d = 6 + R() * 12; rlaLimb(g, [[sx + Math.cos(a) * d * 0.3, sy + Math.sin(a) * d * 0.3], [sx + Math.cos(a) * d, sy + Math.sin(a) * d]], 1 + R(), '#b8ff9a', false); }
      for (let i = 0; i < 4; i++) rlaPuff(g, sx - 6 + R() * 12, sy - 10 - R() * 12, 5 + R() * 4, 'rgba(160,240,120,0.45)');
      for (const [px, py, r] of [[sx - 4, sy + 1, 1.4], [sx + 5, sy + 2, 1.1], [sx + 1, sy - 1, 1.8]]) rlaPoly(g, [[px - r, py], [px, py - r * 2.4], [px + r, py + 0.4]], '#dff8e8', 'rgba(10,30,14,0.7)', 0.5);
    },
    icefolk(g, R) {
      // the Frozen Fjord: a cold dusk, floes on black water, snow on the rock
      rlaSky(g, '#1e2440', '#5a6a8a', '#c8d0d8', 56); rlaSea(g, 56, '#2a3448', '#0e1420', R, 'rgba(220,240,255,0.35)');
      for (let i = 0; i < 6; i++) { const x = R() * 100, y = 58 + R() * 16, w = 4 + R() * 8; rlaPoly(g, [[x - w, y], [x - w * 0.6, y - 1.6], [x + w * 0.7, y - 1.4], [x + w, y]], '#d8e4ee', 'rgba(20,30,50,0.5)', 0.5); }
      rlaBank(g, 84, '#4a5260', R); rlaPoly(g, [[-2, 88], [-2, 84], [20, 82.5], [46, 84], [70, 82.6], [102, 84], [102, 88], [70, 87], [40, 88.5], [16, 87]], rlaLin(g, 0, 82, 0, 90, ['#f4f8ff', '#c8d4e4']), false);
      // three in furs, by volley: two behind, one before, their long muskets levelled
      const fur = (m, col) => { const [hx, hy] = m.head, r = m.hr; rlaEll(g, hx, hy - r * 0.55, r * 1.45, r * 1.15, rlaRad(g, hx - r * 0.5, hy - r * 1.2, 0, r * 2, ['#ffffff', col, rlaMix(col, '#000000', 0.4)]), null, 1); rlaPoly(g, [[hx - r * 1.3, hy - r * 0.2], [hx - r * 0.9, hy + r * 1.2], [hx - r * 0.5, hy + r * 0.2]], col, null, 0.8); };
      const man = (x, y, s, coat, fc) => { const m = rlaMan(g, { x, y, s, coat, legs: '#4a3a2c', boots: '#d8d0c0', skin: '#e8c0a0', hat: 'none', face: 1, pose: 'aim', item: 'carbine', scarf: '#e8e4dc', belt: '#2a1a10', long: 1 }); fur(m, fc); return m; };
      const a = man(26, 80, 0.72, '#6a4a32', '#c8c0b0'), b = man(60, 78, 0.68, '#5a4230', '#b8b0a0');
      for (const m of [a, b]) { const mx = m.hand[0] + 14 * 0.7, my = m.hand[1] - 2.5 * 0.7; rlaGlow(g, mx + 3, my, 10, '#ffd080', 0.9); rlaPoly(g, [[mx, my - 1.2], [mx + 8, my - 3.5], [mx + 6, my], [mx + 9, my + 3], [mx, my + 1.2]], '#fff0c0', false); rlaPuff(g, mx + 10, my - 2, 6, 'rgba(230,236,244,0.55)'); }
      man(40, 98, 0.98, '#7a5638', '#e0d8cc');
      g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) { g.globalAlpha = 0.4 + R() * 0.5; const r = 0.3 + R() * 0.6; g.beginPath(); g.arc(R() * 100, R() * 90, r, 0, 6.2832); g.fill(); } g.globalAlpha = 1;
    },
    skua(g, R) {
      rlaSky(g, '#2a2440', '#7a5a6a', '#e0a070', 74); rlaSun(g, 80, 66, 4, '#ffd8a0');
      for (let i = 0; i < 5; i++) rlaPuff(g, R() * 100, 16 + R() * 30, 10 + R() * 8, 'rgba(60,40,60,0.45)');
      rlaSea(g, 74, '#4a3a4a', '#1a1620', R, 'rgba(255,200,150,0.35)');
      // the tern it hunts, fleeing; a fish dropped from its bill
      rlaGull(g, 84, 22, 0.42, false, 0.4); rlaFish(g, 74, 36, 0.8, 1.9);
      // the skua: dark brown, heavy, its hooked bill, white flashes in its wings
      g.save(); g.translate(44, 54); g.scale(2.1, 2.1); g.rotate(-0.22);
      rlaPoly(g, [[-2, -1], [-8, -9], [-16, -15], [-22, -16], [-12, -4], [-4, 2]], rlaLin(g, -22, -16, 0, 0, ['#3a2c22', '#1e1610']), null, 0.8);
      rlaPoly(g, [[-15, -12.5], [-17.5, -14], [-16, -10.5]], '#f0e8d8', false);
      rlaPoly(g, [[-8, -2], [-14, -3], [-15, 1], [-14, 3], [-8, 2]], '#2a2018', null, 0.7);
      rlaEll(g, 0, 0, 9.5, 4.2, rlaLin(g, 0, -4, 0, 4, ['#6a5440', '#2a2018']), null, 0.9);
      g.strokeStyle = 'rgba(200,170,120,0.4)'; g.lineWidth = 0.4; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-6 + k * 2.6, -1 + (k % 2)); g.lineTo(-4 + k * 2.6, 1 + (k % 2)); g.stroke(); }
      rlaEll(g, 8.6, -2, 3.8, 3.3, rlaLin(g, 6, -5, 10, 1, ['#5a4634', '#241a12']), null, 0.8);
      rlaPoly(g, [[11.6, -2.8], [15.6, -2.2], [16.4, -0.8], [15.2, 0.2], [11.6, -0.6]], '#14100c', null, 0.5);
      rlaEll(g, 9.8, -2.9, 0.9, 0.9, '#e8d090', false); g.fillStyle = '#0a0806'; g.fillRect(9.6, -3.2, 0.6, 0.6);
      for (const sd of [-1, 1]) rlaLimb(g, [[-1 + sd, 3], [1 + sd * 1.5, 8]], 0.8, '#18120c', false);
      rlaPoly(g, [[-1, -1], [4, -10], [10, -17], [20, -21], [12, -7], [3, 1.5]], rlaLin(g, 0, -20, 20, 0, ['#4a3a2c', '#1a120c']), null, 0.9);
      rlaPoly(g, [[11.5, -13.5], [15.5, -17], [16, -14.5], [12.5, -11.5]], '#f4ecdc', false);
      g.strokeStyle = 'rgba(200,170,120,0.35)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(2, -3); g.lineTo(11, -12); g.stroke();
      g.restore();
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,230,200,0.35)'; g.lineWidth = 0.8; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(4, 60 + k * 5); g.lineTo(18, 58 + k * 4); g.stroke(); } g.restore();
    },
    shantyman(g, R) {
      rlaSky(g, '#2a2a46', '#7a5a5e', '#e0a06a', 58); rlaSea(g, 58, '#3a3646', '#16141e', R, 'rgba(255,200,150,0.3)');
      // the deck and the capstan the crew walk round to his time
      g.fillStyle = rlaLin(g, 0, 84, 0, 100, ['#6a4a30', '#3a2818']); g.fillRect(0, 84, 100, 16); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 87 + i * 4); g.lineTo(100, 87 + i * 4); g.stroke(); }
      rlaPoly(g, [[74, 88], [76, 66], [92, 66], [94, 88]], rlaLit(g, 74, 66, 94, 88, '#7a5632', 0.4)); rlaEll(g, 84, 66, 9.5, 2.6, '#8a6440'); for (const [a, b] of [[62, 64], [100, 61]]) rlaLimb(g, [[84, 66], [a, b]], 2.2, '#6a4a2a');
      // the ring of his song, gold on the deck
      g.save(); g.globalCompositeOperation = 'lighter'; rlaEll(g, 44, 92, 40, 6, false, 'rgba(255,210,120,0.55)', 1); g.restore();
      const m = rlaMan(g, { x: 42, y: 95, s: 1.2, coat: '#2a3a5e', stripe: '#e8e4d8', legs: '#3a3430', skin: '#d8a078', hat: 'knit', hatc: '#b8302a', face: 1, pose: 'raise', beard: '#7a4a2a', belt: '#3a2818', scarf: '#e8c060' });
      // his open mouth, and the notes rolling out
      const [hx, hy] = m.head; rlaEll(g, hx + m.hr * 0.55, hy + m.hr * 0.45, m.hr * 0.26, m.hr * 0.32, '#2a0a08', false);
      note(g, 64, 30, 1.2, true); note(g, 80, 44, 1, false); note(g, 72, 14, 0.9, false); note(g, 90, 22, 0.8, false);
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,230,170,0.6)'; g.lineWidth = 1; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(hx + 4, hy + 2, 8 + k * 5, -0.7, 0.5); g.stroke(); } g.restore();
    },
    lampmoths(g, R) {
      rlaSky(g, '#141a30', '#2a2a4a', '#6a4a52', 70); rlaStars(g, R, 18, 60); rlaSea(g, 70, '#1e2234', '#0c0e16', R, 'rgba(255,190,110,0.3)');
      // the lamp they come to: a light on its post, its glow in the dark
      rlaBank(g, 88, '#2e2a2a', R);
      rlaLimb(g, [[22, 100], [22, 44]], 3, '#2a2220'); rlaGlow(g, 22, 38, 40, '#ffb040', 0.85);
      rlaPoly(g, [[17, 33], [27, 33], [28, 44], [16, 44]], rlaRad(g, 22, 38, 0, 7, ['#fffbe0', '#ffc050', '#c06a10']), '#1a1410', 1); rlaPoly(g, [[15, 33], [22, 28], [29, 33]], '#2a2220', null, 0.8);
      // five moths round it, the nearest great
      moth(g, 72, 58, 1.55, -0.35); moth(g, 46, 22, 0.8, 0.5); moth(g, 40, 54, 0.7, -0.9); moth(g, 80, 22, 0.75, 0.2); moth(g, 10, 62, 0.6, 1.0);
      for (let i = 0; i < 10; i++) { const x = 10 + R() * 40, y = 20 + R() * 40; rlaGlow(g, x, y, 1.6, '#ffe0a0', 0.8); }
    },
    garrison(g, R) {
      rlaSky(g, '#2a2a40', '#7a5a5a', '#e09a5a', 56); rlaSea(g, 56, '#3a3442', '#16141c', R, 'rgba(255,200,150,0.3)');
      // the fort's wall behind him, its embrasures
      rlaPoly(g, [[-2, 92], [-2, 50], [102, 50], [102, 92]], rlaLin(g, 0, 50, 0, 92, ['#c8b090', '#8a7458', '#4a3e30']), null, 1);
      for (let i = 0; i < 6; i++) rlaPoly(g, [[i * 20 - 4, 50], [i * 20 - 4, 43], [i * 20 + 8, 43], [i * 20 + 8, 50]], rlaLit(g, i * 20 - 4, 43, i * 20 + 8, 50, '#c0a888', 0.3), null, 0.9);
      g.strokeStyle = 'rgba(40,26,16,0.35)'; g.lineWidth = 0.6; for (let r = 0; r < 6; r++) { const y = 56 + r * 7; g.beginPath(); g.moveTo(0, y); g.lineTo(100, y); g.stroke(); for (let c = 0; c < 8; c++) { const x = (c + (r % 2) * 0.5) * 14; g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x, y); g.stroke(); } }
      g.fillStyle = rlaLin(g, 0, 90, 0, 100, ['#5a4a3a', '#2a2018']); g.fillRect(0, 90, 100, 10);
      // the guard: red doublet, yellow hose, a steel breastplate and morion, his halberd upright
      const s = 1.22, H = 60 * s, x = 44, y = 98, f = 1, neckY = y - H * 0.8, hipY = y - H * 0.44, bw = H * 0.13;
      const m = rlaMan(g, { x, y, s, coat: '#a8302a', legs: '#d8a838', boots: '#2a1a12', skin: '#d8a880', hat: 'none', face: f, pose: 'stand', beard: '#2a1a10' });
      rlaPoly(g, [[x - bw * 1.1, neckY + H * 0.02], [x + bw * 1.1, neckY + H * 0.02], [x + bw * 1.02, hipY - H * 0.02], [x + bw * 0.2, hipY + H * 0.06], [x - bw * 1.02, hipY - H * 0.02]], rlaLin(g, x - bw, neckY, x + bw, hipY, ['#f4f8fc', '#a8b0bc', '#4a505a']), null, 1.1);
      rlaLimb(g, [[x + bw * 0.1, neckY + H * 0.05], [x + bw * 0.2, hipY + H * 0.03]], 0.7, 'rgba(255,255,255,0.7)', false);
      for (let k = 0; k < 2; k++) rlaPoly(g, [[x - bw * 1.05, hipY - H * 0.01 + k * H * 0.05], [x + bw * 1.05, hipY - H * 0.01 + k * H * 0.05], [x + bw * 1.1, hipY + H * 0.05 + k * H * 0.05], [x - bw * 1.1, hipY + H * 0.05 + k * H * 0.05]], rlaLin(g, x - bw, 0, x + bw, 0, ['#dce2ea', '#7a828e']), null, 0.8);
      const hd = [x + H * 0.2 * f, neckY + H * 0.32];
      rlaLimb(g, [[hd[0] + 1, 99], [hd[0] + 4, 6]], 2, '#6a4a2a');
      const tx = hd[0] + 4.2, ty = 6; rlaPoly(g, [[tx - 1, ty + 4], [tx + 0.4, ty - 6], [tx + 1.6, ty + 4]], '#d8dce4', null, 0.8);
      rlaPoly(g, [[tx + 0.6, ty + 6], [tx + 10, ty + 2], [tx + 12, ty + 9], [tx + 10, ty + 16], [tx + 0.9, ty + 12]], rlaLin(g, tx, ty, tx + 12, ty + 16, ['#ffffff', '#a8b0bc', '#5a606a']), null, 1);
      rlaPoly(g, [[tx - 0.4, ty + 7], [tx - 6, ty + 10], [tx - 0.4, ty + 11]], '#9aa2ae', null, 0.7);
      rlaLimb(g, [[x + H * 0.1 * f, neckY + H * 0.05], [x + H * 0.17 * f, neckY + H * 0.18], hd], H * 0.085 * 0.95, '#a8302a');
      rlaEll(g, hd[0], hd[1], H * 0.037, H * 0.037, '#d8a880');
      // the morion: a high comb, a brim swept up fore and aft
      const [hx, hy] = m.head, r = m.hr;
      g.beginPath(); g.moveTo(hx - r * 2.1, hy - r * 1.25); g.quadraticCurveTo(hx - r * 1.4, hy - r * 0.35, hx, hy - r * 0.45); g.quadraticCurveTo(hx + r * 1.4, hy - r * 0.35, hx + r * 2.1, hy - r * 1.25); g.quadraticCurveTo(hx, hy - r * 0.8, hx - r * 2.1, hy - r * 1.25); g.closePath();
      g.fillStyle = rlaLin(g, hx - r * 2, hy - r, hx + r * 2, hy, ['#f4f8fc', '#9aa2ae', '#4a505a']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.75)'; g.lineWidth = 1; g.stroke();
      rlaEll(g, hx, hy - r * 1.0, r * 1.05, r * 0.95, rlaRad(g, hx - r * 0.4, hy - r * 1.5, 0, r * 1.6, ['#ffffff', '#a8b0bc', '#4a505a']), null, 1);
      rlaPoly(g, [[hx - r * 0.9, hy - r * 1.4], [hx - r * 0.3, hy - r * 2.6], [hx + r * 0.5, hy - r * 2.6], [hx + r * 0.9, hy - r * 1.4]], rlaLin(g, hx, hy - r * 2.6, hx, hy - r * 1.4, ['#ffffff', '#8a929e']), null, 0.9);
      rlaGlow(g, hx - r * 0.3, hy - r * 1.5, 5, '#ffffff', 0.6);
    },
    tinner(g, R) {
      rlaSky(g, '#2a2640', '#6a4e52', '#d08a58', 52); rlaSea(g, 52, '#3a3444', '#16121a', R, 'rgba(255,200,150,0.3)');
      rlaBank(g, 70, '#4a4038', R);
      // the floor burst open: the dark of the level below, and him coming up out of it
      rlaEll(g, 50, 86, 34, 11, rlaRad(g, 50, 88, 2, 34, ['#000000', '#1a120c', '#3a2a1e']), 'rgba(0,0,0,0.8)', 1.2);
      const m = rlaMan(g, { x: 48, y: 121, s: 1.35, coat: '#8a7458', legs: '#5a4a38', skin: '#d8a078', hat: 'none', face: 1, pose: 'raise', scarf: '#b8302a' });
      // his pick, up for the next stroke
      const [px, py] = m.hand; rlaLimb(g, [[px - 3, py + 8], [px + 5, py - 18]], 2.2, '#7a5530');
      g.lineCap = 'round'; g.strokeStyle = 'rgba(8,6,10,0.8)'; g.lineWidth = 3.6; g.beginPath(); g.moveTo(px - 8, py - 12); g.quadraticCurveTo(px + 5, py - 22, px + 18, py - 13); g.stroke(); g.strokeStyle = rlaLin(g, px - 8, py - 20, px + 18, py - 12, ['#c8ccd4', '#6a6e78']); g.lineWidth = 2.2; g.stroke();
      // his hard felt hat, a candle stuck on it with a lump of clay, alight
      const [hx, hy] = m.head, r = m.hr; rlaEll(g, hx, hy - r * 0.6, r * 1.6, r * 0.4, '#2a2018', null, 0.9); rlaPoly(g, [[hx - r * 1.0, hy - r * 0.6], [hx - r * 0.9, hy - r * 1.7], [hx + r * 0.9, hy - r * 1.7], [hx + r * 1.0, hy - r * 0.6]], rlaLit(g, hx - r, hy - r * 1.7, hx + r, hy - r * 0.6, '#3a2c20', 0.35), null, 0.9);
      rlaEll(g, hx + r * 0.2, hy - r * 1.3, r * 0.5, r * 0.36, '#8a6a4a', null, 0.6); rlaPoly(g, [[hx + r * 0.05, hy - r * 1.4], [hx + r * 0.05, hy - r * 2.6], [hx + r * 0.38, hy - r * 2.6], [hx + r * 0.38, hy - r * 1.4]], '#f0e8d0', null, 0.6);
      rlaGlow(g, hx + r * 0.22, hy - r * 3.1, 16, '#ffb040', 0.95); rlaFlame(g, hx + r * 0.22, hy - r * 2.6, r * 0.3, r * 1.1, '#ffe8a0');
      // the broken floor round his waist, chips flying
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.05 + i * 0.1), cx = 50 + Math.cos(a) * 34, cy = 88 + Math.sin(a) * 8, w = 5 + R() * 4; rlaPoly(g, [[cx - w, cy + 4], [cx - w * 0.6, cy - 3 - R() * 3], [cx + w * 0.5, cy - 4 - R() * 2], [cx + w, cy + 4]], rlaLit(g, cx - w, cy - 6, cx + w, cy + 4, '#6a5a48', 0.4), null, 0.9); }
      rlaPoly(g, [[16, 100], [20, 90], [40, 94], [60, 93], [80, 90], [86, 100]], rlaLin(g, 0, 90, 0, 100, ['#7a6a56', '#3a3026']), null, 1);
      for (let i = 0; i < 12; i++) { const x = 14 + R() * 72, y = 50 + R() * 34, w = 1 + R() * 2.4; rlaPoly(g, [[x - w, y], [x, y - w], [x + w, y + w * 0.4]], rlaMix('#8a7a66', '#2a2018', R() * 0.5), 'rgba(0,0,0,0.6)', 0.5); }
      for (let i = 0; i < 4; i++) rlaPuff(g, 18 + R() * 64, 72 + R() * 10, 7 + R() * 5, 'rgba(150,130,110,0.4)');
    },
    greyseal(g, R) {
      rlaSky(g, '#262c44', '#6a6272', '#d09a78', 50); rlaSea(g, 50, '#3a4250', '#141a22', R);
      rlaBank(g, 80, '#3e3a38', R);
      for (let i = 0; i < 5; i++) rlaEll(g, 6 + i * 22, 81, 8, 1.2, 'rgba(60,90,50,0.6)', false);
      // the bull: a great blotched grey bulk, head up, the long Roman nose
      const body = () => { g.beginPath(); g.ellipse(58, 72, 34, 15, -0.12, 0, 6.2832); };
      rlaPoly(g, [[86, 76], [100, 66], [99, 78], [92, 82]], rlaLit(g, 86, 66, 100, 82, '#4a4e56', 0.3), null, 1);
      rlaPoly(g, [[86, 78], [100, 88], [92, 90], [84, 82]], '#3e424a', null, 1);
      body(); g.fillStyle = rlaRad(g, 48, 60, 2, 40, ['#a8aeb8', '#6a7078', '#2e3238']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.75)'; g.lineWidth = 1.2; g.stroke();
      g.save(); body(); g.clip(); for (let i = 0; i < 26; i++) rlaEll(g, 26 + R() * 64, 58 + R() * 26, 1.2 + R() * 2.6, 0.8 + R() * 1.6, 'rgba(30,32,38,0.5)', false, 0, R() * 3); g.fillStyle = rlaLin(g, 0, 78, 0, 88, ['rgba(200,200,190,0)', 'rgba(200,200,190,0.35)']); g.fillRect(20, 78, 80, 12); g.restore();
      rlaPoly(g, [[40, 80], [46, 92], [56, 94], [52, 82]], rlaLit(g, 40, 80, 56, 94, '#5a5e66', 0.3), null, 1);
      g.beginPath(); g.moveTo(26, 76); g.bezierCurveTo(20, 60, 24, 44, 30, 36); g.lineTo(44, 38); g.bezierCurveTo(44, 50, 46, 60, 54, 66); g.closePath(); g.fillStyle = rlaLin(g, 20, 40, 52, 70, ['#b0b6c0', '#6a7078', '#3a3e44']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.75)'; g.lineWidth = 1.1; g.stroke();
      for (let i = 0; i < 7; i++) rlaEll(g, 30 + R() * 12, 46 + R() * 24, 1 + R() * 1.6, 0.8 + R(), 'rgba(30,32,38,0.45)', false);
      rlaEll(g, 34, 33, 11, 9.5, rlaRad(g, 31, 28, 0, 13, ['#c0c6d0', '#7a8088', '#3a3e44']), null, 1.1);
      g.beginPath(); g.moveTo(26, 28); g.bezierCurveTo(20, 26, 13, 30, 12, 36); g.bezierCurveTo(11, 41, 16, 43, 24, 42); g.bezierCurveTo(28, 41, 30, 37, 30, 33); g.closePath(); g.fillStyle = rlaLin(g, 12, 26, 30, 42, ['#b8bec8', '#6a7078']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.75)'; g.lineWidth = 1; g.stroke();
      rlaEll(g, 14, 35, 1.4, 1, '#14161a', false); rlaEll(g, 15.5, 33.5, 1.1, 0.8, '#14161a', false);
      rlaEll(g, 30, 30, 2.1, 2.3, '#0e1014', false); g.fillStyle = '#ffffff'; g.fillRect(29.2, 29, 0.9, 0.9);
      g.strokeStyle = 'rgba(240,240,230,0.7)'; g.lineWidth = 0.35; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(18, 37 + k * 0.6); g.lineTo(8 - k * 0.5, 36 + k * 2.2); g.stroke(); }
      g.strokeStyle = 'rgba(20,20,24,0.6)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(14, 40); g.quadraticCurveTo(19, 42, 24, 41); g.stroke();
      rlaBubbles(g, R, 8, 60, 98, 54, 62, 'rgba(240,250,255,0.5)');
    },
    // ---- spells ----
    wreckmark(g, R) {
      rlaSky(g, '#120c26', '#2a1c4e', '#3e2c5e', 46); rlaStars(g, R, 24, 46); rlaMoon(g, 82, 14, 5);
      rlaSea(g, 46, '#22183e', '#0a0818', R, 'rgba(230,220,255,0.3)');
      // a rock face across the front, and on it the wreckers' chalk: a ring and a cross, smeared and bright
      rlaPoly(g, [[-2, 102], [-2, 52], [14, 46], [34, 50], [52, 44], [74, 48], [92, 44], [102, 50], [102, 102]], rlaLin(g, 0, 44, 30, 100, ['#5a5068', '#36304a', '#14101e']), null, 1.2);
      g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 0.7; for (let i = 0; i < 12; i++) { const x = R() * 100, y = 54 + R() * 44; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5 + R() * 8, y + (R() - 0.5) * 4); g.stroke(); }
      const cx = 50, cy = 74; rlaGlow(g, cx, cy, 40, '#ff6a5a', 0.45); rlaGlow(g, cx, cy, 26, '#fff0f0', 0.35);
      const chalk = (pts, w) => { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = w * 2.2; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.strokeStyle = '#f8f4f0'; g.lineWidth = w; g.stroke(); g.fillStyle = '#4a4258'; for (let i = 0; i < pts.length * 3; i++) { const p = pts[(i / 3) | 0]; g.globalAlpha = 0.5; g.fillRect(p[0] + (R() - 0.5) * w * 1.6, p[1] + (R() - 0.5) * w * 1.6, 0.8, 0.8); } g.restore(); };
      const ring = []; for (let i = 0; i <= 30; i++) { const a = -1.2 + i / 30 * 6.0; ring.push([cx + Math.cos(a) * (20 + Math.sin(i) * 0.8), cy + Math.sin(a) * (17 + Math.cos(i * 1.3) * 0.8)]); }
      chalk(ring, 3); chalk([[cx - 15, cy - 13], [cx + 1, cy + 1], [cx + 14, cy + 14]], 3.6); chalk([[cx + 15, cy - 14], [cx - 1, cy + 0.5], [cx - 14, cy + 13]], 3.6);
      // the lump of chalk that did it, and its dust drifting
      g.save(); g.translate(82, 58); g.rotate(-0.5); rlaPoly(g, [[-5, -3], [4, -4], [6, 2], [-4, 4]], rlaLit(g, -5, -4, 6, 4, '#ece8e0', 0.4), null, 1); g.restore();
      for (let i = 0; i < 26; i++) { const a = R() * 6.283, d = 14 + R() * 18; rlaEll(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 0.4 + R() * 0.7, 0.4 + R() * 0.7, 'rgba(255,240,240,' + (0.3 + R() * 0.5).toFixed(2) + ')', false); }
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,110,100,0.55)'; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.ellipse(cx, cy, 30, 24, 0, 0, 6.2832); g.stroke(); g.restore();
    },
    groundswell(g, R) {
      rlaSky(g, '#120c26', '#2a1c4e', '#3e2c5e', 40); rlaStars(g, R, 22, 40); rlaSea(g, 40, '#22183e', '#0a0818', R, 'rgba(230,220,255,0.3)');
      // the rock heaving: slabs tipped up along a crack that glows from under
      const slab = (pts, col) => rlaPoly(g, pts, rlaLin(g, pts[0][0], pts[0][1] - 6, pts[2][0], pts[2][1] + 6, [rlaMix(col, '#e8dcff', 0.25), col, rlaMix(col, '#000000', 0.5)]), null, 1.2);
      slab([[-2, 102], [-2, 60], [30, 56], [44, 66], [40, 102]], '#4a4258');
      slab([[54, 102], [52, 60], [70, 50], [102, 56], [102, 102]], '#443c54');
      rlaGlow(g, 47, 74, 30, '#c8a0ff', 0.7); rlaGlow(g, 47, 80, 14, '#ffffff', 0.5);
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#f0e0ff'; g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(44, 102); g.lineTo(46, 88); g.lineTo(42, 78); g.lineTo(48, 68); g.lineTo(52, 60); g.stroke(); g.lineWidth = 1; for (const [a, b, c2, d] of [[46, 88, 36, 92], [48, 68, 58, 72], [42, 78, 32, 74]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, d); g.stroke(); } g.restore();
      // a slab heaved right up, tilted, its underside dark
      rlaPoly(g, [[34, 60], [46, 34], [66, 40], [56, 64]], rlaLin(g, 34, 34, 66, 64, ['#8a80a0', '#5a5070', '#2a2438']), null, 1.2);
      rlaPoly(g, [[34, 60], [56, 64], [55, 68], [35, 64]], '#1e1a28', null, 1);
      // a hut shaken askew on the far slab, its wall split
      g.save(); g.translate(82, 52); g.rotate(0.2);
      rlaPoly(g, [[-12, 0], [-12, -16], [12, -16], [12, 0]], rlaLit(g, -12, -16, 12, 0, '#c8b8a0', 0.35), null, 1); rlaPoly(g, [[-15, -15], [0, -27], [15, -15]], rlaLit(g, -15, -27, 15, -15, '#3e3a4a', 0.35), null, 1);
      rlaPoly(g, [[-4, 0], [-4, -8], [4, -8], [4, 0]], '#2a1a12', false); g.strokeStyle = '#1a1018'; g.lineWidth = 1; g.beginPath(); g.moveTo(6, -16); g.lineTo(8, -10); g.lineTo(5, -5); g.lineTo(8, 0); g.stroke(); g.restore();
      // stones jumping, dust, and the shake in lines either side
      for (let i = 0; i < 14; i++) { const x = 8 + R() * 84, y = 30 + R() * 30, w = 1.2 + R() * 2.4; rlaPoly(g, [[x - w, y], [x, y - w], [x + w, y + w * 0.3], [x, y + w * 0.8]], '#6a6080', 'rgba(0,0,0,0.6)', 0.5); }
      for (let i = 0; i < 6; i++) rlaPuff(g, 10 + R() * 80, 58 + R() * 10, 6 + R() * 5, 'rgba(180,160,210,0.35)');
      g.strokeStyle = 'rgba(230,210,255,0.6)'; g.lineWidth = 1.1; g.lineCap = 'round'; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const x = 50 + sd * (38 + k * 4); g.beginPath(); g.moveTo(x, 70 + k * 6); g.lineTo(x + sd * 2, 74 + k * 6); g.lineTo(x, 78 + k * 6); g.stroke(); }
    },
    trimwicks(g, R) {
      rlaSky(g, '#120c26', '#2a1c4e', '#3e2c5e', 80); rlaStars(g, R, 26, 70); rlaSea(g, 80, '#22183e', '#0a0818', R, 'rgba(255,220,150,0.35)');
      rlaFarLight(g, 86, 80, 0.9, '#0c0818', '#ffd070');
      // the lamp: brass fount, the flame bright and clean
      const lx = 46; rlaGlow(g, lx, 34, 52, '#ffc040', 0.75); rlaGlow(g, lx, 34, 22, '#fff4c0', 0.9);
      rlaPoly(g, [[lx - 22, 94], [lx - 16, 78], [lx + 16, 78], [lx + 22, 94]], rlaLin(g, lx - 22, 78, lx + 22, 94, ['#ffe8a0', '#c8902a', '#5a3a10']), null, 1.2);
      rlaEll(g, lx, 78, 16, 3.4, rlaLin(g, lx - 16, 75, lx + 16, 81, ['#fff0b0', '#a8761e']), null, 1);
      rlaPoly(g, [[lx - 9, 78], [lx - 9, 66], [lx + 9, 66], [lx + 9, 78]], rlaLit(g, lx - 9, 66, lx + 9, 78, '#b08030', 0.4), null, 1);
      rlaPoly(g, [[lx - 3.4, 66], [lx - 3.4, 58], [lx + 3.4, 58], [lx + 3.4, 66]], '#2a2018', null, 0.8);
      rlaEll(g, lx, 52, 6.5, 12, rlaRad(g, lx, 54, 0, 12, ['#ffffff', '#fff0a0', '#ffb030']), false); rlaFlame(g, lx, 58, 7, 34, '#ffcf50'); rlaFlame(g, lx, 58, 4, 24, '#fff6d0');
      // the scissors, open over the wick, a charred end falling
      g.save(); g.translate(72, 48); g.rotate(-0.25);
      for (const sd of [-1, 1]) { g.save(); g.rotate(sd * 0.32); rlaPoly(g, [[0, -1.2], [-22, -0.8], [-26, 0], [-22, 1], [0, 1.4]], rlaLin(g, -26, -1, 0, 1, ['#ffffff', '#b8c0cc', '#5a606a']), null, 0.9); rlaLimb(g, [[0, 0], [8, sd * 1.2]], 2, '#4a4e58'); rlaEll(g, 12, sd * 2, 4.4, 3.4, false, 'rgba(8,6,10,0.8)', 3.2); rlaEll(g, 12, sd * 2, 4.4, 3.4, false, '#c8a040', 1.8); g.restore(); }
      rlaEll(g, 0, 0, 1.5, 1.5, '#e8d090', null, 0.6); g.restore();
      rlaLimb(g, [[54, 66], [55.5, 70]], 1.4, '#1a1010'); rlaGlow(g, 54, 66, 4, '#ff7020', 0.9);
      // sparks, and the brighter beam it throws
      rlaSparks(g, lx, 34, 26, 16, '#fff0b0', R);
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.18; g.fillStyle = '#ffe080'; g.beginPath(); g.moveTo(lx, 34); g.lineTo(-4, 4); g.lineTo(-4, 30); g.closePath(); g.fill(); g.restore();
    },
    // ---- buildings ----
    crabpots(g, R) {
      rlaSky(g, '#2a1e1c', '#6a4a38', '#d0904e', 56); rlaSea(g, 56, '#4a3a30', '#22180e', R, 'rgba(255,200,140,0.3)');
      rlaBank(g, 86, '#4a4036', R);
      // a coil of rope and a cork float by the stack
      rlaEll(g, 84, 90, 12, 4, false, 'rgba(8,6,10,0.7)', 3.4); rlaEll(g, 84, 90, 12, 4, false, '#b89a6a', 2); rlaEll(g, 84, 89, 7, 2.4, false, '#a8885a', 1.6);
      rlaEll(g, 14, 88, 6, 4.6, rlaLit(g, 8, 84, 20, 92, '#d84a2a', 0.4), null, 1); rlaPoly(g, [[11, 86], [17, 86], [17.5, 90], [10.5, 90]], '#f0e8d8', false);
      // the stack of pots: two below, one between them above, another on top
      for (const [x, y, w] of [[28, 92, 30], [58, 93, 30], [43, 72, 29], [73, 74, 26], [57, 54, 26]]) pot(g, x, y, w);
      // the lamp on its post behind, and shore crabs climbing out
      rlaLimb(g, [[90, 82], [90, 28]], 2, '#3a2a1e'); rlaGlow(g, 90, 32, 18, '#ffb040', 0.8); rlaPoly(g, [[87, 29], [93, 29], [93.6, 35], [86.4, 35]], rlaRad(g, 90, 32, 0, 4, ['#fff4c0', '#ffa030']), '#1a1410', 0.7);
      rlaCrab(g, 57, 34, 0.62, '#d0602a'); rlaCrab(g, 20, 66, 0.48, '#c85a28'); rlaCrab(g, 78, 56, 0.42, '#d86a30');
    },
    musterdrum(g, R) {
      rlaSky(g, '#2a1e1c', '#6a4a38', '#d0904e', 58); rlaSea(g, 58, '#4a3a30', '#22180e', R, 'rgba(255,200,140,0.3)');
      rlaBank(g, 88, '#4a4036', R);
      // a flag on its staff behind, the ring of its beat on the rock
      rlaLimb(g, [[84, 92], [84, 10]], 1.8, '#4a3424'); g.beginPath(); g.moveTo(84, 12); g.bezierCurveTo(90, 10, 94, 16, 100, 13); g.lineTo(100, 28); g.bezierCurveTo(94, 31, 90, 25, 84, 27); g.closePath(); g.fillStyle = rlaLin(g, 84, 10, 100, 28, ['#e85a40', '#a02a22']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.7)'; g.lineWidth = 0.9; g.stroke();
      g.save(); g.globalCompositeOperation = 'lighter'; rlaEll(g, 48, 92, 44, 7, false, 'rgba(255,210,120,0.6)', 1.2); g.restore();
      // the drum on its trestle: a brass shell, painted hoops, its ropes laced, the head tipped to us
      for (const sd of [-1, 1]) rlaLimb(g, [[48 - sd * 20, 96], [48 + sd * 16, 66]], 2.6, '#5a3e26');
      const cx = 48, top = 46, bot = 78, rx = 28, ry = 9;
      rlaPoly(g, [[cx - rx, top], [cx + rx, top], [cx + rx, bot], [cx - rx, bot]], rlaLin(g, cx - rx, 0, cx + rx, 0, ['#8a5a18', '#ffe8a0', '#d8a030', '#5a3a10']), false);
      rlaEll(g, cx, bot, rx, ry, rlaLin(g, cx - rx, 0, cx + rx, 0, ['#8a5a18', '#d8a030', '#5a3a10']), false);
      g.strokeStyle = '#ece4d0'; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 8; i++) { const a = Math.PI - i / 8 * Math.PI, x0 = cx + Math.cos(a) * rx * 0.98, x1 = cx + Math.cos(a - Math.PI / 8) * rx * 0.98; g.moveTo(x0, top + 3 + Math.sin(a) * ry); if (i < 8) g.lineTo(x1, bot - 3 + Math.sin(a - Math.PI / 8) * ry); } g.stroke();
      for (const y of [top, bot]) { g.strokeStyle = 'rgba(8,6,10,0.8)'; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, y + 1, rx, ry, 0, 0, Math.PI); g.stroke(); g.strokeStyle = rlaLin(g, cx - rx, 0, cx + rx, 0, ['#5a1a14', '#d8402e', '#6a1a12']); g.lineWidth = 4; g.stroke(); }
      g.strokeStyle = 'rgba(8,6,10,0.8)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx - rx, top); g.lineTo(cx - rx, bot); g.moveTo(cx + rx, top); g.lineTo(cx + rx, bot); g.stroke();
      rlaEll(g, cx, top, rx, ry, rlaRad(g, cx - 8, top - 3, 0, rx, ['#fffaf0', '#e8dcc0', '#a8987a']), null, 1.2); rlaEll(g, cx, top, rx, ry, false, '#c83a2a', 2.2);
      // the sticks coming down, the beat jumping off the head
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,236,190,0.75)'; g.lineWidth = 1.4; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(cx, top, rx + 6 + k * 7, ry + 4 + k * 4, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); } g.restore();
      rlaLimb(g, [[22, 14], [42, 42]], 2.2, '#d8b888'); rlaEll(g, 42.4, 42.6, 1.8, 1.8, '#c8a878'); rlaLimb(g, [[80, 22], [58, 40]], 2.2, '#d8b888'); rlaEll(g, 57.6, 40.4, 1.8, 1.8, '#c8a878');
      rlaSparks(g, 50, 44, 10, 10, '#fff0b0', R);
    },
  });

  // ---------- models ----------
  RL3_MODELS.bellman = TR => rlPerson({ s: 1.05, coat: 0x3a3040, sleeve: 0x3a3040, trou: 0x24222a, long: 1, trim: TR, skin: 0xd8a880, wide: 1.05,
    hat: (h, s) => { rlAdd(h, gSph(0.19 * s, 8), W(0x4a3e52), [0, 0.03 * s, -0.07 * s], null, [1, 1.05, 0.95]); rlAdd(h, gCone(0.1 * s, 0.22 * s, 6), W(0x4a3e52), [0, -0.04 * s, -0.24 * s], [-2.3, 0, 0]); },
    extra: (b, s) => { rlAdd(b, gCone(0.38 * s, 0.42 * s, 8), W(0x4a3e52), [0, 0.86 * s, -0.02 * s]); rlAdd(b, gBox(0.3 * s, 0.07 * s, 0.31 * s), W(TR), [0, 0.92 * s, 0.01]); rlAdd(b, gBox(0.08 * s, 0.24 * s, 0.03 * s), W(TR), [0.08 * s, 0.8 * s, 0.17 * s]); },
    right: (a, s) => { const b = rlGrp(a, [0, -0.4 * s, 0.06], 'bell'); rlAdd(b, gCyl(0.025, 0.03, 0.18, 5), W(0x5a3a20), [0, 0.0, 0]); rlAdd(b, gCyl(0.06, 0.15, 0.2, 10), W(0xd8a030, { em: 0x3a2400 }), [0, -0.18, 0]); rlAdd(b, gTor(0.145, 0.02, 10), W(0xe8b840, { em: 0x3a2400 }), [0, -0.28, 0], [Math.PI / 2, 0, 0]); rlAdd(b, gSph(0.04, 5), W(0x2a2018), [0, -0.3, 0]); } });
  RL3_MODELS.tidewright = TR => rlPerson({ s: 0.96, coat: 0x2a3a6a, stripes: 0xe8e4d8, trou: 0xd8a880, boot: 0xc89870, sleeve: 0xd8a880, skin: 0xd8a880, trim: TR,
    hat: (h, s) => { rlAdd(h, gSph(0.158 * s, 8), W(TR), [0, 0.04 * s, -0.01], null, [1, 0.8, 1.02]); rlAdd(h, gSph(0.05 * s, 5), W(0xf0ece0), [0, 0.17 * s, -0.02]); for (const sx of [-1, 1]) rlAdd(h, gTor(0.042 * s, 0.014 * s, 8), W(0x3a3a40), [sx * 0.06 * s, 0.02 * s, 0.14 * s]); rlAdd(h, gBox(0.3 * s, 0.025 * s, 0.03 * s), W(0x2a2a30), [0, 0.02 * s, 0.1 * s]); },
    extra: (b, s) => rlAdd(b, gBox(0.46 * s, 0.14 * s, 0.29 * s), W(0x2a3a6a), [0, 0.46 * s, 0]) });
  RL3_MODELS.apothecary = TR => rlPerson({ coat: 0x2e4436, sleeve: 0x2e4436, trou: 0x26262c, long: 1, trim: TR, skin: 0xe0b48c,
    hat: (h, s) => { rlAdd(h, gCyl(0.24 * s, 0.24 * s, 0.025 * s, 10), W(0x1e1e24), [0, 0.09 * s, 0]); rlAdd(h, gCyl(0.13 * s, 0.14 * s, 0.24 * s, 9), W(0x1e1e24), [0, 0.21 * s, 0]); rlAdd(h, gCyl(0.142 * s, 0.142 * s, 0.05 * s, 9), W(TR), [0, 0.12 * s, 0]); for (const sx of [-1, 1]) rlAdd(h, gTor(0.035 * s, 0.01 * s, 8), W(0xd0c080), [sx * 0.055 * s, 0.01 * s, 0.14 * s]); },
    extra: (b, s) => { rlAdd(b, gBox(0.34 * s, 0.56 * s, 0.03 * s), W(0xe4dccc), [0, 0.56 * s, 0.15 * s]); for (let i = 0; i < 3; i++) rlAdd(b, gCyl(0.03 * s, 0.03 * s, 0.1 * s, 6), W([0x60d060, 0x6080e0, 0xd06040][i], { em: [0x205020, 0x202850, 0x402010][i] }), [(-0.18 + i * 0.07) * s, 0.5 * s, 0.17 * s]); rlAdd(b, gBox(0.26 * s, 0.05 * s, 0.3 * s), W(0x5a3a20), [0, 0.46 * s, 0]); },
    left: (a, s) => { const k = rlGrp(a, [0, -0.46 * s, 0]); rlAdd(k, gBox(0.24, 0.16, 0.12), W(0x5a2e1a), [0, -0.06, 0]); rlAdd(k, gTor(0.05, 0.012, 8), W(0x8a6a40), [0, 0.04, 0]); },
    right: (a, s) => { a.rotation.x = -2.2; const p = rlGrp(a, [0, -0.44 * s, 0.03], 'phial'); rlAdd(p, gSph(0.07, 7), W(0x80ff90, { em: 0x30a040 }), [0, -0.02, 0]); rlAdd(p, gCyl(0.025, 0.03, 0.1, 5), W(0x80ff90, { em: 0x30a040 }), [0, -0.1, 0]); rlAdd(p, gCyl(0.02, 0.02, 0.04, 5), W(0x8a6a40), [0, -0.16, 0]); rlGlowSpr(p, [0, -0.03, 0], 0x80ff90, 0.6, 'pglow'); } });
  RL3_MODELS.icefolk = TR => rlPerson({ s: 0.88, wide: 1.15, deep: 1.15, coat: 0x6a4a32, sleeve: 0x6a4a32, trou: 0x4a3a2c, boot: 0xd8d0c0, long: 1, trim: 0xece8e0, skin: 0xe8c0a0,
    hat: (h, s) => { rlAdd(h, gSph(0.2 * s, 8), W(0xd8d0c4), [0, 0.07 * s, -0.02 * s], null, [1, 0.95, 1]); rlAdd(h, gCyl(0.205 * s, 0.205 * s, 0.07 * s, 9), W(TR), [0, 0.06 * s, -0.02 * s]); for (const sx of [-1, 1]) rlAdd(h, gBox(0.05 * s, 0.16 * s, 0.12 * s), W(0xd8d0c4), [sx * 0.15 * s, -0.08 * s, -0.01]); },
    extra: (b, s) => { rlAdd(b, gTor(0.17 * s, 0.06 * s, 9), W(0xece8e0), [0, 0.92 * s, 0], [Math.PI / 2, 0, 0]); rlAdd(b, gBox(0.07 * s, 0.56 * s, 0.32 * s), W(TR), [0, 0.7 * s, 0], [0, 0, 0.7]); rlAdd(b, gBox(0.18 * s, 0.14 * s, 0.1 * s), W(0x3a2a1a), [-0.14 * s, 0.5 * s, -0.16 * s]); },
    left: a => { a.rotation.x = -1.2; a.rotation.z = -0.35; },
    right: (a, s) => { a.rotation.x = -1.4; const m = rlGrp(a, [0, -0.3 * s, 0.05], 'musket'); rlAdd(m, gBox(0.035, 1.1, 0.04), W(0x2a2a30), [0, -0.38, 0]); rlAdd(m, gBox(0.06, 0.5, 0.07), W(0x6a4428), [0, 0.0, -0.01]); rlAdd(m, gBox(0.07, 0.2, 0.1), W(0x5a3820), [0, 0.28, -0.02]); rlAdd(m, gCyl(0.024, 0.024, 0.06, 6), W(0x8a8a90), [0, -0.94, 0]); } });
  RL3_MODELS.skua = TR => {
    const g = rlBird({ s: 1.15, col: 0x4a3a2c, wing: 0x3a2c20, tip: 0x1e1610, head: 0x3a2c20, tail: 0x2e2218, bk: 0x18120c, beak: 1.0, span: 1.3 }), b = g.getObjectByName('body');
    for (const n of ['wingL', 'wingR']) { const w = g.getObjectByName(n), sx = n === 'wingL' ? -1 : 1; rlAdd(w, gBox(0.12, 0.04, 0.2), W(0xf0e8d8), [sx * 0.5 * 1.15 * 1.3, 0.004, 0]); }
    rlAdd(b, gCone(0.03, 0.08, 4), W(0x18120c), [0, 0.06, 0.6], [Math.PI, 0, 0]);
    rlAdd(b, gSph(0.15, 7), W(0x5a4634), [0, -0.05, 0.12], null, [0.9, 0.7, 1.3]);
    for (const sx of [-1, 1]) { rlAdd(b, gSph(0.025, 4), W(0xe8d090), [sx * 0.08, 0.18, 0.42]); rlAdd(b, gBox(0.07, 0.02, 0.1), W(0x14100c), [sx * 0.07, -0.2, -0.1]); }
    rlAdd(b, gTor(0.15, 0.028, 10), W(TR), [0, 0.02, 0.2]);
    return g;
  };
  RL3_MODELS.shantyman = TR => rlPerson({ s: 1.1, wide: 1.22, deep: 1.1, coat: 0x2a3a5e, stripes: 0xe8e4d8, trou: 0x3a3430, trim: 0x3a2818, skin: 0xd8a078,
    hat: (h, s) => { rlAdd(h, gSph(0.16 * s, 8), W(TR), [0, 0.06 * s, -0.01], null, [1, 0.85, 1.02]); rlAdd(h, gCyl(0.162 * s, 0.162 * s, 0.05 * s, 8), W(TR), [0, 0.04 * s, 0]); rlAdd(h, gBox(0.24 * s, 0.14 * s, 0.1 * s), W(0x7a4a2a), [0, -0.1 * s, 0.1 * s]); rlAdd(h, gBox(0.07 * s, 0.05 * s, 0.02 * s), W(0x2a0a08), [0, -0.05 * s, 0.155 * s]); },
    extra: (b, s) => { rlAdd(b, gBox(0.3 * s, 0.07 * s, 0.31 * s), W(0xe8c060), [0, 0.92 * s, 0.01]); const n = rlGrp(b, [0.18 * s, 1.35 * s, 0.12 * s], 'notes'); rlAdd(n, gSph(0.05, 5), W(0xfff0c0, { em: 0xa08040 }), [0, 0, 0], null, [1.2, 0.8, 0.5]); rlAdd(n, gBox(0.015, 0.16, 0.015), W(0xfff0c0, { em: 0xa08040 }), [0.05, 0.08, 0]); },
    left: a => { a.rotation.x = -2.7; a.rotation.z = -0.3; },
    right: (a, s) => rlAdd(a, gTor(0.12, 0.035, 10), W(0xb89a6a), [0, -0.44 * s, 0.06], [0, Math.PI / 2, 0]) });
  RL3_MODELS.lampmoths = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), pale = W(0xeee2c4, { em: 0x2a2416 }), hind = W(0xc8b48c, { em: 0x1a1408 }), dk = W(0x5a4028);
    rlAdd(b, gSph(0.07, 6), W(0xd8c8a0), [0, 0, 0], null, [1, 0.9, 2.4]); rlAdd(b, gSph(0.06, 6), W(0xe8dcbc), [0, 0.01, 0.17]);
    for (const sx of [-1, 1]) {
      const w = rlGrp(b, [sx * 0.04, 0.02, 0], sx < 0 ? 'wingL' : 'wingR');
      rlAdd(w, gSph(0.22, 7), pale, [sx * 0.2, 0, 0.06], [0, sx * 0.5, 0], [1, 0.08, 0.6]); rlAdd(w, gSph(0.14, 6), hind, [sx * 0.13, -0.005, -0.12], [0, -sx * 0.4, 0], [1, 0.08, 0.75]);
      rlAdd(w, gSph(0.045, 5), dk, [sx * 0.26, 0.016, 0.05], null, [1, 0.3, 1]);
      rlAdd(b, gCone(0.035, 0.2, 4), dk, [sx * 0.05, 0.08, 0.27], [0.9, 0, -sx * 0.4], [1, 1, 0.3]);
    }
    rlAdd(b, gTor(0.07, 0.022, 8), W(TR), [0, 0, 0.02]);
    rlGlowSpr(b, [0, 0, 0], 0xfff0c0, 0.28);
    return g;
  };
  RL3_MODELS.garrison = TR => rlPerson({ coat: 0xa8302a, sleeve: 0xb83a2a, trou: 0xd8a838, boot: 0x2a1a12, trim: TR, skin: 0xd8a880,
    hat: (h, s) => { const st = W(0x98a2b0); rlAdd(h, gSph(0.17 * s, 9), st, [0, 0.06 * s, 0], null, [1, 0.95, 1.1]); rlAdd(h, gCyl(0.24 * s, 0.24 * s, 0.025 * s, 12), st, [0, 0.0, 0], null, [0.75, 1, 1.25]); for (const sz of [-1, 1]) rlAdd(h, gBox(0.2 * s, 0.025 * s, 0.12 * s), st, [0, 0.05 * s, sz * 0.3 * s], [sz * 0.7, 0, 0]); rlAdd(h, gBox(0.025 * s, 0.13 * s, 0.32 * s), st, [0, 0.21 * s, 0]); rlAdd(h, gCone(0.05 * s, 0.24 * s, 5), W(TR), [0, 0.27 * s, -0.16 * s], [-1.9, 0, 0]); rlAdd(h, gBox(0.2 * s, 0.08 * s, 0.08 * s), W(0x2a1a10), [0, -0.12 * s, 0.11 * s]); },
    extra: (b, s) => { const st = W(0x98a2b0); rlAdd(b, gBox(0.48 * s, 0.4 * s, 0.31 * s), st, [0, 0.72 * s, 0]); rlAdd(b, gBox(0.04 * s, 0.38 * s, 0.04 * s), W(0xd0d8e2), [0, 0.72 * s, 0.155 * s], [0, Math.PI / 4, 0]); rlAdd(b, gBox(0.5 * s, 0.1 * s, 0.32 * s), W(0x9aa2ae), [0, 0.47 * s, 0]); rlAdd(b, gBox(0.5 * s, 0.05 * s, 0.32 * s), W(TR), [0, 0.54 * s, 0.002]); for (const sx of [-1, 1]) rlAdd(b, gSph(0.1 * s, 6), st, [sx * 0.27 * s, 0.9 * s, 0], null, [1, 0.7, 1]); },
    right: (a, s) => { const p = rlGrp(a, [0, -0.38 * s, 0.07]); rlAdd(p, gCyl(0.022, 0.022, 1.9, 5), W(0x6a4a2a), [0, 0.45, 0]); rlAdd(p, gCone(0.03, 0.22, 5), W(0xd8dce4), [0, 1.5, 0]); rlAdd(p, gBox(0.02, 0.2, 0.24), W(0x98a2b0), [0, 1.28, 0.12]); rlAdd(p, gBox(0.02, 0.06, 0.16), W(0x98a2b0), [0, 1.3, -0.1], [0.5, 0, 0]); } });
  RL3_MODELS.tinner = TR => rlPerson({ coat: 0x8a7458, sleeve: 0x8a7458, trou: 0x5a4a38, boot: 0x3a2e22, trim: 0x4a3a2a, skin: 0xd8a078,
    hat: (h, s) => { rlAdd(h, gCyl(0.24 * s, 0.24 * s, 0.025 * s, 10), W(0x2a2018), [0, 0.08 * s, 0]); rlAdd(h, gSph(0.155 * s, 8), W(0x3a2c20), [0, 0.1 * s, 0], null, [1, 0.9, 1]); rlAdd(h, gSph(0.045 * s, 5), W(0x8a6a4a), [0, 0.2 * s, 0.1 * s]); rlAdd(h, gCyl(0.025 * s, 0.025 * s, 0.12 * s, 6), W(0xf0e8d0), [0, 0.28 * s, 0.1 * s]); rlFlame(h, [0, 0.33 * s, 0.1 * s], 0.7); },
    extra: (b, s) => { rlAdd(b, gBox(0.3 * s, 0.08 * s, 0.31 * s), W(TR), [0, 0.92 * s, 0.01]); rlAdd(b, gCone(0.06 * s, 0.14 * s, 4), W(TR), [0, 0.82 * s, 0.15 * s], [Math.PI, 0, 0]); rlAdd(b, gBox(0.46 * s, 0.06 * s, 0.29 * s), W(0x2a1a10), [0, 0.52 * s, 0]); },
    right: (a, s) => { const p = rlGrp(a, [0, -0.38 * s, 0.05]); p.rotation.x = 0.9; rlAdd(p, gCyl(0.025, 0.03, 0.75, 5), W(0x7a5530), [0, 0.25, 0]); rlAdd(p, gCone(0.035, 0.3, 5), W(0x8a8e98), [0, 0.6, 0.13], [Math.PI / 2 - 0.25, 0, 0]); rlAdd(p, gCone(0.035, 0.22, 5), W(0x8a8e98), [0, 0.6, -0.1], [-Math.PI / 2 + 0.25, 0, 0]); } });
  RL3_MODELS.greyseal = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), sk = W(0x6a7078), dk = W(0x3a3e44), pale = W(0x9aa0a8), r = rlRng(17);
    rlAdd(b, gSph(0.5, 10), sk, [0, 0.36, -0.15], null, [0.95, 0.7, 1.7]);
    rlAdd(b, gSph(0.44, 9), sk, [0, 0.46, 0.45], null, [0.95, 0.95, 1]);
    rlAdd(b, gSph(0.42, 8), pale, [0, 0.22, 0.1], null, [0.9, 0.5, 1.7]);
    for (let i = 0; i < 9; i++) { const a = -0.9 + r() * 1.8, z = -0.8 + r() * 1.4; rlAdd(b, gSph(0.07 + r() * 0.05, 5), dk, [Math.sin(a) * 0.42, 0.36 + Math.cos(a) * 0.3, z], null, [1, 0.35, 1.3]); }
    rlAdd(b, gSph(0.3, 8), sk, [0, 0.72, 0.66], null, [0.9, 1.1, 0.9]);
    const hd = rlGrp(b, [0, 0.98, 0.76], 'head');
    rlAdd(hd, gSph(0.24, 9), sk, [0, 0.08, 0], null, [0.95, 0.95, 1.1]); rlAdd(hd, gSph(0.17, 8), W(0x7a8088), [0, 0.06, 0.26], null, [0.85, 0.75, 1.2]);
    rlAdd(hd, gSph(0.06, 5), dk, [0, 0.1, 0.45], null, [1.3, 0.7, 0.7]);
    for (const sx of [-1, 1]) { rlAdd(hd, gSph(0.045, 5), W(0x0e1014), [sx * 0.13, 0.17, 0.17]); rlAdd(hd, gBox(0.18, 0.006, 0.006), W(0xe8e8e0), [sx * 0.16, 0.0, 0.38], [0, sx * 0.4, 0]); }
    rlAdd(b, gTor(0.28, 0.05, 12), W(TR), [0, 0.8, 0.68], [Math.PI / 2 - 0.4, 0, 0]);
    for (const sx of [-1, 1]) { const l = rlGrp(b, [sx * 0.38, 0.22, 0.45], sx < 0 ? 'legL' : 'legR'); rlAdd(l, gBox(0.12, 0.05, 0.36), dk, [sx * 0.05, -0.14, 0.1], [0, sx * 0.4, sx * 0.4]); }
    const tl = rlGrp(b, [0, 0.2, -0.95], 'tail'); for (const sx of [-1, 1]) rlAdd(tl, gBox(0.22, 0.04, 0.4), dk, [sx * 0.12, -0.08, -0.2], [0, sx * 0.35, 0]);
    g.userData.noring = 1;
    rlAdd(g, gTor(0.9, 0.045, 20), W(TR, { op: 0.8 }), [0, 0.04, -0.05], [Math.PI / 2, 0, 0], [0.75, 1.2, 1]);
    return g;
  };
  RL3_MODELS.crabpots = TR => {
    const g = new THREE.Group(), wk = W(0xb89a5a), wd = W(0x5a3e22), hole = W(0x1a120a);
    const pt = (x, y, z, k, ry) => { const p = rlGrp(g, [x, y, z]); p.rotation.y = ry || 0; rlAdd(p, gCyl(0.3 * k, 0.33 * k, 0.3 * k, 10), wk, [0, 0.15 * k, 0]); rlAdd(p, gSph(0.3 * k, 10), wk, [0, 0.3 * k, 0], null, [1, 0.55, 1]); for (const y2 of [0.02, 0.3]) rlAdd(p, gTor(0.32 * k, 0.014 * k, 12), wd, [0, y2 * k, 0], [Math.PI / 2, 0, 0]); for (let i = 0; i < 4; i++) rlAdd(p, gBox(0.012 * k, 0.3 * k, 0.62 * k), wd, [0, 0.16 * k, 0], [0, i * Math.PI / 4, 0]); rlAdd(p, gCyl(0.09 * k, 0.09 * k, 0.03 * k, 8), hole, [0, 0.46 * k, 0]); rlAdd(p, gTor(0.09 * k, 0.025 * k, 8), wd, [0, 0.46 * k, 0], [Math.PI / 2, 0, 0]); };
    pt(-0.36, 0, 0.24, 1, 0.3); pt(0.36, 0, 0.22, 1, -0.2); pt(0, 0, -0.38, 1, 0.8); pt(0, 0.38, 0.02, 0.95, 0.5);
    rlAdd(g, gTor(0.16, 0.05, 10), W(0xb89a6a), [0.6, 0.05, -0.38], [Math.PI / 2, 0, 0]); rlAdd(g, gSph(0.1, 7), W(0xd84a2a), [-0.62, 0.1, -0.32], null, [1, 0.8, 1]);
    const crab = (p, ry) => { const c = rlGrp(g, p); c.rotation.y = ry; rlAdd(c, gSph(0.11, 7), W(0xd0602a), [0, 0, 0], null, [1.2, 0.45, 0.9]); for (const sx of [-1, 1]) { rlAdd(c, gSph(0.045, 5), W(0xd86a30), [sx * 0.11, 0.02, 0.1]); rlAdd(c, gBox(0.2, 0.02, 0.02), W(0xa04420), [sx * 0.08, -0.02, -0.02], [0, 0, sx * 0.4]); } };
    crab([0, 0.86, 0.06], 0.2); crab([-0.3, 0.5, 0.42], -0.6); crab([0.48, 0.42, 0.4], 0.9);
    rlAdd(g, gCyl(0.92, 0.92, 0.06, 16), W(TR), [0, 0.03, 0]);
    return g;
  };
  RL3_MODELS.musterdrum = TR => {
    const g = new THREE.Group(), wd = W(0x5a3e26);
    for (const sx of [-1, 1]) { rlAdd(g, gBox(0.06, 0.8, 0.06), wd, [sx * 0.3, 0.38, 0.12], [0.35, 0, sx * 0.25]); rlAdd(g, gBox(0.06, 0.8, 0.06), wd, [sx * 0.3, 0.38, -0.12], [-0.35, 0, sx * 0.25]); }
    const d = rlGrp(g, [0, 0.86, 0], 'drum'); d.rotation.x = 0.4;
    rlAdd(d, gCyl(0.44, 0.44, 0.5, 16), W(0xd8a030, { em: 0x2a1800 }), [0, 0, 0]);
    for (const y of [-0.24, 0.24]) rlAdd(d, gCyl(0.465, 0.465, 0.07, 16), W(TR), [0, y, 0]);
    rlAdd(d, gCyl(0.44, 0.44, 0.012, 16), W(0xf0e8d4), [0, 0.28, 0]);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; rlAdd(d, gBox(0.025, 0.5, 0.02), W(0xece4d0), [Math.sin(a) * 0.45, 0, Math.cos(a) * 0.45], [0, a, i % 2 ? 0.5 : -0.5]); }
    for (const [n, sx] of [['stickL', -1], ['stickR', 1]]) { const k = rlGrp(d, [sx * 0.2, 0.75, -0.25], n); rlAdd(k, gCyl(0.02, 0.025, 0.6, 5), W(0xd8b888), [0, -0.28, 0.1], [0.35, 0, 0]); rlAdd(k, gSph(0.035, 5), W(0xc8a878), [0, -0.56, 0.2]); }
    rlAdd(g, gCyl(0.025, 0.03, 2.0, 5), wd, [0.62, 1.0, -0.4]); const f = rlGrp(g, [0.62, 1.82, -0.4], 'flag'); rlAdd(f, gBox(0.02, 0.3, 0.46), W(TR, { ds: 1 }), [0, 0, -0.24]);
    rlAdd(g, gCyl(0.86, 0.86, 0.06, 16), W(TR), [0, 0.03, 0]);
    return g;
  };

  // ---------- motions ----------
  RL3_ANIM.bellman = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.bell && hit) P.bell.rotation.x = Math.sin(t * 28) * 0.5 * pulse; };
  RL3_ANIM.apothecary = (u, H, x, y, t) => { const P = H.P; if (P.pglow) P.pglow.scale.setScalar(0.5 + Math.sin(t * 4 + H.ph) * 0.15); };
  // the musket stays levelled; it only jerks when the volley goes
  RL3_ANIM.icefolk = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.armR) P.armR.rotation.x = -1.4 + pulse * 0.25; };
  RL3_ANIM.shantyman = (u, H, x, y, t) => { const P = H.P; if (P.armL) P.armL.rotation.z = -0.3 + Math.sin(t * 3 + H.ph) * 0.25; if (P.notes) { const f = (t * 0.7 + H.ph) % 1; P.notes.position.y = 1.485 + f * 0.5; P.notes.scale.setScalar(f < 0.85 ? 1 : 0.01); } };
  RL3_ANIM.lampmoths = (u, H, x, y, t) => { const P = H.P; if (P.wingL) { const fl = Math.sin(t * 20 + H.ph) * 0.8; P.wingL.rotation.z = fl; P.wingR.rotation.z = -fl; } H.g.position.y += Math.sin(t * 5 + H.ph) * 0.08; };
  RL3_ANIM.greyseal = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.tail) P.tail.rotation.x = Math.sin(t * (walk ? 8 : 1.5) + H.ph) * 0.3; if (P.head) P.head.rotation.x = hit ? pulse * 0.5 : Math.sin(t * 1.2 + H.ph) * 0.08; if (P.body && walk) P.body.position.y = Math.abs(Math.sin(H.ph)) * 0.1; };
  RL3_ANIM.musterdrum = (u, H, x, y, t) => { const P = H.P; if (P.stickL) { P.stickL.rotation.x = -Math.abs(Math.sin(t * 6 + H.ph)) * 0.7; P.stickR.rotation.x = -Math.abs(Math.cos(t * 6 + H.ph)) * 0.7; } if (P.flag) P.flag.rotation.y = Math.sin(t * 2.3 + H.ph) * 0.3; };
})();
