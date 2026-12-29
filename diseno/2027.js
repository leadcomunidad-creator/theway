/* THE WAY 2027 · dibujos que comparten la portada, el Inicio, la inscripción y los cursos.
   Solo dibuja: no lee ni guarda nada. Necesita antes diseno/arte.js. Aprobado por Juan el 26 y 27-dic-2026. */
(function(){'use strict';
var A=window.TW27A,N='#1B2145',K='#F2EDE4',L='#97A4E6',T='#6CC0C4',V='#A3CC72',M='#E6B24C',C='#FF7F57',N2='#2A3263',N3='#3A4275';
var B="'Bricolage Grotesque',sans-serif",O="Outfit,sans-serif",id=0;
function r1(n){return Math.round(n*10)/10}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pol(p,f,x){return'<polygon points="'+p.map(function(q){return r1(q[0])+','+r1(q[1])}).join(' ')+'" fill="'+f+'" '+(x||'')+'/>'}
function tx(x,y,t,s,f,a,w,fam){return'<text x="'+r1(x)+'" y="'+r1(y)+'" text-anchor="'+(a||'middle')+'" style="font:'+(w||800)+' '+r1(s)+'px '+(fam||B)+'" fill="'+f+'"'+(fam?'':' letter-spacing="-.02em"')+'>'+esc(t)+'</text>'}
function to(x,y,t,s,f,a){return tx(x,y,t,s,f,a,600,O)}
function rect(x,y,w,h,r,f){return'<rect x="'+r1(x)+'" y="'+r1(y)+'" width="'+r1(w)+'" height="'+r1(h)+'" rx="'+r+'" fill="'+f+'"/>'}
function circ(x,y,r,f,x2){return'<circle cx="'+r1(x)+'" cy="'+r1(y)+'" r="'+r1(r)+'" fill="'+f+'" '+(x2||'')+'/>'}
function g(x,y,s,b){return'<g transform="translate('+r1(x)+' '+r1(y)+') scale('+s+')">'+b+'</g>'}
/* el icono de THE WAY: TRES montañas, siempre las tres, con el sendero en la del centro (Juan, 29-dic-2026). x,y = centro; s = ancho/100 */
function icono(x,y,s,fondo){return g(x-50*s,y-50*s,s,'<path d="M30 30L12 76Q10 82 16 82H27L43 42L38 30Q34 24 30 30ZM71 25Q66 18 62 26L58 36L75 82H86Q92 82 90 76Z" fill="'+N+'"/><path d="M46 19Q50 11 54 19L76 76Q78 82 72 82H28Q22 82 24 76Z" fill="'+N+'" stroke="'+fondo+'" stroke-width="4"/><path d="M50 33L55 43 51 53 45 62 46 73" fill="none" stroke="'+fondo+'" stroke-width="5.5" stroke-linecap="round" stroke-dasharray=".1 9.6"/>')}
function ic(k,s){return'<svg width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+A.ic[k]+'</svg>'}
function svg(vb,b,cls,rot,par){return'<svg class="'+(cls||'')+'" viewBox="'+vb+'" preserveAspectRatio="'+(par||'xMidYMid meet')+'"'+(rot?' role="img" aria-label="'+esc(rot)+'"':'')+'>'+b+'</svg>'}
function enlace(h,b,rot){return'<a href="'+esc(h)+'"'+(rot?' aria-label="'+esc(rot)+'"':'')+'>'+b+'</a>'}
function btn(x,y,w,h,t,f,c,s){return rect(x,y,w,h,h/2,f)+to(x+w/2,y+h/2+s*.35,t,s,c)}
function carpa(x,y,s,a,b,p){return g(x,y,s,pol([[-46,0],[0,-62],[46,0]],a||C)+pol([[0,-62],[46,0],[64,-8],[20,-66]],b||'#D9603C')+pol([[-13,0],[0,-40],[13,0]],p||N))}
function suave(p,n){var q=[p[0]].concat(p,[p[p.length-1]]),o=[],i,k;n=n||10;
  for(i=1;i<q.length-2;i++)for(k=0;k<n;k++){var t=k/n,a=q[i-1],b=q[i],c=q[i+1],d=q[i+2];o.push([0,1].map(function(j){return.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)}))}
  o.push(p[p.length-1]);return o}
function linea(p){return'M'+p.map(function(q){return r1(q[0])+' '+r1(q[1])}).join('L')}
function rot(x,y,t,z,f,c,s){s=s||13;var w=t.length*s*.6+18;return g(x,y,z,rect(-w/2,-11,w,22,11,f)+tx(0,4.6,t,s,c))}

/* ---- los parches: una puntada por día ---- */
var CUR={metanoia:{c:L,f:'#CFE8E6',a:'arteM'},preparados:{c:C,f:'#F6DDA0',a:'arteU'}};
function parche(curso,hechos,hoy,borde){
  var q=CUR[curso]||CUR.metanoia,k,i='pq'+(++id),h='';
  if(borde)h+=circ(100,100,104,N);
  h+=circ(100,105,100,'#141936')+circ(100,100,100,K)+'<clipPath id="'+i+'"><circle cx="100" cy="100" r="76"/></clipPath><g clip-path="url(#'+i+')">'+rect(0,0,200,200,0,q.f)+A[q.a]+'</g>';
  for(k=0;k<20;k++){var a=(k*18+2.4)*Math.PI/180,b=(k*18+15.6)*Math.PI/180;
    h+='<path d="M'+r1(100+88*Math.sin(a))+' '+r1(100-88*Math.cos(a))+'A88 88 0 0 1 '+r1(100+88*Math.sin(b))+' '+r1(100-88*Math.cos(b))+'" stroke="'+(hechos&&hechos[k+1]?q.c:k+1===hoy?N:'#CFC7B7')+'" stroke-width="12" fill="none"/>'}
  return h}
function parcheSvg(curso,hechos,hoy,cls){return svg('-2 -2 204 210',parche(curso,hechos,hoy),cls||'parche')}

/* ---- el morral ---- */
function bolsillo(x,y,w,h,f,f2,k,t,href,s){
  return enlace(href,rect(x,y+4,w,h,16,'#3D8C90')+rect(x,y,w,h,16,f)+'<path d="M'+x+' '+(y+16)+'a16 16 0 0 1 16 -16h'+(w-32)+'a16 16 0 0 1 16 16v8H'+x+'Z" fill="'+f2+'"/>'+rect(x+w/2-9,y+16,18,12,4,N)+
    '<g transform="translate('+(x+w/2-13)+' '+(y+h*.36)+') scale(1.08)" fill="none" stroke="'+N+'" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" color="'+N+'">'+A.ic[k]+'</g>'+to(x+w/2,y+h-12,t,s||13.5,N))}
/* e: {pin, tipo:'libre'|'texto'|'uno'|'dos'|'solo', ...}. El bolsillo grande lleva lo que toca ahora. */
var nEsc=0;
function morral(e){
  var b='<path d="M-46 34Q-46 -6 0 -6Q46 -6 46 34" stroke="'+N+'" stroke-width="11" fill="none"/>'+rect(-176,190,40,190,20,'#3D8C90')+rect(136,190,40,190,20,'#3D8C90')+rect(-160,44,320,446,58,T)+rect(-160,44,320,116,50,'#4FA5A9')+
    rect(-150,16,300,52,26,L)+circ(-124,42,17,'#7F8CD4')+circ(-124,42,8,L)+rect(-78,12,16,60,5,N)+rect(62,12,16,60,5,N)+rect(-78,72,16,104,0,N)+rect(62,72,16,104,0,N);
  var d=e.tipo==='libre'?-22:0;b+=circ(d,114,32,M)+icono(d,113,.53,M)+
    rect(-142,172,284,180,24,'#3D8C90')+rect(-142,166,284,180,24,K)+'<rect x="-133" y="175" width="266" height="162" rx="17" fill="none" stroke="#C9C1B1" stroke-width="2" stroke-dasharray="7 6"/>'+rect(-82,158,24,22,6,M)+rect(58,158,24,22,6,M);
  if(e.tipo==='libre')b+=enlace('../inscripcion/',rect(-133,175,266,162,17,'transparent')+tx(0,228,e.a,31,N)+tx(0,261,e.b,31,N)+rect(-60,280,120,44,22,N)+'<path d="M-15 302h28m-9 -9l9 9l-9 9" stroke="'+K+'" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',e.a+' '+e.b)+
    bolsillo(-142,372,138,92,M,'#C58F2C','como','Cómo funciona','#como')+bolsillo(4,372,138,92,V,'#86B257','ay','Ayuda','#ayuda');
  else{
    if(e.tipo==='texto'){b+=to(0,212,e.ojo,14,N);e.t.forEach(function(t,i){b+=tx(0,(e.t.length>1?246:e.b?251:246)+29*i,t,e.t.length>1?29:30,N)});
      (e.n||[]).forEach(function(t,i){b+=to(0,303+18*i,t,14,N)});if(e.b)b+=enlace(e.h,btn(-98,274,196,48,e.b+' →',N,K,17))}
    else if(e.tipo==='uno'){var c=e.c[0],n=c.nombre,y=n.length>1?233:246,z=(c.nota||[]).slice(0,2),yb;
      b+=g(-130,196,.61,parche(c.id,c.hechos,c.hoy,1))+to(3,y-(n.length>1?28:32),c.ojo,13,N,'start');
      n.forEach(function(t,i){b+=tx(2,y+25*i,t,n.length>1?25:26,N,'start')});yb=y+25*(n.length-1);
      if(n.length<2)z.forEach(function(t,i){b+=to(3,yb+21+16*i,t,13,N,'start')});
      b+=enlace(c.h,btn(2,z.length>1&&n.length<2?290:n.length>1?276:280,118,z.length>1&&n.length<2?40:44,c.b+' →',N,K,c.b.length>8?15:17),c.b+' · '+n.join(' '))}
    else if(e.c.length<3)e.c.slice(0,2).forEach(function(c,i){var y=216+80*i;b+=g(-129,y-36,.36,parche(c.id,c.hechos,c.hoy,1))+tx(-49,y+(c.largo[1]?-3:7),c.largo[0],20,N,'start')+(c.largo[1]?tx(-49,y+17,c.largo[1],20,N,'start'):'')+enlace(c.h,btn(48,y-21,82,42,c.b.length>6?c.b:c.b+' →',N,K,c.b.length>8?13:14.5),c.b+' · '+c.largo.join(' '))+(i?'<path d="M-49 256H126" stroke="#C9C1B1" stroke-width="2" stroke-dasharray="7 6"/>':'')});
    else e.c.slice(0,3).forEach(function(c,i){/* uno por línea: Mentalidad, Capacidad y Habilidad */var y=201+55*i;b+=g(-130,y-23,.235,parche(c.id,c.hechos,c.hoy,1))+tx(-74,y+(c.largo[1]?-2:6),c.largo[0],16.5,N,'start')+(c.largo[1]?tx(-74,y+14,c.largo[1],16.5,N,'start'):'')+enlace(c.h,btn(48,y-18,82,38,c.b.length>6?c.b:c.b+' →',N,K,c.b.length>8?13:14.5),c.b+' · '+c.largo.join(' '))+(i<2?'<path d="M-74 '+(y+27)+'H126" stroke="#C9C1B1" stroke-width="2" stroke-dasharray="7 6"/>':'')});
    b+=bolsillo(-142,372,83,92,M,'#C58F2C','cta','Ver cursos','../inscripcion/')+bolsillo(-54,372,108,92,L,'#7F8CD4','como','Cómo funciona','#como',12.6)+bolsillo(59,372,83,92,V,'#86B257','ay','Ayuda','#ayuda')}
  var w=e.pin.length>14?146:118;b+='<path d="M70 98Q96 92 104 112" stroke="'+K+'" stroke-width="3" fill="none"/><g transform="rotate(8 104 112)">'+rect(160-w,110,w,30,8,C)+circ(160-w+9,125,w>120?0:3.5,N)+tx(160-w/2+(w>120?0:5),129.5,e.pin,w>120?11:11.5,N)+'</g>';
  return svg('-178 -14 356 508',b,'morral')}

/* ---- el mapa con curvas de nivel ---- */
var CV=['#CFE3B4','#B9D692',V,'#BAC3F0','#A8B3EB',L,'#DDE1F8','#EEF0FB','#FFFFFF'],RK=[1,.9,.8,.69,.59,.49,.375,.27,.17];
var EXP=[['Mentalidad',L,['Identidad','Sanidad','Renovación']],['Capacidad',T,['Espiritual','Emocional','Física']],['Habilidad',C,['Personales','Relacionales','Vocacionales']]];
function forma(cx,cy,rx,ry,s,k){var ph=A.fases[s],o=[],i;for(i=0;i<72;i++){var t=i/36*Math.PI,w=1+.075*Math.sin(2*t+ph[0])+.05*Math.sin(3*t+ph[1])+.028*Math.sin(5*t+ph[2]+k*2);o.push([cx+rx*k*w*Math.cos(t),cy+ry*k*w*Math.sin(t)])}return o}
function aqui(x,y,z){return g(x,y,z,rect(-56,-40,112,29,14.5,N)+pol([[-9,-13],[9,-13],[0,0]],N)+to(0,-20.5,'Estás aquí',15,K))}
/* Donde está la persona: la montaña a todo color, más grande, con bandera y su curso; las demás quedan en papel (29-dic-2026, Juan) */
var PAPEL=['#E6DECF','#DED5C3','#D5CBB7','#DED5C3','#E6DECF','#EEE8DC'],RP=[.94,.8,.65,.49,.33,.18];
function aviso(x,y,z,curso,W){/* el nombre largo va en dos renglones; si arriba no cabe, sale debajo del letrero */
  var R=[curso],p=curso.split(' '),n,m;if(curso.length>12&&p.length>1){for(n=1,m=99;n<p.length;n++){var a=p.slice(0,n).join(' '),b=p.slice(n).join(' ');if(Math.max(a.length,b.length)<m){m=Math.max(a.length,b.length);R=[a,b]}}}
  var w=Math.max(84,Math.max.apply(null,R.map(function(s){return s.length}))*7.9+24)*z,cx=Math.max(w/2+5*z,Math.min(W-w/2-5*z,x)),h=(27+16*R.length)*z,ab=y-37*z-11*z-h<4*z,o=ab?y+56*z:y-48*z-h;
  return rect(cx-w/2,o,w,h,12*z,N)+(ab?pol([[x-9*z,o+z],[x+9*z,o+z],[x,o-10*z]],N):pol([[x-9*z,o+h-z],[x+9*z,o+h-z],[x,o+h+11*z]],N))+to(cx,o+16.5*z,'Estás aquí',12.5*z,M)+R.map(function(s,k){return tx(cx,o+(33+16*k)*z,s,14.5*z,K)}).join('')}
var HOJA={cel:[364,572,1,58,50],tab:[736,804,1.55,62,53],hor:[1096,524,1.2,76,58]};
function mapa(m,donde,cursos){/* cursos: [{id,n}] en el mismo orden de donde; donde: [expedición, montaña], una lista de ellas (quien está en dos cursos) o null = Campamento Base */
  var DS=donde?(Array.isArray(donde[0])?donde:[donde]):[];donde=DS[0];
  var q=HOJA[m],W=q[0],H=q[1],z=q[2],ho=m==='hor',f=function(p){return[p[0]*W,p[1]*H]},l,e,i,b='',c='';
  var PS=ho?[[[.36,.79],[.2,.72],[.13,.36]],[[.46,.58],[.54,.28],[.72,.31]],[[.66,.76],[.82,.66],[.89,.3]]]:[[[.2,.77],[.16,.5],[.2,.2]],[[.51,.66],[.51,.4],[.53,.13]],[[.82,.78],[.84,.52],[.82,.23]]],B0=f(ho?[.51,.86]:[.5,.905]);
  var o=f(ho?[.02,1]:[.04,1]);b+=pol(A.lagos.map(function(p){return[o[0]+p[0]*z,o[1]+p[1]*z]}),T);o=f(ho?[.34,.2]:[.66,.3]);b+=pol(A.lago2.map(function(p){return[o[0]+p[0]*z,o[1]+p[1]*z]}),T);
  function es(e,i){return DS.some(function(d){return d[0]===e&&d[1]===i})}
  var hay=DS.length>0;function cerro(e,i,s,rk,cv){var p=f(PS[e][i]);return rk.map(function(k,l){return pol(forma(p[0],p[1],q[3]*s*z,q[4]*s*z,e*5+i+2,k),cv[l])}).join('')}
  for(e=0;e<3;e++)for(i=0;i<3;i++)if(!es(e,i))b+=hay?cerro(e,i,.9,RP,PAPEL):cerro(e,i,1,RK,CV);
  DS.forEach(function(d){b+=cerro(d[0],d[1],1.2,RK,CV)});
  for(e=0;e<3;e++){var pt=PS[e].map(f),R=[[B0[0],B0[1]-12*z]];if(e!==1)R.push([(B0[0]+pt[0][0])/2,B0[1]-(ho?-2:4)*z]);c+='<path d="'+linea(suave(R.concat(pt)))+'" stroke="'+N+'" stroke-width="'+4*z+'" stroke-dasharray="'+1.5*z+' '+9.5*z+'" stroke-linecap="round" fill="none"/>'}
  c+=carpa(B0[0],B0[1]+16*z,.62*z)+rot(B0[0],B0[1]+30*z,'Campamento Base',.95*z,N,K);
  function zona(e,i,h,t){var u=f(PS[e][i]);return'<g data-area="'+e+i+'" role="button" tabindex="0" style="cursor:pointer" aria-label="'+EXP[e][2][i]+': ver sus tres montañas">'+circ(u[0],u[1],q[4]*z,'transparent')+t+'</g>'}
  for(e=0;e<3;e++)for(i=0;i<3;i++){var u=f(PS[e][i]);if(!es(e,i))c+=zona(e,i,0,icono(u[0],u[1]-9*z,.45*z,hay?'#D9CFBC':'#DDE1F8')+rot(u[0],u[1]+20*z,EXP[e][2][i],.95*z,EXP[e][1],N,12.5))}
  if(!hay)c+=aqui(B0[0],B0[1]-26*z,.86*z);
  DS.forEach(function(d,n){var a=f(PS[d[0]][d[1]]),x=a[0],y=a[1],k=(cursos||[])[n]||{n:EXP[d[0]][2][d[1]]};
    c+=zona(d[0],d[1],1,icono(x,y-6*z,.64*z,'#DDE1F8')+rot(Math.max(50*z,Math.min(W-50*z,x)),y+31*z,EXP[d[0]][2][d[1]],1.1*z,EXP[d[0]][1],N,12.5)+aviso(x,y+10*z,z,k.n,W))});
  if(m!=='cel'){var w=f(ho?[.955,.88]:[.92,.925]);c+=g(w[0],w[1],.85*z,circ(0,0,30,N)+circ(0,0,23,K)+pol([[0,-19],[6,0],[-6,0]],C)+pol([[0,19],[6,0],[-6,0]],N))}
  var n=ho?6:4,pl='',j;for(j=1;j<n;j+=2)pl+='<rect x="'+W/n*j+'" width="'+W/n+'" height="'+H+'" fill="'+N+'" opacity=".05"/>';pl+='<rect y="'+H/2+'" width="'+W+'" height="'+H/2+'" fill="'+N+'" opacity=".025"/>';
  var k='hj'+(++id);
  return svg('-12 -14 '+(W+30)+' '+(H+34),'<g transform="rotate('+(ho?-1:-2)+' '+W/2+' '+H/2+')">'+rect(7*z,9*z,W,H,0,'#B98322')+rect(0,0,W,H,0,K)+'<clipPath id="'+k+'"><rect width="'+W+'" height="'+H+'"/></clipPath><g clip-path="url(#'+k+')">'+b+pl+c+'</g></g>','hoja',donde?'El mapa completo: estás en '+DS.map(function(d){return EXP[d[0]][2][d[1]]}).join(' y en '):'El mapa completo: estás en el Campamento Base')}

function pino(x,y,s,f){return g(x,y,s,rect(-2.5,-8,5,9,1,N3)+pol([[-15,-7],[0,-34],[15,-7]],f||'#3D8C90')+pol([[-11,-23],[0,-46],[11,-23]],f||'#3D8C90'))}
function paisaje(sola){var b='';
  function nube(x,y,s){return g(x,y,s,rect(-44,-12,88,24,12,K)+circ(-14,-14,17,K)+circ(12,-10,13,K))}
  function sierra(Q,f){return pol([[-1400,470]].concat(Q,[[1800,470]]),f)}
  b+=circ(332,24,31,M)+nube(52,52,.95)+(sola?'':nube(352,112,.72))+nube(-200,150,1.05)+nube(620,30,1.1)+nube(-400,205,.8)+nube(850,130,.9);
  b+='<path d="M96 116q7-8 14 0q7-8 14 0M70 138q5-6 10 0q5-6 10 0" stroke="'+N+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  b+=sierra([[-1200,300],[-1000,210],[-820,320],[-640,190],[-470,310],[-300,220],[-130,330],[-30,236],[70,330],[190,280],[330,320],[420,226],[540,322],[700,200],[880,316],[1050,210],[1250,320],[1500,220]],'#CDE7E4');
  b+=sierra([[-1250,390],[-1040,300],[-880,380],[-700,290],[-520,385],[-360,300],[-200,392],[-70,322],[40,392],[200,380],[350,392],[462,312],[590,390],[760,296],[930,388],[1100,300],[1300,390]],'#93D3D6');
  b+='<path d="M-1400 402Q-700 340 -260 388T60 392T360 388T760 380T1800 396V1200H-1400Z" fill="#B4D888"/>';
  [[-330,392,.7],[-296,396,.95],[-262,393,.7],[-34,399,.72],[-8,404,.95],[396,398,.7],[424,404,1],[640,392,.8],[676,396,1.05],[-560,384,.9],[980,390,.9]].forEach(function(p){b+=pino(p[0],p[1],p[2])});
  b+=A.monte;
  /* el pie se funde con el prado: sin línea que lo separe */
  b+='<path d="M-1400 420Q-600 384 -140 410Q30 416 200 406T540 406T1000 398T1800 416V1200H-1400Z" fill="#C6E0A0"/><path d="M-1400 500Q-500 462 -40 478T440 474T1000 482T1800 470V1200H-1400Z" fill="#A3CC72"/>';
  return b}
function bandera(){return g(A.cima[0],A.cima[1]+3,1.25,'<path d="M0 0V-32" stroke="'+N+'" stroke-width="3" stroke-linecap="round"/>'+pol([[1,-32],[25,-24],[1,-16]],C))}
function pinos(){var b='';[[30,462,1.2],[2,480,1.6],[330,462,1.05],[362,470,1.45],[398,482,1.7],[-180,476,1.5],[-140,466,1.1],[560,470,1.3],[600,484,1.7],[-420,470,1.4],[820,474,1.5]].forEach(function(p){b+=pino(p[0],p[1],p[2],'#3D8C90')});return b}
/* ---- Mi ruta: el mapa de UN curso (29-dic-2026, Juan). No es otra montaña: es el camino, en el mismo papel de «Todo el camino».
   20 días y cuatro campamentos, uno al terminar cada semana.
   En orden (Mentalidad): tres hojas de un mismo mapa que se continúan; solo la tercera llega a la cima. Sueltas: tres caminos desde el Campamento Base,
   el de la persona con sus 20 días y los otros dos apenas arrancan, con su letrero ---- */
function ruta(m,o){/* o: {hoy:1..20, fin, tramo:1|2|3 en orden, 0 suelta, sigue, viene, otras:[dos nombres]} */
  var TR=o.tramo||0,F=(TR?{cel:[364,520,1],tab:[736,820,1.55],hor:[700,450,.95]}:{cel:[364,565,1],tab:[736,860,1.5],hor:[700,480,.9]})[m],cima=!TR||TR===3,W=F[0],H=F[1],z=F[2],hoy=Math.max(1,Math.min(20,o.hoy||1)),b='',c='',k,w;
  function f(p){return[p[0]*W,p[1]*H]}
  function v(p){return[p[0],TR?.83-(.865-p[1])*(TR===3?.93:1.085):.75-(.865-p[1])*(p[1]>.865?1:.79)]}/* reparte las cuatro vueltas en la hoja */
  var S_=[TR?[[.17,.9],[.33,.865],[.52,.9],[.76,.865]]:[[.5,1.03],[.34,.99],[.15,.985],[.075,.925],[.17,.865],[.5,.895],[.76,.865]],[[.76,.865],[.885,.845],[.92,.77],[.83,.69],[.56,.7],[.4,.65],[.24,.67]],[[.24,.67],[.115,.65],[.08,.575],[.17,.495],[.44,.505],[.6,.455],[.76,.475]],[[.76,.475],[.885,.455],[.92,.38],[.83,.3],[.56,.31],[.4,.26],[.24,.28]]].map(function(q){return suave(q.map(v).map(f),20)});
  (cima?[[.65,.115,2,1.1,1]]:[]).concat([[.36,.57,8,.72,TR],[.62,.77,14,.7,0],[.62,.385,4,.68,TR],[.2,.39,12,.5,0]]).forEach(function(q,n){if(n||!cima){var qv=v(q);q=[q[0],qv[1]].concat(q.slice(2))}var tin=n||!cima?q[4]?CV.slice(TR*3-3,TR*3):PAPEL:CV;[1.12,.95,.78].forEach(function(r,l){b+=pol(forma(q[0]*W,q[1]*H,86*z*q[3],62*z*q[3],q[2],r),tin[l])})});
  b+=pol(A.lago2.map(function(p){return[W*.45+p[0]*z*1.25,v([0,.775])[1]*H+p[1]*z*.8]}),T);
  (TR?[[.93,.93],[.88,.945]]:[]).concat([[.9,.57],[.95,.585],[.06,.79],[.11,.8],[.5,.59],[.55,.575],[.42,.385],[.47,.4],[.07,.12],[.12,.1],[.93,.2]]).forEach(function(p){p=v(p);b+=pino(p[0]*W,Math.max(.06,p[1])*H,.5*z,'#7DA79A')});
  var D=[],R=[];S_.forEach(function(P){var L=[0],n,d;for(n=1;n<P.length;n++)L.push(L[n-1]+Math.hypot(P[n][0]-P[n-1][0],P[n][1]-P[n-1][1]));
    for(d=1;d<=5;d++){n=0;while(n<P.length-1&&L[n]<L[L.length-1]*d/5-.01)n++;D.push(P[n]);R.push(n)}});
  function hilo(Q,x,g_){return'<path d="'+linea(Q)+'" stroke="'+x+'" stroke-width="'+g_*z+'" stroke-dasharray="'+7*z+' '+7*z+'" stroke-linecap="round" fill="none"/>'}
  var mo=[.65*W,.178*H],llega=suave(cima?[D[19],f([.14,.27]),f([.12,.19]),f([.26,.165]),[mo[0]-40*z,mo[1]-4*z]]:[D[19],f([.115,.17]),f([.09,.09]),f([.17,.04]),f([.17,-.04])],16),hechos=[],falta=[];
  if(TR>1)hechos=suave([f([.17,1.03]),f([.16,.94]),f(v([.17,.9]))],12);
  S_.forEach(function(P,s){var a=s*5;if(o.fin||hoy>a+5)hechos=hechos.concat(P);else if(hoy>a){var n=R[hoy-1];hechos=hechos.concat(P.slice(0,n+1));falta=falta.concat(P.slice(n))}else falta=falta.concat(P)});
  if(o.fin)hechos=hechos.concat(llega);else falta=falta.concat(llega);
  if(falta.length)c+=hilo(falta,N,3);if(hechos.length)c+=hilo(hechos,C,4.6);
  function cartel(x,y,a,f_,ct){var L=[a],k_,mj=99;if(a.length>14)for(k_=1;k_<a.split(' ').length;k_++){var A1=a.split(' ').slice(0,k_).join(' '),A2=a.split(' ').slice(k_).join(' ');if(Math.max(A1.length,A2.length)<mj){mj=Math.max(A1.length,A2.length);L=[A1,A2]}}
    var w_=(Math.max.apply(null,L.map(function(q){return q.length}))*6.9+16)*z,h_=(9+14*L.length)*z;return rect(x-w_/2,y-h_/2,w_,h_,8*z,f_)+L.map(function(q,n){return tx(x,y-h_/2+(15.5+14*n)*z,q,12.4*z,ct)}).join('')}
  /* el letrero de ida o de venida, al borde de la hoja, con su flecha */
  function borde(y,s_,ab_){var e_=ab_?-1:1;var w_=(s_.length*7.1+44)*z,x=.23*W;return rect(x,y-12*z,w_,24*z,12*z,N)+tx(x+34*z,y+4.6*z,s_,13*z,K,'start')+'<path d="M'+(x+18*z)+' '+(y+5*z)+'V'+(y-5*z)+'M'+(x+13.5*z)+' '+(y-e_*z)+'L'+(x+18*z)+' '+(y-e_*5.5*z)+'L'+(x+22.5*z)+' '+(y-e_*z)+'" stroke="'+M+'" stroke-width="'+2.4*z+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'}
  if(cima){var s=Math.min(.18*z,(mo[1]-24*z)/420);c+=g(mo[0]-200*s,mo[1]-420*s,s,A.monte)+g(mo[0],mo[1]-418*s,z*.75,'<path d="M0 0V-22" stroke="'+N+'" stroke-width="3" stroke-linecap="round"/>'+pol([[1,-22],[19,-16],[1,-10]],C));
    c+=rot(mo[0],mo[1]+3*z,o.fin?'¡Llegaste a la cima!':'La cima',.95*z,N,K)}
  else c+=borde(.045*H,(o.fin?'Ahora: ':'Sigue: ')+(o.sigue||'Curso '+(TR+1)));
  if(TR>1)c+=borde(.968*H,'Antes: '+(o.viene||'Curso '+(TR-1)),1);
  if(TR===1)c+=carpa(.155*W,v([0,.905])[1]*H+3*z,.52*z)+rot(.19*W,.925*H,'Campamento Base',.82*z,N,K);
  if(!TR){var by=.905*H;c+=[-1,1].map(function(l){return hilo(suave([[.5*W,by],[.5*W+l*48*z,by+1*z],[.5*W+l*90*z,.945*H],[.5*W+l*130*z,.95*H],[.5*W+l*.56*W,.95*H]],12),'#A89E88',3)}).join('');
    c+=carpa(.5*W,by+6*z,.56*z)+rot(.505*W,by+21*z,'Campamento Base',.82*z,N,K);
    /* las otras dos rutas: letrero de camino que apunta hacia afuera */
    [0,1].forEach(function(n){var q=(o.otras||[])[n]||'Muy pronto',l=n?1:-1,w_=100*z,x=n?W-66*z:66*z,y=.95*H,h_=19*z;c+=pol([[x-l*w_/2,y-h_],[x+l*(w_/2-4*z),y-h_],[x+l*(w_/2+11*z),y],[x+l*(w_/2-4*z),y+h_],[x-l*w_/2,y+h_]],'#DDD3C1')+cartel(x,y,q,'none',N)})}
  for(w=0;w<4;w++){var p=D[w*5+4],ok=o.fin||hoy>w*5+5,l=w%2?1:-1;c+=carpa(p[0],p[1]-9*z,.44*z,ok?C:'#FFFFFF',ok?'#D9603C':'#D8CFBF')+rot(p[0]+l*54*z,p[1]-23*z,'Semana '+(w+1),.88*z,ok?C:K,N)}
  D.forEach(function(p,n){var d=n+1,h=d===hoy&&!o.fin,y=o.fin||d<hoy;if(h)return;c+=circ(p[0],p[1],(y?5.4:4.4)*z,y?C:K,'stroke="'+N+'" stroke-width="'+(y?1.8:2.2)*z+'"')+(Math.abs((D[n+1]||p)[1]-(D[n-1]||p)[1])>.075*H&&(p[0]<.14*W||p[0]>.85*W)?tx(p[0]+(p[0]<W/2?-15:15)*z,p[1]+4.5*z,String(d),12.5*z,N):tx(p[0],p[1]+18.5*z,String(d),12.5*z,N))});
  if(!o.fin){var q=D[hoy-1],ab=[1,2,6,7,11,12,16].indexOf(hoy)<0,bw=120*z,cx=Math.max(bw/2+6*z,Math.min(W-bw/2-6*z,q[0]-(hoy===2?20*z:0))),lat=!TR&&hoy===2,oy=ab?q[1]+17*z:q[1]-43*z;if(lat){cx=q[0]+20*z+bw/2;oy=q[1]-6*z};
    c+=circ(q[0],q[1],10*z,M,'stroke="'+N+'" stroke-width="'+3*z+'"')+circ(q[0],q[1],3.4*z,N)+rect(cx-bw/2,oy,bw,27*z,12*z,N)+(lat?pol([[q[0]+22*z,q[1]-2*z],[q[0]+22*z,q[1]+10*z],[q[0]+12*z,q[1]+1*z]],N):ab?pol([[q[0]-7*z,oy+1],[q[0]+7*z,oy+1],[q[0],oy-7*z]],N):pol([[q[0]-7*z,oy+26*z],[q[0]+7*z,oy+26*z],[q[0],oy+32*z]],N))+to(cx,oy+18*z,'Estás aquí · Día '+hoy,13*z,M)}
  var id_='hj'+(++id),pl='',n=m==='cel'?4:6,j;for(j=1;j<n;j+=2)pl+='<rect x="'+W/n*j+'" width="'+W/n+'" height="'+H+'" fill="'+N+'" opacity=".05"/>';
  return svg('-12 -14 '+(W+30)+' '+(H+34),'<g transform="rotate(-1.2 '+W/2+' '+H/2+')">'+rect(7*z,9*z,W,H,0,'#B98322')+rect(0,0,W,H,0,K)+'<clipPath id="'+id_+'"><rect width="'+W+'" height="'+H+'"/></clipPath><g clip-path="url(#'+id_+')">'+b+pl+c+'</g></g>','hoja','Tu ruta: vas en el día '+hoy+' de 20')}

/* ---- Mi montaña: UNA montaña con sus tres rutas (29-dic-2026, Juan). Expedición = 3 montañas; montaña = 3 rutas; ruta = un curso.
   orden: un solo sendero en tres tramos, uno por color (verde, lila, nieve). Si no: tres senderos sueltos, la persona toma el que necesita. ---- */
function rutas(CS,orden,nombre,col){/* CS: tres {id,n,l,estado:'aqui'|'fin'|'ver'|'luego'|'pronto',dia,h} */
  var b=paisaje(orden),AQ='';
  /* en orden: cada curso cruza su color de lado a lado, con el nombre debajo. Sueltas: cada sendero arranca en su letrero, al pie, y la montaña queda despejada */
  var LT=orden?[[200,384],[200,243],[318,72]]:[[67,422],[200,422],[333,422]];
  var CA=orden?[[[200,430],[120,424],[52,398],[74,350],[140,338],[210,346],[280,338],[318,318]],[[318,318],[312,282],[262,206],[200,200],[146,204],[126,178]],[[126,178],[150,148],[186,122],[204,92],[190,58],[200,12]]]
    :[[[70,392],[88,330],[132,262],[140,200],[172,130],[186,70],[200,12]],[[200,392],[208,330],[193,262],[206,196],[196,128],[200,12]],[[330,392],[312,330],[268,262],[260,200],[228,130],[214,70],[200,12]]];
  var LB=CS.map(function(q,n){var L1=q.n?q.n.split(' '):['Muy','pronto'],k,S1,w,h;if(orden||L1.join(' ').length<12)L1=[L1.join(' ')];else{var mj=99,r=null;for(k=1;k<L1.length;k++){var a1=L1.slice(0,k).join(' '),a2=L1.slice(k).join(' ');if(Math.max(a1.length,a2.length)<mj){mj=Math.max(a1.length,a2.length);r=[a1,a2]}}L1=r}
    S1=[q.l||(orden?'Curso '+(n+1):'')];if(q.n&&q.estado==='pronto')S1.push('Muy pronto');if(q.estado==='luego')S1.push('Después del '+n);if(q.estado==='ver')S1.push('Ver curso');if(q.estado==='fin')S1.push('Terminado');if(q.estado==='aqui')S1.push('Estás aquí · Día '+q.dia);
    S1=S1.filter(Boolean);if(orden&&!(n===2&&q.estado==='aqui'))S1=[S1.join(' · ')];w=orden?Math.max(L1[0].length*8.3,S1[S1.length-1].length*6.1)+24:122;h=16.5*L1.length+14*S1.length+13;
    return{x:Math.max(w/2+5,Math.min(395-w/2,LT[n][0])),y:orden?LT[n][1]:LT[n][1]-30+h/2,w:w,h:h,L:L1,S:S1,on:q.estado==='aqui'}});
  function hilo(Q,f,w,o_){return'<path d="'+linea(Q)+'" stroke="'+f+'" stroke-width="'+w+'" stroke-dasharray="8 8" stroke-linecap="round" fill="none"'+(o_?' opacity="'+o_+'"':'')+'/>'}
  var hayMia=CS.some(function(q){return/aqui|fin/.test(q.estado)});
  CS.forEach(function(q,n){var P=suave(CA[n],18),L=[0],k,ini=0,fin=P.length-1,va=0;for(k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));
    if(orden){if(n===0){ini=P.findIndex(function(p,k){return k>40&&p[0]>76});fin=P.length-18}else if(n===1){ini=P.findIndex(function(p){return p[1]<216});fin=P.length-14}else{ini=10;fin=P.length-16}}else fin=P.findIndex(function(p){return p[1]<118});
    function en(f){var m=L[ini]+(L[fin]-L[ini])*f,k=ini;while(k<fin&&L[k]<m)k++;return k}
    if(q.estado==='fin')va=P.length-1;if(q.estado==='aqui')va=en((q.dia-1)/20);
    b+=hilo(P.slice(va),N,3.4,!orden&&hayMia&&!/aqui|fin/.test(q.estado)?.45:0)+(va?hilo(P.slice(0,va+1),C,5):'');
    if(q.estado==='aqui'||q.estado==='fin'&&!CS.some(function(r){return r.estado==='aqui'}))for(k=1;k<5;k++){var c_=P[en(k/4)],ya=q.estado==='fin'||q.dia>k*5,s=orden?[.5,.34,.24][n]:.27+.2*(c_[1]-110)/280,dx=orden?n===2?(k%2?-1:1)*19:0:(n===0?-1:1)*(10+44*s),dy=orden&&n<2?-5:6;AQ+=carpa(c_[0]+dx,c_[1]+dy,s,ya?C:'#FFFFFF',ya?'#D9603C':'#D8CFBF')}
    if(q.estado==='aqui')AQ+=circ(P[va][0],P[va][1],11,M,'stroke="'+N+'" stroke-width="3.2"')+circ(P[va][0],P[va][1],3.8,N)});
  b+=AQ+bandera()+pinos()+carpa(200,orden?463:506,orden?.78:.6,C,'#D9603C')+rot(202,orden?476:519,'Campamento Base',.86,N,K);
  LB.forEach(function(l,n){var q=CS[n],y0=l.y-l.h/2,t=rect(l.x-l.w/2,y0,l.w,l.h,12,l.on?C:K)+l.L.map(function(s,v){return tx(l.x,y0+18.5+16.5*v,s,14.8,N)}).join('')+l.S.map(function(s,v){return to(l.x,y0+17+16.5*l.L.length+14*v,s,11.6,N)}).join('');
    b+=/aqui|fin/.test(q.estado)?'<g data-ver="'+esc(q.id)+'" role="button" tabindex="0" style="cursor:pointer" aria-label="'+esc(q.n)+': ver mi ruta">'+t+'</g>':q.estado==='ver'?enlace(q.h,t,q.n+': ver curso'):t});
  return svg('0 -62 400 '+(orden?556:592),b,'monte',nombre+(orden?': tres rutas, una después de la otra':': tres rutas, escoges la tuya'),'xMidYMid meet')}

/* ---- la brújula: un cuarto por semana, los 20 días alrededor y la aguja en el día de hoy ---- */
function brujula(o){/* {semanas:[4], hechos:{}, hoy:n, abierto:fn(n), dato:fn(n)->atributos} */
  var R=178,h='',i,rad=Math.PI/180,hoy=Math.max(1,Math.min(20,o.hoy)),sh=Math.ceil(hoy/5),u='bj'+(++id);
  function pt(r,a){return[r*Math.sin(a*rad),-r*Math.cos(a*rad)]}function s(p){return r1(p[0])+' '+r1(p[1])}
  h+='<circle cy="'+(-R-12)+'" r="15" fill="none" stroke="'+N+'" stroke-width="8"/>'+rect(-13,-R-8,26,16,4,N)+circ(0,7,R,'#6F7CC6')+circ(0,0,R,N)+circ(0,0,R*.78,K);
  for(i=0;i<4;i++){var a0=90*i+1.2,a1=90*i+88.8,r0=R*.52,rr=R*.76,t=o.semanas[i],z=Math.min(17,300/t.length),ab=i===1||i===2,q=ab?R*.605+z*.72:R*.605,x=0,todo=true;
    for(x=5*i+1;x<=5*i+5;x++)if(!o.hechos[x])todo=false;
    h+='<path d="M'+s(pt(rr,a0))+'A'+rr+' '+rr+' 0 0 1 '+s(pt(rr,a1))+'L'+s(pt(r0,a1))+'A'+r0+' '+r0+' 0 0 0 '+s(pt(r0,a0))+'Z" fill="'+(i+1===sh?M:todo?C:'#D8CFBF')+'"/><path id="'+u+i+'" d="M'+s(pt(q,ab?90*i+88:90*i+2))+'A'+r1(q)+' '+r1(q)+' 0 0 '+(ab?0:1)+' '+s(pt(q,ab?90*i+2:90*i+88))+'" fill="none"/><text style="font:800 '+r1(z)+'px '+B+'" fill="'+N+'" text-anchor="middle"><textPath href="#'+u+i+'" startOffset="50%">'+esc(t)+'</textPath></text>'}
  function dia(n){var p=pt(R*.885,(n-.5)*18),y=n===hoy,r=12.5*(y?1.6:1),ok=o.abierto(n),b=circ(p[0],p[1],r,y?M:o.hechos[n]?C:N3,y?'stroke="'+N+'" stroke-width="4"':'')+tx(p[0],p[1]+r*.37,n,r*1.12,y||o.hechos[n]?N:K);
    return ok?'<g role="button" tabindex="0" class="bj-d" aria-label="Día '+n+(o.hechos[n]?', hecho':'')+'" '+o.dato(n)+'>'+circ(p[0],p[1],20,'transparent')+b+'</g>':'<g class="bj-c">'+b+'</g>'}
  for(i=1;i<=20;i++)if(i!==hoy)h+=dia(i);
  var r=R*.5;h+='<g class="bj-a" transform="rotate('+(hoy-.5)*18+')">'+pol([[0,-r],[30,0],[0,0]],'#E0663F')+pol([[0,-r],[-30,0],[0,0]],C)+pol([[0,r*.72],[30,0],[-30,0]],N)+'</g>'+dia(hoy)+circ(0,0,R*.25,N)+to(0,-13,'Día',14,L)+tx(0,22,hoy,38,K);
  return svg('-182 -212 364 402',h,'brujula')}

/* ---- cómo se usa y a quién preguntar: igual en el Inicio y en los dos cursos (Juan, 28-dic-2026) ---- */
var WA='573173708570',USO=[['Toca «Comenzar»','Es el botón amarillo de «Hoy». Abre el día que te toca.'],['Lee o escucha','La enseñanza, la lectura de la Biblia y el resumen del libro están ahí mismo.'],['Escribe ahí mismo','En cada ejercicio hay un espacio para tu respuesta. Tu avance se marca solo.']];
var PREG={metanoia:['Metanoia',['No sé cómo seguir','No me abre un día','No encuentro lo que escribí','Tengo otra pregunta']],preparados:['Uniendo Caminos',['No sé cómo seguir','No me abre un día','No puedo unirme con mi pareja','Tengo una pregunta sobre mi PIN','Tengo otra pregunta']]};
function pasos(nota){return'<div class="uso27">'+USO.map(function(p,i){return'<div style="--col:'+[M,T,C][i]+'"><i>'+(i+1)+'</i><span><b>'+p[0]+'</b><small>'+p[1]+'</small></span></div>'}).join('')+(nota?'<p>'+nota+'</p>':'')+'</div>'}
function ayuda(c){var q=PREG[c];return'<div class="ay27">'+q[1].map(function(t){return'<a target="_blank" rel="noopener" href="'+esc('https://wa.me/'+WA+'?text='+encodeURIComponent('Hola, estoy en '+q[0]+'. '+t+'.'))+'">'+t+'</a>'}).join('')+'<p>Se abre WhatsApp con el mensaje ya escrito.</p></div>'}

window.TW27={pasos:pasos,ayuda:ayuda,svg:svg,ic:ic,esc:esc,parche:parcheSvg,morral:morral,mapa:mapa,ruta:ruta,rutas:rutas,icono:icono,brujula:brujula,EXP:EXP,
  bota:function(){return svg('-10 -72 110 84',A.bota,'bota')},lamp:function(){return svg('-22 -76 44 80',A.lamp,'lamp')},
  escena:function(ancha){var w=ancha?236:169;return svg((195-w-22)+' 226 '+(2*w+44)+' 490',A[ancha?'tiendaA':'tienda'].replace(/(id="|url\(#)/g,'$1e'+(++nEsc)+'_'),'escena','La vista desde adentro de la carpa: el camino que sube a la montaña','xMidYMax meet')}};
})();
