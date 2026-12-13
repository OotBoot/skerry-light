'use strict';
// Skerry Clash: the third set (v254), part d: its cards' portraits (into RL_ART, as src/rlart.js paints the others) and
// their 3D models and motions (into RL3_MODELS and RL3_ANIM, as src/rl3d.js builds the others).
(() => {
  const W = rlMat;
  // ---------- painting helpers of this part's own ----------
  // a flintlock pistol, its grip on (x, y), turned a radians (0 points right), k its size
  const pistol = (g, x, y, k, a) => { g.save(); g.translate(x, y); g.rotate(a); rlaLimb(g, [[0, 0], [12 * k, 0]], 2.4 * k, '#4a4650'); rlaLimb(g, [[8 * k, 0], [12 * k, 0]], 2.6 * k, '#3a363e', false); g.fillStyle = '#d0a040'; g.fillRect(3 * k, -1.4 * k, 1.2 * k, 2.8 * k); rlaPoly(g, [[1.5 * k, -1.2 * k], [-1.5 * k, 1 * k], [-3.5 * k, 6.5 * k], [-0.5 * k, 7 * k], [2.5 * k, 1.4 * k]], rlaLin(g, -3 * k, 0, 2 * k, 7 * k, ['#9a6a3a', '#5a3418']), null, 0.8); g.restore(); };
  // a starling in flight facing right, centred on (x, y), turned a radians, span about 26 * s; up lifts the wings
  const starling = (g, x, y, s, a, up) => {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
    rlaPoly(g, [[0, -1], [-3, -10 * up - 2], [-9, -9 * up - 1], [-4, 0]], '#14161e', null, 0.8);
    rlaPoly(g, [[-5.5, -1.2], [-11.5, -2.6], [-11, 2.2], [-5.5, 1.2]], '#16181e', null, 0.7);
    rlaEll(g, 0, 0, 7, 2.7, rlaLin(g, 0, -3, 0, 3, ['#4a5a6a', '#1c2430', '#0c0e14']), null, 0.8);
    rlaEll(g, 6, -0.8, 2.7, 2.4, '#1a2028', null, 0.8);
    rlaPoly(g, [[8.2, -1.5], [12.6, -0.6], [8.2, 0.3]], '#f0c838', null, 0.5);
    rlaPoly(g, [[1, -1], [2, -12 * up - 3], [-4, -11 * up - 2], [-2, 0.5]], rlaLin(g, 0, -14, 0, 0, ['#3a4a5e', '#1a2030', '#0e1018']), null, 0.8);
    g.fillStyle = 'rgba(230,236,255,0.75)'; for (const [px, py] of [[-2, -0.6], [0.5, 0.6], [2.5, -0.4], [-3.5, 0.8], [4, 0.9]]) g.fillRect(px, py, 0.6, 0.6);
    g.fillStyle = '#fff'; g.fillRect(6.7, -1.6, 0.6, 0.6);
    g.restore();
  };
  // a gun-carriage wheel side on, centred on (x, y), r its radius; dk darkens it (the far one)
  const wheel = (g, x, y, r, dk) => { const wd = rlaMix('#8a5a32', '#0a0608', dk || 0), ir = rlaMix('#3a3a42', '#000000', dk || 0); rlaEll(g, x, y, r, r, false, 'rgba(8,6,10,0.8)', 4.2); rlaEll(g, x, y, r, r, false, ir, 2.4); rlaEll(g, x, y, r - 2.2, r - 2.2, false, wd, 2.2); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.2832 + 0.13; rlaLimb(g, [[x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2], [x + Math.cos(a) * (r - 2.6), y + Math.sin(a) * (r - 2.6)]], 1.3, wd); } rlaEll(g, x, y, r * 0.22, r * 0.22, rlaRad(g, x - r * 0.08, y - r * 0.08, 0, r * 0.25, [rlaMix('#8a8a90', '#000000', dk || 0), ir]), null, 0.9); };
  // ---------- portraits ----------
  Object.assign(RL_ART, {
    walrus(g, R) {
      rlaSky(g, '#24304c', '#6a6a88', '#d8a088', 56); rlaSun(g, 82, 50, 4, '#ffc890'); rlaSea(g, 56, '#3a4a62', '#1a2434', R);
      rlaPoly(g, [[2, 58], [8, 54.5], [28, 54], [34, 58]], '#c8d4e4', false);
      // the floe he hauls out on
      rlaPoly(g, [[-2, 100], [-2, 80], [20, 77], [60, 79], [90, 75], [102, 78], [102, 100]], rlaLin(g, 0, 75, 0, 100, ['#f4f8fc', '#b0c4d8', '#5a708a']), 'rgba(10,20,40,0.6)');
      // the bulk of him: chest up to the head, the long back, the rump
      g.beginPath(); g.moveTo(14, 92); g.bezierCurveTo(10, 70, 14, 48, 34, 38); g.bezierCurveTo(54, 28, 80, 36, 92, 58); g.bezierCurveTo(100, 72, 100, 88, 90, 93); g.closePath();
      g.fillStyle = rlaRad(g, 40, 40, 4, 72, ['#e8b8a0', '#b4705a', '#6a382c', '#3a1c16']); g.fill(); g.strokeStyle = 'rgba(20,8,6,0.8)'; g.lineWidth = 1.3; g.stroke();
      // the folds of blubber, the scars
      g.strokeStyle = 'rgba(60,24,18,0.5)'; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.lineWidth = 1.5 - k * 0.2; g.beginPath(); g.arc(34 - k * 2, 60 + k * 2, 18 + k * 5, -1.3, 0.9); g.stroke(); }
      for (let k = 0; k < 6; k++) { const x = 62 + R() * 22, y = 56 + R() * 26; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - 2, x + 8, y); g.stroke(); }
      rlaEll(g, 54, 42, 14, 5, 'rgba(255,226,206,0.25)', false, 0, -0.35);
      g.strokeStyle = 'rgba(255,220,200,0.35)'; g.lineWidth = 0.6; for (let k = 0; k < 4; k++) { const x = 56 + R() * 26, y = 48 + R() * 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 2); g.stroke(); }
      rlaPoly(g, [[84, 90], [98, 86], [104, 96], [88, 97]], '#5a3026', null, 1);
      rlaPoly(g, [[42, 80], [56, 80], [62, 90], [68, 96], [62, 98], [56, 96], [50, 98], [44, 97]], rlaLit(g, 42, 80, 68, 98, '#8a5040'), null, 1.1);
      // the head: small eyes, the great bristled muzzle, the tusks
      rlaEll(g, 30, 50, 15, 13, rlaRad(g, 25, 43, 1, 18, ['#f0c4ac', '#b87660', '#6a3a2c']), null, 1.2);
      for (const [x0, x1] of [[25, 22], [35, 38]]) rlaTube(g, [[x0, 64], [(x0 + x1) / 2 - 0.5, 77], [x1, 91]], 4, 0.6, rlaLin(g, x0 - 3, 64, x0 + 3, 90, ['#fffcf0', '#e8dcc0', '#a89878']), 'rgba(40,30,20,0.8)');
      rlaEll(g, 24.5, 61, 8, 6.6, rlaRad(g, 22, 58, 0, 9, ['#f4d0b8', '#c8907a']), null, 1); rlaEll(g, 35.5, 61, 8, 6.6, rlaRad(g, 33, 58, 0, 9, ['#f4d0b8', '#c08470']), null, 1);
      g.fillStyle = 'rgba(60,30,20,0.8)'; for (let i = 0; i < 16; i++) g.fillRect(19 + (i % 8) * 2.6, 60 + ((i / 8) | 0) * 3 + (i % 2), 0.7, 0.7);
      rlaEll(g, 24, 47, 1.4, 1.2, '#140a08', false); rlaEll(g, 36, 47, 1.4, 1.2, '#140a08', false); g.fillStyle = '#fff'; g.fillRect(23.6, 46.3, 0.5, 0.5); g.fillRect(35.6, 46.3, 0.5, 0.5);
      g.strokeStyle = 'rgba(60,24,18,0.6)'; g.lineWidth = 0.7; g.beginPath(); g.arc(30, 54, 6, 3.6, 5.8); g.stroke();
    },
    freebooter(g, R) {
      rlaSky(g, '#1e2440', '#5a4a6a', '#e88a5a', 60); rlaSun(g, 18, 56, 4, '#ffb070'); rlaSea(g, 60, '#2a3048', '#141824', R, 'rgba(255,190,140,0.3)');
      // his ship off the point, a black flag
      rlaPoly(g, [[66, 60], [69, 57], [86, 57], [89, 60]], '#141018', false); g.fillStyle = '#141018'; g.fillRect(76, 42, 0.9, 15); g.fillRect(81, 46, 0.7, 11); rlaPoly(g, [[77, 43], [84, 47], [77, 53]], '#141018', false); rlaPoly(g, [[76.5, 42], [72, 43], [76.5, 44.5]], '#141018', false);
      // the deck
      g.fillStyle = rlaLin(g, 0, 86, 0, 100, ['#6a4a30', '#2e2014']); g.fillRect(0, 86, 100, 14); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(0, 89 + i * 4); g.lineTo(100, 89 + i * 4); g.stroke(); }
      // the smoke of the last brace
      for (let i = 0; i < 7; i++) rlaPuff(g, 74 + R() * 24, 34 + R() * 22, 5 + R() * 6, 'rgba(220,210,200,0.45)');
      const s = 1.2, H = 60 * s, x = 38, y = 97, ny = y - H * 0.8;
      // the back pistol, under his hand, and its flash
      const bh = [x + H * 0.28, ny + H * 0.14]; pistol(g, bh[0] - 1, bh[1], 1.1, 0.22); const bx = bh[0] + 14, by = bh[1] + 4; rlaGlow(g, bx, by, 12, '#ffb040', 1); rlaPoly(g, [[bx - 2, by - 2.4], [bx + 8, by - 2], [bx + 4, by + 0.6], [bx + 8, by + 4.6], [bx - 2, by + 1.8]], '#ffe8a0', false);
      const m = rlaMan(g, { x, y, s, coat: '#8a2a22', legs: '#2e2a36', skin: '#d0986c', hat: 'tricorn', hatc: '#1a1418', face: 1, pose: 'aim', beard: '#2a1a10', belt: '#2a1a10', buttons: '#e8c060', long: 1 });
      // the chart in his belt, its X
      rlaPoly(g, [[x - 8, y - H * 0.5], [x - 2, y - H * 0.52], [x - 1, y - H * 0.38], [x - 7, y - H * 0.36]], '#e8d8a8', 'rgba(40,30,10,0.7)', 0.7); g.strokeStyle = '#c02a1a'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x - 6, y - H * 0.47); g.lineTo(x - 3.5, y - H * 0.42); g.moveTo(x - 3.5, y - H * 0.47); g.lineTo(x - 6, y - H * 0.42); g.stroke();
      // the front pistol, and its flash
      const fh = m.hand; pistol(g, fh[0] - 1, fh[1], 1.1, -0.18); rlaEll(g, fh[0], fh[1], H * 0.037, H * 0.037, '#d0986c');
      rlaGlow(g, fh[0] + 15, fh[1] - 2.4, 14, '#ffb040', 1); rlaPoly(g, [[fh[0] + 12, fh[1] - 4], [fh[0] + 23, fh[1] - 7], [fh[0] + 18, fh[1] - 2.4], [fh[0] + 24, fh[1] + 1], [fh[0] + 12, fh[1]]], '#fff0c0', false);
    },
    starlings(g, R) {
      rlaSky(g, '#3a3a5e', '#b07a7a', '#f4b880', 82); rlaSun(g, 70, 80, 6, '#ffd8a0'); rlaSea(g, 82, '#5a5068', '#2a2638', R, 'rgba(255,210,160,0.45)');
      // the murmuration: thousands, a ribbon folding over on itself
      g.fillStyle = '#1a1620';
      for (let i = 0; i < 900; i++) { const t = R(), cx = 4 + t * 92, cy = 50 - Math.sin(t * 5.2 + 0.6) * 22 - t * 8, w = 3 + Math.sin(t * Math.PI) * 11 * (1 + 0.5 * Math.sin(t * 13)), d = (R() + R() + R() - 1.5) * w; g.globalAlpha = 0.25 + R() * 0.5; g.fillRect(cx + d * 0.4, cy + d, 0.6 + R() * 0.5, 0.5); }
      g.globalAlpha = 1;
      // eight of them, near and turning as one
      const B = [[22, 70, 1.25, 0.1, 0.6], [44, 62, 1.0, -0.2, 1.1], [68, 70, 1.35, 0.05, 0.3], [86, 56, 0.9, -0.3, 0.9], [34, 84, 1.05, 0.25, 1.0], [58, 86, 0.95, 0.1, 0.5], [80, 84, 0.85, -0.1, 1.2], [12, 56, 0.8, -0.15, 0.8]];
      for (const [x, y, s, a, up] of B) starling(g, x, y, s, a, up);
    },
    icebear(g, R) {
      rlaSky(g, '#1a2648', '#5a6a94', '#f0a070', 62); rlaSun(g, 22, 60, 4, '#ffc890'); rlaSea(g, 62, '#3a4e70', '#16223a', R, 'rgba(255,200,160,0.3)');
      rlaPoly(g, [[60, 64], [66, 60], [90, 60.5], [98, 64]], '#d8e2f0', 'rgba(20,30,60,0.5)', 0.6);
      rlaPoly(g, [[-2, 100], [-2, 84], [24, 80], [54, 83], [80, 80], [102, 84], [102, 100]], rlaLin(g, 0, 80, 0, 100, ['#f4f8fc', '#a8bcd4', '#56708e']), 'rgba(10,20,40,0.6)');
      // the spray of snow he leaves
      for (let i = 0; i < 6; i++) rlaPuff(g, 10 + R() * 22, 74 + R() * 8, 4 + R() * 5, 'rgba(240,246,255,0.6)');
      const fur = (x0, y0, x1, y1, k) => rlaLin(g, x0, y0, x1, y1, [rlaMix('#fff6ea', '#5a6a88', k), rlaMix('#e2e4ea', '#3a4a68', k), rlaMix('#8a9ab4', '#1a2238', k)]);
      // the far legs, in shadow
      rlaTube(g, [[60, 50], [72, 62], [78, 72]], 9, 7, fur(60, 50, 80, 74, 0.45));
      rlaTube(g, [[34, 52], [24, 66], [18, 76]], 10, 7, fur(18, 50, 36, 76, 0.45));
      // the long body, stretched in the leap, the shoulder hump
      rlaEll(g, 46, 48, 27, 13.5, rlaRad(g, 38, 38, 2, 34, ['#fffaf0', '#e4e6ec', '#9aa8bc', '#5a6880']), null, 1.3, -0.12);
      rlaEll(g, 62, 42, 10, 8, rlaRad(g, 58, 37, 1, 12, ['#fffaf0', '#e8eaee', '#a8b4c4']), false, 0, -0.3);
      rlaEll(g, 46, 56, 22, 4, 'rgba(70,90,130,0.3)', false, 0, -0.1);
      rlaEll(g, 19, 48, 3, 2.4, '#e0e4ea', null, 0.8);
      // the near legs: the fore one reaching, claws out; the hind one driving
      rlaTube(g, [[64, 50], [78, 58], [88, 64]], 11, 8, fur(64, 48, 88, 66, 0));
      rlaTube(g, [[30, 50], [18, 60], [6, 64]], 12, 8, fur(6, 48, 30, 66, 0.1));
      for (const [px, py, a] of [[89, 65, 0.4], [79, 73, 0.9], [5, 65, 3.4], [17, 77, 2.6]]) { rlaEll(g, px, py, 4.4, 3, '#dfe2e8', null, 0.9, a); g.strokeStyle = '#141418'; g.lineWidth = 0.9; g.lineCap = 'round'; for (let k = -1; k <= 1; k++) { const ca = a + k * 0.45, cx = px + Math.cos(ca) * 4, cy = py + Math.sin(ca) * 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(ca) * 2.4, cy + Math.sin(ca) * 2.4); g.stroke(); } }
      // the neck and the long head, jaws open
      rlaTube(g, [[62, 44], [72, 42], [79, 42]], 15, 11, fur(62, 34, 80, 50, 0));
      rlaEll(g, 75, 36.5, 2.8, 2.6, '#d8dce4', null, 0.8);
      rlaPoly(g, [[82, 46], [95, 49], [93, 51], [84, 54]], '#3a1418', 'rgba(10,4,6,0.8)', 0.8); rlaPoly(g, [[84, 52], [92, 50], [90, 51.5]], '#c84a4a', false);
      for (const [tx, ty] of [[86, 47.2], [91, 48.6], [85, 52.4]]) rlaPoly(g, [[tx - 0.8, ty], [tx + 0.8, ty], [tx, ty + (ty > 50 ? -1.8 : 1.8)]], '#fffaf0', false);
      rlaEll(g, 80, 41, 8.6, 6.8, rlaRad(g, 77, 37, 1, 10, ['#ffffff', '#e6e8ee', '#a0acc0']), null, 1.1, 0.12);
      rlaPoly(g, [[84, 38.5], [95, 43], [95, 47], [84, 46.5]], rlaLin(g, 84, 38, 94, 48, ['#fffaf0', '#c8ced8']), null, 1);
      rlaEll(g, 95, 45, 1.7, 1.5, '#121216', false); rlaEll(g, 82, 39.5, 1.1, 1, '#121216', false); g.fillStyle = '#fff'; g.fillRect(81.8, 39, 0.4, 0.4);
    },
    fieldgun(g, R) {
      rlaSky(g, '#2a2840', '#7a5a68', '#e8985a', 58); rlaSun(g, 20, 54, 4, '#ffc080'); rlaSea(g, 58, '#3a3448', '#1a1824', R, 'rgba(255,190,140,0.3)');
      rlaBank(g, 82, '#4a4440', R);
      // the smoke of its last shot, and where it burst far off
      rlaGlow(g, 92, 60, 10, '#ff9040', 0.7); for (let i = 0; i < 9; i++) rlaPuff(g, 70 + R() * 30, 20 + R() * 26, 6 + R() * 7, 'rgba(228,216,204,0.5)');
      // the trail down to the ground behind, the far wheel
      rlaPoly(g, [[40, 60], [48, 58], [12, 90], [5, 88]], rlaLit(g, 5, 58, 48, 90, '#7a5030'), null, 1.1); rlaPoly(g, [[4, 86], [12, 88], [11, 92], [3, 90]], '#2a2a30', null, 0.8);
      wheel(g, 52, 68, 16, 0.45);
      rlaPoly(g, [[24, 58], [56, 46], [62, 58], [32, 70]], rlaLit(g, 24, 46, 62, 70, '#8a5a34'), null, 1.1);
      // the bronze barrel on its trunnions, cocked up, the flash at its mouth
      g.save(); g.translate(44, 50); g.rotate(-0.3);
      rlaPoly(g, [[-18, -6], [0, -5.4], [38, -3.6], [39, -4.6], [42, -4.6], [42, 4.6], [39, 4.6], [38, 3.6], [0, 5.4], [-18, 6]], rlaLin(g, 0, -6, 0, 6, ['#fff0b8', '#d8a848', '#8a6020', '#3a2408']), 'rgba(20,12,4,0.85)', 1.2);
      rlaEll(g, -21, 0, 3.4, 3.4, rlaRad(g, -22, -1, 0, 4, ['#f0d080', '#6a4818']), null, 1);
      g.fillStyle = 'rgba(60,36,8,0.55)'; for (const bx of [-12, 2, 24]) g.fillRect(bx, -5.6, 1.6, 11.2);
      rlaEll(g, 42, 0, 1.2, 3.4, '#140c06', false);
      rlaGlow(g, 50, 0, 16, '#ffb040', 1); rlaPoly(g, [[42, -4], [54, -7], [50, -1.5], [58, 1], [49, 2], [53, 7], [42, 4]], '#fff0c0', false);
      g.restore();
      rlaEll(g, 44, 50, 2.4, 2.4, '#3a3a40', null, 0.8);
      wheel(g, 40, 70, 18);
      // shot piled by the wheel
      for (const [x, y] of [[70, 88], [75, 88], [72.5, 84.5]]) rlaEll(g, x, y, 2.6, 2.6, rlaRad(g, x - 0.8, y - 0.8, 0, 3, ['#6a6a74', '#1a1a20']), 'rgba(0,0,0,0.7)', 0.6);
    },
    drownedcaptain(g, R) {
      rlaSky(g, '#0e1a26', '#1e3440', '#3a5a58', 64); rlaStars(g, R, 20, 60); rlaMoon(g, 78, 18, 6);
      rlaSea(g, 64, '#18342f', '#08141a', R, 'rgba(190,255,230,0.25)');
      // his ship's masts, broken off, standing out of the race behind him
      rlaLimb(g, [[16, 66], [20, 18]], 2.6, '#0c161a', false); rlaLimb(g, [[8, 30], [32, 26]], 1.4, '#0c161a', false); rlaPoly(g, [[10, 31], [30, 27.5], [28, 42], [22, 38], [14, 46]], 'rgba(40,60,60,0.8)', false); rlaLimb(g, [[88, 66], [84, 40]], 2, '#0c161a', false);
      g.strokeStyle = 'rgba(12,22,26,0.8)'; g.lineWidth = 0.5; for (const [a, b] of [[[20, 18], [4, 64]], [[20, 18], [36, 64]], [[84, 40], [96, 64]]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      rlaGlow(g, 50, 40, 40, '#5affc8', 0.25);
      rlaMan(g, { x: 50, y: 102, s: 1.32, coat: '#2e4c6a', legs: '#1a2a30', skin: '#8ab8a2', hat: 'tricorn', hatc: '#121c24', item: 'cutlass', face: 1, pose: 'raise', eyes: '#9affd8', ragged: 1, buttons: '#d8c060', long: 1, beard: '#4a6a5a' });
      g.strokeStyle = '#3a7a3a'; g.lineWidth = 1; g.lineCap = 'round'; for (const [wx, wy, l] of [[42, 46, 16], [47, 50, 22], [56, 46, 18], [60, 58, 14], [38, 64, 10], [30, 27, 7], [36, 26, 8]]) { g.beginPath(); g.moveTo(wx, wy); g.quadraticCurveTo(wx - 1.5, wy + l * 0.5, wx + 1, wy + l); g.stroke(); }
      // his tarnished epaulettes
      const H = 79.2, ny = 102 - H * 0.8 + H * 0.05; for (const sx of [-1, 1]) { rlaEll(g, 50 + sx * H * 0.11, ny, 5, 2.2, '#b8a050', null, 0.8); g.strokeStyle = '#8a7a38'; g.lineWidth = 0.6; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(50 + sx * H * 0.11 + k * 1.8, ny + 1.6); g.lineTo(50 + sx * H * 0.11 + k * 1.9, ny + 4.6); g.stroke(); } }
      // the race to his thighs, foaming round him
      g.fillStyle = rlaLin(g, 0, 80, 0, 100, ['rgba(16,44,42,0.9)', 'rgba(6,18,22,1)']); g.fillRect(0, 80, 100, 20);
      rlaEll(g, 50, 81, 22, 3.6, false, 'rgba(210,255,240,0.7)', 1.2); rlaEll(g, 50, 82, 30, 5, false, 'rgba(190,255,230,0.3)', 0.8);
      rlaBubbles(g, R, 14, 30, 72, 28, 76);
    },
    mastram(g, R) {
      rlaSky(g, '#262a44', '#6a5a70', '#e0905a', 58); rlaSun(g, 22, 56, 4, '#ffc080'); rlaSea(g, 58, '#343a50', '#181c28', R);
      rlaBank(g, 86, '#4a4038', R);
      // the wall it's run at: dressed stone, already cracking
      rlaPoly(g, [[84, 100], [84, 18], [104, 18], [104, 100]], rlaLin(g, 84, 0, 100, 0, ['#b8a88c', '#7a6a58', '#4a3e34']), 'rgba(0,0,0,0.6)');
      g.strokeStyle = 'rgba(30,20,14,0.5)'; g.lineWidth = 0.7; for (let r = 0; r < 10; r++) { const y = 18 + r * 8.2; g.beginPath(); g.moveTo(84, y); g.lineTo(104, y); g.stroke(); g.beginPath(); g.moveTo(94 + (r % 2) * 5, y); g.lineTo(94 + (r % 2) * 5, y + 8.2); g.stroke(); }
      g.strokeStyle = '#1a120c'; g.lineWidth = 1; g.beginPath(); g.moveTo(85, 48); g.lineTo(92, 40); g.lineTo(96, 30); g.moveTo(85, 50); g.lineTo(93, 56); g.lineTo(98, 70); g.moveTo(90, 44); g.lineTo(101, 44); g.stroke();
      // the far pair of wreckers
      for (const x of [28, 62]) rlaMan(g, { x, y: 90, s: 0.56, coat: '#2a2622', legs: '#1e1c1a', skin: '#9a7a60', hat: 'knit', hatc: '#3a2a22', face: 1, pose: 'raise', run: 1 });
      // the mast, iron-shod, slung under them
      rlaTube(g, [[-4, 52], [40, 50], [82, 46]], 11, 9, rlaLin(g, 0, 44, 0, 57, ['#e0b880', '#9a7044', '#4a321a']));
      g.strokeStyle = 'rgba(50,30,14,0.45)'; g.lineWidth = 0.6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(2 + i * 14, 49.5 + i * 0.1); g.lineTo(14 + i * 14, 49 - i * 0.2); g.stroke(); }
      for (const bx of [18, 46]) rlaPoly(g, [[bx, 44.5], [bx + 2.4, 44.3], [bx + 2.4, 55.2], [bx, 55.4]], '#2e2e34', false);
      rlaPoly(g, [[74, 40.4], [86, 40], [88, 42], [88, 50], [86, 52], [74, 52]], rlaLin(g, 0, 40, 0, 52, ['#8a8a94', '#3a3a42', '#16161a']), 'rgba(0,0,0,0.8)', 1);
      rlaGlow(g, 88, 46, 14, '#ffd8a0', 0.6); for (let i = 0; i < 5; i++) rlaPuff(g, 82 + R() * 6, 34 + R() * 24, 4 + R() * 4, 'rgba(220,206,180,0.55)'); rlaSparks(g, 87, 46, 10, 12, '#fff0c8', R);
      // the near pair, running it in, and the slings
      for (const [x, y] of [[16, 97], [50, 98]]) { const m = rlaMan(g, { x, y, s: 0.68, coat: x < 30 ? '#4a3a2a' : '#3a4048', legs: '#2a2622', skin: '#c89878', hat: x < 30 ? 'knit' : 'cap', hatc: x < 30 ? '#8a2a2a' : '#2a2a30', face: 1, pose: 'raise', run: 1, belt: '#2a1a10', lean: 0.2 }); rlaLimb(g, [[m.hand[0], m.hand[1]], [m.hand[0] - 1, 53]], 0.9, '#c8b48a'); }
      for (const x of [31, 65]) { g.strokeStyle = 'rgba(200,180,140,0.7)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x - 2, 53.5); g.lineTo(x, 60); g.stroke(); }
    },
    fogkeeper(g, R) {
      g.fillStyle = rlaLin(g, 0, 0, 0, 100, ['#2a323e', '#5a6672', '#7a8690']); g.fillRect(0, 0, 100, 100);
      rlaSea(g, 72, '#3a4450', '#161c24', R, 'rgba(220,240,240,0.25)');
      // his dead light behind: no lamp in it
      rlaPoly(g, [[78, 72], [81, 22], [89, 22], [92, 72]], rlaLin(g, 78, 0, 92, 0, ['#4a525a', '#2a3036']), 'rgba(0,0,0,0.5)'); g.fillStyle = '#1a1e22'; g.fillRect(79, 20, 12, 2); g.fillRect(81, 13, 8, 7); rlaPoly(g, [[80, 13], [85, 8], [90, 13]], '#1a1e22', false);
      rlaMist(g, 66, 20, '#d8e4ea', 0.45, R);
      // fog he has let out already, behind him
      for (let i = 0; i < 12; i++) { const sd = i % 2 ? 1 : -1, t = i / 12; rlaPuff(g, 50 + sd * (12 + t * 30) + (R() - 0.5) * 8, 34 + t * 56, 8 + t * 10, 'rgba(214,226,232,0.5)'); }
      // the long oilskin, the hanging arms
      rlaLimb(g, [[37, 44], [29, 62], [27, 80]], 6.4, '#1e2428'); rlaEll(g, 27, 82, 3, 3.6, '#8a9a94', null, 0.8);
      rlaPoly(g, [[37, 40], [63, 40], [76, 99], [24, 99]], rlaLin(g, 30, 40, 72, 99, ['#4a5862', '#2a3238', '#12161a']), 'rgba(4,6,8,0.85)', 1.3);
      g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.8; for (const [a, b] of [[44, 38], [50, 52], [56, 64]]) { g.beginPath(); g.moveTo(a, 44); g.lineTo(b, 99); g.stroke(); }
      g.fillStyle = '#8a8060'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(51.5, 50 + k * 10, 0.9, 0, 6.2832); g.fill(); }
      rlaLimb(g, [[63, 44], [74, 54], [84, 56]], 6.4, '#2a3238'); g.strokeStyle = '#8a9a94'; g.lineWidth = 1.2; g.lineCap = 'round'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(85, 56); g.lineTo(90, 56 + k * 2.2); g.stroke(); } rlaEll(g, 85, 56, 3, 3, '#8a9a94', null, 0.8);
      // the head: a lantern room, its glass lit cold, pouring fog
      rlaEll(g, 50, 39, 15, 3.6, '#2a2620', null, 1);
      rlaGlow(g, 50, 26, 30, '#c8fff0', 0.8);
      rlaPoly(g, [[39, 37], [39, 15], [61, 15], [61, 37]], rlaRad(g, 48, 24, 0, 16, ['#ffffff', '#c8fff4', '#6aa8a8', '#2a4a50']), 'rgba(4,8,10,0.85)', 1.2);
      g.strokeStyle = '#1a2228'; g.lineWidth = 1.2; for (const x of [44.5, 50, 55.5]) { g.beginPath(); g.moveTo(x, 15); g.lineTo(x, 37); g.stroke(); } g.beginPath(); g.moveTo(39, 26); g.lineTo(61, 26); g.stroke();
      rlaPoly(g, [[37, 15], [50, 6], [63, 15]], rlaLit(g, 37, 6, 63, 15, '#3a5a50'), null, 1); rlaEll(g, 50, 5, 2, 2, '#3a5a50', null, 0.8);
      for (let i = 0; i < 16; i++) { const sd = i % 2 ? 1 : -1, t = (i >> 1) / 8; rlaPuff(g, 50 + sd * (8 + t * 20) + (R() - 0.5) * 5, 24 + t * 34 + (R() - 0.5) * 6, 5 + t * 6, 'rgba(236,246,246,0.55)'); }
    },
    thunderhead(g, R) {
      rlaSky(g, '#14141e', '#3e3650', '#c0785a', 84); rlaSea(g, 84, '#2a2836', '#0e0e16', R, 'rgba(200,210,255,0.3)');
      // rain under it, in curtains
      g.strokeStyle = 'rgba(170,180,210,0.35)'; g.lineWidth = 0.5; for (let i = 0; i < 70; i++) { const x = 10 + R() * 80, y = 58 + R() * 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + 8 + R() * 6); g.stroke(); }
      // its own lightning, down to the race
      rlaZig(g, [34, 60], [24, 88], 1.3, R); rlaZig(g, [62, 60], [74, 90], 1.6, R); rlaZig(g, [62, 70], [52, 82], 0.7, R);
      // the cloud: heaped up, lit along its top from the west, black beneath
      const lumps = [[50, 22, 15], [34, 30, 13], [66, 30, 14], [22, 42, 12], [80, 42, 12], [42, 38, 15], [60, 40, 15], [14, 54, 9], [88, 54, 9], [30, 52, 12], [52, 52, 14], [72, 52, 12]];
      for (const [x, y, r] of lumps) rlaEll(g, x, y, r, r * 0.92, rlaRad(g, x - r * 0.45, y - r * 0.55, 0, r * 1.3, ['#a89cb4', '#4a4658', '#1e1e2a', '#101018']), 'rgba(4,4,8,0.7)', 1);
      rlaPoly(g, [[8, 56], [92, 56], [86, 64], [64, 62], [50, 66], [34, 62], [14, 64]], '#0e0e16', false);
      // a glow in its heart, and the eyes in it
      rlaGlow(g, 50, 46, 26, '#a0b8ff', 0.45);
      for (const [x, a] of [[41, 0.3], [59, -0.3]]) { rlaGlow(g, x, 47, 7, '#e8f0ff', 0.9); rlaEll(g, x, 47, 3.2, 1.3, '#f4f8ff', false, 0, a); }
    },
    oldkeel(g, R) {
      rlaSky(g, '#1c1c2c', '#4e4458', '#b8705a', 58); rlaSea(g, 58, '#2a2e3a', '#10121a', R, 'rgba(255,200,160,0.25)');
      rlaBank(g, 88, '#3a342e', R);
      // the ribs of old hulls standing up off its back, behind all
      for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { const x0 = 50 + sd * (5 + i * 6), y0 = 58; rlaLimb(g, rlaBez([x0, y0], [x0 + sd * 4, y0 - 20], [x0 + sd * (14 + i * 3), y0 - 26 + i * 2], [x0 + sd * (10 + i * 4), y0 - 36 + i * 5], 6), 3.6 - i * 0.4, rlaMix('#6a5038', '#20140c', i * 0.18)); }
      rlaCrab(g, 50, 68, 2.3, '#6a5038', { claw: 1.25, wide: 1, eyes: '#9affc8' });
      // the planking of its shell, a keel down its middle, barnacles
      g.save(); g.beginPath(); g.ellipse(50, 68, 29.9, 19.5, 0, 0, 6.2832); g.clip();
      g.strokeStyle = 'rgba(24,14,8,0.6)'; g.lineWidth = 0.8; for (let k = -3; k <= 4; k++) { g.beginPath(); g.ellipse(50, 98 + k * 4.4, 46, 40, 0, 3.6, 5.82); g.stroke(); }
      g.fillStyle = 'rgba(20,12,6,0.6)'; for (let i = 0; i < 26; i++) g.fillRect(24 + R() * 52, 52 + R() * 30, 0.7, 0.7);
      g.restore();
      rlaLimb(g, [[50, 49], [50, 87]], 3.6, '#3e2c1c');
      for (let i = 0; i < 18; i++) { const x = 26 + R() * 48, y = 70 + R() * 14; rlaEll(g, x, y, 0.9 + R() * 0.8, 0.8, '#d8d4c4', 'rgba(0,0,0,0.5)', 0.4); }
      rlaGlow(g, 50, 74, 18, '#5affc0', 0.15);
    },
    // ---- spells ----
    anchordrop(g, R) {
      rlaSky(g, '#0e0a22', '#2a1e4a', '#4a3a6a', 74); rlaStars(g, R, 40, 74); rlaMoon(g, 82, 16, 5); rlaSea(g, 74, '#2a2248', '#100c22', R, 'rgba(220,200,255,0.3)');
      rlaBank(g, 86, '#3a3444', R);
      // where it will land: a small mark, and its shadow already on it
      rlaEll(g, 50, 92, 16, 3.6, 'rgba(10,6,20,0.6)', false); rlaEll(g, 50, 92, 13, 3, false, 'rgba(255,140,120,0.85)', 1.2); rlaEll(g, 50, 92, 6, 1.4, false, 'rgba(255,190,170,0.9)', 1);
      // the rush of it
      g.strokeStyle = 'rgba(220,210,255,0.45)'; g.lineCap = 'round'; for (let i = 0; i < 14; i++) { const x = 22 + R() * 56, y = R() * 50; g.lineWidth = 0.5 + R() * 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 10 + R() * 16); g.stroke(); }
      // the chain running out above it
      for (let i = 0; i < 6; i++) rlaEll(g, 50, -2 + i * 3.6, i % 2 ? 0.9 : 1.8, 2.2, false, i % 2 ? '#6a6e7a' : '#8a8e9a', 1.3);
      rlaGlow(g, 50, 46, 34, '#b088ff', 0.35);
      rlaAnchor(g, 50, 44, 2.45, 0);
      rlaSparks(g, 50, 82, 10, 10, '#e8d8ff', R);
    },
    drownedtide(g, R) {
      rlaSky(g, '#0c0a20', '#24184a', '#3e2e60', 58); rlaStars(g, R, 30, 56); rlaSea(g, 58, '#1e1a3a', '#0c0a1c', R, 'rgba(200,190,255,0.25)');
      rlaBank(g, 64, '#302a3a', R);
      // the ring of dark water, glowing at its rim
      rlaGlow(g, 50, 76, 46, '#5affc8', 0.35);
      rlaEll(g, 50, 77, 44, 17, rlaRad(g, 50, 77, 2, 44, ['#0a2a2a', '#082020', '#040e12']), 'rgba(120,255,210,0.75)', 1.6);
      rlaEll(g, 50, 77, 38, 14, false, 'rgba(120,255,210,0.3)', 0.8);
      // one after another they come up out of it: the first all the way, the last only a head and hands
      const D = [[36, 68, 0.56, 1.0, 1], [62, 69, 0.58, 0.8, -1], [22, 77, 0.66, 0.55, 1], [80, 77, 0.66, 0.68, -1], [50, 88, 0.82, 0.32, 1]];
      for (const [x, wy, s, rise, f] of D) {
        const H = 60 * s; g.save(); g.beginPath(); g.rect(0, 0, 100, wy); g.clip();
        rlaMan(g, { x, y: wy + (1 - rise) * H * 0.95, s, coat: '#1e3a38', legs: '#1a2a2a', skin: '#7aa494', hat: rise > 0.9 ? 'tricorn' : rise > 0.6 ? 'knit' : 'none', hatc: '#1a2a2a', face: f, pose: 'raise', eyes: '#9affd8', weed: '#2a5a3a', ragged: 1 });
        g.restore();
        rlaEll(g, x, wy, H * 0.2, H * 0.04, false, 'rgba(180,255,230,0.75)', 0.9); rlaEll(g, x, wy + 0.5, H * 0.32, H * 0.06, false, 'rgba(160,255,220,0.35)', 0.7);
      }
      rlaBubbles(g, R, 16, 14, 86, 66, 90, 'rgba(170,255,230,0.6)');
    },
    // ---- buildings ----
    wreckerslights(g, R) {
      rlaSky(g, '#140e10', '#3a2418', '#9a5a2e', 60); rlaSea(g, 60, '#2a1e18', '#0e0a08', R, 'rgba(255,200,140,0.25)');
      // a ship standing in for them, too close already
      rlaPoly(g, [[70, 60], [73, 57], [90, 57], [93, 60]], '#0a0808', false); g.fillStyle = '#0a0808'; g.fillRect(80, 44, 0.9, 13); rlaPoly(g, [[81, 45], [87, 50], [81, 55]], '#0a0808', false);
      rlaBank(g, 80, '#3a302a', R);
      // their light on the water
      g.save(); g.globalCompositeOperation = 'lighter'; for (const [c, x] of [['rgba(255,60,40,0.35)', 34], ['rgba(60,255,120,0.3)', 66]]) { g.fillStyle = c; for (let i = 0; i < 8; i++) { const y = 62 + i * 2.2; g.fillRect(x - 4 + R() * 4 - i * 0.5, y, 4 + i * 1.4, 0.8); } } g.restore();
      // the cairn and the pole, the crossbar
      rlaPoly(g, [[30, 92], [36, 80], [46, 76], [56, 77], [66, 82], [72, 92]], rlaLin(g, 0, 76, 0, 92, ['#8a7a68', '#4a3e34']), 'rgba(0,0,0,0.6)');
      g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.6; for (const [a, b, c2] of [[40, 82, 50], [50, 86, 62], [44, 88, 58]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c2, b + 1); g.stroke(); }
      rlaPoly(g, [[48, 80], [48.5, 10], [51.5, 10], [52, 80]], rlaLit(g, 48, 10, 52, 80, '#5a4028'), null, 1.1);
      rlaLimb(g, [[22, 22], [78, 20]], 2.6, '#4a3420');
      for (const [x, c] of [[24, '#ff4030'], [76, '#40ff80']]) {
        const y = 36; g.strokeStyle = '#140c08'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, 21); g.lineTo(x, y - 6); g.stroke();
        rlaGlow(g, x, y, 30, c, 0.9);
        rlaPoly(g, [[x - 5, y - 5], [x + 5, y - 5], [x + 6, y + 6], [x - 6, y + 6]], rlaRad(g, x, y, 0, 7, ['#ffffff', c, rlaMix(c, '#000000', 0.5)]), '#140c08', 1);
        g.strokeStyle = '#140c08'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x, y + 6); g.moveTo(x - 5.5, y + 0.5); g.lineTo(x + 5.5, y + 0.5); g.stroke();
        rlaPoly(g, [[x - 6.5, y - 5], [x, y - 10], [x + 6.5, y - 5]], '#1a1410', null, 0.8); rlaPoly(g, [[x - 6.5, y + 6], [x + 6.5, y + 6], [x + 5, y + 8], [x - 5, y + 8]], '#1a1410', null, 0.8);
      }
      // walkers far off on the rock, turned toward it
      g.fillStyle = 'rgba(14,10,8,0.85)'; for (const [x, k] of [[8, 1], [88, 0.8]]) { rlaEll(g, x, 74 - 9 * k, 1.6 * k, 1.8 * k, 'rgba(14,10,8,0.85)', false); g.fillRect(x - 1.6 * k, 74 - 7 * k, 3.2 * k, 7 * k); }
    },
    carronade(g, R) {
      rlaSky(g, '#24180f', '#6a4428', '#d08848', 54); rlaSea(g, 54, '#4a3626', '#1e140c', R, 'rgba(255,200,140,0.3)');
      // the rampart it sits on
      rlaPoly(g, [[-2, 100], [-2, 74], [102, 70], [102, 100]], rlaLin(g, 0, 70, 0, 100, ['#9a8a72', '#5a4c3e', '#2a221c']), 'rgba(0,0,0,0.6)');
      g.strokeStyle = 'rgba(30,20,14,0.5)'; g.lineWidth = 0.7; for (let r = 0; r < 3; r++) { const y = 80 + r * 8; g.beginPath(); g.moveTo(0, y - r * 0.2); g.lineTo(100, y - 4); g.stroke(); for (let c = 0; c < 6; c++) { const x = (c + (r % 2) * 0.5) * 18; g.beginPath(); g.moveTo(x, y - x * 0.04); g.lineTo(x, y + 8 - x * 0.04); g.stroke(); } }
      // its grapeshot going out in a fan, and the smoke
      rlaGlow(g, 74, 46, 22, '#ffb050', 0.9); for (let i = 0; i < 6; i++) rlaPuff(g, 72 + R() * 22, 30 + R() * 26, 6 + R() * 6, 'rgba(228,214,196,0.55)');
      for (let i = 0; i < 26; i++) { const a = -0.45 + R() * 0.75, d = 12 + R() * 26; const x = 74 + Math.cos(a) * d, y = 46 + Math.sin(a) * d; rlaEll(g, x, y, 0.9, 0.9, '#1a1a1e', false); g.strokeStyle = 'rgba(255,220,160,0.4)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(a) * 4, y - Math.sin(a) * 4); g.stroke(); }
      // the slide, sloped back to its pivot, and the trucks
      rlaPoly(g, [[10, 70], [16, 66], [66, 56], [68, 60], [20, 74]], rlaLit(g, 10, 56, 68, 74, '#7a5030'), null, 1.1);
      rlaPoly(g, [[14, 72], [20, 74], [22, 80], [12, 80]], '#5a3a20', null, 1); rlaPoly(g, [[58, 60], [66, 58], [64, 72], [58, 72]], '#5a3a20', null, 1);
      rlaEll(g, 18, 80, 3, 3, '#2a2a30', null, 0.8);
      // the short fat gun, and its flash
      g.save(); g.translate(40, 52); g.rotate(-0.2);
      rlaPoly(g, [[-20, -10], [-4, -11], [22, -10], [24, -12], [30, -12], [30, 12], [24, 12], [22, 10], [-4, 11], [-20, 10]], rlaLin(g, 0, -12, 0, 12, ['#8a8a94', '#3a3a44', '#16161c', '#0a0a0e']), 'rgba(0,0,0,0.9)', 1.3);
      rlaEll(g, -22, 0, 5, 7, rlaRad(g, -23, -2, 0, 7, ['#6a6a74', '#1a1a20']), null, 1); rlaEll(g, -27, 0, 2.6, 2.6, '#2a2a30', null, 0.8);
      g.fillStyle = 'rgba(200,190,170,0.25)'; g.fillRect(-14, -10.5, 1.6, 21); g.fillRect(8, -10.5, 1.6, 21);
      rlaEll(g, 30, 0, 2.2, 9.6, '#08080a', 'rgba(0,0,0,0.9)', 1);
      rlaEll(g, 0, 11, 3, 3, '#2a2a30', null, 0.8);
      rlaPoly(g, [[31, -8], [44, -12], [40, -3], [48, 0], [40, 3], [44, 12], [31, 8]], '#ffe8a0', false);
      g.restore();
    },
    stormmast(g, R) {
      rlaSky(g, '#140e14', '#3a2a3a', '#9a6040', 66); rlaSea(g, 66, '#2a2028', '#0e0a0e', R, 'rgba(200,210,255,0.3)');
      rlaBank(g, 84, '#3e342e', R);
      // the stays and shrouds down to bolts in the rock
      g.strokeStyle = 'rgba(30,20,14,0.9)'; g.lineWidth = 0.8; for (const [a, b] of [[[50, 26], [16, 88]], [[50, 26], [84, 88]], [[50, 26], [30, 90]], [[50, 26], [70, 90]], [[50, 14], [6, 86]], [[50, 14], [94, 86]]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      // the topmast, its crosstrees and yard
      rlaPoly(g, [[46.5, 92], [48, 10], [52, 10], [53.5, 92]], rlaLit(g, 46, 10, 54, 92, '#8a6438'), null, 1.2);
      g.fillStyle = '#2a2a30'; for (const y of [40, 60, 78]) g.fillRect(46.8, y, 6.4, 2);
      rlaLimb(g, [[26, 30], [74, 30]], 2.4, '#6a4a2a'); rlaPoly(g, [[40, 25], [60, 25], [60, 28], [40, 28]], '#4a3420', null, 0.8);
      rlaPoly(g, [[36, 88], [42, 82], [58, 82], [64, 88], [62, 92], [38, 92]], rlaLin(g, 0, 82, 0, 92, ['#7a6a5a', '#3a302a']), 'rgba(0,0,0,0.6)');
      // the iron crown at the head, crackling, and the spark it throws, leaping on
      rlaGlow(g, 50, 9, 34, '#8ab0ff', 0.9);
      rlaPoly(g, [[45, 11], [44, 4], [47, 8], [50, 1], [53, 8], [56, 4], [55, 11]], '#2a2a34', null, 0.9);
      for (const x of [26, 74]) { rlaGlow(g, x, 30, 9, '#a8c8ff', 0.9); rlaEll(g, x, 30, 1.3, 1.3, '#f0f4ff', false); }
      rlaZig(g, [52, 8], [82, 40], 1.4, R); rlaZig(g, [82, 40], [92, 70], 1.0, R); rlaZig(g, [82, 40], [70, 72], 0.8, R);
      rlaSparks(g, 50, 7, 12, 16, '#d8e8ff', R);
      rlaEll(g, 50, 7, 2.4, 2.4, '#ffffff', false);
    },
  });
  // ---------- models ----------
  RL3_MODELS.walrus = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), hide = W(0xa8705a), dk = W(0x7a4a3a), pale = W(0xdcb49a), ivory = W(0xf2ead2);
    rlAdd(b, gSph(0.5, 10), hide, [0, 0.5, -0.1], null, [1.2, 1.0, 1.5]);
    rlAdd(b, gSph(0.4, 9), hide, [0, 0.36, -0.8], null, [1.05, 0.8, 1.1]);
    for (let i = 0; i < 3; i++) rlAdd(b, gTor(0.42 - i * 0.05, 0.06, 12), dk, [0, 0.66 + i * 0.03, 0.36 + i * 0.12], null, [1.15, 1.0, 1]);
    for (const sx of [-1, 1]) rlAdd(b, gBox(0.3, 0.05, 0.4), dk, [sx * 0.22, 0.05, -1.2], [0, sx * 0.5, 0]);
    const hd = rlGrp(b, [0, 0.86, 0.6], 'head');
    rlAdd(hd, gSph(0.3, 10), hide, [0, 0, 0], null, [1.05, 0.9, 0.95]);
    for (const sx of [-1, 1]) {
      rlAdd(hd, gSph(0.15, 8), pale, [sx * 0.1, -0.12, 0.22], null, [1, 0.9, 0.9]);
      rlAdd(hd, gSph(0.035, 5), W(0x140a08), [sx * 0.16, 0.1, 0.24]);
      rlAdd(hd, gCone(0.05, 0.62, 6), ivory, [sx * 0.1, -0.48, 0.3], [Math.PI - 0.15, 0, sx * 0.06]);
    }
    for (const sx of [-1, 1]) { const l = rlGrp(b, [sx * 0.46, 0.42, 0.4], sx < 0 ? 'legL' : 'legR'); rlAdd(l, gBox(0.16, 0.4, 0.3), dk, [sx * 0.04, -0.2, 0.02], [0, 0, sx * 0.25]); rlAdd(l, gBox(0.3, 0.05, 0.42), dk, [sx * 0.12, -0.38, 0.1]); }
    rlAdd(g, gTor(0.85, 0.05, 20), W(TR), [0, 0.06, -0.25], [Math.PI / 2, 0, 0], [1, 1.45, 1]);
    g.userData.noring = 1;
    return g;
  };
  RL3_MODELS.freebooter = TR => rlPerson({ coat: 0x8a2a22, sleeve: 0x8a2a22, trou: 0x2e2a36, long: 1, trim: TR, skin: 0xd0986c, boot: 0x1a1410,
    hat: (h, s) => { rlAdd(h, gCyl(0.32 * s, 0.32 * s, 0.06 * s, 3), W(0x1a1418), [0, 0.1 * s, 0], [0, Math.PI / 6 + Math.PI, 0]); rlAdd(h, gCyl(0.14 * s, 0.16 * s, 0.13 * s, 8), W(0x1a1418), [0, 0.16 * s, 0]); rlAdd(h, gCone(0.04 * s, 0.32 * s, 5), W(TR), [-0.1 * s, 0.26 * s, -0.08 * s], [-0.5, 0, 0.6]); rlAdd(h, gBox(0.22 * s, 0.14 * s, 0.1 * s), W(0x2a1a10), [0, -0.12 * s, 0.1 * s]); },
    extra: (b, s) => { rlAdd(b, gBox(0.05 * s, 0.56 * s, 0.29 * s), W(0x2a1a10), [0, 0.7 * s, 0], [0, 0, 0.65]); rlAdd(b, gCyl(0.05 * s, 0.05 * s, 0.3 * s, 6), W(0xe8d8a8), [-0.12 * s, 0.5 * s, 0.15 * s], [0, 0, 1.3]); },
    left: (a, s) => { a.rotation.x = -1.45; rlAdd(a, gCyl(0.025, 0.03, 0.32, 6), W(0x4a4650), [0, -0.56 * s, 0.02]); rlAdd(a, gBox(0.05, 0.06, 0.14), W(0x6a4428), [0, -0.38 * s, -0.06]); },
    right: (a, s) => { a.rotation.x = -1.45; rlAdd(a, gCyl(0.025, 0.03, 0.32, 6), W(0x4a4650), [0, -0.56 * s, 0.02]); rlAdd(a, gBox(0.05, 0.06, 0.14), W(0x6a4428), [0, -0.38 * s, -0.06]); } });
  RL3_MODELS.starlings = TR => {
    const g = rlBird({ s: 0.5, col: 0x1c2230, wing: 0x242a38, tip: 0x12141a, head: 0x1a1e28, tail: 0x161a22, bk: 0xf0c838, span: 1.15 }), b = g.getObjectByName('body');
    for (const [x, y, z] of [[0.05, 0.06, 0.05], [-0.06, 0.07, -0.05], [0.0, 0.08, -0.14]]) rlAdd(b, gSph(0.018, 4), W(0xe8ecff), [x, y, z]);
    rlAdd(b, gTor(0.08, 0.02, 8), W(TR), [0, 0.02, 0.12]);
    return g;
  };
  RL3_MODELS.icebear = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), fur = W(0xf0ece2), sh = W(0xd0d4da), blk = W(0x141418);
    rlAdd(b, gSph(0.42, 10), fur, [0, 0.74, -0.15], null, [0.95, 0.92, 1.65]);
    rlAdd(b, gSph(0.32, 9), fur, [0, 0.9, 0.28]); rlAdd(b, gSph(0.36, 9), fur, [0, 0.74, -0.62], null, [1, 0.95, 1]);
    rlAdd(b, gSph(0.07, 5), sh, [0, 0.82, -0.98]);
    const hd = rlGrp(b, [0, 0.92, 0.66], 'head');
    rlAdd(hd, gCyl(0.17, 0.24, 0.34, 8), fur, [0, -0.04, -0.12], [1.2, 0, 0]);
    rlAdd(hd, gSph(0.2, 9), fur, [0, 0, 0.08], null, [0.9, 0.85, 1.1]);
    rlAdd(hd, gBox(0.18, 0.14, 0.24), sh, [0, -0.05, 0.3]); rlAdd(hd, gSph(0.045, 5), blk, [0, -0.01, 0.43]); rlAdd(hd, gBox(0.14, 0.04, 0.16), W(0x5a2026), [0, -0.13, 0.3]);
    for (const sx of [-1, 1]) { rlAdd(hd, gSph(0.05, 5), sh, [sx * 0.13, 0.16, -0.02]); rlAdd(hd, gSph(0.025, 4), blk, [sx * 0.09, 0.06, 0.2]); }
    for (const [n, z] of [['legL', 0.42], ['legR', -0.62]]) { const l = rlGrp(b, [0, 0.62, z], n); for (const sx of [-1, 1]) { rlAdd(l, gBox(0.2, 0.6, 0.24), fur, [sx * 0.24, -0.3, 0]); rlAdd(l, gBox(0.24, 0.08, 0.3), sh, [sx * 0.24, -0.58, 0.05]); } }
    rlAdd(g, gTor(0.8, 0.05, 20), W(TR), [0, 0.06, -0.1], [Math.PI / 2, 0, 0], [1, 1.45, 1]);
    g.userData.noring = 1;
    return g;
  };
  RL3_MODELS.fieldgun = TR => {
    const g = new THREE.Group(), wood = W(0x7a5030), iron = W(0x2a2a30), bronze = W(0xc89440, { em: 0x1a1000 });
    for (const sx of [-1, 1]) rlAdd(g, gBox(0.07, 0.24, 0.8), wood, [sx * 0.16, 0.5, 0.08], [-0.2, 0, 0]);
    rlAdd(g, gBox(0.2, 0.1, 1.1), wood, [0, 0.27, -0.5], [-0.42, 0, 0]); rlAdd(g, gBox(0.24, 0.06, 0.12), iron, [0, 0.04, -0.98]);
    rlAdd(g, gCyl(0.04, 0.04, 0.84, 6), iron, [0, 0.36, 0.12], [0, 0, Math.PI / 2]);
    for (const sx of [-1, 1]) {
      const w = rlGrp(g, [sx * 0.4, 0.36, 0.12], sx < 0 ? 'wheelL' : 'wheelR');
      rlAdd(w, gTor(0.32, 0.045, 14), iron, [0, 0, 0], [0, Math.PI / 2, 0]);
      for (let k = 0; k < 3; k++) rlAdd(w, gBox(0.035, 0.62, 0.04), wood, [0, 0, 0], [k * Math.PI / 3, 0, 0]);
      rlAdd(w, gCyl(0.07, 0.07, 0.1, 8), iron, [0, 0, 0], [0, 0, Math.PI / 2]);
    }
    const gun = rlGrp(g, [0, 0.64, 0], 'gun');
    rlAdd(gun, gCyl(0.08, 0.12, 1.1, 10), bronze, [0, 0.05, 0.28], [Math.PI / 2 - 0.1, 0, 0]); rlAdd(gun, gSph(0.07, 6), bronze, [0, 0.0, -0.32]);
    rlAdd(gun, gTor(0.085, 0.025, 10), bronze, [0, 0.1, 0.82]); rlAdd(gun, gTor(0.11, 0.02, 10), W(0x8a6020), [0, 0.04, 0.12]);
    rlAdd(gun, gCyl(0.03, 0.03, 0.36, 5), iron, [0, 0.0, 0.04], [0, 0, Math.PI / 2]);
    const p = rlPerson({ s: 0.82, coat: TR, sleeve: TR, trou: 0xd8d0c0, trim: 0x2a2220, skin: 0xd8a888, hat: hatCap(0x2a2a30) });
    p.position.set(0, 0, -1.25); p.traverse(o => { if (o.name === 'armL' || o.name === 'armR') { o.rotation.x = -1.25; o.name = o.name === 'armL' ? 'pushL' : 'pushR'; } }); g.add(p);
    return g;
  };
  RL3_MODELS.drownedcaptain = TR => {
    const weed = W(0x4a6a30), gold = W(0xb8a050);
    const g = rlPerson({ s: 1.12, skin: 0x86a88e, coat: 0x22384a, sleeve: 0x22384a, trou: 0x1e2c34, long: 1, trim: TR, boot: 0x1a2220,
      hat: (h, s) => { rlAdd(h, gCyl(0.33 * s, 0.33 * s, 0.06 * s, 3), W(0x16202a), [0, 0.1 * s, 0], [0, Math.PI / 6 + Math.PI, 0]); rlAdd(h, gCyl(0.14 * s, 0.16 * s, 0.13 * s, 8), W(0x16202a), [0, 0.16 * s, 0]); rlAdd(h, gTor(0.15 * s, 0.015 * s, 8), gold, [0, 0.12 * s, 0], [Math.PI / 2, 0, 0]); for (let i = 0; i < 4; i++) rlAdd(h, gCone(0.03 * s, 0.3 * s, 4), weed, [(-0.15 + i * 0.1) * s, -0.04 * s, -0.16 * s], [0.3, 0, (i - 1.5) * 0.2]); for (const sx of [-1, 1]) rlAdd(h, gSph(0.03 * s, 5), W(0xa0ffe0, { em: 0x40c0a0 }), [sx * 0.06 * s, 0.02 * s, 0.13 * s]); rlAdd(h, gBox(0.2 * s, 0.12 * s, 0.08 * s), W(0x3a5a50), [0, -0.11 * s, 0.1 * s]); },
      extra: (b, s) => { for (const sx of [-1, 1]) rlAdd(b, gBox(0.16 * s, 0.05 * s, 0.22 * s), gold, [sx * 0.24 * s, 0.93 * s, 0]); for (let i = 0; i < 3; i++) rlAdd(b, gSph(0.025 * s, 4), gold, [0.05 * s, (0.62 + i * 0.1) * s, 0.14 * s]); for (let i = 0; i < 4; i++) rlAdd(b, gCone(0.03 * s, 0.32 * s, 4), i % 2 ? weed : W(0x5a7a34), [(-0.16 + i * 0.1) * s, 0.3 * s, 0.15 * s], [Math.PI, 0, 0]); },
      left: a => { a.rotation.x = -0.5; },
      right: (a, s) => { const cut = rlGrp(a, [0, -0.38 * s, 0.05]); cut.rotation.x = 0.9; rlAdd(cut, gBox(0.035, 0.66, 0.09), W(0xa8b4b0), [0, 0.36, 0.02], [0.1, 0, 0]); rlAdd(cut, gBox(0.16, 0.03, 0.08), gold, [0, 0.04, 0]); } });
    g.getObjectByName('body').rotation.x = 0.1;
    return g;
  };
  RL3_MODELS.mastram = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), wood = W(0x9a7448), iron = W(0x3a3a40);
    const mast = rlGrp(b, [0, 1.1, 0.1], 'mast');
    rlAdd(mast, gCyl(0.13, 0.15, 2.5, 8), wood, [0, 0, 0], [Math.PI / 2, 0, 0]);
    rlAdd(mast, gCyl(0.17, 0.17, 0.26, 8), iron, [0, 0, 1.28], [Math.PI / 2, 0, 0]); rlAdd(mast, gCyl(0.1, 0.17, 0.1, 8), iron, [0, 0, 1.46], [Math.PI / 2, 0, 0]);
    for (const z of [-0.7, 0.35]) rlAdd(mast, gTor(0.15, 0.03, 8), iron, [0, 0, z]);
    rlAdd(mast, gCyl(0.015, 0.015, 0.4, 4), W(0x2a2220), [0, 0.3, -1.1]); rlAdd(mast, gBox(0.02, 0.18, 0.28), W(TR), [0, 0.4, -1.26]);
    const coats = [0x3a3430, 0x4a3a2a, 0x2e3438, 0x3e2e2a];
    for (let i = 0; i < 4; i++) {
      const sx = i % 2 ? 1 : -1, p = rlPerson({ s: 0.78, coat: coats[i], sleeve: coats[i], trou: 0x2a2826, trim: TR, skin: 0xc89878, hat: i % 2 ? hatCap(0x2a2420) : (h, s) => rlAdd(h, gSph(0.16 * s, 7), W(0x8a2a2a), [0, 0.06 * s, -0.01], null, [1, 0.72, 1]) });
      p.position.set(sx * 0.3, 0, i < 2 ? 0.55 : -0.5);
      p.traverse(o => { if (o.name === (sx < 0 ? 'armR' : 'armL')) o.rotation.x = -2.95; if (o.name) o.name += i; });
      b.add(p); rlAdd(b, gBox(0.02, 0.14, 0.02), W(0xc8b48a), [sx * 0.09, 1.0, i < 2 ? 0.55 : -0.5]);
    }
    return g;
  };
  RL3_MODELS.fogkeeper = TR => {
    const g = rlPerson({ s: 1.5, coat: 0x2a3238, sleeve: 0x2a3238, trou: 0x1e2428, long: 1, trim: TR, skin: 0x2a3034, glove: 0x8a9a94, boot: 0x14181a,
      hat: (h, s) => {
        rlAdd(h, gCyl(0.21 * s, 0.21 * s, 0.04 * s, 8), W(0x2a2620), [0, -0.12 * s, 0]);
        rlAdd(h, gCyl(0.16 * s, 0.16 * s, 0.24 * s, 8), W(0xd8fff4, { em: 0x4a8a84, op: 0.8 }), [0, 0.01 * s, 0]);
        for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + Math.PI / 8; rlAdd(h, gBox(0.018 * s, 0.25 * s, 0.018 * s), W(0x1a2228), [Math.sin(a) * 0.16 * s, 0.01 * s, Math.cos(a) * 0.16 * s]); }
        rlAdd(h, gCone(0.19 * s, 0.14 * s, 8), W(0x3a5a50), [0, 0.2 * s, 0]); rlAdd(h, gSph(0.035 * s, 5), W(0x3a5a50), [0, 0.29 * s, 0]);
        rlGlowSpr(h, [0, 0.01 * s, 0], 0x9ad8d0, 0.5 * s, 'lglow');
        for (let i = 0; i < 4; i++) rlAdd(h, gSph(0.1 * s, 7), W(0xe0ecf0, { op: 0.3 }), [0, 0, 0.1 * s], null, null, 'fog' + i);
      },
      extra: (b, s) => { rlAdd(b, gCone(0.34 * s, 0.32 * s, 8), W(0x22282c), [0, 0.92 * s, 0]); rlAdd(b, gCyl(0.25 * s, 0.25 * s, 0.05 * s, 8), W(TR), [0, 1.0 * s, 0]); },
      right: a => { a.rotation.x = -0.5; } });
    return g;
  };
  RL3_MODELS.thunderhead = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), r = rlRng(77), cl = [W(0x2a2a36), W(0x3a3a4a), W(0x22222c)];
    const L = [[0, 0.5, 0, 0.5], [-0.45, 0.32, 0.1, 0.42], [0.48, 0.34, 0, 0.44], [-0.2, 0.28, -0.42, 0.42], [0.3, 0.22, 0.4, 0.4], [-0.78, 0.06, -0.2, 0.34], [0.82, 0.06, -0.15, 0.34], [0.0, 0.06, 0.0, 0.6], [-0.35, 0.04, 0.45, 0.34], [0.35, 0.04, -0.5, 0.36]];
    L.forEach(([x, y, z, k], i) => rlAdd(b, gIco(k, 1), i < 5 ? cl[i % 2 + 1] : cl[0], [x, y, z], [r() * 3, r() * 3, 0], [1, i > 4 ? 0.6 : 0.85, 1]));
    for (const [x, z] of [[-0.1, 0.1], [0.35, 0.15], [-0.4, 0.0]]) rlAdd(b, gIco(0.3, 1), W(0x6a6a80), [x, 0.72, z], [r() * 3, r() * 3, 0], [1, 0.7, 1]);
    rlAdd(b, gCyl(0.95, 0.75, 0.12, 12), W(0x16161e), [0, -0.12, 0]);
    for (const sx of [-1, 1]) rlAdd(b, gSph(0.07, 6), W(0xf0f4ff, { em: 0xb8c8ff }), [sx * 0.2, 0.12, 0.6], null, [1.6, 0.6, 0.6]);
    rlGlowSpr(b, [0, 0.1, 0.2], 0x8aa8ff, 1.6, 'heart');
    const bolt = rlGrp(b, [0, -0.16, 0.1], 'bolt'), bm = W(0xf0f4ff, { basic: 1 });
    for (let i = 0; i < 4; i++) rlAdd(bolt, gBox(0.05, 0.42, 0.05), bm, [i % 2 ? 0.1 : -0.05, -0.18 - i * 0.36, 0], [0, 0, i % 2 ? -0.5 : 0.5]);
    bolt.visible = false;
    rlAdd(b, gTor(1.0, 0.06, 20), W(TR), [0, 0.12, 0], [Math.PI / 2, 0, 0]);
    g.userData.noring = 1;
    return g;
  };
  RL3_MODELS.oldkeel = TR => {
    const g = rlCrab({ s: 2.1, col: 0x5a4a3c, leg: 0x3e3226, belly: 0x2e241a }), b = g.getObjectByName('body'), wood = W(0x5a4430), dk = W(0x3a2a1c);
    const rib = rlGeo('keelRib', () => new THREE.TorusGeometry(0.62, 0.05, 4, 10, Math.PI));
    for (let i = 0; i < 4; i++) rlAdd(b, rib, i % 2 ? wood : dk, [0, 0.62, -0.5 + i * 0.32], null, [1 - Math.abs(i - 1.5) * 0.12, 1.1 - Math.abs(i - 1.5) * 0.2, 1]);
    rlAdd(b, gBox(0.1, 0.14, 1.6), dk, [0, 1.02, -0.02]);
    for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) rlAdd(b, gBox(0.05, 0.05, 1.4), dk, [sx * (0.32 + k * 0.3), 0.78 - k * 0.12, 0], [0, 0, sx * (0.4 + k * 0.3)]);
    for (let i = 0; i < 6; i++) { const a = i * 1.1, d = 0.4 + (i % 3) * 0.2; rlAdd(b, gCone(0.05, 0.07, 5), W(0xd8d4c4), [Math.cos(a) * d, 0.82 - d * 0.25, Math.sin(a) * d * 0.7]); }
    for (const sx of [-1, 1]) rlGlowSpr(b, [sx * 0.21, 1.1, 0.5], 0x7affc0, 0.5);
    rlAdd(g, gTor(1.35, 0.06, 24), W(TR), [0, 0.1, 0], [Math.PI / 2, 0, 0]);
    g.userData.noring = 1;
    return g;
  };
  RL3_MODELS.wreckerslights = TR => {
    const g = new THREE.Group(), r = rlRng(5), wood = W(0x5a4028);
    rlAdd(g, gCyl(0.72, 0.72, 0.06, 16), W(TR), [0, 0.03, 0]);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; rlAdd(g, gDod(0.18 + r() * 0.06), W(i % 2 ? 0x7a6a58 : 0x6a5a4a), [Math.cos(a) * 0.3, 0.14, Math.sin(a) * 0.3], [r() * 3, r() * 3, 0]); }
    rlAdd(g, gDod(0.22), W(0x5a4c40), [0, 0.3, 0]);
    rlAdd(g, gCyl(0.05, 0.065, 2.0, 6), wood, [0, 1.1, 0]); rlAdd(g, gBox(1.2, 0.07, 0.07), wood, [0, 1.98, 0]); rlAdd(g, gCone(0.06, 0.16, 5), W(0x2a2a30), [0, 2.16, 0]);
    for (const [sx, c, n] of [[-1, 0xff4030, 'lamp'], [1, 0x40ff80, 'lamp2']]) {
      const h = rlGrp(g, [sx * 0.52, 1.95, 0], n); h.userData.swing = 1;
      rlAdd(h, gBox(0.015, 0.2, 0.015), W(0x1a1410), [0, -0.1, 0]);
      rlAdd(h, gBox(0.2, 0.26, 0.2), W(c, { em: c }), [0, -0.33, 0]); rlAdd(h, gCone(0.17, 0.1, 4), W(0x1a1410), [0, -0.15, 0], [0, Math.PI / 4, 0]); rlAdd(h, gBox(0.22, 0.04, 0.22), W(0x1a1410), [0, -0.47, 0]);
      rlGlowSpr(h, [0, -0.33, 0], c, 1.3, n + 'g');
    }
    return g;
  };
  RL3_MODELS.carronade = TR => {
    const g = new THREE.Group(), iron = W(0x2e2e34), wood = W(0x7a5030);
    rlAdd(g, gCyl(0.85, 0.92, 0.24, 10), W(0x8a8276), [0, 0.12, 0]); rlAdd(g, gCyl(0.95, 0.95, 0.06, 16), W(TR), [0, 0.03, 0]);
    rlAdd(g, gCyl(0.12, 0.14, 0.16, 8), iron, [0, 0.32, 0]);
    const gun = rlGrp(g, [0, 0.4, 0], 'gun');
    rlAdd(gun, gBox(0.5, 0.1, 1.2), wood, [0, 0.02, -0.12], [-0.08, 0, 0]); for (const sx of [-1, 1]) rlAdd(gun, gBox(0.07, 0.16, 1.1), wood, [sx * 0.2, 0.12, -0.1], [-0.08, 0, 0]);
    rlAdd(gun, gBox(0.36, 0.08, 0.1), wood, [0, -0.04, -0.62]); for (const sx of [-1, 1]) rlAdd(gun, gCyl(0.07, 0.07, 0.06, 8), iron, [sx * 0.2, -0.04, -0.62], [0, 0, Math.PI / 2]);
    rlAdd(gun, gCyl(0.24, 0.27, 0.72, 12), iron, [0, 0.42, 0.05], [Math.PI / 2 - 0.08, 0, 0]);
    rlAdd(gun, gCyl(0.29, 0.25, 0.12, 12), iron, [0, 0.45, 0.45], [Math.PI / 2 - 0.08, 0, 0]); rlAdd(gun, gCyl(0.2, 0.2, 0.02, 12), W(0x08080a), [0, 0.455, 0.515], [Math.PI / 2 - 0.08, 0, 0]);
    rlAdd(gun, gSph(0.26, 10), iron, [0, 0.4, -0.3], null, [1, 1, 0.6]); rlAdd(gun, gSph(0.08, 6), iron, [0, 0.4, -0.5]);
    rlAdd(gun, gBox(0.1, 0.2, 0.1), iron, [0, 0.2, 0.0]); rlAdd(gun, gTor(0.255, 0.02, 12), W(0x5a5a60), [0, 0.43, 0.15]);
    return g;
  };
  RL3_MODELS.stormmast = TR => {
    const g = new THREE.Group(), r = rlRng(17), wood = W(0x8a6438), rope = W(0x2a2018), iron = W(0x2a2a34);
    rlAdd(g, gCyl(0.85, 0.85, 0.06, 16), W(TR), [0, 0.03, 0]);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; rlAdd(g, gDod(0.2 + r() * 0.08), W(i % 2 ? 0x6a625a : 0x5a524a), [Math.cos(a) * 0.36, 0.14, Math.sin(a) * 0.36], [r() * 3, r() * 3, 0]); }
    rlAdd(g, gCyl(0.07, 0.11, 2.6, 7), wood, [0, 1.35, 0]);
    for (const y of [0.6, 1.2]) rlAdd(g, gCyl(0.1, 0.1, 0.06, 7), iron, [0, y, 0]);
    rlAdd(g, gBox(0.36, 0.05, 0.36), W(0x4a3420), [0, 2.0, 0]); rlAdd(g, gCyl(0.03, 0.03, 1.3, 5), W(0x6a4a2a), [0, 2.08, 0], [0, 0, Math.PI / 2]);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4, ax = Math.cos(a) * 0.68, az = Math.sin(a) * 0.68, L = Math.hypot(0.68, 1.95); const s2 = rlGrp(g, [ax / 2, 1.05, az / 2]); s2.lookAt(0, 2.0, 0); rlAdd(s2, gBox(0.015, 0.015, L), rope, [0, 0, 0]); }
    rlAdd(g, gCyl(0.09, 0.09, 0.12, 6), iron, [0, 2.7, 0]); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; rlAdd(g, gCone(0.025, 0.2, 4), iron, [Math.cos(a) * 0.07, 2.82, Math.sin(a) * 0.07], [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]); }
    const sp = rlGrp(g, [0, 2.86, 0], 'spark'); rlAdd(sp, gIco(0.08, 0), W(0xe8f0ff, { basic: 1 }), [0, 0, 0]); rlGlowSpr(sp, [0, 0, 0], 0x8ab0ff, 1.1);
    for (const sx of [-1, 1]) rlGlowSpr(g, [sx * 0.64, 2.08, 0], 0xa8c8ff, 0.45, sx < 0 ? 'elmoL' : 'elmoR');
    return g;
  };
  // ---------- motions ----------
  // the Freebooter holds both pistols out, and they jump when he fires
  RL3_ANIM.freebooter = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.armR && P.armL) { const k = -1.45 - (H.kick || 0) * 0.5 - (hit ? pulse * 0.25 : 0); P.armR.rotation.x = k; P.armL.rotation.x = k + (walk ? Math.sin(H.ph) * 0.08 : 0); } };
  // the Field Gun's wheels turn as it is pushed
  RL3_ANIM.fieldgun = (u, H, x, y, t, dt, walk) => { const P = H.P; if (walk && P.wheelL && P.wheelR) { P.wheelL.rotation.x += dt * 2.2; P.wheelR.rotation.x = P.wheelL.rotation.x; } };
  // the Mast Ram's four wreckers each take their own stride, and the mast drives home on a blow
  RL3_ANIM.mastram = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P, sw = walk ? Math.sin(H.ph) : 0; for (let i = 0; i < 4; i++) { const l = P['legL' + i], r = P['legR' + i]; if (l && r) { const k = (i === 1 || i === 2 ? sw : -sw) * 0.7; l.rotation.x = k; r.rotation.x = -k; } } if (P.mast) P.mast.position.z = 0.1 + (hit ? pulse * 0.3 : 0); };
  // the Fog-Keeper's glass breathes, and fog pours off it and sinks
  RL3_ANIM.fogkeeper = (u, H, x, y, t, dt) => { const P = H.P; if (P.lglow) P.lglow.scale.setScalar(0.75 + Math.sin(t * 1.7 + H.ph) * 0.15); for (let i = 0; i < 4; i++) { const f = P['fog' + i]; if (!f) break; const k = (t * 0.45 + i * 0.25 + H.ph) % 1, a = i * 1.9 + 0.6; f.position.set(Math.sin(a) * (0.16 + k * 0.3), -k * 0.6, Math.cos(a) * (0.16 + k * 0.3)); f.scale.setScalar(0.7 + k * 1.6); } };
  // the Thunderhead roils, and its bolt shows only when it strikes
  RL3_ANIM.thunderhead = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P; if (P.bolt) { P.bolt.visible = hit && pulse > 0.4; P.bolt.rotation.y = t * 7; } if (P.heart) P.heart.scale.setScalar(1.4 + (hit ? pulse * 1.2 : Math.random() < 0.03 ? 1.4 : 0)); if (P.body) P.body.rotation.y = Math.sin(t * 0.6 + H.ph) * 0.15; };
  // the Wreckers' Lights: the green lamp swings out of time with the red
  RL3_ANIM.wreckerslights = (u, H, x, y, t) => { const P = H.P; if (P.lamp2) P.lamp2.rotation.x = Math.sin(t * 2.1 + H.ph + 1.7) * 0.3; if (P.lampg) P.lampg.scale.setScalar(1.2 + Math.sin(t * 5 + H.ph) * 0.15); if (P.lamp2g) P.lamp2g.scale.setScalar(1.2 + Math.sin(t * 4.3 + H.ph) * 0.15); };
  // the Storm Mast crackles at its head and along its yard, and flares when it throws a spark
  RL3_ANIM.stormmast = (u, H, x, y, t, dt, walk, hit, pulse) => { const P = H.P, k = H.kick || 0; if (P.spark) P.spark.scale.setScalar(0.8 + Math.random() * 0.5 + k * 1.5); if (P.elmoL) P.elmoL.scale.setScalar(Math.random() < 0.5 ? 0.45 : 0.15 + k); if (P.elmoR) P.elmoR.scale.setScalar(Math.random() < 0.5 ? 0.45 : 0.15 + k); };
})();
