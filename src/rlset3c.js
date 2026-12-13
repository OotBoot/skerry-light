'use strict';
// Skerry Clash: the third set (v254), part c: its cards' portraits (into RL_ART, as src/rlart.js paints the others) and
// their 3D models and motions (into RL3_MODELS and RL3_ANIM, as src/rl3d.js builds the others).
(() => {
  const W = rlMat;
  // a dusk deck of planks across the foot of a picture, its top at y
  const deck = (g, y, col) => { g.fillStyle = rlaLin(g, 0, y, 0, 100, [col || '#6a4a30', '#2a1a10']); g.fillRect(0, y, 100, 100 - y); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.5; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, y + 3 + i * (100 - y) / 5); g.lineTo(100, y + 3 + i * (100 - y) / 5); g.stroke(); } g.strokeStyle = 'rgba(8,6,10,0.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y); g.lineTo(100, y); g.stroke(); };
  // ---------- portraits ----------
  Object.assign(RL_ART, {
    flenser(g, R) {
      rlaSky(g, '#2a1418', '#7a2a24', '#e07040', 58); rlaSun(g, 82, 56, 6, '#ffb070'); rlaSea(g, 58, '#4a2a28', '#1a0e10', R, 'rgba(255,160,120,0.35)');
      // the whale alongside, a great dark flank with its blubber peeled off in strips
      g.beginPath(); g.moveTo(-2, 92); g.lineTo(-2, 66); g.bezierCurveTo(16, 50, 64, 50, 102, 62); g.lineTo(102, 92); g.closePath(); g.fillStyle = rlaLin(g, 0, 52, 0, 92, ['#4a4a56', '#22222a', '#101016']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.75)'; g.lineWidth = 1.1; g.stroke();
      for (const x of [62, 76, 90]) rlaTube(g, rlaBez([x, 58], [x + 4, 46], [x + 10, 40], [x + 16, 44], 8), 6, 4, rlaLin(g, x, 40, x + 12, 60, ['#f8e0d0', '#d88a80', '#a04a48']), 'rgba(40,10,10,0.7)');
      deck(g, 86);
      // his rage: a red heat about him
      rlaGlow(g, 46, 60, 42, '#ff3018', 0.55);
      const m = rlaMan(g, { x: 44, y: 96, s: 1.22, coat: '#5a4a3a', legs: '#3a3028', skin: '#d8a078', hat: 'knit', hatc: '#2a3a5a', face: 1, pose: 'reach', beard: '#4a2a18', belt: '#2a1a10', eyes: '#ff5020', lean: 0.2 });
      // an apron, greasy and stained
      const H = 73.2, nx = 44 + 0.2 * H * 0.22, ny = 96 - H * 0.8; rlaPoly(g, [[nx - 6, ny + 8], [nx + 6, ny + 8], [nx + 9, ny + 40], [nx - 7, ny + 40]], rlaLin(g, nx - 7, ny, nx + 9, ny + 40, ['#e8dcc0', '#b0a080', '#6a5a40']), null, 1); g.fillStyle = 'rgba(150,30,24,0.55)'; for (let i = 0; i < 4; i++) rlaEll(g, nx - 3 + R() * 8, ny + 16 + R() * 20, 1.5 + R() * 2, 1 + R() * 2, 'rgba(150,30,24,0.55)', false);
      // the flensing knife: a long pole and a broad curved blade
      const [hx, hy] = m.hand, a = [hx - 16, hy + 28], b = [hx + 8, hy - 15];
      rlaLimb(g, [a, b], 2.4, '#8a6a42');
      g.beginPath(); g.moveTo(b[0] - 2.4, b[1] + 1.5); g.bezierCurveTo(b[0] - 3, b[1] - 8, b[0] + 4, b[1] - 16, b[0] + 12, b[1] - 15); g.bezierCurveTo(b[0] + 7, b[1] - 10, b[0] + 4, b[1] - 4, b[0] + 2.6, b[1] + 2); g.closePath(); g.fillStyle = rlaLin(g, b[0] - 3, b[1] - 15, b[0] + 12, b[1], ['#ffffff', '#b8bcc8', '#5a5e6a']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.8)'; g.lineWidth = 1; g.stroke();
      g.strokeStyle = 'rgba(170,30,24,0.8)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(b[0] + 2, b[1] - 3); g.quadraticCurveTo(b[0] + 5, b[1] - 10, b[0] + 10, b[1] - 14); g.stroke();
      rlaEll(g, hx, hy, 2.7, 2.7, '#d8a078');
      rlaSparks(g, b[0] + 6, b[1] - 12, 10, 8, '#ffd0a0', R);
    },
    duckfoot(g, R) {
      rlaSky(g, '#1e2a40', '#5a5060', '#d89060', 62); rlaSea(g, 62, '#2e3a4a', '#141a24', R);
      rlaBank(g, 84, '#3e3832', R);
      const m = rlaMan(g, { x: 28, y: 96, s: 1.08, coat: '#3a4a3a', legs: '#2a2a30', skin: '#d8a880', hat: 'tricorn', hatc: '#1e1a1c', face: 1, pose: 'aim', belt: '#2a1a10', buttons: '#c8a050', lean: 0.1 });
      // the duck's foot: one grip, four barrels splayed in a fan, each with its flash
      const [hx, hy] = m.hand; g.save(); g.translate(hx, hy); g.rotate(-0.08);
      rlaLimb(g, [[0, 0], [-2, 7]], 3.4, '#6a4428');
      for (let i = 0; i < 4; i++) { const an = (i - 1.5) * 0.24, ex = Math.cos(an) * 26, ey = Math.sin(an) * 26; rlaLimb(g, [[2, -1], [ex, ey]], 2.6, '#3a3a44'); rlaEll(g, ex, ey, 1.2, 1.6, '#08080a', false, 0, an); }
      rlaPoly(g, [[-3, -3.4], [6, -3.4], [6, 2.4], [-3, 2.4]], rlaLit(g, -3, -3, 6, 2, '#c8a050', 0.4), null, 0.9);
      for (let i = 0; i < 4; i++) { const an = (i - 1.5) * 0.24, ex = Math.cos(an) * 30, ey = Math.sin(an) * 30; rlaGlow(g, ex, ey, 10, '#ffb040', 1); g.save(); g.translate(ex, ey); g.rotate(an); rlaPoly(g, [[-1, -2.2], [7, -3.2], [5, 0], [9, 2.4], [-1, 2]], '#ffe8a0', false); g.restore(); }
      g.restore();
      rlaEll(g, hx, hy, 2.4, 2.4, '#d8a880');
      for (let i = 0; i < 8; i++) rlaPuff(g, 70 + R() * 28, 46 + R() * 30, 5 + R() * 6, 'rgba(220,210,200,0.45)');
      // the four balls, and a crowd of crabs to take them
      for (let i = 0; i < 4; i++) { const y = 50 + i * 12; g.strokeStyle = 'rgba(255,230,180,0.55)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(84, y + (i - 1.5) * 1.5); g.lineTo(96, y + (i - 1.5) * 3); g.stroke(); }
    },
    lifeboatmen(g, R) {
      rlaSky(g, '#1a2434', '#3a4a5a', '#a08a7a', 50); rlaSea(g, 50, '#2a3e4a', '#10202a', R, 'rgba(255,255,255,0.4)');
      // a sea breaking white, and the lifeboat's bow behind them
      for (let i = 0; i < 12; i++) rlaPuff(g, R() * 100, 50 + R() * 6, 4 + R() * 5, 'rgba(230,240,240,0.45)');
      rlaPoly(g, [[-4, 80], [-4, 56], [30, 52], [52, 60], [46, 80]], rlaLit(g, 0, 52, 50, 80, '#2a4a7a', 0.35), null, 1.1); rlaPoly(g, [[-4, 60], [32, 55.6], [50, 62], [48, 65], [32, 59], [-4, 64]], '#e8e2d4', 'rgba(0,0,0,0.5)', 0.6); rlaPoly(g, [[-4, 68], [40, 64], [46, 70], [-4, 72]], '#b8302a', false);
      deck(g, 90, '#4a3a2a');
      const man = (x, y, s, f, it) => {
        const m = rlaMan(g, { x, y, s, coat: '#d4a860', stripe: 'rgba(90,60,30,0.55)', legs: '#2a3448', skin: '#d8a880', hat: 'sou', hatc: '#f0c838', face: f, pose: it ? 'raise' : 'carry', beard: s > 1 ? '#6a4a2a' : null });
        if (it) { const [hx, hy] = m.hand, k = s; rlaLimb(g, [[hx - 3 * k * f, hy + 22 * k], [hx + 2 * k * f, hy - 18 * k]], 2 * k, '#8a6a42'); rlaPoly(g, [[hx + 0.5 * k * f, hy - 16 * k], [hx + 5 * k * f, hy - 32 * k], [hx + 7 * k * f, hy - 31 * k], [hx + 4 * k * f, hy - 15 * k]], rlaLit(g, hx, hy - 32 * k, hx + 7 * k, hy - 15 * k, '#c8a070', 0.4), null, 0.9); rlaEll(g, hx, hy, 2.2 * k, 2.2 * k, '#d8a880'); }
      };
      man(20, 90, 0.82, 1, 0); man(80, 90, 0.82, -1, 0); man(50, 99, 1.08, 1, 1);
      for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(220,230,240,0.35)'; g.lineWidth = 0.5; const x = R() * 110, y = R() * 70; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 9); g.stroke(); }
    },
    coxswain(g, R) {
      rlaSky(g, '#1a2438', '#4a5068', '#c89070', 60); rlaSea(g, 60, '#2a3a4c', '#121a26', R);
      // the cutter's mast and sail behind him
      rlaLimb(g, [[78, 88], [78, 6]], 2, '#3a2a1e'); rlaPoly(g, [[80, 10], [98, 54], [80, 56]], rlaLin(g, 80, 0, 100, 0, ['#c8bca8', '#e8e0cc', '#a89a84']), null, 1);
      deck(g, 86);
      // the ward he keeps: a dome of pale light, the harm glancing off it
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rlaRad(g, 48, 92, 10, 46, ['rgba(140,190,255,0.0)', [0.75, 'rgba(140,190,255,0.16)'], [0.95, 'rgba(190,220,255,0.45)'], [1, 'rgba(0,0,0,0)']]); g.beginPath(); g.arc(48, 92, 46, Math.PI, 0); g.fill(); g.strokeStyle = 'rgba(200,225,255,0.65)'; g.lineWidth = 1.2; g.beginPath(); g.arc(48, 92, 44, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.restore();
      for (const [x, y, a] of [[14, 52, 2.4], [84, 48, 0.7], [30, 30, 2.0]]) { rlaGlow(g, x, y, 6, '#c8dcff', 0.9); g.strokeStyle = 'rgba(230,240,255,0.8)'; g.lineWidth = 0.6; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a + k * 0.5) * 6, y - Math.sin(a + k * 0.5) * 6); g.stroke(); } }
      rlaMan(g, { x: 46, y: 96, s: 1.2, coat: '#1e2a44', legs: '#1a2030', skin: '#d8a078', hat: 'peaked', hatc: '#1a2236', face: 1, pose: 'raise', item: 'lantern', beard: '#a8a8a0', buttons: '#e0b850', belt: '#141418', scarf: '#d8d0c0' });
    },
    whaler(g, R) {
      rlaSky(g, '#2a3a5a', '#7a8098', '#e0b080', 56); rlaSea(g, 56, '#344a60', '#16222e', R);
      rlaBank(g, 82, '#4a4238', R);
      // the line tub at his feet, the line taut out to the iron, and what it is hauling in
      rlaEll(g, 14, 92, 9, 4, '#5a3a22'); rlaPoly(g, [[5, 92], [23, 92], [21, 100], [7, 100]], rlaLit(g, 5, 92, 23, 100, '#7a5030', 0.4), null, 1); rlaEll(g, 14, 92, 7.4, 3, '#c8b890', 'rgba(60,40,20,0.6)', 0.6);
      const m = rlaMan(g, { x: 36, y: 96, s: 1.15, coat: '#3a4a62', legs: '#2a2a30', skin: '#d0a078', hat: 'knit', hatc: '#c8b890', face: 1, pose: 'carry', beard: '#5a3a20', belt: '#2a1e14', lean: -0.35, stripe: 'rgba(230,226,210,0.25)' });
      const [hx, hy] = m.hand;
      g.strokeStyle = 'rgba(8,6,10,0.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(14, 91); g.quadraticCurveTo(22, 70, hx - 6, hy + 2); g.lineTo(hx, hy); g.lineTo(84, 78); g.stroke();
      g.strokeStyle = '#e0d0a8'; g.lineWidth = 1; g.stroke();
      // a crab dragged off its feet, the iron in its shell, dust thrown up behind it
      for (let i = 0; i < 5; i++) rlaPuff(g, 92 + R() * 10, 82 + R() * 8, 4 + R() * 4, 'rgba(200,180,150,0.5)');
      g.save(); g.translate(86, 80); g.rotate(-0.4); rlaCrab(g, 0, 0, 0.62, '#c85a2a'); g.restore();
      rlaLimb(g, [[84, 78], [79, 77]], 1.4, '#8a6a42'); rlaPoly(g, [[80, 75.5], [74, 77.4], [80, 79]], '#c8ccd4');
      g.strokeStyle = 'rgba(255,240,210,0.6)'; g.lineWidth = 0.7; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(98, 70 + i * 4); g.lineTo(104, 70 + i * 4); g.stroke(); }
    },
    stelmo(g, R) {
      rlaSky(g, '#0a0e1e', '#1a2440', '#3a4a6a', 84); rlaSea(g, 84, '#1a2434', '#080c14', R, 'rgba(160,200,255,0.3)');
      for (let i = 0; i < 6; i++) rlaPuff(g, R() * 100, 10 + R() * 40, 14 + R() * 12, 'rgba(60,70,100,0.5)');
      // the masthead and its yard, black against the storm
      rlaLimb(g, [[22, 102], [22, 58]], 3.4, '#1a1410'); rlaLimb(g, [[2, 72], [42, 70]], 2.4, '#1a1410'); rlaEll(g, 22, 57, 3, 2, '#2a201a');
      g.strokeStyle = 'rgba(10,8,12,0.8)'; g.lineWidth = 0.6; for (const x of [4, 40]) { g.beginPath(); g.moveTo(22, 58); g.lineTo(x, 100); g.stroke(); }
      rlaEll(g, 22, 56, 3, 3, false, 'rgba(150,200,255,0.8)', 0.8); rlaGlow(g, 22, 56, 8, '#80b0ff', 0.9);
      // the leap of its spark on to one more: a gull caught in it
      rlaZig(g, [62, 42], [90, 72], 1.1, R); rlaGull(g, 90, 74, 0.32, true, 0.6); rlaGlow(g, 90, 74, 10, '#80b0ff', 0.9);
      // the ball of blue fire, tongues licking up off it
      rlaGlow(g, 56, 40, 46, '#3a70ff', 0.9); rlaGlow(g, 56, 40, 26, '#80b8ff', 1);
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) { const a = -1.57 + (i - 3) * 0.32, x = 56 + Math.cos(a) * 9, y = 42 + Math.sin(a) * 6; g.save(); g.translate(x, y); g.rotate(a + 1.57); g.globalAlpha = 0.7; rlaFlame(g, 0, 0, 4.5, 14 + R() * 10, rlaLin(g, 0, -20, 0, 0, ['rgba(160,210,255,0)', '#5a90ff'])); g.restore(); }
      g.restore();
      rlaEll(g, 56, 42, 12, 11, rlaRad(g, 53, 38, 1, 13, ['#ffffff', '#c8e4ff', '#5a8cff', '#2a4ad0']), 'rgba(10,20,60,0.6)', 1);
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.85; rlaFlame(g, 56, 40, 7, 22, rlaLin(g, 0, 18, 0, 40, ['rgba(220,240,255,0)', '#e8f4ff'])); g.restore();
      rlaSparks(g, 56, 40, 24, 22, '#c8e0ff', R);
    },
    wrestler(g, R) {
      rlaSky(g, '#2a2034', '#7a5a60', '#e0a070', 58); rlaSea(g, 58, '#3a3a4a', '#1a1a24', R);
      g.fillStyle = rlaLin(g, 0, 72, 0, 100, ['#5a6a3a', '#2a3418']); g.fillRect(0, 74, 100, 26); g.strokeStyle = 'rgba(8,6,10,0.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 74); g.lineTo(100, 74); g.stroke();
      // the ring's posts and rope
      for (const x of [6, 94]) rlaLimb(g, [[x, 82], [x, 56]], 2.2, '#5a3a22'); g.strokeStyle = '#d8c8a0'; g.lineWidth = 0.9; for (const y of [60, 68]) { g.beginPath(); g.moveTo(6, y); g.quadraticCurveTo(50, y + 4, 94, y); g.stroke(); }
      // the man he has just thrown, going over backwards
      g.strokeStyle = 'rgba(255,240,210,0.6)'; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.lineWidth = 0.8; g.beginPath(); g.moveTo(62 + i * 3, 30 - i * 5); g.quadraticCurveTo(64 + i * 3, 18 - i * 4, 72 + i * 2, 12 - i * 3); g.stroke(); }
      g.save(); g.translate(84, 13); g.rotate(1.9); rlaMan(g, { x: 0, y: 15, s: 0.48, coat: '#6a4a3a', legs: '#3a3a44', skin: '#d8a880', hat: 'cap', hatc: '#3a3028', face: 1, pose: 'run' }); g.restore();
      // the champion: legs braced, white drawers, velvet trunks, his arm thrown out
      const sk = '#d8a078', wh = '#ece6d8';
      rlaLimb(g, [[38, 64], [30, 80], [26, 95]], 9, rlaMix(wh, '#000000', 0.25)); rlaLimb(g, [[50, 64], [56, 80], [60, 95]], 9, wh);
      rlaEll(g, 25, 96, 5.5, 2.4, '#1a1410'); rlaEll(g, 62, 96, 5.5, 2.4, '#1a1410');
      rlaLimb(g, [[30, 32], [20, 42], [24, 52]], 8, rlaMix(sk, '#000000', 0.25)); rlaEll(g, 24, 53, 4.2, 4.2, rlaMix(sk, '#000000', 0.2));
      rlaPoly(g, [[24, 28], [60, 28], [56, 60], [32, 60]], rlaLit(g, 24, 28, 60, 60, wh, 0.4), null, 1.2);
      rlaPoly(g, [[31, 56], [57, 56], [58, 70], [46, 68], [44, 64], [42, 68], [30, 70]], rlaLit(g, 30, 56, 58, 70, '#3a1a4a', 0.4), null, 1);
      g.fillStyle = '#e8c060'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(33 + i * 4.4, 62 + (i % 2) * 2, 0.9, 0, 6.283); g.fill(); }
      rlaPoly(g, [[38, 30], [46, 30], [48, 46], [42, 50], [36, 46]], '#3a1a4a', false); g.fillStyle = '#e8c060'; g.beginPath(); g.arc(42, 40, 2, 0, 6.283); g.fill();
      rlaEll(g, 28, 31, 7, 6, rlaRad(g, 26, 28, 0, 8, [rlaMix(sk, '#fff0d8', 0.3), sk, rlaMix(sk, '#000000', 0.3)]));
      rlaEll(g, 57, 31, 7, 6, rlaRad(g, 55, 28, 0, 8, [rlaMix(sk, '#fff0d8', 0.3), sk, rlaMix(sk, '#000000', 0.3)]));
      rlaLimb(g, [[46, 26], [46, 20]], 7, sk);
      rlaEll(g, 47, 15, 6.2, 6.8, rlaRad(g, 45, 12, 0, 8, [rlaMix(sk, '#ffffff', 0.25), sk, rlaMix(sk, '#000000', 0.35)]));
      rlaPoly(g, [[41, 13], [42, 8], [48, 7], [53, 10], [52, 12], [46, 11]], '#2a1a10', false);
      rlaPoly(g, [[47, 18], [55, 17.5], [56, 20], [51, 19.6], [47, 20.4]], '#3a2414', false); g.fillStyle = '#140a08'; g.fillRect(50, 13.2, 1, 1);
      rlaLimb(g, [[60, 31], [70, 33], [78, 30]], 8.4, sk); rlaEll(g, 79, 30, 4.6, 4.6, rlaMix(sk, '#ffffff', 0.1));
    },
    bloater(g, R) {
      rlaSky(g, '#14222a', '#2a4848', '#7a9a80', 54); rlaMoon(g, 80, 16, 5); rlaSea(g, 54, '#1e3a3a', '#0a1a1c', R, 'rgba(190,255,220,0.3)');
      rlaBank(g, 88, '#2e3430', R);
      const sk = '#8aa894', dk = '#3a5a4e';
      // stubby legs, the great swollen belly in a burst jersey, the little head on top
      rlaLimb(g, [[40, 80], [37, 94]], 9, rlaMix(dk, '#000000', 0.2)); rlaLimb(g, [[60, 80], [63, 94]], 9, dk); rlaEll(g, 36, 95, 6, 2.6, '#141a18'); rlaEll(g, 64, 95, 6, 2.6, '#141a18');
      rlaLimb(g, [[24, 50], [12, 58], [10, 68]], 8, rlaMix(sk, '#000000', 0.3)); rlaEll(g, 10, 69, 4.4, 4.4, rlaMix(sk, '#000000', 0.25));
      rlaEll(g, 50, 60, 30, 28, rlaRad(g, 40, 48, 2, 34, [rlaMix(sk, '#f0fff0', 0.3), sk, '#4a6a5a', '#24342e']), null, 1.4);
      g.save(); g.beginPath(); g.ellipse(50, 60, 30, 28, 0, 0, 6.283); g.clip();
      g.fillStyle = 'rgba(40,60,90,0.75)'; for (let k = 0; k < 7; k++) g.fillRect(16, 36 + k * 8, 70, 3.6);
      // the seams bursting, the sea glowing through
      g.globalCompositeOperation = 'lighter'; for (const [x, y, a] of [[40, 52, 0.4], [60, 66, -0.6], [50, 76, 0.2], [64, 46, 1.1]]) { g.strokeStyle = 'rgba(150,255,190,0.9)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); for (let k = 1; k < 5; k++) g.lineTo(x + Math.cos(a) * k * 3 + (R() - 0.5) * 3, y + Math.sin(a) * k * 3 + (R() - 0.5) * 3); g.stroke(); rlaGlow(g, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 8, '#7affb0', 0.6); }
      g.restore();
      rlaLimb(g, [[76, 50], [88, 58], [90, 68]], 8, sk); rlaEll(g, 90, 69, 4.4, 4.4, sk);
      rlaEll(g, 50, 28, 8, 7.4, rlaRad(g, 47, 25, 0, 10, [rlaMix(sk, '#ffffff', 0.25), sk, rlaMix(sk, '#000000', 0.35)]));
      for (const ex of [46.5, 53.5]) { rlaGlow(g, ex, 27, 5, '#9affd8', 0.9); rlaEll(g, ex, 27, 1, 1, '#e8fff4', false); }
      rlaEll(g, 50, 32.4, 2.4, 1.4, '#1a2a24', false);
      g.strokeStyle = '#2e6a3a'; g.lineWidth = 1.2; g.lineCap = 'round'; for (let k = 0; k < 6; k++) { const sx = 43 + k * 2.8; g.beginPath(); g.moveTo(sx, 22); g.quadraticCurveTo(sx - 2, 30, sx + (k % 2 ? 1 : -1), 36 + k); g.stroke(); }
      for (let k = 0; k < 4; k++) { const sx = 30 + k * 12; g.beginPath(); g.moveTo(sx, 40); g.quadraticCurveTo(sx + 2, 50, sx - 1, 58 + k * 2); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,0)'; rlaBubbles(g, R, 16, 20, 80, 6, 40);
      g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10; i++) rlaEll(g, 30 + R() * 40, 86 + R() * 6, 1 + R() * 2, 0.6 + R(), 'rgba(150,255,200,0.4)', false); g.restore();
    },
    albatross(g, R) {
      rlaSky(g, '#2a4a7a', '#7aa0c0', '#f0d0a8', 80); rlaSun(g, 18, 74, 5, '#ffe0b0'); rlaSea(g, 80, '#3a6078', '#1a3040', R, 'rgba(255,255,255,0.45)');
      // the mending it lets fall: a soft green light under it, motes drifting down
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rlaLin(g, 0, 50, 0, 100, ['rgba(140,255,150,0.3)', 'rgba(140,255,150,0.05)']); g.beginPath(); g.moveTo(42, 52); g.lineTo(58, 52); g.lineTo(84, 100); g.lineTo(16, 100); g.closePath(); g.fill(); g.restore();
      for (let i = 0; i < 14; i++) { const x = 26 + R() * 48, y = 60 + R() * 36; rlaGlow(g, x, y, 2.8, '#c8ffb0', 0.9); g.strokeStyle = 'rgba(220,255,200,0.75)'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(x - 1.4, y); g.lineTo(x + 1.4, y); g.moveTo(x, y - 1.4); g.lineTo(x, y + 1.4); g.stroke(); }
      // the wings: long and narrow from edge to edge, white with dark trailing edges and tips
      const wing = sd => { const p = [[50 + sd * 4, 40], [50 + sd * 18, 33], [50 + sd * 34, 30], [50 + sd * 46, 33], [50 + sd * 52, 38], [50 + sd * 44, 38.4], [50 + sd * 30, 39], [50 + sd * 18, 44], [50 + sd * 6, 48]];
        rlaPoly(g, p, rlaLin(g, 50, 30, 50, 48, ['#ffffff', '#e0e4ea', '#a8b0bc']), null, 1.1);
        rlaPoly(g, [[50 + sd * 18, 44], [50 + sd * 30, 39], [50 + sd * 44, 38.4], [50 + sd * 52, 38], [50 + sd * 46, 33], [50 + sd * 40, 36], [50 + sd * 28, 37], [50 + sd * 16, 42]], '#2a2a32', false);
        g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(50 + sd * 6, 41); g.lineTo(50 + sd * 34, 31.6); g.stroke(); };
      wing(-1); wing(1);
      rlaPoly(g, [[46, 50], [54, 50], [56, 58], [50, 60], [44, 58]], '#e8ecf0', null, 0.9);
      rlaEll(g, 50, 44, 6.4, 8.4, rlaRad(g, 48, 40, 1, 10, ['#ffffff', '#e0e4ea', '#9aa0aa']), null, 1.1);
      rlaEll(g, 50, 33, 4.4, 4.6, rlaRad(g, 49, 31, 0, 6, ['#ffffff', '#e8ecf0', '#a8aeb8']), null, 1);
      rlaPoly(g, [[48.4, 34.4], [51.6, 34.4], [51, 41], [50, 42.6], [49, 41]], rlaLin(g, 48, 34, 52, 42, ['#f8d8c0', '#e0a8a0']), null, 0.7);
      for (const ex of [47.6, 52.4]) { g.fillStyle = '#10141a'; g.fillRect(ex - 0.5, 31.8, 1, 1); }
      g.strokeStyle = 'rgba(40,40,50,0.5)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(46.8, 31.2); g.lineTo(48.6, 31.6); g.moveTo(53.2, 31.2); g.lineTo(51.4, 31.6); g.stroke();
      // friends below, mending: a man on a rock
      rlaPoly(g, [[30, 101], [36, 90], [60, 88], [70, 101]], rlaLin(g, 0, 88, 0, 100, ['#4a4238', '#1e1a16']), 'rgba(0,0,0,0.6)');
      rlaMan(g, { x: 50, y: 92, s: 0.28, coat: '#2a3a5a', legs: '#2a2a30', hat: 'cap', face: -1, pose: 'raise' });
    },
    piper(g, R) {
      rlaSky(g, '#0e1a22', '#1e3a40', '#4a7a70', 60); rlaMoon(g, 78, 14, 5); rlaSea(g, 60, '#16302e', '#08141a', R, 'rgba(190,255,230,0.3)');
      // the drowned answering: heads and hands up out of the water about him
      const riser = (x, y, s) => { rlaMan(g, { x, y: y + 34 * s, s, coat: '#1e3a38', legs: '#1a2a2a', skin: '#6a9488', hat: 'none', face: x < 50 ? 1 : -1, pose: 'raise', eyes: '#9affd8', weed: '#2a5a3a', ragged: 1 }); g.fillStyle = rlaLin(g, 0, y, 0, y + 30 * s, ['rgba(16,40,42,0.4)', 'rgba(10,26,30,1)']); g.fillRect(x - 30 * s, y, 60 * s, 60 * s); g.strokeStyle = 'rgba(190,255,230,0.5)'; g.lineWidth = 0.6; rlaEll(g, x, y, 12 * s, 2.4 * s, false, 'rgba(190,255,230,0.5)', 0.6); };
      riser(12, 74, 0.5); riser(88, 72, 0.5); riser(24, 90, 0.66);
      rlaGlow(g, 54, 54, 40, '#3affb0', 0.25);
      const m = rlaMan(g, { x: 52, y: 98, s: 1.15, coat: '#2a4a4a', legs: '#1e3434', skin: '#8ab4a0', hat: 'bonnet', hatc: '#1e2a2e', face: 1, pose: 'carry', eyes: '#9affd8', weed: '#3a7a3a', ragged: 1 });
      // the pipes: a bag under his arm, three drones over his shoulder, the chanter to his lips
      const [hx, hy] = m.head;
      for (let i = 0; i < 3; i++) { rlaLimb(g, [[hx - 4, hy + 18], [hx - 16 - i * 5, hy - 14 + i * 6]], 2 - i * 0.3, '#1a1410'); rlaEll(g, hx - 16 - i * 5, hy - 15 + i * 6, 1.8, 1.4, '#d8d0b8', null, 0.6); }
      g.strokeStyle = '#a8302a'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(hx - 10, hy); g.quadraticCurveTo(hx - 14, hy + 8, hx - 10, hy + 14); g.stroke();
      rlaEll(g, hx - 2, hy + 22, 9, 7, rlaLit(g, hx - 11, hy + 15, hx + 7, hy + 29, '#3a2a48', 0.4), null, 1.1);
      g.save(); g.beginPath(); g.ellipse(hx - 2, hy + 22, 9, 7, 0, 0, 6.283); g.clip(); g.strokeStyle = 'rgba(160,60,60,0.6)'; g.lineWidth = 0.8; for (let i = -3; i < 4; i++) { g.beginPath(); g.moveTo(hx - 12 + i * 4, hy + 14); g.lineTo(hx - 4 + i * 4, hy + 30); g.moveTo(hx - 12, hy + 18 + i * 3); g.lineTo(hx + 8, hy + 18 + i * 3); g.stroke(); } g.restore();
      rlaLimb(g, [[hx + 5, hy + 3], [hx + 9, hy + 24]], 1.8, '#1a1410');
      // the tune, rippling out over the water
      g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(150,255,210,' + (0.5 - i * 0.1) + ')'; g.lineWidth = 0.9; g.beginPath(); g.arc(hx + 9, hy + 18, 8 + i * 7, -1.2, 0.6); g.stroke(); } g.restore();
    },
    deadcalm(g, R) {
      const hz = 60;
      rlaSky(g, '#0e0a22', '#22184a', '#4a3a70', hz); rlaStars(g, R, 40, hz); rlaMoon(g, 76, 16, 5.5);
      // the sea flat as glass: the sky again, upside down, and not a ripple in it
      g.save(); g.translate(0, hz * 2); g.scale(1, -1); g.globalAlpha = 0.55; rlaSky(g, '#0e0a22', '#22184a', '#4a3a70', hz); g.restore();
      g.fillStyle = rlaLin(g, 0, hz, 0, 100, ['rgba(40,30,80,0.2)', 'rgba(10,6,24,0.75)']); g.fillRect(0, hz, 100, 100 - hz);
      rlaEll(g, 76, 2 * hz - 16, 5, 5, 'rgba(230,226,255,0.55)', false); rlaGlow(g, 76, 2 * hz - 16, 14, '#c8c8ff', 0.35);
      // the ship becalmed, her sails hanging slack; and her twin in the glass
      const ship = () => {
        rlaPoly(g, [[18, 54], [84, 54], [78, 61], [24, 61]], rlaLin(g, 0, 54, 0, 61, ['#3a2a30', '#140c12']), 'rgba(4,2,8,0.8)', 1);
        for (const [x, h] of [[36, 42], [60, 46]]) {
          rlaLimb(g, [[x, 55], [x, 55 - h]], 1.8, '#1e141a'); for (const [y, w] of [[60 - h, 9], [70 - h, 11], [82 - h, 12]]) { rlaLimb(g, [[x - w, y], [x + w, y]], 1, '#1e141a');
            const d = w * 0.92; g.beginPath(); g.moveTo(x - d, y + 0.6); g.lineTo(x + d, y + 0.6); g.lineTo(x + d * 0.86, y + 9); for (let k = 5; k >= 0; k--) g.quadraticCurveTo(x - d * 0.86 + (k + 0.5) / 6 * d * 1.72, y + 10.6, x - d * 0.86 + k / 6 * d * 1.72, y + 9); g.closePath(); g.fillStyle = rlaLin(g, x - d, 0, x + d, 0, ['#c8c0d8', '#ece6f0', '#8a80a0']); g.fill(); g.strokeStyle = 'rgba(8,6,10,0.7)'; g.lineWidth = 0.8; g.stroke();
            g.strokeStyle = 'rgba(60,50,90,0.45)'; g.lineWidth = 0.5; for (let k = 1; k < 6; k++) { const fx = x - d * 0.86 + k / 6 * d * 1.72; g.beginPath(); g.moveTo(fx, y + 1); g.lineTo(fx, y + 9); g.stroke(); } }
          rlaLimb(g, [[x + 1, 55 - h], [x + 1.5, 59 - h]], 0.5, '#8a2a3a', false);
        }
        rlaLimb(g, [[84, 55], [96, 50]], 1.2, '#1e141a');
      };
      g.save(); g.translate(0, hz * 2 + 1); g.scale(1, -1); g.globalAlpha = 0.4; ship(); g.restore(); ship();
      g.strokeStyle = 'rgba(220,210,255,0.5)'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(0, hz + 1.2); g.lineTo(100, hz + 1.2); g.stroke();
      // the stillness laid on the circle: a ring of hush on the water
      g.save(); g.globalCompositeOperation = 'lighter'; rlaEll(g, 50, 82, 44, 9, false, 'rgba(200,180,255,0.55)', 1.2); rlaEll(g, 50, 82, 38, 7.4, false, 'rgba(200,180,255,0.25)', 0.8); g.restore();
    },
    carcass(g, R) {
      rlaSky(g, '#120a24', '#2e1a4a', '#5a2a4a', 70); rlaStars(g, R, 26, 66); rlaSea(g, 70, '#2a1a3a', '#0e0818', R, 'rgba(255,170,120,0.3)');
      rlaBank(g, 82, '#2e2632', R);
      // the ground it has set burning
      rlaGlow(g, 50, 92, 46, '#ff6a18', 0.6);
      for (let i = 0; i < 11; i++) { const x = 4 + i * 9.4 + (R() - 0.5) * 4, h = 8 + R() * 12; rlaFlame(g, x, 99, 4 + R() * 2, h, rlaLin(g, 0, 99 - h, 0, 99, ['#ffe080', '#ff8020', '#c02a10'])); rlaFlame(g, x, 99, 2, h * 0.55, '#fff0b0'); }
      // its arc down out of the night, a trail of sparks and smoke
      for (let i = 0; i < 9; i++) { const t = i / 9; rlaPuff(g, 4 + t * 34, 6 + t * t * 16 + (R() - 0.5) * 4, 3 + t * 4, 'rgba(120,90,110,0.5)'); }
      rlaSparks(g, 26, 16, 20, 18, '#ffc060', R);
      // the shell, black iron bound with hoops, fire jetting from its holes
      const cx = 54, cy = 44, r = 17;
      rlaGlow(g, cx, cy, 44, '#ff8020', 0.75);
      for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.82, hx = cx + Math.cos(a) * r * 0.86, hy = cy + Math.sin(a) * r * 0.86; g.save(); g.translate(hx, hy); g.rotate(a + Math.PI / 2); rlaFlame(g, 0, 0, 4, 14 + R() * 6, rlaLin(g, 0, -18, 0, 0, ['rgba(255,200,80,0)', '#ff9a30'])); rlaFlame(g, 0, 0, 2, 8, '#fff0b0'); g.restore(); }
      rlaEll(g, cx, cy, r, r, rlaRad(g, cx - 6, cy - 6, 1, r * 1.2, ['#7a7480', '#2e2a34', '#0a080c']), null, 1.4);
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.clip(); g.strokeStyle = '#18161c'; g.lineWidth = 2.6; for (const d of [-8, 8]) { g.beginPath(); g.ellipse(cx + d, cy, 3.4, r, 0, 0, 6.283); g.stroke(); } g.beginPath(); g.ellipse(cx, cy, r, 3.6, 0, 0, 6.283); g.stroke(); g.restore();
      for (const [a, d] of [[-2.2, 0.55], [-0.6, 0.5], [0.9, 0.6], [2.5, 0.45], [-1.4, 0.1]]) { const hx = cx + Math.cos(a) * r * d, hy = cy + Math.sin(a) * r * d; rlaGlow(g, hx, hy, 7, '#ffa030', 1); rlaEll(g, hx, hy, 2.4, 2.4, rlaRad(g, hx, hy, 0, 2.4, ['#fff8c0', '#ff9a20', '#7a2a08']), 'rgba(0,0,0,0.8)', 0.8); }
      g.fillStyle = 'rgba(255,240,220,0.25)'; rlaEll(g, cx - 7, cy - 8, 4, 2.4, 'rgba(255,240,220,0.25)', false, 0, -0.6);
    },
    springtide(g, R) {
      rlaSky(g, '#100a26', '#261a50', '#4a3470', 40); rlaStars(g, R, 26, 32); rlaMoon(g, 50, 12, 7);
      // the race risen in one long wall the width of the picture
      g.beginPath(); g.moveTo(-2, 100); g.lineTo(-2, 40); for (let x = 0; x <= 104; x += 8) g.quadraticCurveTo(x + 4, 30 + Math.sin(x * 0.2) * 2, x + 8, 34 + Math.sin(x * 0.13) * 3); g.lineTo(102, 100); g.closePath();
      g.fillStyle = rlaLin(g, 0, 30, 0, 100, ['#5ab0b0', '#2a6a80', '#16304a', '#0a1424']); g.fill(); g.strokeStyle = 'rgba(4,8,16,0.7)'; g.lineWidth = 1.1; g.stroke();
      g.save(); g.clip(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(180,255,240,0.22)'; g.lineWidth = 0.8; for (let i = 0; i < 10; i++) { const y = 40 + i * 6; g.beginPath(); g.moveTo(-2, y); for (let x = 0; x <= 104; x += 10) g.quadraticCurveTo(x + 5, y - 2 - (i % 3), x + 10, y + Math.sin(x + i) * 1.4); g.stroke(); } g.fillStyle = rlaRad(g, 50, 40, 2, 40, ['rgba(200,220,255,0.3)', 'rgba(0,0,0,0)']); g.fillRect(0, 0, 100, 100); g.restore();
      // the white crest along its top, spray
      g.strokeStyle = '#f0fffa'; g.lineCap = 'round'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-2, 38); for (let x = 0; x <= 104; x += 8) g.quadraticCurveTo(x + 4, 30 + Math.sin(x * 0.2) * 2, x + 8, 34 + Math.sin(x * 0.13) * 3); g.stroke();
      for (let i = 0; i < 40; i++) rlaEll(g, R() * 100, 26 + R() * 10, 0.5 + R() * 1.2, 0.5 + R() * 1.2, 'rgba(240,255,250,0.85)', false);
      rlaMist(g, 30, 6, '#e8fff8', 0.3, R);
      // walkers carried back in it, head over heels
      g.save(); g.translate(26, 58); g.rotate(-2.4); rlaMan(g, { x: 0, y: 12, s: 0.42, coat: '#8a3a2a', legs: '#3a3a44', skin: '#d8a880', hat: 'cap', face: 1, pose: 'run' }); g.restore();
      g.save(); g.translate(72, 52); g.rotate(2.2); rlaCrab(g, 0, 0, 0.5, '#c85a2a'); g.restore();
      g.save(); g.translate(52, 76); g.rotate(-0.9); rlaCrab(g, 0, 0, 0.4, '#c8702a'); g.restore();
      for (let i = 0; i < 3; i++) { const x = 20 + i * 30; g.strokeStyle = 'rgba(220,255,250,0.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 92); g.quadraticCurveTo(x + 6, 84, x + 16, 86); g.stroke(); rlaPoly(g, [[x + 16, 83], [x + 21, 86.4], [x + 16, 89]], 'rgba(220,255,250,0.6)', false); }
    },
    sickbay(g, R) {
      rlaSky(g, '#2a1e1a', '#6a4a34', '#c8884a', 56); rlaSea(g, 56, '#4a3a30', '#22180e', R, 'rgba(255,200,140,0.3)');
      rlaBank(g, 86, '#4a4036', R);
      // the mending ring on the rock about it
      g.save(); g.globalCompositeOperation = 'lighter'; rlaEll(g, 50, 90, 46, 7, rlaRad(g, 50, 90, 0, 46, ['rgba(120,255,140,0.4)', 'rgba(0,0,0,0)']), false); rlaEll(g, 50, 90, 44, 6.4, false, 'rgba(160,255,170,0.55)', 0.8); g.restore();
      // the tent: canvas over a ridge pole, its flaps tied back on a lit cot
      rlaPoly(g, [[8, 90], [50, 34], [92, 90]], rlaLin(g, 10, 34, 90, 90, ['#fff4e0', '#e0d0b0', '#8a7a60']), null, 1.3);
      rlaPoly(g, [[34, 90], [50, 48], [66, 90]], rlaRad(g, 50, 80, 2, 34, ['#fff0c0', '#d89a50', '#5a3a1a']), null, 1);
      rlaPoly(g, [[34, 90], [50, 48], [40, 66], [26, 90]], rlaLit(g, 26, 48, 50, 90, '#e8dcc0', 0.3), null, 1); rlaPoly(g, [[66, 90], [50, 48], [60, 66], [74, 90]], rlaLit(g, 50, 48, 74, 90, '#c8b898', 0.3), null, 1);
      rlaLimb(g, [[38, 80], [62, 80]], 3, '#e8e0d0'); rlaLimb(g, [[40, 82], [40, 88]], 1, '#5a3a20'); rlaLimb(g, [[60, 82], [60, 88]], 1, '#5a3a20'); rlaEll(g, 42, 77.6, 3, 2, '#f8f0e0', null, 0.6);
      g.strokeStyle = 'rgba(60,40,20,0.35)'; g.lineWidth = 0.6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(50, 34); g.lineTo(8 + i * 7, 90); g.moveTo(50, 34); g.lineTo(92 - i * 7, 90); g.stroke(); }
      for (const [a, b] of [[[50, 34], [4, 96]], [[50, 34], [96, 96]]]) { g.strokeStyle = 'rgba(30,20,10,0.6)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      // the green lamp over its door
      rlaLimb(g, [[50, 34], [50, 22]], 1.4, '#3a2818'); g.strokeStyle = '#1a1410'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(50, 22); g.lineTo(50, 25); g.stroke();
      rlaGlow(g, 50, 30, 34, '#60ff80', 0.8); rlaPoly(g, [[46.4, 25], [53.6, 25], [54.6, 34], [45.4, 34]], rlaRad(g, 50, 29, 0, 6, ['#f0fff0', '#80ff90', '#2a9a40']), '#10200e', 0.9); rlaPoly(g, [[45, 25.4], [50, 21.6], [55, 25.4]], '#2a2a24', null, 0.6);
      for (let i = 0; i < 14; i++) { const x = 14 + R() * 72, y = 12 + R() * 60; rlaGlow(g, x, y, 2.6, '#c8ffb0', 0.9); g.strokeStyle = 'rgba(220,255,200,0.7)'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(x - 1.4, y); g.lineTo(x + 1.4, y); g.moveTo(x, y - 1.4); g.lineTo(x, y + 1.4); g.stroke(); }
    },
    puntgun(g, R) {
      rlaSky(g, '#2a1e1c', '#6a4a38', '#d0904e', 64); rlaSun(g, 22, 60, 5, '#ffc890'); rlaSea(g, 64, '#5a4232', '#22180e', R, 'rgba(255,200,140,0.35)');
      // reeds at the water's edge
      for (let i = 0; i < 26; i++) { const x = R() * 100, y = 64 + R() * 6, h = 8 + R() * 10; rlaLimb(g, [[x, y + 2], [x + (R() - 0.5) * 3, y - h]], 0.8, '#3a2a18', false); if (R() < 0.4) rlaEll(g, x, y - h + 1, 0.9, 2.4, '#5a3a20', false); }
      // the flock it brings down, scattering
      rlaGull(g, 76, 14, 0.32, true, 0.3); rlaGull(g, 90, 26, 0.28, true, 1.2); rlaGull(g, 62, 8, 0.24, false, 0.8);
      g.save(); g.translate(84, 16); g.rotate(2.6); rlaGull(g, 0, 0, 0.3, false, -0.6); g.restore();
      for (let i = 0; i < 12; i++) { const x = 66 + R() * 30, y = 4 + R() * 28; g.fillStyle = '#e8e0d0'; rlaEll(g, x, y, 0.8, 0.3, 'rgba(240,236,226,0.8)', false, 0, R() * 3); }
      // the punt, long and low, and the great gun lying along it, cocked at the sky
      rlaPoly(g, [[2, 84], [74, 78], [80, 80], [78, 86], [6, 92]], rlaLit(g, 2, 78, 80, 92, '#6a4a2c', 0.4), null, 1.2); rlaLimb(g, [[4, 85], [76, 79]], 1, '#3a2614', false);
      rlaLimb(g, [[46, 82], [48, 72]], 2.4, '#4a3020');
      g.save(); g.translate(14, 84); g.rotate(-0.42);
      rlaPoly(g, [[-6, -4], [16, -3.4], [16, 3.4], [-6, 4]], rlaLit(g, -6, -4, 16, 4, '#6a4428', 0.4), null, 1);
      rlaPoly(g, [[12, -4], [84, -2.4], [84, 2.4], [12, 4]], rlaLin(g, 0, -4, 0, 4, ['#7a7a86', '#32323a', '#0c0c10']), null, 1.1);
      g.fillStyle = '#c8a050'; for (const x of [20, 40, 62]) g.fillRect(x, -3.6, 1.6, 7.2);
      rlaEll(g, 84, 0, 1.4, 2.6, '#08080a', false);
      rlaGlow(g, 90, 0, 14, '#ffb040', 1); rlaPoly(g, [[85, -2.6], [97, -6], [93, 0], [99, 5], [85, 2.6]], '#ffe8a0', false);
      for (let i = 0; i < 4; i++) rlaPuff(g, 100 + i * 6, -2 - i * 2, 5 + i * 2, 'rgba(230,214,196,0.55)');
      g.restore();
      // the fowler lying behind it
      rlaEll(g, 12, 82, 6, 3.4, rlaLit(g, 6, 78, 18, 86, '#4a4a3a', 0.4), null, 0.9); rlaEll(g, 18, 78.6, 2.6, 2.6, '#d8a880', null, 0.8); rlaPoly(g, [[15, 77.6], [17, 75], [22, 75.6], [21.6, 77.6]], '#3a3028', null, 0.6);
    },
  });
  // ---------- models ----------
  // a long pole held in a hand (a the arm group, s the person's size), tipped forward rx; things go on it at y up to about len * 0.8
  const pole = (a, s, len, rx) => { const p = rlGrp(a, [0, -0.38 * s, 0.05]); p.rotation.x = rx; rlAdd(p, gCyl(0.025, 0.028, len, 5), W(0x8a6a40), [0, len * 0.3, 0]); return p; };
  RL3_MODELS.flenser = TR => rlPerson({ s: 1.1, wide: 1.15, coat: 0x5a4a3a, sleeve: 0x5a4a3a, trou: 0x3a3028, skin: 0xd8a078, trim: 0x2a1a10,
    hat: (h, s) => { rlAdd(h, gSph(0.16 * s, 7), W(TR), [0, 0.06 * s, -0.01], null, [1, 0.72, 1]); rlAdd(h, gBox(0.22 * s, 0.11 * s, 0.1 * s), W(0x4a2a18), [0, -0.11 * s, 0.1 * s]); },
    extra: (b, s) => { rlAdd(b, gBox(0.36 * s, 0.66 * s, 0.03 * s), W(0xd8ccb0), [0, 0.56 * s, 0.15 * s]); for (const [x, y] of [[-0.06, 0.6], [0.08, 0.42], [0.02, 0.75]]) rlAdd(b, gBox(0.08 * s, 0.06 * s, 0.01), W(0x8a2420), [x * s, y * s, 0.17 * s]); rlGlowSpr(b, [0, 0.7 * s, 0], 0xff3018, 1.6, 'rage').visible = false; },
    right: (a, s) => { const p = pole(a, s, 1.5, 0.6); rlAdd(p, gBox(0.03, 0.42, 0.2), W(0xd0d4dc), [0, 1.18, 0.06], [0.35, 0, 0]); rlAdd(p, gBox(0.032, 0.14, 0.06), W(0x9a2420), [0, 1.04, 0.1], [0.35, 0, 0]); } });
  RL3_ANIM.flenser = (u, H) => { const r = H.P.rage; if (r) { r.visible = u.hp < u.max * 0.5; if (r.visible) r.scale.setScalar(1.4 + Math.sin(H.ph * 3) * 0.3); } };
  RL3_MODELS.duckfoot = TR => rlPerson({ coat: 0x3a4a3a, sleeve: 0x3a4a3a, trou: 0x2a2a30, skin: 0xd8a880, trim: TR,
    hat: (h, s) => { rlAdd(h, gCyl(0.3 * s, 0.3 * s, 0.05 * s, 3), W(0x1e1a1c), [0, 0.1 * s, 0], [0, Math.PI / 6, 0]); rlAdd(h, gCyl(0.13 * s, 0.15 * s, 0.13 * s, 8), W(0x1e1a1c), [0, 0.16 * s, 0]); rlAdd(h, gCyl(0.152 * s, 0.152 * s, 0.03 * s, 8), W(TR), [0, 0.12 * s, 0]); },
    extra: (b, s) => { for (let i = 0; i < 4; i++) rlAdd(b, gSph(0.022 * s, 4), W(0xc8a050), [0, (0.56 + i * 0.09) * s, 0.14 * s]); },
    right: (a, s) => { a.rotation.x = -1.3; const k = rlGrp(a, [0, -0.42 * s, 0.04]); k.rotation.x = 1.3; rlAdd(k, gBox(0.06, 0.16, 0.08), W(0x6a4428), [0, -0.06, 0]); rlAdd(k, gBox(0.14, 0.06, 0.1), W(0xc8a050), [0, 0.03, 0.06]); for (let i = 0; i < 4; i++) { const an = (i - 1.5) * 0.26, br = rlGrp(k, [0, 0.03, 0.08]); br.rotation.y = an; rlAdd(br, gCyl(0.022, 0.026, 0.42, 6), W(0x3a3a44), [0, 0, 0.21], [Math.PI / 2, 0, 0]); } },
    left: a => { a.rotation.x = -0.9; } });
  RL3_MODELS.lifeboatmen = TR => rlPerson({ s: 0.92, wide: 1.12, deep: 1.2, coat: 0x2a3448, sleeve: 0x2a3448, trou: 0x2a3448, skin: 0xd8a880, trim: TR,
    hat: (h, s) => { rlAdd(h, gCyl(0.15 * s, 0.17 * s, 0.13 * s, 8), W(0xf0c838), [0, 0.09 * s, 0]); rlAdd(h, gCyl(0.27 * s, 0.27 * s, 0.025 * s, 10), W(0xe8c030), [0, 0.04 * s, -0.05 * s], [-0.2, 0, 0]); },
    extra: (b, s) => { for (let i = 0; i < 5; i++) for (const z of [-1, 1]) rlAdd(b, gBox(0.085 * s, 0.34 * s, 0.05 * s), W(i % 2 ? 0xc89a58 : 0xd8ac68), [(-0.2 + i * 0.1) * s, 0.72 * s, z * 0.155 * s]); },
    right: (a, s) => { const p = pole(a, s, 1.2, 0.5); rlAdd(p, gBox(0.12, 0.3, 0.025), W(0xc8a070), [0, 0.86, 0]); } });
  RL3_MODELS.coxswain = TR => rlPerson({ s: 1.1, wide: 1.1, coat: 0x1e2a44, sleeve: 0x1e2a44, trou: 0x1a2030, skin: 0xd8a078, trim: 0x141418,
    hat: (h, s) => { rlAdd(h, gCyl(0.16 * s, 0.15 * s, 0.1 * s, 8), W(0x1a2236), [0, 0.11 * s, 0]); rlAdd(h, gCyl(0.162 * s, 0.162 * s, 0.03 * s, 8), W(TR), [0, 0.08 * s, 0]); rlAdd(h, gBox(0.18 * s, 0.02 * s, 0.1 * s), W(0x101010), [0, 0.07 * s, 0.14 * s]); rlAdd(h, gBox(0.24 * s, 0.13 * s, 0.1 * s), W(0xa8a8a0), [0, -0.1 * s, 0.09 * s]); },
    extra: (b, s) => { for (let i = 0; i < 3; i++) for (const x of [-0.07, 0.07]) rlAdd(b, gSph(0.022 * s, 4), W(0xe0b850), [x * s, (0.58 + i * 0.1) * s, 0.14 * s]); rlAdd(b, gBox(0.3 * s, 0.07 * s, 0.3 * s), W(0xd8d0c0), [0, 0.92 * s, 0]); },
    right: (a, s) => { a.rotation.x = -0.5; const l = rlLantern(a, [0, -0.5 * s, 0.04], s * 1.1, 0xffd070, 'lamp'); l.userData.swing = 1; },
    left: (a, s) => { const p = pole(a, s, 1.3, 0.3); rlAdd(p, gCone(0.03, 0.12, 5), W(0x8a8a90), [0, 0.88, 0]); rlAdd(p, gBox(0.02, 0.1, 0.06), W(0x8a8a90), [0, 0.8, 0.04], [0.6, 0, 0]); } });
  RL3_MODELS.whaler = TR => rlPerson({ coat: 0x3a4a62, sleeve: 0x3a4a62, trou: 0x2a2a30, skin: 0xd0a078, trim: 0x2a1e14, stripes: 0xc8c4b4,
    hat: (h, s) => { rlAdd(h, gSph(0.16 * s, 7), W(TR), [0, 0.06 * s, -0.01], null, [1, 0.72, 1]); rlAdd(h, gSph(0.05 * s, 5), W(TR), [0, 0.18 * s, 0]); rlAdd(h, gBox(0.22 * s, 0.11 * s, 0.1 * s), W(0x5a3a20), [0, -0.1 * s, 0.09 * s]); },
    extra: (b, s) => { const t = rlGrp(b, [0, 0.72 * s, -0.24 * s]); rlAdd(t, gCyl(0.15, 0.13, 0.26, 9), W(0x7a5030), [0, 0, 0]); rlAdd(t, gCyl(0.13, 0.13, 0.02, 9), W(0xd8c8a0), [0, 0.13, 0]); },
    right: (a, s) => { const p = pole(a, s, 1.3, 1.0); rlAdd(p, gCone(0.05, 0.2, 5), W(0xb8b8c0), [0, 1.0, 0]); rlAdd(p, gBox(0.12, 0.03, 0.02), W(0xb8b8c0), [0, 0.92, 0]); },
    left: (a, s) => { rlAdd(a, gTor(0.1, 0.02, 10), W(0xd8c8a0), [0, -0.44 * s, 0.04], [0, Math.PI / 2, 0]); } });
  RL3_MODELS.stelmo = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body');
    rlAdd(b, gIco(0.16, 1), W(0xb8dcff, { basic: 1 }), [0, 0, 0], null, null, 'orb');
    rlAdd(b, gSph(0.28, 10), W(0x2a60ff, { add: 1, op: 0.45 }), [0, 0, 0], null, null, 'halo');
    rlGlowSpr(b, [0, 0, 0], 0x2a5aff, 1.1, 'glow');
    const f = rlGrp(b, [0, 0.05, 0], 'flame'); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; rlAdd(f, gCone(0.07, 0.42, 5), W(0x4a8aff, { add: 1, op: 0.6 }), [Math.cos(a) * 0.08, 0.2, Math.sin(a) * 0.08], [Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3]); } rlAdd(f, gCone(0.09, 0.5, 6), W(0x9ac8ff, { add: 1, op: 0.7 }), [0, 0.24, 0]);
    const o = rlGrp(b, [0, 0, 0], 'orbit'); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; rlAdd(o, gSph(0.045, 5), W(TR, { basic: 1 }), [Math.cos(a) * 0.34, (i - 1) * 0.06, Math.sin(a) * 0.34]); }
    return g;
  };
  RL3_ANIM.stelmo = (u, H, x, y, t) => { const P = H.P; if (P.orb) P.orb.scale.setScalar(1 + Math.sin(t * 11 + H.ph) * 0.15); if (P.halo) P.halo.scale.setScalar(1 + Math.sin(t * 6 + H.ph) * 0.18); if (P.orbit) P.orbit.rotation.set(0.4, t * 4, 0); if (P.glow) P.glow.scale.setScalar(1.1 + Math.sin(t * 13 + H.ph) * 0.2); H.g.position.x += Math.sin(t * 1.3 + H.ph) * 0.15; };
  RL3_MODELS.wrestler = TR => rlPerson({ s: 1.16, wide: 1.38, deep: 1.2, coat: 0xece6d8, sleeve: 0xd8a078, trou: 0xece6d8, boot: 0x1a1410, skin: 0xd8a078, fist: 1.5,
    hat: (h, s) => { rlAdd(h, gSph(0.155 * s, 7), W(0x2a1a10), [0, 0.04 * s, -0.02 * s], null, [1, 0.7, 1]); rlAdd(h, gBox(0.2 * s, 0.04 * s, 0.05 * s), W(0x3a2414), [0, -0.05 * s, 0.14 * s]); },
    extra: (b, s) => { rlAdd(b, gBox(0.64 * s, 0.18 * s, 0.36 * s), W(TR), [0, 0.5 * s, 0]); for (const x of [-0.18, 0, 0.18]) rlAdd(b, gSph(0.03 * s, 4), W(0xe8c060), [x * s, 0.52 * s, 0.18 * s]); for (const sx of [-1, 1]) rlAdd(b, gSph(0.13 * s, 7), W(0xd8a078), [sx * 0.33 * s, 0.86 * s, 0]); },
    right: a => { a.rotation.x = -0.4; a.rotation.z = 0.25; }, left: a => { a.rotation.x = -0.4; a.rotation.z = -0.25; } });
  RL3_MODELS.bloater = TR => {
    const g = new THREE.Group(), b = rlGrp(g, [0, 0, 0], 'body'), sk = W(0x8aa894), dk = W(0x3a5a4e), wt = W(0xa0ffc0, { em: 0x40c070 });
    for (const sx of [-1, 1]) { const l = rlGrp(b, [sx * 0.18, 0.36, 0], sx < 0 ? 'legL' : 'legR'); rlAdd(l, gCyl(0.11, 0.1, 0.32, 7), dk, [0, -0.17, 0]); rlAdd(l, gBox(0.2, 0.08, 0.26), W(0x141a18), [0, -0.33, 0.03]); }
    rlAdd(b, gSph(0.52, 12), sk, [0, 0.82, 0], null, [1, 0.95, 0.92]);
    for (let i = 0; i < 4; i++) rlAdd(b, gTor(0.5 - Math.abs(i - 1.5) * 0.07, 0.035, 14), W(0x2a3c5a), [0, 0.62 + i * 0.15, 0], [Math.PI / 2, 0, 0], [1, 0.92, 1]);
    rlAdd(b, gTor(0.5, 0.05, 14), W(TR), [0, 0.98, 0], [Math.PI / 2, 0, 0], [0.98, 0.92, 1]);
    for (const [x, y, z, rz] of [[0.18, 0.8, 0.43, 0.5], [-0.24, 0.66, 0.38, -0.7], [0.02, 1.08, 0.4, 1.2], [0.36, 0.9, 0.22, -0.3]]) rlAdd(b, gBox(0.18, 0.035, 0.04), wt, [x, y, z], [0, 0, rz]);
    const hd = rlGrp(b, [0, 1.38, 0.04], 'head'); rlAdd(hd, gSph(0.15, 8), sk, [0, 0, 0]); for (const sx of [-1, 1]) rlAdd(hd, gSph(0.035, 5), W(0x9affd8, { em: 0x60e0a0 }), [sx * 0.06, 0.02, 0.13]); for (let i = 0; i < 5; i++) rlAdd(hd, gCone(0.03, 0.3, 4), W(0x3a6a34), [(-0.1 + i * 0.05), -0.04, -0.1], [0.3, 0, (i - 2) * 0.2]);
    for (const sx of [-1, 1]) { const a = rlGrp(b, [sx * 0.5, 1.08, 0], sx < 0 ? 'armL' : 'armR'); a.rotation.z = sx * 0.5; rlAdd(a, gCyl(0.09, 0.08, 0.38, 6), sk, [0, -0.18, 0]); rlAdd(a, gSph(0.09, 6), sk, [0, -0.38, 0]); }
    rlGlowSpr(b, [0, 0.82, 0.3], 0x7affb0, 0.7, 'seep');
    return g;
  };
  RL3_ANIM.bloater = (u, H, x, y, t) => { const P = H.P, k = 1 + Math.sin(t * 2.4 + H.ph) * 0.04 + (u.hp < u.max * 0.3 ? Math.sin(t * 9) * 0.03 : 0); if (P.body) P.body.scale.set(k, 1, k); if (P.seep) P.seep.scale.setScalar(0.6 + (1 - u.hp / u.max) * 0.9); };
  RL3_MODELS.albatross = TR => {
    const g = rlBird({ s: 1.35, col: 0xf6f6f2, wing: 0xeeeeea, tip: 0x26262c, head: 0xfafaf6, tail: 0xe8e8e4, bk: 0xe8c0a0, beak: 1.4, span: 1.85 }), b = g.getObjectByName('body');
    for (const n of ['wingL', 'wingR']) { const w = g.getObjectByName(n), sx = n === 'wingL' ? -1 : 1; rlAdd(w, gBox(0.85, 0.032, 0.1), W(0x3a3a40), [sx * 0.75, -0.005, -0.14]); }
    rlAdd(b, gTor(0.17, 0.03, 10), W(TR), [0, 0.06, 0.22]);
    rlGlowSpr(b, [0, -0.45, 0], 0x80ff90, 1.4, 'mend');
    return g;
  };
  RL3_ANIM.albatross = (u, H, x, y, t) => { const P = H.P; if (P.wingL) { const fl = Math.sin(t * 2.2 + H.ph) * 0.18; P.wingL.rotation.z = fl; P.wingR.rotation.z = -fl; } if (P.mend) P.mend.scale.setScalar(1.3 + Math.sin(t * 3 + H.ph) * 0.25); if (P.body) P.body.rotation.z = Math.sin(t * 0.9 + H.ph) * 0.12; };
  RL3_MODELS.piper = TR => {
    const g = rlPerson({ s: 1.02, skin: 0x8ab4a0, coat: 0x2a4a4a, sleeve: 0x2a4a4a, trou: 0x1e3434, trim: TR, boot: 0x1e2824,
      hat: (h, s) => { rlAdd(h, gCyl(0.19 * s, 0.17 * s, 0.07 * s, 9), W(0x1e2a2e), [0, 0.1 * s, -0.02 * s], [-0.25, 0, 0]); rlAdd(h, gSph(0.04 * s, 5), W(TR), [0, 0.16 * s, -0.02 * s]); for (let i = 0; i < 4; i++) rlAdd(h, gCone(0.03 * s, 0.26 * s, 4), W(0x3a6a34), [(-0.1 + i * 0.07) * s, -0.06 * s, -0.12 * s], [0.3, 0, (i - 1.5) * 0.2]); for (const sx of [-1, 1]) rlAdd(h, gSph(0.03 * s, 5), W(0x9affd8, { em: 0x60e0a0 }), [sx * 0.06 * s, 0.01, 0.13 * s]); },
      extra: (b, s) => { const p = rlGrp(b, [-0.2 * s, 0.86 * s, 0.1 * s], 'pipes'); rlAdd(p, gSph(0.17, 8), W(0x3a2a48), [0, 0, 0], null, [0.8, 0.9, 1.1]); rlAdd(p, gTor(0.12, 0.02, 10), W(TR), [0, 0, 0], [0, Math.PI / 2, 0]); for (let i = 0; i < 3; i++) { const d = rlGrp(p, [0.02 * i, 0.08, -0.04]); d.rotation.set(-0.5, 0, 0.35 - i * 0.22); rlAdd(d, gCyl(0.018, 0.022, 0.5 + i * 0.08, 5), W(0x1a1410), [0, 0.27, 0]); rlAdd(d, gCyl(0.035, 0.035, 0.04, 6), W(0xd8d0b8), [0, 0.54 + i * 0.04, 0]); } rlAdd(b, gCyl(0.018, 0.026, 0.42, 5), W(0x1a1410), [0, 0.88 * s, 0.24 * s], [0.5, 0, 0]); },
      right: a => { a.rotation.x = -0.9; a.rotation.z = 0.3; }, left: a => { a.rotation.x = -0.7; a.rotation.z = -0.4; } });
    g.getObjectByName('body').rotation.x = 0.1;
    return g;
  };
  RL3_ANIM.piper = (u, H, x, y, t) => { const P = H.P; if (P.pipes) P.pipes.scale.setScalar(1 + Math.sin(t * 5 + H.ph) * 0.06); if (P.body) P.body.rotation.z = Math.sin(t * 2 + H.ph) * 0.06; };
  RL3_MODELS.sickbay = TR => {
    const g = new THREE.Group(), cv = W(0xc8b898), cv2 = W(0xb0a080);
    rlAdd(g, gCyl(0.98, 0.98, 0.06, 16), W(TR), [0, 0.03, 0]);
    // the tent: a canvas prism on its ridge pole, its door a lit triangle at the front
    rlAdd(g, gCyl(0.78, 0.78, 1.4, 3), cv, [0, 0.39, -0.1], [-Math.PI / 2, 0, 0]);
    rlAdd(g, gCyl(0.03, 0.03, 1.6, 5), W(0x5a3a20), [0, 1.18, -0.1], [Math.PI / 2, 0, 0]);
    const tri = rlGeo('c3tentDoor', () => { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0, 0.86); s.closePath(); return new THREE.ShapeGeometry(s); });
    rlAdd(g, tri, W(0xffc870, { em: 0x8a5010, ds: 1 }), [0, 0.0, 0.61]);
    for (const sx of [-1, 1]) rlAdd(g, gBox(0.3, 0.9, 0.03), cv2, [sx * 0.44, 0.4, 0.66], [0, sx * -0.5, sx * 0.5]);
    rlAdd(g, gBox(0.36, 0.08, 0.6), W(0xf0e8d8), [0.0, 0.2, 0.5]); for (const z of [0.25, 0.75]) rlAdd(g, gBox(0.36, 0.16, 0.04), W(0x5a3a20), [0, 0.1, z]);
    rlAdd(g, gBox(0.03, 0.03, 0.3), W(0x3a2818), [0, 1.18, 0.72]);
    const l = rlLantern(g, [0, 1.06, 0.84], 1.3, 0x80ff90, 'lamp'); l.userData.swing = 1; rlGlowSpr(l, [0, 0, 0], 0x60ff80, 1.2, 'lglow');
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; rlAdd(g, gCyl(0.02, 0.02, 0.2, 4), W(0x5a3a20), [Math.cos(a) * 0.86, 0.1, Math.sin(a) * 0.86]); }
    return g;
  };
  RL3_ANIM.sickbay = (u, H, x, y, t) => { if (H.P.lglow) H.P.lglow.scale.setScalar(1.1 + Math.sin(t * 3 + H.ph) * 0.25); };
  RL3_MODELS.puntgun = TR => {
    const g = new THREE.Group(), wd = W(0x6a4a2c), wd2 = W(0x4a3220), ir = W(0x2e2e34);
    rlAdd(g, gCyl(0.92, 0.92, 0.06, 16), W(TR), [0, 0.03, 0]);
    rlAdd(g, gCyl(0.85, 0.88, 0.05, 16), W(0x3a5a5a), [0, 0.06, 0]);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; rlAdd(g, gCyl(0.015, 0.01, 0.4, 3), W(0x5a4a28), [Math.cos(a) * 0.82, 0.24, Math.sin(a) * 0.82], [Math.sin(a) * 0.2, 0, Math.cos(a) * 0.2]); }
    const gun = rlGrp(g, [0, 0.1, 0], 'gun');
    rlAdd(gun, gBox(0.6, 0.18, 1.9), wd, [0, 0.09, 0]); rlAdd(gun, gBox(0.5, 0.04, 1.8), wd2, [0, 0.19, 0]);
    rlAdd(gun, gBox(0.6, 0.16, 0.4), wd, [0, 0.12, 1.0], [-0.45, 0, 0]); rlAdd(gun, gBox(0.6, 0.16, 0.36), wd, [0, 0.12, -1.0], [0.45, 0, 0]);
    for (const sx of [-1, 1]) rlAdd(gun, gBox(0.04, 0.08, 1.9), W(TR), [sx * 0.31, 0.16, 0]);
    const bar = rlGrp(gun, [0, 0.36, 0], 'barrel'); bar.rotation.x = -0.48;
    rlAdd(bar, gCyl(0.07, 0.1, 2.1, 8), ir, [0, 0, 0.45], [Math.PI / 2, 0, 0]); rlAdd(bar, gTor(0.075, 0.025, 8), ir, [0, 0, 1.48]);
    for (const z of [-0.2, 0.4, 1.0]) rlAdd(bar, gTor(0.095, 0.018, 8), W(0xc8a050), [0, 0, z]);
    rlAdd(bar, gBox(0.12, 0.14, 0.5), W(0x6a4428), [0, -0.02, -0.75]);
    rlAdd(gun, gBox(0.08, 0.22, 0.08), wd2, [0, 0.28, 0.35]);
    return g;
  };
})();
