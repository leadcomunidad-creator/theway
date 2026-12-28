/* 28-dic-2026 · Cerrar sesión en THE WAY: el mismo cuadro y el mismo final (la entrada) desde cualquier pantalla.
   Sirve para todo botón con id="salir" o data-cerrar-sesion. Va después de cuenta27.js y de compartido/sesion.js. */
(function () { 'use strict';
  var raiz = document.currentScript.src.replace(/diseno\/salida\.js.*$/, '');
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#salir,[data-cerrar-sesion]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    CUENTA27.cerrar('#E6B24C', function () {
      if (window.TW_ANTES_DE_SALIR) window.TW_ANTES_DE_SALIR();
      return window.TW_SESION.salir().then(function () {
        ['tw_nick', 'tw_inicio_ultimo', 'tw_barra', 'tw_metanoia_ret'].forEach(function (k) { try { localStorage.removeItem(k); } catch (x) {} });
        location.href = raiz; return new Promise(function () {});
      });
    });
  }, true);
})();
