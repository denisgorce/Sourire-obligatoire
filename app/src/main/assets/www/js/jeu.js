/* Boucle, menus, commandes, sauvegarde. */
var $ = function (i) { return document.getElementById(i); };
var CLE = 'cageSourires1';
var opt = { l: (navigator.language || 'fr').slice(0, 2), vm: 0.6, vs: 0.8, piste: -1, vib: true, doux: false };
var sav = null, W = null, etat = 'titre', ch = 0, dessin = null, file = [], msgT = 0, cartT = 0, cine = null, last = 0, acc = 0, grel = 0, reprise = null;
var clav = {}, tac = { x: 0, y: 0, saut: false, act: false }, front = { saut: 0, elan: 0, lampe: 0, fil: 0, act: 0 };
if (!TXT[opt.l]) opt.l = 'en';
function L() { return TXT[opt.l]; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function neuve() { return { v: 1, ch: 0, or: 0, achats: {}, n: 0, indice: -1, cass: [0, 0, 0, 0, 0], sourire: null, fins: [0, 0], pris: {}, mi: null }; }
function lit() { try { var d = JSON.parse(localStorage.getItem(CLE) || 'null'); if (d) { if (d.opt) Object.assign(opt, d.opt); if (d.sav && d.sav.v === 1) sav = Object.assign(neuve(), d.sav); } } catch (e) { } if (!TXT[opt.l]) opt.l = 'fr'; }
function ecrit() { try { localStorage.setItem(CLE, JSON.stringify({ opt: opt, sav: sav })); } catch (e) { } }
function vibre(m) { if (opt.vib && navigator.vibrate) try { navigator.vibrate(m); } catch (e) { } }

/* ---------- Écrans ---------- */
var anim = null;
function ecran(cls, html) { var e = $('ecran'); e.className = cls; e.innerHTML = html; e.scrollTop = 0; anim = null; return e; }
function ferme() { $('ecran').className = 'cache'; $('ecran').innerHTML = ''; anim = null; }
function clic(id, f) { var b = $(id); if (b) b.onclick = function (ev) { ev.stopPropagation(); Son.init(); Son.fx('clic'); f(ev); }; }
function voile(f) { $('voile').classList.add('on'); setTimeout(function () { f(); setTimeout(function () { $('voile').classList.remove('on'); }, 80); }, 360); }
function toileDans(id, f) { var cv = $(id); if (!cv) return; anim = function (t) { var d = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); f(c, w, h, t); }; }
function jouant(on) { document.body.classList.toggle('enjeu', on); $('hud').classList.toggle('cache', !on); $('cmd').classList.toggle('cache', !on); mesure(); }
function musique(i, d) { if (opt.piste >= 0) i = opt.piste; Son.joue(i, d); }

