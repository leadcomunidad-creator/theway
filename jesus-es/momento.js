/* Jesús Es · los espacios especiales, iguales en el eBook y en la App (30-dic-2026).
   Día 9: lo escrito queda cubierto por PAGADO · Día 18: se desvanece y queda «Tu vida está en Cristo» · Día 20: aparecen juntas las dos respuestas.
   También el minuto en silencio. B: {valor(k), escribe(k,v), cambia()} */
window.JE_MOMENTO=function(raiz,B){'use strict';
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function ver(){raiz.querySelectorAll('.campo[data-fin]').forEach(function(c){var t=c.querySelector('textarea'),k=t.dataset.campo,si=B.valor(k+':listo')==='1',f=c.dataset.fin,r=c.querySelector('.res'),b=c.querySelector('[data-listo]');
  c.classList.toggle('fin',si);b.textContent=si?'Volver a escribir':'Listo';
  r.innerHTML=!si?'':f==='pagado'?'<b class="sello">PAGADO</b>':f==='cristo'?'<b class="queda">Tu vida está en Cristo.</b>':'<div class="dos"><p><small>El primer día</small>Jesús es <b>'+(esc((B.valor('d1:a')||'').trim())||'______')+'</b></p><p><small>Hoy</small>Jesús es <b>'+(esc((B.valor(k)||'').trim())||'______')+'</b></p></div>'})}
raiz.addEventListener('click',function(e){var b=e.target.closest('[data-listo]'),p=e.target.closest('[data-pausa]');
  if(b){var k=b.closest('.campo').querySelector('textarea').dataset.campo;B.escribe(k+':listo',B.valor(k+':listo')==='1'?'':'1');ver();if(B.cambia)B.cambia();return}
  if(p&&!p.classList.contains('va')){var s=p.querySelector('span'),ini=Date.now();p.classList.add('va');s.textContent='Aquí, con Él';
    var t=setInterval(function(){if(!p.isConnected||Date.now()-ini>=60000){clearInterval(t);p.classList.remove('va');p.classList.add('ya');s.textContent='Quedarme otro minuto'}},300)}});
ver();return{ver:ver}};
