/* Rendu canvas : décors pré-calculés, personnages vectoriels. Tout est dessiné par le code. */
var ENCRE = '#170f1f';
var THEMES = {
  atrium: { fond: ['#12333d', '#1d5057'], mur: '#24626a', haut: '#f4d9a0', bloc: '#d8674f', bloc2: '#b94c40', motif: '#ee9270', pl: '#f0bf5a', ombre: 0.12, lueur: '#ffe3a8' },
  galerie: { fond: ['#2a1633', '#45224a'], mur: '#54295a', haut: '#e2a64a', bloc: '#8c4a2c', bloc2: '#703720', motif: '#a96036', pl: '#c98c42', ombre: 0.5, lueur: '#ffd98a' },
  soussol: { fond: ['#0a141f', '#14283a'], mur: '#1b3448', haut: '#9fb7b0', bloc: '#3e5a64', bloc2: '#2e4650', motif: '#58777f', pl: '#c46a3a', ombre: 0.34, lueur: '#ffc27a' },
  archives: { fond: ['#14231c', '#25402f'], mur: '#2c4a37', haut: '#c9a56a', bloc: '#5b3b28', bloc2: '#47301f', motif: '#7c5436', pl: '#a8784a', ombre: 0.2, lueur: '#ffe0a0' },
  scene: { fond: ['#2b0712', '#5a0f20'], mur: '#701528', haut: '#d9a441', bloc: '#4a2a23', bloc2: '#38201b', motif: '#6a3d30', pl: '#d9a441', ombre: 0.16, lueur: '#ffd27a' }
};
function Dessin(cv) { this.cv = cv; this.c = cv.getContext('2d', { alpha: false }); this.cam = { x: 0, y: 0 }; this.sec = 0; this.parts = []; this.noirA = 0; this.flash = 0; this.dk = document.createElement('canvas'); this.dc = this.dk.getContext('2d'); this.halo = this.fairehalo(); this.t = 0; this.tag = []; }
var D = Dessin.prototype;
function toile(w, h, s) { var c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); var x = c.getContext('2d'); x.scale(s, s); return [c, x]; }
function alea(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function trait(c, l) { c.beginPath(); c.moveTo(l[0], l[1]); for (var i = 2; i < l.length; i += 2) c.lineTo(l[i], l[i + 1]); }
function rond(c, x, y, r, r2) { c.beginPath(); c.ellipse(x, y, r, r2 === undefined ? r : r2, 0, 0, 6.2832); }
D.fairehalo = function () { var a = toile(128, 128, 1), g = a[1].createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.45, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); a[1].fillStyle = g; a[1].fillRect(0, 0, 128, 128); return a[0]; };

D.taille = function (w, h) {
  var a = w / h, min = a >= 1 ? 660 : 450; this.vh = Math.max(388, min / a); this.vw = this.vh * a;
  var dpr = Math.min(window.devicePixelRatio || 1, 3), ph = Math.min(h * dpr, 900, 1700 / a) * (this.q || 1);
  this.s = ph / this.vh; this.cv.width = Math.round(this.vw * this.s); this.cv.height = Math.round(this.vh * this.s);
  this.dk.width = Math.ceil(this.vw / 4); this.dk.height = Math.ceil(this.vh / 4);
  if (this.W) this.prepare(this.W);
};

