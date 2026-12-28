/* Moteur du jeu : physique, objets, Fêlés. Aucun accès au DOM (testable sous Node). */
var T = 32;
var PHY = {
  w: 20, h: 28, run: 205, walk: 92, acc: 1700, airAcc: 1250, fric: 2100, g: 1500, gUp: 1350,
  jump: 545, maxFall: 640, coyote: 0.1, buffer: 0.13, slide: 42, wjx: 225, wjy: 510, wjLock: 0.12,
  grimpe: 440, prise: 6, coutMur: 9, ailes: 3, aile: 235, rebord: 310,
  dashV: 480, dashT: 0.17, dashCd: 0.35, hookV: 600, hookR: 215, hookUp: 430, hookOut: 215,
  lampR: 230, lampCd: 3.2, uvT: 6, stun: 2.5
};
/* Bonus temporaires : durée en secondes */
var BONUS = { bouclier: 15, ailes: 10, aimant: 12, ouate: 12, temps: 8 };
var VIDE = 0, DUR = 1, PLANCHE = 2, CHAGRIN = 3, TESSON = 4;

function hit(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function toward(v, c, d) { return v < c ? Math.min(v + d, c) : Math.max(v - d, c); }

function Monde(def, opt) {
  opt = opt || {};
  this.def = def; this.opt = opt;
  this.w = def.w; this.h = def.h; this.g = def.g;
  this.t = 0; this.ev = []; this.fx = [];
  this.maxHp = 3 + (opt.hp || 0);
  this.quiet = opt.quiet ? 0.6 : 1;
  this.maxSt = opt.souffle ? 150 : 100;
  this.ab = { mur: false, lampe: false, elan: false, fil: false };
  for (var k in (opt.ab || {})) if (opt.ab[k]) this.ab[k] = true;
  this.ents = def.ents.map(function (e) { return Object.assign({}, e); });
  this.valves = this.ents.filter(function (e) { return e.k === 'vanne'; });
  this.cp = -1; this.spawn = { x: def.start[0] * T, y: def.start[1] * T - PHY.h };
  this.shards = 0; this.bruit = 0; this.nx = 0; this.ny = 0; this.nr = 0;
  this.lampCd = 0; this.lampT = 0; this.chase = null; this.over = false; this.dark = 0;
  this.boss = null; this.ordre = []; this.bon = { bouclier: 0, ailes: 0, aimant: 0, ouate: 0, temps: 0 };
  for (var i = 0; i < this.ents.length; i++) this.init(this.ents[i]);
  this.p = this.neuf();
}
var M = Monde.prototype;

M.neuf = function () {
  return { x: this.spawn.x, y: this.spawn.y, w: PHY.w, h: PHY.h, vx: 0, vy: 0, dir: 1, sol: false, mur: 0,
    coy: 0, buf: 0, lock: 0, dash: 0, dcd: 0, canDash: true, dx: 1, hook: null, hookDone: null, hookT: 0, st: this.maxSt, wind: 0,
    hp: this.maxHp, inv: 0, sx: this.spawn.x, sy: this.spawn.y, ride: null, act: null, step: 0, fallV: 0, held: false, dead: 0, drop: 0, still: 0,
    ailes: PHY.ailes, bat: 0, murT: 0, cote: 0, grip: 0, gripT: 0 };
};
M.init = function (e) {
  if (e.k === 'mobile') { e.x0 = e.x; e.y0 = e.y; e.h = 12; e.px = 0; e.py = 0; this.bouge(e); }
  if (e.k === 'dentier') { e.x0 = e.x; e.w = 26; e.h = 18; e.d = e.d || 1; e.st = 0; }
  if (e.k === 'pendule') { e.bx = e.x; e.by = e.y + e.l; }
  if (e.k === 'presse') { e.d = 0; e.ht = 34; }
  if (e.k === 'ballon' || e.k === 'ressort') e.tt = 0;
  if (e.k === 'patient') { e.p = e.p || 0; e.done = e.done || false; }
  if (e.k === 'dalle') { e.h = 12; e.s = 0; e.tt = 0; }
  if (e.k === 'uv') { e.h = 10; e.tt = 0; }
  if (e.k === 'grille') e.o = e.o || 0;
  if (e.k === 'culbute') { e.x0 = e.x; e.y0 = e.y; e.w = 40; e.h = 50; e.d = 1; e.s = 'ronde'; e.st = 0; e.tt = 0; e.vx = 0; e.a = 0; }
  if (e.k === 'pampille') { e.x0 = e.x; e.y0 = e.y; e.w = 46; e.h = 40; e.s = 'guet'; e.st = 0; e.tt = 0; e.vu = 0; }
  if (e.k === 'boss') { this.boss = e; e.s = 'dort'; e.tt = 0; e.n = 0; e.ph = 0; e.oeil = 0; e.objs = []; e.regard = 0; e.libre = false; }
  if (e.k === 'vanne') { e.p = e.p || 0; e.done = e.done || false; }
};
/* Plateforme : va-et-vient, cercle (ray) ou ligne sans retour (lin) */
M.bouge = function (e) {
  var u = this.t / e.per + (e.ph || 0), nx, ny, a;
  if (e.ray) { a = u * Math.PI * 2; nx = e.x0 + Math.cos(a) * e.ray; ny = e.y0 + Math.sin(a) * e.ray; }
  else { a = e.lin ? u - Math.floor(u) : (1 - Math.cos(u * Math.PI * 2)) / 2; nx = e.x0 + e.dx * a; ny = e.y0 + e.dy * a; }
  e.px = nx - e.x; e.py = ny - e.y; if (Math.abs(e.px) > 200 || Math.abs(e.py) > 200) e.px = e.py = 0; e.x = nx; e.y = ny;
};
M.say = function (t, d) { this.ev.push([t, d]); };
M.tile = function (cx, cy) {
  if (cx < 0 || cx >= this.w) return DUR;
  if (cy < 0) return VIDE;
  if (cy >= this.h) return CHAGRIN;
  return this.g[cy * this.w + cx];
};
M.noise = function (x, y, r) {
  if (this.bon.ouate > 0) return;
  r *= this.quiet; this.nx = x; this.ny = y; this.nr = r; this.bruit = Math.max(this.bruit, r);
  for (var i = 0; i < this.ents.length; i++) {
    var e = this.ents[i];
    if (e.k !== 'culbute' || e.st > 0) continue;
    if (Math.abs(e.x + e.w / 2 - x) < r && Math.abs(e.y + e.h / 2 - y) < 150) {
      if (e.s !== 'charge') { e.s = 'alerte'; e.tt = 0.45; this.say('alerte', e); }
      e.cx = x;
    }
  }
};
M.solide = function (e) { return (e.k === 'grille' && e.o < 0.9); };
M.plat = function (e) {
  return e.k === 'mobile' || (e.k === 'dalle' && e.s < 2) || (e.k === 'uv' && (e.tt > 0 || this.opt.uvOn));
};

/* ---- Déplacement avec collisions ---- */
M.moveX = function (p, d) {
  p.x += d; p.mur = 0;
  var y0 = Math.floor(p.y / T), y1 = Math.floor((p.y + p.h - 0.01) / T), cx, y;
  if (d > 0) {
    cx = Math.floor((p.x + p.w - 0.01) / T);
    for (y = y0; y <= y1; y++) if (this.tile(cx, y) === DUR) { p.x = cx * T - p.w; p.vx = 0; p.mur = 1; break; }
  } else if (d < 0) {
    cx = Math.floor(p.x / T);
    for (y = y0; y <= y1; y++) if (this.tile(cx, y) === DUR) { p.x = (cx + 1) * T; p.vx = 0; p.mur = -1; break; }
  }
  for (var i = 0; i < this.grilles.length; i++) {
    var e = this.grilles[i];
    if (this.solide(e) && hit(p, e)) { if (d > 0) { p.x = e.x - p.w; } else { p.x = e.x + e.w; } p.vx = 0; }
  }
};
M.moveY = function (p, d) {
  var bas = p.y + p.h; p.y += d; p.sol = false; p.ride = null;
  var x0 = Math.floor(p.x / T), x1 = Math.floor((p.x + p.w - 0.01) / T), cy, x, i, e;
  if (d >= 0) {
    cy = Math.floor((p.y + p.h) / T);
    for (x = x0; x <= x1; x++) {
      var t = this.tile(x, cy);
      if (t === DUR || (t === PLANCHE && bas <= cy * T + 0.5 && p.drop <= 0)) { p.y = cy * T - p.h; p.sol = true; break; }
    }
    for (i = 0; i < this.plats.length; i++) {
      e = this.plats[i];
      if (!this.plat(e) || p.drop > 0) continue;
      if (p.x + p.w > e.x && p.x < e.x + e.w && bas <= e.y - Math.min(0, e.py || 0) + Math.abs(e.py || 0) + 1.5 && p.y + p.h >= e.y - 0.5) {
        p.y = e.y - p.h; p.sol = true; p.ride = e;
      }
    }
    if (p.sol) { p.fallV = p.vy; p.vy = 0; }
  } else {
    cy = Math.floor(p.y / T);
    for (x = x0; x <= x1; x++) if (this.tile(x, cy) === DUR) {
      /* aide au bord : glisse de côté si le coin accroche à peine */
      var l = (x + 1) * T - p.x, r = p.x + p.w - x * T;
      if (l < 9 && this.tile(x + 1, cy) !== DUR) { p.x = (x + 1) * T; continue; }
      if (r < 9 && this.tile(x - 1, cy) !== DUR) { p.x = x * T - p.w; continue; }
      p.y = (cy + 1) * T; p.vy = 0; break;
    }
    for (i = 0; i < this.grilles.length; i++) { e = this.grilles[i]; if (this.solide(e) && hit(p, e)) { p.y = e.y + e.h; p.vy = 0; } }
  }
};
M.contactMur = function (p) {
  var y0 = Math.floor((p.y + 5) / T), y1 = Math.floor((p.y + p.h - 5) / T), y;
  for (y = y0; y <= y1; y++) if (this.tile(Math.floor((p.x + p.w + PHY.prise) / T), y) === DUR) return 1;
  for (y = y0; y <= y1; y++) if (this.tile(Math.floor((p.x - PHY.prise) / T), y) === DUR) return -1;
  return 0;
};
/* Rebord à portée : les pattes touchent encore le mur, la tête est déjà au-dessus */
M.rebord = function (p, c) {
  var x = Math.floor((c > 0 ? p.x + p.w + 4 : p.x - 4) / T), cy = Math.floor((p.y + p.h - 2) / T);
  return this.tile(x, cy) === DUR && this.tile(x, cy - 1) !== DUR && p.y + p.h - cy * T < 24;
};
M.presSol = function (p) {
  if (p.vy <= 0) return false;
  var cy = Math.floor((p.y + p.h + p.vy * PHY.buffer) / T);
  for (var x = Math.floor(p.x / T); x <= Math.floor((p.x + p.w - 0.01) / T); x++) { var t = this.tile(x, cy); if (t === DUR || t === PLANCHE) return true; }
  return false;
};

/* ---- Gotchi ----  inp : {x:-1..1, saut, sautP, elanP, lampeP, filP, act, bas} */
M.joueur = function (dt, inp) {
  var p = this.p, ax = Math.abs(inp.x) < 0.22 ? 0 : inp.x, i, e;
  p.coy -= dt; p.buf -= dt; p.lock -= dt; p.dcd -= dt; p.inv -= dt; p.wind -= dt; p.drop -= dt; p.hookT -= dt; p.bat -= dt; p.murT -= dt; p.gripT -= dt;
  if (inp.sautP) p.buf = PHY.buffer;
  var court = Math.abs(ax) > 0.62 && p.wind <= 0, vmax = court ? PHY.run : PHY.walk, dir = ax > 0 ? 1 : ax < 0 ? -1 : 0;
  if (p.act) { dir = 0; ax = 0; }

  if (p.ride && p.ride.k === 'mobile') { this.moveX(p, p.ride.px); p.y += p.ride.py; }

  /* Fil de marionnette */
  if (inp.filP && this.ab.fil && !p.hook && p.hookT <= 0) {
    e = this.crochet();
    if (e) { p.hook = e; p.dash = 0; p.hookT = 1; this.say('fil', e); this.noise(p.x, p.y, 90); }
  }
  if (p.hook) {
    e = p.hook;
    var hx = e.x - (p.x + p.w / 2), hy = e.y - (p.y + p.h / 2), d = Math.sqrt(hx * hx + hy * hy);
    if (d < 20 || p.hookT <= 0) {
      p.hook = null; p.hookDone = e; p.hookT = 0.12; p.canDash = true; p.ailes = PHY.ailes;
      p.vy = -PHY.hookUp; p.vx = (dir || (hx > 0 ? 1 : hx < 0 ? -1 : p.dir)) * PHY.hookOut;
    } else {
      p.vx = hx / d * PHY.hookV; p.vy = hy / d * PHY.hookV;
      var ox = p.x, oy = p.y;
      this.moveX(p, p.vx * dt); this.moveY(p, p.vy * dt); p.sol = false;
      if (Math.abs(p.x - ox) + Math.abs(p.y - oy) < 0.5) { p.hook = null; p.hookT = 0.12; p.vy = -PHY.hookUp * 0.7; }
    }
    if (dir) p.dir = dir;
    p.fallV = 0; return;
  }

  /* Élan */
  if (inp.elanP && this.ab.elan && p.dash <= 0 && p.dcd <= 0 && p.canDash && (p.st >= 18 || this.chase)) {
    p.dash = PHY.dashT; p.dcd = PHY.dashCd; p.canDash = false; p.dx = dir || p.dir; p.dir = p.dx; p.st -= this.chase ? 0 : 18;
    this.say('elan'); this.noise(p.x, p.y, 150);
  }
  if (p.dash > 0) {
    p.dash -= dt; p.vx = p.dx * PHY.dashV; p.vy = 0;
    this.moveX(p, p.vx * dt);
    if (p.dash <= 0) p.vx = p.dx * PHY.run;
    if (inp.sautP && p.sol) { p.dash = 0; } else { this.moveY(p, 0.5); if (!p.sol) p.y -= 0.5; if (p.sol) p.canDash = true; return; }
  }

  /* Course */
  if (p.lock <= 0) {
    if (dir) { p.vx = toward(p.vx, dir * vmax, (p.sol ? PHY.acc : PHY.airAcc) * dt); p.dir = dir; }
    else p.vx = toward(p.vx, 0, (p.sol ? PHY.fric : PHY.airAcc * 0.7) * dt);
  }
  /* Souffle */
  if (this.chase) p.st = this.maxSt;
  else if (p.sol && dir && court) { p.st -= 11 * dt; if (p.st <= 0) { p.st = 0; p.wind = 1.1; this.say('essouffle'); } }
  else if (p.sol) p.st = Math.min(this.maxSt, p.st + (dir ? 24 : 45) * dt);

  /* Sauts */
  var wall = !p.sol && this.ab.mur ? this.contactMur(p) : 0;
  if (p.sol) { p.coy = PHY.coyote; p.canDash = true; p.hookDone = null; p.ailes = PHY.ailes; p.gripT = 0; }
  if (wall) { p.murT = 0.12; p.cote = wall; }
  if (p.buf > 0) {
    if (inp.bas && p.sol && this.surPlanche(p)) { p.drop = 0.16; p.buf = 0; p.sol = false; p.y += 2; }
    else if (p.coy > 0) { p.vy = -PHY.jump; p.coy = 0; p.buf = 0; p.sol = false; p.held = true; p.y -= 1; this.say('saut'); this.noise(p.x, p.y, 70); }
    else if (p.murT > 0 && !p.sol && (this.chase || p.st >= PHY.coutMur)) {
      var c = p.cote;
      if (dir === -c) { /* on pousse à l'opposé : bond vers l'autre côté */
        p.vy = -PHY.wjy; p.vx = -c * PHY.wjx; p.lock = PHY.wjLock; p.dir = -c; p.gripT = 0; p.buf = 0; p.murT = 0; this.prise(p);
      } else if (p.vy > -230) { /* sinon : on grimpe le long du même mur */
        this.moveX(p, c * PHY.prise); p.vx = 0; p.vy = -PHY.grimpe; p.dir = p.grip = c; p.gripT = 0.6; p.buf = 0; this.prise(p);
      }
    }
    else if ((p.ailes > 0 || this.bon.ailes > 0) && !p.sol && p.murT <= 0 && !this.presSol(p)) { /* battement d'ailes */
      if (this.bon.ailes <= 0) p.ailes--; p.vy = Math.min(p.vy - 40, -PHY.aile); p.bat = 0.3; p.buf = 0; p.held = false; p.fallV = 0; this.say('aile', p.ailes); this.noise(p.x, p.y, 60);
    }
  }
  if (!inp.saut) { if (p.held && p.vy < -160) p.vy *= 0.45; p.held = false; }
  p.vy = Math.min(p.vy + (p.vy < 0 ? PHY.gUp : PHY.g) * dt, PHY.maxFall);
  p.slide = false;
  if (wall && dir !== -wall && !inp.bas && p.vy > 0) { var gl = p.st < PHY.coutMur && !this.chase ? 190 : PHY.slide; if (p.vy > gl) p.vy = gl; p.slide = true; p.dir = wall; }
  /* Aide au rebord : Gotchi se hisse seul en haut du mur */
  var versMur = p.gripT > 0 && dir !== -p.grip ? p.grip : dir;
  if (versMur && !p.sol && p.vy > -120 && p.lock <= 0 && this.rebord(p, versMur)) { p.vy = -PHY.rebord; p.grip = versMur; p.gripT = 0.35; }
  if (p.gripT > 0 && !dir && !this.contactMur(p)) { p.vx = p.grip * 125; p.gripT -= dt * 2; }

  this.moveX(p, p.vx * dt);
  var air = !p.sol;
  this.moveY(p, p.vy * dt);
  if (p.sol && air && p.fallV > 330) { this.say('pose', p.fallV); this.noise(p.x, p.y + 20, p.fallV > 560 ? 300 : 150); }

  /* Pas */
  if (p.sol && Math.abs(p.vx) > 20) {
    p.step += Math.abs(p.vx) * dt;
    if (p.step > 46) { p.step = 0; this.say('pas', court); if (court) this.noise(p.x, p.y + 20, 215); }
  }
  /* Dernier sol sûr */
  if (p.sol && !p.ride) {
    var cy = Math.floor((p.y + p.h + 2) / T), a = this.tile(Math.floor((p.x - 10) / T), cy), b = this.tile(Math.floor((p.x + p.w + 10) / T), cy);
    if ((a === DUR || a === PLANCHE) && (b === DUR || b === PLANCHE)) { p.sx = p.x; p.sy = p.y; }
  }
};
M.prise = function (p) { p.held = false; p.canDash = true; p.ailes = PHY.ailes; p.fallV = 0; if (!this.chase) p.st = Math.max(0, p.st - PHY.coutMur); this.say('mur'); this.noise(p.x, p.y, 70); };
M.surPlanche = function (p) {
  if (p.ride) return true;
  var cy = Math.floor((p.y + p.h + 2) / T), ok = false;
  for (var x = Math.floor(p.x / T); x <= Math.floor((p.x + p.w - 0.01) / T); x++) { var t = this.tile(x, cy); if (t === DUR) return false; if (t === PLANCHE) ok = true; }
  return ok;
};
M.crochet = function () {
  var p = this.p, best = null, bd = PHY.hookR, px = p.x + p.w / 2, py = p.y + p.h / 2;
  for (var i = 0; i < this.crochets.length; i++) {
    var e = this.crochets[i]; if (e === p.hookDone) continue;
    var dx = e.x - px, dy = e.y - py, d = Math.sqrt(dx * dx + dy * dy);
    if (dy > 40 || d > PHY.hookR) continue;
    if (dx * p.dir < -30) d += 90;
    if (d < bd) { bd = d; best = e; }
  }
  return best;
};
M.blesse = function (e, zone) {
  var p = this.p; if (this.over || p.dead > 0) return;
  if (p.inv > 0 && !zone) return;
  var pare = this.bon.bouclier > 0 && p.inv <= 0;
  if (pare) { this.bon.bouclier = 0; this.say('bouclier'); }
  else if (p.inv <= 0) { p.hp--; this.say('mal', p.hp); }
  p.inv = 1.5; p.act = null; p.hook = null; p.dash = 0;
  if (p.hp <= 0) { this.meurt(); return; }
  if (zone) { p.x = p.sx; p.y = p.sy; p.vx = p.vy = 0; this.say('retour'); }
  else { var s = (p.x + p.w / 2 < e.x + e.w / 2) ? -1 : 1; p.vx = s * 230; p.vy = -260; p.lock = 0.22; }
};
M.meurt = function () { this.p.dead = 1.0; this.p.hp = 0; this.say('mort'); };
M.reprend = function () {
  var p = this.p = this.neuf(); p.inv = 1.2; this.chase = null; this.ordre = []; for (var b in this.bon) this.bon[b] = 0;
  for (var i = 0; i < this.ents.length; i++) {
    var e = this.ents[i];
    if (e.k === 'culbute' || e.k === 'pampille') { e.x = e.x0; e.y = e.y0; this.init(e); }
    if (e.k === 'dentier') { e.x = e.x0; e.st = 0; }
    if (e.k === 'dalle') { e.s = 0; e.tt = 0; }
    if (e.k === 'bonus') e.tt = 0;
    if (e.k === 'depart') e.done = false;
    if (e.k === 'boss' && e.s !== 'fini') { var n = e.n; this.init(e); e.n = n; }
    if (e.k === 'grille' && e.auto) { e.o = 1; e.ferme = false; }
  }
  if (this.maree) this.maree.y = Math.min(this.maree.y0, this.spawn.y + 480);
  this.say('reprend');
};

/* Trampolines, ballons, tapis roulants, souffleries */
M.aides = function (dt) {
  var p = this.p, i, e, bas = p.y + p.h; if (p.hook || p.dead > 0) return;
  for (i = 0; i < this.aidesL.length; i++) {
    e = this.aidesL[i];
    if (e.tt > 0) { e.tt -= dt; if (!this.opt.uvOn && e.k === 'ballon') continue; }
    if (e.k === 'tapis') { if (p.sol && !p.act && Math.abs(bas - e.y) < 1.5 && p.x + p.w > e.x && p.x < e.x + e.w) this.moveX(p, e.v * dt); continue; }
    if (e.k === 'vent') { if (p.x + p.w > e.x && p.x < e.x + e.w && bas > e.y && p.y < e.y + e.h) { p.vy = Math.max(p.vy - 3300 * dt, -(e.v || 270)); p.ailes = PHY.ailes; p.canDash = true; p.fallV = 0; } continue; }
    if (p.vy < 0 || Math.abs(p.x + p.w / 2 - e.x) > 28) continue;
    if (e.k === 'ressort' ? bas >= e.y - 11 && bas <= e.y + 6 : p.vy > 40 && bas > e.y - 19 && bas < e.y + 12) {
      p.vy = -(e.v || 480); p.sol = false; p.y -= 1; p.coy = p.buf = 0; p.held = false; p.ailes = PHY.ailes; p.canDash = true; p.fallV = 0; p.dash = 0; p.hookDone = null; e.tt = e.k === 'ballon' ? 2.6 : 0.4; this.say(e.k, e);
    }
  }
};
/* Marée de Chagrin dans les niveaux verticaux */
M.monte = function (dt) {
  var m = this.maree, p = this.p, ec = m.y - p.y - p.h; if (m.y > m.fin) m.y = Math.max(m.fin, m.y - m.v * (this.opt.doux ? 0.7 : 1) * (ec > 620 ? 3.4 : ec > 470 ? 1.6 : 1) * dt);
  if (p.y + p.h > m.y + 8) { if (this.bon.bouclier > 0) { this.bon.bouclier = 0; m.y += 190; this.say('bouclier'); return; } p.hp = 0; this.say('mal', 0); this.meurt(); }
};

/* ---- Un pas de simulation ---- */
M.pas = function (dt, inp) {
  var i, e, p = this.p;
  if (this.over) { this.t += dt; return; }
  if (p.y < -T) { p.y = -T; p.vy = Math.max(0, p.vy); }
  this.t += dt; this.bruit = Math.max(0, this.bruit - 380 * dt);
  this.lampCd -= dt; this.lampT -= dt; for (i in this.bon) if (this.bon[i] > 0) this.bon[i] -= dt;
  if (!this.trie) this.tri();
  for (i = 0; i < this.plats.length; i++) if (this.plats[i].k === 'mobile') this.bouge(this.plats[i]);
  if (p.dead > 0) { p.dead -= dt; if (p.dead <= 0) this.reprend(); return; }

  /* Action maintenue sur une vanne, un tableau, un pupitre */
  this.pres = null;
  for (i = 0; i < this.actifs.length; i++) {
    e = this.actifs[i];
    if (e.done || ((e.k === 'pupitre' || e.k === 'sortie') && !e.vis) || (e.boss && this.boss && !this.boss.libre)) continue;
    if (Math.abs(p.x + p.w / 2 - e.x) < 34 && Math.abs(p.y + p.h - e.y) < 30) this.pres = e;
  }
  p.act = null;
  if (inp.act && this.pres && p.sol) {
    e = this.pres; p.act = e; p.vx = 0;
    if (e.k === 'vanne') {
      e.p += dt / 1.5; e.nt = (e.nt || 0) - dt;
      if (e.nt <= 0) { e.nt = 0.4; this.noise(e.x, e.y - 10, 260); this.say('grince'); }
      if (e.p >= 1) { e.done = true; this.say('vanne', e); this.ouvre(e.opens); this.dark = 0; }
    } else if (e.k === 'patient') {
      e.p += dt / 1.1; e.nt = (e.nt || 0) - dt; if (e.nt <= 0) { e.nt = 0.28; this.say('point', e); }
      if (e.p >= 1) { e.done = true; p.hp = Math.min(this.maxHp, p.hp + 1); this.say('soin', e); }
    } else if (inp.actP) {
      if (e.k === 'tableau') this.tableau(e); else this.say(e.k, e);
    }
  }
  this.joueur(dt, inp); this.aides(dt);
  p.still = (Math.abs(p.vx) < 8 && Math.abs(p.vy) < 60 && p.dash <= 0 && !p.hook) ? p.still + dt : 0;

  /* Lampe à vernis */
  if (inp.lampeP && this.ab.lampe && this.lampCd <= 0) {
    this.lampCd = PHY.lampCd; this.lampT = 0.5; this.say('lampe');
    for (i = 0; i < this.ents.length; i++) {
      e = this.ents[i]; var d = Math.abs(e.x + (e.w || 0) / 2 - p.x), dy = Math.abs(e.y - p.y);
      if (e.k === 'uv' && d - e.w / 2 < PHY.lampR && dy < PHY.lampR) e.tt = PHY.uvT;
      if ((e.k === 'culbute' || e.k === 'pampille' || e.k === 'dentier') && d < 175 && dy < 190) { e.st = PHY.stun; this.say('fige', e); }
    }
  }
  /* Dangers du décor */
  var x0 = Math.floor((p.x + 4) / T), x1 = Math.floor((p.x + p.w - 4) / T), y0 = Math.floor((p.y + 6) / T), y1 = Math.floor((p.y + p.h - 1) / T);
  boucle: for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
    var t = this.tile(x, y);
    if (t === CHAGRIN && p.y + p.h > y * T + 12) { this.blesse(null, true); break boucle; }
    if (t === TESSON && p.y + p.h > y * T + 16) { this.blesse(null, true); break boucle; }
  }
  if (p.dead > 0) return;
  for (i = 0; i < this.ents.length; i++) { this.ent(this.ents[i], dt); if (p !== this.p || p.dead > 0) return; }
  var lent = this.bon.temps > 0 ? 0.45 : 1;
  if (this.maree) { this.monte(dt * lent); if (p !== this.p || p.dead > 0) return; }
  if (this.chase) this.parade(dt * lent);
  if (this.boss) this.sourire(this.boss, dt * lent);
};
M.tri = function () {
  var f = function (l) { return function (e) { return l.indexOf(e.k) >= 0; }; };
  this.plats = this.ents.filter(f(['mobile', 'dalle', 'uv'])); this.grilles = this.ents.filter(f(['grille']));
  this.crochets = this.ents.filter(f(['crochet'])); this.actifs = this.ents.filter(f(['vanne', 'tableau', 'pupitre', 'sortie', 'patient'])); this.aidesL = this.ents.filter(f(['ressort', 'ballon', 'tapis', 'vent'])); this.trie = true;
};
M.ouvre = function (id) {
  if (!id) return;
  for (var i = 0; i < this.ents.length; i++) { var e = this.ents[i]; if (e.id === id) { if (e.k === 'grille') e.ouv = true; if (e.k === 'vapeur') e.off = true; } }
};
M.tableau = function (e) {
  if (this.ordre.indexOf(e.sym) >= 0) return;
  this.ordre.push(e.sym); e.on = true; this.say('tableau', e);
  var bon = ['soleil', 'nuage', 'pluie'], n = this.ordre.length, i;
  if (n < 3) return;
  var ok = this.ordre.join() === bon.join();
  for (i = 0; i < this.ents.length; i++) if (this.ents[i].k === 'tableau') { this.ents[i].on = ok; this.ents[i].done = ok; }
  this.ordre = []; this.say(ok ? 'enigmeOk' : 'enigmeKo', e); if (ok) this.ouvre(e.opens); else this.noise(e.x, e.y, 320);
};
M.pret = function () { return this.valves.every(function (v) { return v.done; }); };
M.vapeurOn = function (e) { return !e.off && ((this.t / e.per + (e.ph || 0)) % 1) < (e.duty || 0.45); };
M.eclaire = function (x) {
  var z = null;
  for (var i = 0; i < this.ents.length; i++) { var e = this.ents[i]; if (e.k === 'spot' && this.spotOn(e) && x > e.x && x < e.x + e.w) z = e; }
  return z;
};
M.spotOn = function (e) { return !e.per || ((this.t / e.per + (e.ph || 0)) % 1) < 0.6; };