function titre() {
  etat = 'titre'; W = null; jouant(false); Son.mult = 0.9; Son.vitesse(1); musique(0); var l = L(), vrai = sav && sav.fins[1], cont = sav && (sav.mi || (sav.ch > 0 && sav.ch < 5)), fini = sav && (sav.fins[0] || sav.fins[1]);
  ecran('titre', '<div><h1>' + esc(l.titre) + '</h1><p>' + esc(vrai ? l.slogan2 : l.slogan) + '</p><nav>' + (cont ? '<button class="bt r" id="t1">' + l.continuer + '</button>' : '') + '<button class="bt' + (cont ? '' : ' r') + '" id="t2">' + (sav ? l.nouvelle : l.jouer) + '</button>' + (fini ? '<button class="bt" id="t3">' + l.chapitres + '</button>' : '') + (sav && sav.cass.some(Boolean) ? '<button class="bt" id="t4">' + l.cassettes + '</button>' : '') + '<button class="bt" id="t5">' + l.options + '</button></nav></div><canvas id="tc"></canvas>');
  toileDans('tc', function (c, w, h, t) { var k = Math.min(w / 300, h / 340) * 0.98, x = (w - 300 * k) / 2, y = (h - 340 * k) / 2; c.fillStyle = '#3b1733'; c.beginPath(); c.moveTo(x - 10 * k, h + 40); c.lineTo(x - 10 * k, y + 150 * k); c.arc(w / 2, y + 150 * k, 160 * k, Math.PI, 0); c.lineTo(x + 310 * k, h + 40); c.fill(); c.save(); c.translate(x, y); dessin.oiseauCage(c, 300 * k, 340 * k, t, vrai); c.restore(); if (!vrai) { c.fillStyle = '#170f1f'; for (var i = 0; i < 7; i++) { var a = x + (i * 52 - 14) * k, b = (24 + alea(i * 5) * 70 + Math.sin(t * 0.7 + i) * 6) * k + Math.max(0, y); c.fillRect(a, -2, 13 * k, b); rond(c, a + 6.5 * k, b, 7.5 * k, 10 * k); c.fill(); } } });
  clic('t1', continuer); clic('t2', function () { if (sav && (cont || fini)) confirmer(l.effacer, nouvelle, titre); else nouvelle(); }); clic('t3', chapitres); clic('t4', function () { cassettes(titre); }); clic('t5', function () { options(titre); });
}
function confirmer(q, oui, non) { var l = L(); ecran('nuit', '<div class="in"><h2>' + esc(q) + '</h2><button class="bt r" id="o1">' + l.oui + '</button><button class="bt c" id="o2">' + l.non + '</button></div>'); clic('o1', oui); clic('o2', non); }
function nouvelle() { sav = neuve(); ecrit(); voile(function () { film(L().intro, ['pavillon', 'cuves', 'manteau', 'fenetre'], function () { lance(0); }); }); }
function continuer() { voile(function () { if (sav.mi) lance(sav.mi.ch, sav.mi); else cage(sav.ch - 1, true); }); }
function chapitres() {
  var l = L(), h = '<div class="in"><h2>' + l.chapitres + '</h2>'; for (var i = 0; i < 5; i++) h += '<button class="bt c" id="c' + i + '">' + (i + 1) + '. ' + esc(l.ch[i]) + (sav.cass[i] ? '  | ' + l.trouve : '  | ' + l.manque) + '</button>';
  ecran('nuit', h + '<button class="bt" id="cr">' + l.retour + '</button></div>'); for (i = 0; i < 5; i++) (function (k) { clic('c' + k, function () { voile(function () { sav.mi = null; lance(k); }); }); })(i); clic('cr', titre);
}
function cassettes(ret) { var l = L(), h = '<div class="in"><h2>' + l.cassettes + '</h2>'; for (var i = 0; i < 5; i++) h += sav && sav.cass[i] ? '<div class="cass"><b>' + (i + 1) + ' | ' + l.cass[i].d + '</b><br>' + l.cass[i].l.map(esc).join('<br>') + '</div>' : '<div class="cass non">' + (i + 1) + ' | ' + l.manque + '</div>'; ecran('nuit', h + '<button class="bt" id="cr">' + l.retour + '</button></div>'); clic('cr', ret); }
function options(ret) {
  var l = L(), g = function (n, a, v) { return a.map(function (x) { return '<button class="bt c' + (x[0] === v ? ' s' : '') + '" data-n="' + n + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join(''); }, on = [[true, l.actif], [false, l.inactif]];
  var e = ecran('nuit', '<div class="in"><h2>' + l.options + '</h2><div class="ligne"><span>' + l.langue + '</span><div>' + g('l', [['fr', 'Français'], ['en', 'English'], ['ru', 'Русский']], opt.l) + '</div></div><div class="ligne"><label for="vm">' + l.volMus + '</label><input type="range" id="vm" min="0" max="1" step="0.05" value="' + opt.vm + '"></div><div class="ligne"><label for="vs">' + l.volSon + '</label><input type="range" id="vs" min="0" max="1" step="0.05" value="' + opt.vs + '"></div><div class="ligne"><span>' + l.piste + '</span><div>' + g('piste', [[-1, l.auto], [0, 'The Smiling Cage'], [1, 'Gemini Music'], [2, 'Le Sourire obligatoire']], opt.piste) + '</div></div><div class="ligne"><span>' + l.doux + '</span><div>' + g('doux', on, opt.doux) + '</div></div><div class="ligne"><span>' + l.vibre + '</span><div>' + g('vib', on, opt.vib) + '</div></div><p>' + esc(l.clavier) + '</p><button class="bt" id="or">' + l.retour + '</button></div>');
  e.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { var n = b.dataset.n, v = b.dataset.v, y = e.scrollTop; opt[n] = n === 'l' ? v : n === 'piste' ? +v : v === 'true'; if (n === 'piste') musique(W ? W.def.musique : 0); if (n === 'l') langue(); ecrit(); Son.init(); Son.fx('clic'); options(ret); $('ecran').scrollTop = y; }; });
  $('vm').oninput = function () { opt.vm = Son.vm = +this.value; Son.init(); Son.relance(); ecrit(); }; $('vs').oninput = function () { opt.vs = Son.vs = +this.value; if (Son.out) Son.out.gain.value = Son.vs; ecrit(); }; $('vs').onchange = function () { Son.init(); Son.fx('eclat'); }; clic('or', ret);
}
function langue() { var l = L(); document.documentElement.lang = opt.l; document.title = l.titre; [['kSaut', 'b_saut'], ['kElan', 'b_elan'], ['kLampe', 'b_lampe'], ['kFil', 'b_fil'], ['kAct', 'b_act']].forEach(function (a) { $(a[0]).querySelector('span').textContent = l[a[1]]; }); }
function pause() {
  if (etat !== 'jeu') return; etat = 'pause'; Son.mult = 0.35; relache(); $('cmd').classList.add('cache'); var l = L();
  ecran('nuit', '<div class="in"><h2>' + l.pause + '</h2><p>' + l.chapitre + ' ' + (ch + 1) + ' : ' + esc(l.ch[ch]) + '</p><button class="bt r" id="p1">' + l.reprendre + '</button><button class="bt c" id="p2">' + l.recommencer + '</button><button class="bt c" id="p3">' + l.cassettes + '</button><button class="bt c" id="p4">' + l.options + '</button><button class="bt c" id="p5">' + l.quitter + '</button></div>');
  clic('p1', reprendre); clic('p2', function () { reprendre(); W.p.dead = 0.01; }); clic('p3', function () { cassettes(function () { etat = 'jeu'; pause(); }); }); clic('p4', function () { options(function () { etat = 'jeu'; pause(); }); }); clic('p5', function () { voile(titre); });
}
function reprendre() { ferme(); etat = 'jeu'; $('cmd').classList.remove('cache'); Son.mult = 0.85; Son.relance(); boutons(); }