/* ================= Décors ================= */
D.prepare = function (W) {
  this.W = W; this.th = THEMES[W.def.theme]; this.parts = []; this.tag = []; this.noirA = 0;
  var s = Math.min(this.s, 2), i, self = this;
  this.chunks = []; var CW = 16; this.CW = CW * T;
  for (var cy = 0; cy < Math.ceil(W.h / 16); cy++) for (var cx = 0; cx < Math.ceil(W.w / CW); cx++) {
    var plein = false; for (var y = cy * 16; y < Math.min(W.h, cy * 16 + 16) && !plein; y++) for (var x = cx * CW; x < Math.min(W.w, cx * CW + CW); x++) if (W.g[y * W.w + x]) { plein = true; break; }
    this.chunks.push({ x: cx * CW * T, y: cy * 16 * T, cx: cx, cy: cy, c: null, plein: plein });
  }
  this.LW = 1280; this.LH = 800;
  this.plans = [[0.18, 0.12], [0.42, 0.3]].map(function (f, n) {
    var a = toile(self.LW, self.LH, Math.min(s, 1.5)); self['fond_' + W.def.theme](a[1], n, false);
    return { c: a[0], fx: f[0], fy: f[1] };
  });
  this.pluie = null;
  if (W.def.theme === 'galerie') { var a = toile(this.LW, this.LH, Math.min(s, 1.5)); this.fond_galerie(a[1], 1, true); this.pluie = a[0]; }
  this.spr = {}; this.cam.x = clamp(W.p.x - this.vw / 2, 0, Math.max(0, W.w * T - this.vw)); this.cam.y = clamp(W.p.y - this.vh * 0.6, 0, Math.max(0, W.h * T - this.vh));
  for (i = 0; i < this.chunks.length; i++) { var k = this.chunks[i]; if (k.plein && Math.abs(k.x - W.p.x) < 1400 && Math.abs(k.y - W.p.y) < 900) this.chunk(k); }
};
D.chunk = function (k) {
  var a = toile(this.CW + 8, 16 * T + 8, Math.min(this.s, 2)), c = a[1], W = this.W, th = this.th, x, y; c.translate(4, 4); c.translate(-k.x, -k.y); k.c = a[0];
  var x0 = k.cx * 16, y0 = k.cy * 16, g = function (i, j) { return i < 0 || i >= W.w ? 1 : j < 0 ? 0 : j >= W.h ? 1 : W.g[j * W.w + i]; };
  for (y = y0; y < Math.min(W.h, y0 + 16); y++) for (x = x0; x < Math.min(W.w, x0 + 16); x++) {
    var t = g(x, y), X = x * T, Y = y * T;
    if (t === DUR) {
      c.fillStyle = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? th.bloc : th.bloc2; c.fillRect(X, Y, T, T);
    } else if (t === PLANCHE) {
      c.fillStyle = th.pl; c.fillRect(X, Y, T, 9); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(X, Y + 1, T, 2.5); c.fillStyle = 'rgba(20,8,20,.32)'; c.fillRect(X, Y + 7, T, 3);
      if (g(x - 1, y) !== PLANCHE || g(x + 1, y) !== PLANCHE) { var d = g(x - 1, y) !== PLANCHE ? 7 : T - 7; c.strokeStyle = ENCRE; c.lineWidth = 3; trait(c, [X + d, Y + 9, X + d, Y + 19, X + T / 2, Y + 9]); c.stroke(); }
      c.strokeStyle = ENCRE; c.lineWidth = 2.2; trait(c, [X, Y, X + T, Y]); c.stroke(); trait(c, [X, Y + 10, X + T, Y + 10]); c.stroke();
      if (g(x - 1, y) !== PLANCHE) { trait(c, [X, Y, X, Y + 10]); c.stroke(); } if (g(x + 1, y) !== PLANCHE) { trait(c, [X + T, Y, X + T, Y + 10]); c.stroke(); }
    }
  }
  for (y = y0; y < y0 + 16; y += 2) for (x = x0; x < x0 + 16; x += 2) if (g(x, y) === 1 && g(x + 1, y) === 1 && g(x, y + 1) === 1 && g(x + 1, y + 1) === 1 && y < W.h) this.motif(c, x * T, y * T, alea(x * 13 + y * 7));
  for (y = y0; y < Math.min(W.h, y0 + 16); y++) for (x = x0; x < Math.min(W.w, x0 + 16); x++) {
    if (g(x, y) !== DUR) continue; X = x * T; Y = y * T;
    var h = g(x, y - 1) !== DUR, b = g(x, y + 1) !== DUR, l = g(x - 1, y) !== DUR, r = g(x + 1, y) !== DUR;
    if (h) { c.fillStyle = th.haut; c.fillRect(X, Y, T, 9); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(X, Y + 1.5, T, 2.5); c.fillStyle = 'rgba(20,8,20,.28)'; c.fillRect(X, Y + 9, T, 5);
      if (alea(x * 3 + y) > 0.72) { c.fillStyle = th.haut; c.beginPath(); c.moveTo(X + 6, Y + 8); c.quadraticCurveTo(X + 9, Y + 20, X + 13, Y + 16); c.quadraticCurveTo(X + 17, Y + 14, X + 18, Y + 8); c.fill(); } }
    if (b) { c.fillStyle = 'rgba(10,4,14,.3)'; c.fillRect(X, Y + T - 7, T, 7); }
    if (l) { c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(X, Y + (h ? 9 : 0), 4, T); } if (r) { c.fillStyle = 'rgba(10,4,14,.22)'; c.fillRect(X + T - 5, Y + (h ? 9 : 0), 5, T); }
    c.strokeStyle = ENCRE; c.lineWidth = 2.6; c.lineCap = 'round';
    if (h) { trait(c, [X, Y, X + T, Y]); c.stroke(); } if (b) { trait(c, [X, Y + T, X + T, Y + T]); c.stroke(); }
    if (l) { trait(c, [X, Y, X, Y + T]); c.stroke(); } if (r) { trait(c, [X + T, Y, X + T, Y + T]); c.stroke(); }
  }
};
D.motif = function (c, X, Y, a) {
  var th = this.th, n = this.W.def.theme, m = X + T, q = Y + T; c.save(); c.strokeStyle = 'rgba(20,8,20,.25)'; c.lineWidth = 1.6; c.strokeRect(X + 1, Y + 1, 62, 62); c.fillStyle = th.motif; c.strokeStyle = th.motif; c.lineWidth = 4;
  if (n === 'atrium') { if (a < 0.25) { rond(c, m, q, 13); c.stroke(); } else if (a < 0.5) { trait(c, [m, q - 14, m + 14, q + 11, m - 14, q + 11]); c.closePath(); c.stroke(); } else if (a < 0.7) { c.strokeRect(m - 11, q - 11, 22, 22); } else { c.beginPath(); c.arc(m, q - 2, 13, 0.3, 2.84); c.stroke(); } }
  if (n === 'galerie') { c.lineWidth = 2; for (var i = 0; i < 4; i++) { trait(c, [X + 3, Y + 8 + i * 16, X + 61, Y + 8 + i * 16]); c.stroke(); } c.fillRect(X + 10 + a * 36, Y + 9, 3, 14); c.fillRect(X + 48 - a * 36, Y + 41, 3, 14); }
  if (n === 'soussol') { [[8, 8], [56, 8], [8, 56], [56, 56]].forEach(function (p) { rond(c, X + p[0], Y + p[1], 3); c.fill(); }); if (a > 0.7) { c.lineWidth = 3; for (var j = 0; j < 4; j++) { trait(c, [X + 18, Y + 20 + j * 8, X + 46, Y + 20 + j * 8]); c.stroke(); } } }
  if (n === 'archives') { c.lineWidth = 2.5; rr(c, X + 6, Y + 8, 52, 22, 3); c.stroke(); rr(c, X + 6, Y + 35, 52, 22, 3); c.stroke(); c.fillStyle = '#e4cf9e'; c.fillRect(X + 24, Y + 13, 16, 7); c.fillRect(X + 24, Y + 40, 16, 7); c.fillStyle = '#c9a56a'; c.fillRect(X + 27, Y + 23, 10, 3); c.fillRect(X + 27, Y + 50, 10, 3); }
  if (n === 'scene') { c.lineWidth = 2; for (var k = 0; k < 4; k++) { trait(c, [X + 8 + k * 16, Y + 3, X + 8 + k * 16, Y + 61]); c.stroke(); } }
  c.restore();
};
/* Plans de fond : n=0 lointain, n=1 moyen. Bande répétée de 1280 x 800, le sol est vers y=640. */
function degrade(c, a, b, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h); }
D.fond_atrium = function (c, n) {
  var i, th = this.th;
  if (n === 0) {
    degrade(c, th.fond[0], th.fond[1], 1280, 800);
    c.fillStyle = 'rgba(190,232,226,.13)'; for (i = 0; i < 4; i++) { var x = i * 320; c.beginPath(); c.moveTo(x + 40, 420); c.lineTo(x + 40, 190); c.arc(x + 160, 190, 120, Math.PI, 0); c.lineTo(x + 280, 420); c.closePath(); c.fill(); }
    c.strokeStyle = '#12333d'; c.lineWidth = 8; for (i = 0; i < 4; i++) { x = i * 320 + 160; trait(c, [x, 70, x, 420]); c.stroke(); trait(c, [x - 120, 250, x + 120, 250]); c.stroke(); trait(c, [x - 120, 340, x + 120, 340]); c.stroke(); }
    rond(c, 480, 170, 34); c.fillStyle = 'rgba(255,244,214,.75)'; c.fill();
    c.fillStyle = 'rgba(9,28,34,.55)'; /* grande roue de cubes et toboggan */
    c.beginPath(); c.moveTo(760, 660); c.bezierCurveTo(820, 520, 900, 560, 930, 440); c.lineTo(960, 440); c.bezierCurveTo(930, 600, 850, 580, 800, 660); c.fill(); c.fillRect(930, 440, 12, 220); c.fillRect(980, 440, 12, 220); c.fillRect(925, 432, 72, 14);
    [[120, 600], [190, 600], [155, 530], [1100, 600], [1170, 600], [1240, 600], [1135, 530], [1205, 530], [1170, 460]].forEach(function (p) { rr(c, p[0], p[1], 64, 64, 6); c.fill(); });
  } else {
    /* mur de patères, toutes occupées */
    for (i = 0; i < 2; i++) { var y = 330 + i * 150; c.fillStyle = 'rgba(20,48,54,.75)'; c.fillRect(0, y, 1280, 12);
      for (var k = 0; k < 16; k++) { x = k * 80 + 30 + (i ? 40 : 0); if (x > 1270) continue; var col = ['#b85a48', '#d2a24b', '#6d8f7d', '#8a5a78', '#4d7f97'][Math.floor(alea(k * 7 + i * 31) * 5)]; c.globalAlpha = 0.78; c.fillStyle = col; var hh = 62 + alea(k + i * 9) * 18;
        c.beginPath(); c.moveTo(x - 9, y + 16); c.quadraticCurveTo(x, y + 8, x + 9, y + 16); c.lineTo(x + 22, y + 34); c.lineTo(x + 18, y + 54); c.lineTo(x + 13, y + 46); c.lineTo(x + 17, y + 14 + hh); c.lineTo(x - 17, y + 14 + hh); c.lineTo(x - 13, y + 46); c.lineTo(x - 18, y + 54); c.lineTo(x - 22, y + 34); c.closePath(); c.fill();
        c.fillStyle = 'rgba(15,20,30,.35)'; c.fillRect(x - 1, y + 20, 2, hh - 8); rond(c, x + 5, y + 36, 2); c.fill(); rond(c, x + 5, y + 50, 2); c.fill(); c.globalAlpha = 1; } }
  }
};
D.fond_galerie = function (c, n, pluie) {
  var i, th = this.th;
  if (n === 0) { degrade(c, th.fond[0], th.fond[1], 1280, 800); c.fillStyle = 'rgba(255,190,120,.05)'; for (i = 0; i < 16; i++) c.fillRect(i * 80, 0, 38, 800); c.fillStyle = 'rgba(18,6,24,.5)'; for (i = 0; i < 4; i++) { rr(c, i * 320 + 60, 250, 24, 420, 4); c.fill(); rr(c, i * 320 + 48, 240, 48, 18, 4); c.fill(); } return; }
  for (i = 0; i < 6; i++) {
    var x = i * 213 + 30, y = 330 + (i % 2) * 90, w = 130, h = 100; c.save(); c.translate(x + w / 2, y + h / 2); c.rotate((alea(i * 5) - 0.5) * 0.09); c.translate(-w / 2, -h / 2);
    c.fillStyle = 'rgba(10,3,14,.4)'; c.fillRect(-6, 0, w + 20, h + 18); c.fillStyle = '#b98436'; c.fillRect(-9, -9, w + 18, h + 18); c.fillStyle = '#7e5420'; c.fillRect(-3, -3, w + 6, h + 6);
    c.fillStyle = pluie ? '#7e8aa6' : '#e9dcb8'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
    if (pluie) { c.fillStyle = '#4c5673'; rond(c, 40, 20, 26, 14); c.fill(); rond(c, 74, 16, 34, 16); c.fill(); c.strokeStyle = '#dfe9ff'; c.lineWidth = 2; for (var k = 0; k < 16; k++) { var a = 10 + alea(k * 3 + i) * 112, b = 34 + alea(k * 9 + i) * 48; trait(c, [a, b, a - 4, b + 12]); c.stroke(); } }
    else { c.fillStyle = '#f2b32c'; rond(c, 98, 24, 14); c.fill(); c.strokeStyle = '#f2b32c'; c.lineWidth = 3; for (k = 0; k < 8; k++) { a = k * 0.785; trait(c, [98 + Math.cos(a) * 18, 24 + Math.sin(a) * 18, 98 + Math.cos(a) * 25, 24 + Math.sin(a) * 25]); c.stroke(); } }
    c.strokeStyle = pluie ? '#3c4a43' : '#5f9a55'; c.lineWidth = 5; trait(c, [4, 84, 126, 82]); c.stroke(); c.strokeStyle = '#4b3148'; c.lineWidth = 3;
    if (i % 3 === 0) { rond(c, 40, 62, 12, 7); c.stroke(); rond(c, 56, 54, 6); c.stroke(); trait(c, [33, 68, 33, 80]); c.stroke(); trait(c, [46, 68, 46, 80]); c.stroke(); trait(c, [28, 58, 20, 50]); c.stroke(); }
    else if (i % 3 === 1) { rond(c, 44, 48, 8); c.stroke(); trait(c, [44, 56, 44, 72, 38, 82]); c.stroke(); trait(c, [44, 72, 50, 82]); c.stroke(); trait(c, [32, 62, 56, 62]); c.stroke(); }
    else { c.strokeRect(30, 52, 34, 28); trait(c, [26, 54, 47, 36, 68, 54]); c.stroke(); }
    c.fillStyle = '#120914'; c.beginPath(); c.moveTo(14, h + 7); c.quadraticCurveTo(17, h + 46, 20, h + 58 + i * 5); c.quadraticCurveTo(25, h + 40, 25, h + 7); c.fill();
    c.restore();
  }
};
D.fond_soussol = function (c, n) {
  var i, th = this.th, x;
  if (n === 0) { degrade(c, th.fond[0], th.fond[1], 1280, 800); degrade(c, th.fond[1], th.fond[0], 1280, 400); degrade(c, th.fond[0], th.fond[0], 1280, 800);
    c.fillStyle = th.fond[1]; for (i = 0; i < 32; i++) for (var j = 0; j < 20; j++) if (alea(i * 7 + j * 3) > 0.35) c.fillRect(i * 40 + (j % 2 ? 20 : 0) + 2, j * 40 + 2, 36, 36);
    c.strokeStyle = 'rgba(181,83,46,.38)'; c.lineWidth = 22; trait(c, [200, 0, 200, 800]); c.stroke(); trait(c, [980, 0, 980, 800]); c.stroke(); c.lineWidth = 14; trait(c, [0, 260, 200, 260]); c.stroke(); trait(c, [980, 560, 1280, 560]); c.stroke(); trait(c, [200, 700, 980, 700]); c.stroke(); return; }
  /* cuves étiquetées par jour, la plus ancienne porte H.V. */
  var noms = ['H.V.', '1', '2', '3', '4', '5'];
  for (i = 0; i < 6; i++) { x = i * 213 + 34; var y = i % 2 ? 60 : 440, w = 128, h = 250; c.globalAlpha = 0.9;
    c.fillStyle = 'rgba(120,170,170,.2)'; rr(c, x, y, w, h, 40); c.fill(); c.save(); rr(c, x + 6, y + 6, w - 12, h - 12, 34); c.clip(); c.fillStyle = '#0c0712'; c.fillRect(x, y + 50 + alea(i) * 50, w, h); c.fillStyle = 'rgba(150,110,190,.35)'; c.fillRect(x, y + 50 + alea(i) * 50, w, 4); c.restore();
    c.strokeStyle = '#5b7a80'; c.lineWidth = 6; rr(c, x, y, w, h, 40); c.stroke(); c.lineWidth = 9; c.strokeStyle = '#8a4a2c'; trait(c, [x + w / 2, y, x + w / 2, y - 60]); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, x + 16, y + 26, 10, h - 70, 5); c.fill(); c.fillStyle = '#d9caa0'; rr(c, x + 30, y + 150, 68, 34, 3); c.fill(); c.fillStyle = ENCRE; c.font = '700 22px Andika, sans-serif'; c.textAlign = 'center'; c.fillText(noms[i], x + 64, y + 175); c.globalAlpha = 1; }
};
D.fond_archives = function (c, n) {
  var i, j, k, th = this.th;
  if (n === 0) { degrade(c, th.fond[0], th.fond[1], 1280, 800); c.fillStyle = 'rgba(8,16,12,.55)'; for (i = 0; i < 8; i++) { c.fillRect(i * 160 + 6, 60, 12, 740); for (j = 0; j < 9; j++) { c.fillRect(i * 160, 100 + j * 76, 160, 8); for (k = 0; k < 9; k++) if (alea(i * 50 + j * 10 + k) > 0.2) c.fillRect(i * 160 + 24 + k * 15, 100 + j * 76 - 34 - alea(k + j * i) * 22, 11, 60); } } return; }
  for (i = 0; i < 4; i++) { var x = i * 320 + 20; c.fillStyle = 'rgba(54,34,22,.92)'; c.fillRect(x, 260, 210, 540); c.fillStyle = 'rgba(16,24,18,.8)'; for (j = 0; j < 6; j++) c.fillRect(x + 10, 272 + j * 88, 190, 76);
    for (j = 0; j < 6; j++) for (k = 0; k < 11; k++) { var a = alea(i * 97 + j * 13 + k); if (a < 0.14) continue; var h = 40 + a * 28; c.fillStyle = ['#b5a274', '#8e7b52', '#7a3a34', '#cdbd90', '#5b6b52'][Math.floor(a * 5)]; c.globalAlpha = 0.8; c.fillRect(x + 14 + k * 17, 348 + j * 88 - h, 14, h); c.fillStyle = 'rgba(20,10,20,.5)'; c.fillRect(x + 17 + k * 17, 348 + j * 88 - h + 10, 8, 3); c.globalAlpha = 1; }
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 5; trait(c, [x + 236, 800, x + 262, 250]); c.stroke(); trait(c, [x + 268, 800, x + 288, 250]); c.stroke(); c.lineWidth = 3; for (j = 0; j < 12; j++) { trait(c, [x + 238 + j * 2, 770 - j * 44, x + 270 + j * 1.6, 770 - j * 44]); c.stroke(); } }
};
D.fond_scene = function (c, n) {
  var i, th = this.th;
  if (n === 0) { degrade(c, th.fond[0], th.fond[1], 1280, 800); for (i = 0; i < 32; i++) { var g = c.createLinearGradient(i * 40, 0, i * 40 + 40, 0); g.addColorStop(0, 'rgba(15,0,8,.55)'); g.addColorStop(0.5, 'rgba(190,40,60,.26)'); g.addColorStop(1, 'rgba(15,0,8,.55)'); c.fillStyle = g; c.fillRect(i * 40, 0, 40, 800); } return; }
  c.strokeStyle = 'rgba(24,6,12,.85)'; c.lineWidth = 3; for (i = 0; i < 10; i++) { var x = i * 128 + 40; trait(c, [x, 0, x, 180 + alea(i) * 160]); c.stroke(); c.fillStyle = 'rgba(24,6,12,.85)'; rr(c, x - 13, 180 + alea(i) * 160, 26, 38, 8); c.fill(); }
  c.fillStyle = 'rgba(28,6,14,.8)'; for (i = 0; i < 26; i++) { x = i * 49 + 8; c.beginPath(); c.arc(x + 17, 640, 19, Math.PI, 0); c.fill(); c.fillRect(x - 2, 640, 38, 160); }
  c.fillStyle = 'rgba(217,164,65,.35)'; c.fillRect(0, 210, 1280, 5);
};

