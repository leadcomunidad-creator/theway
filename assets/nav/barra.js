/* La barra inferior de THE WAY (Inicio · Mapa · curso), la misma en Mi Mapa y en la presentación de cada curso (1-dic-2026, Juan).
   El Inicio deja anotado en este aparato cuál es el curso del tercer botón (tw_barra). Aquí solo se lee: no toca el avance. */
(function () { 'use strict';
  var yo = document.currentScript, donde = (yo && yo.getAttribute('data-donde')) || '';
  var B = '#twBarra{position:fixed;left:0;right:0;bottom:0;z-index:200;height:calc(74px + env(safe-area-inset-bottom,0px));display:flex;justify-content:space-around;align-items:center;padding:0 0 env(safe-area-inset-bottom,0px);box-sizing:border-box;background:#1B2145;font-family:Outfit,system-ui,sans-serif}'
    + '#twBarra a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:96px;min-height:56px;font-size:13px;font-weight:600;line-height:1.45;color:#B9BEDC!important;text-decoration:none;text-align:center;-webkit-tap-highlight-color:transparent}'
    + '#twBarra svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}#twBarra a[aria-current]{color:#E6B24C!important}#twBarra span{display:contents}#twBarra.cuatro a{min-width:min(96px,24vw)}'
    + '@media(min-width:600px){#twBarra{height:calc(86px + env(safe-area-inset-bottom,0px));justify-content:center;gap:clamp(20px,9vw,150px)}#twBarra a,#twBarra.cuatro a{font-size:16px;min-width:150px}#twBarra svg{width:28px;height:28px}}'
    /* mismas medidas que diseno/marco27.css */
    + '@media(min-width:600px) and (orientation:portrait){#twBarra{height:calc(100px + env(safe-area-inset-bottom,0px));justify-content:space-around;gap:0;padding-left:60px;padding-right:60px}#twBarra a,#twBarra.cuatro a{font-size:17px;gap:6px}#twBarra svg{width:31px;height:31px}}'
    + '@media(max-height:700px) and (orientation:portrait) and (max-width:599px){#twBarra{height:calc(64px + env(safe-area-inset-bottom,0px))}}@media(orientation:landscape) and (min-width:700px) and (max-height:520px){#twBarra{height:56px}#twBarra a,#twBarra.cuatro a{flex-direction:row;min-height:44px;font-size:14px}#twBarra svg{width:20px;height:20px}}';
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
    metanoia: '#twBarra{display:none}html:has(.cl3) #twBarra{display:flex}html body .cl3 .cl3-mm{display:none!important}html body .cl3{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}',
    /* La señal del camino y la lista de cursos (29-dic-2026, Juan). En la inscripción de un curso no sale. */
    senal: '#twBarra{display:none}html:has(.senal27) #twBarra{display:flex}html body.senal27{padding-bottom:calc(74px + env(safe-area-inset-bottom,0px))!important}@media(min-width:600px){html body.senal27{padding-bottom:calc(86px + env(safe-area-inset-bottom,0px))!important}}',
    /* Jesús Es: solo en la portada; dentro de un día y en el eBook no sale. */
    jesus: 'body.dentro #twBarra{display:none}',
    uniendo: '#twBarra{display:none}html:has(.lc) #twBarra{display:flex}html body .lc .lc-mm{display:none!important}html body .lc{padding-bottom:calc(86px + env(safe-area-inset-bottom,0px))}'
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
    + '<a class="centro" href="../inicio/#mapa"' + (donde === 'mapa' ? ' aria-current="page"' : '') + '><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5zM9 4v13M15 6.5v13"/></svg></span>Mapa</a>'
    + '<a id="twBarraC" href="../inicio/#cursos"' + (donde !== 'mapa' && donde !== 'senal' ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM8 12h8M8 16h5"/></svg><em style="font-style:normal">Mis cursos</em></a>';
  function poner() {
    if (dentro) return;
    document.body.appendChild(barra);
    conSesion(0);
  }
  /* Metanoia carga la sesión un momento después: se espera hasta 9 segundos */
  function conSesion(n) {
    var S = window.TW_SESION; if (!S || typeof S.listo !== 'function') { if (n < 30) setTimeout(function () { conSesion(n + 1); }, 300); return; }
    S.listo().then(function () {
      var u = S.usuario(); if (!u) return;
      var g = null; try { g = JSON.parse(localStorage.getItem('tw_barra') || 'null'); } catch (e) {}
      if (!g || g.u !== u.uid || !/^(metanoia|uniendo-caminos|inicio)\//.test(g.h || '')) return;
      if (g.e) { barra.insertAdjacentHTML('beforeend', '<a href="../acompanar/"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-4 2.8-6.4 6.5-6.4s6.5 2.4 6.5 6.4M15.5 4.9a3.4 3.4 0 0 1 0 6.2M18 14.2c2.2.9 3.5 2.9 3.5 5.8"/></svg>Mi gente</a>'); barra.className = 'cuatro'; }
      var a = barra.querySelector('#twBarraC'); a.setAttribute('href', '../' + g.h); a.querySelector('em').textContent = String(g.t || 'Mis cursos').slice(0, 24);
    }).catch(function () {});
  }
  if (document.readyState === 'loading' && donde !== 'senal') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
