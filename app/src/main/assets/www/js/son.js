/* Musiques (fichiers fournis) et bruitages synthétisés. */
var PISTES = ['the_smiling_cage', 'gemini_music', 'le_sourire_obligatoire', 'tete_en_plastique', 'behind_the_painted_grin', 'gemini_music_1', 'gemini_music_2', 'gemini_music_3'];
var NOMS_PISTES = ['The Smiling Cage', 'Gemini Music', 'Le Sourire obligatoire', 'Tête en plastique', 'Behind the Painted Grin', 'Gemini Music 1', 'Gemini Music 2', 'Gemini Music 3'];
var Son = {
  ctx: null, vm: 0.6, vs: 0.8, el: null, cur: -1, cible: 0, mult: 1,
  init: function () { if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; } var A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.ctx = new A(); this.out = this.ctx.createGain(); this.out.gain.value = this.vs; this.out.connect(this.ctx.destination); var n = this.ctx.sampleRate, b = this.ctx.createBuffer(1, n, n), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.br = b; } catch (e) { this.ctx = null; } },
  joue: function (i, debut) { if (this.cur === i && this.el) { this.relance(); return; } var vieux = this.el; if (vieux) { var v = vieux; var f = setInterval(function () { v.volume = Math.max(0, v.volume - 0.06); if (v.volume <= 0.01) { v.pause(); v.src = ''; clearInterval(f); } }, 60); } this.cur = i; var a = this.el = new Audio('music/' + PISTES[i] + '.mp3'); a.loop = true; a.volume = 0; if (debut) a.addEventListener('loadedmetadata', function () { try { a.currentTime = debut; } catch (e) { } }); this.relance(); },
  relance: function () { if (this.el && this.el.paused && !document.hidden) { var r = this.el.play(); if (r && r.catch) r.catch(function () { }); } },
  stop: function () { if (this.el) this.el.pause(); if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); },
  tic: function (dt) { if (!this.el) return; var v = this.vm * this.mult; this.el.volume = clamp(this.el.volume + clamp(v - this.el.volume, -dt * 1.6, dt * 0.9), 0, 1); },
  vitesse: function (r) { if (this.el) { try { this.el.preservesPitch = false; this.el.playbackRate = r; } catch (e) { } } },
  note: function (f, d, o) { var c = this.ctx; if (!c || this.vs <= 0) return; o = o || {}; var t = c.currentTime + (o.q || 0), s = c.createOscillator(), g = c.createGain(); s.type = o.t || 'sine'; s.frequency.setValueAtTime(f, t); if (o.f) s.frequency.exponentialRampToValueAtTime(Math.max(20, o.f), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v || 0.2, t + (o.a || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(g); g.connect(this.out); s.start(t); s.stop(t + d + 0.02); },
  bruit: function (d, o) { var c = this.ctx; if (!c || this.vs <= 0) return; o = o || {}; var t = c.currentTime + (o.q || 0), s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); s.buffer = this.br; s.loop = true; f.type = o.t || 'bandpass'; f.frequency.setValueAtTime(o.h || 1200, t); if (o.f) f.frequency.exponentialRampToValueAtTime(o.f, t + d); f.Q.value = o.k || 1; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v || 0.2, t + (o.a || 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02); },
  cloche: function (f, v, q) { this.note(f, 0.9, { v: v, q: q }); this.note(f * 2.76, 0.5, { v: v * 0.4, q: q }); this.note(f * 5.4, 0.2, { v: v * 0.2, q: q }); },
  fx: function (n, p) {
    var s = this; switch (n) {
      case 'saut': s.note(420, 0.14, { f: 760, v: 0.1, t: 'triangle' }); break;
      case 'mur': s.note(520, 0.12, { f: 900, v: 0.1, t: 'triangle' }); s.bruit(0.05, { h: 2600, v: 0.1 }); break;
      case 'aile': s.note(988 - p * 110, 0.06, { v: 0.05, t: 'square' }); s.note(1319 - p * 140, 0.09, { v: 0.05, t: 'square', q: 0.06 }); break;
      case 'bonus': [660, 880, 1320].forEach(function (f, i) { s.cloche(f, 0.1, i * 0.06); }); break;
      case 'bouclier': s.cloche(1760, 0.16); s.bruit(0.3, { h: 5200, f: 1800, v: 0.2 }); break;
      case 'finBonus': s.note(620, 0.22, { f: 330, v: 0.09, t: 'triangle' }); break;
      case 'point': s.note(1500 + Math.random() * 300, 0.05, { v: 0.07, t: 'triangle' }); s.bruit(0.05, { h: 5200, v: 0.05 }); break;
      case 'soin': [523, 659, 784, 1047].forEach(function (f, i) { s.cloche(f, 0.11, i * 0.09); }); break;
      case 'ressort': s.note(180, 0.34, { f: 900, v: 0.16, t: 'triangle' }); s.note(240, 0.26, { f: 1100, v: 0.06, t: 'square', q: 0.03 }); break;
      case 'ballon': s.bruit(0.08, { h: 1800, v: 0.35, t: 'highpass' }); s.note(500, 0.16, { f: 980, v: 0.1, t: 'triangle' }); break;
      case 'pas': s.note(p ? 1500 + Math.random() * 300 : 1150, 0.04, { v: p ? 0.05 : 0.016, t: 'triangle' }); s.bruit(0.03, { h: 3400, v: p ? 0.06 : 0.015 }); break;
      case 'pose': s.bruit(0.12, { h: 260, v: clamp(p / 1800, 0.08, 0.35), t: 'lowpass' }); s.note(1300, 0.06, { v: 0.05 }); break;
      case 'eclat': s.cloche(1320 + Math.random() * 260, 0.08); s.cloche(1980, 0.05, 0.07); break;
      case 'elan': s.bruit(0.24, { h: 700, f: 3800, v: 0.24 }); break;
      case 'lampe': s.bruit(0.35, { h: 5200, f: 900, v: 0.16 }); s.note(2400, 0.5, { f: 500, v: 0.07 }); break;
      case 'fil': s.note(240, 0.3, { f: 980, v: 0.12, t: 'sawtooth' }); break;
      case 'grince': s.note(170 + Math.random() * 60, 0.34, { f: 230 + Math.random() * 120, v: 0.09, t: 'sawtooth' }); s.bruit(0.25, { h: 1900, v: 0.08, k: 8 }); break;
      case 'vanne': s.note(90, 0.5, { f: 45, v: 0.4 }); s.cloche(660, 0.12, 0.08); s.cloche(990, 0.1, 0.2); break;
      case 'mal': s.bruit(0.16, { h: 3600, v: 0.3 }); s.note(900, 0.2, { f: 240, v: 0.16, t: 'square' }); break;
      case 'mort': for (var i = 0; i < 9; i++) { s.note(1400 + Math.random() * 2600, 0.12, { v: 0.09, q: i * 0.045, t: 'triangle' }); } s.bruit(0.5, { h: 4200, f: 1200, v: 0.26 }); break;
      case 'retour': s.note(200, 0.25, { f: 90, v: 0.2 }); break;
      case 'veilleuse': s.cloche(880, 0.06); s.cloche(1175, 0.05, 0.14); break;
      case 'cassette': s.bruit(0.05, { h: 1800, v: 0.3 }); s.bruit(0.9, { h: 5200, v: 0.05, q: 0.1 }); s.note(110, 0.08, { v: 0.3, q: 0.02 }); break;
      case 'don': [523, 659, 784, 1046].forEach(function (f, i) { s.cloche(f, 0.11, i * 0.09); }); break;
      case 'interphone': s.bruit(0.3, { h: 1500, v: 0.13, k: 3 }); s.note(740, 0.14, { v: 0.07, q: 0.12, t: 'square' }); s.note(590, 0.2, { v: 0.07, q: 0.28, t: 'square' }); break;
      case 'grelot': s.note(2300 + Math.random() * 500, 0.16, { v: p, t: 'triangle' }); s.note(3900, 0.09, { v: p * 0.5 }); break;
      case 'alerte': s.cloche(1500, 0.12); s.cloche(1420, 0.12, 0.08); s.cloche(1500, 0.12, 0.16); break;
      case 'fige': s.note(700, 0.5, { f: 1800, v: 0.07 }); break;
      case 'tremble': for (i = 0; i < 8; i++) s.note(2600 + Math.random() * 1600, 0.09, { v: 0.045, q: i * 0.06 }); break;
      case 'plonge': s.bruit(0.4, { h: 900, f: 300, v: 0.2 }); break;
      case 'choc': s.note(80, 0.4, { f: 40, v: 0.45 }); s.bruit(0.3, { h: 3000, v: 0.2 }); break;
      case 'craque': s.bruit(0.2, { h: 1200, v: 0.16, k: 4 }); break; case 'casse': s.bruit(0.35, { h: 700, f: 200, v: 0.25 }); break;
      case 'noir': s.note(120, 1.1, { f: 30, v: 0.35, t: 'sawtooth' }); break;
      case 'tableau': s.cloche(p === 'soleil' ? 784 : p === 'nuage' ? 659 : 523, 0.14); break;
      case 'enigmeOk': [523, 659, 784, 1046].forEach(function (f, i) { s.cloche(f, 0.12, i * 0.12); }); break; case 'enigmeKo': s.note(190, 0.5, { f: 120, v: 0.2, t: 'square' }); break;
      case 'chasse': s.note(55, 1.8, { f: 38, v: 0.5, t: 'sawtooth' }); [392, 370, 392, 370].forEach(function (f, i) { s.note(f, 0.34, { v: 0.13, q: i * 0.3, t: 'square' }); }); break;
      case 'dent': s.note(900, 0.08, { f: 300, v: 0.12, t: 'triangle' }); break; case 'gronde': s.bruit(1, { h: 120, t: 'lowpass', v: 0.5, a: 0.4 }); break;
      case 'regard': s.note(1180, 1, { v: 0.09, t: 'triangle' }); s.note(1245, 1, { v: 0.09, t: 'triangle' }); break;
      case 'fele': s.bruit(0.8, { h: 2400, f: 400, v: 0.4 }); s.note(70, 1, { f: 32, v: 0.5 }); break;
      case 'fini': s.cloche(988, 0.14); s.cloche(784, 0.14, 0.25); break; case 'clic': s.note(900, 0.05, { v: 0.06, t: 'triangle' }); break; case 'refus': s.note(160, 0.18, { v: 0.12, t: 'square' }); break;
      case 'achat': s.cloche(1046, 0.1); s.cloche(1318, 0.1, 0.1); break;
    }
  }
};
