/* 28-dic-2026 · Entrar y salir igual en STARS, THE WAY y BOOKCLUB (pedido de Juan). Este archivo es el mismo en las tres apps.
   CUENTA27.cerrar(color, hacer): pregunta «¿Cerrar sesión?» y, si la persona confirma, llama a hacer() (promesa).
   CUENTA27.aviso(texto): mensaje corto abajo, 6 segundos. */
(function () { 'use strict';
  var N = '#1B2145', K = '#F2EDE4', reloj = 0;
  function estilo() {
    if (document.getElementById('cta27css')) return;
    var s = document.createElement('style'); s.id = 'cta27css';
    s.textContent = '#cta27{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:rgba(20,25,54,.78)}'
      + '#cta27 .c{box-sizing:border-box;width:100%;max-width:380px;padding:30px 26px 26px;border-radius:28px;background:var(--cta);color:' + N + ';text-align:center}'
      + '#cta27 h2{margin:0;padding:0;font:800 32px/1.02 "Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.04em;color:' + N + '}'
      + '#cta27 p{margin:12px 0 24px;padding:0;font:400 17px/1.45 Outfit,system-ui,sans-serif;color:' + N + '}'
      + '#cta27 button{display:block;box-sizing:border-box;width:100%;height:56px;margin:0;padding:0 20px;border:2px solid ' + N + ';border-radius:99px;background:' + N + ';color:' + K + ';font:600 17px/1 Outfit,system-ui,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer}'
      + '#cta27 button+button{margin-top:10px;background:transparent;color:' + N + '}#cta27 button:focus-visible{outline:3px solid ' + K + ';outline-offset:2px}#cta27 button:disabled{cursor:default}'
      + '@media(min-width:700px) and (min-height:600px){#cta27 .c{max-width:460px;padding:40px 38px 36px;border-radius:34px}#cta27 h2{font-size:42px}#cta27 p{font-size:20px;margin:14px 0 28px}#cta27 button{height:62px;font-size:19px}}'
      + '#cta27av{position:fixed;left:50%;bottom:calc(116px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483001;box-sizing:border-box;width:max-content;max-width:min(92vw,440px);padding:14px 20px;border-radius:18px;background:' + K + ';color:' + N + ';border:2px solid ' + N + ';font:500 16px/1.4 Outfit,system-ui,sans-serif;text-align:center}';
    document.head.appendChild(s);
  }
  function aviso(texto) {
    estilo(); var e = document.getElementById('cta27av');
    if (!e) { e = document.createElement('div'); e.id = 'cta27av'; e.setAttribute('role', 'alert'); document.body.appendChild(e); }
    e.textContent = texto; e.hidden = false; e.style.display = ''; clearTimeout(reloj); reloj = setTimeout(function () { e.style.display = 'none'; }, 6000);
  }
  function cerrar(color, hacer) {
    if (document.getElementById('cta27')) return;
    estilo(); var antes = document.activeElement, d = document.createElement('div'), ocupado = false;
    d.id = 'cta27'; d.style.setProperty('--cta', color);
    d.innerHTML = '<div class="c" role="dialog" aria-modal="true" aria-labelledby="cta27t" aria-describedby="cta27p"><h2 id="cta27t">¿Cerrar sesión?</h2><p id="cta27p">Para volver, ingresa con tu misma cuenta de Google.</p><button type="button">Cerrar sesión</button><button type="button">Cancelar</button></div>';
    var b = d.querySelectorAll('button');
    function quita() { document.removeEventListener('keydown', tecla, true); d.remove(); if (antes && antes.focus && antes.isConnected) antes.focus({ preventScroll: true }); }
    function tecla(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (!ocupado) quita(); }
      else if (e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); b[document.activeElement === b[0] ? 1 : 0].focus(); }
    }
    d.addEventListener('click', function (e) {
      e.stopPropagation(); if (ocupado) return;
      if (e.target === d || e.target === b[1]) return quita();
      if (e.target !== b[0]) return;
      ocupado = true; b[0].textContent = 'Cerrando…'; b[0].disabled = b[1].disabled = true;
      Promise.resolve().then(hacer).then(quita, function (x) { console.error(x); quita(); aviso('No pudimos cerrar la sesión. Inténtalo de nuevo.'); });
    });
    document.addEventListener('keydown', tecla, true); document.body.appendChild(d); b[1].focus({ preventScroll: true });
  }
  window.CUENTA27 = { aviso: aviso, cerrar: cerrar, FALLO: 'No pudimos completar el ingreso. Inténtalo de nuevo.' };
})();
