/* Rendu canvas : décors pré-calculés, personnages vectoriels. Tout est dessiné par le code. */
var ENCRE = '#170f1f';
/* Fête foraine de nuit : un décor par chapitre, trois néons et une barre lumineuse chacun */
var THEMES = {
  atrium: { fond: ['#0a0e2e', '#2a3570'], brume: '92,112,196', haut: '#a9c0de', bloc: '#3c3a60', bloc2: '#322f52', motif: '#5d588a', pl: '#8f97c4', ombre: 0.05, neon: ['#ff4fc8', '#9f7bff', '#ffa14f'], led: '#5dffa0', roue: 1, tuyau: 1 },
  galerie: { fond: ['#160a30', '#43206a'], brume: '150,90,190', haut: '#dba6c4', bloc: '#4c2a55', bloc2: '#3e2147', motif: '#74456f', pl: '#c9a0c0', ombre: 0.42, neon: ['#ffab4a', '#ff5fae', '#8f8bff'], led: '#ffcf5a', tuyau: 1 },
  soussol: { fond: ['#060d18', '#0f2434'], brume: '70,150,150', haut: '#9cc4c0', bloc: '#2d4655', bloc2: '#253a48', motif: '#4a6b7b', pl: '#7fa3a8', ombre: 0.26, neon: ['#4dffb0', '#4fcfff', '#ffb35c'], led: '#4dffb0' },
  archives: { fond: ['#061420', '#1a4a5c'], brume: '80,150,170', haut: '#d6c08e', bloc: '#40364a', bloc2: '#342b3e', motif: '#645467', pl: '#b99c78', ombre: 0.12, neon: ['#5fdcff', '#ffb04f', '#ff5f9a'], led: '#5fdcff', roue: 1, tuyau: 1 },
  scene: { fond: ['#16041f', '#3f0a3a'], brume: '150,50,130', haut: '#f0b85a', bloc: '#47233a', bloc2: '#3a1c30', motif: '#6d3a55', pl: '#e0a65a', ombre: 0.1, neon: ['#ff3f8a', '#ffd25a', '#b07bff'], led: '#ff6fb8', tuyau: 1 }
};
/* Couleurs propres à certains niveaux */
var VARIANTES = {
  vestiaire: { fond: ['#1a0d33', '#5a2a66'], brume: '180,90,170', haut: '#e0b9d0', pl: '#c58fc0', bloc: '#493059', bloc2: '#3d284b', motif: '#6d4c80', neon: ['#ff8f5f', '#ff5fc8', '#8fd0ff'], led: '#ffb35c' },
  roue: { fond: ['#070b26', '#274a86'], neon: ['#5fd8ff', '#ff5fd2', '#ffd25a'], led: '#5fd8ff', roue: 0, tuyau: 0 },
  glaces: { fond: ['#081a36', '#2a5a8a'], brume: '120,180,230', haut: '#c8e6f5', pl: '#a9d0e8', bloc: '#34486e', bloc2: '#2b3c5e', motif: '#53709c', neon: ['#8fe6ff', '#c9a4ff', '#ff9fe0'], led: '#8fe6ff', ombre: 0.3 },
  atelier: { fond: ['#2a1010', '#7a3a2a'], brume: '220,130,80', haut: '#f0c98a', pl: '#e0a870', bloc: '#5a3430', bloc2: '#4b2a28', motif: '#80504a', neon: ['#ffd25a', '#ff7a4f', '#ff5fae'], led: '#ffd25a', ombre: 0.2, tuyau: 0 },
  chaine: { fond: ['#1a0d08', '#4a2a18'], brume: '200,110,60', haut: '#e0b080', pl: '#c48a5a', bloc: '#4a3a34', bloc2: '#3d302b', motif: '#6a564c', neon: ['#ff8a3f', '#ffd25a', '#ff5f5f'], led: '#ff8a3f', ombre: 0.18 },
  cuves: { fond: ['#0a0418', '#2a1050'], brume: '130,80,200', haut: '#b8a4e0', pl: '#9a88c8', bloc: '#352a5a', bloc2: '#2b224a', motif: '#54458a', neon: ['#b07bff', '#5fd8ff', '#ff5fae'], led: '#b07bff', ombre: 0.18 },
  train: { fond: ['#04140c', '#124a30'], brume: '80,180,110', haut: '#a8d8a0', pl: '#86b088', bloc: '#243f38', bloc2: '#1d3430', motif: '#3f6458', neon: ['#7bff6a', '#b07bff', '#ff5f9a'], led: '#7bff6a', ombre: 0.24 },
  parade: { fond: ['#2a0a08', '#8a2f1a'], brume: '240,120,60', haut: '#f5c878', pl: '#e0a060', bloc: '#4d2a2a', bloc2: '#402222', motif: '#734040', neon: ['#ffb03f', '#ff4f4f', '#ffe08a'], led: '#ffb03f', ombre: 0.02 },
  coulisses: { fond: ['#0a0a20', '#2a2050'], brume: '110,90,180', haut: '#d8b070', pl: '#b8905a', bloc: '#37304a', bloc2: '#2d273e', motif: '#564c70', neon: ['#ffd25a', '#ff5f8f', '#7ba8ff'], led: '#ffd25a' },
  cintres: { fond: ['#08081c', '#3a1450'], brume: '120,80,190', haut: '#c8b8f0', pl: '#a898d8', bloc: '#372c56', bloc2: '#2d2448', motif: '#574a80', neon: ['#7bd0ff', '#ff5fd2', '#ffd25a'], led: '#7bd0ff', tuyau: 0 }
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
/* Néons : halo coloré, puis tube clair. f trace le chemin, k règle la taille du halo. */
function neon(c, col, w, f, k) { k = k || 1; c.save(); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = c.shadowColor = col; c.lineWidth = w; c.beginPath(); f(c); c.shadowBlur = 30 * k; c.stroke(); c.shadowBlur = 10 * k; c.stroke(); c.shadowBlur = 0; c.strokeStyle = '#fff'; c.globalAlpha *= 0.8; c.lineWidth = w * 0.34; c.stroke(); c.restore(); }
function neonTexte(c, txt, x, y, px, col, max, k) { k = k || 1; c.save(); c.font = '700 ' + px + 'px Andika, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; var r = Math.min(1, max / c.measureText(txt).width); c.translate(x, y); c.scale(r, r); c.strokeStyle = c.shadowColor = col; c.lineWidth = px * 0.17; c.shadowBlur = 30 * k; c.strokeText(txt, 0, 0); c.shadowBlur = 10 * k; c.strokeText(txt, 0, 0); c.shadowBlur = 0; c.fillStyle = '#fff'; c.fillText(txt, 0, 0); c.restore(); }
/* Formes d'enseigne, centrées, rayon s */
function forme(c, n, s) {
  var i, a;
  if (n === 'sourire') { c.moveTo(-s, -s * 0.1); c.quadraticCurveTo(0, s * 1.25, s, -s * 0.1); [-1, 1].forEach(function (d) { c.moveTo(d * s * 0.48 - s * 0.2, -s * 0.42); c.quadraticCurveTo(d * s * 0.48, -s * 0.86, d * s * 0.48 + s * 0.2, -s * 0.42); }); }
  if (n === 'coeur') { c.moveTo(0, s * 0.85); c.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.75, -s * 1.15, 0, -s * 0.4); c.bezierCurveTo(s * 0.75, -s * 1.15, s * 1.5, -s * 0.1, 0, s * 0.85); }
  if (n === 'bouton') { c.moveTo(s, 0); c.arc(0, 0, s, 0, 6.283); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (h) { c.moveTo(h[0] * s * 0.32 + s * 0.13, h[1] * s * 0.32); c.arc(h[0] * s * 0.32, h[1] * s * 0.32, s * 0.13, 0, 6.283); }); }
  if (n === 'etoile') { for (i = 0; i <= 10; i++) { a = -1.571 + i * 0.6283; var r = i % 2 ? s * 0.44 : s; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } }
  if (n === 'fleche') { [-0.75, 0, 0.75].forEach(function (d) { c.moveTo(d * s - s * 0.25, -s * 0.5); c.lineTo(d * s + s * 0.25, 0); c.lineTo(d * s - s * 0.25, s * 0.5); }); }
  if (n === 'aiguille') { c.moveTo(-s * 0.7, s * 0.8); c.lineTo(s * 0.62, -s * 0.72); c.moveTo(s * 0.62, -s * 0.72); c.ellipse(s * 0.7, -s * 0.8, s * 0.2, s * 0.1, -0.85, 0, 6.283); c.moveTo(s * 0.72, -s * 0.8); c.bezierCurveTo(s * 1.4, s * 0.2, -s * 0.2, -s * 0.2, s * 0.3, s * 0.5); c.bezierCurveTo(s * 0.6, s * 0.9, s * 1.1, s * 0.5, s * 0.8, s * 0.3); }
}
function degrade(c, a, b, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function halo(c, x, y, r, col, a) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
function brume(c, y, h, col, a) { var g = c.createLinearGradient(0, y - h, 0, y + h * 0.5); g.addColorStop(0, 'rgba(' + col + ',0)'); g.addColorStop(0.65, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.fillRect(0, y - h, 1280, h * 1.5); }
/* Guirlande d'ampoules tendue entre deux points */
function guirlande(c, x1, y1, x2, y2, creux, n, cols, r) { c.strokeStyle = 'rgba(6,5,20,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + creux * 2, x2, y2); c.stroke(); for (var i = 1; i < n; i++) { var u = i / n, v = 1 - u, x = v * v * x1 + 2 * u * v * (x1 + x2) / 2 + u * u * x2, y = v * v * y1 + 2 * u * v * ((y1 + y2) / 2 + creux * 2) + u * u * y2, col = cols[i % cols.length]; if (alea(i * 7 + x1) < 0.14) { c.fillStyle = 'rgba(40,36,64,.9)'; rond(c, x, y + r, r); c.fill(); continue; } halo(c, x, y + r, r * 5, col, 0.55); c.fillStyle = col; rond(c, x, y + r, r); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; rond(c, x, y + r, r * 0.45); c.fill(); } }
/* Silhouettes de la fête foraine : x au centre, y au sol */
function chapiteau(c, x, y, w, h, lum) { c.beginPath(); c.moveTo(x - w * 0.46, y); c.lineTo(x - w / 2, y - h * 0.42); c.quadraticCurveTo(x - w * 0.16, y - h * 0.56, x, y - h); c.quadraticCurveTo(x + w * 0.16, y - h * 0.56, x + w / 2, y - h * 0.42); c.lineTo(x + w * 0.46, y); c.closePath(); c.fill(); c.fillRect(x - 1.5, y - h - 26, 3, 28); c.beginPath(); c.moveTo(x, y - h - 26); c.lineTo(x + 20, y - h - 19); c.lineTo(x, y - h - 12); c.fill(); for (var i = 0; i < 8; i++) { c.beginPath(); c.arc(x - w / 2 + (i + 0.5) * w / 8, y - h * 0.42, w / 16, 0, Math.PI); c.fill(); }
  if (lum) { c.save(); c.strokeStyle = lum; c.lineWidth = 2; c.globalAlpha = 0.5; [-0.5, -0.25, 0.25, 0.5].forEach(function (k) { c.beginPath(); c.moveTo(x, y - h); c.quadraticCurveTo(x + w * k * 0.32, y - h * 0.56, x + w * k, y - h * 0.42); c.stroke(); }); c.restore(); } }
function montagnes(c, y, seed) { var i, f = function (x) { return y - 120 - Math.sin(x / 1280 * 6.283 * 2 + seed) * 70 - Math.sin(x / 1280 * 6.283 * 5 + seed) * 34; }; c.lineWidth = 5; c.beginPath(); for (i = 0; i <= 64; i++) c.lineTo(i * 20, f(i * 20)); c.stroke(); c.lineWidth = 2; c.beginPath(); for (i = 0; i <= 64; i++) c.lineTo(i * 20, f(i * 20) + 12); c.stroke(); for (i = 0; i < 32; i++) { trait(c, [i * 40, f(i * 40), i * 40, y]); c.stroke(); trait(c, [i * 40, f(i * 40) + 40, i * 40 + 40, y]); c.stroke(); } }
function arche(c, x, y, w, h, cols) { c.lineWidth = 26; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h * 0.5); c.bezierCurveTo(x - w / 2, y - h * 1.15, x + w / 2, y - h * 1.15, x + w / 2, y - h * 0.5); c.lineTo(x + w / 2, y); c.stroke(); for (var i = 0; i <= 14; i++) { var u = i / 14, v = 1 - u, X = v * v * v * (x - w / 2) + 3 * v * v * u * (x - w / 2) + 3 * v * u * u * (x + w / 2) + u * u * u * (x + w / 2), Y = v * v * v * (y - h * 0.5) + 3 * v * v * u * (y - h * 1.15) + 3 * v * u * u * (y - h * 1.15) + u * u * u * (y - h * 0.5), col = cols[i % cols.length]; halo(c, X, Y, 17, col, 0.6); c.fillStyle = col; rond(c, X, Y, 3.6); c.fill(); } }
function barriere(c, x, y, w) { c.lineWidth = 4; rr(c, x, y - 58, w, 46, 7); c.stroke(); c.lineWidth = 2.4; for (var i = 1; i < w / 13; i++) { trait(c, [x + i * 13, y - 58, x + i * 13, y - 12]); c.stroke(); } c.lineWidth = 4; trait(c, [x + 14, y - 12, x + 6, y]); c.stroke(); trait(c, [x + w - 14, y - 12, x + w - 6, y]); c.stroke(); }
/* Baraque de foire éclairée de l'intérieur, enseigne au néon sur le toit */
function baraque(c, x, y, w, h, col, col2, n) {
  var i, d = 9; c.fillStyle = '#0d0b24'; c.fillRect(x, y - h, w, h); var g = c.createLinearGradient(0, y - h * 0.8, 0, y - h * 0.3); g.addColorStop(0, col); g.addColorStop(1, '#170d33'); c.globalAlpha = 0.5; c.fillStyle = g; c.fillRect(x + 12, y - h * 0.8, w - 24, h * 0.48); c.globalAlpha = 1;
  c.fillStyle = '#0d0b24'; for (i = 0; i < 4; i++) { var px = x + w * (0.2 + i * 0.2), py = y - h * 0.32; rond(c, px, py - 11, 11, 12); c.fill(); rond(c, px, py - 28, 9); c.fill(); rond(c, px - 7, py - 36, 4 + (i % 2) * 2, i % 2 ? 9 : 4); c.fill(); rond(c, px + 7, py - 36, 4 + (i % 2) * 2, i % 2 ? 9 : 4); c.fill(); }
  c.fillStyle = '#231c4a'; c.fillRect(x - 8, y - h * 0.32, w + 16, 9); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x - 8, y - h * 0.32, w + 16, 2);
  for (i = 0; i < d; i++) { c.fillStyle = i % 2 ? '#3a2a63' : '#1d1740'; var a = x - 14 + i * (w + 28) / d, b = (w + 28) / d; c.beginPath(); c.moveTo(a, y - h * 0.84); c.lineTo(a, y - h * 0.68); c.arc(a + b / 2, y - h * 0.68, b / 2, Math.PI, 0, true); c.lineTo(a + b, y - h * 0.84); c.fill(); }
  c.fillStyle = '#131030'; c.beginPath(); c.moveTo(x - 14, y - h * 0.84); c.lineTo(x + 12, y - h * 1.02); c.lineTo(x + w - 12, y - h * 1.02); c.lineTo(x + w + 14, y - h * 0.84); c.fill(); c.strokeStyle = col2; c.globalAlpha = 0.55; c.lineWidth = 2; trait(c, [x - 14, y - h * 0.84, x + 12, y - h * 1.02, x + w - 12, y - h * 1.02, x + w + 14, y - h * 0.84]); c.stroke(); c.globalAlpha = 1;
  c.save(); c.translate(x + w / 2, y - h * 1.02 - 40); halo(c, 0, 0, 100, col2, 0.42); neon(c, col2, 5, function () { forme(c, n, 30); }, 1.1); c.restore();
}
D.prepare = function (W) {
  this.W = W; this.th = Object.assign({}, THEMES[W.def.theme], VARIANTES[W.def.var] || {}); this.parts = []; this.tag = []; this.noirA = 0; this.lg = opt.l;
  var s = Math.min(this.s, 2), i, self = this;
  this.chunks = []; var CW = 16; this.CW = CW * T; this.spr = {};
  for (var cy = 0; cy < Math.ceil(W.h / 16); cy++) for (var cx = 0; cx < Math.ceil(W.w / CW); cx++) {
    var plein = false; for (var y = cy * 16; y < Math.min(W.h, cy * 16 + 16) && !plein; y++) for (var x = cx * CW; x < Math.min(W.w, cx * CW + CW); x++) if (W.g[y * W.w + x]) { plein = true; break; }
    this.chunks.push({ x: cx * CW * T, y: cy * 16 * T, cx: cx, cy: cy, c: null, plein: plein });
  }
  this.LW = 1280; this.LH = 800;
  this.plans = [[0.18, 0.12], [0.42, 0.3]].map(function (f, n) {
    var a = toile(self.LW, self.LH, Math.min(s, 1.5)); self['fond_' + W.def.theme](a[1], n, false);
    if (n && W.def.haut && W.def.theme !== 'atrium') { a[1].globalCompositeOperation = 'destination-over'; a[1].drawImage(a[0], 0, -330, self.LW, self.LH); a[1].globalCompositeOperation = 'source-over'; }
    return { c: a[0], fx: f[0], fy: f[1] };
  });
  this.pluie = null;
  if (W.def.theme === 'galerie') { var a = toile(this.LW, this.LH, Math.min(s, 1.5)); this.fond_galerie(a[1], 1, true); this.pluie = a[0]; }
  this.roue = this.th.roue ? this.faireroue(Math.min(s, 1.5)) : null; this.tuyau = this.th.tuyau ? this.fairetuyau(Math.min(s, 1.5)) : null;
  a = toile(640, 130, 0.5); var g = a[1].createLinearGradient(0, 0, 0, 130); g.addColorStop(0, 'rgba(' + this.th.brume + ',0)'); g.addColorStop(0.7, 'rgba(' + this.th.brume + ',.34)'); g.addColorStop(1, 'rgba(' + this.th.brume + ',.05)'); a[1].fillStyle = g; for (i = 0; i < 7; i++) { a[1].globalAlpha = 0.5; rond(a[1], i * 107, 88, 130, 46); a[1].fill(); rond(a[1], i * 107 - 640, 88, 130, 46); a[1].fill(); } this.nappe = a[0];
  this.cam.x = clamp(W.p.x - this.vw / 2, 0, Math.max(0, W.w * T - this.vw)); this.cam.y = clamp(W.p.y - this.vh * 0.6, 0, Math.max(0, W.h * T - this.vh));
  for (i = 0; i < this.chunks.length; i++) { var k = this.chunks[i]; if (k.plein && Math.abs(k.x - W.p.x) < 1400 && Math.abs(k.y - W.p.y) < 900) this.chunk(k); }
};
/* Grande roue, dessinée une fois puis tournée à l'affichage */
D.faireroue = function (s) { var a = toile(460, 460, s), c = a[1], i, th = this.th, u; c.translate(230, 230); c.strokeStyle = 'rgba(9,9,32,.78)'; c.lineWidth = 7; rond(c, 0, 0, 196); c.stroke(); c.lineWidth = 3; rond(c, 0, 0, 176); c.stroke(); rond(c, 0, 0, 60); c.stroke(); for (i = 0; i < 12; i++) { u = i * 0.5236; trait(c, [0, 0, Math.cos(u) * 196, Math.sin(u) * 196]); c.stroke(); trait(c, [Math.cos(u) * 60, Math.sin(u) * 60, Math.cos(u + 0.5236) * 176, Math.sin(u + 0.5236) * 176]); c.stroke(); } for (i = 0; i < 12; i++) { u = i * 0.5236; c.fillStyle = 'rgba(12,11,38,.96)'; rond(c, Math.cos(u) * 200, Math.sin(u) * 200, 17); c.fill(); var col = th.neon[i % 3]; halo(c, Math.cos(u) * 200, Math.sin(u) * 200, 24, col, 0.5); c.fillStyle = col; rond(c, Math.cos(u) * 200, Math.sin(u) * 200, 3.6); c.fill(); } for (i = 0; i < 36; i++) { u = i * 0.17453; if (alea(i * 3) < 0.25) continue; c.fillStyle = th.neon[Math.floor(i / 3) % 3]; c.globalAlpha = 0.85; rond(c, Math.cos(u) * 186, Math.sin(u) * 186, 2.2); c.fill(); c.globalAlpha = 1; } halo(c, 0, 0, 60, th.neon[0], 0.5); return a[0]; };
/* Tuyau au premier plan, en haut de l'écran, avec des coulures */
D.fairetuyau = function (s) { var a = toile(1280, 120, s), c = a[1], i; c.fillStyle = '#07061a'; c.fillRect(0, 0, 1280, 16); var g = c.createLinearGradient(0, 16, 0, 40); g.addColorStop(0, '#0b0a22'); g.addColorStop(0.35, '#2b2a55'); g.addColorStop(1, '#090818'); c.fillStyle = g; c.fillRect(0, 16, 1280, 22); for (i = 0; i < 6; i++) { c.fillStyle = '#12102c'; rr(c, i * 213 + 60, 11, 18, 32, 4); c.fill(); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(i * 213 + 62, 20, 14, 3); } c.fillStyle = '#07061a'; for (i = 0; i < 40; i++) { var x = i * 32 + alea(i) * 18, h = 6 + Math.pow(alea(i * 5), 3) * 62, w = 4 + alea(i * 9) * 7; c.beginPath(); c.moveTo(x - w, 34); c.quadraticCurveTo(x - w * 0.4, 38, x - w * 0.3, 36 + h); c.quadraticCurveTo(x, 44 + h, x + w * 0.3, 36 + h); c.quadraticCurveTo(x + w * 0.4, 38, x + w, 34); c.fill(); } return a[0]; };
D.chunk = function (k) {
  var a = toile(this.CW + 8, 16 * T + 8, Math.min(this.s, 2)), c = a[1], W = this.W, th = this.th, x, y; c.translate(4, 4); c.translate(-k.x, -k.y); k.c = a[0]; var barres = [];
  var x0 = k.cx * 16, y0 = k.cy * 16, g = function (i, j) { return i < 0 || i >= W.w ? 1 : j < 0 ? 0 : j >= W.h ? 1 : W.g[j * W.w + i]; };
  for (y = y0; y < Math.min(W.h, y0 + 16); y++) for (x = x0; x < Math.min(W.w, x0 + 16); x++) {
    var t = g(x, y), X = x * T, Y = y * T;
    if (t === DUR) {
      c.fillStyle = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? th.bloc : th.bloc2; c.fillRect(X, Y, T, T);
    } else if (t === PLANCHE) { /* passerelle de métal, barre lumineuse dessous */
      var gg = g(x - 1, y) !== PLANCHE, dd = g(x + 1, y) !== PLANCHE; c.fillStyle = '#141029'; c.fillRect(X, Y + 7, T, 7); c.fillStyle = th.pl; c.fillRect(X, Y, T, 8); this.reflet(c, x, X, Y, 7); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(X, Y + 1, T, 1.8); c.fillStyle = 'rgba(178,84,46,.5)'; c.fillRect(X + alea(x) * 20, Y + 8, 5 + alea(x * 3) * 8, 3);
      c.strokeStyle = ENCRE; c.lineWidth = 2.2; trait(c, [X, Y, X + T, Y]); c.stroke(); trait(c, [X, Y + 14, X + T, Y + 14]); c.stroke(); if (gg) { trait(c, [X, Y, X, Y + 14]); c.stroke(); } if (dd) { trait(c, [X + T, Y, X + T, Y + 14]); c.stroke(); }
      if (x % 2 === 0 || (gg && dd)) barres.push([X + 4, Y + 15, 24, th.led]);
    }
  }
  for (y = y0; y < y0 + 16; y += 2) for (x = x0; x < x0 + 16; x += 2) if (g(x, y) === 1 && g(x + 1, y) === 1 && g(x, y + 1) === 1 && g(x + 1, y + 1) === 1 && y < W.h) this.motif(c, x * T, y * T, alea(x * 13 + y * 7));
  for (y = y0; y < Math.min(W.h, y0 + 16); y++) for (x = x0; x < Math.min(W.w, x0 + 16); x++) {
    if (g(x, y) !== DUR) continue; X = x * T; Y = y * T;
    var h = g(x, y - 1) !== DUR, b = g(x, y + 1) !== DUR, l = g(x - 1, y) !== DUR, r = g(x + 1, y) !== DUR;
    if (h) { var q = c.createLinearGradient(0, Y + 14, 0, Y + 46); q.addColorStop(0, 'rgba(6,4,18,.5)'); q.addColorStop(1, 'rgba(6,4,18,0)'); c.fillStyle = q; c.fillRect(X, Y + 14, T, 18); c.fillStyle = '#141029'; c.fillRect(X, Y + 10, T, 5); c.fillStyle = th.haut; c.fillRect(X, Y, T, 11); this.reflet(c, x, X, Y, 10); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(X, Y + 1.5, T, 2); if (x % 4 === 0) { c.fillStyle = 'rgba(12,8,30,.5)'; c.fillRect(X, Y + 2, 1.6, 9); }
      if (alea(x * 3 + y) > 0.76) { c.fillStyle = 'rgba(178,84,46,.42)'; c.fillRect(X + 5 + alea(x) * 14, Y + 14, 3, 6 + alea(x * 5) * 16); } if (x % 6 === 2 && !l && !r && x > x0 && x < x0 + 15) barres.push([X - 6, Y + 18, 44, th.led]); }
    if (b) { c.fillStyle = 'rgba(6,4,18,.45)'; c.fillRect(X, Y + T - 7, T, 7); if (x % 5 === 1 && !l && !r) barres.push([X - 2, Y + T - 5, 36, th.neon[1]]); }
    if (l) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(X, Y + (h ? 11 : 0), 4, T); } if (r) { c.fillStyle = 'rgba(6,4,18,.3)'; c.fillRect(X + T - 5, Y + (h ? 11 : 0), 5, T); }
    c.strokeStyle = ENCRE; c.lineWidth = 2.6; c.lineCap = 'round';
    if (h) { trait(c, [X, Y, X + T, Y]); c.stroke(); } if (b) { trait(c, [X, Y + T, X + T, Y + T]); c.stroke(); }
    if (l) { trait(c, [X, Y, X, Y + T]); c.stroke(); } if (r) { trait(c, [X + T, Y, X + T, Y + T]); c.stroke(); }
  }
  for (x = 0; x < barres.length; x++) this.barre(c, barres[x][0], barres[x][1], barres[x][2], barres[x][3]);
};
/* Métal mouillé : reflets des enseignes ; barre lumineuse */
D.reflet = function (c, n, X, Y, h) { var a = alea(n * 17 + Y); if (a > 0.62) return; var col = this.th.neon[Math.floor(a * 40) % 3], x = X + a * 12, w = 10 + alea(n * 5) * 12, g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = 0.6; c.fillStyle = g; c.fillRect(x, Y + 2, w, h - 1); c.globalAlpha = 1; };
D.barre = function (c, x, y, w, col) { this.lueur(c, x + w / 2, y + 2, w * 0.8, col, 0.3); c.fillStyle = col; rr(c, x, y, w, 4, 2); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x + 3, y + 1.2, w - 6, 1.4); };
D.motif = function (c, X, Y, a) {
  var th = this.th, n = this.W.def.theme, m = X + T, q = Y + T; c.save(); c.strokeStyle = 'rgba(8,5,22,.42)'; c.lineWidth = 2; c.strokeRect(X + 1, Y + 1, 62, 62); c.fillStyle = c.strokeStyle = th.motif; [[7, 7], [57, 7], [7, 57], [57, 57]].forEach(function (p) { rond(c, X + p[0], Y + p[1], 2); c.fill(); }); c.lineWidth = 3.4;
  if (n === 'atrium') { c.globalAlpha = 0.75; if (a < 0.2) { rond(c, m, q, 13); c.stroke(); } else if (a < 0.4) { trait(c, [m, q - 14, m + 14, q + 11, m - 14, q + 11]); c.closePath(); c.stroke(); } else if (a < 0.55) { c.strokeRect(m - 11, q - 11, 22, 22); } else if (a < 0.75) { c.beginPath(); c.arc(m, q - 2, 13, 0.3, 2.84); c.stroke(); } }
  if (n === 'galerie') { c.lineWidth = 2; for (var i = 0; i < 4; i++) { trait(c, [X + 3, Y + 8 + i * 16, X + 61, Y + 8 + i * 16]); c.stroke(); } c.fillRect(X + 10 + a * 36, Y + 9, 3, 14); c.fillRect(X + 48 - a * 36, Y + 41, 3, 14); }
  if (n === 'soussol' && a > 0.62) { c.lineWidth = 3; for (var j = 0; j < 4; j++) { trait(c, [X + 18, Y + 20 + j * 8, X + 46, Y + 20 + j * 8]); c.stroke(); } }
  if (n === 'archives') { c.lineWidth = 2.5; rr(c, X + 6, Y + 8, 52, 22, 3); c.stroke(); rr(c, X + 6, Y + 35, 52, 22, 3); c.stroke(); c.fillStyle = '#cdb98a'; c.globalAlpha = 0.75; c.fillRect(X + 24, Y + 13, 16, 7); c.fillRect(X + 24, Y + 40, 16, 7); }
  if (n === 'scene') { c.lineWidth = 2; for (var k = 0; k < 4; k++) { trait(c, [X + 8 + k * 16, Y + 3, X + 8 + k * 16, Y + 61]); c.stroke(); } }
  c.restore();
};
/* Plans de fond : n=0 lointain, n=1 moyen. Bande répétée de 1280 x 800, le sol est vers y=640. */
D.ciel = function (c) { var th = this.th, i; degrade(c, th.fond[0], th.fond[1], 1280, 800); for (i = 0; i < 70; i++) { c.fillStyle = 'rgba(220,225,255,' + (0.12 + alea(i * 7) * 0.4) + ')'; var r = 0.7 + alea(i * 3) * 1.1; c.fillRect(alea(i) * 1280, alea(i * 11) * 470, r * 1.6, r * 1.6); } [[200, 0], [720, 1], [1130, 2]].forEach(function (p) { [-1280, 0, 1280].forEach(function (d) { halo(c, p[0] + d, 610, 330, th.neon[p[1]], 0.17); }); }); };
D.fond_atrium = function (c, n) {
  var i, k, x, th = this.th, N = th.neon;
  if (n === 0) {
    this.ciel(c); c.fillStyle = 'rgba(17,18,58,.55)'; chapiteau(c, 300, 660, 330, 270); chapiteau(c, 1100, 660, 260, 210); c.strokeStyle = 'rgba(14,15,48,.5)'; montagnes(c, 660, 1); brume(c, 640, 240, th.brume, 0.42);
    c.fillStyle = 'rgba(10,10,38,.72)'; chapiteau(c, 560, 700, 260, 180, N[1]); chapiteau(c, 120, 700, 200, 150, N[0]); guirlande(c, 120, 545, 560, 515, 30, 18, N, 2.4); guirlande(c, 560, 515, 1400, 545, 44, 32, N, 2.4); guirlande(c, -720, 515, 120, 545, 44, 32, N, 2.4); brume(c, 720, 170, th.brume, 0.38);
  } else {
    c.strokeStyle = '#0b0a24'; c.fillStyle = '#0b0a24'; barriere(c, 300, 652, 150); barriere(c, 470, 652, 150); barriere(c, 930, 652, 150); barriere(c, 1100, 652, 130);
    /* fils à linge : les petits manteaux que personne n'est revenu chercher */
    c.lineWidth = 9; [270, 640, 905, 1262].forEach(function (p) { trait(c, [p, 660, p, 372]); c.stroke(); }); c.lineWidth = 2.4; [[270, 640], [905, 1262]].forEach(function (p, m) { for (i = 0; i < 2; i++) { var y = 396 + i * 104; c.strokeStyle = '#0b0a24'; trait(c, [p[0], y, p[1], y]); c.stroke(); for (k = 0; k < 7; k++) { x = p[0] + 32 + k * 50; if (x > p[1] - 18) continue; c.fillStyle = ['#7a3f63', '#8a6a4a', '#3f5f86', '#5b4390', '#3d6f7a'][Math.floor(alea(k * 7 + i * 31 + m * 5) * 5)]; var hh = 46 + alea(k + i * 9 + m) * 14; c.beginPath(); c.moveTo(x - 7, y + 6); c.quadraticCurveTo(x, y - 1, x + 7, y + 6); c.lineTo(x + 17, y + 22); c.lineTo(x + 14, y + 38); c.lineTo(x + 10, y + 31); c.lineTo(x + 13, y + 8 + hh); c.lineTo(x - 13, y + 8 + hh); c.lineTo(x - 10, y + 31); c.lineTo(x - 14, y + 38); c.lineTo(x - 17, y + 22); c.closePath(); c.fill(); c.strokeStyle = N[(k + m) % 2]; c.globalAlpha = 0.5; c.lineWidth = 1.6; c.stroke(); c.globalAlpha = 1; c.lineWidth = 2.4; c.fillStyle = 'rgba(8,6,24,.5)'; c.fillRect(x - 1, y + 10, 1.6, hh - 4); if (alea(k * 3 + i) > 0.5) { rond(c, x + 4, y + 24, 1.7); c.fill(); } } } });
    baraque(c, 42, 660, 190, 170, N[0], N[0], 'sourire'); baraque(c, 676, 660, 190, 190, N[2], N[1], 'bouton');
    guirlande(c, 232, 470, 676, 452, 16, 17, N, 3); guirlande(c, 866, 452, 1322, 470, 16, 17, N, 3); guirlande(c, -414, 452, 42, 470, 16, 17, N, 3);
    var g = c.createLinearGradient(0, 640, 0, 800); g.addColorStop(0, '#12103a'); g.addColorStop(1, '#0a0922'); c.fillStyle = g; c.fillRect(0, 654, 1280, 150); for (i = 0; i < 46; i++) { x = alea(i * 3) * 1240; c.globalAlpha = 0.12 + alea(i) * 0.26; c.fillStyle = N[i % 3]; c.fillRect(x, 662 + alea(i * 7) * 110, 20 + alea(i * 5) * 60, 2.4); } c.globalAlpha = 1;
  }
};
D.fond_galerie = function (c, n, pluie) {
  var i, k, a, b, th = this.th, N = th.neon;
  if (n === 0) { /* palais des glaces */ this.ciel(c); for (i = 0; i < 8; i++) { var x0 = i * 160 + 18; var g = c.createLinearGradient(x0, 0, x0 + 124, 0); g.addColorStop(0, 'rgba(255,190,250,.05)'); g.addColorStop(0.4, 'rgba(210,190,255,.2)'); g.addColorStop(0.55, 'rgba(120,90,200,.08)'); g.addColorStop(1, 'rgba(255,190,250,.12)'); c.fillStyle = g; c.beginPath(); c.moveTo(x0, 760); c.bezierCurveTo(x0 + 26, 600, x0 - 22, 460, x0 + 6, 330); c.quadraticCurveTo(x0 + 62, 236, x0 + 118, 330); c.bezierCurveTo(x0 + 98, 460, x0 + 146, 600, x0 + 124, 760); c.closePath(); c.fill(); c.strokeStyle = 'rgba(16,8,38,.75)'; c.lineWidth = 9; c.stroke(); c.strokeStyle = N[i % 3]; c.globalAlpha = 0.28; c.lineWidth = 2; c.stroke(); c.globalAlpha = 1; } brume(c, 700, 260, th.brume, 0.34); return; }
  for (i = 0; i < 3; i++) guirlande(c, i * 426.7, 306, (i + 1) * 426.7, 306, 20, 13, N, 3);
  for (i = 0; i < 6; i++) {
    var x = i * 213 + 30, y = 372 + (i % 2) * 76, w = 130, h = 100; c.save(); c.translate(x + w / 2, y + h / 2); c.rotate((alea(i * 5) - 0.5) * 0.09); c.translate(-w / 2, -h / 2);
    halo(c, w / 2, h / 2, 150, N[i % 3], 0.3); c.fillStyle = 'rgba(8,3,20,.55)'; c.fillRect(-6, 0, w + 20, h + 18); neon(c, N[i % 3], 4, function () { c.rect(-13, -13, w + 26, h + 26); }, 0.8); c.fillStyle = '#5b3a24'; c.fillRect(-7, -7, w + 14, h + 14);
    c.fillStyle = pluie ? '#66729a' : '#cdbfae'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
    if (pluie) { c.fillStyle = '#4c5673'; rond(c, 40, 20, 26, 14); c.fill(); rond(c, 74, 16, 34, 16); c.fill(); c.strokeStyle = '#dfe9ff'; c.lineWidth = 2; for (k = 0; k < 16; k++) { a = 10 + alea(k * 3 + i) * 112; b = 34 + alea(k * 9 + i) * 48; trait(c, [a, b, a - 4, b + 12]); c.stroke(); } }
    else { c.fillStyle = '#e29a24'; rond(c, 98, 24, 14); c.fill(); c.strokeStyle = '#e29a24'; c.lineWidth = 3; for (k = 0; k < 8; k++) { a = k * 0.785; trait(c, [98 + Math.cos(a) * 18, 24 + Math.sin(a) * 18, 98 + Math.cos(a) * 25, 24 + Math.sin(a) * 25]); c.stroke(); } }
    c.strokeStyle = pluie ? '#3c4a43' : '#4d8060'; c.lineWidth = 5; trait(c, [4, 84, 126, 82]); c.stroke(); c.strokeStyle = '#3d2747'; c.lineWidth = 3;
    if (i % 3 === 0) { rond(c, 40, 62, 12, 7); c.stroke(); rond(c, 56, 54, 6); c.stroke(); trait(c, [33, 68, 33, 80]); c.stroke(); trait(c, [46, 68, 46, 80]); c.stroke(); trait(c, [28, 58, 20, 50]); c.stroke(); }
    else if (i % 3 === 1) { rond(c, 44, 48, 8); c.stroke(); trait(c, [44, 56, 44, 72, 38, 82]); c.stroke(); trait(c, [44, 72, 50, 82]); c.stroke(); trait(c, [32, 62, 56, 62]); c.stroke(); }
    else { c.strokeRect(30, 52, 34, 28); trait(c, [26, 54, 47, 36, 68, 54]); c.stroke(); }
    c.fillStyle = '#080414'; c.beginPath(); c.moveTo(14, h + 7); c.quadraticCurveTo(17, h + 46, 20, h + 58 + i * 5); c.quadraticCurveTo(25, h + 40, 25, h + 7); c.fill();
    c.restore();
  }
};
D.fond_soussol = function (c, n) {
  var i, j, th = this.th, N = th.neon, x;
  if (n === 0) { c.fillStyle = th.fond[0]; c.fillRect(0, 0, 1280, 800);
    c.fillStyle = th.fond[1]; for (i = 0; i < 32; i++) for (j = 0; j < 20; j++) if (alea(i * 7 + j * 3) > 0.35) c.fillRect(i * 40 + (j % 2 ? 20 : 0) + 2, j * 40 + 2, 36, 36);
    [[90, 200, 0], [560, 420, 1], [1090, 640, 0]].forEach(function (p) { halo(c, p[0], p[1], 300, N[p[2]], 0.2); halo(c, p[0] + 1280, p[1], 300, N[p[2]], 0.2); halo(c, p[0] - 1280, p[1], 300, N[p[2]], 0.2); });
    [[22, '#0a1422'], [9, 'rgba(130,190,200,.2)']].forEach(function (z) { c.strokeStyle = z[1]; c.lineWidth = z[0]; var d = z[0] < 20 ? -5 : 0; trait(c, [200 + d, 0, 200 + d, 800]); c.stroke(); trait(c, [980 + d, 0, 980 + d, 800]); c.stroke(); trait(c, [0, 260 + d, 200, 260 + d]); c.stroke(); trait(c, [980, 560 + d, 1280, 560 + d]); c.stroke(); trait(c, [200, 700 + d, 980, 700 + d]); c.stroke(); });
    [[60, 90], [640, 560], [1130, 330]].forEach(function (p, k) { neon(c, N[k % 2], 5, function () { c.moveTo(p[0], p[1]); c.lineTo(p[0] + 90, p[1]); }, 1); }); return; }
  /* cuves étiquetées, la plus ancienne porte H.V. */
  var noms = ['H.V.', '1', '2', '3', '4', '5'];
  for (i = 0; i < 6; i++) { x = i * 213 + 34; var y = i % 2 ? 60 : 440, w = 128, h = 250, niv = y + 50 + alea(i) * 50, col = N[i % 2]; halo(c, x + 64, niv, 130, col, 0.28); c.globalAlpha = 0.92;
    c.strokeStyle = '#101c2e'; c.lineWidth = 12; trait(c, [x + w / 2, y, x + w / 2, y - 70]); c.stroke(); c.fillStyle = 'rgba(90,150,170,.22)'; rr(c, x, y, w, h, 40); c.fill(); c.save(); rr(c, x + 6, y + 6, w - 12, h - 12, 34); c.clip(); c.fillStyle = '#07040f'; c.fillRect(x, niv, w, h); c.restore(); neon(c, col, 3, function () { c.moveTo(x + 14, niv); c.lineTo(x + w - 14, niv); }, 0.7);
    c.strokeStyle = '#4e6d7c'; c.lineWidth = 6; rr(c, x, y, w, h, 40); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.14)'; rr(c, x + 16, y + 26, 10, h - 70, 5); c.fill(); c.fillStyle = '#c4b78f'; rr(c, x + 30, y + 150, 68, 34, 3); c.fill(); c.fillStyle = ENCRE; c.font = '700 22px Andika, sans-serif'; c.textAlign = 'center'; c.fillText(noms[i], x + 64, y + 175); c.globalAlpha = 1; }
};
D.fond_archives = function (c, n) {
  var i, j, k, th = this.th, N = th.neon;
  if (n === 0) { this.ciel(c); c.fillStyle = 'rgba(8,20,30,.6)'; chapiteau(c, 330, 690, 420, 330, N[0]); chapiteau(c, 980, 690, 300, 230); guirlande(c, 330, 382, 980, 482, 40, 24, N, 2.6); guirlande(c, 980, 482, 1610, 382, 40, 24, N, 2.6); guirlande(c, -300, 482, 330, 382, 40, 24, N, 2.6); brume(c, 700, 260, th.brume, 0.4); return; }
  for (i = 0; i < 4; i++) { var x = i * 320 + 20, col = N[i % 3]; halo(c, x + 105, 420, 240, col, 0.18); c.fillStyle = '#15121f'; c.fillRect(x, 300, 210, 500); c.fillStyle = 'rgba(8,16,24,.9)'; for (j = 0; j < 6; j++) c.fillRect(x + 10, 312 + j * 82, 190, 70);
    for (j = 0; j < 6; j++) for (k = 0; k < 11; k++) { var a = alea(i * 97 + j * 13 + k); if (a < 0.14) continue; var h = 36 + a * 26; c.fillStyle = ['#6f6a78', '#54506c', '#6b3350', '#8b8494', '#39586a'][Math.floor(a * 5)]; c.fillRect(x + 14 + k * 17, 382 + j * 82 - h, 14, h); c.fillStyle = 'rgba(8,6,20,.55)'; c.fillRect(x + 17 + k * 17, 382 + j * 82 - h + 10, 8, 3); }
    c.fillStyle = col; c.globalAlpha = 0.1; c.fillRect(x, 300, 210, 500); c.globalAlpha = 1; neon(c, col, 4, function () { c.moveTo(x + 8, 292); c.lineTo(x + 202, 292); }, 0.9);
    c.strokeStyle = '#241c30'; c.lineWidth = 5; trait(c, [x + 236, 800, x + 262, 270]); c.stroke(); trait(c, [x + 268, 800, x + 288, 270]); c.stroke(); c.lineWidth = 3; for (j = 0; j < 12; j++) { trait(c, [x + 238 + j * 2, 770 - j * 42, x + 270 + j * 1.6, 770 - j * 42]); c.stroke(); } }
};
D.fond_scene = function (c, n) {
  var i, x, th = this.th, N = th.neon;
  if (n === 0) { degrade(c, th.fond[0], th.fond[1], 1280, 800); for (i = 0; i < 32; i++) { var g = c.createLinearGradient(i * 40, 0, i * 40 + 40, 0); g.addColorStop(0, 'rgba(12,0,16,.6)'); g.addColorStop(0.5, 'rgba(190,34,120,.2)'); g.addColorStop(1, 'rgba(12,0,16,.6)'); c.fillStyle = g; c.fillRect(i * 40, 0, 40, 800); } [[320, 0], [960, 1]].forEach(function (p) { halo(c, p[0], 520, 360, N[p[1]], 0.2); }); brume(c, 700, 240, th.brume, 0.3); return; }
  c.strokeStyle = '#14051a'; for (i = 0; i < 2; i++) { c.save(); arche(c, i * 640 + 320, 690, 470, 380, [N[1], N[0], '#fff3dc']); c.restore(); }
  c.strokeStyle = 'rgba(18,4,20,.9)'; c.lineWidth = 3; for (i = 0; i < 10; i++) { x = i * 128 + 40; var l = 180 + alea(i) * 130; trait(c, [x, 0, x, l]); c.stroke(); c.fillStyle = 'rgba(18,4,20,.9)'; rr(c, x - 13, l, 26, 38, 8); c.fill(); }
  for (i = 0; i < 4; i++) { x = i * 320; c.save(); c.translate(x, 430 + (i % 2) * 26); halo(c, 0, 0, 80, N[i % 2], 0.4); if (!i) { c.save(); c.translate(1280, 0); neon(c, N[0], 5, function () { forme(c, 'coeur', 24); }, 1); c.restore(); } neon(c, N[i % 2], 5, function () { forme(c, i % 2 ? 'etoile' : 'coeur', 24); }, 1); c.restore(); }
  c.fillStyle = '#16051c'; for (i = 0; i < 26; i++) { x = i * 49 + 8; c.beginPath(); c.arc(x + 17, 640, 19, Math.PI, 0); c.fill(); rond(c, x + 3, 622, 6, i % 3 ? 6 : 14); c.fill(); rond(c, x + 31, 622, 6, i % 3 ? 6 : 14); c.fill(); c.fillRect(x - 2, 640, 38, 160); }
};
/* Fête foraine des écrans de titre et de crédits : sol à la hauteur demandée, défilement vit */
D.foire = function (c, w, h, t, sol, vit) {
  var f = this.fo, i, x; if (!f) { var th = this.th, a = toile(1280, 800, 1.5), b = toile(1280, 800, 1.5); this.th = THEMES.atrium; this.fond_atrium(a[1], 0); this.fond_atrium(b[1], 1); f = this.fo = [a[0], b[0], this.faireroue(1.5), this.fairetuyau(1.5)]; this.th = th; }
  var k = Math.max(h / (h > w ? 1000 : 470), w / 1280), y = sol - 668 * k, W0 = 1280 * k; c.fillStyle = THEMES.atrium.fond[0]; c.fillRect(0, 0, w, h);
  for (x = -(t * vit * 0.3 * k) % W0; x < w; x += W0) c.drawImage(f[0], x, y, W0 + 1, 800 * k); c.save(); c.translate(w * (h > w ? 0.82 : 0.47), sol - 250 * k); c.rotate(t * 0.07); c.drawImage(f[2], -230 * k, -230 * k, 460 * k, 460 * k); c.restore(); for (x = -(t * vit * k) % W0; x < w; x += W0) c.drawImage(f[1], x, y, W0 + 1, 800 * k); for (x = -(t * vit * 1.3 * k) % W0; x < w; x += W0) c.drawImage(f[3], x, -4 * k, W0 + 1, 120 * k);
  c.fillStyle = '#0a0922'; c.fillRect(0, sol + 10 * k, w, h - sol); var e = 34 * k, g = c.createLinearGradient(0, sol, 0, sol + e); g.addColorStop(0, '#a9c0de'); g.addColorStop(0.28, '#7f8fc0'); g.addColorStop(0.3, '#1b1838'); g.addColorStop(1, '#121029'); c.fillStyle = g; c.fillRect(0, sol, w, e); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, sol + 1, w, 2 * k); c.fillStyle = 'rgba(255,79,200,.35)'; var pas = 220 * k, d = -(t * vit * 1.8 * k) % pas; for (x = d - pas; x < w; x += pas) { c.fillStyle = 'rgba(255,79,200,.3)'; c.fillRect(x + 20 * k, sol + 3 * k, 46 * k, 6 * k); c.fillStyle = 'rgba(12,8,30,.5)'; c.fillRect(x, sol, 2 * k, 10 * k); halo(c, x + 120 * k, sol + 26 * k, 60 * k, '#5dffa0', 0.4); c.fillStyle = '#5dffa0'; c.fillRect(x + 90 * k, sol + 24 * k, 60 * k, 4 * k); c.fillStyle = '#e8fff2'; c.fillRect(x + 94 * k, sol + 25.2 * k, 52 * k, 1.5 * k); }
};
/* Enseignes suspendues : def.signes = [x, y, mot de TXT.neons ou forme, couleur] */
D.enseignes = function (c, W, t, X, Y) {
  var l = W.def.signes || [], i, s, th = this.th, mots = TXT[opt.l].neons;
  for (i = 0; i < l.length; i++) { s = l[i]; var x = s[0] * T, y = s[1] * T; if (x < X - 220 || x > X + this.vw + 220 || y < Y - 120 || y > Y + this.vh + 120) continue; var txt = typeof s[2] === 'number' ? (s[2] === 3 ? '17:00' : mots[s[2]]) : null, col = th.neon[s[3]], cle = 'n' + s[2] + s[3] + opt.l, im = this.spr[cle];
    if (!im) { var q = toile(360, 150, Math.min(this.s, 2)); q[1].translate(180, 75); if (txt) { var z = q[1]; z.font = '700 34px Andika, sans-serif'; var lt = Math.min(250, z.measureText(txt).width) / 2 + 22; z.fillStyle = 'rgba(11,9,32,.94)'; rr(z, -lt, -30, lt * 2, 60, 12); z.fill(); neon(z, col, 3, function () { z.rect(-lt + 5, -25, lt * 2 - 10, 50); }, this.s * 0.45); neonTexte(z, txt, 0, 2, 34, col, 250, this.s * 0.6); } else neon(q[1], col, 6, function () { forme(q[1], s[2], 32); }, this.s * 0.7); im = this.spr[cle] = q[0]; }
    var f = 1, a = Math.floor(t * 14) + i * 97; if (alea(Math.floor(t / 3.1) + i * 5) < 0.4 && t % 3.1 < 0.7 && alea(a) < 0.55) f = 0.25; if (s[2] === 'fleche') f *= 0.62 + 0.38 * Math.sin(t * 6);
    var lg = txt ? 90 : 34; c.strokeStyle = '#090718'; c.lineWidth = 2.4; trait(c, [x - lg * 0.7, y - 14, x - lg * 0.7, y - 420]); c.stroke(); trait(c, [x + lg * 0.7, y - 14, x + lg * 0.7, y - 420]); c.stroke(); this.lueur(c, x, y, 130, col, 0.34 * f); c.globalAlpha = txt ? 0.72 + 0.28 * f : 0.25 + 0.75 * f; c.drawImage(im, x - 180, y - 75, 360, 150); c.globalAlpha = 1; }
};

