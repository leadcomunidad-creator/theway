/* La barra inferior de THE WAY (Inicio · Mapa · curso), la misma en Mi Mapa y en la presentación de cada curso (1-dic-2026, Juan).
   El Inicio deja anotado en este aparato cuál es el curso del tercer botón (tw_barra). Aquí solo se lee: no toca el avance. */
(function () { 'use strict';
  var yo = document.currentScript, donde = (yo && yo.getAttribute('data-donde')) || '';
  var B = '#twBarra{position:fixed;left:0;right:0;bottom:0;z-index:200;height:calc(78px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;padding:0 10px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box;background:#080C12;border-top:1px solid rgba(200,168,75,.22);font-family:"DM Sans",system-ui,sans-serif}'
    + '#twBarra a{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;min-height:44px;font-size:12px;font-weight:500;line-height:1.2;color:#98A8B2!important;text-decoration:none;text-align:center}'
    + '#twBarra svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}'
    + '#twBarra a[aria-current]{color:#DEC06A!important;font-weight:700}'
    + '#twBarra .centro span{width:60px;height:60px;margin-top:-30px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#24364C,#0F1A27);border:2px solid #C8A84B;color:#DEC06A}#twBarra .centro svg{width:30px;height:30px}'
    + '@media(min-width:900px){#twBarra{left:50%;right:auto;transform:translateX(-50%);width:420px;bottom:14px;height:70px;padding-bottom:10px;border:1px solid rgba(200,168,75,.4);border-radius:24px;box-shadow:0 14px 34px rgba(0,0,0,.5)}}';
  var P = {
    /* Mi Mapa: en celular las vistas del mapa suben donde estaba la tarjeta; abajo, la barra común. En computador el mapa queda igual. */
    mapa: '#twBarra{display:none}@media(max-width:899px){#twBarra{display:grid}'
      + 'html body .dock{bottom:calc(78px + env(safe-area-inset-bottom,0px))!important}html body .navwrap{padding-bottom:0!important}html body .dock .lec,html body #lec#lec{display:none!important}'
      + 'html body #pop#pop#pop.v3def{display:none!important}html body #pop#pop#pop{bottom:calc(150px + env(safe-area-inset-bottom,0px))!important}'
      + 'html[data-sin] body #twRuta#twRuta{bottom:calc(150px + env(safe-area-inset-bottom,0px))}html body.fm .fi{padding-bottom:calc(180px + env(safe-area-inset-bottom,0px))!important}html body #twIni{display:none}}',
    /* Presentación de Metanoia: sin «Mi Mapa», con la barra. Dentro de una jornada no aparece. */
    metanoia: '#twBarra{display:none}html:has(.cl3) #twBarra{display:grid}html body .cl3 .cl3-mm{display:none!important}html body .cl3{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}',
    uniendo: '#twBarra{display:none}html:has(.lc) #twBarra{display:grid}html body .lc .lc-mm{display:none!important}html body .lc{padding-bottom:calc(86px + env(safe-area-inset-bottom,0px))}'
      + 'html body .lc .lc-bot{bottom:calc(78px + env(safe-area-inset-bottom,0px))}'
  };
  var estilo = document.createElement('style'); estilo.textContent = B + (P[donde] || ''); document.head.appendChild(estilo);
  var barra = document.createElement('div'); barra.id = 'twBarra'; barra.setAttribute('role', 'navigation'); barra.setAttribute('aria-label', 'Navegación principal');
  barra.innerHTML = '<a href="../inicio/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M6 20l6-12 6 12M10 20l2-4 2 4M12 8V4l3 1.5-3 1.5"/></svg>Inicio</a>'
    + '<a class="centro" href="../mi-mapa/"' + (donde === 'mapa' ? ' aria-current="page"' : '') + '><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 20 9 7l4 7 3-4 6 10z"/></svg></span>Mapa</a>'
    + '<a id="twBarraC" href="../inicio/#cursos"' + (donde !== 'mapa' ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM8 12h8M8 16h5"/></svg><em style="font-style:normal">Mis cursos</em></a>';
  function poner() {
    document.body.appendChild(barra);
    var S = window.TW_SESION; if (!S || typeof S.listo !== 'function') return;
    S.listo().then(function () {
      var u = S.usuario(); if (!u) return;
      var g = null; try { g = JSON.parse(localStorage.getItem('tw_barra') || 'null'); } catch (e) {}
      if (!g || g.u !== u.uid || !/^(metanoia|uniendo-caminos|inicio)\//.test(g.h || '')) return;
      var a = barra.querySelector('#twBarraC'); a.setAttribute('href', '../' + g.h); a.querySelector('em').textContent = String(g.t || 'Mis cursos').slice(0, 24);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