/* ---------- Films, cassettes, ascenseur ---------- */
function film(lignes, im, fin) {
  etat = 'cine'; W = null; jouant(false); var i = -1, t0 = 0, now = 0; Son.mult = 0.55;
  ecran('cine', '<canvas id="fc"></canvas><div class="txt"><p id="fx"></p><button class="bt r" id="fs">' + L().suite + '</button></div>');
  function va() { i++; if (i >= lignes.length) { $('ecran').onclick = null; voile(fin); return; } $('fx').textContent = lignes[i]; t0 = now; }
  toileDans('fc', function (c, w, h, t) { now = t; var n = im[Math.min(Math.max(0, i), im.length - 1)]; dessin.vignette(c, w, h, n, t - t0, { slogan: L().slogan, rebut: opt.l === 'fr' ? 'REBUT' : opt.l === 'ru' ? 'БРАК' : 'REJECT', sourire: sav.sourire, goutte: i >= 3 }); });
  now = performance.now() / 1000; va(); clic('fs', va); $('ecran').onclick = va;
}
function lecture(n) { etat = 'lecture'; relache(); Son.mult = 0.22; var c = L().cass[n]; var e = ecran('', '<div class="pap"><div><small>' + L().trouve + ' ' + (n + 1) + '/5 | ' + c.d + '</small>' + c.l.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '<button class="bt" id="lr">' + L().suite + '</button></div></div>'); var t = performance.now(); e.firstChild.onclick = function () { if (performance.now() - t > 500) reprendre(); }; clic('lr', reprendre); }
function cage(k, reouvre) {
  etat = 'cage'; W = null; jouant(false); Son.mult = 0.5; Son.vitesse(0.94); musique(2); var l = L(), d = l.dial[k], i = 0, zone;
  ecran('dial', '<canvas id="ac"></canvas><div class="txt"><div class="nom">' + l.agrafe + '</div><div id="az"></div></div>'); zone = $('az');
  toileDans('ac', function (c, w, h, t) { var m = Math.min(w, h); c.translate((w - m) / 2, (h - m) / 2); dessin.agrafe(c, m, m, t); });
  function ligne() { if (i < d.length) { zone.innerHTML = '<div class="txt"><p>' + esc(d[i]) + '</p><button class="bt r" id="as">' + l.suite + '</button></div>'; i++; clic('as', ligne); } else if (k === 2) sourire(); else boutique(); }
  function sourire() { zone.innerHTML = '<div class="txt"><button class="bt r" id="s1">' + l.sourireOui + '</button><button class="bt c" id="s2">' + l.sourireNon + '</button></div>'; function f(v) { sav.sourire = v; ecrit(); zone.innerHTML = '<div class="txt"><p>' + esc(v ? l.sourireA : l.sourireR) + '</p><button class="bt" id="s3">' + l.suite + '</button></div>'; clic('s3', boutique); } clic('s1', function () { f(true); }); clic('s2', function () { f(false); }); }
  function boutique() {
    zone.innerHTML = '<div class="txt"><p><b>' + sav.or + '</b> ' + l.or + '</p><div class="liste">' + l.boutique.map(function (a, n) { var deja = a[0] === 'indice' ? (sav.indice === k + 1 || sav.cass[k + 1]) : sav.achats[a[0]]; return '<div class="art"><span><b>' + esc(a[1]) + '</b><small>' + esc(a[2]) + '</small></span><button class="bt" id="b' + n + '"' + (deja || sav.or < a[3] ? ' disabled' : '') + '>' + (deja ? l.achete : a[3]) + '</button></div>'; }).join('') + '</div><button class="bt r" id="bf">' + l.descendre + '</button></div>';
    l.boutique.forEach(function (a, n) { clic('b' + n, function () { if (sav.or < a[3]) return; sav.or -= a[3]; sav.n++; if (a[0] === 'indice') sav.indice = k + 1; else sav.achats[a[0]] = 1; ecrit(); Son.fx('achat'); boutique(); }); });
    clic('bf', function () { voile(function () { lance(k + 1); }); });
  }
  if (reouvre && !(k === 2 && sav.sourire === null)) boutique(); else ligne();
}

