/* «Cuéntenle a su líder»: tres respuestas y el mensaje se escribe solo. Lo usan el eBook y la App.
   Nada de esto se guarda: el mensaje sale del WhatsApp de la pareja hacia su líder. */
window.UC_LIDER = function (c, w, lideres) {
  'use strict';
  var Q = [['¿Cómo se sienten como pareja esta semana?', [['Más cerca', 'nos sentimos más cerca'], ['Igual', 'nos sentimos igual'], ['Con tensión', 'nos sentimos con tensión']]],
    ['¿Qué les sirvió más?', [['La enseñanza', 'lo que más nos sirvió fue la enseñanza'], ['La cita del viernes', 'lo que más nos sirvió fue la cita del viernes'], ['Las lecturas', 'lo que más nos sirvió fueron las lecturas']]],
    ['¿Qué les costó?', [['El tiempo', 'Nos costó sacar el tiempo.'], ['Un tema', 'Nos costó un tema.'], ['Nada', '']]]];
  var L = lideres || [], r = [null, null, null];
  function limpio(t) { return String(t || '').replace(/[<>&"]/g, ''); }
  c.innerHTML = Q.map(function (q, i) { return '<p class="q">' + q[0] + '</p><div class="op" data-i="' + i + '">' + q[1].map(function (o, j) { return '<button type="button" aria-pressed="false" data-j="' + j + '">' + o[0] + '</button>'; }).join('') + '</div>'; }).join('') +
    '<textarea aria-label="Mensaje para su líder"></textarea><div class="envs"></div><p class="nota"></p>';
  var ta = c.querySelector('textarea'), en = c.querySelector('.envs'), nt = c.querySelector('.nota');
  function arma() {
    var a = [0, 1].map(function (i) { return r[i] == null ? '' : Q[i][1][r[i]][1]; }).filter(Boolean).join('; '), z = r[2] == null ? '' : Q[2][1][r[2]][1];
    ta.value = 'Hola. Terminamos la Semana ' + w + ' de Uniendo Caminos.' + (a ? ' ' + a.charAt(0).toUpperCase() + a.slice(1) + '.' : '') + (z ? ' ' + z : '');
  }
  function envios() {
    var m = encodeURIComponent(ta.value);
    en.innerHTML = (L.length ? L : [null]).map(function (l) { return '<a class="env" target="_blank" rel="noopener" href="https://wa.me/' + (l ? String(l.whatsapp).replace(/\D/g, '') : '') + '?text=' + m + '">' + (l ? 'Enviar a ' + limpio(l.nombre) : 'Enviar a su líder') + ' por WhatsApp</a>'; }).join('');
    nt.textContent = L.length ? 'Pueden cambiar el mensaje antes de enviarlo.' : 'Pueden cambiar el mensaje. WhatsApp les deja escoger el chat de su líder.';
  }
  c.addEventListener('click', function (e) {
    var b = e.target.closest('.op button'); if (!b) return; var p = b.parentNode; r[Number(p.dataset.i)] = Number(b.dataset.j);
    p.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); arma(); envios();
  });
  ta.addEventListener('input', envios); arma(); envios();
  return { lideres: function (x) { L = x || []; envios(); } };
};
