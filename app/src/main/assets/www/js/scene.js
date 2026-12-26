/* Rendu d'une image : plans, objets, effets, obscurité. */
D.part = function (x, y, n, o) { for (var i = 0; i < n && this.parts.length < 160; i++) { var a = Math.random() * 6.283, v = (o.v || 80) * (0.4 + Math.random()); this.parts.push({ x: x, y: y, vx: Math.cos(a) * v + (o.vx || 0), vy: Math.sin(a) * v + (o.vy || 0), g: o.g === undefined ? 500 : o.g, t: 0, d: (o.d || 0.6) * (0.6 + Math.random() * 0.6), c: o.c, r: (o.r || 3) * (0.6 + Math.random() * 0.8) }); } };
D.onde = function (x, y, r) { this.parts.push({ onde: 1, x: x, y: y, t: 0, d: 0.45, r: r, vx: 0, vy: 0, g: 0 }); };

D.image = function (W, dt, o) {
  o = o || {}; var c = this.c, p = W.p, vw = this.vw, vh = this.vh, cam = this.cam, th = this.th, i, e, self = this; this.t += dt; var t = this.t;
  /* caméra */
  var bx = p.x + 10 + p.dir * vw * 0.07 + clamp(p.vx * 0.16, -50, 50), by = p.y + 14, lx = W.w * T - vw, ly = W.h * T - vh;
  if (W.chase) bx = p.x + vw * 0.1; if (W.boss && W.boss.s !== 'dort') { bx = (W.boss.x * 1.2 + p.x * 0.8) / 2; by = p.y - 40; }
  var k = 1 - Math.exp(-dt * 5), ky = 1 - Math.exp(-dt * (Math.abs(p.vy) > 400 ? 9 : 5));
  cam.x += (bx - vw / 2 - cam.x) * k; cam.y += (by - vh * 0.56 - cam.y) * ky; cam.x = lx < 0 ? lx / 2 : clamp(cam.x, 0, lx); cam.y = ly < 0 ? ly : clamp(cam.y, 0, ly);
  this.sec = Math.max(0, this.sec - dt * 26); if (W.chase) this.sec = Math.max(this.sec, clamp((420 - (W.chase.gap || 420)) / 90, 0.6, 4));
  var sx = this.sec ? (Math.random() - 0.5) * this.sec * 2 : 0, sy = this.sec ? (Math.random() - 0.5) * this.sec * 2 : 0, X = Math.round((cam.x + sx) * this.s) / this.s, Y = Math.round((cam.y + sy) * this.s) / this.s;
  c.setTransform(this.s, 0, 0, this.s, 0, 0); c.imageSmoothingEnabled = true;
  /* plans lointains */
  var vert = W.def.theme === 'soussol';
  this.plans.forEach(function (l, n) { self.plan(c, l.c, l.fx, l.fy, X, Y, vert, W); if (n === 1 && self.pluie && W.lampT > -1.2) { var a = clamp(1 + W.lampT * 0.8, 0, 1); c.save(); c.globalAlpha = a; rond(c, p.x - X, p.y - Y, 250); c.clip(); self.plan(c, self.pluie, l.fx, l.fy, X, Y, vert, W); c.restore(); } });
  c.save(); c.translate(-X, -Y);
  if (W.boss) this.sourire(c, W.boss, t, o.achats || 0, W.boss.s === 'fini');
  this.decor(c, W, t, X);
  /* blocs */
  for (i = 0; i < this.chunks.length; i++) { var q = this.chunks[i]; if (!q.plein || q.x > X + vw || q.x + this.CW < X || q.y > Y + vh || q.y + 512 < Y) continue; if (!q.c) this.chunk(q); c.drawImage(q.c, q.x - 4, q.y - 4, this.CW + 8, 520); }
  this.chagrin(c, W, X, Y, t);
  for (i = 0; i < W.ents.length; i++) { e = W.ents[i]; if (e.x > X + vw + 200 || e.x + (e.w || 0) < X - 200 || e.y > Y + vh + 300 || e.y + (e.h || 0) < Y - 300) continue; this.objet(c, e, W, t, o); }
  if (W.boss) this.attaques(c, W.boss, W, t);
  /* Biscuit */
  if (p.hook) { c.strokeStyle = '#f3e9da'; c.lineWidth = 2; trait(c, [p.x + 10, p.y + 8, p.hook.x, p.hook.y]); c.stroke(); }
  if (p.dash > 0) { this.fant = this.fant || []; this.fant.push({ x: p.x + 10, y: p.y + 28, d: p.dir, t: 0.2 }); }
  if (this.fant) for (i = this.fant.length - 1; i >= 0; i--) { var f = this.fant[i]; f.t -= dt; if (f.t <= 0) { this.fant.splice(i, 1); continue; } c.globalAlpha = f.t * 1.6; rond(c, f.x, f.y - 17, 10, 13); c.fillStyle = '#bfe6ff'; c.fill(); } c.globalAlpha = 1;
  if (p.dead > 0) { /* éclats au sol, déjà émis */ }
  else if (!(p.inv > 0 && Math.floor(t * 14) % 2)) {
    this.etiquette(c, p, Math.min(dt, 0.03)); this.sq = (this.sq || 0) * Math.exp(-dt * 12);
    this.biscuit(c, p.x + 10, p.y + 28, { dir: p.slide ? -p.dir : p.dir, t: t, run: p.sol ? p.step / 46 * Math.PI + (this.pied || 0) : 0, air: !p.sol && !p.slide, sol: p.sol, sq: p.dash > 0 ? 0.22 : this.sq + (p.act ? Math.sin(t * 20) * 0.04 : 0), rot: p.hook ? 0.5 : p.slide ? -0.12 : 0, felures: W.maxHp - p.hp, sourire: o.sourire, cligne: t % 3.7 < 0.12 });
  }
  if (W.chase) this.parade(c, W.chase.x, Y, vh, t);
  /* particules */
  for (i = this.parts.length - 1; i >= 0; i--) { q = this.parts[i]; q.t += dt; if (q.t > q.d) { this.parts.splice(i, 1); continue; } q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; var a = 1 - q.t / q.d; if (q.onde) { c.globalAlpha = a * 0.5; c.strokeStyle = '#fff4d8'; c.lineWidth = 2; c.beginPath(); c.arc(q.x, q.y, q.r * (1 - a * a), Math.PI, 0); c.stroke(); } else { c.globalAlpha = a; c.fillStyle = q.c; c.fillRect(q.x - q.r / 2, q.y - q.r / 2, q.r, q.r); } } c.globalAlpha = 1;
  c.restore();
  this.obscur(c, W, X, Y, dt, t);
  /* lumière et vignette */
  if (W.lampT > 0) { c.globalAlpha = W.lampT * 0.9; var g = c.createRadialGradient(p.x - X, p.y - Y, 10, p.x - X, p.y - Y, PHY.lampR * 1.1); g.addColorStop(0, '#e2c8ff'); g.addColorStop(0.5, 'rgba(150,90,255,.45)'); g.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = g; c.fillRect(0, 0, vw, vh); c.globalAlpha = 1; }
  if (!this.vig || this.vig.w !== vw || this.vig.h !== vh) { g = c.createRadialGradient(vw / 2, vh / 2, vh * 0.45, vw / 2, vh / 2, Math.max(vw, vh) * 0.68); g.addColorStop(0, 'rgba(10,4,16,0)'); g.addColorStop(1, 'rgba(10,4,16,.62)'); this.vig = { w: vw, h: vh, g: g }; }
  c.fillStyle = this.vig.g; c.fillRect(0, 0, vw, vh);
  if (W.chase || (p.hp === 1 && p.dead <= 0)) { c.globalAlpha = 0.14 + Math.sin(t * 6) * 0.07; c.fillStyle = '#b3122e'; c.fillRect(0, 0, vw, vh); c.globalAlpha = 1; }
  if (W.boss && W.boss.regard > 0.5) { c.fillStyle = 'rgba(255,226,140,.13)'; c.fillRect(0, 0, vw, vh); }
};
D.plan = function (c, im, fx, fy, X, Y, vert, W) {
  var LW = this.LW, LH = this.LH, ox = -((X * fx) % LW), i, oy;
  if (vert) { oy = -((Y * fy * 1.4) % LH); if (oy > 0) oy -= LH; } else { var my = Math.max(0, W.h * T - this.vh); oy = this.vh - LH + (my - Math.max(0, Y)) * fy + 40; if (oy > 0) oy = 0; }
  for (var y = oy; y < this.vh; y += LH) { for (i = ox; i < this.vw; i += LW) c.drawImage(im, i, y, LW, LH); if (!vert) { break; } }
};
D.chagrin = function (c, W, X, Y, t) {
  var x0 = Math.max(0, Math.floor(X / T)), x1 = Math.min(W.w - 1, Math.floor((X + this.vw) / T)), y0 = Math.max(0, Math.floor(Y / T)), y1 = Math.min(W.h - 1, Math.floor((Y + this.vh) / T));
  for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) { if (W.g[y * W.w + x] !== CHAGRIN) continue; var haut = y === 0 || W.g[(y - 1) * W.w + x] !== CHAGRIN, xx = x * T, yy = y * T;
    c.fillStyle = '#0c0712'; if (!haut) { c.fillRect(xx, yy, T + 0.5, T + 0.5); continue; }
    var a = Math.sin(t * 2.2 + x * 0.9) * 3 + 9, b = Math.sin(t * 2.2 + (x + 1) * 0.9) * 3 + 9; c.beginPath(); c.moveTo(xx, yy + a); c.quadraticCurveTo(xx + 16, yy + (a + b) / 2 + Math.sin(t * 3 + x) * 3, xx + T + 0.5, yy + b); c.lineTo(xx + T + 0.5, yy + T + 0.5); c.lineTo(xx, yy + T + 0.5); c.fill();
    c.strokeStyle = 'rgba(176,130,220,.75)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(xx, yy + a + 1); c.quadraticCurveTo(xx + 16, yy + (a + b) / 2 + Math.sin(t * 3 + x) * 3 + 1, xx + T, yy + b + 1); c.stroke();
    if (alea(x) > 0.6) { var u = (t * 0.5 + alea(x * 3)) % 1; c.strokeStyle = 'rgba(176,130,220,' + (0.6 * (1 - u)) + ')'; c.lineWidth = 1.5; rond(c, xx + 16, yy + 22 - u * 8, 2 + u * 4); c.stroke(); } }
};
/* Repères narratifs plantés dans le décor */
D.decor = function (c, W, t, X) {
  var th = W.def.theme; c.lineJoin = c.lineCap = 'round';
  if (th === 'atrium' && X < 1400) { /* toise à sourires */ var x = 39 * T, y = 14 * T; c.fillStyle = '#e9d29a'; c.strokeStyle = ENCRE; c.lineWidth = 2.5; c.fillRect(x, y - 150, 34, 150); c.strokeRect(x, y - 150, 34, 150); c.lineWidth = 3; for (var i = 0; i < 5; i++) { var w = 5 + i * 2.4; c.strokeStyle = i === 4 ? '#c2213c' : '#7b4a3a'; c.beginPath(); c.arc(x + 17, y - 30 - i * 26 - 6, w, 0.3, 2.84); c.stroke(); } }
  if (th === 'soussol') { x = 15 * T; y = 12 * T; if (W.p.y < 900) { c.strokeStyle = '#c46a3a'; c.lineWidth = 5; trait(c, [x, y, x, y - 26, x + 26, y - 26, x + 26, y]); c.stroke(); trait(c, [x, y - 26, x, y - 58]); c.stroke(); c.fillStyle = '#3f7f73'; rr(c, x + 40, y - 26, 13, 26, 3); c.fill(); c.strokeStyle = 'rgba(230,240,235,.65)'; c.lineWidth = 2; for (i = 0; i < 40; i++) { var g = Math.floor(i / 5) % 4, q = i % 5, xx = x + 74 + g * 32 + q * 5, yy = y - 92 + Math.floor(i / 20) * 26; if (q === 4) trait(c, [xx - 22, yy + 14, xx - 1, yy]); else trait(c, [xx, yy, xx, yy + 16]); c.stroke(); } } }
  if (th === 'archives' && X < 1700) { x = 37 * T; y = 14 * T; c.fillStyle = 'rgba(120,170,170,.3)'; rr(c, x, y - 190, 108, 190, 34); c.fill(); c.fillStyle = '#0c0712'; c.save(); rr(c, x + 5, y - 185, 98, 185, 30); c.clip(); c.fillRect(x, y - 130 + Math.sin(t) * 3, 108, 140); c.restore(); c.strokeStyle = '#5b7a80'; c.lineWidth = 6; rr(c, x, y - 190, 108, 190, 34); c.stroke(); c.fillStyle = '#e4cf9e'; rr(c, x + 20, y - 100, 68, 36, 3); c.fill(); c.fillStyle = ENCRE; c.font = '700 24px Andika, sans-serif'; c.textAlign = 'center'; c.fillText('H.V.', x + 54, y - 73); }
};
D.lueur = function (c, x, y, r, col, a) { var k = col + r; var im = this.spr[k]; if (!im) { var q = toile(r * 2, r * 2, 0.5), g = q[1].createRadialGradient(r, r, 1, r, r, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); q[1].fillStyle = g; q[1].fillRect(0, 0, r * 2, r * 2); im = this.spr[k] = q[0]; } c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.drawImage(im, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; };

D.objet = function (c, e, W, t, o) {
  var x = e.x, y = e.y, p = W.p, i; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = ENCRE; c.lineWidth = 2.4;
  switch (e.k) {
    case 'eclat': if (e.pris) return; y += Math.sin(t * 3 + x) * 3; this.lueur(c, x, y, 22, 'rgba(255,200,70,.8)', 0.5); var w = Math.abs(Math.cos(t * 2.4 + x)) * 6 + 2; c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(x - w * 0.3, y - 10); c.lineTo(x + w, y - 3); c.lineTo(x + w * 0.4, y + 9); c.lineTo(x - w, y + 3); c.closePath(); c.fill(); c.lineWidth = 2; c.stroke(); c.strokeStyle = '#fff3c4'; c.lineWidth = 1.5; trait(c, [x - w * 0.2, y - 6, x + w * 0.4, y + 3]); c.stroke(); break;
    case 'cassette': if (e.pris) { c.globalAlpha = 0.25; } y += Math.sin(t * 2) * 4; this.lueur(c, x, y, 46, 'rgba(120,220,255,.8)', 0.55); c.save(); c.translate(x, y); c.rotate(Math.sin(t * 1.5) * 0.12); c.fillStyle = '#2f6f8f'; rr(c, -17, -11, 34, 22, 3); c.fill(); c.stroke(); c.fillStyle = '#f3e4bd'; c.fillRect(-12, -7, 24, 9); c.fillStyle = ENCRE; rond(c, -6, 4, 3.4); c.fill(); rond(c, 6, 4, 3.4); c.fill(); c.strokeStyle = '#d0213c'; c.lineWidth = 2; trait(c, [-9, -4, 9, -4]); c.stroke(); c.restore(); c.globalAlpha = 1; break;
    case 'don': if (e.pris) return; y += Math.sin(t * 2) * 5; this.lueur(c, x, y, 70, 'rgba(255,240,200,.9)', 0.6); c.save(); c.translate(x, y); this.icone(c, e.ab, 1.15); c.restore(); break;
    case 'veilleuse': var on = W.cp >= e.n; if (on) this.lueur(c, x, y - 22, 80, 'rgba(255,190,90,.8)', 0.55 + Math.sin(t * 3) * 0.06); c.fillStyle = '#8a5a3a'; c.fillRect(x - 4, y - 14, 8, 14); c.strokeRect(x - 4, y - 14, 8, 14); c.fillStyle = on ? '#ffd98a' : '#7d7482'; c.beginPath(); c.moveTo(x - 13, y - 13); c.quadraticCurveTo(x - 11, y - 34, x, y - 34); c.quadraticCurveTo(x + 11, y - 34, x + 13, y - 13); c.closePath(); c.fill(); c.stroke(); break;
    case 'vanne': c.strokeStyle = ENCRE; c.lineWidth = 12; trait(c, [x, y, x, y - 34]); c.stroke(); c.strokeStyle = '#8a6b52'; c.lineWidth = 7; trait(c, [x, y, x, y - 34]); c.stroke(); this.lueur(c, x, y - 58, 34, e.done ? 'rgba(110,255,160,.9)' : 'rgba(255,90,70,.9)', 0.6); c.fillStyle = e.done ? '#7be6a0' : '#ff6a54'; c.strokeStyle = ENCRE; c.lineWidth = 2; rond(c, x, y - 58, 5); c.fill(); c.stroke();
      c.save(); c.translate(x, y - 34); c.rotate(e.p * 9); c.strokeStyle = ENCRE; c.lineWidth = 8; rond(c, 0, 0, 14); c.stroke(); trait(c, [-14, 0, 14, 0]); c.stroke(); trait(c, [0, -14, 0, 14]); c.stroke(); c.strokeStyle = e.done ? '#6d9c80' : '#d8433a'; c.lineWidth = 4.4; rond(c, 0, 0, 14); c.stroke(); trait(c, [-13, 0, 13, 0]); c.stroke(); trait(c, [0, -13, 0, 13]); c.stroke(); c.restore();
      if (!e.done && e.p > 0) { c.strokeStyle = '#ffe9a8'; c.lineWidth = 5; c.beginPath(); c.arc(x, y - 34, 25, -1.571, -1.571 + e.p * 6.283); c.stroke(); } break;
    case 'crochet': var vise = this.vise === e; c.strokeStyle = '#6b5230'; c.lineWidth = 2; trait(c, [x, y - 11, x, y - 400]); c.stroke(); if (vise) this.lueur(c, x, y, 50, 'rgba(255,220,120,.9)', 0.7); c.strokeStyle = ENCRE; c.lineWidth = 8; rond(c, x, y, 10); c.stroke(); c.strokeStyle = vise ? '#fff0b0' : '#d9a441'; c.lineWidth = 4.4; rond(c, x, y, 10); c.stroke(); break;
    case 'mobile': c.fillStyle = this.th.pl; rr(c, x, y, e.w, 13, 4); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 5, y + 2, e.w - 10, 3); c.fillStyle = '#7b2f4f'; rond(c, x + 14, y + 17, 6); c.fill(); c.stroke(); rond(c, x + e.w - 14, y + 17, 6); c.fill(); c.stroke(); break;
    case 'dalle': if (e.s === 2) { c.globalAlpha = 0.2; c.setLineDash([5, 6]); c.strokeRect(x, y, e.w, 11); c.setLineDash([]); c.globalAlpha = 1; return; } var j = e.s === 1 ? Math.sin(t * 70) * 1.8 : 0; c.fillStyle = '#b9aca0'; c.fillRect(x + j, y, e.w, 11); c.strokeRect(x + j, y, e.w, 11); c.lineWidth = 1.6; for (i = 1; i < 4; i++) { trait(c, [x + j + e.w * i / 4, y, x + j + e.w * i / 4 - 6, y + 5, x + j + e.w * i / 4 + 2, y + 11]); c.stroke(); } break;
    case 'uv': if (e.tt > 0) { c.globalAlpha = Math.min(1, e.tt * (e.tt < 1.5 ? 0.5 + Math.abs(Math.sin(t * 12)) * 0.5 : 1)); this.lueur(c, x + e.w / 2, y + 4, 60, 'rgba(150,90,255,.9)', c.globalAlpha * 0.8); c.globalAlpha = Math.min(1, e.tt); c.fillStyle = '#b58cff'; rr(c, x, y, e.w, 10, 4); c.fill(); c.strokeStyle = '#efe2ff'; c.stroke(); c.fillStyle = '#b58cff'; for (i = 0; i < 4; i++) c.fillRect(x + 8 + i * (e.w - 16) / 3.6, y + 9, 3.5, 6 + alea(i + x) * 9); c.globalAlpha = 1; } else if (W.ab.lampe) { c.globalAlpha = 0.22 + Math.sin(t * 2 + x) * 0.1; c.strokeStyle = '#b58cff'; c.setLineDash([3, 9]); c.lineWidth = 2; trait(c, [x + 4, y + 3, x + e.w - 4, y + 3]); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; } break;
    case 'grille': var h = e.h * (1 - e.o); if (h < 4) return; for (i = 0; i < 3; i++) { c.fillStyle = '#c9983e'; c.fillRect(x + 1 + i * 6, y, 4.4, h); c.lineWidth = 1.4; c.strokeRect(x + 1 + i * 6, y, 4.4, h); } c.fillStyle = '#8c6420'; for (i = 30; i < h; i += 64) { c.fillRect(x - 2, y + i, 24, 7); c.strokeRect(x - 2, y + i, 24, 7); } break;
    case 'spot': if (!W.spotOn(e)) { c.globalAlpha = 0.5; } c.fillStyle = '#3a2333'; c.beginPath(); c.moveTo(x + e.w / 2 - 14, y); c.lineTo(x + e.w / 2 + 14, y); c.lineTo(x + e.w / 2 + 20, y + 18); c.lineTo(x + e.w / 2 - 20, y + 18); c.closePath(); c.fill(); c.stroke(); c.globalAlpha = 1; if (W.spotOn(e)) { var g = c.createLinearGradient(0, y, 0, y + e.h); g.addColorStop(0, 'rgba(255,232,170,.5)'); g.addColorStop(1, 'rgba(255,220,150,.1)'); c.fillStyle = g; c.beginPath(); c.moveTo(x + e.w / 2 - 16, y + 18); c.lineTo(x + e.w / 2 + 16, y + 18); c.lineTo(x + e.w, y + e.h); c.lineTo(x, y + e.h); c.closePath(); c.fill(); } break;
    case 'vapeur': c.fillStyle = '#c46a3a'; if (e.hz) { c.fillRect(x - 10, y + 6, 12, 20); c.strokeRect(x - 10, y + 6, 12, 20); } else { c.fillRect(x + e.w / 2 - 12, y + e.h - 7, 24, 8); c.strokeRect(x + e.w / 2 - 12, y + e.h - 7, 24, 8); }
      if (W.vapeurOn(e)) { for (i = 0; i < 9; i++) { var u = (t * 1.8 + i / 9) % 1; c.globalAlpha = 0.62 * (1 - u * 0.7); c.fillStyle = '#eaf4f2'; if (e.hz) rond(c, x + u * e.w, y + 16 + Math.sin(i * 9 + t * 8) * 5, 8 + u * 9); else rond(c, x + e.w / 2 + Math.sin(i * 9 + t * 8) * 7, y + e.h - 6 - u * (e.h - 14), 9 + u * 13); c.fill(); } c.globalAlpha = 1; } else if (!e.off) { c.globalAlpha = 0.4; c.fillStyle = '#eaf4f2'; rond(c, e.hz ? x + 8 : x + e.w / 2, e.hz ? y + 16 : y + e.h - 14, 4 + Math.sin(t * 9) * 2); c.fill(); c.globalAlpha = 1; } break;
    case 'tableau': c.fillStyle = '#6b4a2e'; c.fillRect(x - 3, y - 30, 6, 30); c.strokeRect(x - 3, y - 30, 6, 30); if (e.on) this.lueur(c, x, y - 62, 60, 'rgba(255,220,130,.9)', 0.6); c.fillStyle = e.on ? '#f0c25a' : '#b98436'; c.fillRect(x - 30, y - 90, 60, 58); c.strokeRect(x - 30, y - 90, 60, 58); c.fillStyle = e.sym === 'soleil' ? '#bfe3ea' : e.sym === 'nuage' ? '#c3ccd6' : '#6f7c98'; c.fillRect(x - 24, y - 84, 48, 46); c.strokeRect(x - 24, y - 84, 48, 46); this.icone2(c, e.sym, x, y - 61); break;
    case 'ascenseur': this.ascenseur(c, x, y, W.pret(), t); break;
    case 'sortie': c.globalAlpha = e.vis ? 1 : 0.55; if (e.vis) this.lueur(c, x, y - 40, 110, 'rgba(160,220,255,.9)', 0.6); c.fillStyle = '#5b2a1e'; c.fillRect(x - 24, y - 84, 48, 84); c.strokeRect(x - 24, y - 84, 48, 84); c.fillStyle = e.vis ? '#cfeaf5' : '#2a1712'; c.fillRect(x - 17, y - 76, 34, 76); c.strokeRect(x - 17, y - 76, 34, 76); c.globalAlpha = 1; break;
    case 'pupitre': if (!e.vis) return; this.lueur(c, x, y - 34, 90, 'rgba(120,220,255,.9)', 0.6); c.fillStyle = '#8a5a3a'; c.fillRect(x - 5, y - 30, 10, 30); c.strokeRect(x - 5, y - 30, 10, 30); c.fillStyle = '#2f6f8f'; rr(c, x - 28, y - 54, 56, 26, 4); c.fill(); c.stroke(); c.fillStyle = '#f3e4bd'; for (i = 0; i < 2; i++) { c.save(); c.translate(x - 12 + i * 24, y - 41); c.rotate(t * 2); rond(c, 0, 0, 8); c.fill(); c.stroke(); trait(c, [-6, 0, 6, 0]); c.stroke(); c.restore(); } break;
    case 'culbute': this.culbute(c, e, t); break;
    case 'pampille': this.pampille(c, e, t); break;
  }
};
D.icone = function (c, ab, s) { c.scale(s, s); c.strokeStyle = ENCRE; c.lineWidth = 2.6; c.lineJoin = c.lineCap = 'round';
  if (ab === 'mur') { c.fillStyle = '#f0bf5a'; c.fillRect(-16, -14, 7, 28); c.strokeRect(-16, -14, 7, 28); c.fillRect(9, -14, 7, 28); c.strokeRect(9, -14, 7, 28); c.strokeStyle = '#fff'; c.lineWidth = 3.4; trait(c, [-6, 10, 5, 3, -5, -4, 3, -11]); c.stroke(); }
  if (ab === 'lampe') { c.fillStyle = '#d9a441'; c.beginPath(); c.moveTo(-9, 12); c.lineTo(9, 12); c.lineTo(6, 6); c.lineTo(-6, 6); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#c4a1ff'; rond(c, 0, -3, 10, 11); c.fill(); c.stroke(); c.fillStyle = '#fff'; rond(c, 0, -3, 4); c.fill(); }
  if (ab === 'elan') { c.fillStyle = '#bfe6ff'; c.beginPath(); c.moveTo(-14, 6); c.quadraticCurveTo(-2, -16, 16, -12); c.quadraticCurveTo(8, 8, -14, 6); c.fill(); c.stroke(); trait(c, [-14, 6, 8, -6]); c.stroke(); }
  if (ab === 'fil') { c.strokeStyle = ENCRE; c.lineWidth = 7; rond(c, 0, 6, 8); c.stroke(); c.strokeStyle = '#d9a441'; c.lineWidth = 3.6; rond(c, 0, 6, 8); c.stroke(); c.strokeStyle = '#fff4e2'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, -2); c.bezierCurveTo(-8, -8, 8, -10, 0, -18); c.stroke(); } };