/* ================= Personnages ================= */
/* Biscuit : oiseau de porcelaine brute, étiquette REBUT */
D.biscuit = function (c, x, y, o) {
  o = o || {}; var d = o.dir || 1, t = o.t || 0, run = o.run || 0, air = o.air, s = o.sq || 0;
  c.save(); c.translate(x, y); c.scale(d * (1 + s), 1 - s); if (o.rot) c.rotate(o.rot); c.lineJoin = c.lineCap = 'round';
  var b = o.sol === false ? 0 : Math.abs(Math.sin(run)) * 2.2, a1 = Math.sin(run) * 0.8, a2 = -a1; if (air) { a1 = 0.7; a2 = -0.35; }
  c.strokeStyle = '#c98f5a'; c.lineWidth = 2.6;
  [[-3.5, a1], [3, a2]].forEach(function (l) { var fx = l[0] + Math.sin(l[1]) * 9, fy = Math.min(0, -1 - Math.max(0, Math.sin(l[1])) * 3); trait(c, [l[0], -9 - b, l[0] + Math.sin(l[1]) * 4, -5 - b * 0.5, fx, fy, fx + 4.5, fy]); c.stroke(); });
  c.translate(0, -b); c.strokeStyle = ENCRE; c.lineWidth = 2;
  c.fillStyle = '#d9d2cc'; c.beginPath(); c.moveTo(-8, -15); c.quadraticCurveTo(-15, -17, -20, -24 + Math.sin(t * 5) * 1.2); c.quadraticCurveTo(-13, -12, -7, -9); c.closePath(); c.fill(); c.stroke(); /* queue */
  var g = c.createLinearGradient(-10, -30, 9, -5); g.addColorStop(0, '#fffdf8'); g.addColorStop(0.6, '#f1ebe4'); g.addColorStop(1, '#c4bbc2'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-10, -14); c.bezierCurveTo(-11, -23, -6, -32, 2, -32); c.bezierCurveTo(9, -32, 11, -26, 10, -21); c.bezierCurveTo(12, -11, 7, -5, 0, -5); c.bezierCurveTo(-6, -5, -10, -8, -10, -14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#e3a56e'; c.beginPath(); c.moveTo(9, -27); c.quadraticCurveTo(15, -26, 19, -22.5); c.quadraticCurveTo(14, -21, 9.6, -21.5); c.closePath(); c.fill(); c.stroke();
  if (o.sourire) { c.strokeStyle = '#d0213c'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(5, -19); c.quadraticCurveTo(12, -15, 19, -24); c.stroke(); c.strokeStyle = ENCRE; c.lineWidth = 2; }
  c.fillStyle = ENCRE; if (o.cligne) { c.lineWidth = 1.8; trait(c, [2, -26, 6, -26]); c.stroke(); } else { rond(c, 4, -26, 1.9, 2.4); c.fill(); }
  c.lineWidth = 1.8; c.fillStyle = '#e8e1da'; c.save(); c.translate(-3, -18); c.rotate(air ? -0.9 + Math.sin(t * 26) * 0.35 : 0.15 + Math.sin(run) * 0.15); c.beginPath(); c.moveTo(3, -3); c.quadraticCurveTo(-7, -4, -10, 5); c.quadraticCurveTo(-2, 8, 4, 3); c.closePath(); c.fill(); c.stroke(); c.restore();
  /* fêlures = coups reçus */
  c.strokeStyle = '#3a2740'; c.lineWidth = 1.3; var f = o.felures || 0; if (f > 0) { trait(c, [-1, -31, 0, -27, -3, -25, -2, -22]); c.stroke(); } if (f > 1) { trait(c, [9, -15, 5, -14, 6, -10, 2, -9]); c.stroke(); } if (f > 2) { trait(c, [-9, -13, -5, -12, -6, -8]); c.stroke(); }
  c.restore();
};
D.etiquette = function (c, p, dt) {
  /* petite corde + étiquette qui flotte derrière */
  var n = 5, ax = p.x + 10 - p.dir * 3, ay = p.y + 11, q = this.tag, i; if (q.length !== n || Math.abs(q[0].x - ax) > 200) { q.length = 0; for (i = 0; i < n; i++) q.push({ x: ax - p.dir * i * 4, y: ay + i }); }
  q[0].x = ax; q[0].y = ay; for (i = 1; i < n; i++) { q[i].y += (30 + Math.sin(this.t * 6 + i) * 12) * dt; q[i].x -= p.dir * 14 * dt; var dx = q[i].x - q[i - 1].x, dy = q[i].y - q[i - 1].y, d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, 4.6 / d); q[i].x = q[i - 1].x + dx * k; q[i].y = q[i - 1].y + dy * k; }
  c.strokeStyle = '#a8453a'; c.lineWidth = 2; trait(c, [q[0].x, q[0].y, q[1].x, q[1].y, q[2].x, q[2].y, q[3].x, q[3].y]); c.stroke();
  c.save(); c.translate(q[3].x, q[3].y); c.rotate(Math.atan2(q[4].y - q[3].y, q[4].x - q[3].x)); c.fillStyle = '#dcb67c'; c.strokeStyle = ENCRE; c.lineWidth = 1.4; trait(c, [0, 0, 4, -4, 15, -4, 15, 4, 4, 4]); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#a8453a'; c.fillRect(6, -1, 7, 2); c.restore();
};
/* Dame Culbute : culbuto de porcelaine rose, paupières closes */
D.culbute = function (c, e, t) {
  var X = e.x + e.w / 2, Y = e.y + e.h, a = e.st > 0 ? 0.12 : Math.sin(e.a) * 0.34 + Math.sin(t * 3) * 0.05, al = e.s === 'alerte' || e.s === 'charge';
  c.save(); c.translate(X, Y - 22); c.rotate(a); c.strokeStyle = ENCRE; c.lineWidth = 2.6; c.lineJoin = c.lineCap = 'round';
  var g = c.createRadialGradient(-8, -6, 3, 0, 2, 26); g.addColorStop(0, '#ffd6d3'); g.addColorStop(0.55, '#e88b95'); g.addColorStop(1, '#a94a66'); c.fillStyle = g; rond(c, 0, 0, 24, 22); c.fill(); c.stroke();
  c.fillStyle = '#fff3e2'; [[-13, 6], [0, 13], [13, 6], [-9, -9], [10, -8]].forEach(function (p) { rond(c, p[0], p[1], 2.4); c.fill(); });
  c.fillStyle = ENCRE; c.beginPath(); c.moveTo(1, -12); c.lineTo(5, -5); c.lineTo(1, -1); c.lineTo(7, 8); c.lineTo(4, 21); c.lineTo(-1, 21); c.lineTo(0, 9); c.lineTo(-4, 0); c.lineTo(-1, -5); c.closePath(); c.fill();
  c.lineWidth = 2; c.beginPath(); c.arc(-17, 0, 9, -1, 1.4); c.stroke(); c.beginPath(); c.arc(17, 0, 9, 1.7, 4.1); c.stroke();
  c.lineWidth = 2.6; c.fillStyle = '#ffeadb'; rond(c, 0, -28, 14, 13); c.fill(); c.stroke();
  c.fillStyle = '#7b2f4f'; c.beginPath(); c.moveTo(-14, -30); c.bezierCurveTo(-14, -46, 14, -46, 14, -30); c.bezierCurveTo(8, -37, -8, -37, -14, -30); c.closePath(); c.fill(); c.stroke(); rond(c, 0, -43, 4.5); c.fill(); c.stroke();
  c.lineWidth = 2; if (al) { c.fillStyle = ENCRE; rond(c, -5.5, -28, 2.8, 3.6); c.fill(); rond(c, 5.5, -28, 2.8, 3.6); c.fill(); trait(c, [-5, -25, -6, -14]); c.stroke(); trait(c, [6, -25, 7, -12]); c.stroke(); } else { c.beginPath(); c.arc(-5.5, -29, 3.4, 0.2, 2.9); c.stroke(); c.beginPath(); c.arc(5.5, -29, 3.4, 0.2, 2.9); c.stroke(); }
  c.fillStyle = 'rgba(230,90,110,.55)'; rond(c, -9, -23, 2.8); c.fill(); rond(c, 9, -23, 2.8); c.fill(); c.strokeStyle = '#a81f3b'; c.beginPath(); c.arc(0, -25, al ? 6 : 3.6, 0.35, 2.8); c.stroke();
  c.restore(); if (e.st > 0) this.fige(c, X, e.y - 14, t);
};
D.fige = function (c, x, y, t) { c.strokeStyle = '#c9a4ff'; c.lineWidth = 2.5; for (var i = 0; i < 3; i++) { var a = t * 4 + i * 2.1; rond(c, x + Math.cos(a) * 16, y + Math.sin(a) * 5, 2.5); c.stroke(); } };
/* Maître Pampille : lustre à six bras, une bougie en guise d'œil */
D.pampille = function (c, e, t) {
  var X = e.x + e.w / 2, Y = e.y + 20, sh = e.s === 'tremble' ? Math.sin(t * 70) * 3 : 0, sw = Math.sin(t * 1.6 + e.x0) * 0.06; c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = '#8a6a34'; c.lineWidth = 3; c.setLineDash([6, 4]); trait(c, [X + sh, e.y0 - 6, X + sh, Y - 14]); c.stroke(); c.setLineDash([]);
  c.save(); c.translate(X + sh, Y); c.rotate(sw); c.strokeStyle = ENCRE; c.lineWidth = 6.5; var arms = [[-24, -2], [-15, 5], [15, 5], [24, -2]], i;
  function bras() { arms.forEach(function (a) { c.beginPath(); c.moveTo(0, 2); c.bezierCurveTo(a[0] * 0.4, 18, a[0], 16, a[0], a[1]); c.stroke(); }); } bras(); c.strokeStyle = '#d8a944'; c.lineWidth = 3; bras();
  c.strokeStyle = ENCRE; c.lineWidth = 1.6; arms.forEach(function (a, k) { c.fillStyle = '#e8dfd0'; c.fillRect(a[0] - 3, a[1] - 9, 6, 9); c.strokeRect(a[0] - 3, a[1] - 9, 6, 9); c.fillStyle = '#9fc4cf'; for (var j = 0; j < 2; j++) { var yy = a[1] + 14 + j * 8 + Math.sin(t * 3 + k) * 1.5; c.beginPath(); c.moveTo(a[0] * 0.8, yy - 4); c.lineTo(a[0] * 0.8 + 3, yy); c.lineTo(a[0] * 0.8, yy + 5); c.lineTo(a[0] * 0.8 - 3, yy); c.closePath(); c.fill(); c.stroke(); } });
  c.lineWidth = 2.6; c.fillStyle = '#d8a944'; rond(c, 0, 0, 13, 14); c.fill(); c.stroke(); c.fillStyle = '#201326'; rond(c, 0, 0, 9, 10); c.fill();
  var v = e.vu, f = 5 + v * 4 + Math.sin(t * 12) * 0.8; if (e.st > 0) f = 1.5; c.fillStyle = v > 0.4 ? '#ff5a3c' : '#ffc65a'; c.beginPath(); c.moveTo(0, -f - 2); c.quadraticCurveTo(f * 0.8, 1, 0, f); c.quadraticCurveTo(-f * 0.8, 1, 0, -f - 2); c.fill(); c.fillStyle = '#fff6d8'; rond(c, 0, 2, 1.8); c.fill();
  c.fillStyle = '#9fc4cf'; c.beginPath(); c.moveTo(0, 15); c.lineTo(5, 21); c.lineTo(0, 31); c.lineTo(-5, 21); c.closePath(); c.fill(); c.stroke(); c.restore(); if (e.st > 0) this.fige(c, X, Y - 20, t);
};
/* La Parade : cinq chevaux de manège soudés */
D.cheval = function (c, x, y, s, col, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t) * 0.12); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#d9a441'; c.lineWidth = 7; trait(c, [-14, -70, -14, 70]); c.stroke(); c.strokeStyle = '#8c6420'; c.lineWidth = 2; for (var i = -7; i < 7; i++) { trait(c, [-17, i * 10 + 6, -11, i * 10]); c.stroke(); }
  c.strokeStyle = ENCRE; c.lineWidth = 3; c.fillStyle = col; c.beginPath(); c.moveTo(-42, 38); c.bezierCurveTo(-34, 4, -24, -20, 2, -34); c.lineTo(6, -48); c.lineTo(14, -34); c.bezierCurveTo(26, -28, 40, -8, 50, 4); c.bezierCurveTo(56, 14, 48, 24, 38, 21); c.bezierCurveTo(26, 18, 18, 14, 10, 14); c.bezierCurveTo(4, 24, 2, 34, 4, 48); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#7b2f4f'; c.beginPath(); c.moveTo(2, -36); c.bezierCurveTo(-26, -34, -44, -4, -52, 30); c.bezierCurveTo(-40, 22, -38, 12, -30, 8); c.bezierCurveTo(-24, -8, -12, -20, 6, -26); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#fff8ec'; c.beginPath(); c.moveTo(22, 14); c.quadraticCurveTo(36, 12, 52, 6); c.quadraticCurveTo(50, 22, 38, 21); c.quadraticCurveTo(28, 19, 22, 14); c.closePath(); c.fill(); c.stroke(); c.lineWidth = 1.6; for (i = 0; i < 5; i++) { trait(c, [27 + i * 5, 13 - i, 28 + i * 5, 19 - i * 0.4]); c.stroke(); }
  c.fillStyle = '#ffdf8a'; rond(c, 17, -14, 5.5, 6.5); c.fill(); c.lineWidth = 2.4; c.stroke(); c.fillStyle = ENCRE; rond(c, 19, -13, 2); c.fill(); c.strokeStyle = '#d9a441'; c.lineWidth = 4; trait(c, [10, 14, 34, -12]); c.stroke(); c.restore();
};
D.parade = function (c, x, y0, h, t) {
  c.fillStyle = '#0c0712'; c.beginPath(); c.moveTo(x - 1200, y0 - 60); c.lineTo(x - 70, y0 - 60); for (var i = 0; i <= 14; i++) { var y = y0 - 60 + (h + 120) * i / 14; c.quadraticCurveTo(x - 20 + Math.sin(t * 7 + i * 1.7) * 26, y - 14, x - 44 + Math.sin(t * 5 + i) * 18, y); } c.lineTo(x - 1200, y0 + h + 60); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(160,110,200,.5)'; c.lineWidth = 4; c.beginPath(); for (i = 0; i <= 14; i++) { y = y0 - 60 + (h + 120) * i / 14; c.lineTo(x - 58 + Math.sin(t * 5 + i) * 18, y); } c.stroke();
  var cols = ['#e9b7a4', '#b9cfc4', '#efd9a0', '#c9a9c4', '#a7bfd4'], pos = [[-128, 0.12], [-60, 0.3], [-150, 0.5], [-34, 0.62], [-90, 0.86]]; for (i = 0; i < 5; i++) this.cheval(c, x + pos[i][0], y0 + h * pos[i][1] + Math.sin(t * 9 + i * 1.3) * 16, 1.15, cols[i], t * 9 + i);
};
/* Le Grand Sourire : masque de scène géant dans sa cage */
D.sourire = function (c, b, t, achats, fini) {
  var x = b.x, y = b.y + 20, sh = b.s === 'fele' ? Math.sin(t * 60) * 5 : 0, r = b.regard; c.save(); c.translate(x + sh, y + Math.sin(t * 1.3) * 6 + (fini ? 26 : 0)); if (fini) c.rotate(0.06); c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = '#2a0a14'; c.lineWidth = 7; for (var i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 8, -230); c.quadraticCurveTo(i * 44, -190, i * 40, 170); c.stroke(); } c.strokeStyle = '#b98436'; c.lineWidth = 3; for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 8, -230); c.quadraticCurveTo(i * 44, -190, i * 40, 170); c.stroke(); }
  var g = c.createRadialGradient(-40, -60, 10, 0, 0, 190); g.addColorStop(0, '#fffaf0'); g.addColorStop(0.6, '#eadfd2'); g.addColorStop(1, '#a58f9a'); c.fillStyle = g; c.strokeStyle = ENCRE; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -140); c.bezierCurveTo(100, -140, 150, -70, 142, 10); c.bezierCurveTo(136, 90, 70, 142, 0, 142); c.bezierCurveTo(-70, 142, -136, 90, -142, 10); c.bezierCurveTo(-150, -70, -100, -140, 0, -140); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = 'rgba(214,70,90,.4)'; rond(c, -92, 22, 26, 18); c.fill(); rond(c, 92, 22, 26, 18); c.fill();
  /* yeux */ for (i = -1; i <= 1; i += 2) { c.save(); c.translate(i * 58, -36); c.fillStyle = '#1a0a18'; rond(c, 0, 0, 34, 26 * (0.18 + r * 0.82)); c.fill(); c.stroke(); if (r > 0.5) { c.fillStyle = '#ffe9a0'; rond(c, 0, 0, 14); c.fill(); c.fillStyle = '#fff'; rond(c, 0, 0, 7); c.fill(); } c.lineWidth = 5; c.beginPath(); c.arc(0, -4, 42, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); c.restore(); }
  /* bouche */ var o = fini ? 0.35 : 0.75 + Math.sin(t * 2.2) * 0.08 + (b.s === 'dents' ? 0.25 : 0); c.fillStyle = '#2a0610'; c.beginPath(); c.moveTo(-104, 34); c.quadraticCurveTo(0, 74, 104, 34); c.quadraticCurveTo(78, 60 + 62 * o, 0, 60 + 66 * o); c.quadraticCurveTo(-78, 60 + 62 * o, -104, 34); c.closePath(); c.fill(); c.save(); c.clip(); c.fillStyle = '#fffaf0'; c.strokeStyle = ENCRE; c.lineWidth = 2.4; for (i = -6; i <= 6; i++) { if (b.n > 0 && (i === 2 || i === -4)) continue; if (b.n > 1 && (i === 0 || i === 5)) continue; var ty = 54 - i * i * 0.62; rr(c, i * 16 - 8, ty - 18, 15.5, 36, 5); c.fill(); c.stroke(); rr(c, i * 16 - 8, ty + 52 * o, 15.5, 36, 5); c.fill(); c.stroke(); } c.restore(); c.strokeStyle = '#a81f3b'; c.lineWidth = 7; c.beginPath(); c.moveTo(-110, 28); c.quadraticCurveTo(0, 74, 110, 28); c.stroke();
  /* fêlures noires, réparées à l'or d'Agrafe */ var fl = [[-20, -138, -8, -100, -26, -74, -6, -48], [140, -20, 112, -26, 104, -6, 122, 16], [-138, 40, -116, 56, -120, 78, -96, 92], [40, 138, 44, 122, 62, 116], [84, -112, 74, -92, 92, -80], [-104, -96, -88, -84, -96, -66]]; for (i = 0; i < 6; i++) { c.strokeStyle = i < achats ? '#e8b53a' : '#1a0a18'; c.lineWidth = i < achats ? 6 : 4; trait(c, fl[i]); c.stroke(); }
  if (b.n > 0) { c.fillStyle = '#0c0712'; for (i = 0; i < b.n; i++) { var q = [[-58, 0], [58, 0], [0, 90]][i]; c.beginPath(); c.moveTo(q[0] - 14, q[1] - 10); c.lineTo(q[0] + 12, q[1] - 14); c.lineTo(q[0] + 8, q[1] + 60 + Math.sin(t * 2 + i) * 8); c.quadraticCurveTo(q[0], q[1] + 86, q[0] - 6, q[1] + 60); c.closePath(); c.fill(); } }
  c.restore();
};
/* Agrafe : pie recousue, sourire peint sur le bec */
D.agrafe = function (c, w, h, t) {
  c.save(); c.scale(w / 200, h / 200); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#c99a3c'; c.lineWidth = 7; trait(c, [10, 172, 190, 172]); c.stroke(); c.translate(100, 172); c.rotate(Math.sin(t * 1.1) * 0.03); c.strokeStyle = ENCRE; c.lineWidth = 4;
  c.fillStyle = '#20344f'; c.beginPath(); c.moveTo(-26, -40); c.lineTo(-78, 18); c.lineTo(-60, 22); c.lineTo(-10, -18); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = '#b06a3a'; c.lineWidth = 5; trait(c, [-6, -14, -6, 0]); c.stroke(); trait(c, [14, -14, 14, 0]); c.stroke(); c.strokeStyle = ENCRE; c.lineWidth = 4;
  c.fillStyle = '#1b1626'; c.beginPath(); c.moveTo(-34, -46); c.bezierCurveTo(-36, -92, -20, -140, 18, -140); c.bezierCurveTo(48, -140, 54, -112, 46, -94); c.bezierCurveTo(58, -46, 40, -12, 6, -12); c.bezierCurveTo(-20, -12, -33, -24, -34, -46); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#f6efe6'; c.beginPath(); c.moveTo(16, -84); c.bezierCurveTo(48, -84, 48, -20, 8, -18); c.bezierCurveTo(-8, -30, -4, -74, 16, -84); c.closePath(); c.fill(); c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#2f6f8f'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(-28, -76); c.bezierCurveTo(-6, -78, 8, -50, -4, -22); c.bezierCurveTo(-26, -26, -36, -48, -28, -76); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#d9b06a'; c.beginPath(); c.moveTo(46, -122); c.quadraticCurveTo(74, -118, 92, -104); c.quadraticCurveTo(70, -96, 46, -100); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = '#d0213c'; c.lineWidth = 5; c.beginPath(); c.moveTo(38, -94); c.quadraticCurveTo(66, -82, 94, -112); c.stroke();
  c.fillStyle = '#ffe28a'; rond(c, 26, -116, 8, Math.sin(t * 0.9) > 0.985 ? 1 : 8); c.fill(); c.fillStyle = ENCRE; rond(c, 28, -115, 3.4); c.fill();
  c.strokeStyle = '#e8b53a'; c.lineWidth = 3; trait(c, [0, -136, 8, -118, -2, -104, 6, -90]); c.stroke(); trait(c, [30, -66, 22, -54, 32, -42, 24, -30]); c.stroke(); c.strokeStyle = '#d5dbe0'; c.lineWidth = 3.4; [[4, -124, 0.3], [2, -108, -0.4], [26, -58, 0.5], [28, -40, -0.4]].forEach(function (a) { c.save(); c.translate(a[0], a[1]); c.rotate(a[2]); trait(c, [-9, 4, -9, 0, 9, 0, 9, 4]); c.stroke(); c.restore(); }); c.restore();
};
D.oiseauCage = function (c, w, h, t, libre) { /* écran-titre */
  c.save(); c.scale(w / 300, h / 340); c.translate(150, 0); c.rotate(Math.sin(t * 0.8) * 0.035); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#d9a441'; c.lineWidth = 5; trait(c, [0, -60, 0, 26]); c.stroke(); rond(c, 0, 34, 9); c.stroke();
  function barres(l, a, b) { for (var i = a; i <= b; i++) { if (libre && (i === 1 || i === 2)) continue; c.lineWidth = l; c.beginPath(); c.moveTo(i * 4, 46); c.bezierCurveTo(i * 34, 60, i * 34, 100, i * 32, 150); c.lineTo(i * 32, 286); c.stroke(); } }
  c.fillStyle = 'rgba(255,214,120,.09)'; c.beginPath(); c.moveTo(0, 46); c.bezierCurveTo(100, 50, 112, 100, 112, 150); c.lineTo(112, 286); c.lineTo(-112, 286); c.lineTo(-112, 150); c.bezierCurveTo(-112, 100, -100, 50, 0, 46); c.fill();
  c.strokeStyle = '#7d5a22'; barres(4, -3, 3); c.strokeStyle = '#d9a441'; c.lineWidth = 6; trait(c, [-60, 240, 60, 240]); c.stroke();
  c.save(); c.translate(-4, 240); c.scale(4.2, 4.2); this.biscuit(c, 0, 0, { t: t, cligne: Math.sin(t * 1.3) > 0.97, felures: 1 }); c.restore();
  c.strokeStyle = '#e8b851'; barres(5, -3, 3); c.lineWidth = 8; rr(c, -120, 284, 240, 18, 8); c.fillStyle = '#b98436'; c.fill(); c.strokeStyle = '#e8b851'; c.lineWidth = 3; c.stroke();
  /* le sourire peint sur les barreaux */ if (libre) { c.restore(); return; } c.strokeStyle = '#d0213c'; c.lineWidth = 12; c.beginPath(); c.moveTo(-96, 168); c.quadraticCurveTo(0, 268, 96, 168); c.globalAlpha = 0.92; c.stroke(); c.lineWidth = 8; trait(c, [-106, 176, -84, 160]); c.stroke(); trait(c, [106, 176, 84, 160]); c.stroke(); c.globalAlpha = 1; c.restore();
};
