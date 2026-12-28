/* 28-dic-2026 · La transición: la cremallera se abre y uno sale al camino.
   TWABRE.puerta(): deja quieto el dibujo de la portada mientras cambia de página (recién ingresa).
   TWABRE.empieza(): en el inicio, una sola vez cada que se abre la app. El mismo ritmo de STARS y BOOKCLUB, recién ingrese o ya tenga su cuenta:
   quieto 0,5 s, se mueve 2,2 s, descansa 0,7 s y sube como un telón.
   TWABRE.lista(): el inicio ya está pintado; se va apenas termine el movimiento. */
(function(){
var N='#1B2145',K='#F2EDE4',SENDA='M178 684Q134 710 131 745Q130 800 165 880Q200 960 215 1100H560Q420 900 290 815Q204 762 213 719Q222 700 243 684Z',caja=null,fin=0,avisado=false,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
function lee(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
function pon(k,v){try{v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}
function mezcla(a,b,t){return a+(b-a)*t}
function suave(t){return t<0?0:t>1?1:t*t*(3-2*t)}
function curva(p,t){return[(1-t)*(1-t)*p[0]+2*t*(1-t)*p[2]+t*t*p[4],(1-t)*(1-t)*p[1]+2*t*(1-t)*p[3]+t*t*p[5]]}
function q(p){return'M'+p[0]+' '+p[1]+'Q'+p[2]+' '+p[3]+' '+p[4]+' '+p[5]}
function dientes(p,lado){
  var o='',d=9,L=0,a=curva(p,0),n=260,i,b,g;
  for(i=1;i<=n;i++){b=curva(p,i/n);L+=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(L>=d){g=Math.atan2(b[1]-a[1],b[0]-a[0])*57.2958;o+='<rect x="-2.1" y="'+(lado>0?-7.2:-.8)+'" width="4.2" height="8" rx="1.4" fill="'+K+'" transform="translate('+b[0].toFixed(1)+' '+b[1].toFixed(1)+') rotate('+g.toFixed(1)+')"/>';d+=8.6}
    a=b}
  return o}
/* la misma carpa de la portada, con la abertura que se le pida */
function carpa(ap,xi,xo,ci,co,lado){
  var iz=[195,ap,195-ci,490,195-xi,684],de=[195,ap,195+ci,490,195+xi,684],y,k=0,
  r='<path d="'+q(iz)+'H'+(195-xo)+'Q'+(195-co)+' 500 195 262Z" fill="#FF7F57"/><path d="'+q(de)+'H'+(195+xo)+'Q'+(195+co)+' 500 195 262Z" fill="#E2683F"/>'
  +'<path d="M195 '+Math.min(299,ap)+'V'+ap+'" stroke="'+N+'" stroke-width="12" stroke-linecap="round"/><path d="'+q(iz)+q(de)+'" stroke="'+N+'" stroke-width="10" fill="none"/>'+dientes(iz,1)+dientes(de,-1);
  for(y=299;y<ap-4;y+=4.6)r+='<rect x="'+(k++%2?189.6:193.4)+'" y="'+y+'" width="7" height="3.6" rx="1.3" fill="'+K+'"/>';
  return[r+'<g transform="translate(195 '+ap+')"><path d="M-9 -15H9L13 9Q0 15 -13 9Z" fill="'+K+'" stroke="'+N+'" stroke-width="3" stroke-linejoin="round"/><g transform="rotate(9)"><path d="M0 -4V13" stroke="'+N+'" stroke-width="7" stroke-linecap="round"/><path d="M0 -4V13" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/><path d="M-7 13H7L9 45Q0 53 -9 45Z" fill="#6CC0C4" stroke="'+N+'" stroke-width="3" stroke-linejoin="round"/><circle cy="39" r="3.6" fill="'+N+'"/></g></g>',
    'M195 '+ap+'Q'+(195-ci)+' 490 '+(195-xi)+' 684H'+(195-xi-lado)+'V1700H'+(195+xi+lado)+'V684H'+(195+xi)+'Q'+(195+ci)+' 490 195 '+ap+'Z']}
function donde(ancha){/* escala y lugar del dibujo tal como está en la portada */
  var W=innerWidth,H=innerHeight,w=ancha?236:169,vw=2*w+44,g=null;try{g=JSON.parse(lee('tw_abre'))}catch(e){}
  if(!g||g.W!==W||g.H!==H)g=ancha?{x:W*.46,y:84,w:W*.54,h:H-84-Math.max(56,Math.min(96,H*.09))}:{x:0,y:H*.27,w:W,h:H*.73-(W<540?98:122)};
  var s=Math.min(g.w/vw,g.h/490);return{s:s,x:g.x+g.w/2-195*s,y:g.y+g.h-716*s}}
function monta(){
  var ancha=innerWidth>=900||innerHeight<=500&&innerWidth>=540,P=donde(ancha),base=TW27.escena(ancha),d=document.createElement('div'),W=innerWidth,H=innerHeight;
  d.innerHTML=base;var svg=d.firstChild,clip=svg.querySelector('clipPath path'),paisaje=svg.querySelector('g[clip-path]'),vientos=svg.querySelector('path');
  var h=[].slice.call(svg.childNodes),i=h.indexOf(paisaje);h=h.slice(i+1);
  /* las telas y la cremallera se dibujan aquí; el piso, las botas, la lámpara y el morral se quedan los de la portada */
  var corte=0;h.forEach(function(e,j){if(/translate\(195 338\)/.test(e.getAttribute&&e.getAttribute('transform')||''))corte=j+1});h.slice(0,corte).forEach(function(e){e.remove()});h=h.slice(corte);
  var cielo=paisaje.querySelector('rect');cielo.setAttribute('y',-900);cielo.setAttribute('height',1620);
  var ns='http://www.w3.org/2000/svg',m=document.createElementNS(ns,'g'),telas=document.createElementNS(ns,'g'),suelo=document.createElementNS(ns,'g'),verde=document.createElementNS(ns,'rect'),bajo=document.createElementNS(ns,'rect');
  function caja4(e,y,c){e.setAttribute('x',-3000);e.setAttribute('y',y);e.setAttribute('width',6400);e.setAttribute('height',1600);e.setAttribute('fill',c)}
  caja4(verde,684,'#A3CC72');caja4(bajo,684,N);cielo.setAttribute('x',-3000);cielo.setAttribute('width',6400);
  /* el prado va de lado a lado, por fuera de la abertura: es lo que queda a la vista cuando cae el piso de la carpa */
  svg.insertBefore(verde,paisaje);
  /* las lomas siguen hasta los bordes en pantallas anchas */
  [[640,'#6CC0C4'],[670,'#A3CC72']].reverse().forEach(function(l){var e=document.createElementNS(ns,'path');e.setAttribute('d','M-3000 '+l[0]+'H-399V1700H-3000ZM789 '+l[0]+'H3400V1700H789Z');e.setAttribute('fill',l[1]);paisaje.insertBefore(e,cielo.nextSibling)});
  /* el camino baja completo hasta los pies */
  var senda=document.createElementNS(ns,'path');senda.setAttribute('d',SENDA);senda.setAttribute('fill',K);
  var pasto=document.createElementNS(ns,'rect');pasto.setAttribute('x',60);pasto.setAttribute('y',684);pasto.setAttribute('width',330);pasto.setAttribute('height',400);pasto.setAttribute('fill','#A3CC72');paisaje.appendChild(pasto);paisaje.appendChild(senda);suelo.appendChild(bajo);h.forEach(function(e){suelo.appendChild(e)});
  while(svg.firstChild)m.appendChild(svg.firstChild);m.appendChild(telas);m.appendChild(suelo);svg.appendChild(m);
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('style','display:block');svg.removeAttribute('class');svg.setAttribute('aria-hidden','true');
  caja=document.createElement('div');caja.id='twabre';caja.setAttribute('role','status');caja.setAttribute('aria-label','Abriendo THE WAY');
  caja.style.cssText='position:fixed;inset:0;z-index:99999;overflow:hidden;background:'+N;caja.appendChild(svg);document.body.appendChild(caja);
  var F=Math.max(W/860,H/470),X0=ancha?228:163,O0=ancha?286:221,C0=ancha?72:46,D0=ancha?152:122;
  return function(t){
    var a=suave(t/.62),z=suave((t-.3)/.7),c=carpa(mezcla(338,274,suave(t/.4)),mezcla(X0,760,a),mezcla(O0,860,a),mezcla(C0,420,a),mezcla(D0,520,a),2600*suave((t-.16)/.34)),s=mezcla(P.s,F,z);
    telas.innerHTML=c[0];clip.setAttribute('d',c[1]);telas.setAttribute('opacity',1);
    /* la cámara avanza hacia la montaña: al final el camino llena la pantalla */
    m.setAttribute('transform','translate('+mezcla(P.x,W/2-196*F,z)+' '+mezcla(P.y,H/2-505*F,z)+') scale('+s+')');
    var sube='translate(0 '+(-520*suave((t-.36)/.55))+')';telas.setAttribute('transform',sube);clip.setAttribute('transform',sube);suelo.setAttribute('transform','translate(0 '+(760*suave((t-.06)/.6))+')')}}
function sale(){if(!caja)return;var c=caja;caja=null;c.style.pointerEvents='none';
  if(quieto||!c.animate){c.remove();return}
  c.animate([{transform:'none'},{transform:'translateY(-100%)'}],{duration:650,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).onfinish=function(){c.remove()}}
window.TWABRE={
  puerta:function(){var a=[].slice.call(document.querySelectorAll('.e27-a>div')).filter(function(e){return e.offsetWidth})[0];if(!a)return;var r=a.getBoundingClientRect();
    pon('tw_abre',JSON.stringify({x:r.left,y:r.top,w:r.width,h:r.height,W:innerWidth,H:innerHeight}));if(!caja)monta()(0)},
  empieza:function(){
    if(lee('tw_abierta')&&!lee('tw_abre'))return;
    var dibuja=monta(),t0=0;pon('tw_abre',null);pon('tw_abierta','1');dibuja(quieto?1:0);
    if(quieto){fin=1;setTimeout(function(){fin=2;if(avisado)sale()},300);return}
    fin=1;requestAnimationFrame(function paso(n){if(!t0)t0=n;var m=n-t0,t=Math.max(0,Math.min(1,(m-500)/2200));if(m<2800)dibuja(t);if(m<3400)requestAnimationFrame(paso);else{fin=2;if(avisado)sale()}})},
  lista:function(){avisado=true;if(fin!==1)sale()}};
})();
