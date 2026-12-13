'use strict';
// Skerry Clash: the third set (v254), part a: its cards' portraits (into RL_ART, as src/rlart.js paints the others) and
// their 3D models and motions (into RL3_MODELS and RL3_ANIM, as src/rl3d.js builds the others).
(() => {
  const W = rlMat;
  // ---------- painting helpers of this part ----------
  // a sand hopper side on, facing right, its middle on (x, y), about 30 * s long with its feelers; a turns it
  const hopper = (g, x, y, s, a, col) => {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); const dark = rlaMix(col, '#1a1008', 0.55);
    for (let i = 0; i < 6; i++) { const lx = -7 + i * 2.8; rlaLimb(g, [[lx, 1.5], [lx - 2.6, 5], [lx - 6, 6.4]], 0.75, dark); }
    const sp = [[-12.5, 5.5], [-12, 2], [-9.5, -0.8], [-6.3, -2.6], [-2.8, -3.4], [0.8, -3.3], [4.3, -2.4], [7.6, -0.8]], rr = [1.2, 1.6, 2.3, 2.9, 3.2, 3.2, 3.0, 2.7];
    rlaPoly(g, [[-13, 5], [-16, 7.5], [-14.5, 8.2], [-12, 6.5]], dark, null, 0.5);
    sp.forEach(([px, py], i) => rlaEll(g, px, py, 2.1, rr[i], rlaLin(g, 0, py - rr[i], 0, py + rr[i], [rlaMix(col, '#fff4e0', 0.5), col, dark]), 'rgba(8,6,10,0.75)', 0.6, -0.2 + i * 0.05));
    rlaEll(g, 10.4, 0.4, 2.9, 2.6, rlaLin(g, 8, -2, 12, 3, [rlaMix(col, '#fff4e0', 0.45), col, dark]), 'rgba(8,6,10,0.75)', 0.6);
    g.strokeStyle = 'rgba(8,6,10,0.8)'; g.lineCap = 'round'; for (const [ex, ey, w] of [[20.5, -8.5, 1.1], [16.5, -10.5, 0.7]]) { g.lineWidth = w + 0.8; g.beginPath(); g.moveTo(11.8, -1.2); g.quadraticCurveTo(15, -3, ex, ey); g.stroke(); g.strokeStyle = rlaMix(col, '#3a2a1a', 0.3); g.lineWidth = w; g.stroke(); g.strokeStyle = 'rgba(8,6,10,0.8)'; }
    rlaEll(g, 10.9, -0.5, 1.3, 1.3, '#0c0a0c', false); g.fillStyle = '#ffffff'; g.fillRect(10.4, -1.2, 0.6, 0.6);
    g.restore();
  };
  // a man's hand-rake for cockles: a handle from (x, y) to the sand at (bx, by), its row of teeth there
  const rake = (g, x, y, bx, by) => {
    rlaLimb(g, [[x, y], [bx, by]], 1.5, '#8a6a42'); rlaLimb(g, [[bx - 5, by + 0.5], [bx + 5, by - 0.5]], 1.4, '#5a5a62');
    for (let i = 0; i < 6; i++) rlaLimb(g, [[bx - 4.5 + i * 1.8, by], [bx - 4.8 + i * 1.8, by + 3.4]], 0.6, '#7a7a84', 'rgba(8,6,10,0.6)');
  };
  const cockle = (g, x, y, r) => { rlaEll(g, x, y, r, r * 0.8, rlaRad(g, x - r * 0.3, y - r * 0.4, 0, r * 1.2, ['#fff4e0', '#d8c4a0', '#8a7458']), 'rgba(30,20,10,0.7)', 0.5); g.strokeStyle = 'rgba(90,70,40,0.6)'; g.lineWidth = 0.3; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, y + r * 0.75); g.lineTo(x + k * r * 0.4, y - r * 0.7); g.stroke(); } };
  // an oystercatcher in flight facing right, centred on (x, y), about 38 * s long with its bill; up lifts the wings
  const oyc = (g, x, y, s, flip, up) => {
    g.save(); g.translate(x, y); g.scale(s * (flip ? -1 : 1), s); const blk = '#141418', wht = '#f4f2ee';
    rlaPoly(g, [[-2, -2], [-6, -10 * up - 2], [-14, -13 * up - 2], [-8, -4 * up], [-3, 1]], '#0c0c10', null, 0.8);
    rlaLimb(g, [[-4, 3], [-13, 5.5]], 1, '#e89a9a'); rlaLimb(g, [[-3, 3.4], [-12, 7]], 1, '#d88a8a');
    rlaPoly(g, [[-8, -2], [-14.5, -1], [-13.5, 2.5], [-8, 2]], blk, null, 0.7); rlaEll(g, -8.5, -1.4, 2.4, 1.4, wht, false);
    rlaEll(g, 0, 0, 10, 4.4, rlaLin(g, 0, -4, 0, 4, ['#2a2a30', blk]), null, 0.9); rlaEll(g, 1.4, 2, 8, 2.5, rlaLin(g, 0, 0, 0, 5, ['#ffffff', '#cfcac4']), false);
    rlaEll(g, 8.5, -2.2, 3.8, 3.5, blk, null, 0.9);
    rlaPoly(g, [[11.4, -3.4], [25, -1.4], [25.4, -0.4], [11.4, -0.6]], rlaLin(g, 11, -4, 11, 0, ['#ff8a3a', '#d8381a']), null, 0.7);
    rlaEll(g, 9.6, -2.9, 1.1, 1.1, '#e83a2a', false); g.fillStyle = '#0a0a0e'; g.fillRect(9.3, -3.2, 0.6, 0.6);
    rlaPoly(g, [[-1, -1], [4, -10 * up - 3], [12, -15 * up - 3], [8, -5 * up], [2, 1.5]], rlaLin(g, 0, -15, 8, 0, ['#2a2a32', '#0e0e12']), null, 0.9);
    rlaPoly(g, [[0.5, -1.5], [5, -9 * up - 3], [9.5, -12.5 * up - 3], [5.5, -6 * up - 1], [2, 0]], wht, false);
    g.restore();
  };
  // a shrimp, curled, its middle on (x, y)
  const shrimp = (g, x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rlaTube(g, rlaBez([-4, 1.5], [-3.5, -2.5], [1.5, -3], [4, 0], 6), 3, 1, rlaLin(g, 0, -3, 0, 2, ['#f8d8c8', '#d89a88']), 'rgba(8,6,10,0.7)'); rlaPoly(g, [[-4, 1.5], [-6, 3.4], [-3, 3]], '#d89a88', null, 0.4); g.strokeStyle = 'rgba(240,200,180,0.8)'; g.lineWidth = 0.3; g.beginPath(); g.moveTo(4, 0); g.lineTo(8, -2.5); g.moveTo(4, 0); g.lineTo(8, 0.5); g.stroke(); g.fillStyle = '#101010'; g.fillRect(2.8, -1.8, 0.6, 0.6); g.restore(); };

  // ---------- portraits ----------
  Object.assign(RL_ART, {
    sandhoppers(g, R) {
      rlaSky(g, '#2e2a4e', '#8a5a6e', '#e8a070', 60); rlaSun(g, 80, 58, 4, '#ffd8a0'); rlaSea(g, 60, '#4a3a4a', '#2a2230', R, 'rgba(255,210,160,0.4)');
      // the beach, and the strandline of wrack across it
      g.fillStyle = rlaLin(g, 0, 70, 0, 100, ['#a8865e', '#7a5e40', '#4a3624']); g.beginPath(); g.moveTo(0, 74); g.quadraticCurveTo(50, 66, 100, 70); g.lineTo(100, 100); g.lineTo(0, 100); g.closePath(); g.fill();
      for (let i = 0; i < 16; i++) { const x = i * 7 - 4 + R() * 4, y = 80 + Math.sin(i * 0.9) * 2 + R() * 3; rlaEll(g, x, y, 5 + R() * 4, 1.6 + R(), i % 3 ? '#2e3a1e' : '#4a3a1a', 'rgba(8,6,10,0.5)', 0.5, (R() - 0.5) * 0.6); }
      for (let i = 0; i < 5; i++) rlaEll(g, R() * 100, 88 + R() * 10, 1.2, 0.8, '#e8dcc0', 'rgba(0,0,0,0.4)', 0.4);
      // their leaps: a dotted arc behind each, a puff of sand where it took off
      const hops = [[50, 46, 1.35, -0.35, 26, 78], [20, 30, 0.85, -0.6, 8, 76], [80, 28, 0.8, 0.3, 64, 74], [26, 66, 0.75, 0.2, 10, 82], [78, 62, 0.85, -0.15, 92, 82]];
      g.save(); g.setLineDash([1.4, 2]); g.strokeStyle = 'rgba(255,236,200,0.55)'; g.lineWidth = 0.7; for (const [x, y, , , fx, fy] of hops) { g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo((fx + x) / 2, y - 10, x - 4, y + 2); g.stroke(); } g.restore();
      for (const [, , , , fx, fy] of hops) for (let k = 0; k < 3; k++) rlaPuff(g, fx + (k - 1) * 2.4, fy - 1, 2.6, 'rgba(230,200,160,0.55)');
      hops.forEach(([x, y, s, a], i) => hopper(g, x, y, s, a, i ? '#c8b49a' : '#d8c4a6'));
    },
    lampboy(g, R) {
      rlaSky(g, '#22284a', '#6a5a7a', '#e0986a', 64); rlaSea(g, 64, '#3a3a50', '#1c1c2a', R, 'rgba(255,210,160,0.35)');
      // the keeper's light behind him, on its rock
      rlaPoly(g, [[0, 66], [4, 56], [22, 54], [30, 66]], '#2a2630', false);
      rlaPoly(g, [[9, 56], [11, 20], [19, 20], [21, 56]], rlaLit(g, 9, 20, 21, 56, '#e8e0d0', 0.3), null, 0.9); g.fillStyle = '#b8302a'; g.fillRect(10, 34, 10.2, 4); g.fillRect(10.6, 46, 9.4, 4);
      rlaPoly(g, [[9, 20], [21, 20], [20, 17], [10, 17]], '#2a2a30', null, 0.7); rlaGlow(g, 15, 13, 16, '#ffe0a0', 0.9); rlaPoly(g, [[11, 17], [19, 17], [19, 10], [11, 10]], rlaRad(g, 15, 13, 0, 5, ['#ffffff', '#ffd070']), '#2a2a30', 0.7); rlaPoly(g, [[10, 10], [15, 6], [20, 10]], '#2a2a30', null, 0.7);
      rlaBank(g, 86, '#4a4044', R);
      // a gull he means to hit, and a pebble already on its way
      rlaGull(g, 84, 18, 0.42, true, 1.1);
      g.strokeStyle = 'rgba(255,240,220,0.6)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(66, 30); g.lineTo(76, 22); g.stroke(); rlaEll(g, 77, 21.4, 1.3, 1.2, '#a8a4a0', 'rgba(8,6,10,0.7)', 0.5);
      const m = rlaMan(g, { x: 48, y: 96, s: 1.0, coat: '#3a5a78', legs: '#5a4a3a', skin: '#e0b08a', hat: 'cap', hatc: '#6a4a2a', face: 1, pose: 'raise', scarf: '#c8a040', belt: '#3a2818' });
      // the sling, whirling over his head: its blur, the cords, the pouch and its pebble
      const [hx, hy] = m.hand, cx = hx - 2, cy = hy - 9;
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,236,200,0.5)'; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.lineWidth = 1.4 - k * 0.35; g.beginPath(); g.ellipse(cx, cy, 13 - k * 1.5, 4.6 - k * 0.6, -0.25, 3.6 + k * 0.4, 6.8); g.stroke(); } g.restore();
      const px = cx + 12, py = cy - 3.6;
      g.strokeStyle = 'rgba(8,6,10,0.8)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(hx, hy); g.lineTo(px - 1, py); g.moveTo(hx, hy); g.lineTo(px, py + 1.4); g.stroke(); g.strokeStyle = '#c8a878'; g.lineWidth = 0.5; g.stroke();
      rlaEll(g, px, py + 0.4, 2.6, 1.8, '#6a4428', 'rgba(8,6,10,0.8)', 0.7, -0.25); rlaEll(g, px + 0.3, py - 0.6, 1.4, 1.3, '#b0aca8', 'rgba(8,6,10,0.6)', 0.4);
      rlaEll(g, m.back[0] + 0.5, m.back[1] - 0.5, 1.4, 1.3, '#a8a4a0', 'rgba(8,6,10,0.7)', 0.5);
    },
    tern(g, R) {
      rlaSky(g, '#2a4a7a', '#8aa0c8', '#f0c8a8', 84); rlaSea(g, 84, '#3a5a7a', '#1e3048', R, 'rgba(255,240,220,0.5)');
      for (let i = 0; i < 4; i++) rlaEll(g, R() * 100, 10 + R() * 50, 12 + R() * 14, 2 + R() * 2, 'rgba(255,240,235,0.35)', false);
      // the little fish it is after, and its speed lines
      rlaFish(g, 80, 90, 0.9, 0.3); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 0.6; rlaEll(g, 80, 91, 8, 1.6, false, 'rgba(255,255,255,0.5)', 0.6);
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { g.lineWidth = 0.8; const o = (i - 2) * 4; g.beginPath(); g.moveTo(6 + o, 8 - o * 0.4); g.lineTo(22 + o, 24 - o * 0.4); g.stroke(); }
      // the tern stooping: long narrow wings back, its fork of tail, black cap, red bill
      g.save(); g.translate(48, 46); g.rotate(0.62); g.scale(1.75, 1.75);
      rlaPoly(g, [[2, -1.5], [5, -11], [1, -20], [-7, -27], [-3, -16], [-4, -7], [-3, -0.5]], rlaLin(g, -6, -26, 4, 0, ['#5a6070', '#9aa2b0']), null, 0.8);
      rlaPoly(g, [[-8, -1.4], [-25, -7], [-14, 0], [-25, 6], [-8, 1.6]], rlaLin(g, 0, -6, 0, 6, ['#ffffff', '#c8ccd4']), null, 0.8);
      rlaEll(g, 0, 0, 10, 3.6, rlaLin(g, 0, -4, 0, 4, ['#dce0e8', '#ffffff', '#c8ccd4']), null, 0.9);
      rlaPoly(g, [[12.5, -1.8], [21.5, 0.2], [12.5, 0.6]], '#e0401c', null, 0.6); rlaPoly(g, [[19.5, -0.2], [21.5, 0.2], [19.5, 0.5]], '#1a1010', false);
      rlaEll(g, 10, -0.8, 3.4, 3, '#ffffff', null, 0.8);
      rlaPoly(g, [[6.4, -1.2], [8, -3.6], [11.5, -3.8], [13.4, -1.6], [11, -1.2], [8.5, -0.4]], '#121216', false); g.fillStyle = '#ffffff'; g.fillRect(11, -2.4, 0.5, 0.5);
      rlaPoly(g, [[4, -0.5], [9, -12], [6, -24], [-3, -34], [2, -20], [-1, -9], [-2, 1]], rlaLin(g, 0, -34, 8, 0, ['#c8ccd6', '#eef0f4']), null, 0.9);
      rlaPoly(g, [[6, -24], [-3, -34], [-1, -27], [3.5, -20]], '#3a3c46', false);
      g.restore();
    },
    cocklers(g, R) {
      rlaSky(g, '#2a2c4e', '#7a6a80', '#e8a87a', 52); rlaSun(g, 22, 50, 4, '#ffe0b0');
      // the cockle sands at low water: wet sheen, pools with the sky in them
      g.fillStyle = rlaLin(g, 0, 52, 0, 100, ['#8a7a70', '#6a5444', '#3e3026']); g.fillRect(0, 52, 100, 48);
      rlaEll(g, 22, 55, 24, 1.6, 'rgba(255,224,180,0.55)', false); for (let i = 0; i < 6; i++) rlaEll(g, R() * 100, 58 + R() * 34, 6 + R() * 12, 0.8 + R() * 1.2, 'rgba(255,214,170,0.35)', false);
      g.strokeStyle = 'rgba(40,28,20,0.35)'; g.lineWidth = 0.5; for (let i = 0; i < 10; i++) { const y = 60 + i * 4; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 100; x += 10) g.lineTo(x, y + Math.sin(x * 0.3 + i) * 0.8); g.stroke(); }
      // the far one, raking, and her basket
      const b = rlaMan(g, { x: 84, y: 72, s: 0.52, coat: '#6a4a4a', dress: '#4a4a62', skin: '#e0a888', hat: 'bonnet', hatc: '#e0d8c8', face: -1, pose: 'reach', lean: 1 });
      rake(g, b.hand[0], b.hand[1], b.hand[0] - 5, 72);
      // the near one, bent to it, rake in the sand, a riddle full of cockles at his feet
      const a = rlaMan(g, { x: 38, y: 96, s: 1.12, coat: '#5a6a5a', legs: '#3a3a40', boots: '#141210', skin: '#d8a078', hat: 'knit', hatc: '#a83a2a', face: 1, pose: 'reach', lean: 1.2, belt: '#2a1a10', scarf: '#c8a050' });
      rake(g, a.hand[0], a.hand[1], a.hand[0] + 9, 95);
      rlaEll(g, 78, 96, 14, 3, 'rgba(20,12,8,0.4)', false);
      rlaPoly(g, [[64, 86], [92, 86], [89, 97], [67, 97]], rlaLit(g, 64, 86, 92, 97, '#a8804a', 0.4), null, 1); g.strokeStyle = 'rgba(50,30,10,0.55)'; g.lineWidth = 0.5; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(66 + i * 4, 86); g.lineTo(68 + i * 3.2, 97); g.stroke(); }
      for (let i = 0; i < 9; i++) cockle(g, 67 + (i % 5) * 5 + (i > 4 ? 2.5 : 0), 85 - (i > 4 ? 2.4 : 0), 2.2);
      for (let i = 0; i < 5; i++) cockle(g, 10 + R() * 50, 88 + R() * 9, 1.5);
    },
    seaurchin(g, R) {
      rlaSky(g, '#2a2848', '#7a5a78', '#e0a078', 50); rlaSea(g, 50, '#3a3a52', '#1e1e2e', R, 'rgba(255,210,170,0.35)');
      rlaBank(g, 64, '#4a4246', R);
      // the pool it sits in, the sky caught in it
      rlaEll(g, 50, 89, 48, 10, rlaLin(g, 0, 80, 0, 98, ['#4a5070', '#1a2032']), 'rgba(8,6,10,0.6)', 1); rlaEll(g, 30, 86, 16, 1.2, 'rgba(255,220,180,0.4)', false);
      const x = 50, y = 62, r = 19;
      const spine = (a, d, l, w, col) => { const ca = Math.cos(a), sa = Math.sin(a), x0 = x + ca * d, y0 = y + sa * d * 0.9, x1 = x + ca * (d + l), y1 = y + sa * (d + l) * 0.9; rlaTube(g, [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]], w, 0.25, col, 'rgba(8,6,10,0.75)'); };
      // the spines behind, then the shell and its rows of knobs, then the spines in front
      for (let i = 0; i < 34; i++) { const a = i / 34 * 6.2832 + 0.05; if (Math.abs(a - 1.5708) < 0.45) continue; spine(a, r * 0.8, 16 + R() * 12, 2.6, i % 2 ? '#4a1a46' : '#5e2458'); }
      rlaEll(g, x, y, r, r * 0.86, rlaRad(g, x - r * 0.35, y - r * 0.4, 0, r * 1.3, ['#d070b8', '#8a2e7a', '#3a0e34']), null, 1.2);
      g.fillStyle = 'rgba(255,200,240,0.45)'; for (let m = -3; m <= 3; m++) for (let k = -4; k <= 4; k++) { const px = x + m * r * 0.27 * Math.cos(k * 0.3), py = y + k * r * 0.19; if (Math.hypot((px - x) / r, (py - y) / (r * 0.86)) < 0.9) { g.beginPath(); g.arc(px, py, 0.7, 0, 6.2832); g.fill(); } }
      for (let i = 0; i < 26; i++) { const a = R() * 6.2832, d = r * (0.25 + R() * 0.6); if (Math.sin(a) > 0.6 && d > r * 0.5) continue; spine(a, d, 8 + R() * 10, 2.2, i % 3 ? '#7a2a6e' : '#b05aa0'); }
      for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.35; rlaGlow(g, x + Math.cos(a) * 36, y + Math.sin(a) * 31, 4, '#ff8070', 0.8); }
      rlaSparks(g, x - 30, y - 22, 6, 7, '#ffb0a0', R);
      // its tube feet, feeling the rock
      g.strokeStyle = 'rgba(240,190,220,0.7)'; g.lineWidth = 0.6; for (let i = 0; i < 7; i++) { const fx = x - 14 + i * 4.6; g.beginPath(); g.moveTo(fx, y + 13); g.quadraticCurveTo(fx + 2, y + 18, fx + (i - 3), y + 22); g.stroke(); rlaEll(g, fx + (i - 3), y + 22, 0.8, 0.8, '#f0c0e0', false); }
    },
    goose(g, R) {
      rlaSky(g, '#2a2444', '#8a4a50', '#e88a58', 60); rlaSun(g, 18, 56, 5, '#ffc890'); rlaSea(g, 60, '#4a3040', '#22182a', R, 'rgba(255,190,140,0.4)');
      rlaBank(g, 82, '#4a5232', R); g.strokeStyle = 'rgba(150,170,90,0.5)'; g.lineWidth = 0.6; for (let i = 0; i < 30; i++) { const gx = R() * 100, gy = 82 + R() * 4; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + (R() - 0.5) * 2, gy - 3); g.stroke(); }
      rlaGlow(g, 62, 50, 44, '#ff4a2a', 0.35);
      const wh = '#f2eee6';
      // the far wing up, the legs braced
      rlaPoly(g, [[56, 60], [60, 34], [52, 22], [46, 30], [44, 42], [48, 58]], rlaLin(g, 44, 22, 60, 60, ['#a8a49c', '#d8d4cc']), null, 1);
      for (const [lx, fx] of [[38, 30], [50, 56]]) { rlaLimb(g, [[lx, 78], [fx, 92]], 2.4, '#f08a28'); rlaPoly(g, [[fx - 4, 93], [fx + 5, 93], [fx + 1, 90]], '#f08a28', null, 0.8); }
      // the body and its tail cocked
      rlaPoly(g, [[24, 64], [10, 56], [14, 66], [22, 72]], rlaLit(g, 10, 56, 24, 72, '#dcd8d0', 0.3), null, 1);
      rlaEll(g, 42, 70, 22, 12.5, rlaRad(g, 34, 62, 0, 26, ['#ffffff', wh, '#a8a49c']), null, 1.2, -0.1);
      g.strokeStyle = 'rgba(120,110,100,0.45)'; g.lineWidth = 0.6; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(34 + i * 6, 74, 7, 0.3, 1.6); g.stroke(); }
      // the neck thrust out low, the head, the bill wide open, hissing
      const nk = rlaBez([56, 64], [66, 60], [66, 48], [78, 48], 8); rlaTube(g, nk, 11, 7, rlaLin(g, 56, 44, 70, 66, ['#ffffff', '#d8d4cc']), 'rgba(8,6,10,0.7)');
      rlaEll(g, 80, 47, 6.5, 5, rlaRad(g, 78, 44, 0, 8, ['#ffffff', wh, '#b8b4ac']), null, 1);
      rlaPoly(g, [[84, 50], [96, 55], [85, 53]], '#d8701c', null, 0.8); rlaPoly(g, [[84, 51], [95, 54.4], [85, 52.4]], '#5a1a14', false);
      rlaPoly(g, [[84, 43.5], [98, 46], [86, 49]], rlaLin(g, 84, 43, 96, 49, ['#ffb050', '#e8781c']), null, 0.9); rlaEll(g, 97, 46.4, 1.3, 1.2, '#3a2a20', false); rlaEll(g, 84.5, 44.5, 2, 1.8, '#f09030', null, 0.6);
      rlaEll(g, 81, 45.5, 1, 1, '#1a1010', false); rlaLimb(g, [[78.6, 43.4], [82.6, 44.4]], 0.8, '#3a2a28', false); rlaGlow(g, 81, 45.5, 4, '#ff4020', 0.6);
      // the near wing flung up, its quills
      rlaPoly(g, [[52, 62], [52, 40], [44, 24], [38, 30], [32, 26], [30, 36], [24, 36], [28, 50], [34, 62]], rlaLin(g, 26, 24, 52, 62, ['#ffffff', '#e8e4dc', '#aaa69e']), null, 1.1);
      g.strokeStyle = 'rgba(110,100,95,0.55)'; g.lineWidth = 0.6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(44, 60); g.lineTo(46 - i * 5, 32 + i * 2); g.stroke(); }
      // feathers flying, and its temper
      for (let i = 0; i < 5; i++) { const fx = 14 + R() * 70, fy = 12 + R() * 22; rlaEll(g, fx, fy, 2.4, 0.9, '#f4f0ea', 'rgba(8,6,10,0.5)', 0.5, R() * 3); }
      rlaSparks(g, 90, 40, 9, 9, '#ffb080', R);
    },
    oystercatchers(g, R) {
      rlaSky(g, '#2a3e68', '#8a90b0', '#f0b890', 74); rlaSun(g, 84, 70, 4, '#ffe0b0'); rlaSea(g, 74, '#3a4a68', '#1c2438', R, 'rgba(255,230,200,0.45)');
      // the scar of rock below, mussels on it, a shell already opened
      rlaPoly(g, [[-2, 100], [-2, 86], [20, 80], [44, 84], [64, 80], [90, 85], [102, 82], [102, 100]], rlaLin(g, 0, 80, 0, 100, ['#5a5250', '#2a2426']), 'rgba(5,5,8,0.6)');
      for (let i = 0; i < 12; i++) rlaEll(g, 8 + R() * 84, 86 + R() * 10, 2.2, 1.1, '#1e2234', 'rgba(150,170,220,0.4)', 0.4, R() * 3);
      rlaEll(g, 70, 88, 3, 1.4, '#1e2234', 'rgba(150,170,220,0.5)', 0.5, -0.3); rlaEll(g, 74, 88, 3, 1.4, '#e8d8d0', 'rgba(8,6,10,0.6)', 0.5, 0.3);
      oyc(g, 26, 24, 1.0, false, 0.3);
      g.save(); g.translate(48, 50); g.rotate(0.22); oyc(g, 0, 0, 1.7, false, 1); g.restore();
    },
    shrimper(g, R) {
      rlaSky(g, '#2a2e50', '#7a6a88', '#f0a878', 56); rlaSun(g, 80, 54, 4, '#ffe0b0'); rlaSea(g, 56, '#5a5a74', '#2a2a40', R, 'rgba(255,220,180,0.45)');
      rlaEll(g, 80, 58, 18, 1.4, 'rgba(255,224,180,0.55)', false);
      // the push-net: the bag of net behind its crosshead, the pole up to his hands (where rlaMan will put them)
      const H = 66, hx = 32 + 0.8 * H * 0.22 + H * 0.33, hy = 99 - H * 0.8 + H * 0.02, bx = 80, by = 86;
      g.save(); g.beginPath(); g.moveTo(56, 89); g.lineTo(99, 85); g.lineTo(hx + (bx - hx) * 0.55, hy + (by - hy) * 0.55); g.closePath(); g.fillStyle = 'rgba(60,60,40,0.35)'; g.fill(); g.clip();
      g.strokeStyle = 'rgba(200,190,150,0.7)'; g.lineWidth = 0.45; for (let i = -12; i < 24; i++) { g.beginPath(); g.moveTo(40 + i * 3, 60); g.lineTo(60 + i * 3, 92); g.stroke(); g.beginPath(); g.moveTo(80 + i * 3, 60); g.lineTo(60 + i * 3, 92); g.stroke(); } g.restore();
      rlaLimb(g, [[hx - 9, hy - 8], [bx, by]], 2, '#8a6a42');
      rlaLimb(g, [[56, 89], [99, 85]], 2.8, '#6a4a2a');
      rlaMan(g, { x: 32, y: 99, s: 1.1, coat: '#4a5a6a', legs: '#2a2a2e', boots: '#1a1a1e', skin: '#d8a078', hat: 'sou', hatc: '#d8b030', face: 1, pose: 'reach', lean: 0.8, belt: '#2a1a10' });
      // the shallows over his shins, the wake of the net, shrimp jumping from it
      g.fillStyle = 'rgba(80,86,120,0.5)'; g.fillRect(0, 88, 100, 12); g.strokeStyle = 'rgba(255,230,200,0.5)'; g.lineWidth = 0.7; for (let i = 0; i < 9; i++) { const wy = 89 + R() * 10, wx = R() * 100; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx + 4 + R() * 6, wy); g.stroke(); }
      rlaEll(g, 78, 88, 24, 2.2, false, 'rgba(255,240,220,0.65)', 0.9);
      for (const [sx, sy, a] of [[64, 76, -0.6], [76, 70, 0.2], [90, 74, 0.7]]) shrimp(g, sx, sy, 0.85, a);
      rlaSparks(g, 78, 86, 8, 10, '#e8f4ff', R);
    },
    lurcher(g, R) {
      rlaSky(g, '#1e1a34', '#5a3a4a', '#c8704a', 62); rlaSea(g, 62, '#3a2a36', '#1a141e', R, 'rgba(255,190,140,0.35)');
      // the false light on the point behind, a ship coming in to it
      rlaPoly(g, [[0, 64], [6, 56], [22, 58], [30, 64]], '#1a1620', false); rlaGlow(g, 14, 54, 16, '#ffd070', 0.9); rlaEll(g, 14, 54, 1.4, 1.6, '#fff0c0', false);
      rlaPoly(g, [[70, 62], [74, 58], [90, 58], [93, 62]], '#1a1620', false); g.fillStyle = '#1a1620'; g.fillRect(80.4, 44, 0.9, 14); rlaPoly(g, [[81, 45], [88, 55], [81, 55]], 'rgba(30,26,36,0.9)', false);
      rlaBank(g, 84, '#3e3638', R);
      // the dog at full stretch: the far legs, the tail, the body, the near legs, the long head
      const fur = '#8a8478', far = '#5a554e';
      rlaTube(g, [[64, 62], [74, 68], [86, 72]], 4, 2.4, far); rlaTube(g, [[30, 60], [20, 68], [8, 74]], 4.4, 2.4, far);
      rlaTube(g, rlaBez([24, 50], [14, 52], [8, 60], [3, 54], 8), 3, 1, rlaLin(g, 0, 50, 0, 60, [fur, far]));
      g.beginPath(); g.moveTo(66, 44); g.bezierCurveTo(54, 44, 44, 48, 34, 46); g.bezierCurveTo(26, 44, 20, 48, 22, 56); g.bezierCurveTo(24, 62, 32, 62, 38, 58); g.bezierCurveTo(44, 60, 48, 66, 58, 66); g.bezierCurveTo(68, 66, 72, 58, 70, 50); g.closePath();
      g.fillStyle = rlaLit(g, 22, 44, 70, 66, fur, 0.4); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.75)'; g.lineWidth = 1.1; g.stroke();
      g.save(); g.clip(); g.strokeStyle = 'rgba(40,34,30,0.22)'; g.lineWidth = 1.4; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(27 + i * 6.5, 44); g.quadraticCurveTo(26 + i * 6.5, 52, 29 + i * 6.5, 60); g.stroke(); } g.restore();
      rlaTube(g, [[62, 60], [76, 62], [92, 60]], 4.6, 2.6, rlaLit(g, 62, 56, 92, 64, fur, 0.3)); rlaEll(g, 93, 60, 2.4, 1.4, '#3a3430');
      rlaTube(g, [[28, 54], [16, 62], [4, 62]], 5.6, 2.6, rlaLit(g, 4, 54, 28, 64, fur, 0.3)); rlaEll(g, 3, 62, 2.4, 1.4, '#3a3430');
      rlaTube(g, [[64, 50], [72, 42], [78, 36]], 9, 6.5, rlaLit(g, 62, 36, 78, 50, fur, 0.35));
      rlaPoly(g, [[76, 31], [84, 30.5], [97, 35.6], [98, 37.4], [95, 39], [84, 40], [76, 39]], rlaLit(g, 76, 30, 98, 40, fur, 0.35), null, 1);
      rlaEll(g, 79.5, 35, 5, 4.4, rlaRad(g, 78, 32, 0, 7, ['#c8c0b4', fur, '#5a544c']), false); rlaEll(g, 97.4, 36.4, 1.3, 1.2, '#141010', false); rlaLimb(g, [[88, 38.6], [96, 38.4]], 0.5, '#2a2420', false);
      rlaPoly(g, [[76, 32], [70, 30], [73, 34]], '#4a443c', null, 0.7); rlaEll(g, 82, 33.4, 0.9, 0.8, '#ffc040', false); rlaGlow(g, 82, 33.4, 3, '#ffb040', 0.6);
      rlaLimb(g, [[69, 44], [74, 42]], 3, '#3a2418'); for (let i = 0; i < 3; i++) rlaEll(g, 69.8 + i * 1.8, 43.4 - i * 0.6, 0.6, 0.6, '#e8c060', false);
      // the dust of its going
      for (let i = 0; i < 5; i++) rlaPuff(g, 2 + i * 5, 82 - i * 2, 4 + i, 'rgba(200,170,140,0.4)');
      g.strokeStyle = 'rgba(255,230,200,0.45)'; g.lineWidth = 0.7; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-2, 40 + i * 6); g.lineTo(16 - i * 2, 40 + i * 6); g.stroke(); }
    },
    sapper(g, R) {
      rlaSky(g, '#24203a', '#6a4a52', '#d08a5a', 58); rlaSea(g, 58, '#3a3038', '#1a161e', R, 'rgba(255,200,150,0.3)');
      // the fort's wall on the left, battered, a hole knocked in it
      rlaPoly(g, [[-2, 100], [-2, 8], [40, 14], [44, 100]], rlaLin(g, 0, 0, 44, 0, ['#6a6058', '#9a8e7c', '#5a5048']), null, 1.2);
      g.strokeStyle = 'rgba(30,22,16,0.55)'; g.lineWidth = 0.7; for (let r = 0; r < 9; r++) { const y = 16 + r * 9.5; g.beginPath(); g.moveTo(-2, y - 0.6); g.lineTo(42, y + 0.6); g.stroke(); for (let c = 0; c < 3; c++) { const x = 6 + c * 13 + (r % 2) * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 9.5); g.stroke(); } }
      rlaPoly(g, [[28, 40], [40, 36], [43, 52], [38, 62], [30, 58], [26, 48]], '#1a1210', 'rgba(8,6,10,0.8)', 1); g.strokeStyle = 'rgba(20,14,10,0.75)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(28, 40); g.lineTo(20, 32); g.lineTo(22, 22); g.moveTo(30, 58); g.lineTo(18, 66); g.lineTo(20, 76); g.stroke();
      rlaBank(g, 90, '#4a4038', R);
      // the sapper, pick up and coming down, his candle on his hat
      const m = rlaMan(g, { x: 64, y: 96, s: 1.2, coat: '#6a4a2a', legs: '#3a3430', skin: '#d0986c', hat: 'cap', hatc: '#3a2a1a', face: -1, pose: 'raise', belt: '#2a1a10', beard: '#4a3020', lean: 0.3 });
      const [hx, hy] = m.hand, ex = hx + 13, ey = hy - 14;
      rlaLimb(g, [[hx - 2, hy + 3], [ex, ey]], 2.4, '#7a5430');
      rlaTube(g, rlaBez([ex, ey], [ex - 6, ey - 4], [ex - 13, ey - 3], [ex - 19, ey + 3], 6), 3.4, 0.4, rlaLin(g, ex - 19, ey - 5, ex, ey + 3, ['#c8ccd4', '#5a5e68']));
      rlaTube(g, rlaBez([ex, ey], [ex + 3, ey + 3], [ex + 6, ey + 7], [ex + 7, ey + 12], 5), 3, 0.4, rlaLin(g, ex, ey, ex + 7, ey + 12, ['#9aa0aa', '#3a3e48']));
      const [cx, cy] = m.head; rlaLimb(g, [[cx, cy - 6], [cx, cy - 9]], 1.6, '#f0e8d0'); rlaGlow(g, cx, cy - 11, 9, '#ffb040', 0.9); rlaPoly(g, [[cx - 1, cy - 9], [cx, cy - 13], [cx + 1, cy - 9]], '#fff0b0', false);
      // what flies off the wall
      rlaGlow(g, 34, 48, 14, '#ffc060', 0.7); rlaSparks(g, 34, 48, 14, 14, '#ffe0a0', R);
      for (let i = 0; i < 7; i++) { const a = -2.6 + R() * 2.4, d = 8 + R() * 12, s = 1.2 + R() * 1.8; rlaPoly(g, [[34 + Math.cos(a) * d, 48 + Math.sin(a) * d], [34 + Math.cos(a) * d + s, 48 + Math.sin(a) * d - s * 0.6], [34 + Math.cos(a) * d + s * 0.6, 48 + Math.sin(a) * d + s]], '#8a7e6e', 'rgba(8,6,10,0.7)', 0.5); }
      for (let i = 0; i < 6; i++) rlaPoly(g, [[30 + i * 5, 92], [32 + i * 5, 88 - R() * 2], [35 + i * 5, 92]], '#7a6e60', 'rgba(8,6,10,0.6)', 0.5);
    },
    thunderclap(g, R) {
      rlaSky(g, '#0c0a1e', '#1e1840', '#36285a', 78); rlaStars(g, R, 18, 60); rlaSea(g, 78, '#1c1638', '#08060e', R, 'rgba(200,200,255,0.35)');
      // the one cloud, heavy, lit from inside
      for (let i = 0; i < 12; i++) { const x = 20 + R() * 60, y = 6 + R() * 14, r = 9 + R() * 11; g.fillStyle = rlaRad(g, x, y, 0, r, ['rgba(80,70,130,0.95)', 'rgba(40,34,80,0)']); g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }
      rlaGlow(g, 50, 16, 26, '#b8a8ff', 0.55);
      // the rock, and the great brute on it the bolt has found, stunned, stars about his head
      rlaPoly(g, [[14, 100], [20, 86], [40, 80], [62, 81], [80, 88], [88, 100]], rlaLin(g, 0, 78, 0, 100, ['#3a3450', '#16121e']), 'rgba(0,0,0,0.6)');
      const m = rlaMan(g, { x: 50, y: 84, s: 0.72, coat: '#2a2436', legs: '#1e1a28', skin: '#8a7a90', hat: 'tricorn', hatc: '#16121e', face: 1, pose: 'stand', lean: -0.2 });
      g.save(); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 4; k++) { g.strokeStyle = 'rgba(200,210,255,' + (0.8 - k * 0.17) + ')'; g.lineWidth = 2 - k * 0.35; g.beginPath(); g.ellipse(50, 84, 12 + k * 11, 3 + k * 2.6, 0, 0, 6.2832); g.stroke(); } g.restore();
      rlaZig(g, [44, 4], [m.head[0], m.head[1] - 4], 2.8, R); rlaZig(g, [46, 6], [m.head[0] + 1, m.head[1] - 5], 1.1, R);
      rlaGlow(g, m.head[0], m.head[1] - 2, 12, '#ffffff', 0.55);
      for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + 0.4, sx = m.head[0] + Math.cos(a) * 10, sy = m.head[1] - 7 + Math.sin(a) * 3; g.save(); g.translate(sx, sy); g.rotate(a); rlaPoly(g, [[0, -2.6], [0.8, -0.8], [2.6, 0], [0.8, 0.8], [0, 2.6], [-0.8, 0.8], [-2.6, 0], [-0.8, -0.8]], '#fff0a0', 'rgba(60,40,0,0.7)', 0.5); g.restore(); }
      rlaSparks(g, 50, 86, 16, 14, '#d8e0ff', R);
    },
    oilskins(g, R) {
      rlaSky(g, '#100a26', '#2a1c52', '#46306e', 80); rlaSea(g, 80, '#241a44', '#0a0818', R, 'rgba(230,220,255,0.35)');
      // the rain, hard and slanting
      g.strokeStyle = 'rgba(200,200,255,0.35)'; g.lineWidth = 0.6; g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = R() * 110, y = R() * 100; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 8); g.stroke(); }
      rlaPoly(g, [[0, 100], [0, 90], [30, 86], [70, 87], [100, 91], [100, 100]], rlaLin(g, 0, 86, 0, 100, ['#3a3048', '#16121c']), 'rgba(0,0,0,0.6)');
      // the sheen of the oilskins over him: they turn whatever comes
      rlaGlow(g, 50, 52, 40, '#ffd860', 0.35);
      rlaMan(g, { x: 50, y: 96, s: 1.3, coat: '#e8c030', legs: '#d8b02a', boots: '#1a1410', skin: '#e0b08a', hat: 'sou', hatc: '#f0c838', face: 1, pose: 'stand', buttons: '#5a4010', long: 1 });
      g.strokeStyle = 'rgba(255,250,210,0.7)'; g.lineWidth = 0.9; for (const [x0, y0, x1, y1] of [[43, 30, 44, 50], [58, 34, 57, 52], [46, 58, 47, 70]]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 1.4, (y0 + y1) / 2, x1, y1); g.stroke(); }
      // drops beading and bouncing off him, and the shot glancing away
      for (const [x, y] of [[36, 24], [62, 22], [34, 40], [68, 38], [32, 58], [70, 60]]) { g.strokeStyle = 'rgba(220,230,255,0.75)'; g.lineWidth = 0.6; g.beginPath(); g.arc(x, y + 2, 2.6, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); rlaEll(g, x - 2, y - 1, 0.7, 0.9, '#e8f0ff', false); rlaEll(g, x + 2, y - 1.4, 0.6, 0.8, '#e8f0ff', false); }
      for (const [x, y, a] of [[20, 44, -0.5], [80, 50, 3.6]]) { rlaGlow(g, x + 6 * Math.cos(a), y + 6 * Math.sin(a), 7, '#ffe8a0', 0.9); rlaEll(g, x, y, 1.8, 1.8, '#5a5a62', 'rgba(8,6,10,0.8)', 0.6); g.strokeStyle = 'rgba(255,240,200,0.6)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 10 * Math.cos(a), y - 10 * Math.sin(a)); g.stroke(); }
      rlaSparks(g, 26, 40, 6, 7, '#ffe8a0', R); rlaSparks(g, 74, 46, 6, 7, '#ffe8a0', R);
    },
    squall(g, R) {
      rlaSky(g, '#0c0a1e', '#22183e', '#3a2a5a', 82); rlaSea(g, 82, '#1e1838', '#0a0814', R, 'rgba(220,220,255,0.45)');
      // the squall cloud, low and black, its rain driving in a slant
      for (let i = 0; i < 14; i++) { const x = 40 + R() * 70, y = 4 + R() * 20, r = 10 + R() * 12; g.fillStyle = rlaRad(g, x, y, 0, r, ['rgba(30,26,50,0.95)', 'rgba(30,26,50,0)']); g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }
      g.save(); g.globalAlpha = 0.5; g.fillStyle = rlaLin(g, 100, 20, 40, 90, ['rgba(120,110,170,0.7)', 'rgba(120,110,170,0)']); g.beginPath(); g.moveTo(104, 20); g.lineTo(60, 20); g.lineTo(20, 90); g.lineTo(104, 90); g.closePath(); g.fill(); g.restore();
      g.strokeStyle = 'rgba(200,200,255,0.4)'; g.lineWidth = 0.6; g.lineCap = 'round'; for (let i = 0; i < 60; i++) { const x = 30 + R() * 80, y = 20 + R() * 70; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7, y + 9); g.stroke(); }
      // the wind, curling streams flung out to the left
      const stream = (y, x0, len, curl, w, a) => { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(220,210,255,' + a + ')'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.bezierCurveTo(x0 - len * 0.3, y - 6, x0 - len * 0.6, y + 6, x0 - len, y); if (curl) g.arc(x0 - len, y - curl, curl, Math.PI * 0.5, Math.PI * 2.1, false); g.stroke(); g.restore(); };
      stream(30, 104, 60, 5, 2, 0.6); stream(52, 104, 70, 6, 2.4, 0.7); stream(72, 104, 54, 4, 1.6, 0.55); stream(42, 80, 40, 0, 1.2, 0.45);
      // the birds caught in it, tumbled backwards, feathers torn off
      g.save(); g.translate(30, 42); g.rotate(2.6); rlaGull(g, 0, 0, 0.9, false, 0.2); g.restore();
      g.save(); g.translate(64, 64); g.rotate(-0.7); rlaGull(g, 0, 0, 0.62, true, 1.2); g.restore();
      g.save(); g.translate(18, 70); g.rotate(1.4); rlaPuffin(g, 0, 0, 0.6, true, 0.2); g.restore();
      for (let i = 0; i < 6; i++) rlaEll(g, 10 + R() * 60, 20 + R() * 60, 1.8, 0.6, '#e8e4f0', 'rgba(8,6,10,0.4)', 0.4, R() * 3);
      rlaZig(g, [78, 14], [90, 40], 0.8, R);
      rlaSparks(g, 30, 42, 12, 10, '#ffffff', R);
    },
    breakwater(g, R) {
      rlaSky(g, '#2a1e1c', '#6a4a38', '#d0904e', 56); rlaSea(g, 56, '#4a3a30', '#22180e', R, 'rgba(255,200,140,0.35)');
      // the wall, end on and running away to the left: dressed stone in courses, timber baulks on its top
      rlaPoly(g, [[-2, 92], [-2, 40], [62, 44], [62, 92]], rlaLin(g, 0, 40, 0, 92, ['#c0a888', '#8a7660', '#4a3e32']), null, 1.2);
      g.strokeStyle = 'rgba(40,28,18,0.55)'; g.lineWidth = 0.8; for (let r = 0; r < 5; r++) { const y0 = 50 + r * 9; g.beginPath(); g.moveTo(-2, y0 - 0.5); g.lineTo(62, y0 + 0.5); g.stroke(); for (let c = 0; c < 5; c++) { const x = 4 + c * 13 + (r % 2) * 6.5; g.beginPath(); g.moveTo(x, y0 - 9); g.lineTo(x, y0); g.stroke(); } }
      rlaPoly(g, [[62, 92], [62, 44], [86, 52], [86, 94]], rlaLin(g, 62, 0, 86, 0, ['#9a8670', '#5a4a3a']), null, 1.2);
      g.strokeStyle = 'rgba(30,20,12,0.5)'; for (let r = 0; r < 5; r++) { g.beginPath(); g.moveTo(62, 50 + r * 9); g.lineTo(86, 57 + r * 8); g.stroke(); }
      rlaPoly(g, [[-2, 40], [-2, 34], [62, 38], [88, 46], [86, 52], [62, 44]], rlaLin(g, 0, 34, 0, 52, ['#a07850', '#6a4a2a']), null, 1.1);
      g.strokeStyle = 'rgba(40,24,10,0.6)'; g.lineWidth = 0.6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 12, 36 + i * 0.4); g.lineTo(i * 12 + 6, 37 + i * 0.4); g.stroke(); }
      for (const x of [8, 26, 44]) { rlaPoly(g, [[x - 2.2, 96], [x - 2.2, 30], [x + 2.2, 30.4], [x + 2.2, 96]], rlaLit(g, x - 2.2, 30, x + 2.2, 96, '#7a5432', 0.4), null, 0.9); g.fillStyle = '#2a2a30'; g.fillRect(x - 2.4, 50, 4.8, 1.6); g.fillRect(x - 2.4, 70, 4.8, 1.6); }
      // a lamp on its end, and the sea breaking on it
      rlaLimb(g, [[80, 48], [80, 30]], 1.4, '#3a2a1a'); rlaGlow(g, 80, 28, 16, '#ffb040', 0.9); rlaPoly(g, [[78, 26], [82, 26], [82.6, 31], [77.4, 31]], rlaRad(g, 80, 28, 0, 4, ['#fff4c0', '#ffa030']), '#1a1410', 0.7);
      g.fillStyle = rlaLin(g, 0, 80, 0, 100, ['#3a4048', '#161a20']); g.beginPath(); g.moveTo(84, 100); g.lineTo(84, 88); g.quadraticCurveTo(94, 82, 102, 86); g.lineTo(102, 100); g.closePath(); g.fill();
      for (let i = 0; i < 9; i++) rlaPuff(g, 88 + R() * 12, 62 + R() * 26, 4 + R() * 5, 'rgba(240,236,226,0.7)');
      g.strokeStyle = 'rgba(255,250,240,0.8)'; g.lineWidth = 0.8; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = -2.4 + R() * 1.2, x = 88, y = 76; g.beginPath(); g.moveTo(x + Math.cos(a) * 4, y + Math.sin(a) * 4); g.lineTo(x + Math.cos(a) * (12 + R() * 10), y + Math.sin(a) * (12 + R() * 10)); g.stroke(); }
      rlaBank(g, 94, '#3a3230', R);
    },
    seamine(g, R) {
      rlaSky(g, '#2a1e1c', '#6a4a38', '#d0904e', 54); rlaSea(g, 54, '#4a3a30', '#22180e', R, 'rgba(255,200,140,0.35)');
      rlaBank(g, 66, '#4a4036', R);
      const x = 50, y = 64, r = 24;
      rlaGlow(g, x, y - 6, 44, '#ff7a30', 0.3);
      // its horns, then the iron ball, its seam of rivets, rust running down it
      const horn = (a, l) => { const ca = Math.cos(a), sa = Math.sin(a), bx = x + ca * r * 0.9, by = y + sa * r * 0.9, tx = x + ca * (r + l), ty = y + sa * (r + l); rlaLimb(g, [[bx, by], [tx, ty]], 4.4, '#4a4a52'); rlaEll(g, tx, ty, 3, 3, rlaRad(g, tx - 1, ty - 1, 0, 3.4, ['#f0d090', '#a87a30', '#4a3010']), 'rgba(8,6,10,0.8)', 0.8); };
      for (const a of [-2.6, -1.95, -1.2, -0.5]) horn(a, 9);
      rlaEll(g, x, y, r, r, rlaRad(g, x - r * 0.4, y - r * 0.45, 0, r * 1.3, ['#8a8a94', '#3a3a44', '#101016']), null, 1.4);
      g.strokeStyle = 'rgba(150,70,30,0.55)'; g.lineWidth = 1.4; for (let i = 0; i < 6; i++) { const rx = x - 16 + i * 6.4 + R() * 2; g.beginPath(); g.moveTo(rx, y - 6 + R() * 4); g.quadraticCurveTo(rx + 1, y + 6, rx - 0.5, y + 14 + R() * 6); g.stroke(); }
      g.strokeStyle = 'rgba(10,10,14,0.7)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y - 6, r * 0.98, r * 0.28, 0, 0, Math.PI); g.stroke();
      g.fillStyle = '#b8b8c0'; for (let i = 0; i < 9; i++) { const a = 0.15 + i / 8 * (Math.PI - 0.3); g.beginPath(); g.arc(x + Math.cos(a) * r * 0.96, y - 6 + Math.sin(a) * r * 0.27, 0.8, 0, 6.2832); g.fill(); }
      horn(-1.57, 11); horn(-0.95, 6); horn(-2.2, 6);
      rlaEll(g, x - 9, y - 12, 4, 2.2, 'rgba(255,240,210,0.45)', false, 0, -0.6);
      // the rocks and shingle it is bedded in, over its lower half
      for (let i = 0; i < 9; i++) { const sx = 6 + i * 11 + (R() - 0.5) * 4, sy = 80 + R() * 6, w = 8 + R() * 8; rlaPoly(g, [[sx - w, sy + 12], [sx - w * 0.8, sy - 2], [sx - w * 0.1, sy - 6 - R() * 4], [sx + w * 0.7, sy - 3], [sx + w, sy + 12]], rlaLit(g, sx - w, sy - 8, sx + w, sy + 12, i % 2 ? '#5a5048' : '#4a4038', 0.4), null, 1); }
      rlaBank(g, 92, '#3a322e', R);
      for (let i = 0; i < 14; i++) rlaEll(g, R() * 100, 80 + R() * 18, 1.4, 1, '#8a7e70', 'rgba(8,6,10,0.5)', 0.4);
      // the chain it came ashore on
      for (let i = 0; i < 6; i++) rlaEll(g, 78 + i * 3.6, 74 + i * 2.2, 2.2, 1.3, false, '#2a2a30', 1.2, 0.6 + (i % 2) * 0.9);
    },
  });

  // ---------- models ----------
  RL3_MODELS.sandhoppers = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), sh = W(0xc8b498), dk = W(0x8a7458);
    for (const [z, y, r] of [[-0.17, 0.07, 0.045], [-0.11, 0.1, 0.065], [-0.03, 0.12, 0.075], [0.05, 0.12, 0.075], [0.12, 0.1, 0.065]]) rlAdd(b, gSph(r, 7), sh, [0, y, z], null, [0.9, 1, 0.8]);
    rlAdd(b, gSph(0.055, 7), sh, [0, 0.08, 0.18]);
    for (const sx of [-1, 1]) { rlAdd(b, gSph(0.022, 5), W(0x101010), [sx * 0.035, 0.1, 0.21]); const a = rlAdd(b, gCyl(0.008, 0.012, 0.2, 4), dk, [sx * 0.03, 0.16, 0.27], [0.9, 0, -sx * 0.3]); a.name = sx < 0 ? 'feelL' : 'feelR'; }
    for (const [n, z] of [['legL', 0.06], ['legR', -0.07]]) { const l = rlGrp(b, [0, 0.07, z], n); rlAdd(l, gBox(0.17, 0.07, 0.025), dk, [0, -0.04, 0]); }
    rlAdd(b, gBox(0.09, 0.025, 0.08), W(TR), [0, 0.195, 0.0]);
    return g;
  };
  RL3_MODELS.lampboy = TR => rlPerson({ s: 0.74, bighead: 1.15, coat: 0x3a5a78, sleeve: 0x3a5a78, trou: 0x5a4a3a, skin: 0xe0b08a, trim: 0x3a2818,
    hat: (h, s) => { rlAdd(h, gCyl(0.15 * s, 0.155 * s, 0.09 * s, 8), W(TR), [0, 0.1 * s, 0]); rlAdd(h, gBox(0.2 * s, 0.025 * s, 0.12 * s), W(TR), [0, 0.07 * s, 0.13 * s]); },
    extra: (b, s) => { rlAdd(b, gSph(0.08 * s, 6), W(0x8a6a42), [0.2 * s, 0.46 * s, 0.08 * s], null, [1, 1.1, 0.8]); rlAdd(b, gBox(0.32 * s, 0.06 * s, 0.05 * s), W(0xc8a040), [0, 0.9 * s, 0.13 * s]); const l = rlLantern(b, [-0.22 * s, 0.4 * s, 0.06 * s], 0.75, 0xffd070, 'lamp'); l.userData.swing = 1; },
    right: (a, s) => { a.rotation.x = -0.4; const sl = rlGrp(a, [0, -0.4 * s, 0.02], 'sling'); rlAdd(sl, gCyl(0.008, 0.008, 0.3, 4), W(0xc8a878), [0, -0.15, 0]); rlAdd(sl, gSph(0.045, 6), W(0x6a4428), [0, -0.3, 0], null, [1, 0.7, 1]); rlAdd(sl, gSph(0.03, 5), W(0xb0aca8), [0, -0.27, 0]); } });
  RL3_MODELS.tern = TR => {
    const s = 0.74, g = rlBird({ s, col: 0xf4f4f0, wing: 0xc8ccd6, tip: 0x3a3c46, head: 0xf4f4f0, tail: 0xf0f0ec, bk: 0xe0401c, beak: 1.25, span: 1.2 }), b = g.getObjectByName('body');
    rlAdd(b, gSph(0.128 * s, 7), W(0x121216), [0, 0.13 * s, 0.28 * s], null, [1.02, 0.75, 1.15]);
    for (const sx of [-1, 1]) rlAdd(b, gCone(0.025, 0.3, 4), W(0xf0f0ec), [sx * 0.06, 0.01, -0.42], [-Math.PI / 2, sx * 0.3, 0], [1, 1, 0.4]);
    rlAdd(b, gTor(0.12, 0.02, 10), W(TR), [0, 0, 0.12]);
    return g;
  };
  RL3_MODELS.cocklers = TR => rlPerson({ s: 0.92, coat: 0x5a6a5a, sleeve: 0x5a6a5a, trou: 0x3a3a40, boot: 0x141210, skin: 0xd8a078, trim: 0x2a1a10,
    hat: (h, s) => { rlAdd(h, gSph(0.158 * s, 7), W(TR), [0, 0.05 * s, -0.01], null, [1, 0.8, 1]); rlAdd(h, gSph(0.05 * s, 5), W(TR), [0, 0.18 * s, -0.02]); },
    extra: (b, s) => { for (const sx of [-1, 1]) rlAdd(b, gBox(0.17 * s, 0.22 * s, 0.2 * s), W(0x141210), [sx * 0.11 * s, 0.2 * s, 0.01]); rlAdd(b, gBox(0.46 * s, 0.05 * s, 0.29 * s), W(0x8a6a3a), [0, 0.92 * s, 0]); },
    left: (a, s) => { a.rotation.x = -0.35; const k = rlGrp(a, [0, -0.44 * s, 0.08]); rlAdd(k, gCyl(0.15, 0.11, 0.14, 8), W(0xa8804a), [0, -0.06, 0]); for (let i = 0; i < 5; i++) rlAdd(k, gSph(0.04, 5), W(0xe8d8b8), [Math.cos(i * 1.3) * 0.08, 0.02, Math.sin(i * 1.3) * 0.08], null, [1, 0.6, 1]); },
    right: (a, s) => { const r = rlGrp(a, [0, -0.4 * s, 0.04]); r.rotation.x = -0.95; rlAdd(r, gCyl(0.02, 0.02, 0.62, 5), W(0x8a6a42), [0, -0.3, 0]); rlAdd(r, gBox(0.26, 0.04, 0.04), W(0x5a5a62), [0, -0.6, 0]); for (let i = 0; i < 5; i++) rlAdd(r, gBox(0.015, 0.015, 0.09), W(0x7a7a84), [-0.1 + i * 0.05, -0.62, 0.05]); } });
  RL3_MODELS.seaurchin = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), sp = rlGrp(b, [0, 0.34, 0], 'spines'), m1 = W(0x5a1e50), m2 = W(0xb05aa0), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
    rlAdd(sp, gSph(0.32, 10), W(0x8a2e7a), [0, 0, 0], null, [1, 0.86, 1]);
    for (let i = 0; i < 44; i++) { const yy = 1 - (i + 0.5) / 44 * 1.72, rr = Math.sqrt(1 - yy * yy), a = i * 2.39996; d.set(Math.cos(a) * rr, yy, Math.sin(a) * rr); const m = rlAdd(sp, gCone(0.03, 0.24, 4), i % 3 ? m1 : m2, [d.x * 0.4, d.y * 0.36, d.z * 0.4]); m.quaternion.setFromUnitVectors(up, d); }
    rlAdd(g, gTor(0.56, 0.04, 20), W(TR), [0, 0.04, 0], [Math.PI / 2, 0, 0]);
    g.userData.noring = 1;
    return g;
  };
  RL3_MODELS.goose = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), wh = W(0xf0ece4), gr = W(0xc8c4bc), or = W(0xf08a28);
    rlAdd(b, gSph(0.24, 9), wh, [0, 0.42, -0.04], null, [0.85, 0.75, 1.25]);
    rlAdd(b, gCone(0.12, 0.26, 6), gr, [0, 0.52, -0.36], [-Math.PI / 2 - 0.5, 0, 0], [1, 1, 0.55]);
    const nk = rlGrp(b, [0, 0.5, 0.18], 'neck'); nk.rotation.x = 0.35;
    rlAdd(nk, gCyl(0.06, 0.085, 0.38, 7), wh, [0, 0.18, 0]); rlAdd(nk, gTor(0.075, 0.025, 10), W(TR), [0, 0.06, 0], [Math.PI / 2, 0, 0]);
    const hd = rlGrp(nk, [0, 0.4, 0.02], 'head'); hd.rotation.x = -0.35;
    rlAdd(hd, gSph(0.085, 8), wh, [0, 0, 0], null, [0.9, 0.9, 1.15]);
    rlAdd(hd, gCone(0.042, 0.16, 6), or, [0, 0.0, 0.15], [Math.PI / 2 - 0.15, 0, 0]); rlAdd(hd, gCone(0.03, 0.12, 5), W(0xd0701c), [0, -0.045, 0.13], [Math.PI / 2 + 0.35, 0, 0]); rlAdd(hd, gSph(0.03, 5), or, [0, 0.04, 0.08]);
    for (const sx of [-1, 1]) rlAdd(hd, gSph(0.018, 4), W(0x101010), [sx * 0.065, 0.025, 0.04]);
    for (const sx of [-1, 1]) { const w = rlGrp(b, [sx * 0.18, 0.5, 0.04], sx < 0 ? 'wl' : 'wr'); rlAdd(w, gBox(0.06, 0.16, 0.44), gr, [sx * 0.02, -0.02, -0.12], [0.15, 0, 0]); }
    for (const sx of [-1, 1]) { const l = rlGrp(b, [sx * 0.08, 0.26, 0], sx < 0 ? 'legL' : 'legR'); rlAdd(l, gCyl(0.025, 0.025, 0.24, 5), or, [0, -0.12, 0]); rlAdd(l, gBox(0.11, 0.02, 0.13), or, [0, -0.25, 0.04]); }
    return rlWrap(g, 0.92);
  };
  RL3_MODELS.oystercatchers = TR => {
    const s = 0.62, g = rlBird({ s, col: 0x141416, wing: 0x18181c, head: 0x141416, tail: 0x18181c, bk: 0xf0501a, beak: 2.0, span: 1.15 }), b = g.getObjectByName('body'), wht = W(0xf4f2ee);
    rlAdd(b, gSph(0.2 * s, 7), wht, [0, -0.06 * s, 0.02 * s], null, [0.75, 0.55, 1.3]);
    for (const n of ['wingL', 'wingR']) { const sx = n === 'wingL' ? -1 : 1; rlAdd(g.getObjectByName(n), gBox(0.42 * s, 0.04 * s, 0.07 * s), wht, [sx * 0.3 * s, 0, 0.0]); }
    for (const sx of [-1, 1]) { rlAdd(b, gSph(0.028 * s, 5), W(0xe83a2a, { em: 0x400000 }), [sx * 0.085 * s, 0.13 * s, 0.35 * s]); rlAdd(b, gCyl(0.012, 0.012, 0.18, 4), W(0xe89a9a), [sx * 0.04, -0.08, -0.2], [-Math.PI / 2 + 0.3, 0, 0]); }
    rlAdd(b, gTor(0.11, 0.02, 10), W(TR), [0, 0, 0.12]);
    return g;
  };
  RL3_MODELS.shrimper = TR => rlPerson({ coat: 0x4a5a6a, sleeve: 0x4a5a6a, trou: 0x2a2a2e, boot: 0x1a1a1e, skin: 0xd8a078, trim: TR,
    hat: (h, s) => { rlAdd(h, gSph(0.165 * s, 8), W(0xd8b030), [0, 0.04 * s, -0.01], null, [1, 0.75, 1]); rlAdd(h, gCyl(0.25 * s, 0.29 * s, 0.03 * s, 10), W(0xd8b030), [0, 0.02 * s, -0.03 * s], [-0.2, 0, 0]); },
    left: a => { a.rotation.x = -1.0; }, right: a => { a.rotation.x = -1.0; },
    extra: (b, s) => {
      for (const sx of [-1, 1]) rlAdd(b, gBox(0.17 * s, 0.32 * s, 0.2 * s), W(0x22262a), [sx * 0.11 * s, 0.22 * s, 0.01]);
      const n = rlGrp(b, [0, 0, 0], 'net'); rlAdd(n, gCyl(0.025, 0.025, 0.78, 5), W(0x8a6a42), [0, 0.38, 0.56], [-0.73, 0, 0]); rlAdd(n, gBox(0.8, 0.06, 0.06), W(0x6a4a2a), [0, 0.07, 0.82]);
      rlAdd(n, gCone(0.4, 0.36, 8), rlNetMat(), [0, 0.18, 0.64], [-Math.PI / 2, 0, 0], [1, 1, 0.3]); for (const x of [-0.12, 0.08]) rlAdd(n, gSph(0.035, 5), W(0xe8a898), [x, 0.12, 0.64]);
    } });
  RL3_MODELS.lurcher = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), fur = W(0x82807a), dk = W(0x46443e);
    rlAdd(b, gSph(0.17, 8), fur, [0, 0.5, 0.16], null, [0.72, 1.0, 1.2]); rlAdd(b, gSph(0.12, 7), fur, [0, 0.55, -0.1], null, [0.72, 0.75, 1.4]); rlAdd(b, gSph(0.14, 8), fur, [0, 0.55, -0.3], null, [0.8, 0.9, 1.1]);
    rlAdd(b, gCyl(0.055, 0.075, 0.26, 6), fur, [0, 0.68, 0.36], [0.7, 0, 0]); rlAdd(b, gTor(0.07, 0.022, 10), W(TR), [0, 0.66, 0.34], [-0.87, 0, 0]);
    const hd = rlGrp(b, [0, 0.8, 0.45], 'head'); rlAdd(hd, gSph(0.085, 7), fur, [0, 0, 0], null, [0.8, 0.8, 1.15]); rlAdd(hd, gCone(0.055, 0.24, 6), fur, [0, -0.025, 0.17], [Math.PI / 2, 0, 0]); rlAdd(hd, gSph(0.025, 5), W(0x141010), [0, -0.025, 0.29]);
    for (const sx of [-1, 1]) { rlAdd(hd, gCone(0.035, 0.09, 4), dk, [sx * 0.055, 0.045, -0.07], [-2.4, 0, sx * 0.6], [1, 1, 0.5]); rlAdd(hd, gSph(0.017, 4), W(0xffc040, { em: 0x603000 }), [sx * 0.045, 0.025, 0.07]); }
    for (const [n, z, y] of [['legL', 0.2, 0.42], ['legR', -0.32, 0.46]]) { const l = rlGrp(b, [0, y, z], n); for (const sx of [-1, 1]) { rlAdd(l, gBox(0.055, y, 0.065), fur, [sx * 0.07, -y / 2, 0]); rlAdd(l, gBox(0.065, 0.04, 0.09), dk, [sx * 0.07, -y + 0.02, 0.02]); } }
    const tl = rlGrp(b, [0, 0.58, -0.42], 'tail'); rlAdd(tl, gCyl(0.016, 0.03, 0.44, 5), fur, [0, -0.15, -0.15], [-2.36, 0, 0]);
    return g;
  };
  RL3_MODELS.sapper = TR => rlPerson({ s: 1.06, wide: 1.15, coat: 0x6a4a2a, sleeve: 0x8a6a48, trou: 0x3a3430, boot: 0x1e1a16, skin: 0xd0986c, trim: TR,
    hat: (h, s) => { rlAdd(h, gSph(0.17 * s, 8), W(0x3a2a1a), [0, 0.04 * s, -0.01], null, [1, 0.72, 1.05]); rlAdd(h, gCyl(0.23 * s, 0.23 * s, 0.025 * s, 10), W(0x3a2a1a), [0, 0.02 * s, 0]); rlAdd(h, gCyl(0.025 * s, 0.025 * s, 0.1 * s, 5), W(0xf0e8d0), [0, 0.18 * s, 0.06 * s]); rlFlame(h, [0, 0.23 * s, 0.06 * s], 0.45); rlAdd(h, gBox(0.24 * s, 0.12 * s, 0.1 * s), W(0x4a3020), [0, -0.1 * s, 0.1 * s]); },
    extra: (b, s) => { rlAdd(b, gBox(0.36 * s, 0.5 * s, 0.04 * s), W(0x4a3420), [0, 0.5 * s, 0.15 * s]); rlAdd(b, gBox(0.05 * s, 0.52 * s, 0.29 * s), W(TR), [0, 0.7 * s, 0], [0, 0, 0.7]); },
    right: (a, s) => { a.rotation.x = -0.5; const p = rlGrp(a, [0, -0.38 * s, 0.05]); p.rotation.x = 1.3; rlAdd(p, gCyl(0.03, 0.035, 0.8, 5), W(0x7a5430), [0, 0.3, 0]); const hd = rlGrp(p, [0, 0.68, 0]); rlAdd(hd, gCone(0.045, 0.34, 5), W(0x6a6e78), [0, 0, 0.17], [Math.PI / 2, 0, 0]); rlAdd(hd, gCone(0.04, 0.22, 5), W(0x5a5e68), [0, 0, -0.11], [-Math.PI / 2, 0, 0]); rlAdd(hd, gBox(0.08, 0.08, 0.08), W(0x4a4e58), [0, 0, 0]); } });
  RL3_MODELS.breakwater = TR => {
    const g = new THREE.Group(), r = rlRng(33), st = [0x9a8a74, 0x8a7a66, 0xa89880, 0x7e705e];
    rlAdd(g, gBox(2.0, 0.05, 0.78), W(TR), [0, 0.025, 0]);
    for (let c = 0; c < 3; c++) for (let i = 0; i < 5 + (c % 2 ? -1 : 0); i++) { const x = -0.76 + i * 0.38 + (c % 2 ? 0.19 : 0), w = 0.36 - r() * 0.03; rlAdd(g, gBox(w, 0.22, 0.48 - c * 0.04), W(st[(i + c * 2) % 4]), [x, 0.16 + c * 0.22, (r() - 0.5) * 0.03], [0, (r() - 0.5) * 0.06, 0]); }
    for (const sx of [-1, 1]) rlAdd(g, gBox(0.2, 0.22, 0.44), W(st[sx < 0 ? 1 : 2]), [sx * 0.85, 0.38, 0]);
    rlAdd(g, gBox(1.96, 0.1, 0.5), W(0x6a4a2a), [0, 0.76, 0]); rlAdd(g, gBox(1.9, 0.06, 0.16), W(0x7a5832), [0, 0.84, 0.1]);
    for (let i = 0; i < 5; i++) { const x = -0.8 + i * 0.4; for (const z of [0.3, -0.3]) { rlAdd(g, gCyl(0.065, 0.075, 0.96, 6), W(0x6a4a2a), [x, 0.48, z]); rlAdd(g, gCyl(0.078, 0.078, 0.04, 6), W(0x2a2a30), [x, 0.62, z]); } }
    for (let i = 0; i < 5; i++) rlAdd(g, gDod(0.12 + r() * 0.06), W(0x5a524a), [-0.85 + r() * 1.7, 0.05, 0.42 + r() * 0.06], [r() * 3, r() * 3, 0], [1, 0.6, 1]);
    return g;
  };
  RL3_MODELS.seamine = TR => {
    const g = new THREE.Group(), r = rlRng(17), iron = W(0x3a3a44), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
    rlAdd(g, gCyl(0.6, 0.6, 0.06, 16), W(TR), [0, 0.03, 0]);
    const b = rlGrp(g, [0, 0.12, 0], 'body');
    rlAdd(b, gSph(0.36, 12), iron, [0, 0, 0]); rlAdd(b, gTor(0.36, 0.022, 18), W(0x24242c), [0, 0.04, 0], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 7; i++) { const yy = i === 0 ? 1 : 0.5, a = i * 1.047 + 0.3, rr = Math.sqrt(1 - yy * yy); d.set(Math.cos(a) * rr, yy, Math.sin(a) * rr); const h = rlGrp(b, [d.x * 0.34, d.y * 0.34, d.z * 0.34]); h.quaternion.setFromUnitVectors(up, d); rlAdd(h, gCyl(0.035, 0.05, 0.16, 6), W(0x4a4a52), [0, 0.07, 0]); rlAdd(h, gSph(0.045, 6), W(0xb08a40, { em: 0x2a1800 }), [0, 0.16, 0]); }
    for (let i = 0; i < 4; i++) rlAdd(b, gBox(0.03, 0.18, 0.01), W(0x8a4a24), [Math.cos(i * 1.4 + 0.5) * 0.3, -0.02, 0.2 + i * 0.02], [0, i * 0.3, 0]);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + r() * 0.3, k = 0.14 + r() * 0.08; rlAdd(g, gDod(1), W(i % 2 ? 0x5a5048 : 0x4a4038), [Math.cos(a) * 0.42, 0.06, Math.sin(a) * 0.42], [r() * 3, r() * 3, 0], [k, k * 0.75, k]); }
    for (let i = 0; i < 4; i++) rlAdd(g, gTor(0.05, 0.015, 6), W(0x2a2a30), [0.38 + i * 0.08, 0.05, -0.26 - i * 0.05], [i % 2 ? Math.PI / 2 : 0.3, 0.6, 0]);
    return g;
  };

  // ---------- motions ----------
  // the hoppers go in leaps, tipping nose-up at the top of each
  RL3_ANIM.sandhoppers = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.body) { const j = walk ? Math.abs(Math.sin(H.ph * 0.6)) : hit ? pulse * 0.6 : 0; P.body.position.y = j * 0.22; P.body.rotation.x = walk ? -Math.cos(H.ph * 0.6) * Math.sign(Math.sin(H.ph * 0.6)) * 0.35 : -j * 0.4; } if (P.feelL) { P.feelL.rotation.x = P.feelR.rotation.x = 0.9 + Math.sin(t * 11 + H.ph) * 0.2; } };
  // the sling goes round on its cord while he throws
  RL3_ANIM.lampboy = (u, H, x, y, t, dt, walk, hit, pulse) => { const S = H.P.sling; if (S) { S.rotation.z = hit ? 1.3 : 0.1; S.rotation.y = hit ? t * 22 : 0; } };
  // the urchin rolls itself along on its spines
  RL3_ANIM.seaurchin = (u, H, x, y, t, dt, walk, hit, pulse) => { const S = H.P.spines; if (S) { H.roll = ((H.roll || 0) + (walk ? dt * 1.6 : 0)) % 6.2832; S.rotation.x = H.roll; S.scale.setScalar(1 + pulse * 0.08); } if (H.P.body) H.P.body.position.y = 0; };
  // the goose: its neck shoots out at each bite, its wings go up when it strikes, and stay half up once it is hurt
  RL3_ANIM.goose = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P, sp = hit ? 0.5 + pulse * 0.6 : u.hp < u.max ? 0.3 + Math.sin(t * 6 + H.ph) * 0.08 : 0.05; if (P.wl) { P.wl.rotation.z = -sp; P.wr.rotation.z = sp; } if (P.neck) P.neck.rotation.x = 0.35 + (hit ? pulse * 0.75 : walk ? 0.3 : Math.sin(t * 1.5 + H.ph) * 0.06); };
  // the shrimper shoves his net out at each stroke
  RL3_ANIM.shrimper = (u, H, x, y, t, dt, walk, hit, pulse) => { const N = H.P.net; if (N) N.position.z = hit ? pulse * 0.14 : walk ? Math.abs(Math.sin(H.ph)) * 0.04 : 0; };
  // the lurcher gallops: it stretches and gathers, its tail streaming
  RL3_ANIM.lurcher = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.legL && walk) { const a = Math.sin(H.ph * 1.3); P.legL.rotation.x = a * 0.9; P.legR.rotation.x = -a * 0.9; if (P.body) P.body.rotation.x = Math.cos(H.ph * 1.3) * 0.08; } if (P.tail) P.tail.rotation.x = walk ? 0.9 : Math.sin(t * 7 + H.ph) * 0.15; if (P.head) P.head.rotation.x = hit ? pulse * 0.5 : 0; };
  // the mine sits still, only the lead of its horns catching the light now and then
  RL3_ANIM.seamine = (u, H, x, y, t, dt, walk, hit, pulse) => { const B = H.P.body; if (B) { B.position.y = 0.12; B.rotation.set(0, 0, 0); } };
})();
