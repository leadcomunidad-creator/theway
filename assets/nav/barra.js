/* La barra inferior de THE WAY (Inicio · Mapa · curso), la misma en Mi Mapa y en la presentación de cada curso (1-dic-2026, Juan).
   El Inicio deja anotado en este aparato cuál es el curso del tercer botón (tw_barra). Aquí solo se lee: no toca el avance. */
(function () { 'use strict';
  var yo = document.currentScript, donde = (yo && yo.getAttribute('data-donde')) || '';
  var B = '#twBarra{position:fixed;left:0;right:0;bottom:0;z-index:200;height:calc(78px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;padding:0 10px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box;background:#080C12;border-top:1px solid rgba(200,168,75,.22);font-family:"DM Sans",system-ui,sans-serif}'
    + '#twBarra a{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;min-height:44px;font-size:12px;font-weight:500;line-height:1.2;color:#98A8B2!important;text-decoration:none;text-align:center}'
    + '#twBarra svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}'
    + '#twBarra a[aria-current]{color:#DEC06A!important;font-weight:700}#twBarra a,.scales button{-webkit-tap-highlight-color:transparent}'
    + '#twBarra .centro span{width:60px;height:60px;margin-top:-30px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#24364C,#0F1A27);border:2px solid #C8A84B;color:#DEC06A}#twBarra .centro svg{width:30px;height:30px}'
    + '@media (orientation:landscape) and (min-width:700px){#twBarra{left:50%;right:auto;transform:translateX(-50%);top:9px;bottom:auto;height:auto;display:flex;gap:4px;align-items:center;padding:3px;background:rgba(8,12,18,.94);border:1px solid rgba(200,168,75,.3);border-radius:99px;white-space:nowrap}#twBarra a{flex-direction:row;justify-content:center;gap:8px;min-height:40px;padding:0 16px;border-radius:99px;font-size:14px}#twBarra a[aria-current]{background:#C8A84B;color:#100A00!important}#twBarra .centro span{width:auto;height:auto;margin:0;border:0;background:none;color:inherit}#twBarra svg,#twBarra .centro svg{width:19px;height:19px}}';
  var P = {
    /* Mi Mapa: las vistas son botones como los del Inicio; la barra común está siempre. */
    mapa: '#twBarra{display:grid}html body #twIni,html body #lec#lec,html body .dock .lec,html body .vsw.vsw,html body #hudP{display:none!important}'
      + '@media (orientation:landscape) and (min-width:700px){#twBarra{display:flex}}'
      /* botones de vistas */
      + 'html body .scales.scales button{display:flex!important;flex-direction:column!important;align-items:center;justify-content:center;gap:6px!important;min-height:0!important;padding:0!important;background:none!important;border:0!important;color:#C9D2D8!important;font-size:12px!important;font-weight:500}'
      + 'html body .scales.scales button svg{box-sizing:border-box;width:100%!important;height:50px!important;padding:13px;border-radius:16px;background:#111C28;border:1px solid rgba(255,255,255,.1);stroke:#DEC06A!important}'
      + 'html body .scales.scales button[aria-selected=true]{color:#DEC06A!important;font-weight:700}html body:not(.fm) .scales.scales button[aria-selected=true] svg{background:#C8A84B;border-color:#C8A84B;stroke:#100A00!important}'
      /* celular y tableta */
      + '@media(max-width:899px){html body .dock{bottom:calc(78px + env(safe-area-inset-bottom,0px))!important;background:none!important}html body .navwrap{padding:0!important;background:none!important;border:0!important}'
      + 'html body .navwrap .scales.scales{flex:1;display:grid!important;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;max-width:680px;margin:0 auto!important;padding:10px 16px!important;background:linear-gradient(transparent,rgba(8,12,18,.94) 30%)!important}'
      + 'html body #pop#pop#pop.v3def{display:none!important}html body #pop#pop#pop{bottom:calc(174px + env(safe-area-inset-bottom,0px))!important}html[data-sin] body #twRuta#twRuta{bottom:calc(174px + env(safe-area-inset-bottom,0px))}}'
      /* horizontal pequeño: la barra va arriba, las vistas abajo */
      + '@media (orientation:landscape) and (min-width:700px) and (max-width:899px){html body .dock{bottom:0!important}html body .navwrap .scales.scales{max-width:460px;padding:6px 12px!important}html body .scales.scales button svg{height:38px!important;padding:8px}html body #pop#pop#pop{bottom:84px!important}html[data-sin] body #twRuta#twRuta{bottom:84px}}'
      /* computador y tableta horizontal grande (la barra de arriba del mapa no debe «atrapar» las vistas; sin segundo botón de continuar) */
      + '@media(min-width:900px){html body nav{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;filter:none!important;transform:none!important}html body #pop#pop#pop.v3def #pL{display:none!important}}'
      + '@media(min-width:900px){html[data-piel=v3] body nav .scales.scales{position:fixed!important;z-index:160;left:calc((100vw - var(--v3pw,0px))/2);bottom:16px;transform:translateX(-50%);display:grid!important;grid-template-columns:repeat(4,104px);gap:10px;padding:10px!important;background:rgba(8,12,18,.82)!important;border-radius:22px!important}}'
      + '@media(min-width:900px) and (orientation:portrait){html[data-piel=v3] body nav .scales.scales{bottom:calc(92px + env(safe-area-inset-bottom,0px))}}',
    /* Presentación de Metanoia: sin «Mi Mapa», con la barra. Dentro de una jornada no aparece. */
    metanoia: '#twBarra{display:none}html:has(.cl3) #twBarra{display:grid}html body .cl3 .cl3-mm{display:none!important}html body .cl3{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}',
    uniendo: '#twBarra{display:none}html:has(.lc) #twBarra{display:grid}html body .lc .lc-mm{display:none!important}html body .lc{padding-bottom:calc(86px + env(safe-area-inset-bottom,0px))}'
      + 'html body .lc .lc-bot{bottom:calc(78px + env(safe-area-inset-bottom,0px))}'
  };
  var dentro = donde === 'mapa' && window.top !== window.self;
  if (dentro) {
    var base = document.createElement('base'); base.target = '_top'; document.head.appendChild(base);
    P.mapa += '#twBarra{display:none!important}'
      + '@media(max-width:899px){html body .dock{bottom:0!important}html body #pop#pop#pop{bottom:96px!important}html[data-sin] body #twRuta#twRuta{bottom:96px}html body.fm .fi{padding-bottom:110px!important}}'
      + '@media(min-width:900px){html[data-piel=v3] body nav .scales.scales{bottom:16px!important}}';
  }
  var estilo = document.createElement('style'); estilo.textContent = B + (P[donde] || ''); document.head.appendChild(estilo);
  var barra = document.createElement('div'); barra.id = 'twBarra'; barra.setAttribute('role', 'navigation'); barra.setAttribute('aria-label', 'Navegación principal');
  barra.innerHTML = '<a href="../inicio/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M6 20l6-12 6 12M10 20l2-4 2 4M12 8V4l3 1.5-3 1.5"/></svg>Inicio</a>'
    + '<a class="centro" href="../inicio/#mapa"' + (donde === 'mapa' ? ' aria-current="page"' : '') + '><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 20 9 7l4 7 3-4 6 10z"/></svg></span>Mapa</a>'
    + '<a id="twBarraC" href="../inicio/#cursos"' + (donde !== 'mapa' ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM8 12h8M8 16h5"/></svg><em style="font-style:normal">Mis cursos</em></a>';
  function poner() {
    if (dentro) return;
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
