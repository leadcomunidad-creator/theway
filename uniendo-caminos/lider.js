/* «Cuéntale a tu líder»: tres respuestas y el mensaje se escribe solo. Lo usan el eBook y la App.
   Es individual (Juan, 27-dic-2026): él le escribe al líder y ella a la líder, cada uno desde su celular.
   Nada de esto se guarda ni lo ve la pareja: el mensaje sale del WhatsApp de cada uno. */
window.UC_LIDER = function (c, w) {
  'use strict';
  var Q = [['¿Cómo te sientes con tu pareja esta semana?', [['Más cerca', 'me siento más cerca de mi pareja'], ['Igual', 'me siento igual con mi pareja'], ['Con tensión', 'siento tensión con mi pareja']]],
    ['¿Qué te sirvió más?', [['La enseñanza', 'lo que más me sirvió fue la enseñanza'], ['La cita del viernes', 'lo que más me sirvió fue la cita del viernes'], ['Las lecturas', 'lo que más me sirvió fueron las lecturas']]],
    ['¿Qué te costó?', [['El tiempo', 'Me costó sacar el tiempo.'], ['Un tema', 'Me costó un tema.'], ['Nada', '']]]];
  var L = [], S = '', r = [null, null, null], api;
  function limpio(t) { return String(t || '').replace(/[<>&"]/g, ''); }
  c.innerHTML = '<div class="quien"><p class="q">¿Quién eres en la pareja?</p><div class="op sx"><button type="button" aria-pressed="false" data-s="el">Él</button><button type="button" aria-pressed="false" data-s="ella">Ella</button></div></div>' +
    Q.map(function (q, i) { return '<p class="q">' + q[0] + '</p><div class="op" data-i="' + i + '">' + q[1].map(function (o, j) { return '<button type="button" aria-pressed="false" data-j="' + j + '">' + o[0] + '</button>'; }).join('') + '</div>'; }).join('') +
    '<textarea aria-label="Mensaje para tu líder"></textarea><div class="envs"></div><p class="nota"></p>';
  var ta = c.querySelector('textarea'), en = c.querySelector('.envs'), nt = c.querySelector('.nota'), qn = c.querySelector('.quien');
  function arma() {
    var a = [0, 1].map(function (i) { return r[i] == null ? '' : Q[i][1][r[i]][1]; }).filter(Boolean).join('; '), z = r[2] == null ? '' : Q[2][1][r[2]][1];
    ta.value = 'Hola. Terminé la Semana ' + w + ' de Uniendo Caminos.' + (a ? ' ' + a.charAt(0).toUpperCase() + a.slice(1) + '.' : '') + (z ? ' ' + z : '');
  }
  /* el líder que le corresponde; si en el panel aún no está marcado quién es él y quién es ella, se muestran con su nombre; nunca el del otro */
  function mios() { if (!S) return []; var a = L.filter(function (l) { return l.sexo === S; }); return a.length ? a : L.filter(function (l) { return !l.sexo; }); }
  function envios() {
    var m = encodeURIComponent(ta.value), x = mios(), tu = S === 'el' ? 'al líder' : S === 'ella' ? 'a la líder' : 'a tu líder';
    en.innerHTML = (x.length ? x : [null]).map(function (l) { return '<a class="env" target="_blank" rel="noopener" href="https://wa.me/' + (l ? String(l.whatsapp).replace(/\D/g, '') : '') + '?text=' + m + '">Enviar ' + (l ? 'a ' + limpio(l.nombre) : tu) + ' por WhatsApp</a>'; }).join('');
    nt.textContent = 'Este mensaje es solo tuyo: tu pareja no lo ve aquí. Puedes cambiarlo antes de enviarlo.' + (x.length ? '' : ' WhatsApp te deja escoger el chat.');
  }
  c.addEventListener('click', function (e) {
    var b = e.target.closest('.op button'); if (!b) return; var p = b.parentNode;
    if (b.dataset.s) { api.sexo(b.dataset.s, true); if (api.alMarcar) api.alMarcar(b.dataset.s); return; }
    r[Number(p.dataset.i)] = Number(b.dataset.j);
    p.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); arma(); envios();
  });
  ta.addEventListener('input', envios); arma(); envios();
  return (api = {
    lideres: function (x) { L = x || []; envios(); },
    sexo: function (v, sigue) { S = v || ''; qn.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.s === S)); }); if (S && !sigue) qn.hidden = true; envios(); },
    alMarcar: null
  });
};
