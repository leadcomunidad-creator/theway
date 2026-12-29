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
  var d=e.tipo==='libre'?-22:0;b+=circ(d,114,32,M)+pol([[d-22,128],[d-9,102],[d-3,112],[d+4,94],[d+22,128]],N)+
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
  for(e=0;e<3;e++)for(i=0;i<3;i++){var u=f(PS[e][i]),on=es(e,i),x=u[0],y=u[1];if(on)continue;c+=pol([[x-11*z,y+6*z],[x-3*z,y-9*z],[x+z,y-3*z],[x+4*z,y-12*z],[x+12*z,y+6*z]],N)+rot(x,y+20*z,EXP[e][2][i],.95*z,EXP[e][1],N,12.5)}
  if(!hay)c+=aqui(B0[0],B0[1]-26*z,.86*z);
  DS.forEach(function(d,n){var a=f(PS[d[0]][d[1]]),x=a[0],y=a[1],k=(cursos||[])[n]||{n:EXP[d[0]][2][d[1]]};
    var t=pol([[x-20*z,y+15*z],[x-5*z,y-13*z],[x+2*z,y-3*z],[x+7*z,y-19*z],[x+22*z,y+15*z]],N)+'<path d="M'+(x+7*z)+' '+(y-18*z)+'v'+(-17*z)+'" stroke="'+N+'" stroke-width="'+2.6*z+'" stroke-linecap="round"/>'+pol([[x+8*z,y-36*z],[x+24*z,y-30.5*z],[x+8*z,y-25*z]],C)+rot(Math.max(50*z,Math.min(W-50*z,x)),y+31*z,EXP[d[0]][2][d[1]],1.1*z,EXP[d[0]][1],N,12.5)+aviso(x,y,z,k.n,W);
    c+=k.id?'<g data-ver="'+esc(k.id)+'" role="button" tabindex="0" style="cursor:pointer" aria-label="Estás aquí: '+esc(k.n)+'. Ver mi montaña">'+circ(x,y,q[4]*z,'transparent')+t+'</g>':t});
  if(m!=='cel'){var w=f(ho?[.955,.88]:[.92,.925]);c+=g(w[0],w[1],.85*z,circ(0,0,30,N)+circ(0,0,23,K)+pol([[0,-19],[6,0],[-6,0]],C)+pol([[0,19],[6,0],[-6,0]],N))}
  var n=ho?6:4,pl='',j;for(j=1;j<n;j+=2)pl+='<rect x="'+W/n*j+'" width="'+W/n+'" height="'+H+'" fill="'+N+'" opacity=".05"/>';pl+='<rect y="'+H/2+'" width="'+W+'" height="'+H/2+'" fill="'+N+'" opacity=".025"/>';
  var k='hj'+(++id);
  return svg('-12 -14 '+(W+30)+' '+(H+34),'<g transform="rotate('+(ho?-1:-2)+' '+W/2+' '+H/2+')">'+rect(7*z,9*z,W,H,0,'#B98322')+rect(0,0,W,H,0,K)+'<clipPath id="'+k+'"><rect width="'+W+'" height="'+H+'"/></clipPath><g clip-path="url(#'+k+')">'+b+pl+c+'</g></g>','hoja',donde?'El mapa completo: estás en '+DS.map(function(d){return EXP[d[0]][2][d[1]]}).join(' y en '):'El mapa completo: estás en el Campamento Base')}

/* ---- una montaña de lado: tres franjas, un módulo en cada una ---- */
function montana(mod,sem){/* mod: 1 a 3 (0 = ninguno); sem: semana en que va (1 a 4, 5 = terminó el módulo) */
  var P=[],b=A.monte,k,i;A.campos.forEach(function(m){m.forEach(function(p){P.push(p)})});
  var r=suave([A.base].concat(P,[[A.cima[0],A.cima[1]+14]]),14),ini=mod?14*4*(mod-1):0,va=mod?ini+14*Math.min(4,sem)-6:0;if(mod&&sem>4)va=ini+56;
  b+='<path d="'+linea(r)+'" stroke="'+N+'" stroke-width="4.5" stroke-dasharray="1 9" stroke-linecap="round" fill="none"/>';
  if(mod)b+='<path d="'+linea(r.slice(ini,ini+57))+'" stroke="'+K+'" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="'+linea(r.slice(ini,va+1))+'" stroke="'+C+'" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  P.forEach(function(p,i){if(mod&&Math.floor(i/4)===mod-1){var h=i%4+1<sem;b+=carpa(p[0],p[1]+7,.43,h?C:K,h?'#D9603C':'#D8CFBF')}else if(i%4<3)b+=circ(p[0],p[1],5,K,'stroke="'+N+'" stroke-width="2.4"')});
  [[1,3],[2,7],[3,11]].forEach(function(q){var p=P[q[1]],x=p[0]+(q[0]===mod?26:0);b+=circ(x,p[1],12,N)+tx(x,p[1]+5.3,q[0],15,K)});
  b+=g(A.cima[0],A.cima[1],1.15,'<path d="M0 0V-30" stroke="'+N+'" stroke-width="3" stroke-linecap="round"/>'+pol([[1,-30],[22,-23],[1,-15]],C));
  var p=mod?r[va]:A.base;b+=circ(p[0],p[1],8,M,'stroke="'+N+'" stroke-width="2.6"')+aqui(Math.max(70,Math.min(330,p[0])),p[1]-7,.86);
  return svg('0 -42 400 472',b,'monte','La montaña con sus tres módulos','xMidYMax meet')}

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

window.TW27={pasos:pasos,ayuda:ayuda,svg:svg,ic:ic,esc:esc,parche:parcheSvg,morral:morral,mapa:mapa,montana:montana,brujula:brujula,EXP:EXP,
  bota:function(){return svg('-10 -72 110 84',A.bota,'bota')},lamp:function(){return svg('-22 -76 44 80',A.lamp,'lamp')},
  escena:function(ancha){var w=ancha?236:169;return svg((195-w-22)+' 226 '+(2*w+44)+' 490',A[ancha?'tiendaA':'tienda'].replace(/(id="|url\(#)/g,'$1e'+(++nEsc)+'_'),'escena','La vista desde adentro de la carpa: el camino que sube a la montaña','xMidYMax meet')}};
})();