D.icone2 = function (c, s, x, y) { var i; if (s === 'soleil') { c.strokeStyle = '#e2941f'; c.lineWidth = 3; c.fillStyle = '#f7b733'; rond(c, x, y, 9); c.fill(); for (i = 0; i < 8; i++) { trait(c, [x + Math.cos(i * 0.785) * 12, y + Math.sin(i * 0.785) * 12, x + Math.cos(i * 0.785) * 17, y + Math.sin(i * 0.785) * 17]); c.stroke(); } } else { c.fillStyle = s === 'pluie' ? '#39415c' : '#fff'; rond(c, x - 8, y - 2, 9, 8); c.fill(); rond(c, x + 3, y - 6, 11, 10); c.fill(); rond(c, x + 11, y, 8, 7); c.fill(); if (s === 'pluie') { c.strokeStyle = '#e4edff'; c.lineWidth = 2.4; for (i = 0; i < 4; i++) { trait(c, [x - 11 + i * 8, y + 9, x - 14 + i * 8, y + 17]); c.stroke(); } } } };
D.ascenseur = function (c, x, y, on, t) {
  if (on) this.lueur(c, x, y - 50, 120, 'rgba(255,210,120,.9)', 0.65); c.strokeStyle = '#4a3a2a'; c.lineWidth = 4; trait(c, [x, y - 112, x, y - 700]); c.stroke();
  function b(l, col) { c.strokeStyle = col; c.lineWidth = l; for (var i = -3; i <= 3; i++) { if (on && Math.abs(i) < 2) continue; c.beginPath(); c.moveTo(i * 2 + x, y - 108); c.bezierCurveTo(x + i * 11, y - 104, x + i * 11, y - 88, x + i * 11, y - 74); c.lineTo(x + i * 11, y - 4); c.stroke(); } } c.fillStyle = on ? 'rgba(255,220,140,.25)' : 'rgba(10,6,14,.45)'; c.beginPath(); c.moveTo(x - 33, y); c.lineTo(x - 33, y - 74); c.bezierCurveTo(x - 33, y - 96, x - 12, y - 108, x, y - 108); c.bezierCurveTo(x + 12, y - 108, x + 33, y - 96, x + 33, y - 74); c.lineTo(x + 33, y); c.fill(); b(6.5, ENCRE); b(3.4, on ? '#ffd675' : '#a57f3a'); c.fillStyle = on ? '#ffd675' : '#a57f3a'; c.strokeStyle = ENCRE; c.lineWidth = 2.4; rr(c, x - 38, y - 6, 76, 8, 3); c.fill(); c.stroke(); rond(c, x, y - 112, 6); c.fill(); c.stroke(); };