M.ent = function (e, dt) {
  var p = this.p, i;
  switch (e.k) {
    case 'eclat': case 'cassette': case 'don':
      if (e.k === 'eclat' && !e.pris && this.bon.aimant > 0) { var ax = p.x + 10 - e.x, ay = p.y + 14 - e.y, ad = Math.sqrt(ax * ax + ay * ay); if (ad < 190 && ad > 1) { e.x += ax / ad * 430 * dt; e.y += ay / ad * 430 * dt; } }
      if (!e.pris && hit(p, { x: e.x - 14, y: e.y - 14, w: 28, h: 28 })) {
        e.pris = true; if (e.k === 'eclat') this.shards++; if (e.k === 'don') this.ab[e.ab] = true; this.say(e.k, e);
      } break;
    case 'veilleuse':
      if (this.cp !== e.n && hit(p, { x: e.x - 24, y: e.y - 64, w: 48, h: 64 }) && e.n > this.cp) {
        this.cp = e.n; this.spawn = { x: e.x - p.w / 2, y: e.y - p.h }; p.hp = Math.max(p.hp, Math.min(this.maxHp, p.hp + 1)); this.say('veilleuse', e);
      } break;
    case 'note': if (!e.lu && p.x + p.w > e.x && p.x < e.x + e.w && p.y > e.y && p.y < e.y + e.h) { e.lu = true; this.say('note', e); } break;
    case 'noir': if (!e.lu && p.x > e.x && p.x < e.x + e.w && p.y > e.y && p.y < e.y + e.h) { e.lu = true; this.dark = 1; this.say('noir'); } break;
    case 'dalle':
      if (e.s === 0 && p.ride === e) { e.s = 1; e.tt = 0.55; this.say('craque'); }
      else if (e.s === 1) { e.tt -= dt; if (e.tt <= 0) { e.s = 2; e.tt = 2.4; this.say('casse', e); } }
      else if (e.s === 2) { e.tt -= dt; if (e.tt <= 0) { e.s = 0; } } break;
    case 'uv': if (e.tt > 0) e.tt -= dt; break;
    case 'grille':
      if (e.auto) { if (e.ferme) e.o = Math.max(0, e.o - dt * 3); }
      else if (e.ouv && e.o < 1) e.o = Math.min(1, e.o + dt * 1.2); break;
    case 'vapeur':
      if (this.vapeurOn(e) && p.dash <= 0 && hit(p, { x: e.x + 4, y: e.y + 4, w: e.w - 8, h: e.h - 8 })) this.blesse(e); break;
    case 'depart':
      if (!e.done && this.pret() && p.x > e.x) {
        e.done = true; this.chase = { x: Math.max(p.x - 560, e.x - 460), v: 0, t: 0, fin: e.fin }; this.say('chasse');
      } break;
    case 'ascenseur':
      if (this.pret() && hit(p, { x: e.x - 16, y: e.y - 60, w: 32, h: 60 }) && p.sol) { this.over = true; this.chase = null; this.say('fini', e); } break;
    case 'culbute': this.culbute(e, this.bon.temps > 0 ? dt * 0.45 : dt); break;
    case 'pampille': this.pampille(e, this.bon.temps > 0 ? dt * 0.45 : dt); break;
    case 'dentier': i = this.bon.temps > 0 ? dt * 0.45 : dt; if (e.st > 0) { e.st -= dt; break; }
      e.x += e.d * (e.v || 74) * i; if (e.x < e.a0 * T) { e.x = e.a0 * T; e.d = 1; } if (e.x + e.w > e.b0 * T) { e.x = e.b0 * T - e.w; e.d = -1; }
      if (hit(p, { x: e.x + 4, y: e.y + 4, w: e.w - 8, h: e.h - 4 })) this.blesse(e); break;
    case 'pendule': i = Math.sin((this.t / e.per + (e.ph || 0)) * Math.PI * 2) * e.amp; e.an = i; e.bx = e.x + Math.sin(i) * e.l; e.by = e.y + Math.cos(i) * e.l;
      if (hit(p, { x: e.bx - 13, y: e.by - 13, w: 26, h: 26 })) this.blesse({ x: e.bx - 10, w: 20 }); break;
    case 'presse': i = (this.t / e.per + (e.ph || 0)) % 1; e.tr = i > 0.42 && i < 0.55; e.d = i < 0.55 ? 0 : i < 0.61 ? (i - 0.55) / 0.06 : i < 0.76 ? 1 : 1 - (i - 0.76) / 0.24;
      if (i >= 0.61 && !e.bas) { e.bas = true; if (Math.abs(p.x - e.x) < 420) this.say('presse', e); } if (i < 0.5) e.bas = false;
      if (i > 0.55 && i < 0.9 && hit(p, { x: e.x + 4, y: e.y + e.d * e.h, w: e.w - 8, h: e.ht })) this.blesse(e); break;
    case 'maree': if (!e.lu && p.x + p.w > e.x && p.x < e.x + e.w && p.y > e.y && p.y < e.y + e.h) { e.lu = true; this.maree = { y: e.y0, y0: e.y0, fin: e.fin, v: e.v }; this.say('maree', e); } break;
    case 'bonus':
      if (e.tt > 0) { e.tt -= dt; break; }
      if (hit(p, { x: e.x - 16, y: e.y - 16, w: 32, h: 32 })) { this.bon[e.b] = BONUS[e.b]; e.tt = 30; this.say('bonus', e); } break;
  }
};
/* Dame Culbute : aveugle, roule vers le bruit */
M.culbute = function (e, dt) {
  var p = this.p;
  if (e.st > 0) { e.st -= dt; e.vx = 0; return; }
  e.tt -= dt; var v = 0;
  if (e.s === 'ronde') { v = 46 * e.d; }
  else if (e.s === 'alerte') { if (e.tt <= 0) { e.s = 'charge'; e.tt = 1.6; e.d = e.cx > e.x + e.w / 2 ? 1 : -1; } }
  else if (e.s === 'charge') { v = 215 * e.d; if ((e.cx - e.x - e.w / 2) * e.d < -40 || e.tt <= 0) { e.s = 'cherche'; e.tt = 1.3; } }
  else if (e.tt <= 0) { e.s = 'ronde'; }
  e.vx = toward(e.vx, v, 620 * dt); e.x += e.vx * dt; e.a += e.vx * dt / 25;
  if (e.x < e.a0 * T) { e.x = e.a0 * T; e.d = 1; e.vx = 0; if (e.s === 'charge') { e.s = 'cherche'; e.tt = 1; } }
  if (e.x + e.w > e.b0 * T) { e.x = e.b0 * T - e.w; e.d = -1; e.vx = 0; if (e.s === 'charge') { e.s = 'cherche'; e.tt = 1; } }
  if (hit(p, { x: e.x + 6, y: e.y + 6, w: e.w - 12, h: e.h - 6 })) this.blesse(e);
};
/* Maître Pampille : suit au plafond, plonge sur ce qui est éclairé */
M.pampille = function (e, dt) {
  var p = this.p, px = p.x + p.w / 2, cx = e.x + e.w / 2;
  if (e.st > 0) { e.st -= dt; return; }
  e.tt -= dt;
  var dans = px > e.a0 * T && px < e.b0 * T && p.y > e.y0 && p.y < e.y0 + e.lg + 40, vu = dans && (this.eclaire(px) || this.lampT > 0);
  e.vu = vu ? Math.min(1, e.vu + dt * 3) : Math.max(0, e.vu - dt * 1.2);
  if (e.s === 'guet') {
    var but = vu ? px : e.x0 + e.w / 2 + Math.sin(this.t * 0.5 + e.x0) * 70;
    e.x = clamp(e.x + clamp(but - cx, -1, 1) * Math.min(Math.abs(but - cx), (vu ? 118 : 40) * dt), e.a0 * T, e.b0 * T - e.w);
    if (vu && Math.abs(px - cx) < 26) { e.s = 'tremble'; e.tt = 0.55; this.say('tremble', e); }
  } else if (e.s === 'tremble') { if (e.tt <= 0) { e.s = 'plonge'; this.say('plonge', e); } }
  else if (e.s === 'plonge') { e.y += 620 * dt; if (e.y >= e.y0 + e.lg) { e.y = e.y0 + e.lg; e.s = 'choc'; e.tt = 0.75; this.say('choc', e); } }
  else if (e.s === 'choc') { if (e.tt <= 0) e.s = 'monte'; }
  else { e.y -= 105 * dt; if (e.y <= e.y0) { e.y = e.y0; e.s = 'guet'; } }
  if (hit(p, { x: e.x + 5, y: e.y + 4, w: e.w - 10, h: e.h - 6 })) this.blesse(e);
};
/* La Parade : poursuite chronométrée */
M.parade = function (dt) {
  var c = this.chase, p = this.p, gap = p.x - c.x; c.t += dt;
  var but = Math.min(this.opt.doux ? 156 : 186, 60 + c.t * 80); if (gap > 540) but = 250; if (gap > 760) but = 420;
  c.v = toward(c.v, but, 260 * dt); c.x += c.v * dt; c.gap = gap;
  if (c.x > p.x - 4 && c.t > 1 && this.bon.bouclier > 0) { this.bon.bouclier = 0; c.x -= 300; c.v = 0; p.inv = 1; this.say('bouclier'); return; }
  if (c.x > p.x - 4 && c.t > 1) { this.p.hp = 0; this.say('mal', 0); this.meurt(); return; }
  if (p.x > c.fin) {
    this.chase = null;
    for (var i = 0; i < this.ents.length; i++) if (this.ents[i].k === 'grille' && this.ents[i].auto) this.ents[i].ferme = true;
    this.say('chasseFin');
  }
};
/* Le Grand Sourire : dents, vague, regard */
M.sourire = function (b, dt) {
  var p = this.p, i, o, n = 0, k = b.cad || 1;
  if (b.s === 'fini') return;
  if (b.s === 'dort') { if (p.x > b.a0 * T) { b.s = 'pause'; b.tt = 2; this.say('boss'); this.ferme(b); } return; }
  for (i = 0; i < this.valves.length; i++) if (this.valves[i].boss && this.valves[i].done) n++;
  if (n > b.n) {
    b.n = n; b.objs = []; b.libre = false; b.ph = 0; b.s = 'fele'; b.tt = 2.6; b.regard = 0; this.say('fele', n);
    if (n >= 3) { b.s = 'fini'; this.say('bossFini'); for (i = 0; i < this.ents.length; i++) if (this.ents[i].k === 'sortie' || this.ents[i].k === 'pupitre') this.ents[i].vis = true; return; }
  }
  b.tt -= dt * k;
  if (b.s === 'fele') { if (b.tt <= 0) { b.s = 'pause'; b.tt = 1; } }
  else if (b.s === 'pause') {
    if (b.tt <= 0) {
      b.s = ['dents', 'vague', 'regard'][b.ph % 3]; b.ph++;
      if (b.s === 'dents') { b.tt = 2.6; b.q = 4 + b.n * 2; b.qt = 0; }
      if (b.s === 'vague') { b.tt = 3.4; b.cote = p.x > (b.a0 + b.b0) / 2 * T ? 1 : -1; b.q = 1 + (b.n > 1 ? 1 : 0); b.qt = 0.9; this.say('gronde'); }
      if (b.s === 'regard') { b.tt = 2.6; this.say('regard'); }
    }
  } else {
    if (b.s === 'dents' && b.q > 0) { b.qt -= dt * k; if (b.qt <= 0) { b.q--; b.qt = 0.42; b.objs.push({ k: 'dent', x: clamp(p.x + p.vx * 0.5 + (Math.sin(this.t * 91) * 90), b.a0 * T + 10, b.b0 * T - 30), y: 0, w: 18, h: 26, tt: 0.75, vy: 0 }); } }
    if (b.s === 'vague' && b.q > 0) { b.qt -= dt * k; if (b.qt <= 0) { b.q--; b.qt = 1.1; b.objs.push({ k: 'vague', x: b.cote > 0 ? b.a0 * T - 60 : b.b0 * T + 10, y: b.sol * T - 38, w: 46, h: 38, vx: b.cote * (205 + b.n * 20) }); } }
    if (b.s === 'regard') {
      b.regard = b.tt < 1.55 ? 1 : 0.4;
      if (b.tt < 1.45 && b.tt > 0.15 && !p.act && p.still < 0.05 && p.x > b.a0 * T) this.blesse({ x: p.x - p.dir * 0.1, w: p.w });
    }
    if (b.tt <= 0) { b.regard = 0; b.s = 'pause'; b.tt = b.ph % 3 ? 1.25 : 2.2; if (b.ph % 3 === 0 && !b.libre) { b.libre = true; this.say('bossLibre'); } }
  }
  for (i = b.objs.length - 1; i >= 0; i--) {
    o = b.objs[i];
    if (o.k === 'dent') {
      o.tt -= dt * k; if (o.tt <= 0) { o.vy = Math.min(o.vy + 1500 * dt, 640); o.y += o.vy * dt; }
      if (o.y + o.h > b.sol * T) { this.say('dent', o); b.objs.splice(i, 1); continue; }
      if (o.tt > 0) continue;
    } else { o.x += o.vx * dt; if (o.x < b.a0 * T - 90 || o.x > b.b0 * T + 60) { b.objs.splice(i, 1); continue; } }
    if (hit(p, { x: o.x + 3, y: o.y + 4, w: o.w - 6, h: o.h - 4 })) this.blesse(o);
    if (p.dead > 0) return;
  }
};
M.ferme = function () { for (var i = 0; i < this.ents.length; i++) if (this.ents[i].k === 'grille' && this.ents[i].auto) this.ents[i].ferme = true; };

if (typeof module !== 'undefined') module.exports = { Monde: Monde, T: T, PHY: PHY, BONUS: BONUS };
