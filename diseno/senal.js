/* THE WAY 2027 · «La señal del camino»: la pantalla de «Empezar hoy» (escogida por Juan el 28-dic-2026).
   Solo dibuja: no lee ni guarda nada. La usa inscripcion/index.html. */
(function(){'use strict';
var N='#1B2145',N2='#2A3263',N3='#3A4275',K='#F2EDE4',L='#97A4E6',T='#6CC0C4',V='#A3CC72',M='#E6B24C',C='#FF7F57',S='#141936',B="'Bricolage Grotesque',sans-serif",O='Outfit,sans-serif';
function g(x,y,s,b,r){return'<g transform="translate('+x+' '+y+') scale('+s+')'+(r?' rotate('+r+')':'')+'">'+b+'</g>'}
function p(d,f,x){return'<path d="'+d+'" fill="'+(f||'none')+'" '+(x||'')+'/>'}
function r(x,y,w,h,q,f){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'"/>'}
function c(x,y,q,f,z){return'<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+f+'" '+(z||'')+'/>'}
function t(x,y,s,q,f,w,m){return'<text x="'+x+'" y="'+y+'" fill="'+f+'" style="font:'+(w||600)+' '+q+'px '+(w===800?B:O)+(w===800?';letter-spacing:-.035em':'')+'" '+(m||'')+'>'+s+'</text>'}
function st(col,w,x){return'stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(x||'')}
function pino(x,y,s){return g(x,y,s,r(-3,-12,6,14,1,N)+p('M-21-8L0-46L21-8Z','#2F6B57')+p('M-16-27L0-62L16-27Z','#2F6B57')+p('M0-62L16-27H6L21-8H0Z','#265847'))}
/* lo mismo que hay en la carpa: botas, lámpara y morral */
var bota='<path d="M0 -62H32V-32Q36 -20 52 -17Q63 -14 63 -2V2H0Z" fill="F"/><rect x="-3" y="-68" width="38" height="15" rx="7" fill="#F2EDE4"/><path d="M0 0H65V9H0Z" fill="#141936"/><path d="M18 -42H33M20 -32H36" stroke="#1B2145" stroke-width="3" stroke-linecap="round"/>';
var botas=g(36,-9,1,bota.replace('F','#C58F2C'))+g(0,-9,1,bota.replace('F',M));
var lamp=p('M-14 -54Q0 -82 14 -54','none',st(N,3.5))+r(-18,-56,36,9,4,C)+r(-14,-47,28,36,0,K)+p('M0 -43Q9 -30 0 -17Q-9 -30 0 -43Z',C)+r(-18,-11,36,11,4,C);
var morral=p('M4 -92Q28 -122 52 -92','none',st(N,6))+r(-14,-94,84,94,22,T)+r(-14,-94,84,42,20,'#4FA5A9')+r(0,-42,56,32,9,K)+'<rect x="4" y="-38" width="48" height="24" rx="6" fill="none" stroke="#C9C1B1" stroke-width="1.6" stroke-dasharray="4 3.4"/>'+r(22,-62,12,24,4,M)+r(-20,-110,96,22,11,L)+c(-8,-99,7,'#7F8CD4')+r(8,-112,7,26,2,N)+r(41,-112,7,26,2,N);
var pajaro=p('M-15 -4L-31 -11L-28 -1Z',N2)+p('M-18 -6Q-14 -24 4 -24Q18 -23 18 -10Q15 2 0 2Q-13 2 -18 -6Z',C)+p('M-14 -9Q-3 -18 6 -10Q0 0 -14 -9Z','#D9603C')+p('M17 -16L27 -12L17 -9Z',N)+c(10,-15,2.2,N)+p('M-3 2V9M4 2V9','none',st(N,2));
/* Las escenas del viaje (29-dic-2026, Juan): el paisaje avanza con la persona. 1: sale equipada · 2: va caminando · 3: llega y arma campamento */
var vuela=p('M-15 -4L-33 -9L-29 1Z',N2)+p('M-18 -6Q-14 -20 4 -20Q18 -19 18 -9Q15 1 0 1Q-13 1 -18 -6Z',C)+p('M17 -14L27 -10L17 -7Z',N)+c(10,-13,2.2,N)+p('M-8 -13Q-16 -38 -34 -42Q-26 -14 4 -9Z','#D9603C')+p('M-2 -14Q2 -34 -8 -44Q12 -36 8 -11Z','#FF9C7C');
var carpa=p('M-62 0L0 -98L62 0Z',S,'transform="translate(0 5)"')+p('M-62 0L-6 -98H10L20 0Z',C)+p('M10 -98L72 -8L62 0H20Z','#D9603C')+p('M-32 0L-3 -70L14 0Z',N)+p('M-32 0L-3 -70L-6 -30Q-12 -8 -20 0Z','#FF9C7C')+p('M-6 -98L-11 -107M10 -98L15 -107','none',st(N,4))+p('M-62 0L-74 7M62 0L77 5','none',st(N,2.6));
var fogata='<ellipse cx="0" cy="1" rx="32" ry="7" fill="#6E9A45"/>'+p('M0 -52Q21 -30 18 -14Q15 0 0 0Q-15 0 -18 -14Q-18 -25 -9 -32Q-6 -24 -1 -24Q-8 -39 0 -52Z',C)+p('M1 -28Q11 -18 9 -9Q7 0 0 0Q-9 0 -9 -10Q-8 -16 -4 -19Q-1 -15 1 -15Q4 -21 1 -28Z',M)+p('M-24 3L20 -7M24 3L-20 -7','none',st('#C58F2C',8))+[-29,-13,13,29].map(function(x,i){return'<ellipse cx="'+x+'" cy="'+(i%3?7:3)+'" rx="8" ry="5.5" fill="'+(i%2?K:'#CFC7B7')+'"/>'}).join('');
/* cada cosa con su centro y su alto, para voltearla o parar el pájaro encima */
var COSA={botas:[botas,50,-78],lamp:[lamp,0,-76],morral:[morral,28,-111],carpa:[carpa,2,-105],fogata:[fogata,0,-56],pajaro:[pajaro,0,-26]};
function pon(k,x,y,z,m){return'<g transform="translate('+x+' '+y+') scale('+(m?-z:z)+' '+z+') translate('+-COSA[k][1]+' 0)">'+COSA[k][0]+'</g>'}
/* [cosa, lugar desde el camino (celular y tableta de pie), lugar en la pantalla acostada, tamaño, volteada]; ave: sobre qué cosa se para, 'suelo' o 'vuela' */
var ESC={
 '20':{luz:0,ave:0,C:[['morral',-118,.10,1],['botas',130,.435,.92,1],['lamp',52,.335,.92]]},
 '21':{luz:1,ave:'vuela',C:[['botas',-130,.385,.92,1],['morral',126,.11,.94,1],['lamp',-54,.49,.92]]},
 '22':{luz:0,ave:'suelo',C:[['lamp',-142,.075,1],['morral',-88,.135,.9],['botas',124,.43,.92]]},
 '30':{luz:2,ave:0,C:[['carpa',112,.115,1.06],['botas',-132,.38,.74],['fogata',-62,.49,.84]]},
 '31':{luz:3,ave:'suelo',C:[['carpa',-116,.41,1.06,1],['morral',128,.09,.84,1],['lamp',72,.16,.84]]},
 '32':{luz:2,ave:'vuela',C:[['carpa',116,.11,1],['fogata',-122,.44,1]]}};
/* los parches de cada letrero, con la puntada del morral */
function sello(f,b,i){return c(0,4,37,S)+c(0,0,37,K)+'<circle r="32.5" fill="none" stroke="#C9C1B1" stroke-width="2" stroke-dasharray="5 4"/><clipPath id="s'+i+'"><circle r="28"/></clipPath><g clip-path="url(#s'+i+')">'+r(-30,-30,60,60,0,f)+b+'</g>'}
var SE={camino:sello('#CFE8E6',c(-13,-12,7,'#F6DDA0')+p('M-34 26L-8 -3L2 8L6 -18L36 26Z','none')+p('M-32 24L-14 -2L-6 8L5 -20L32 24Z',L)+p('M5 -20L32 24H8L10 2Z','#7F8CD4')+p('M5 -20L14 -5L9 -8L5 -3L0 -8L-1 -5Z','#fff')+p('M-32 14Q-10 6 8 14T34 10V32H-32Z',V)+p('M6 2Q0 8 6 12Q14 17 0 21Q-8 25 -4 32H10Q4 27 12 22Q20 15 11 10Q6 7 9 2Z',C),1),
brujula:sello('#4FA5A9',r(-5,-27,10,8,3,N)+c(0,2,21,N)+c(0,2,16,K)+p('M0 -11V-8M0 12V15M-13 2H-10M10 2H13','none',st(N,2))+p('M8 -7L3.5 5L-3.5 -1Z',C)+p('M-8 11L3.5 5L-3.5 -1Z',N)+c(0,2,2.2,K),2),
navaja:sello('#F6DDA0',g(0,3,1,p('M-9 -6L-20 -19Q-14 -24 -9 -19L1 -7Z','#CFC7B7')+p('M3 -6V-25Q12 -20 11 -6Z','#D8CFBF')+p('M14 -4L22 -17L26 -13L20 -2Z','#CFC7B7')+r(-20,-8,40,17,8.5,'#D9603C')+r(-20,-8,40,12,6,C)+c(-13,0,2.4,N)+c(13,0,2.4,N)+p('M-3 -1H3M0 -4V2','none',st(K,2.4)),-8),3),
fuego:sello('#1B2145',p('M0 -24Q17 -6 14 8Q12 22 0 22Q-12 22 -14 8Q-14 -2 -7 -8Q-5 -1 -1 -1Q-6 -13 0 -24Z',C)+p('M1 -4Q9 4 7 12Q5 19 0 19Q-7 19 -7 11Q-6 6 -3 3Q-1 7 1 7Q3 2 1 -4Z',M)+p('M-17 25L15 18M17 25L-15 18','none',st('#C58F2C',5)),4),
corazon:sello('#F6DDA0',p('M0 21Q-24 5 -20 -9Q-15 -21 0 -10Q15 -21 20 -9Q24 5 0 21Z',C)+p('M0 21Q24 5 20 -9Q15 -21 5 -13Q18 -4 0 21Z','#E0663F')+p('M-14 -6Q-12 -12 -7 -12','none',st('#FFB79F',3)),5),
bota:sello('#CFE8E6',g(-19,17,.62,bota.replace('F',M)),6),
casa:sello('#1B2145',c(14,-14,5,'#F6DDA0')+p('M-34 14Q-8 6 34 12V34H-34Z',V)+r(-13,-4,26,19,1.5,K)+p('M-18 -2L0 -19L18 -2Z',C)+p('M0 -19L18 -2H8Z','#E0663F')+r(-4,4,8,11,1,M)+p('M-4 15H4Q3 20 9 23Q14 26 10 32H-6Q-1 26 -5 22Q-8 19 -4 15Z',K),7),
brote:sello('#F6DDA0',c(0,-8,17,M)+p('M-34 13Q0 5 34 13V34H-34Z','#C58F2C')+p('M0 14Q-1 2 0 -9','none',st('#2F6B57',3.4))+p('M0 0Q-17 1 -18 -13Q-2 -13 0 0Z',V)+p('M0 -6Q2 -21 18 -20Q17 -5 0 -6Z','#86B257')+p('M-9 15Q0 9 9 15Z',N),8),
cielo:sello(T,c(8,-11,10,M)+c(-15,3,8,K)+c(-5,-2,10,K)+c(6,4,8,K)+r(-22,3,36,9,4.5,K)+p('M-34 19Q0 9 34 19V34H-34Z',V),9),
reloj:sello('#F6DDA0',r(-4,-24,8,7,2,N)+c(0,3,20,N)+c(0,3,15,K)+p('M0 3V-7M0 3L7 7','none',st(C,3.4))+c(0,3,2.4,N),10),
dialogo:sello('#CFE8E6',p('M-22 -17H4Q9 -17 9 -12V0Q9 5 4 5H-9L-17 12V5H-22Q-26 5 -26 0V-12Q-26 -17 -22 -17Z',N)+p('M-3 -5H20Q25 -5 25 0V11Q25 16 20 16H17V23L9 16H-3Q-8 16 -8 11V0Q-8 -5 -3 -5Z',C)+c(1,5.5,2.2,K)+c(8.5,5.5,2.2,K)+c(16,5.5,2.2,K),11),
cima:sello('#F6DDA0',p('M-34 28L-3 -6L28 28Z',L)+p('M-3 -6L28 28H6Z','#7F8CD4')+p('M-3 -5V-24','none',st(N,3))+p('M-3 -24L15 -18L-3 -12Z',C)+p('M-34 20Q0 12 34 20V34H-34Z',V),12),
anillos:sello('#CFE8E6','<circle cx="-8" cy="3" r="12" fill="none" '+st('#C58F2C',6)+'/><circle cx="9" cy="3" r="12" fill="none" '+st(M,6)+'/>'+p('M-8 -9A12 12 0 0 1 4 3','none',st('#C58F2C',6))+p('M9 -21L14 -16L9 -11L4 -16Z',C),13),
curita:sello('#CFE8E6',p('M0 21Q-24 5 -20 -9Q-15 -21 0 -10Q15 -21 20 -9Q24 5 0 21Z',C)+g(0,1,1,r(-16,-5,32,11,5.5,K)+r(-5,-5,10,11,0,'#D8CFBF')+c(-10,.5,1.3,N)+c(10,.5,1.3,N),-32),14)};
/* un curso que ya tiene parche lleva el suyo, el mismo del morral */
function dibujo(k){var m=/^parche:(.+)$/.exec(k||'');return m&&window.TW27?c(0,4,37,S)+'<svg x="-38" y="-38" width="76" height="78" viewBox="-2 -2 204 210">'+TW27.parche(m[1],{},0,'px').replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg>':SE[k]||SE.camino}
/* la tablita del curso gratis (30-dic-2026, Juan: «La tablita y la fogata»): 236 x 64, centrada en x=0 */
function tablita(){var d='M-116 3L114 0L118 30L115 63L-113 66L-118 34Z';return'<g transform="rotate(-1.6)">'+p(d,S,st(S,7)+' transform="translate(0 7)"')+p(d,K,st(K,7))+p('M30 57H96M24 9H84','none',st('#D8CFBF',2.4))+t(-102,24,'Empieza aquí',14,N)+t(-103,51,'Jesús Es',28,N,800)+r(28,17,78,32,16,C)+t(67,38.5,'Gratis',15.5,N,600,'text-anchor="middle"')+'</g>'+c(0,10.4,4.4,'#C9C1B1')+c(0,9,3.8,N)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function enlace(x,y,q,s,h,a){return'<a href="'+esc(h)+'"'+(/^https/.test(h)?' target="_blank" rel="noopener"':'')+'>'+r(a?x-q*3.4:x-8,y-30,q*(a?4:s.length*.62)+12,44,8,'transparent')+t(x,y,s,q,N,600,a?'text-anchor="end"':'')+'</a>'}
var MED=null;
function ancho(s){MED=MED||document.createElement('canvas').getContext('2d');MED.font='600 13.4px Outfit,sans-serif';return MED.measureText(s).width}
/* el título de un curso se achica solo si no cabe en su letrero */
function cabe(s,q,m){ancho('');MED.font='800 '+q+'px '+B;var w=MED.measureText(s).width*.965;return w>m?Math.floor(q*m/w*10)/10:q}
function letrero(x,i){var iz=x.izq,d=iz?'M34 4L346 0L343 40L346 62L342 122L36 126L3 65Z':'M0 3L311 0L343 62L308 126L4 122L0 84L4 60Z',id='ltr'+i,z=x.boton?x.h?x.boton+' →':x.boton:'',dy=!z?14:x.nota?0:8,a=iz?122:20,e=iz?74:281,w=z?ancho(z)+28:0,bq=13.4;if(w>(iz?212:218)){bq=Math.floor(134*((iz?212:218)-28)/(w-28))/10;w=iz?212:218}/* nunca se sale del letrero */
 return p(d,S,st(S,8)+' transform="translate(0 9)"')+p(d,x.col,st(x.col,8))+'<clipPath id="'+id+'"><path d="'+d+'"/></clipPath><g clip-path="url(#'+id+')">'+p('M-10 108Q90 103 180 109T360 106V140H-10Z',x.osc)+p('M-10 -10H360V7Q250 3 150 8T-10 6Z',x.cla)+
 p(iz?'M10 40H70M120 24H60M300 92Q316 84 332 92M296 98Q316 90 338 99M250 20H330M262 88H290':'M200 24H262M214 100H262M308 40H330M300 88H322M4 96Q12 90 18 97M196 92H236','none',st(x.osc,2.6))+'</g>'+
 [[173,11]].map(function(q){return c(q[0],q[1]+1.5,4.6,x.osc)+c(q[0],q[1],4,N)+c(q[0]-1,q[1]-1.2,1.2,K)}).join('')+
 t(a,30+dy,x.linea,14.5,N)+t(a,56+dy,x.titulo,cabe(x.titulo,24.5,iz?212:218),N,800)+t(a,76+dy,x.nota,Math.min(13.8,cabe(x.nota||'',15,iz?212:218)*.92),N,500)+(z?(x.h?r(a,84,w,27,13.5,x.oro?M:N):'<rect x="'+(a+1)+'" y="85" width="'+(w-2)+'" height="25" rx="12.5" fill="none" stroke="'+N+'" stroke-width="2" stroke-dasharray="5 4"/>')+t(a+w/2,102,z,bq,x.h&&!x.oro?K:N,600,'text-anchor="middle"'):'')+g(e,62,1,dibujo(x.sello))}
/* o: {t:[línea, línea], volver:[texto, enlace], ayuda:enlace, L:[tres letreros]} · W y H: la pantalla */
function senal(W,H,q0){var X=q0.L,Z=q0.m||{mar:22,cab:72,sube:10,ojo:17,h1:50},E=q0.e?ESC[q0.e[0]+''+(q0.e[0]===3?(q0.e[1]+q0.e[2])%3:q0.e[1])]:null,luz=E?E.luz:-1,ls=luz%2>0?-1:1,h=W>H,tab=!h&&W>=700,s,x0,y0,o='';
 /* el título va donde va el de Inicio (diseno/marco27.css); los letreros, debajo */
 var una=!h&&!tab&&H<700,ts=una?30:Z.h1,ty=Z.cab+Z.sube+Z.ojo*1.4+(h?10:una?3:6)+ts*.80,tb=ty+(una?0:ts*.95)+ts*.2;
 var EX=q0.tablita?h?74:86:0;/* espacio para la tablita de Jesús Es, encima de los tres letreros */
 s=h?Math.min(H*(EX?.72:.66)/(424+EX),W*.44/350):tab?Math.min(H*(EX?.6:.545),H-tb-(EX?190:200))/(424+EX):Math.min((H-tb-(EX?84:116))/(424+EX),(W-(una?14:22))/(una?356:368),1.15);
 x0=h?W*.735-173*s:W/2-173*s;y0=EX*s+(h?Math.max(H*.13,Z.cab-4):tab?Math.max(H*(EX?.24:.262),tb+(EX?30:36)*s):tb+(EX?16:una?35:34)*s);
 var pie=y0+424*s,hz=h?H*.60:pie-150*s,ch=!h&&!tab&&H<700,mx=h?W*.36:ch?W*.84:W*.72,ms=h?H*.00104:tab?1.35:ch?.95:1.2,mt=h?hz+6:tab?H*.53:ch?hz+6:H*.50,px=x0+173*s;
 if(!h&&!tab)mx=W*.93;if(E)mx=h?W*[.42,.44,.46,.43][luz]:tab?W*[.80,.86,.84,.78][luz]:W*(ch?.90:.93);/* la montaña no pasa por detrás del título */
 /* cielo, sol y montañas (los de la puerta de la carpa) */
 o+=r(0,0,W,H,0,M)+(E?(function(){var R=h?H*.085:tab?88:ch?42:46;return h?c(luz>1?mx:W*[.50,.30][luz],luz>1?mt-262*ms:H*[.30,.40][luz],R,'#F6DDA0'):!tab?c(W*.80,Z.cab+(ch?26:44),ch?30:R,'#F6DDA0'):c(luz>1?mx:W*[.90,.74][luz],luz>1?Math.max(Z.cab+72,mt-258*ms):tab?Math.max(Z.cab+72,H*[.17,.11][luz]):[118,70][luz],R,'#F6DDA0')})():h?c(W*.475,H*.25,H*.085,'#F6DDA0'):!tab?c(W*.80,Z.cab+(ch?26:44),ch?30:46,'#F6DDA0'):c(W*.80,H*.14,88,'#F6DDA0'));
 o+='<g transform="translate('+mx+' '+mt+') scale('+ls*ms+' '+ms+')">'+(p('M-900 90L-420 -120L-330 -40L-230 -150L-60 40L160 -130L250 -50L380 -170L520 -40L640 -130L1100 90Z','#D39E38')+
  p('M-456 200L-150 -140L-96 -86L0 -250L92 -118L146 -172L441 200Z',L)+p('M0 -250L92 -118L146 -172L441 200H10L36 -92Z','#7F8CD4')+p('M0 -250L46 -184L20 -198L2 -170L-20 -200L-44 -175Z',K)+p('M0 -250L46 -184L20 -198L10 -186Z','#D9DDF2'))+'</g>';
 /* lomas, camino y pinos */
 var a=hz,b=h?H*.70:pie-58*s,d=h?H*.80:pie+18*s;
 o+=p('M0 '+a+'Q'+W*.22+' '+(a-46)+' '+W*.5+' '+(a+10)+'T'+W+' '+(a-20)+'V'+H+'H0Z',T)+p('M0 '+(a+34)+'Q'+W*.25+' '+(a-6)+' '+W*.55+' '+(a+44)+'T'+W+' '+(a+14)+'V'+H+'H0Z','#4FA5A9');
 var ps=h?H/820:tab?1.45:.85;[[.03,8,.8],[.075,18,1.05],[.93,2,.85],[.975,14,1.1]].concat(h?[[.40,24,.7],[.43,32,.95],[.50,26,.75]]:[]).forEach(function(q,i){if(E&&!h&&i===(luz%2?0:3))return;o+=pino(W*q[0]+(E?(luz-1.5)*7*ps:0),a+46*ps+q[1],q[2]*ps*(E&&luz>1?1.42:1.25))});
 o+=p('M0 '+(b+14)+'Q'+W*.3+' '+(b-34)+' '+W*.6+' '+(b+16)+'T'+W+' '+b+'V'+H+'H0Z',V);
 if(h)o+=g(W*.30,b,H/820,p('M12 -96Q-34 -62 10 -34Q66 -6 -20 34Q-150 92 -210 262H-30Q-20 110 70 42Q140 -8 52 -42Q2 -60 24 -94Z',K)+p('M52 -42Q140 -8 70 42Q-20 110 -30 262H-52Q-44 100 48 38Q112 -8 52 -42Z','#D8CFBF'));
 o+=p('M0 '+(d+20)+'Q'+W*.2+' '+(d-22)+' '+W*.46+' '+(d+8)+'T'+W+' '+(d-4)+'V'+H+'H0Z','#86B257');
 if(!h){var e=d+4*s;o+=(ls<0?'<g transform="translate('+2*px+' 0) scale(-1 1)">':'<g>')+p('M'+(px+8*s)+' '+e+'Q'+(px+70*s)+' '+(e+18*s)+' '+(px+18*s)+' '+(e+44*s)+'Q'+(px-50*s)+' '+(e+74*s)+' '+(px-70*s)+' '+(H+20)+'H'+(px+70*s)+'Q'+(px+40*s)+' '+(e+76*s)+' '+(px+72*s)+' '+(e+46*s)+'Q'+(px+120*s)+' '+(e+14*s)+' '+(px+24*s)+' '+(e-2)+'Z',K)+'</g>'}
 /* hierba, piedras y flores */
 for(var i=0;i<(h?26:13);i++){var u=((i*61+17)%100)/100,q=d+18*ps+((i*37)%100)/100*(H-d-26*ps);if(u<.03||(!h&&Math.abs(u*W-px)<105*s))continue;o+=i%4===3?g(W*u,q,ps*1.1,c(0,-9,3.4,[K,M,C][i%3])+p('M0 -6V2','none',st('#5F8A3C',2))):g(W*u,q,ps*1.1,p('M-6 0L-8 -8M0 0V-11M6 0L8 -8','none',st('#6E9A45',2.6)))}
 /* el poste */
 var f=h?H*.90:Math.min(pie+72*s,H-34*s);
 o+='<ellipse cx="'+px+'" cy="'+f+'" rx="'+46*s+'" ry="'+9*s+'" fill="#6E9A45"/>'+r(px-12*s,y0-26*s,24*s,f-y0+27*s,5*s,N2)+r(px-12*s,y0-22*s,8*s,f-y0+20*s,3*s,N3)+r(px-15*s,y0-30*s,30*s,10*s,4*s,N);
 [[-22,-5,13,9],[-4,1,17,11],[18,-2,12,8]].forEach(function(q,i){o+='<ellipse cx="'+(px+q[0]*s)+'" cy="'+(f+q[1]*s)+'" rx="'+q[2]*s+'" ry="'+q[3]*s+'" fill="'+['#CFC7B7',K,'#D8CFBF'][i]+'"/>'});
 X.forEach(function(x,i){var L=g(x0+(x.izq?4:-1)*s,y0+i*146*s,s,letrero(x,i),[-1.1,.8,-.6][i]);o+=x.h?'<a class="ltr" href="'+esc(x.h)+'" aria-label="'+esc(x.linea+'. '+x.titulo+'. '+x.boton)+'">'+L+'</a>':'<g role="img" aria-label="'+esc(x.linea+'. '+x.titulo+'. '+x.boton)+'">'+L+'</g>'});
 if(EX)o+='<a class="ltr" href="'+esc(q0.tablita)+'" aria-label="Empieza aquí. Jesús Es. Curso gratis">'+g(px,y0-86*s,h?s:s*1.02,tablita())+'</a>'+g(px+92*s,y0-88*s,s*.74,pajaro);
 else if(!E)o+=h?g(px+2*s,y0-39*s,s*.95,pajaro):g(x0+(ch?268:250)*s,y0-13*s,s*.8,pajaro);
 /* al pie */
 var z=h?H/820*1.25:s*.95,gy=h?H*.945:H-14*s;
 if(E){var zz=h?z*1.12:Math.min(z*(ch?.70:.92),(gy-pie+4*s)/(E.ave===0?148:112)),/* nunca tapan el último letrero */lug=function(q){return h?W*q[2]:px+q[1]*s*(tab?1.75:ch?1.04:1)};
  E.C.forEach(function(q){o+=pon(q[0],lug(q),gy+(q[0]==='lamp'?3*s:0),zz*q[3],q[4])});
  if(E.ave==='vuela')o+=h?g(W*.515,H*.31,z*1.1,vuela):g(W-(tab?120:52)*(ch?.9:1),y0-(tab?62:ch?20:34),s*.95,vuela);
  else if(E.ave==='suelo')o+=g(h?W*.545:px+(luz>2?12:20)*s*(tab?1.75:1),gy-(tab||h?0:luz>2?0:4)*s,zz*.9,pajaro);
  else{var qa=E.C[E.ave];o+=g(lug(qa),gy+COSA[qa[0]][2]*zz*qa[3]-7*zz,zz*.86,pajaro)}}
 else o+=h?g(W*.055,gy,z,botas)+g(W*.055+158*z,gy+4,z,lamp)+g(W*.385,gy-4,z*1.15,morral):g(px-168*s,gy,z*(ch?.68:.86),botas)+g(px-(ch?82:62)*s,gy+3*s,z*(ch?.68:.86),lamp)+g(px+(ch?104:100)*s,gy,z*(ch?.7:.92),morral);
 /* título */
 var tx=Z.mar,mt1=una?[q0.t.join(' ')]:q0.t;mt1.forEach(function(l){ts=Math.min(ts,cabe(l,ts,h?x0-tx-20*s:W-2*tx))});
 o+=(q0.volver?enlace(tx,Z.cab+Z.sube+Z.ojo*1.05,Z.ojo,'‹ '+q0.volver[0],q0.volver[1]):'')+'<g aria-hidden="true">'+mt1.map(function(l,i){return t(tx,ty+i*ts*.95,l,ts,N,800)}).join('')+'</g>';
 return'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'">'+o+'</svg>'}

/* cabecera de una lista de cursos: el mismo paisaje con un solo letrero */
function cabeza(W,H,x,alto){var s=Math.min(W*.88/346,H*.46/128,1.75),x0=W/2-172*s,y0=Math.max(alto||0,H*(H>W?.20:.30)),px=x0+173*s,ms=H>W?H/900:H*.0021,b=H*.74,o=r(0,0,W,H,0,M)+c(W*.84,H*.17,Math.min(W,H)*.09,'#F6DDA0');
 o+=g(W*.34,b+10,ms,p('M-900 90L-420 -120L-330 -40L-230 -150L-60 40L160 -130L250 -50L380 -170L520 -40L640 -130L1100 90Z','#D39E38')+p('M-456 200L-150 -140L-96 -86L0 -250L92 -118L146 -172L441 200Z',L)+p('M0 -250L92 -118L146 -172L441 200H10L36 -92Z','#7F8CD4')+p('M0 -250L46 -184L20 -198L2 -170L-20 -200L-44 -175Z',K)+p('M0 -250L46 -184L20 -198L10 -186Z','#D9DDF2'));
 o+=p('M0 '+b+'Q'+W*.25+' '+(b-22)+' '+W*.55+' '+(b+8)+'T'+W+' '+(b-8)+'V'+H+'H0Z',T);[[.05,.62],[.12,.85],[.90,.8],[.965,.62]].forEach(function(q){o+=pino(W*q[0],b+26*s,q[1]*s)});
 o+=p('M0 '+(b+20*s)+'Q'+W*.3+' '+b+' '+W*.6+' '+(b+22*s)+'T'+W+' '+(b+10*s)+'V'+H+'H0Z',V)+p('M0 '+(b+46*s)+'Q'+W*.3+' '+(b+24*s)+' '+W*.6+' '+(b+44*s)+'T'+W+' '+(b+38*s)+'V'+H+'H0Z','#86B257');
 var f=Math.min(H-8*s,b+58*s);o+=r(px-12*s,y0-24*s,24*s,f-y0+24*s,5*s,N2)+r(px-12*s,y0-20*s,8*s,f-y0+18*s,3*s,N3)+r(px-15*s,y0-28*s,30*s,10*s,4*s,N);
 [[-20,-3,12,8],[-3,1,15,9],[17,-1,11,7]].forEach(function(q,i){o+='<ellipse cx="'+(px+q[0]*s)+'" cy="'+(f+q[1]*s)+'" rx="'+q[2]*s+'" ry="'+q[3]*s+'" fill="'+['#CFC7B7',K,'#D8CFBF'][i]+'"/>'});
 return'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" aria-hidden="true">'+o+g(x0,y0,s,letrero(x,9),-1.1)+g(x0+246*s,y0-13*s,s*.8,pajaro)+'</svg>'}
window.TW27S={senal:senal,cabeza:cabeza,dib:{g:g,p:p,r:r,c:c,t:t,st:st,pino:pino,pajaro:pajaro,carpa:carpa,fogata:fogata}};
})();