/* ================= Personnages ================= */
/* Gotchi : dessins originaux de la créatrice du personnage, une image par pose.
   ax, ay = point au sol ; t = tête [x, y, largeur, hauteur] ; b = bouche [x, y, rayon, angle, écrasement] */
var POSES = {
  face: { ax: 120, ay: 500, t: [24, 0, 191, 221], b: [120, 176, 40, 0, 1], y: [[63, 117, 47, 45], [130, 117, 45, 45]] },
  profil: { ax: 105, ay: 499, t: [10, 0, 170, 220], b: [166, 172, 34, 0.05, 0.42] },
  dos: { ax: 105, ay: 499, t: [2, 0, 200, 221] },
  course: { ax: 134, ay: 432, t: [60, 0, 170, 190], b: [167, 152, 36, 0.06, 1] },
  saut: { ax: 151, ay: 390, t: [48, 0, 165, 180], b: [156, 128, 34, -0.06, 1] },
  dessin: { ax: 199, ay: 957, k: 0.0501, t: [20, 0, 390, 448], b: [236, 354, 84, 0.04, 1], y: [[137, 244, 92, 88], [259, 244, 72, 88]] }
};
/* Planche animée tirée du GIF de Gotchi : 0 à 7 course, 8 à 11 saut, 12 à 16 joie. Cases de 380 x 472, sol à y = 452. s = écran [x, y, largeur, hauteur] */
var ANIM = { l: 380, h: 472, ax: 190, ay: 452, k: 0.122, col: 6, s: [[173,64,99,104],[172,75,99,105],[174,89,103,104],[172,68,100,104],[170,62,101,103],[170,67,101,105],[172,80,100,106],[170,54,100,103],[160,69,103,104],[164,83,103,104],[190,76,100,102],[196,94,99,105],[148,54,101,100],[140,63,106,104],[150,87,103,103],[166,114,101,103],[166,112,101,103]] };
D.charge = function (fait) {
  var n = Object.keys(POSES).concat('anim'), reste = n.length;
  n.forEach(function (k) {
    var im = new Image(), fin = function () { if (--reste === 0 && fait) fait(); };
    im.onload = function () { /* réductions successives : net à toutes les tailles */
      var l = [im], w = im.width, h = im.height; for (var i = 0; i < 3; i++) { var c = document.createElement('canvas'); w = Math.ceil(w / 2); h = Math.ceil(h / 2); c.width = w; c.height = h; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(l[i], 0, 0, w, h); l.push(c); }
      var q = POSES[k] || ANIM; q.im = l; q.w = im.width; q.H = im.height; if (POSES[k]) q.h = im.height; fin();
    }; im.onerror = fin; im.src = 'img/' + k + '.png';
  });
};
D.gotchi = function (c, x, y, o) {
  o = o || {}; var t = o.t || 0, q = o.pose || 'dessin', b = 0, inc = 0, p, k, i, e;
  var im = -1; if (ANIM.im) { if (q === 'marche') im = Math.floor(((o.run || 0) / 6.2832 % 1 + 1) % 1 * 8); if (q === 'vol') im = o.vy < -330 ? 7 : o.vy < -110 ? 8 : o.vy < 130 ? 9 : o.vy < 420 ? 10 : 11; if (q === 'joie') im = 12 + clamp(Math.floor((o.j || 0) * 9), 0, 4); } else if (q === 'marche' || q === 'vol' || q === 'joie') q = 'saut';
  if (im >= 0) { var e0 = ANIM.s[im]; p = { ax: ANIM.ax, ay: ANIM.ay, k: ANIM.k, im: ANIM.im, t: [e0[0] - 60, e0[1] - 44, 168, 184], b: [e0[0] + 54, e0[1] + 72, 34, 0.06, 1] }; } else { p = POSES[q]; if (!p.im) return; } k = p.k || 0.0958;
  c.save(); c.translate(x, y - b); c.scale((o.dir || 1) * (1 + (o.sq || 0)), (1 - (o.sq || 0)) * (q === 'face' || q === 'dessin' ? 1 + Math.sin(t * 2.4) * 0.012 : 1)); if (o.rot || inc) { c.translate(0, -16); c.rotate((o.rot || 0) + inc); c.translate(0, 16); }
  c.scale(k, k); c.translate(-p.ax, -p.ay);
  var m = c.getTransform ? c.getTransform() : { a: 1, b: 0 }, ech = Math.sqrt(m.a * m.a + m.b * m.b), n = ech > 0.5 ? 0 : ech > 0.25 ? 1 : ech > 0.125 ? 2 : 3; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; if (im >= 0) { n = ech > 0.55 ? 0 : ech > 0.27 ? 1 : 2; var z = p.im[n], f0 = z.width / ANIM.w; c.drawImage(z, im % 6 * ANIM.l * f0, Math.floor(im / 6) * ANIM.h * f0, ANIM.l * f0, ANIM.h * f0, 0, 0, ANIM.l, ANIM.h); } else c.drawImage(p.im[n], 0, 0, p.w, p.h); c.lineCap = c.lineJoin = 'round';
  if (o.cligne && p.y) for (i = 0; i < p.y.length; i++) { e = p.y[i]; c.fillStyle = '#fc0077'; c.fillRect(e[0], e[1], e[2], e[3]); c.fillStyle = '#ffe3f1'; var u = e[3] / 9; c.fillRect(e[0] + e[2] * 0.12, e[1] + u * 5, e[2] * 0.76, u); c.fillRect(e[0] + e[2] * 0.02, e[1] + u * 4, e[2] * 0.12, u); c.fillRect(e[0] + e[2] * 0.86, e[1] + u * 4, e[2] * 0.12, u); }
  if (o.sourire && p.b) { e = p.b; c.save(); c.translate(e[0], e[1]); c.rotate(e[3]); c.scale(e[4], 1); [['#fff3dc', 0.5], ['#a3001f', 0.27]].forEach(function (a) { c.strokeStyle = a[0]; c.lineWidth = e[2] * a[1]; c.beginPath(); c.moveTo(-e[2], -e[2] * 0.12); c.quadraticCurveTo(0, e[2] * 0.95, e[2], -e[2] * 0.12); c.stroke(); }); c.restore(); }
  /* fêlures = coups reçus */ var f = Math.min(3, o.felures || 0), T0 = p.t, FL = [[0.62, 0.1, 0.54, 0.2, 0.64, 0.28, 0.56, 0.4], [0.98, 0.62, 0.86, 0.68, 0.92, 0.78, 0.78, 0.88], [0.04, 0.55, 0.16, 0.62, 0.08, 0.72, 0.2, 0.82]];
  for (i = 0; i < f; i++) { var l = FL[i].map(function (v, j) { return j % 2 ? T0[1] + v * T0[3] : T0[0] + v * T0[2]; }); c.strokeStyle = '#fff0f7'; c.lineWidth = T0[2] * 0.055; trait(c, l); c.stroke(); c.strokeStyle = '#2a0a1e'; c.lineWidth = T0[2] * 0.03; trait(c, l); c.stroke(); }
  c.restore();
};
var COEUR = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
D.coeur = function (c, x, y, s, col) { c.fillStyle = col; c.beginPath(); for (var j = 0; j < 6; j++) for (var i = 0; i < 7; i++) if (COEUR[j][i] === '#') c.rect(x + (i - 3.5) * s, y + (j - 3) * s, s + 0.2, s + 0.2); c.fill(); };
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
/* Le Grand Sourire : masque de scène géant suspendu à des fils */
D.sourire = function (c, b, t, achats, fini) {
  var x = b.x, y = b.y + 20, sh = b.s === 'fele' ? Math.sin(t * 60) * 5 : 0, r = b.regard; c.save(); c.translate(x + sh, y + Math.sin(t * 1.3) * 6 + (fini ? 26 : 0)); if (fini) c.rotate(0.06); c.lineJoin = c.lineCap = 'round';
var i; for (i = -4; i <= 4; i++) { c.strokeStyle = '#2a0a14'; c.lineWidth = 6; trait(c, [i * 32, -132 + i * i * 5, i * 58, -520]); c.stroke(); c.strokeStyle = i % 2 ? '#e8b53a' : '#d8584a'; c.lineWidth = 2.6; trait(c, [i * 32, -132 + i * i * 5, i * 58, -520]); c.stroke(); }
  var g = c.createRadialGradient(-40, -60, 10, 0, 0, 190); g.addColorStop(0, '#fffaf0'); g.addColorStop(0.6, '#eadfd2'); g.addColorStop(1, '#a58f9a'); c.fillStyle = g; c.strokeStyle = ENCRE; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -140); c.bezierCurveTo(100, -140, 150, -70, 142, 10); c.bezierCurveTo(136, 90, 70, 142, 0, 142); c.bezierCurveTo(-70, 142, -136, 90, -142, 10); c.bezierCurveTo(-150, -70, -100, -140, 0, -140); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = 'rgba(214,70,90,.4)'; rond(c, -92, 22, 26, 18); c.fill(); rond(c, 92, 22, 26, 18); c.fill();
  /* yeux */ for (i = -1; i <= 1; i += 2) { c.save(); c.translate(i * 58, -36); c.fillStyle = '#1a0a18'; rond(c, 0, 0, 34, 26 * (0.18 + r * 0.82)); c.fill(); c.stroke(); if (r > 0.5) { c.fillStyle = '#ffe9a0'; rond(c, 0, 0, 14); c.fill(); c.fillStyle = '#fff'; rond(c, 0, 0, 7); c.fill(); } c.lineWidth = 5; c.beginPath(); c.arc(0, -4, 42, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); c.restore(); }
  /* bouche */ var o = fini ? 0.35 : 0.75 + Math.sin(t * 2.2) * 0.08 + (b.s === 'dents' ? 0.25 : 0); c.fillStyle = '#2a0610'; c.beginPath(); c.moveTo(-104, 34); c.quadraticCurveTo(0, 74, 104, 34); c.quadraticCurveTo(78, 60 + 62 * o, 0, 60 + 66 * o); c.quadraticCurveTo(-78, 60 + 62 * o, -104, 34); c.closePath(); c.fill(); c.save(); c.clip(); c.fillStyle = '#fffaf0'; c.strokeStyle = ENCRE; c.lineWidth = 2.4; for (i = -6; i <= 6; i++) { if (b.n > 0 && (i === 2 || i === -4)) continue; if (b.n > 1 && (i === 0 || i === 5)) continue; var ty = 54 - i * i * 0.62; rr(c, i * 16 - 8, ty - 18, 15.5, 36, 5); c.fill(); c.stroke(); rr(c, i * 16 - 8, ty + 52 * o, 15.5, 36, 5); c.fill(); c.stroke(); } c.restore(); c.strokeStyle = '#a81f3b'; c.lineWidth = 7; c.beginPath(); c.moveTo(-110, 28); c.quadraticCurveTo(0, 74, 110, 28); c.stroke();
  /* fêlures noires, recousues avec les boutons vendus à Pelote */ var fl = [[-20, -138, -8, -100, -26, -74, -6, -48], [140, -20, 112, -26, 104, -6, 122, 16], [-138, 40, -116, 56, -120, 78, -96, 92], [40, 138, 44, 122, 62, 116], [84, -112, 74, -92, 92, -80], [-104, -96, -88, -84, -96, -66]];
  for (i = 0; i < 6; i++) { c.strokeStyle = '#1a0a18'; c.lineWidth = 4; trait(c, fl[i]); c.stroke(); if (i >= achats) continue; c.strokeStyle = '#e8b53a'; c.lineWidth = 3; for (var j = 0; j + 3 < fl[i].length; j += 2) for (var u = 0.25; u < 1; u += 0.5) { var ux = fl[i][j] + (fl[i][j + 2] - fl[i][j]) * u, uy = fl[i][j + 1] + (fl[i][j + 3] - fl[i][j + 1]) * u; trait(c, [ux - 7, uy - 3, ux + 7, uy + 3]); c.stroke(); } this.bouton(c, fl[i][2], fl[i][3], 9, 1); }
  if (b.n > 0) { c.fillStyle = '#0c0712'; for (i = 0; i < b.n; i++) { var q = [[-58, 0], [58, 0], [0, 90]][i]; c.beginPath(); c.moveTo(q[0] - 14, q[1] - 10); c.lineTo(q[0] + 12, q[1] - 14); c.lineTo(q[0] + 8, q[1] + 60 + Math.sin(t * 2 + i) * 8); c.quadraticCurveTo(q[0], q[1] + 86, q[0] - 6, q[1] + 60); c.closePath(); c.fill(); } }
  c.restore();
};
/* Bouton doré ; l : largeur apparente de 0 à 1 quand il tourne */
D.bouton = function (c, x, y, r, l) {
  c.save(); c.translate(x, y); c.scale(Math.max(0.18, l), 1); c.strokeStyle = ENCRE; c.lineWidth = r * 0.22; c.fillStyle = '#ffc93c'; rond(c, 0, 0, r); c.fill(); c.stroke(); c.strokeStyle = '#b9791c'; c.lineWidth = r * 0.16; rond(c, 0, 0, r * 0.68); c.stroke(); c.strokeStyle = '#fff1b8'; c.beginPath(); c.arc(0, 0, r * 0.82, 3.6, 4.9); c.stroke();
  c.fillStyle = ENCRE; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (h) { rond(c, h[0] * r * 0.25, h[1] * r * 0.25, r * 0.13); c.fill(); }); c.restore();
};
/* Pelote : vieille pelote à épingles, dé à coudre en chapeau, sourire peint. ep : épingles restantes */
D.pelote = function (c, w, h, t, ep) {
  if (ep === undefined) ep = 9; var i, self = this; c.save(); c.scale(w / 200, h / 200); c.lineJoin = c.lineCap = 'round'; c.translate(100, 178);
  /* bobine */ c.strokeStyle = ENCRE; c.lineWidth = 4; c.fillStyle = '#1f8a86'; c.fillRect(-40, -34, 80, 30); c.strokeRect(-40, -34, 80, 30); c.strokeStyle = '#145f5d'; c.lineWidth = 2; for (i = 0; i < 5; i++) { trait(c, [-38, -29 + i * 5.500, 38, -32 + i * 5.500]); c.stroke(); } c.strokeStyle = ENCRE; c.lineWidth = 4; c.fillStyle = '#d8b07a'; rr(c, -52, -8, 104, 12, 5); c.fill(); c.stroke(); rr(c, -52, -42, 104, 12, 5); c.fill(); c.stroke();
  c.translate(0, -40); c.rotate(Math.sin(t * 1.1) * 0.025); c.scale(1 + Math.sin(t * 1.7) * 0.012, 1 - Math.sin(t * 1.7) * 0.014);
  /* épingles */ var E = [[-48, -66, -0.95, '#ff5fae'], [-32, -84, -0.55, '#ffd25a'], [58, -46, 1.15, '#8fd3e8'], [48, -72, 0.75, '#ff7a5c'], [30, -88, 0.4, '#fff3dc'], [-62, -40, -1.25, '#8fd3e8'], [66, -26, 1.45, '#ffd25a'], [-14, -93, -0.2, '#ff7a5c'], [-66, -20, -1.5, '#fff3dc']];
  for (i = 0; i < Math.min(9, ep); i++) { var p = E[i]; c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); c.strokeStyle = ENCRE; c.lineWidth = 5; trait(c, [0, 8, 0, -22]); c.stroke(); c.strokeStyle = '#dfe8ee'; c.lineWidth = 2.4; trait(c, [0, 8, 0, -22]); c.stroke(); c.strokeStyle = ENCRE; c.lineWidth = 3; c.fillStyle = p[3]; rond(c, 0, -25, 6); c.fill(); c.stroke(); c.restore(); }
  /* corps en velours */ var g = c.createRadialGradient(-20, -68, 8, 0, -46, 82); g.addColorStop(0, '#c8527a'); g.addColorStop(0.55, '#98305a'); g.addColorStop(1, '#5a1838'); c.fillStyle = g; c.strokeStyle = ENCRE; c.lineWidth = 4.5; c.beginPath(); c.moveTo(0, -92); c.bezierCurveTo(56, -94, 76, -62, 70, -34); c.bezierCurveTo(64, -6, 36, 2, 0, 2); c.bezierCurveTo(-36, 2, -64, -6, -70, -34); c.bezierCurveTo(-76, -62, -56, -94, 0, -92); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(60,10,36,.55)'; c.lineWidth = 2.6; [-1, 1].forEach(function (d) { c.beginPath(); c.moveTo(d * 8, -91); c.quadraticCurveTo(d * 58, -60, d * 38, -2); c.stroke(); }); c.setLineDash([5, 5]); c.strokeStyle = 'rgba(255,214,190,.6)'; c.lineWidth = 1.8; [-1, 1].forEach(function (d) { c.beginPath(); c.moveTo(d * 13, -89); c.quadraticCurveTo(d * 64, -60, d * 43, -4); c.stroke(); }); c.setLineDash([]);
  /* dé à coudre */ c.save(); c.translate(6, -92); c.rotate(0.16); c.strokeStyle = ENCRE; c.lineWidth = 3.6; c.fillStyle = '#b9c6cf'; c.beginPath(); c.moveTo(-17, 4); c.lineTo(-13, -22); c.quadraticCurveTo(0, -31, 13, -22); c.lineTo(17, 4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#7f909c'; for (i = 0; i < 9; i++) { rond(c, -8 + (i % 3) * 8, -19 + Math.floor(i / 3) * 7, 1.5); c.fill(); } c.fillStyle = '#d9a441'; rr(c, -21, 1, 42, 8, 4); c.fill(); c.stroke(); c.restore();
  /* yeux, lunettes */ var cl = Math.sin(t * 0.9) > 0.985; [-19, 19].forEach(function (x) { c.fillStyle = '#ffe9d2'; c.strokeStyle = '#d9a441'; c.lineWidth = 3.4; rond(c, x, -50, 14.5, 12); c.fill(); c.stroke(); c.fillStyle = ENCRE; if (cl) { c.fillRect(x - 6, -50, 12, 2.6); } else { rond(c, x + 1.5, -48, 4.6, 5.4); c.fill(); c.fillStyle = '#fff'; rond(c, x + 3, -50.500, 1.6); c.fill(); } }); c.strokeStyle = '#d9a441'; trait(c, [-5, -50, 5, -50]); c.stroke(); c.strokeStyle = '#4a1230'; c.lineWidth = 3; trait(c, [-31, -64, -13, -70]); c.stroke(); trait(c, [31, -64, 13, -70]); c.stroke();
  /* sourire peint */ c.strokeStyle = '#ff3b4e'; c.lineWidth = 6.5; c.beginPath(); c.moveTo(-44, -32); c.quadraticCurveTo(0, 6, 44, -32); c.stroke(); c.strokeStyle = 'rgba(255,220,210,.75)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-34, -27); c.quadraticCurveTo(-8, -10, 12, -12); c.stroke(); c.fillStyle = '#ff3b4e'; c.fillRect(-32, -24, 4, 13 + Math.sin(t) * 1.5); rond(c, -30, -10 + Math.sin(t) * 1.5, 3); c.fill();
  /* bras de ruban et aiguille */ var br = Math.sin(t * 1.6) * 0.12; [[-62, -16, -84, 8, -66, 20], [62, -16, 88, -4, 78, -30]].forEach(function (a, k) { c.save(); if (k) { c.translate(62, -16); c.rotate(br); c.translate(-62, 16); } c.strokeStyle = ENCRE; c.lineWidth = 12; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(a[2], a[3], a[4], a[5]); c.stroke(); c.strokeStyle = '#ffd25a'; c.lineWidth = 6.5; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(a[2], a[3], a[4], a[5]); c.stroke(); c.fillStyle = '#c8527a'; c.strokeStyle = ENCRE; c.lineWidth = 3.4; rond(c, a[4], a[5], 9); c.fill(); c.stroke(); if (k) { c.strokeStyle = ENCRE; c.lineWidth = 5; trait(c, [a[4] - 8, a[5] + 12, a[4] + 12, a[5] - 36]); c.stroke(); c.strokeStyle = '#eef4f8'; c.lineWidth = 2.4; trait(c, [a[4] - 8, a[5] + 12, a[4] + 12, a[5] - 36]); c.stroke(); c.strokeStyle = '#ff5fae'; c.lineWidth = 2; c.beginPath(); c.moveTo(a[4] - 7, a[5] + 10); c.bezierCurveTo(a[4] - 40, a[5] + 40, a[4] + 20, a[5] + 60, a[4] - 34, a[5] + 66); c.stroke(); } c.restore(); });
  c.restore();
};
/* Croix de l'hôpital, avec un coeur recousu */
D.croix = function (c, x, y, s) { c.fillStyle = '#d0213c'; c.fillRect(x - s * 0.3, y - s, s * 0.6, s * 2); c.fillRect(x - s, y - s * 0.3, s * 2, s * 0.6); this.coeur(c, x, y + s * 0.05, s * 0.1, '#fff3dc'); };
/* Écran-titre : Gotchi dans sa boîte de jouet, le sourire est peint sur la vitre */
D.titreBoite = function (c, w, h, t, libre, nom) {
  var i; c.save(); c.scale(w / 300, h / 340); c.translate(150, 178); c.rotate(Math.sin(t * 0.8) * 0.018 - 0.02); c.translate(-150, -178); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = ENCRE; c.lineWidth = 5;
  c.fillStyle = '#12595a'; trait(c, [246, 46, 274, 32, 274, 304, 246, 326]); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#3fb0a8'; trait(c, [36, 46, 66, 32, 274, 32, 246, 46]); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2b9a94'; c.beginPath(); c.moveTo(104, 34); c.lineTo(110, 8); c.quadraticCurveTo(150, -4, 190, 8); c.lineTo(196, 34); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#3b1733'; rr(c, 128, 12, 44, 11, 5); c.fill(); c.lineWidth = 3; c.stroke(); c.lineWidth = 5;
  c.fillStyle = '#1f8a86'; c.fillRect(36, 46, 210, 280); c.strokeRect(36, 46, 210, 280); c.fillStyle = '#ffd25a'; for (i = 0; i < 11; i++) { c.beginPath(); c.arc(46.500 + i * 19, 49, 6, 0, Math.PI); c.fill(); }
  /* intérieur */ var g = c.createLinearGradient(0, 64, 0, 272); g.addColorStop(0, '#2a0f2b'); g.addColorStop(1, '#6b2350'); c.fillStyle = g; rr(c, 54, 66, 174, 204, 16); c.fill(); c.save(); rr(c, 54, 66, 174, 204, 16); c.clip(); c.fillStyle = 'rgba(255,255,255,.07)'; for (i = 0; i < 7; i++) { rond(c, 70 + i * 26, 250, 12, 5); c.fill(); } c.fillStyle = '#1b0a1e'; rond(c, 141, 262, 52, 9); c.fill(); c.save(); c.translate(141, 260 - (libre ? 8 + Math.abs(Math.sin(t * 2.4)) * 12 : 0)); c.scale(3.7, 3.7); this.gotchi(c, 0, 0, { t: t, pose: libre ? 'saut' : 'dessin', cligne: Math.sin(t * 1.3) > 0.97 }); c.restore(); c.restore();
  if (!libre) { c.save(); rr(c, 54, 66, 174, 204, 16); c.clip(); c.fillStyle = 'rgba(255,255,255,.13)'; trait(c, [70, 60, 118, 60, 46, 200, 46, 108]); c.closePath(); c.fill(); trait(c, [136, 60, 150, 60, 46, 262, 46, 236]); c.closePath(); c.fill(); c.restore();
    c.strokeStyle = '#d0213c'; c.lineWidth = 11; c.beginPath(); c.moveTo(70, 172); c.quadraticCurveTo(141, 262, 212, 172); c.stroke(); c.lineWidth = 8; trait(c, [62, 180, 80, 165]); c.stroke(); trait(c, [220, 180, 202, 165]); c.stroke(); c.fillStyle = '#d0213c'; [[92, 26], [150, 34], [186, 18]].forEach(function (d, k) { var l = d[1] + Math.sin(t * 0.8 + k) * 4, y = k === 1 ? 216 : 198; c.fillRect(d[0] - 2.5, y, 5, l); rond(c, d[0], y + l, 4, 5); c.fill(); }); }
  else { c.strokeStyle = '#bfe6ee'; c.lineWidth = 3; trait(c, [54, 120, 72, 104, 64, 88, 88, 78, 96, 66]); c.stroke(); trait(c, [228, 150, 208, 164, 218, 184, 202, 206, 228, 222]); c.stroke(); }
  c.strokeStyle = ENCRE; c.lineWidth = 5; rr(c, 54, 66, 174, 204, 16); c.stroke();
  /* étiquette */ c.fillStyle = '#fff3dc'; rr(c, 54, 282, 174, 34, 6); c.fill(); c.lineWidth = 3; c.stroke(); this.croix(c, 73, 299, 10); c.fillStyle = '#3b1733'; c.font = '700 15.5px Andika, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(nom || '', 90, 300, 132); c.textBaseline = 'alphabetic'; c.restore();
};
