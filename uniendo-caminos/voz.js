/* La voz de la App: lee la pantalla abierta y para al final (el eBook tiene la suya, que va de corrido).
   Usa los mismos audios grabados del eBook, por la huella del párrafo; lo que aún no está grabado lo dice la voz del aparato. */
window.UC_VOZ = (function () {
  'use strict';
  var S = window.speechSynthesis, HL = !!(window.CSS && CSS.highlights && window.Highlight), hay = new Set(window.UC_AUDIOS || []);
  var voz = null, cola = [], k = 0, on = false, gen = 0, cur = null, fr = [], f = 0, avisa = function () {}, audio = new Audio();
  function elige() { if (!S) return; var v = S.getVoices().filter(function (x) { return /^es/i.test(x.lang); }), q = function (re) { return v.filter(function (x) { return re.test(x.lang); }); }, m = function (a) { return a.find(function (x) { return /natural|online|neural|google/i.test(x.name); }) || a[0]; };
    voz = m(q(/es[-_]CO/i)) || m(q(/es[-_](MX|US|419)/i)) || m(q(/es[-_]ES/i)) || v[0] || null; }
  if (S) { elige(); if ('onvoiceschanged' in S) S.addEventListener('voiceschanged', elige); }
  function huella(t) { var h = 0x811c9dc5, b = new TextEncoder().encode(t); for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8) + '-' + b.length.toString(16); }
  function nodos(e) {
    var segs = [], raw = '', w = document.createTreeWalker(e, 5, { acceptNode: function (n) { return n.nodeType === 1 ? (n.matches('sup,svg,ul,ol') ? 2 : 3) : 1; } }), n;
    while ((n = w.nextNode())) { if (raw && n.previousSibling && n.previousSibling.nodeName === 'BR') raw += ' '; segs.push([raw.length, n]); raw += n.data; }
    return { raw: raw, segs: segs };
  }
  function cortes(raw) {
    var o = [], a = 0, push = function (i, j) { while (i < j && /\s/.test(raw[i])) i++; while (j > i && /\s/.test(raw[j - 1])) j--; if (j > i && /[0-9A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(raw.slice(i, j))) o.push([i, j]); };
    for (var j = 0; j < raw.length; j++) if (/[.!?…:]/.test(raw[j])) { var e = j + 1; while (e < raw.length && /[.!?…»”"’)\]]/.test(raw[e])) e++; if (e >= raw.length || /\s/.test(raw[e])) { push(a, e); a = e; j = e - 1; } }
    push(a, raw.length); return o;
  }
  function rango(segs, a, b) {
    var p = null, q = null; segs.forEach(function (s) { var e = s[0] + s[1].data.length; if (!p && a >= s[0] && a < e) p = [s[1], a - s[0]]; if (!q && b > s[0] && b <= e) q = [s[1], b - s[0]]; });
    if (!p || !q) return null; var r = document.createRange(); r.setStart(p[0], p[1]); r.setEnd(q[0], q[1]); return r;
  }
  function hablar(t) { return t.replace(/((?:[1-3] )?[A-ZÁÉÍÓÚ][a-záéíóúñ]+) (\d+):(\d+)(?:\s*[–-]\s*(\d+))?/g, function (m, l, c, a, b) { return l + ' ' + c + ', ' + (b ? 'versículos ' + a + ' al ' + b : 'versículo ' + a); }).replace(/[«»“”"›]/g, '').replace(/\s*·\s*/g, ', ').replace(/_{3,}/g, ' ').replace(/\bNBLA\b/g, 'N B L A').replace(/\s+/g, ' ').trim(); }
  function marca(e, r) { if (cur && cur !== e) cur.classList.remove('l-on'); cur = e; if (e && !e.classList.contains('l-on')) { e.classList.add('l-on'); var b = e.getBoundingClientRect(); if (b.top < 90 || b.bottom > innerHeight - 110) window.scrollBy({ top: b.top - innerHeight * .3, behavior: 'smooth' }); }
    if (HL) { document.documentElement.classList.toggle('hl', !!r); if (r) CSS.highlights.set('lee', new Highlight(r)); else CSS.highlights.delete('lee'); } }
  function calla() { gen++; if (S) S.cancel(); audio.pause(); }
  function pausa() { calla(); on = false; avisa(cola.length ? 'pausa' : ''); }
  function para() { calla(); on = false; cola = []; k = 0; marca(null); avisa(''); }
  function bloque() {
    var g = gen, e = cola[k]; if (!e || !e.isConnected) return para();
    marca(e); var t = nodos(e), h = e.dataset.a || huella(t.raw.replace(/\s+/g, ' ').trim());
    if (hay.has(h)) { audio.src = 'libro/audio/' + h + '.mp3'; audio.onended = function () { if (g === gen) sigue(); }; audio.onerror = function () { if (g === gen) aparato(t, g); }; audio.play().catch(function (x) { if (g !== gen) return; if (x.name === 'NotAllowedError') pausa(); else if (x.name !== 'AbortError') aparato(t, g); }); return; }
    aparato(t, g);
  }
  function sigue() { k++; if (k >= cola.length) return para(); var g = gen; setTimeout(function () { if (g === gen && on) bloque(); }, 250); }
  function aparato(t, g) { if (!S) return para(); fr = cortes(t.raw).map(function (c) { return { r: rango(t.segs, c[0], c[1]), t: hablar(t.raw.slice(c[0], c[1])) }; }).filter(function (x) { return x.t; }); f = 0; dice(g); }
  function dice(g) {
    if (g !== gen || !on) return; if (f >= fr.length) return sigue();
    marca(cur, fr[f].r); var u = new SpeechSynthesisUtterance(fr[f].t); u.lang = voz ? voz.lang : 'es-CO'; if (voz) u.voice = voz;
    u.onend = function () { if (g !== gen || !on) return; f++; dice(g); }; u.onerror = function () { if (g === gen) pausa(); }; S.speak(u);
  }
  addEventListener('pagehide', function () { if (S) S.cancel(); });
  return {
    para: para, huella: huella, texto: function (e) { return nodos(e).raw.replace(/\s+/g, ' ').trim(); }, hay: hay,
    toca: function (els, cb) {
      avisa = cb || avisa;
      if (on) return pausa();
      if (cola.length && cola[k] && cola[k].isConnected) { gen++; on = true; avisa('on'); var e = cola[k], g = gen; if (audio.src && audio.currentTime > 0 && !audio.ended && cur === e && hay.has(e.dataset.a || huella(nodos(e).raw.replace(/\s+/g, ' ').trim()))) { audio.onended = function () { if (g === gen) sigue(); }; audio.play().catch(pausa); return; } return bloque(); }
      cola = els; k = 0; if (!cola.length) return; calla(); on = true; avisa('on'); bloque();
    }
  };
})();
