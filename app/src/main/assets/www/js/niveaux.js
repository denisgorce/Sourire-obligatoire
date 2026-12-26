/* Niveaux : construits en tuiles de 32 px. */
var NIVEAUX = (function () {
  var S = 32, DURR = 1, P = 2, G = 3, TS = 4;
  function N(w, h, sol) { this.w = w; this.h = h; this.sol = sol; this.g = new Uint8Array(w * h); this.ents = []; this.ncp = 0; }
  var n = N.prototype;
  n.r = function (x, y, w, h, t) { for (var j = y; j < y + h && j < this.h; j++) for (var i = x; i < x + w && i < this.w; i++) if (i >= 0 && j >= 0) this.g[j * this.w + i] = t === undefined ? DURR : t; return this; };
  n.s = function (a, b, y) { return this.r(a, y, b - a + 1, this.h - y); };
  n.fosse = function (a, b, y) { return this.r(a, y, b - a + 1, this.h - y, G); };
  n.pl = function (x, y, w) { return this.r(x, y, w, 1, P); };
  n.e = function (k, x, y, o) { this.ents.push(Object.assign({ k: k, x: x * S, y: y * S }, o || {})); return this; };
  n.c = function (k, x, y, o) { return this.e(k, x + 0.5, y, o); };
  n.or = function (l) { for (var i = 0; i < l.length; i++) this.e('eclat', l[i][0] + 0.5, l[i][1] + 0.5); return this; };
  n.bonus = function (l) { for (var i = 0; i < l.length; i++) this.e('bonus', l[i][0] + 0.5, l[i][1] + 0.4, { b: l[i][2] }); return this; };
  n.cp = function (x, y) { return this.c('veilleuse', x, y, { n: this.ncp++ }); };
  n.note = function (x, y, w, h, cle) { return this.e('note', x, y, { w: w * S, h: h * S, cle: cle }); };
  n.mob = function (x, y, w, dx, dy, per, ph) { return this.e('mobile', x, y, { w: w * S, dx: dx * S, dy: dy * S, per: per, ph: ph || 0 }); };
  n.dalle = function (x, y, w) { return this.e('dalle', x, y, { w: w * S }); };
  n.uv = function (x, y, w) { return this.e('uv', x, y, { w: w * S }); };
  n.spot = function (x, w, y0, y1, per, ph) { return this.e('spot', x, y0, { w: w * S, h: (y1 - y0) * S, per: per, ph: ph || 0 }); };
  n.vap = function (x, y, w, h, per, ph, o) { return this.e('vapeur', x, y, Object.assign({ w: w * S, h: h * S, per: per, ph: ph || 0 }, o || {})); };
  n.culb = function (x, y, a, b) { return this.e('culbute', x, y - 50 / S, { a0: a, b0: b }); };
  n.pamp = function (x, y, a, b, sol) { return this.e('pampille', x, y, { a0: a, b0: b, lg: (sol - y) * S - 40 }); };
  n.fin = function (sx, sy, o) { return Object.assign({ w: this.w, h: this.h, g: this.g, ents: this.ents, start: [sx, sy] }, o); };

  /* ---------- 1. L'Atrium des Jouets ---------- */
  var a = new N(152, 18);
  a.r(0, 0, 1, 18).s(0, 22, 14).r(13, 13, 6, 1).r(16, 12, 3, 2).fosse(23, 25, 15).s(26, 43, 14).pl(29, 11, 4).pl(35, 8, 4)
    .fosse(44, 49, 15).pl(46, 13, 2).s(50, 100, 14)
    .r(56, 2, 2, 9).r(62, 5, 5, 9).pl(52, 4, 4)
    .pl(76, 11, 4).pl(82, 9, 6).pl(90, 11, 4)
    .fosse(101, 104, 15).s(105, 151, 14).r(112, 2, 2, 9).r(117, 6, 12, 8).pl(133, 11, 3).pl(138, 11, 3).r(151, 0, 1, 14);
  a.note(3, 0, 3, 14, 'a_bouger').note(20, 0, 2, 14, 'a_sauter').note(30, 0, 6, 14, 'a_manteaux').c('don', 52, 13, { ab: 'mur' }).note(54, 8, 2, 6, 'a_mur')
    .cp(69, 14).note(71, 0, 2, 14, 'a_culbute').culb(84, 14, 74, 98).c('vanne', 85, 9).note(80, 5, 9, 5, 'a_vanne')
    .cp(107, 14).note(108, 6, 2, 8, 'a_interphone').c('vanne', 125, 6).culb(136, 14, 131, 143).c('ascenseur', 147, 14)
    .c('cassette', 53, 3.4, { n: 1 })
    .or([[8, 13], [10, 13], [14, 12], [17, 11], [24, 11], [30, 10], [31, 10], [36, 7], [37, 7], [47, 11], [60, 8], [60, 6], [64, 4], [77, 10], [83, 8], [92, 10], [103, 11], [115, 8], [120, 5], [122, 5], [134, 10], [139, 10]]);

  /* ---------- 2. La Galerie des Peintures ---------- */
  var b = new N(152, 20);
  b.r(0, 0, 1, 20).s(0, 20, 16).fosse(21, 36, 18).s(37, 60, 16).r(40, 0, 22, 5).fosse(61, 76, 18).s(77, 126, 16)
    .pl(84, 13, 4).pl(89, 10, 5).r(102, 0, 25, 6).fosse(127, 139, 18).s(140, 151, 16).pl(141, 13, 3).pl(145, 10, 4).r(151, 0, 1, 16);
  b.note(4, 0, 3, 16, 'b_entree').c('don', 11, 15, { ab: 'lampe' }).note(15, 8, 3, 8, 'b_lampe')
    .uv(22, 15, 3).uv(27, 14, 3).uv(32, 15, 3)
    .cp(38, 16).note(39, 8, 2, 8, 'b_ombre').pamp(50, 5, 42, 59, 16).spot(43, 3, 5, 16, 4.2, 0).spot(48.5, 4, 5, 16, 0, 0).spot(55, 3, 5, 16, 3.6, 0.4)
    .mob(62, 16, 3, 4.5, 0, 4.6).mob(71, 16, 3, 0, -4, 4).cp(79, 16).c('vanne', 91, 10)
    .uv(95, 8, 3).uv(99, 6, 2).c('cassette', 99.5, 4.6, { n: 2 })
    .cp(101, 16).note(102, 8, 2, 8, 'b_tableaux').pamp(110, 6, 102, 120, 16)
    .spot(103.5, 3, 6, 16, 5, 0).spot(110, 3, 6, 16, 5, 0.33).spot(116.5, 3, 6, 16, 5, 0.66)
    .c('tableau', 104.5, 16, { sym: 'pluie', opens: 'porte' }).c('tableau', 111, 16, { sym: 'soleil', opens: 'porte' }).c('tableau', 117.5, 16, { sym: 'nuage', opens: 'porte' })
    .e('grille', 122, 6, { id: 'porte', w: 18, h: 10 * S })
    .cp(125, 16).mob(128, 16, 3, 4, 0, 4.4).uv(136, 15, 3).c('vanne', 147, 10).c('ascenseur', 148.5, 16)
    .or([[18, 15], [23, 13], [28, 12], [33, 13], [44, 14], [50, 14], [57, 14], [65, 13], [72, 10], [85, 12], [92, 8], [96, 6], [107, 14], [114, 14], [130, 13], [137, 13], [142, 12]]);

  /* ---------- 3. Les Sous-Sols de Maintenance (vertical) ---------- */
  var c = new N(34, 72);
  c.r(0, 0, 2, 72).r(32, 0, 2, 72).r(0, 0, 34, 2).s(2, 31, 68).r(14, 68, 7, 4, G)
    .pl(28, 65, 3).pl(24, 62, 3).pl(28, 59, 3).r(2, 58, 22, 2)
    .r(9, 47, 23, 2).r(25, 36, 3, 8)
    .r(5, 36, 23, 2).r(5, 38, 1, 6).pl(2, 43, 3)
    .pl(26, 27, 5).r(2, 24, 24, 2)
    .r(6, 12, 26, 2).r(6, 14, 2, 8);
  c.note(2, 60, 5, 8, 'c_entree').c('don', 8, 67, { ab: 'elan' }).note(10, 60, 3, 8, 'c_elan')
    .cp(22, 58).c('vanne', 4, 58, { opens: 'v1' }).culb(14, 58, 8, 21).vap(11, 54, 1.4, 4, 2.8, 0).vap(17, 54, 1.4, 4, 2.8, 0.5)
    .dalle(3, 55, 3).dalle(7, 52, 3).dalle(3, 49, 3)
    .cp(11, 47).note(12, 40, 3, 7, 'c_vapeur').vap(15, 43, 1.4, 4, 2.4, 0).vap(19, 43, 1.4, 4, 2.4, 0.4).vap(23, 43, 1.4, 4, 2.4, 0.8).c('vanne', 27, 47)
    .cp(25, 36).c('cassette', 3, 41.6, { n: 3 }).e('noir', 5, 26, { w: 18 * S, h: 10 * S }).note(18, 28, 4, 8, 'c_noir').culb(12, 36, 7, 22)
    .dalle(8, 33, 3).mob(12, 31, 3, 6, 0, 4.4).dalle(22, 29, 3)
    .cp(23, 24).vap(13, 20, 1.4, 4, 2.2, 0).vap(18, 20, 1.4, 4, 2.2, 0.5).c('vanne', 10, 24)
    .vap(2, 17, 4, 1, 2.6, 0, { hz: 1, duty: 0.4 }).c('ascenseur', 27, 12).note(14, 4, 4, 8, 'c_pause')
    .or([[17, 65], [29, 64], [25, 61], [29, 57], [18, 56], [6, 57], [4, 53], [8, 50], [4, 47], [21, 45], [30, 43], [30, 39], [3, 38], [9, 31], [16, 29], [23, 27], [28, 25], [15, 22], [4, 19], [4, 14], [20, 11]]);

  /* ---------- 4. L'Aile des Archives ---------- */
  var d = new N(264, 18);
  d.r(0, 0, 1, 18).s(0, 13, 14).fosse(14, 30, 16).s(31, 89, 14).pl(47, 4, 5)
    .r(80, 13, 7, 1).r(83, 12, 4, 2).fosse(90, 93, 16).s(94, 104, 14).fosse(105, 118, 16).s(119, 145, 14).r(126, 12, 20, 2).r(134, 11, 3, 1)
    .fosse(146, 158, 16).s(159, 175, 14).r(163, 11, 3, 3).fosse(176, 181, 16).s(182, 200, 14).r(190, 13, 3, 1).r(193, 12, 4, 2)
    .fosse(201, 222, 16).s(223, 263, 14).r(232, 12, 3, 2).r(244, 0, 1, 10).r(263, 0, 1, 14);
  d.c('don', 7, 13, { ab: 'fil' }).note(10, 6, 3, 8, 'd_fil').e('crochet', 17.5, 9).e('crochet', 25, 9)
    .cp(33, 14).note(36, 0, 4, 14, 'd_hv').e('crochet', 41, 9).e('crochet', 45, 5.5).c('cassette', 49, 3.2, { n: 4 })
    .c('vanne', 60, 14, { opens: 'arch' }).cp(63, 14).e('grille', 65, 4, { id: 'arch', w: 18, h: 10 * S }).r(65, 0, 1, 4)
    .e('depart', 68, 0, { fin: 247 * S }).e('crochet', 108, 9).e('crochet', 115.5, 9)
    .dalle(147, 13, 3).dalle(151, 12, 3).dalle(155, 13, 3).cp(161, 14)
    .e('crochet', 204, 9).e('crochet', 211, 8).e('crochet', 218, 9)
    .e('grille', 244, 10, { auto: true, o: 1, w: 18, h: 4 * S }).note(248, 0, 4, 14, 'd_fin').c('ascenseur', 257, 14)
    .or([[17, 8], [25, 8], [41, 8], [48, 3], [50, 3], [74, 13], [84, 10], [92, 11], [108, 8], [115, 8], [130, 11], [135, 9], [148, 11], [152, 10], [156, 11], [164, 9], [179, 11], [204, 8], [211, 7], [218, 8], [233, 10]]);

  /* ---------- 5. Le Cœur de la Scène ---------- */
  var f = new N(124, 22);
  f.r(0, 0, 1, 22).s(0, 16, 18).fosse(17, 30, 20).s(31, 44, 18).r(40, 5, 2, 9).r(45, 9, 10, 13).fosse(55, 66, 20).r(67, 10, 12, 12)
    .pl(64, 3, 5).s(79, 123, 18).r(90, 0, 1, 14).pl(93, 15, 4).pl(96, 12, 5).pl(116, 15, 4).pl(112, 12, 5).pl(103, 9, 7).r(122, 0, 2, 18);
  f.note(3, 8, 3, 10, 'e_entree').e('crochet', 20.5, 13).e('crochet', 27.5, 13).cp(32, 18).culb(36, 18, 34, 40)
    .cp(47, 9).uv(56, 9, 3).uv(61, 8, 3).e('crochet', 60, 4).c('cassette', 66, 2.2, { n: 5 })
    .vap(70, 6, 1.4, 4, 2.4, 0).vap(74, 6, 1.4, 4, 2.4, 0.5).cp(84, 18).note(85, 8, 4, 10, 'e_loge')
    .e('grille', 90, 14, { auto: true, o: 1, w: 18, h: 4 * S })
    .e('boss', 106.5, 11.6, { a0: 91, b0: 122, sol: 18 }).c('vanne', 98, 12, { boss: 1 }).c('vanne', 114, 12, { boss: 1 }).c('vanne', 106, 9, { boss: 1 })
    .c('sortie', 119, 18, { vis: false }).c('pupitre', 106, 18, { vis: false })
    .or([[8, 17], [12, 17], [20, 12], [27, 12], [43, 12], [43, 9], [50, 8], [57, 7], [62, 6], [66, 1], [72, 8], [77, 8], [80, 12]]);

  a.bonus([[28, 13, 'aimant'], [72, 13, 'ouate'], [110, 13, 'ailes'], [131, 13, 'bouclier']]);
  b.bonus([[41, 15, 'aimant'], [81, 15, 'bouclier'], [100, 15, 'temps'], [124, 15, 'ailes']]);
  c.bonus([[22, 67, 'aimant'], [23, 57, 'ailes'], [13, 46, 'bouclier'], [23, 35, 'ouate'], [21, 23, 'temps']]);
  d.bonus([[35, 13, 'ailes'], [73, 13, 'bouclier'], [121, 13, 'temps'], [185, 13, 'ailes'], [225, 13, 'bouclier']]);
  f.bonus([[14, 17, 'aimant'], [31, 17, 'ouate'], [68, 9, 'temps'], [81, 17, 'bouclier'], [94, 14, 'bouclier'], [118, 14, 'temps']]);
  return [
    a.fin(2, 14, { theme: 'atrium', ab: {}, musique: 1 }),
    b.fin(2, 16, { theme: 'galerie', ab: { mur: 1 }, musique: 3 }),
    c.fin(3, 68, { theme: 'soussol', ab: { mur: 1, lampe: 1 }, musique: 7 }),
    d.fin(2, 14, { theme: 'archives', ab: { mur: 1, lampe: 1, elan: 1 }, musique: 0 }),
    f.fin(2, 18, { theme: 'scene', ab: { mur: 1, lampe: 1, elan: 1, fil: 1 }, musique: 2 })
  ];
})();
if (typeof module !== 'undefined') module.exports = NIVEAUX;