/* ---------- Partie ---------- */
function lance(k, mi) {
  ch = k; ferme(); etat = 'jeu'; var def = NIVEAUX[k], i;
  W = new Monde(def, { ab: def.ab, quiet: sav.achats.quiet, souffle: sav.achats.souffle, doux: opt.doux, hp: (sav.achats.hp ? 1 : 0) + (sav.sourire ? 2 : 0) + (opt.doux ? 2 : 0) }); W.tri();
  var pris = sav.pris[k] || {}; W.ents.forEach(function (e, n) { e.i = n; if ((e.k === 'eclat' && pris[n]) || (e.k === 'cassette' && sav.cass[e.n - 1])) e.pris = true; });
  if (W.boss) W.boss.cad = 1 + 0.06 * sav.n;
  if (mi) { (mi.v || []).forEach(function (n) { var e = W.ents[n]; if (!e) return; if (e.k === 'don') { e.pris = true; W.ab[e.ab] = true; } else { e.done = true; e.on = true; e.p = 1; W.ouvre(e.opens); } }); W.ents.forEach(function (e) { if (e.k === 'veilleuse' && e.n === mi.cp) { W.cp = e.n; W.spawn = { x: e.x - 10, y: e.y - PHY.h }; } if (e.k === 'grille' && e.ouv) e.o = 1; if (e.k === 'note' && mi.cp >= 0 && e.x < W.spawn.x && ch !== 2) e.lu = true; }); W.p = W.neuf(); }
  jouant(true); dessin.prepare(W); file = []; $('msg').classList.remove('on'); boutons(); hud(true); Son.vitesse(1); Son.mult = 0.85; musique(def.musique);
  $('carton').querySelector('small').textContent = L().chapitre + ' ' + (k + 1); $('carton').querySelector('b').textContent = L().ch[k]; $('carton').classList.add('on'); cartT = 2; if (!mi) memo(); ecrit();
}
function memo() { sav.mi = { ch: ch, cp: W.cp, v: W.ents.filter(function (e) { return (e.done && (e.k === 'vanne' || e.k === 'tableau') && !e.boss) || (e.k === 'don' && e.pris); }).map(function (e) { return e.i; }) }; ecrit(); }
function message(s, type) { file.push([s, type]); if (msgT <= 0) suivant(); }
function suivant() { var m = file.shift(), e = $('msg'); if (!m) { e.classList.remove('on'); return; } e.textContent = m[0]; e.className = m[1] + ' on'; msgT = 2.4 + m[0].length * 0.05; if (m[1] === 'I') Son.fx('interphone'); }
function boutons() { if (!W) return; $('kElan').classList.toggle('cache', !W.ab.elan); $('kLampe').classList.toggle('cache', !W.ab.lampe); $('kFil').classList.toggle('cache', !W.ab.fil); }
var hudm = '';
function hud(force) {
  var p = W.p, nv = W.valves.filter(function (v) { return v.done; }).length, s = p.hp + '/' + W.maxHp + '/' + nv + '/' + sav.or;
  if (force || s !== hudm) { hudm = s; var h = ''; for (var i = 0; i < W.maxHp; i++) h += '<svg viewBox="0 0 20 26"><path d="M10 1.5c5 0 8 8 8 13.500a8 9 0 0 1-16 0C2 9.500 5 1.500 10 1.500z" fill="' + (i < p.hp ? '#fff8ee' : '#170f1f90') + '" stroke="#170f1f" stroke-width="2.200"/>' + (i < p.hp ? '<path d="M6 9c1-2 2-3.500 3-4" stroke="#d9cfd6" stroke-width="2" fill="none"/>' : '<path d="M3 13l4-3 3 5 4-5 3 3" stroke="#fff3dc90" stroke-width="1.800" fill="none"/>') + '</svg>'; $('vie').innerHTML = h;
    $('nVannes').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="' + (nv === W.valves.length ? '#7be6a0' : '#ff8a76') + '" stroke-width="3"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16"/></svg>' + nv + '/' + W.valves.length; $('nOr').innerHTML = '<svg viewBox="0 0 24 24"><path d="M10 2l9 7-4 13-10-8z" fill="#ffd25a" stroke="#170f1f" stroke-width="2"/></svg>' + sav.or; }
  $('souffle').style.width = Math.round(p.st / W.maxSt * 100) + '%'; $('souffle').parentNode.classList.toggle('vide', p.wind > 0);
  var b = $('bruit').children, n = W.bruit < 20 ? 0 : W.bruit < 100 ? 1 : W.bruit < 170 ? 2 : W.bruit < 250 ? 3 : 4; for (i = 0; i < 4; i++) b[i].classList.toggle('on', i < n);
  $('kLampe').querySelector('em').style.setProperty('--r', clamp(W.lampCd / PHY.lampCd, 0, 1) * 100 + '%');
  var pr = W.pres, l = L(); $('kAct').classList.toggle('cache', !pr); if (pr) { var tx = pr.k === 'vanne' ? l.b_act : l.b_lire; if ($('kAct').lastChild.textContent !== tx) $('kAct').lastChild.textContent = tx; }
  $('ordre').classList.toggle('on', !!(W.boss && W.boss.s === 'regard'));
}
function evenements() {
  var ev = W.ev, l = L(), p = W.p; W.ev = [];
  for (var i = 0; i < ev.length; i++) {
    var n = ev[i][0], d = ev[i][1], px = p.x + 10, py = p.y + 27;
    switch (n) {
      case 'pas': dessin.pied = dessin.pied ? 0 : Math.PI; Son.fx('pas', d); if (d) { dessin.part(px, py, 1, { c: '#fff3dc', v: 30, r: 3, d: 0.3, g: 0 }); dessin.onde(px, py, 26); } break;
      case 'saut': dessin.sq = -0.2; Son.fx('saut'); dessin.part(px, py, 5, { c: '#fff3dc', v: 60, d: 0.3 }); break;
      case 'pose': dessin.sq = 0.28; Son.fx('pose', d); dessin.part(px, py, 7, { c: '#fff3dc', v: 90, d: 0.35, vy: -20 }); if (d > 560) { dessin.onde(px, py, 120); dessin.sec = 3; } break;
      case 'mur': Son.fx('mur'); dessin.part(px - p.dir * 10, py - 12, 6, { c: '#fff3dc', v: 70, d: 0.3 }); break;
      case 'eclat': sav.or++; (sav.pris[ch] = sav.pris[ch] || {})[d.i] = 1; Son.fx('eclat'); dessin.part(d.x, d.y, 9, { c: '#ffd25a', v: 110, d: 0.5 }); break;
      case 'cassette': sav.cass[d.n - 1] = 1; Son.fx('cassette'); vibre(30); ecrit(); lecture(d.n - 1); break;
      case 'don': Son.fx('don'); vibre([20, 40, 20]); dessin.part(d.x, d.y, 24, { c: '#fff3b0', v: 170, d: 0.8, g: 100 }); boutons(); memo(); break;
      case 'veilleuse': Son.fx('veilleuse'); memo(); break;
      case 'vanne': Son.fx('vanne'); vibre(60); dessin.sec = 4; dessin.part(d.x, d.y - 40, 16, { c: '#7be6a0', v: 130 }); if (!d.boss) memo(); break;
      case 'note': var m = l.notes[d.cle].split('|'); message(m[1], m[0]); break;
      case 'mal': Son.fx('mal'); vibre(80); dessin.sec = 6; dessin.part(px, py - 14, 12, { c: '#fffaf0', v: 170, r: 4 }); break;
      case 'mort': Son.fx('mort'); vibre([60, 40, 120]); dessin.sec = 9; dessin.part(px, py - 14, 34, { c: '#fffaf0', v: 260, r: 6, d: 0.9 }); dessin.part(px, py - 14, 12, { c: '#170f1f', v: 180, r: 5, d: 0.9 }); Son.vitesse(1); break;
      case 'reprend': dessin.cam.x = clamp(W.p.x - dessin.vw / 2, 0, Math.max(0, W.w * T - dessin.vw)); dessin.cam.y = W.p.y - dessin.vh * 0.56; break;
      case 'casse': Son.fx('casse'); dessin.part(d.x + d.w / 2, d.y + 6, 14, { c: '#b9aca0', v: 90, r: 5 }); break;
      case 'choc': Son.fx('choc'); dessin.sec = 5; dessin.part(d.x + 23, d.y + 38, 14, { c: '#9fc4cf', v: 170, r: 4 }); break;
      case 'dent': Son.fx('dent'); dessin.part(d.x + 9, W.boss.sol * T - 4, 7, { c: '#fffaf0', v: 130, r: 4, d: 0.4 }); break;
      case 'chasse': Son.fx('chasse'); message(l.chasse, 'A'); vibre([80, 60, 80, 60, 160]); Son.mult = 1; Son.vitesse(1.06); break;
      case 'chasseFin': Son.vitesse(1); Son.mult = 0.6; dessin.sec = 8; Son.fx('choc'); break;
      case 'boss': message(l.bossDit[0], 'I'); Son.fx('gronde'); Son.mult = 1; break;
      case 'fele': Son.fx('fele'); dessin.sec = 9; vibre(150); if (d < 3) message(l.bossDit[d], 'I'); dessin.part(W.boss.x, W.boss.y + 20, 30, { c: '#fffaf0', v: 300, r: 6, d: 1 }); break;
      case 'bossFini': Son.mult = 0.12; message(l.choix, 'N'); break;
      case 'regard': Son.fx('regard'); $('ordre').textContent = l.bouge; vibre(40); break;
      case 'tableau': Son.fx('tableau', d.sym); break; case 'enigmeOk': Son.fx(n); memo(); break;
      case 'sortie': fin(0); return;
      case 'pupitre': if (!sav.cass.every(Boolean)) { message(l.bandeNon, 'N'); Son.fx('refus'); } else if (sav.sourire) { message(l.bandeSourire, 'N'); Son.fx('refus'); } else { fin(1); return; } break;
      case 'fini': Son.fx('fini'); sav.ch = Math.max(sav.ch, ch + 1); sav.mi = null; ecrit(); message(l.sauve, 'T'); etat = 'sort'; relache(); (function (k) { setTimeout(function () { voile(function () { cage(k); }); }, 1100); })(ch); return;
      default: Son.fx(n, d);
    }
  }
}
function fin(v) {
  etat = 'sort'; relache(); sav.fins[v] = 1; sav.ch = 5; sav.mi = null; ecrit(); var l = L();
  voile(function () { musique(v ? 1 : 2); film(v ? l.finB : l.finA, v ? ['cassettes', 'masque', 'pluie', 'agrafe', 'larme', 'larme'] : ['porte', 'aube', 'aube', 'aube'], function () { etat = 'cine'; ecran('nuit', '<div class="in"><h2>' + l[v ? 'finBt' : 'finAt'] + '</h2><p>' + esc(sav.fins[1] ? l.finMerci : l.finAide) + '</p><button class="bt r" id="fm">' + l.quitter + '</button></div>'); clic('fm', titre); }); if (v) Son.vitesse(0.92); });
}

/* ---------- Commandes ---------- */
function relache() { tac.x = tac.y = 0; tac.saut = tac.act = false; clav = {}; $('stick').style.transform = ''; document.querySelectorAll('.k.on').forEach(function (b) { b.classList.remove('on'); }); }
function entree() {
  var x = (clav.ArrowRight || clav.KeyD ? 1 : 0) - (clav.ArrowLeft || clav.KeyA || clav.KeyQ ? 1 : 0); if (x && (clav.ShiftLeft || clav.ShiftRight)) x *= 0.5; if (!x) x = tac.x;
  return { x: x, bas: tac.y > 0.6 || clav.ArrowDown || clav.KeyS, saut: tac.saut || clav.Space || clav.ArrowUp || clav.KeyW, act: tac.act || clav.KeyE || clav.Enter, sautP: false, elanP: false, lampeP: false, filP: false, actP: false };
}
function commandes() {
  var z = $('zone'), base = $('base'), st = $('stick'), id = null, cx = 0, cy = 0, R = 46;
  z.addEventListener('pointerdown', function (e) { if (id !== null) return; id = e.pointerId; try { z.setPointerCapture(id); } catch (x) { } var r = base.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; if (Math.abs(e.clientX - cx) > 75 || Math.abs(e.clientY - cy) > 75) { cx = e.clientX; cy = e.clientY; var q = z.getBoundingClientRect(); base.style.left = (cx - q.left - 60) + 'px'; base.style.top = (cy - q.top - 60) + 'px'; base.style.bottom = 'auto'; } bouge(e); e.preventDefault(); });
  function bouge(e) { if (e.pointerId !== id) return; var dx = clamp((e.clientX - cx) / R, -1, 1), dy = clamp((e.clientY - cy) / R, -1, 1); tac.x = dx; tac.y = dy; st.style.transform = 'translate(' + dx * 36 + 'px,' + dy * 36 + 'px)'; }
  z.addEventListener('pointermove', bouge); function fin(e) { if (e.pointerId !== id) return; id = null; tac.x = tac.y = 0; st.style.transform = ''; base.style.left = base.style.top = base.style.bottom = ''; } z.addEventListener('pointerup', fin); z.addEventListener('pointercancel', fin);
  [['kSaut', 'saut'], ['kElan', 'elan'], ['kLampe', 'lampe'], ['kFil', 'fil'], ['kAct', 'act']].forEach(function (a) { var b = $(a[0]); b.addEventListener('pointerdown', function (e) { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { } front[a[1]] = 1; if (a[1] in tac) tac[a[1]] = true; b.classList.add('on'); Son.init(); }); var f = function () { if (a[1] in tac) tac[a[1]] = false; b.classList.remove('on'); }; b.addEventListener('pointerup', f); b.addEventListener('pointercancel', f); b.addEventListener('contextmenu', function (e) { e.preventDefault(); }); });
  var M2 = { Space: 'saut', ArrowUp: 'saut', KeyW: 'saut', KeyC: 'elan', KeyX: 'lampe', KeyV: 'fil', KeyE: 'act', Enter: 'act' };
  addEventListener('keydown', function (e) { if (e.code === 'Escape' || e.code === 'KeyP') { if (etat === 'jeu') pause(); else if (etat === 'pause') reprendre(); return; } if (etat !== 'jeu') return; if (!e.repeat) { clav[e.code] = true; if (M2[e.code]) front[M2[e.code]] = 1; Son.init(); } if (/Arrow|Space|Enter/.test(e.code)) e.preventDefault(); });
  addEventListener('keyup', function (e) { clav[e.code] = false; }); addEventListener('blur', relache);
  $('bPause').onclick = pause; addEventListener('pointerdown', function () { Son.init(); Son.relance(); }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (etat === 'jeu') pause(); Son.stop(); } else { Son.init(); Son.relance(); } });
  addEventListener('resize', mesure); addEventListener('contextmenu', function (e) { e.preventDefault(); });
}
window.retourAndroid = function () { if (etat === 'jeu') { pause(); return true; } if (etat === 'pause') { reprendre(); return true; } if (etat === 'lecture') { reprendre(); return true; } if (etat === 'titre') { if ($('t5')) return false; titre(); return true; } return true; };
window.pauseAndroid = function () { if (etat === 'jeu') pause(); Son.stop(); };
window.repriseAndroid = function () { Son.init(); Son.relance(); };
function mesure() { var j = $('jeu'); if (j.clientWidth && j.clientHeight && dessin) dessin.taille(j.clientWidth, j.clientHeight); }

