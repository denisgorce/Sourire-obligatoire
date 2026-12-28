/* Niveaux : 5 chapitres de 3 niveaux, construits en tuiles de 32 px.
   Un chantier avance de gauche à droite (x) à la hauteur du sol (y). Chaque méthode pose un morceau de parcours.
   Les objets sont enregistrés par numéro dans les sauvegardes : en ajouter à la fin d'un niveau, jamais au milieu. */
var NIVEAUX = (function () {
  var S = 32, DURR = 1, P = 2, G = 3, LMAX = 640;
  function Z(h, y, w) { this.w = w || LMAX; this.h = h; this.x = 0; this.y = y; this.a = 0; this.g = new Uint8Array(this.w * h); this.ents = []; this.signes = []; this.objets = []; this.ncp = 0; this.nv = 0; }
  var z = Z.prototype;
  /* ----- Briques ----- */
  z.r = function (x, y, w, h, t) { for (var j = Math.max(0, y); j < y + h && j < this.h; j++) for (var i = Math.max(0, x); i < x + w && i < this.w; i++) this.g[j * this.w + i] = t === undefined ? DURR : t; return this; };
  z.pl = function (x, y, w) { return this.r(x, y, w, 1, P); };
  z.e = function (k, x, y, o) { this.ents.push(Object.assign({ k: k, x: x * S, y: y * S }, o || {})); return this; };
  z.c = function (k, x, y, o) { return this.e(k, x + 0.5, y, o); };
  z.or = function (l) { for (var i = 0; i < l.length; i++) this.e('eclat', l[i][0] + 0.5, l[i][1] + 0.5); return this; };
  z.mob = function (x, y, w, dx, dy, per, ph, o) { return this.e('mobile', x, y, Object.assign({ w: w * S, dx: dx * S, dy: dy * S, per: per, ph: ph || 0 }, o || {})); };
  z.dalle = function (x, y, w) { return this.e('dalle', x, y, { w: w * S }); };
  z.uv = function (x, y, w) { return this.e('uv', x, y, { w: w * S }); };
  z.spot = function (x, w, y0, y1, per, ph) { return this.e('spot', x, y0, { w: w * S, h: (y1 - y0) * S, per: per, ph: ph || 0 }); };
  z.vap = function (x, y, w, h, per, ph, o) { return this.e('vapeur', x, y, Object.assign({ w: w * S, h: h * S, per: per, ph: ph || 0 }, o || {})); };
  z.culb = function (x, y, a, b) { return this.e('culbute', x, y - 50 / S, { a0: a, b0: b }); };
  z.dent = function (x, y, a, b, v) { return this.e('dentier', x, y - 18 / S, { a0: a, b0: b, v: v || 74 }); };
  z.pamp = function (x, y, a, b, sol) { return this.e('pampille', x, y, { a0: a, b0: b, lg: (sol - y) * S - 40 }); };
  z.zone = function (x, y, w, h, cle) { return this.e('note', x, y, { w: w * S, h: h * S, cle: cle }); };
  z.lance = function (x, y, h) { return this.c('ressort', x, y, { v: Math.round(Math.sqrt(2700 * (h * S + 46))) }); };
  /* ----- Repères sur le dernier morceau (dx depuis son début, up au-dessus du sol) ----- */
  z.p = function (l) { var s = this; return this.or(l.map(function (q) { return [s.a + q[0], s.y - q[1]]; })); };
  z.dit = function (cle, dx, w) { return this.zone(this.a + (dx || 0), 0, w || 3, this.y, cle); };
  z.bon = function (b, dx, up) { return this.e('bonus', this.a + dx + 0.5, this.y - (up || 1) + 0.4, { b: b }); };
  z.neon = function (k, col, dx, up) { this.signes.push([this.a + dx, this.y - (up || 5.4), k, col || 0]); return this; };
  z.pose = function (k, dx, o) { this.objets.push(Object.assign({ k: k, x: (this.a + dx) * S, y: this.y * S }, o || {})); return this; };
  /* ----- Morceaux ----- */
  z.sol = function (w) { this.a = this.x; this.r(this.x, this.y, w, this.h - this.y); this.x += w; return this; };
  z.haut = function (d) { this.y -= d; return this; };
  z.debut = function (w) { this.r(0, 0, 1, this.h); this.sx = 2; this.sy = this.y; return this.sol(w); };
  z.fond = function (w) { this.a = this.x; this.r(this.x, this.y + 2, w, this.h - this.y - 2, G); this.x += w; return this; };
  z.trou = function (w) { return this.fond(w).p([[w / 2 - 0.5, 4]]); };
  /* îlots : [vide, largeur, hauteur] ; t : planche, caché (uv) ou dalle */
  z.ilots = function (l, fin, t) { var s = this, x = this.x, y = this.y, tot = fin; l.forEach(function (q) { tot += q[0] + q[1]; }); this.fond(tot); l.forEach(function (q) { x += q[0]; if (t === 'uv') s.uv(x, y - q[2], q[1]); else if (t === 'dalle') s.dalle(x, y - q[2], q[1]); else s.pl(x, y - q[2], q[1]); s.or([[x + q[1] / 2 - 0.5, y - q[2] - 2]]); x += q[1]; }); return this; };
  z.mobiles = function (l, fin) { var s = this, x = this.x, y = this.y, tot = fin; l.forEach(function (q) { tot += q[0] + q[1] + Math.abs(q[2]); }); this.fond(tot); l.forEach(function (q, i) { x += q[0]; s.mob(x, y - (q[5] || 0), q[1], q[2], q[3], q[4], i * 0.37); s.or([[x + q[1] / 2 + q[2] / 2 - 0.5, y - 3 + (q[3] < 0 ? q[3] / 2 : 0)]]); x += q[1] + Math.abs(q[2]); }); return this; };
  z.ballons = function (l, fin) { var s = this, x = this.x, y = this.y, tot = fin; l.forEach(function (q) { tot += q[0]; }); this.fond(Math.ceil(tot)); l.forEach(function (q) { x += q[0]; s.e('ballon', x, y - q[1], {}); s.or([[x - 0.5, y - q[1] - 3]]); }); return this; };
  z.crochets = function (w, l) { var s = this, x = this.x, y = this.y; this.fond(w); l.forEach(function (q) { s.e('crochet', x + q[0], y - q[1]); s.or([[x + q[0] - 0.5, y - q[1] - 1.5]]); }); return this; };
  /* grande roue : nacelles en cercle au-dessus du vide */
  z.roue = function (r, n, per, sens) { var x = this.x, w = 2 * r + 5, cx = x + r + 2.5, cy = this.y - 1, i; this.fond(w); for (i = 0; i < n; i++) this.e('mobile', cx - 1.5, cy, { w: 3 * S, ray: r * S, per: per * (sens || 1), ph: i / n, dx: 0, dy: 0 }); this.objets.push({ k: 'roue', x: cx * S, y: cy * S, r: r * S, per: per * (sens || 1) }); return this.or([[cx - 0.5, cy - r - 2], [cx - 0.5, cy + 0.5 - 2]]); };
  z.mur = function (h) { var i; for (i = 2; i <= h; i += 2) this.or([[this.x - 1, this.y - i - 1]]); return this.haut(h); };
  z.tremplin = function (h) { this.sol(6).lance(this.x - 3, this.y, h); this.or([[this.x - 3, this.y - h + 1], [this.x - 3, this.y - h - 1]]); return this.haut(h); };
  z.vent = function (h) { var x = this.x; this.fond(5).e('vent', x + 0.5, this.y - h - 1, { w: 4 * S, h: (h + 3) * S, v: 280 }); this.or([[x + 2, this.y - 2], [x + 2, this.y - Math.floor(h / 2) - 2], [x + 2, this.y - h - 2]]); return this.haut(h); };
  z.dentiers = function (w, n, v) { this.sol(w); var i, l = (w - 4) / n; for (i = 0; i < n; i++) this.dent(this.a + 2 + l * i + l / 2, this.y, this.a + 2 + l * i, this.a + 2 + l * (i + 1), (v || 74) + i * 8); return this; };
  z.pendules = function (n, esp, per) { this.sol(n * esp + 2); for (var i = 0; i < n; i++) { this.e('pendule', this.a + 1 + esp * (i + 0.5), this.y - 8, { l: 7.2 * S, amp: 0.95, per: per || 2.6, ph: i * 0.23 }); this.p([[Math.round(esp * (i + 1)), 1]]); } return this; };
  z.presses = function (n, esp, per) { this.sol(n * esp + 2); this.r(this.a, 0, n * esp + 2, this.y - 8); for (var i = 0; i < n; i++) { this.e('presse', this.a + 1 + esp * i + (esp - 2.6) / 2, this.y - 8, { w: 2.6 * S, h: 8 * S - 34, per: per || 2.5, ph: i * 0.31 }); this.p([[Math.round(esp * (i + 1)), 1]]); } return this; };
  z.tapis = function (w, v) { this.sol(w).e('tapis', this.a, this.y, { w: w * S, v: v }); return this; };
  z.jets = function (n, esp, per) { this.sol(n * esp + 2); for (var i = 0; i < n; i++) { this.vap(this.a + 1 + esp * (i + 0.5) - 0.7, this.y - 4, 1.4, 4, per || 2.4, i * 0.37); this.p([[Math.round(esp * (i + 1)), 1]]); } return this; };
  z.culbuto = function (w, o) { o = o || {}; this.sol(w).culb(this.a + w * 0.6, this.y, this.a + 2, this.a + w - 2); if (!o.nu) { this.pl(this.a + 4, this.y - 3, 3).pl(this.a + 8, this.y - 5, w - 17).pl(this.a + w - 8, this.y - 3, 3); for (var i = 9; i < w - 10; i += 3) this.p([[i, 6]]); } return this; };
  /* lustre au plafond, projecteurs au sol */
  z.lustre = function (w, spots) { var s = this; this.sol(w).r(this.a + 1, 0, w - 2, this.y - 11).pamp(this.a + w / 2, this.y - 11, this.a + 2, this.a + w - 2, this.y); spots.forEach(function (q) { s.spot(s.a + q[0], q[1], s.y - 11, s.y, q[2], q[3] || 0); s.p([[Math.round(q[0] + q[1] / 2), 1]]); }); return this; };
  /* vanne et sa grille : on ne passe pas sans l'avoir ouverte */
  z.vanne = function (t, h) { var id = 'v' + this.nv++, x = this.x, y = this.y;
    if (t === 'planches') { this.sol(17).pl(x + 2, y - 3, 3).pl(x + 6, y - 6, 3).pl(x + 10, y - 8, 4).c('vanne', x + 12, y - 8, { opens: id }).or([[x + 3, y - 4], [x + 7, y - 7]]); }
    else if (t === 'tour') { h = h || 6; this.sol(14).r(x + 5, y - h, 5, h).c('vanne', x + 7, y - h, { opens: id }).or([[x + 4, y - 3], [x + 4, y - 5]]); }
    else if (t === 'ressort') { h = h || 8; this.sol(15).lance(x + 3, y, h).pl(x + 5, y - h, 5).c('vanne', x + 8, y - h, { opens: id }).or([[x + 3, y - 4], [x + 3, y - h]]); }
    else if (t === 'crochet') { this.sol(18).e('crochet', x + 5, y - 5).pl(x + 8, y - 8, 5).c('vanne', x + 11, y - 8, { opens: id }); }
    else this.sol(9).c('vanne', x + 4, y, { opens: id });
    var a = this.a; this.sol(3).r(this.x - 2, 0, 1, y - 4).e('grille', this.x - 2 + 0.22, y - 4, { id: id, w: 18, h: 4 * S }); this.a = a; return this; };
  z.veille = function () { return this.sol(4).c('veilleuse', this.a + 1, this.y, { n: this.ncp++ }); };
  z.cp = function (x, y) { return this.c('veilleuse', x, y, { n: this.ncp++ }); };
  z.soin = function (cle, esp) { return this.sol(6).c('patient', this.a + 2, this.y, { cle: cle, esp: esp }); };
  z.don = function (ab) { return this.sol(6).c('don', this.a + 2, this.y - 1, { ab: ab }); };
  z.niche = function (n, h) { this.pl(this.a + 1, this.y - 3, 3).pl(this.a + 5, this.y - (h || 6), 4); return this.c('cassette', this.a + 6, this.y - (h || 6) - 1.4, { n: n }); };
  z.fin = function (o) { this.sol(11).c('ascenseur', this.x - 5, this.y).r(this.x, 0, 1, this.h); this.x++; return this.rend(o); };
  z.rend = function (o) { var w = Math.min(this.w, this.x), g = new Uint8Array(w * this.h), j; for (j = 0; j < this.h; j++) g.set(this.g.subarray(j * this.w, j * this.w + w), j * w); return Object.assign({ w: w, h: this.h, g: g, ents: this.ents, signes: this.signes, objets: this.objets, start: [this.sx, this.sy] }, o); };

  /* ----- Niveaux verticaux : étages de 11 rangées, 34 de large, ouverture à droite puis à gauche ----- */
  function Tour(n, haut) { var t = new Z(n * 11 + 8 + (haut || 0), n * 11 + 4 + (haut || 0), 34); t.x = 34; t.n = n; t.k = 0; t.r(0, 0, 2, t.h).r(32, 0, 2, t.h).r(0, 0, 34, 2).r(2, t.y, 30, 4); t.sx = 3; t.sy = t.y; return t; }
  z.mir = function (d, x, w) { return d > 0 ? x : 34 - x - (w || 0); };
  /* monte d'un étage du côté où l'on arrive (d = 1 : à droite) et pose la dalle suivante */
  z.etage = function (t) {
    var d = this.k % 2 ? -1 : 1, Y = this.y, s = this, m = function (x, w) { return s.mir(d, x, w); }, i;
    this.r(d > 0 ? 2 : 9, Y - 11, 23, 2);
    if (t === 'planches') this.pl(m(28, 3), Y - 3, 3).pl(m(25, 3), Y - 6, 3).pl(m(28, 3), Y - 9, 3).or([[m(29, 1), Y - 4], [m(26, 1), Y - 7], [m(29, 1), Y - 10]]);
    if (t === 'dalles') this.dalle(m(28, 3), Y - 3, 3).dalle(m(25, 3), Y - 6, 3).dalle(m(28, 3), Y - 9, 3).or([[m(29, 1), Y - 5], [m(26, 1), Y - 8], [m(29, 1), Y - 11]]);
    if (t === 'mur') this.r(m(27, 5), Y - 6, 5, 6).pl(m(28, 3), Y - 9, 3).or([[m(26, 1), Y - 3], [m(26, 1), Y - 5], [m(29, 1), Y - 10]]);
    if (t === 'ressort') this.lance(m(28, 1), Y, 12).or([[m(28, 1), Y - 4], [m(28, 1), Y - 8], [m(28, 1), Y - 12]]);
    if (t === 'vent') this.e('vent', m(26, 5), Y - 12, { w: 5 * S, h: 12 * S, v: 280 }).or([[m(28, 1), Y - 3], [m(28, 1), Y - 7], [m(28, 1), Y - 11]]);
    if (t === 'monte') this.mob(m(27, 4), Y - 0.6, 4, 0, -10.4, 5.4, 0).or([[m(28, 1), Y - 5], [m(28, 1), Y - 9]]);
    if (t === 'ballons') { this.e('ballon', m(29.5, 0), Y - 3).e('ballon', m(27, 0), Y - 5.4).e('ballon', m(29.5, 0), Y - 7.8).e('ballon', m(27, 0), Y - 10.2).or([[m(29, 1), Y - 5], [m(26, 1), Y - 8], [m(29, 1), Y - 10]]); }
    if (t === 'crochets') this.e('crochet', m(27.5, 0), Y - 5).e('crochet', m(27.5, 0), Y - 10).or([[m(27, 1), Y - 7], [m(27, 1), Y - 12]]);
    this.k++; this.y = Y - 11; return this;
  };
  /* objets posés sur l'étage courant : u compte les cases depuis l'ouverture, dans le sens de la marche */
  z.u = function (u, w) { return this.k % 2 ? 24 - u - (w || 1) + 1 : 9 + u; };
  z.E = function (k, u, o) { return this.c(k, this.u(u), this.y, o); };
  z.Ecp = function (u) { return this.cp(this.u(u), this.y); };
  z.Eor = function (l) { var s = this; return this.or(l.map(function (q) { return [s.u(q[0]), s.y - q[1]]; })); };
  z.Edit = function (cle, u, w) { return this.zone(this.u(u, w || 3), this.y - 9, w || 3, 9, cle); };
  z.Edent = function (u0, u1, n, v) { var a = this.k % 2 ? this.u(u1) : this.u(u0), b = a + u1 - u0 + 1, i, l = (b - a) / n; for (i = 0; i < n; i++) this.dent(a + l * (i + 0.4), this.y, a + l * i, a + l * (i + 1), (v || 70) + i * 10); return this; };
  z.Ejets = function (us, per) { for (var i = 0; i < us.length; i++) this.vap(this.u(us[i], 1) - 0.2, this.y - 4, 1.4, 4, per || 2.5, i * 0.4); return this; };
  z.Epend = function (us, per) { for (var i = 0; i < us.length; i++) this.e('pendule', this.u(us[i]) + 0.5, this.y - 8.6, { l: 7.8 * S, amp: 0.46, per: per || 2.6, ph: i * 0.3 }); return this; };
  z.Epress = function (us, per) { for (var i = 0; i < us.length; i++) this.e('presse', this.u(us[i], 3), this.y - 9, { w: 2.8 * S, h: 9 * S - 34, per: per || 2.6, ph: i * 0.35 }); return this; };
  z.Eculb = function (u0, u1) { var a = this.k % 2 ? this.u(u1) : this.u(u0); return this.culb(a + (u1 - u0) / 2, this.y, a, a + u1 - u0 + 1); };
  z.Efosse = function (u, w) { return this.r(this.u(u, w), this.y, w, 1, G); };
  z.Epl = function (u, up, w) { return this.pl(this.u(u, w), this.y - up, w); };
  z.Evan = function (u, up) { var id = 'v' + this.nv++; this.c('vanne', this.u(u), this.y - (up || 0), { opens: id }); this.idv = id; return this; };
  z.Egri = function (u) { var x = this.u(u); return this.r(x, this.y - 9, 1, 5).e('grille', x + 0.22, this.y - 4, { id: this.idv, w: 18, h: 4 * S }); };
  z.Emur = function (u, h, w) { return this.r(this.u(u, w || 2), this.y - h, w || 2, h); };

  var T1 = { ab: {} }, M = { mur: 1 }, ML = { mur: 1, lampe: 1 }, MLE = { mur: 1, lampe: 1, elan: 1 }, TT = { mur: 1, lampe: 1, elan: 1, fil: 1 };
  var L = [], n;

  /* ================= Chapitre 1 : L'Atrium des Jouets ================= */
  /* 1.1 Le Banc : marcher, sauter, soigner, grimper, se taire */
  n = new Z(24, 16);
  n.debut(17).pose('banc', 1).pose('hopital', 5.2).dit('n11_banc', 1).dit('a_bouger', 5).p([[8, 1], [10, 1], [12, 1]])
    .haut(1).sol(5).p([[2, 1]]).haut(1).sol(5).p([[2, 1]]).haut(-2).sol(5).dit('a_sauter', 0).trou(3)
    .sol(13).dit('n11_manteaux', 1).neon(0, 0, 4).pose('lit', 6, { c: '#b98a5a' }).pl(n.x - 9, n.y - 3, 4).pl(n.x - 4, n.y - 6, 4).p([[5, 4], [6, 4], [10, 7], [11, 7]]).veille()
    .ilots([[3, 3, 0]], 3).soin('p_ours', 'ours').dit('a_soin', 0, 2).sol(6).bon('aimant', 3)
    .haut(2).sol(5).p([[2, 1]]).haut(2).sol(6).p([[2, 1], [4, 1]]).haut(-4).ilots([[3, 2, 1], [3, 2, 2]], 3)
    .veille().don('mur').sol(4).mur(5).sol(7).p([[2, 1], [4, 1]]).mur(6).sol(6).pose('lit', 2, { c: '#8fa7b8' }).haut(-6).sol(5).haut(-5)
    .veille().sol(5).dit('n11_culbuto', 0).bon('ouate', 3).culbuto(26).veille()
    .vanne('planches').dit('a_vanne', 0).sol(6).dit('n11_hp', 1).neon('coeur', 1, 3)
    .trou(4).sol(6).p([[2, 1]]).trou(4).haut(2).sol(8).pose('toise', 2).p([[3, 1], [5, 1]]).haut(-2)
    .veille().soin('p_lapin', 'lapin').ilots([[3, 2, 1], [3, 2, 3], [3, 2, 1]], 3).veille().culbuto(20, { nu: 1 }).bon('bouclier', 1)
    .veille().mur(6).sol(5).haut(-6).vanne('tour', 6).sol(4).neon('fleche', 0, 1);
  L.push(n.fin({ ch: 0, theme: 'atrium', ab: {}, musique: 1 }));

  /* 1.2 Le Vestiaire : trampolines, ballons, dentiers */
  n = new Z(28, 19);
  n.debut(14).dit('n12_debut', 2).pose('lit', 8, { c: '#c98a96' }).p([[7, 1], [9, 1]])
    .sol(4).dit('a_ressort', 0).tremplin(6).sol(9).p([[3, 1], [5, 1]]).haut(-6).sol(5).dit('n12_dentier', 0).dentiers(15, 2).p([[5, 3], [11, 3]])
    .veille().sol(4).dit('a_ballon', 0).ballons([[3.5, 1.5], [4.5, 1.5]], 4).sol(5).ballons([[3.5, 1.5], [4.5, 2.5], [4.5, 1.5]], 4)
    .soin('p_souris', 'souris').vanne('ressort', 8).sol(5).bon('ailes', 2).neon(1, 1, 2)
    .veille().haut(3).sol(5).haut(3).sol(5).p([[2, 1]]).tremplin(5).dentiers(13, 2, 84).haut(-5).ilots([[4, 3, 0]], 3).haut(-6)
    .veille().sol(12).pose('manteau', 7).dit('n12_manteau', 4).niche(1, 6).sol(4)
    .culbuto(24).veille().tremplin(7).sol(5).ballons([[4, 0.5], [4.5, 1.5], [4.5, 0.5]], 4).sol(6).p([[2, 1]]).bon('bouclier', 3).haut(-7)
    .veille().dentiers(18, 3).soin('p_chat', 'chat').vanne('tour', 7).sol(5).dit('n12_fin', 0).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 0, theme: 'atrium', var: 'vestiaire', ab: M, musique: 3 }));

  /* 1.3 La Grande Roue : on monte de roue en roue */
  n = new Z(100, 95, 46); n.x = 46; n.r(0, 0, 2, 100).r(44, 0, 2, 100).r(2, 95, 42, 5); n.sx = 4; n.sy = 95; n.y = 95;
  (function () {
    var i, Y = 95, d = 1, m = function (x, w) { return d > 0 ? x : 46 - x - (w || 0); };
    n.a = 0; n.dit('n13_debut', 3).dit('a_roue', 8, 3).pose('cabine', 5);
    for (i = 0; i < 5; i++) {
      /* roue : du palier d'arrivée jusqu'au palier d'en face, 9 rangées plus haut */
      var cy = Y - 4.5, r = 7, nb = i > 2 ? 3 : 4, per = 10 - i * 0.4;
      if (i) n.r(m(14, 18), Y + 4, 18, 1, G).r(m(14, 18), Y + 5, 18, 1);
      else n.r(14, Y, 18, 5, G);
      for (var q = 0; q < nb; q++) n.e('mobile', 23 - 1.5, cy, { w: 96, ray: r * S, per: per * d, ph: q / nb, dx: 0, dy: 0 });
      n.objets.push({ k: 'roue', x: 23 * S, y: cy * S, r: r * S, per: per * d });
      n.or([[22, cy - r - 2], [22, cy - 1], [m(16, 1), Y - 3], [m(29, 1), Y - 8]]);
      var h = Y - 9; n.r(m(33, 11), h, 11, 2); if (i < 4) n.cp(m(35, 1), h);
      if (i === 0) n.c('patient', m(38, 1), h, { cle: 'p_clown', esp: 'clown' });
      if (i === 1) n.dent(m(38, 1), h, m(37, 6), m(37, 6) + 6, 70);
      if (i === 2) n.c('vanne', m(38, 1), h, { opens: 'v0' });
      if (i === 3) n.c('patient', m(38, 1), h, { cle: 'p_pingouin', esp: 'pingouin' });
      if (i === 4) break;
      /* montée sur le même côté, 9 rangées : on sort par le trou, contre le mur */
      if (i === 0) n.pl(m(38, 3), h - 3, 3).pl(m(41, 3), h - 6, 3).or([[m(39, 1), h - 4], [m(42, 1), h - 7]]);
      if (i === 1) n.lance(m(42, 1), h, 10).or([[m(42, 1), h - 5], [m(42, 1), h - 9]]);
      if (i === 2) n.r(m(40, 4), h - 5, 4, 5).pl(m(42, 2), h - 7, 2).or([[m(39, 1), h - 3], [m(41, 1), h - 6]]);
      if (i === 3) n.e('ballon', m(42, 0), h - 2.5).e('ballon', m(40, 0), h - 5).e('ballon', m(42, 0), h - 7.5).or([[m(41, 1), h - 5], [m(39, 1), h - 8]]);
      Y = h - 9; n.r(m(33, 6), Y, 6, 2); d = -d;
    }
    n.y = Y - 9; n.haut2 = n.y;
  })();
  n.zone(33, n.y - 6, 10, 6, 'n13_ville').c('ascenseur', 40, n.y);
  L.push(n.rend({ ch: 0, theme: 'atrium', var: 'roue', ab: M, musique: 1, haut: 1 }));

  /* ================= Chapitre 2 : La Galerie des Peintures ================= */
  /* 2.1 Les Tableaux : lampe à vernis, ombre, énigme */
  n = new Z(24, 17);
  n.debut(16).dit('n21_debut', 2).p([[8, 1], [10, 1]]).neon(1, 1, 9).don('lampe').sol(5)
    .ilots([[2, 3, 1], [2, 3, 2], [2, 3, 1]], 2, 'uv').sol(6).dit('n21_pluie', 0).bon('aimant', 4)
    .haut(3).sol(6).p([[2, 1]]).haut(-3).soin('p_poupee', 'poupee').veille()
    .sol(4).dit('n21_ombre', 0).lustre(24, [[4, 3, 4.2, 0], [10, 4, 0, 0], [17, 3, 3.6, 0.4]]).veille()
    .mobiles([[2, 3, 4, 0, 4.6], [2, 3, 0, -4, 4]], 2).sol(5).bon('bouclier', 2).vanne('planches')
    .ilots([[2, 3, 2], [2, 2, 4], [2, 3, 2]], 2, 'uv').sol(12).niche(2, 6)
    .veille().sol(4).dentiers(14, 2).haut(3).sol(5).mur(5).sol(8).p([[2, 1], [5, 1]]).haut(-8)
    .veille().sol(3).dit('n21_hp', 0, 2).sol(4).dit('n21_ordre', 0);
  (function () { var x = n.x, y = n.y; n.lustre(26, [[3, 3, 5, 0], [11, 3, 5, 0.33], [19, 3, 5, 0.66]]); n.c('tableau', x + 4, y, { sym: 'pluie', opens: 'porte' }).c('tableau', x + 12, y, { sym: 'soleil', opens: 'porte' }).c('tableau', x + 20, y, { sym: 'nuage', opens: 'porte' }); n.sol(3).r(n.x - 2, 0, 1, y - 4).e('grille', n.x - 2 + 0.22, y - 4, { id: 'porte', w: 18, h: 4 * S }); })();
  n.veille().sol(5).bon('ailes', 2).mobiles([[2, 3, 5, 0, 4.6]], 2).ilots([[1, 3, 1], [3, 3, 2]], 2, 'uv').vanne('tour', 6).sol(4).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 1, theme: 'galerie', ab: M, musique: 3 }));

  /* 2.2 Le Palais des Glaces : chemins cachés, lustres, pendules */
  n = new Z(28, 18);
  n.debut(15).dit('n22_debut', 2).pose('miroir', 7).pose('miroir', 11).p([[8, 1]])
    .ilots([[2, 3, 1], [3, 3, 2], [3, 3, 3]], 3, 'uv').haut(3).sol(6).p([[2, 1]]).sol(4).dit('a_pendule', 0).pendules(3, 6)
    .veille().soin('p_clown2', 'clown').haut(-3).ballons([[3.5, 1], [4.5, 1.5]], 4).sol(5).bon('temps', 2)
    .lustre(28, [[4, 4, 4.4, 0], [12, 4, 4.4, 0.5], [20, 4, 4.4, 0]]).pose('miroir', 9).pose('miroir', 17).veille()
    .vanne('ressort', 9).sol(4).veille().ilots([[2, 2, 2], [3, 2, 4], [3, 2, 6]], 2, 'uv').haut(6).sol(7).neon(0, 0, 3).dentiers(14, 2, 86)
    .pendules(2, 7, 2.3).haut(-6).veille().mobiles([[2, 3, 0, -5, 4.2], [2, 3, 5, 0, 4.4, 2], [2, 3, 0, -5, 3.8]], 2)
    .soin('p_renard', 'renard').sol(4).lustre(20, [[3, 3, 3.4, 0], [9, 3, 3.4, 0.5], [14, 3, 3.4, 0.2]]).bon('ouate', 1).veille()
    .mur(6).sol(5).pose('miroir', 2).ilots([[3, 2, 0], [4, 2, 1]], 3, 'uv').sol(5).haut(-6).veille().pendules(3, 6, 2.2).vanne('tour', 7).sol(5).dit('n22_fin', 0).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 1, theme: 'galerie', var: 'glaces', ab: ML, musique: 4 }));

  /* 2.3 L'Atelier : tour verticale, pots de peinture et lustres */
  n = Tour(7);
  n.a = 0; n.dit('n23_debut', 3).or([[10, n.y - 1], [14, n.y - 1], [18, n.y - 1]]).dent(16, n.y, 12, 23, 70)
    .etage('planches').Ecp(1).Epend([4, 9], 2.6).Eor([[2, 1], [7, 1], [12, 1]]).E('patient', 14, { cle: 'p_pinceau', esp: 'pinceau' })
    .etage('mur').Ecp(1).Efosse(4, 3).Eor([[5, 3], [10, 1]]).Edent(8, 15, 1)
    .etage('ressort').Ecp(1).Evan(5).Egri(8).Epend([12], 2.3).Eor([[10, 1], [15, 1]])
    .etage('dalles').Ecp(1).Eculb(4, 15).Epl(5, 3, 3).Epl(9, 5, 4).Epl(13, 3, 3).Eor([[10, 6], [11, 6]])
    .etage('monte').Ecp(1).e('bonus', n.u(3) + 0.5, n.y - 0.6, { b: 'bouclier' }).E('patient', 5, { cle: 'p_hibou', esp: 'hibou' }).Edent(8, 15, 1, 80);
  n.etage('mur').Ecp(1).Efosse(4, 8).uv(n.u(4, 3), n.y - 1, 3).uv(n.u(7, 3), n.y - 3, 3).uv(n.u(10, 3), n.y - 1, 3).Evan(13).Egri(15).Eor([[5, 3], [8, 5]]);
  n.etage('ressort').Edit('n23_fin', 8, 4).c('ascenseur', n.u(17), n.y);
  L.push(n.rend({ ch: 1, theme: 'galerie', var: 'atelier', ab: ML, musique: 3, haut: 1 }));

  /* ================= Chapitre 3 : Les Sous-Sols de Maintenance ================= */
  /* 3.1 Le Puits : remonter du fond */
  n = Tour(7);
  n.a = 0; n.dit('n31_debut', 3).c('don', 8, n.y - 1, { ab: 'elan' }).r(13, n.y, 8, 4, G).or([[16, n.y - 3], [18, n.y - 3]])
    .etage('planches').Ecp(1).Edit('n31_chagrin', 2).Efosse(5, 4).Ejets([11, 14], 2.7).Eor([[7, 3], [12, 1], [15, 1]])
    .etage('dalles').Edit('a_vapeur', 1, 2).Ecp(1).Ejets([4, 7, 10], 2.4).Evan(12).Egri(15).Eor([[5, 1], [8, 1]])
    .etage('mur').Ecp(1).E('patient', 3, { cle: 'p_robot', esp: 'robot' }).Efosse(6, 6).Eor([[8, 3], [9, 3], [14, 1]])
    .etage('monte').Ecp(1).Edit('n31_noir', 2).e('noir', n.u(4, 19), n.y - 9, { w: 19 * S, h: 9 * S }).Eculb(5, 15).Epl(6, 3, 3).Epl(10, 5, 4).Eor([[11, 6], [12, 6]])
    .etage('planches').Ecp(1).Evan(4).Egri(7).Ejets([10, 14], 2.2).Eor([[8, 1], [12, 1]]).e('bonus', n.u(2) + 0.5, n.y - 0.6, { b: 'temps' });
  n.Edit('a_vent', 16, 3).etage('vent').Ecp(1).Efosse(4, 5).E('patient', 11, { cle: 'p_taupe', esp: 'taupe' }).Efosse(13, 3).Eor([[6, 3], [14, 3]]);
  n.etage('dalles').Edit('n31_fin', 6, 4).c('ascenseur', n.u(17), n.y); n.objets.push({ k: 'pause', x: 12 * S, y: n.y * S });
  L.push(n.rend({ ch: 2, theme: 'soussol', ab: ML, musique: 7, vert: 1 }));

  /* 3.2 La Chaîne : tapis roulants et presses */
  n = new Z(26, 17);
  n.debut(13).dit('n32_debut', 2).p([[7, 1], [9, 1]]).sol(3).dit('a_tapis', 0, 2).tapis(16, 95).p([[5, 1], [10, 1]]).fond(5).sol(5).tapis(14, -105).p([[4, 1], [9, 1]])
    .veille().sol(4).dit('a_presse', 0).presses(3, 6).soin('p_train', 'train').ilots([[4, 3, 1]], 4).tapis(14, 110).pose('caisse', 3).p([[6, 3]]).fond(7).sol(4)
    .vanne('planches').veille().tapis(20, -95).dent(n.a + 8, n.y, n.a + 3, n.a + 17, 60).p([[6, 3], [13, 3]]).haut(4).sol(6).bon('bouclier', 3)
    .presses(2, 6, 2.2).haut(-4).jets(3, 6, 2.4).veille().sol(12).niche(3, 6)
    .veille().tapis(12, 120).fond(9).sol(5).tremplin(6).tapis(12, -110).presses(3, 6, 2.3).haut(-6).veille()
    .soin('p_canard', 'canard').dentiers(12, 2).mobiles([[2, 3, 0, -4, 4], [2, 3, 5, 0, 4.2, 1]], 2).tapis(14, -120).bon('ailes', 2).veille().vanne('tour', 6)
    .presses(4, 5, 2.4).sol(4).dit('n32_fin', 0).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 2, theme: 'soussol', var: 'chaine', ab: MLE, musique: 5 }));

  /* 3.3 Les Cuves : le Chagrin monte */
  n = Tour(9);
  n.a = 0; n.dit('n33_debut', 3).or([[10, n.y - 1], [14, n.y - 1]]).c('patient', 18, n.y, { cle: 'p_pompier', esp: 'pompier' }); n.objets.push({ k: 'cuve', x: 10 * S, y: n.y * S, t: '6' }, { k: 'cuve', x: 21 * S, y: n.y * S, t: '7', casse: 1 });
  n.etage('planches').Ecp(1).Ejets([5, 9], 2.6).Evan(12).Egri(15).Eor([[7, 1]]);
  (function () { var bas = n.y; n.etage('mur').Ecp(1); n.e('maree', n.u(1, 5), n.y - 9, { w: 5 * S, h: 9 * S, y0: (bas + 6) * S, fin: 0, v: 26 }); n.mi = n.ents.length - 1; n.Efosse(7, 4).Efosse(13, 3).Eor([[8, 3], [14, 3]]); })();
  n.etage('ressort').Edent(4, 15, 2, 78).Eor([[7, 3], [12, 3]])
    .etage('planches').Ecp(1).Emur(6, 4, 2).Emur(11, 5, 2).Eor([[9, 1], [14, 1]])
    .etage('vent').Efosse(5, 7).Eor([[8, 3], [14, 1]])
    .etage('ballons').Ecp(1).Ejets([5, 9, 13], 2.3).Eor([[7, 1], [11, 1]])
    .etage('mur').Edent(4, 15, 2, 86).Eor([[7, 3], [12, 3]])
    .etage('dalles').Ecp(1).Efosse(4, 6).Epress([12], 2.4).Eor([[6, 3], [15, 1]]);
  n.etage('ressort').ents[n.mi].fin = (n.y + 5) * S; n.Edit('n33_fin', 6, 4).c('ascenseur', n.u(17), n.y); n.objets.push({ k: 'cuve', x: 13 * S, y: n.y * S, t: 'H.V.' });
  L.push(n.rend({ ch: 2, theme: 'soussol', var: 'cuves', ab: MLE, musique: 7, vert: 1 }));

  /* ================= Chapitre 4 : L'Aile des Archives ================= */
  /* 4.1 Les Dossiers : le fil à coudre */
  n = new Z(26, 18);
  n.debut(13).dit('n41_debut', 2).p([[7, 1], [9, 1]]).don('fil').sol(4).crochets(16, [[4, 5], [11, 5]]).sol(5).bon('aimant', 2)
    .crochets(22, [[4, 5], [10.5, 6], [17, 5]]).veille().soin('p_secretaire', 'hibou').sol(3).vanne('crochet')
    .haut(3).sol(5).haut(3).sol(6).p([[2, 1]]).dentiers(14, 2, 88).haut(-6).lustre(22, [[3, 3, 4, 0], [9, 4, 4, 0.5], [16, 3, 4, 0.2]]).veille()
    .sol(8).e('crochet', n.a + 3, n.y - 5).e('crochet', n.a + 6.5, n.y - 9).pl(n.a + 9, n.y - 11, 5).c('cassette', n.a + 11, n.y - 12.4, { n: 4 }).sol(9)
    .crochets(10, [[5, 5]]).haut(4).sol(6).p([[2, 1]]).bon('bouclier', 3).pendules(3, 6, 2.3).haut(-4).veille()
    .ilots([[4, 2, 2], [4, 2, 3]], 4, 'dalle').sol(5).jets(3, 5, 2.2).veille().soin('p_souris2', 'souris').culbuto(22).mur(7).sol(5).crochets(15, [[4, 4], [10.5, 4]]).sol(5).haut(-7)
    .veille().vanne('tour', 7).sol(4).dit('n41_fin', 0).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 3, theme: 'archives', ab: MLE, musique: 4 }));

  /* 4.2 Le Train fantôme : wagons */
  z.train = function (l, nb, v, o) { var x = this.x, y = this.y, i, per = (l - 4) * S / (v || 125); this.fond(l); for (i = 0; i < nb; i++) this.mob(x, y, 4, l - 4, 0, per, i / nb, { lin: 1, wagon: 1 }); this.objets.push({ k: 'rail', x: x * S, y: y * S, w: l * S }); (o || []).forEach(function (q) { if (q[0] === 'p') this.e('pendule', x + q[1], y - 8.4, { l: 6.9 * S, amp: 0.9, per: q[2] || 2.7, ph: q[1] * 0.13 }); if (q[0] === 'v') this.vap(x + q[1], y - 4.4, 1.4, 4, q[2] || 2.6, q[1] * 0.17); if (q[0] === 'b') this.r(x + q[1], y - 1, 2, 1); this.or([[x + q[1] + 4, y - 3]]); }, this); return this; };
  n = new Z(26, 17);
  n.debut(13).dit('n42_debut', 2).p([[7, 1], [9, 1]]).sol(3).dit('a_train', 0, 2).train(44, 3, 130, [['p', 12], ['p', 21, 2.5], ['p', 31]]).sol(5).veille()
    .soin('p_fantome', 'fantome').dentiers(12, 2, 84).ilots([[3, 2, 2], [3, 2, 4]], 3, 'uv').haut(4).sol(5).bon('temps', 2).haut(-4)
    .vanne('planches').veille().train(52, 4, 135, [['b', 11], ['p', 18], ['b', 26], ['v', 33], ['b', 41]]).sol(4).veille().neon(2, 2, 1)
    .lustre(24, [[3, 4, 3.6, 0], [10, 4, 3.6, 0.5], [17, 4, 3.6, 0]]).crochets(16, [[4, 5], [11, 5]]).sol(5).pendules(3, 6, 2.2)
    .soin('p_chauve', 'souris').mur(6).sol(5).bon('bouclier', 2).ballons([[4, 0.5], [4.5, 1.5], [4.5, 1]], 4).sol(5).haut(-6).veille()
    .train(56, 4, 140, [['p', 10, 2.4], ['b', 17], ['v', 24], ['p', 32, 2.4], ['b', 39], ['p', 46]]).sol(4).veille().vanne('tour', 6).sol(5).dit('n42_fin', 0).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 3, theme: 'archives', var: 'train', ab: TT, musique: 4 }));

  /* 4.3 La Parade : la grande course */
  n = new Z(24, 16);
  n.debut(14).dit('n43_debut', 2).p([[8, 1], [10, 1]]).crochets(15, [[4, 5], [11, 5]]).sol(5).soin('p_cheval', 'cheval').haut(3).sol(5).haut(-3)
    .dentiers(12, 2, 88).veille().sol(8).dit('n43_vanne', 1).neon(3, 2, 4).vanne('sol').veille().sol(5).e('depart', n.a + 3, 0, {}); n.dep = n.ents.length - 1;
  n.sol(18).p([[4, 1], [8, 1], [12, 1]]).neon('fleche', 0, 9).trou(4).sol(10).haut(1).sol(4).haut(1).sol(5).haut(-2).trou(4).sol(12).p([[3, 1], [7, 1]])
    .crochets(14, [[4, 5], [10.5, 5]]).sol(16).neon('fleche', 2, 6).haut(2).sol(7).haut(-2).sol(5).trou(4).sol(6).veille()
    .sol(14).bon('ailes', 4).ilots([[3, 3, 1], [2, 3, 2], [2, 3, 1]], 3).sol(14).p([[4, 1], [8, 1]]).haut(2).sol(6).haut(1).sol(6).haut(-3).neon('fleche', 0, 2).sol(8)
    .crochets(21, [[4, 5], [10.5, 6], [17, 5]]).sol(15).p([[4, 1], [9, 1]]).trou(4).sol(9).trou(4).sol(7).veille()
    .sol(12).bon('bouclier', 3).haut(2).sol(8).trou(4).haut(-2).sol(14).neon('fleche', 2, 6).ilots([[3, 3, 1], [3, 3, 1]], 3, 'dalle').sol(12).haut(1).sol(4).haut(1).sol(4).haut(-2)
    .crochets(14, [[4, 5], [10.5, 5]]).sol(16).p([[4, 1], [8, 1], [12, 1]]).trou(4).sol(12);
  n.sol(4).r(n.x - 3, 0, 1, n.y - 4).e('grille', n.x - 3, n.y - 4, { auto: true, o: 1, w: 18, h: 4 * S }).ents[n.dep].fin = n.x * S;
  n.sol(6).dit('n43_fin', 2, 4).neon('sourire', 1, 4);
  L.push(n.fin({ ch: 3, theme: 'archives', var: 'parade', ab: TT, musique: 0 }));

  /* ================= Chapitre 5 : Le Cœur de la Scène ================= */
  /* 5.1 Les Coulisses : tous les pouvoirs */
  n = new Z(28, 19);
  n.debut(14).dit('n51_debut', 2).p([[7, 1], [9, 1]]).pendules(3, 6, 2.2).crochets(16, [[4, 5], [11, 5]]).sol(5).dentiers(14, 3, 88).veille()
    .soin('p_ballerine', 'poupee').ilots([[3, 2, 2], [3, 2, 4], [3, 2, 6]], 3, 'uv').haut(6).sol(6).bon('aimant', 3).presses(3, 6, 2.2).haut(-6)
    .vanne('crochet').veille().lustre(24, [[3, 4, 3.4, 0], [10, 4, 3.4, 0.5], [17, 4, 3.4, 0]]).veille().tapis(14, -125).fond(9).sol(4).tremplin(7).sol(5)
    .ballons([[4, 1], [4.5, 2], [4.5, 1]], 4).sol(5).bon('bouclier', 2).culbuto(20, { nu: 1 }).haut(-7).veille()
    .train(34, 3, 140, [['p', 10], ['b', 17], ['p', 24, 2.3]]).sol(5).soin('p_magicien', 'magicien').vanne('ressort', 9)
    .veille().jets(3, 5, 2.1).crochets(22, [[4, 5], [10.5, 6], [17, 5]]).veille().mur(7).sol(6).pendules(2, 7, 2).haut(-7).vanne('tour', 7).sol(4).dit('n51_fin', 0).neon('fleche', 0, 2);
  L.push(n.fin({ ch: 4, theme: 'scene', var: 'coulisses', ab: TT, musique: 4 }));

  /* 5.2 Les Cintres : au-dessus de la scène */
  n = Tour(8);
  n.a = 0; n.dit('n52_debut', 3).or([[10, n.y - 1], [15, n.y - 1]]).dent(16, n.y, 11, 22, 84)
    .etage('crochets').Ecp(1).Epend([4, 8, 12], 2.3).Eor([[6, 1], [10, 1], [15, 1]])
    .etage('dalles').Ecp(1).E('patient', 3, { cle: 'p_ours2', esp: 'ours' }).Efosse(6, 7).Eor([[8, 3], [10, 3]])
    .etage('vent').Ecp(1).Evan(5).Egri(8).Epress([10, 13], 2.3).Eor([[9, 1]])
    .etage('monte').Ecp(1).Eculb(4, 15).Epl(5, 3, 3).Epl(9, 5, 4).Epl(13, 3, 3).Eor([[10, 6], [11, 6]])
    .etage('crochets').Ecp(1).Epl(3, 3, 3).Epl(6, 5, 4).c('cassette', n.u(8), n.y - 6.4, { n: 5 }).Edent(10, 15, 1, 80)
    .etage('ballons').Ecp(1).e('bonus', n.u(3) + 0.5, n.y - 0.6, { b: 'temps' }).Efosse(4, 12).uv(n.u(5, 3), n.y - 1, 3).uv(n.u(9, 3), n.y - 2, 3).uv(n.u(13, 3), n.y - 1, 3).Eor([[6, 3], [10, 4], [14, 3]]);
  n.etage('mur').Ecp(1).Epend([3, 6], 2.1).E('patient', 10, { cle: 'p_etoile', esp: 'etoile' }).Evan(13).Egri(15)
    .etage('ressort').Edit('n52_fin', 6, 4).c('ascenseur', n.u(17), n.y);
  L.push(n.rend({ ch: 4, theme: 'scene', var: 'cintres', ab: TT, musique: 7, haut: 1 }));

  /* 5.3 Le Grand Sourire */
  n = new Z(26, 21);
  n.debut(13).dit('n53_debut', 2).p([[7, 1], [9, 1]]).crochets(16, [[4, 5], [11, 5]]).sol(5).culbuto(18, { nu: 1 }).bon('ouate', 1).veille()
    .mur(7).sol(6).ilots([[3, 2, 0], [4, 2, 1]], 3, 'uv').pendules(2, 7, 2.1).haut(-7).soin('p_tous', 'lapin').presses(3, 6, 2.2).bon('bouclier', 1).veille().sol(10).dit('n53_loge', 1).pose('miroir', 5);
  (function () {
    var x = n.x, y = n.y; n.sol(34).r(x, 0, 1, y - 4).e('grille', x, y - 4, { auto: true, o: 1, w: 18, h: 4 * S });
    n.pl(x + 3, y - 3, 4).pl(x + 6, y - 6, 5).pl(x + 27, y - 3, 4).pl(x + 23, y - 6, 5).pl(x + 13, y - 9, 8).r(x + 33, 0, 2, n.h);
    n.e('boss', x + 17, y - 6.4, { a0: x + 1, b0: x + 33, sol: y }).c('vanne', x + 8, y - 6, { boss: 1 }).c('vanne', x + 25, y - 6, { boss: 1 }).c('vanne', x + 16.5, y - 9, { boss: 1 })
      .c('sortie', x + 30, y, { vis: false }).c('pupitre', x + 16.5, y, { vis: false }).e('bonus', x + 4.5, y - 3.6, { b: 'bouclier' }).e('bonus', x + 29.5, y - 3.6, { b: 'temps' });
    n.x++;
  })();
  L.push(n.rend({ ch: 4, theme: 'scene', ab: TT, musique: 2 }));
  return L;
})();
if (typeof module !== 'undefined') module.exports = NIVEAUX;