D.attaques = function (c, b, W, t) {
  var i, o; for (i = 0; i < b.objs.length; i++) { o = b.objs[i];
    if (o.k === 'dent') { if (o.tt > 0) { c.globalAlpha = 0.35 + (0.75 - o.tt) * 0.6; c.fillStyle = '#ff5a4a'; rond(c, o.x + 9, b.sol * T - 3, 16, 4); c.fill(); c.globalAlpha = 1; } c.fillStyle = '#fffaf0'; c.strokeStyle = ENCRE; c.lineWidth = 2.4; var y = o.tt > 0 ? this.cam.y + 8 + Math.sin(t * 50) * 2 : o.y; c.beginPath(); c.moveTo(o.x, y + 3); c.quadraticCurveTo(o.x + 9, y - 4, o.x + 18, y + 3); c.lineTo(o.x + 15, y + 26); c.lineTo(o.x + 9, y + 16); c.lineTo(o.x + 3, y + 26); c.closePath(); c.fill(); c.stroke(); }
    else { c.fillStyle = '#0c0712'; c.strokeStyle = 'rgba(176,130,220,.85)'; c.lineWidth = 3; var d = o.vx > 0 ? 1 : -1; c.save(); c.translate(o.x + 23, o.y + 38); c.scale(d, 1); c.beginPath(); c.moveTo(-60, 2); c.quadraticCurveTo(-14, -8, 0, -40 + Math.sin(t * 9) * 3); c.quadraticCurveTo(24, -38, 24, -20); c.quadraticCurveTo(12, -24, 12, -8); c.quadraticCurveTo(14, 0, 26, 2); c.closePath(); c.fill(); c.stroke(); c.restore(); } }
};
D.obscur = function (c, W, X, Y, dt, t) {
  var but = W.dark ? 0.94 : this.th.ombre; this.noirA += (but - this.noirA) * Math.min(1, dt * 5); if (this.noirA < 0.02) return; var d = this.dc, s = 0.25, p = W.p, self = this, i, e;
  d.setTransform(1, 0, 0, 1, 0, 0); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, this.dk.width, this.dk.height); d.fillStyle = 'rgba(9,4,16,' + this.noirA + ')'; d.fillRect(0, 0, this.dk.width, this.dk.height); d.globalCompositeOperation = 'destination-out'; d.scale(s, s); d.translate(-X, -Y);
  function trou(x, y, r, a) { d.globalAlpha = a; d.drawImage(self.halo, x - r, y - r, r * 2, r * 2); d.globalAlpha = 1; }
  trou(p.x + 10, p.y + 10, W.lampT > 0 ? 330 : W.dark ? 125 + Math.sin(t * 5) * 4 : 170, 0.95);
  for (i = 0; i < W.ents.length; i++) { e = W.ents[i]; if (e.x < X - 300 || e.x > X + this.vw + 300) continue;
    if (e.k === 'spot' && W.spotOn(e)) { d.fillStyle = 'rgba(0,0,0,.95)'; d.beginPath(); d.moveTo(e.x + e.w / 2 - 14, e.y); d.lineTo(e.x + e.w / 2 + 14, e.y); d.lineTo(e.x + e.w + 6, e.y + e.h); d.lineTo(e.x - 6, e.y + e.h); d.fill(); }
    else if (e.k === 'veilleuse' && W.cp >= e.n) trou(e.x, e.y - 20, 110, 0.9); else if (e.k === 'vanne') trou(e.x, e.y - 40, 75, 0.85); else if (e.k === 'ascenseur') trou(e.x, e.y - 50, W.pret() ? 170 : 70, 0.85); else if ((e.k === 'cassette' || e.k === 'don') && !e.pris) trou(e.x, e.y, 80, 0.8); else if (e.k === 'eclat' && !e.pris) trou(e.x, e.y, 26, 0.8); else if (e.k === 'pampille') trou(e.x + 23, e.y + 20, 50, 0.7); else if (e.k === 'uv' && e.tt > 0) trou(e.x + e.w / 2, e.y, 90, 0.8); else if (e.k === 'culbute' && (e.s === 'charge' || e.s === 'alerte')) trou(e.x + 20, e.y + 20, 46, 0.55); }
  c.imageSmoothingEnabled = true; c.drawImage(this.dk, 0, 0, this.dk.width * 4, this.dk.height * 4);
};