/* ---------- Boucle ---------- */
var PAS = 1 / 120, lentN = 0, lentT = 0;
/* Baisse la définition si l'appareil ne tient pas 45 images par seconde */
function fluide(dt) { if (dt > 0.2) return; lentN++; lentT += dt; if (lentN < 90) return; if (lentT / lentN > 1 / 45 && (dessin.q || 1) > 0.5) { dessin.q = (dessin.q || 1) * 0.8; mesure(); } lentN = lentT = 0; }
function boucle(ms) {
  requestAnimationFrame(boucle); var t = ms / 1000, dt = Math.min(0.05, t - last || 0); if (W && etat === 'jeu') fluide(t - last); last = t; Son.tic(dt); if (anim) anim(t);
  if (!W) return;
  if (etat === 'jeu' || etat === 'sort') {
    acc += dt; var inp = entree(), un = true;
    while (acc >= PAS) { acc -= PAS; if (un) { inp.sautP = front.saut; inp.elanP = front.elan; inp.lampeP = front.lampe; inp.filP = front.fil; inp.actP = front.act; front = { saut: 0, elan: 0, lampe: 0, fil: 0, act: 0 }; un = false; } else inp.sautP = inp.elanP = inp.lampeP = inp.filP = inp.actP = 0; W.pas(PAS, inp); }
    if (W.ev.length) evenements(); if (!W) return;
    if (msgT > 0) { msgT -= dt; if (msgT <= 0) suivant(); } if (cartT > 0) { cartT -= dt; if (cartT <= 0) $('carton').classList.remove('on'); }
    grel -= dt; if (grel <= 0) { var pr = 1e9, r = false; W.ents.forEach(function (e) { if (e.k === 'culbute' && e.st <= 0) { var d = Math.abs(e.x - W.p.x) + Math.abs(e.y - W.p.y); if (d < pr) { pr = d; r = e.s === 'charge'; } } }); if (pr < 480) Son.fx('grelot', 0.12 * (1 - pr / 520)); grel = r ? 0.13 : 0.62; }
    if (W.boss && etat === 'jeu') Son.mult = W.boss.s === 'regard' ? 0.1 : W.boss.s === 'fini' ? 0.12 : W.boss.s === 'dort' ? 0.6 : 1;
    if (W) hud();
  } else dt = 0;
  dessin.vise = W.ab.fil ? W.crochet() : null; dessin.image(W, dt, { sourire: sav.sourire, achats: Math.min(6, sav.n) });
  if (sav.indice === ch) { var c = W.ents.find(function (e) { return e.k === 'cassette' && !e.pris; }); if (c) dessin.fleche(W, c); }
}
D.fleche = function (W, e) { var c = this.c, p = W.p, a = Math.atan2(e.y - p.y - 14, e.x - p.x - 10); c.save(); c.translate(p.x + 10 - this.cam.x + Math.cos(a) * 52, p.y + 10 - this.cam.y + Math.sin(a) * 52); c.rotate(a); c.fillStyle = '#78dcff'; c.strokeStyle = ENCRE; c.lineWidth = 2; trait(c, [12, 0, -7, -8, -3, 0, -7, 8]); c.closePath(); c.fill(); c.stroke(); c.restore(); };
lit(); Son.vm = opt.vm; Son.vs = opt.vs; dessin = new Dessin($('cv')); commandes(); langue(); mesure(); titre();
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('20px Oi'), document.fonts.load('700 20px Andika')]).catch(function () { });
requestAnimationFrame(boucle);
