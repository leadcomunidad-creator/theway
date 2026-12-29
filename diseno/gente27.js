/* Mi gente (28-dic-2026, diseño aprobado por Juan): el campamento. Amarilla, una persona; azul, quien ya tiene su grupo; la de la bandera necesita una palabra. Solo dibuja: no lee ni guarda datos. */
(function(){'use strict';
var N='#1B2145',K='#F2EDE4',L='#97A4E6',T='#6CC0C4',V='#A3CC72',M='#E6B24C',C='#FF7F57',N2='#2A3263',N3='#3A4275',OSC={};
OSC[V]='#86B257';OSC[M]='#C58F2C';OSC[C]='#D9603C';OSC[T]='#4FA5A9';OSC[L]='#7F8CD4';OSC[K]='#D8CFBF';OSC[N]='#0F1430';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})},r1=function(n){return Math.round(n*10)/10};
function pol(p,f,x){return'<polygon points="'+p.map(function(q){return r1(q[0])+','+r1(q[1])}).join(' ')+'" fill="'+f+'" '+(x||'')+'/>'}
function rect(x,y,w,h,q,f){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'"/>'}
function pth(d,f,e){return'<path d="'+d+'" fill="'+(f||'none')+'" '+(e||'')+'/>'}
function g(x,y,s,b,rot){return'<g transform="translate('+r1(x)+' '+r1(y)+') rotate('+(rot||0)+') scale('+s+')">'+b+'</g>'}
function carpa(x,y,s,u,tam){
  var c=u.c,o=OSC[c],sola='<ellipse cx="4" cy="1" rx="62" ry="8" fill="#141936"/>'+pol([[-50,0],[0,-68],[50,0]],c,c===N?'stroke="'+K+'" stroke-width="2.5" stroke-linejoin="round"':'')+pol([[0,-68],[50,0],[66,-9],[19,-72]],o)+pol([[-17,0],[0,-47],[17,0]],u.luz===false?'#0F1430':'#F6DDA0')+pol([[-17,0],[0,-47],[-6,0]],o)+pth('M-50 0L-62 6M66 -9L76 -2','none','stroke="'+K+'" stroke-width="2.2" stroke-linecap="round"');
  if(u.av)sola+=pth('M0 -68V-112','none','stroke="'+K+'" stroke-width="3.4" stroke-linecap="round"')+pol([[1,-113],[38,-101],[1,-89]],C);
  else if(c===N)sola+=pth('M0 -68V-104','none','stroke="'+K+'" stroke-width="3" stroke-linecap="round"')+pol([[1,-104],[28,-95],[1,-86]],M);
  if(!u.n)return g(x,y,s,sola);
  return'<g class="g-carpa" role="button" tabindex="0" aria-label="'+esc(u.t||u.n)+(u.av?', te necesita':'')+'" '+(u.dato||'')+'><rect x="'+r1(x-58*s-6)+'" y="'+r1(y-112*s)+'" width="'+r1(130*s+8)+'" height="'+r1(112*s+tam+14)+'" fill="transparent"/>'+g(x,y,s,sola)+'<text x="'+r1(x)+'" y="'+r1(y+tam+7)+'" text-anchor="middle" fill="'+K+'" style="font:600 '+tam+'px Outfit,sans-serif">'+esc(u.n)+'</text></g>'}
function fogata(x,y,s){var b='<ellipse cy="9" rx="74" ry="13" fill="#141936"/>',i;
  for(i=-3;i<4;i++)b+='<ellipse cx="'+i*20+'" cy="'+(9-Math.abs(i)*2.4)+'" rx="12" ry="8" fill="'+(i%2?L:'#7F8CD4')+'"/>';
  return g(x,y,s,b+g(0,-1,1,rect(-44,-8,88,14,7,'#8A4B2A'),12)+g(0,-1,1,rect(-44,-8,88,14,7,'#A9603A'),-12)+pth('M0 -122C10 -92 44 -80 42 -42C41 -14 22 -4 0 -4C-22 -4 -41 -14 -42 -42C-43 -62 -28 -70 -24 -88C-12 -80 -6 -96 0 -122Z',C)+pth('M2 -84C8 -66 28 -58 26 -34C25 -14 14 -6 0 -6C-14 -6 -25 -14 -26 -32C-26 -46 -14 -52 -12 -64C-4 -60 0 -70 2 -84Z',M)+pth('M0 -46C6 -36 13 -32 12 -21C11 -11 6 -7 0 -7C-6 -7 -11 -11 -12 -20C-12 -30 -4 -34 0 -46Z',K))}
function pino(x,y,s,c){c=c||'#24505A';return g(x,y,s,rect(-4,-14,8,16,2,'#141936')+pol([[-26,-12],[0,-54],[26,-12]],c)+pol([[-21,-36],[0,-76],[21,-36]],c)+pol([[-15,-60],[0,-94],[15,-60]],c))}
function cielo(w,h,suelo,es){var b=rect(0,0,w,h,0,N)+es.map(function(e){var x=e[0],y=e[1],q=e[2],z=q*.25;return pol([[x,y-q],[x+z,y-z],[x+q,y],[x+z,y+z],[x,y+q],[x-z,y+z],[x-q,y],[x-z,y-z]],K)}).join(''),q=0,x=-14;
  while(x<w+30){b+=pino(x,suelo+22,.62+.22*((q*7)%4)/3,N3);x+=25+6*((q*5)%3);q++}
  return b+pth('M0 '+suelo+'Q'+w*.25+' '+(suelo-26)+' '+w*.5+' '+(suelo-6)+'T'+w+' '+(suelo-14)+'V'+h+'H0Z',N2)}
function corto(n,max){n=String(n);return n.length<=max?n:n.slice(0,max-1).trim()+'…'}
/* EL VALLE DE NOCHE (29-dic-2026, escogido por Juan): abajo la fogata de quien mira, con su gente alrededor; en las lomas, cada líder de su grupo
   con sus personas (amarillas) y sus grupos (azules). La gente de esos grupos no se muestra: solo se sabe que existen.
   m: cel, tab o pc · w: ancho real · q: {yo, lomas:[{n,s,t,per,gru,av,dato,curso}], gente:[{n,s,t,av,luz,dato}], al}. Sin «dato», no se puede abrir. */
function txt(x,y,s,z,f){return'<text x="'+r1(x)+'" y="'+r1(y)+'" text-anchor="middle" fill="'+(f||K)+'" style="font:600 '+z+'px Outfit,sans-serif">'+esc(s)+'</text>'}
function lineas(n,max){n=String(n);var i=n.indexOf(' y ');return n.length<=max?[n]:i>0?[corto(n.slice(0,i),max),corto(n.slice(i+1),max)]:[corto(n,max)]}
function elip(x,y,a,b,f){return'<ellipse cx="'+r1(x)+'" cy="'+r1(y)+'" rx="'+r1(a)+'" ry="'+r1(b)+'" fill="'+f+'"/>'}
function suave(P){var d='M'+r1(P[0][0])+' '+r1(P[0][1]),i,a,b,c,e;for(i=0;i<P.length-1;i++){a=P[i-1]||P[i];b=P[i];c=P[i+1];e=P[i+2]||c;d+='C'+r1(b[0]+(c[0]-a[0])/6)+' '+r1(b[1]+(c[1]-a[1])/6)+' '+r1(c[0]-(e[0]-b[0])/6)+' '+r1(c[1]-(e[1]-b[1])/6)+' '+r1(c[0])+' '+r1(c[1])}return d}
function toca(u,x,y,w,h,b){return u.dato?'<g class="g-carpa" role="button" tabindex="0" aria-label="'+esc((u.t||u.n)+'. '+u.s)+(u.av?'. Necesita tu palabra':'')+'" '+u.dato+'><rect x="'+r1(x-w/2)+'" y="'+r1(y)+'" width="'+r1(w)+'" height="'+r1(h)+'" rx="16" fill="transparent"/>'+b+'</g>':'<g role="img" aria-label="'+esc((u.t||u.n)+'. '+u.s)+'">'+b+'</g>'}
/* Los adornos del valle: bosquecitos, laguna, arbustos, piedras, flores, hongos y luciérnagas. Se reparten siempre igual y solo donde hay espacio:
   «O» son las cajas ocupadas (nombres, carpas, fogatas y caminos). z: x1,y1,x2,y2 del suelo; ch: celular. */
var VP='#2F6B57',VC='#3F8468',VD='#86B257',LD='#7F8CD4';
function arbol(x,y,s,c){return pino(x,y,s,c)}
function mata(x,y,s){return elip(x,y,30*s,5*s,'#1B2145')+pth('M'+r1(x-30*s)+' '+r1(y)+'a'+r1(13*s)+' '+r1(13*s)+' 0 0 1 '+r1(14*s)+' '+r1(-14*s)+'a'+r1(17*s)+' '+r1(17*s)+' 0 0 1 '+r1(31*s)+' '+r1(-2*s)+'a'+r1(11*s)+' '+r1(11*s)+' 0 0 1 '+r1(15*s)+' '+r1(16*s)+'Z',VC)+[[-13,-9],[3,-15],[15,-7]].map(function(v){return elip(x+v[0]*s,y+v[1]*s,2.6*s,2.6*s,C)}).join('')}
function piedra(x,y,s){return elip(x+2*s,y,25*s,5*s,'#1B2145')+pol([[x-22*s,y],[x-15*s,y-13*s],[x-2*s,y-17*s],[x+9*s,y-10*s],[x+13*s,y]],LD)+pol([[x-22*s,y],[x-15*s,y-13*s],[x-2*s,y-17*s],[x-7*s,y]],L)+pol([[x+9*s,y],[x+14*s,y-8*s],[x+23*s,y-6*s],[x+26*s,y]],L)}
function pasto(x,y,s){return[[-7,-9],[-2,-14],[3,-13],[8,-8]].map(function(v){return pol([[x+v[0]*s*.5-1.8*s,y],[x+v[0]*s,y+v[1]*s],[x+v[0]*s*.5+1.8*s,y]],VD)}).join('')}
function flores(x,y,s,f){return[[-11,-15,0],[0,-22,1],[11,-14,2]].map(function(v){var a=x+v[0]*s,b=y+v[1]*s,k=[C,M,K][(v[2]+f)%3];return pth('M'+r1(x+v[0]*s*.55)+' '+r1(y)+'L'+r1(a)+' '+r1(b),'none','stroke="'+VD+'" stroke-width="'+r1(2.2*s)+'" stroke-linecap="round"')+[[-1,0],[1,0],[0,-1],[0,1]].map(function(o){return elip(a+o[0]*3.1*s,b+o[1]*3.1*s,2.9*s,2.9*s,k)}).join('')+elip(a,b,2.1*s,2.1*s,k===M?C:M)}).join('')}
function hongo(x,y,s){return[[0,1],[15,.66]].map(function(v){var a=x+v[0]*s,k=v[1]*s;return rect(r1(a-3.6*k),r1(y-11*k),r1(7.2*k),r1(11*k),r1(2.5*k),K)+pth('M'+r1(a-13*k)+' '+r1(y-10*k)+'a'+r1(13*k)+' '+r1(12*k)+' 0 0 1 '+r1(26*k)+' 0Z',C)+elip(a-5*k,y-14*k,2*k,1.7*k,K)+elip(a+3*k,y-17*k,2.2*k,1.8*k,K)+elip(a+7*k,y-12.5*k,1.6*k,1.4*k,K)}).join('')}
function tronco(x,y,s){return elip(x,y+1*s,40*s,6*s,'#1B2145')+rect(r1(x-34*s),r1(y-17*s),r1(64*s),r1(17*s),r1(8*s),'#A85A34')+pth('M'+r1(x-20*s)+' '+r1(y-11*s)+'h'+r1(26*s)+'M'+r1(x-10*s)+' '+r1(y-5.5*s)+'h'+r1(20*s),'none','stroke="#7E4226" stroke-width="'+r1(2*s)+'" stroke-linecap="round"')+elip(x+30*s,y-8.5*s,6.5*s,8.5*s,'#F3DFAF')+elip(x+30*s,y-8.5*s,3.4*s,4.7*s,'#D9B871')}
function laguna(x,y,s){return elip(x,y,122*s,27*s,'#1B2145')+elip(x,y-2*s,117*s,24*s,'#3D8C90')+elip(x+5*s,y,96*s,17*s,'#4FA5A9')+[[24,-9,13],[24,-3.5,22],[24,2,17],[24,7.5,9]].map(function(v){return rect(r1(x+(v[0]-v[2])*s),r1(y+v[1]*s),r1(v[2]*2*s),r1(3*s),r1(1.5*s),'#F6DDA0')}).join('')+[[-62,3,15],[-38,-8,10],[-30,9,12]].map(function(v){return rect(r1(x+(v[0]-v[2])*s),r1(y+v[1]*s),r1(v[2]*2*s),r1(2.2*s),r1(1.1*s),T)}).join('')+
  [[-104,0],[-96,-9],[-88,2],[99,1],[107,-7]].map(function(v){var a=x+v[0]*s,b=y+(v[1]+8)*s;return pth('M'+r1(a)+' '+r1(b)+'V'+r1(b-32*s),'none','stroke="'+VD+'" stroke-width="'+r1(2.4*s)+'" stroke-linecap="round"')+rect(r1(a-2.8*s),r1(b-37*s),r1(5.6*s),r1(14*s),r1(2.8*s),'#A85A34')}).join('')+piedra(x+72*s,y+25*s,.8*s)+piedra(x-60*s,y+27*s,.62*s)}
function adornos(z,O,ch,n){
  var sem=11+n*7,az=function(){sem=(sem*16807)%2147483647;return sem/2147483647},L9=[],an=z[2]-z[0],al=z[3]-z[1],area=an*al/1e4;az();az();
  var cabe=function(a,b,c,d){return!O.some(function(o){return a<o[2]&&c>o[0]&&b<o[3]&&d>o[1]})};
  /* cada cosa: cuántas, medio ancho, alto, aire alrededor y su dibujo. Lo de atrás, más pequeño. */
  var pon=function(cu,hw,hh,aire,borde,f){for(var k=0,g=0;k<cu&&g<cu*60;g++){var y=z[1]+az()*al,s=(ch?.5:.62)+(ch?.2:.42)*(y-z[1])/al,x=z[0]+az()*an;if(!borde&&(x-hw*s<z[0]+6||x+hw*s>z[2]-6))continue;if(y+(ch?7:10)*s>z[3])continue;
    if(!cabe(x-hw*s-aire,y-hh*s-aire*.5,x+hw*s+aire,y+9*s+aire*.4))continue;O.push([x-hw*s,y-hh*s,x+hw*s,y+9*s]);L9.push([y,f(x,y,s,k)]);k++}};
  if(!ch)pon(1,126,44,24,0,function(x,y,s){return laguna(x,y,s)});
  pon(Math.round(area/(ch?2.6:9)),ch?30:62,ch?92:112,ch?2:8,1,function(x,y,s,k){return ch?arbol(x-9*s,y-5*s,.62*s,VC)+arbol(x+8*s,y,.86*s,VP):arbol(x-34*s,y-7*s,.72*s,VC)+(k%3===2?'':arbol(x+34*s,y-4*s,.62*s,VC))+arbol(x,y,1.02*s,VP)});
  pon(Math.round(area/(ch?4:16)),ch?18:26,ch?70:84,3,1,function(x,y,s,k){return arbol(x,y,.74*s,k%2?VP:VC)});
  if(!ch)pon(Math.max(1,Math.round(area/60)),42,22,8,0,tronco);
  pon(Math.round(area/(ch?6:22)),31,28,4,0,mata);
  pon(Math.round(area/(ch?6:22)),27,20,4,0,piedra);
  pon(Math.round(area/(ch?5:18)),18,28,4,0,function(x,y,s,k){return flores(x,y,s,k)});
  pon(Math.round(area/(ch?9:34)),20,24,4,0,hongo);
  pon(Math.round(area/(ch?3:9)),11,16,3,0,pasto);
  L9.sort(function(a,b){return a[0]-b[0]});
  var h=L9.map(function(v){return v[1]}).join('');
  for(var k=0,g=0;k<Math.round(area/(ch?2.4:7))&&g<900;g++){var x=z[0]+az()*an,y=z[1]+az()*al*.96;if(!cabe(x-7,y-7,x+7,y+7))continue;h+=elip(x,y,ch?1.7:2.6,ch?1.7:2.6,'#F6DDA0');k++}
  return h}
var H20={},C9=C;for(var h9=1;h9<21;h9++)H20[h9]=1;
function valle(m,w,q){
  var cel=m==='cel',tab=m==='tab';w=cel?390:tab?Math.max(700,Math.min(w,1000)):Math.max(1000,w);
  var A=Math.min(w,1640),X=w/2,LO=q.lomas||[],n=LO.length,t=cel?15:20,z=cel?13.5:18,LUZ='#4A5388',COL=['#262E5C','#2C3568','#323C74'],b='',i;
  /* dónde va cada loma: en el celular, una debajo de otra con el camino al lado (si son más de cuatro, a lado y lado); en tableta y computador,
     en arco alrededor de la fogata, y si son muchas, en varias lomas: las de atrás más lejos. El camino siempre sube por el centro. */
  var filas=cel&&n>4,base=cel?118:150,D=[],F=[],rx=cel?(filas?88:142):tab?Math.min(150,A*.17):Math.min(195,A*.118),e=cel?(filas?.6:.65):rx/(tab?203:198),k0,q9;
  if(filas)D=LO.map(function(u,k){return[X+(k%2?95:-95),base+Math.floor(k/2)*142+(k%2?44:0),0]});
  else if(cel)D=LO.map(function(u,k){return[150,base+k*150,0]});
  else{for(k0=n;k0>0;){q9=!F.length&&k0<=(tab?3:4)?k0:tab?(k0>3?2:k0):!F.length&&k0<7?2:Math.min(4,k0);F.push(q9);k0-=q9}
    /* F va de adelante hacia atrás; los primeros de la lista (los que necesitan una palabra) quedan adelante */
    var paso=250,baja=F.length>1?34:tab?84:n===3?50:78,PX={1:[0],2:[-.3,.3],3:[0,-.325,.325],4:[-.13,.13,-.378,.378]};
    F.forEach(function(q,f){var y=base+(F.length-1-f)*paso;PX[q].forEach(function(px,j){if(q===2&&f===F.length-1)px*=F.length>1?.85:.8;
      D.push([X+px*A,y+(q===4?(Math.abs(px)>.2?baja:(j?0:16)):q===3?(j?(j===1?baja:baja-14):0):q===2?(j?0:22):10),f])})})}
  var fin=D.reduce(function(a,d){return Math.max(a,d[1])},0),c=n?fin+(cel?168:n===1?275:225):base+(cel?52:90);
  /* su gente: las que necesitan una palabra van de primeras, delante del fuego */
  var pocas=(q.gente||[]).length<3,U=(q.gente||[]).slice().sort(function(a,b){return!!b.av-!!a.av}),por=cel?3:tab?4:A<1200?5:6,tope=cel?15:tab?16:24,nf=Math.min(2,U.length),mas=Math.max(0,U.length-nf-tope),lad=nf?U.slice(tope,tope+nf):[],ab;
  if(lad.length<nf)lad=U.slice(-nf);ab=U.slice(0,Math.min(tope,U.length-nf));
  var s=cel?.6:.92,larga=ab.some(function(u){return lineas(u.n,cel?14:16).length>1}),alto=(cel?112:150)+(larga?t:0),nfi=Math.ceil(ab.length/por),y1=c+(cel?168:226),fx=cel?126:tab?(pocas?236:Math.min(300,A*.33)):pocas?330:Math.min(480,A*.33);
  var H=nfi?y1+(nfi-1)*alto+(cel?74:118)+(larga?t:0):c+(cel?124:178);
  var q0=Math.floor(ab.length/(nfi||1)),q1=ab.length%(nfi||1),lugar=function(k){var g0=(q0+1)*q1,f=k<g0?Math.floor(k/(q0+1)):q1+Math.floor((k-g0)/q0),nn=q0+(f<q1?1:0),j=(k<g0?k-f*(q0+1):(k-g0)%q0)-(nn-1)/2,p=cel?126:Math.min(tab?186:205,A/(por+.3));return[X+j*p,y1+f*alto+(!cel&&nfi===1&&nn>1&&nn%2&&!j?28:0)]};
  var es=function(x,y,k){return pol([[x,y-k],[x+k*.25,y-k*.25],[x+k,y],[x+k*.25,y+k*.25],[x,y+k],[x-k*.25,y+k*.25],[x-k,y],[x-k*.25,y-k*.25]],K)};
  var lx=X+A*(cel?.34:.36),ly=cel?8:-14,lr=cel?21:38;
  b=elip(lx,ly,lr,lr,'#F6DDA0')+elip(lx-lr*.45,ly-lr*.2,lr*.86,lr*.86,N)+(cel?[[236,-6,4],[374,-10,4],[47,26,4],[164,20,4]]:[[X,-36,7],[X+A*.14,-84,5],[X+A*.24,-10,6],[X-A*.1,-90,4],[X+A*.45,34,5]]).map(function(v){return es(v[0],v[1],v[2])}).join('');
  /* más estrellas, una fugaz y las montañas con nieve */
  b+=(cel?[[210,-12],[90,22],[232,30],[290,40],[14,-10],[384,40]]:[[X-A*.03,-70],[X+A*.05,-8],[X+A*.1,-44],[X+A*.19,-66],[X+A*.29,-58],[X+A*.43,-40],[X+A*.48,-86],[X-A*.05,6],[X+A*.27,30],[X-A*.18,20],[X-A*.33,34],[X+A*.16,26]]).map(function(v){return elip(v[0],v[1],cel?1.2:2,cel?1.2:2,'#DDE0F2')}).join('')+(cel?'':pth('M'+r1(X+A*.075)+' -92l-46 20','none','stroke="#DDE0F2" stroke-width="3" stroke-linecap="round"')+es(X+A*.075-50,-70,6));
  var MT=cel?[[.16,78],[.3,44],[.5,92],[.7,46],[.86,84],[1,40]]:[[.05,46],[.12,104],[.19,58],[.25,84],[.34,38],[.43,74],[.51,122],[.59,56],[.67,86],[.75,42],[.87,106],[.94,60],[1,82]];
  b+=pth('M0 '+(base-30)+MT.map(function(v){return'L'+r1(w*v[0])+' '+(base-v[1])}).join('')+'V'+r1(H)+'H0Z',N3)+MT.map(function(v,k){if(v[1]<78)return'';var a=w*v[0],y=base-v[1],h=cel?15:v[1]>100?30:20,pa=MT[k-1]||[0,30],pb=MT[k+1]||[1.1,v[1]-30],i1=h*w*(v[0]-pa[0])/(v[1]-pa[1]),i2=h*w*(pb[0]-v[0])/(v[1]-pb[1]);return pol([[a,y],[a+i2,y+h],[a+i2*.5,y+h*.78],[a+i2*.16,y+h*1.3],[a-i1*.3,y+h*.8],[a-i1*.62,y+h*1.12],[a-i1,y+h]],'#DDE0F2')}).join('')+rect(0,base-14,w,r1(H-base+14),0,'#232B56');
  for(i=0;i<(cel?15:Math.round(w/52));i++)b+=arbol((i+.5+((i*37)%10-5)/14)*w/(cel?15:Math.round(w/52)),base-9+(i*53)%9,(cel?.2:.33)+((i*29)%7)/(cel?60:42),i%3?'#2A5A55':VP);

  var loma=function(x,y,a,h,f){return pth('M'+r1(x-a)+' '+r1(y+h)+'Q'+r1(x-a*.5)+' '+r1(y)+' '+r1(x)+' '+r1(y)+'Q'+r1(x+a*.5)+' '+r1(y)+' '+r1(x+a)+' '+r1(y+h)+'V'+r1(H)+'H'+r1(x-a)+'Z',f)};
  if(filas)for(i=0;i<Math.ceil(n/2);i++)b+=loma(X+(i%2?60:-60),base+i*142-66,w*.95,70,COL[i%3]);
  else D.map(function(d,k){return[d,k]}).sort(function(a,b){return b[0][2]-a[0][2]||a[0][1]-b[0][1]}).forEach(function(v,k,Z){var d=v[0];if(k&&Z[k-1][0][2]!==d[2])b+=loma(X,base+(F.length-1-d[2])*250-112,w*1.1,60,COL[(d[2]+2)%3]);b+=loma(d[0],d[1]-(cel?66:96),cel?300:F[d[2]]>2?w*.3:n===1?w*.7:w*.44,cel?84:230,COL[v[1]%3])});
  b+=loma(X,c-(cel?92:120),w*.85,cel?90:130,'#3A4580');
  b+=elip(X,c+(cel?44:60),cel?92:tab?190:Math.min(300,A*.21),cel?68:104,LUZ);
  /* caminos */
  var C=[],ult=D[n-1];
  if(filas)C.push([[X,c-20]].concat(D.filter(function(d,k){return!(k%2)}).reverse().map(function(d,i){return[X+(i%2?-5:5),d[1]+30]})));
  else if(cel&&n===1)C.push([[X,c-20],[250,c-62],[322,c-92],[318,ult[1]+44],[ult[0]+72,ult[1]+30]]);
  else if(cel&&n){D.forEach(function(d,k){C.push(k?[[348,d[1]+34],[300,d[1]+28],[d[0]+72,d[1]+30]]:[[348,d[1]+70],[336,d[1]+42],[300,d[1]+29],[d[0]+72,d[1]+30]])});C.push([[X,c-20],[262,c-66],[318,c-94],[343,c-130],[348,c-196],[348,D[0][1]+70]])}
  else{var sale=[[X,c-30]],T9=[[X,c-30]];for(i=1;i<F.length;i++){k0=base+(F.length-1-i)*250+158;T9.push([X+(i%2?20:-20),k0+130],[X,k0]);sale.push([X,k0])}
    if(T9.length>1)C.push(T9);
    D.forEach(function(d){var o=sale[d[2]],dx=d[0]-X;C.push(Math.abs(dx)<2?[o,[X+(d[2]?9:16),(o[1]+d[1]+82)/2-(d[2]?0:20)],[X,d[1]+82]]:[o,[X+dx*.36,o[1]-(o[1]-d[1]-82)*.36],[X+dx*.8,d[1]+82+(o[1]-d[1]-82)*.3],[d[0],d[1]+82]])})}
  var via=C.map(function(P){return suave(P)}),g1=cel?11:17,g2=cel?3.4:5,cam=via.map(function(d){return pth(d,'none','stroke="#D9B871" stroke-width="'+g1+'" stroke-linecap="round" stroke-linejoin="round"')}).join('')+via.map(function(d){return pth(d,'none','stroke="'+N+'" stroke-width="'+g2+'" stroke-linecap="round" stroke-dasharray=".6 '+g2*2.3+'"')}).join('');
  var claros=D.map(function(d){return elip(d[0],d[1]+(filas&&cel?12:10),rx,cel?(filas?62:56):76,LUZ)}).join('');
  /* lo ocupado: letreros y carpas de los líderes, fogata, cinta, gente y cada paso de los caminos */
  var O=D.map(function(d){return[d[0]-rx-3,d[1]-(cel?52:74),d[0]+rx+3,d[1]+(cel?70:88)]});O.push([X-(cel?96:tab?150:205),c-(cel?74:112),X+(cel?96:tab?150:205),c+(cel?98:126)]);
  var gx=cel?58:82,gy=cel?68:104,ga=cel?46:66,L8=function(u){return(lineas(u.n,cel?14:16).length-1)*t};
  lad.forEach(function(u,k){var x=X+(k?1:-1)*fx,y=c+(cel?6:pocas?48:26);O.push([x-gx,y-gy,x+gx,y+ga+L8(u)])});ab.forEach(function(u,k){var v=lugar(k);O.push([v[0]-gx,v[1]-gy,v[0]+gx,v[1]+ga+L8(u)])});
  C.forEach(function(P){for(var i=0;i<P.length-1;i++){var a=P[i-1]||P[i],p1=P[i],p2=P[i+1],e2=P[i+2]||p2;for(var u=0;u<=1;u+=.08){var f=function(j){return.5*(2*p1[j]+(p2[j]-a[j])*u+(2*a[j]-5*p1[j]+4*p2[j]-e2[j])*u*u+(3*p1[j]-a[j]-3*p2[j]+e2[j])*u*u*u)},r0=cel?9:15;O.push([f(0)-r0,f(1)-r0,f(0)+r0,f(1)+r0])}}});
  b+=adornos([0,base+(cel?4:14),w,H],O,cel,n)+(filas?cam+claros:claros+cam);
  /* cada líder: su carpa azul, su fogata, sus personas y sus grupos */
  D.forEach(function(d,k){var u=LO[k],chica=filas&&cel,G=chica?0:Math.min(u.gru||0,3),P=chica?0:Math.min(u.per||0,(cel?10:8)-G),T0=P+G,co=T0>3?Math.ceil(T0/2):T0,pw=46*e,x0=chica?d[0]-24:d[0]-(170*e+co*pw)/2+30*e,o='',j,f;
    if(u.curso){var TT=chica?0:Math.min(u.per||0,8),c2=Math.max(1,Math.ceil(TT/2)),p2=36*e,x1=d[0]-((chica?100:158)*e+(chica?0:c2*p2))/2;
      o+=rect(r1(x1+34*e),r1(d[1]-50*e),r1(5*e),r1(54*e),2,K)+g(x1-1*e,d[1]-74*e,.375*e,window.TW27.dib.parche(u.curso,H20,0,1))+fogata(x1+(chica?118:112)*e,d[1]+2,.56*e);
      if(u.av)o+=pth('M'+r1(x1+36.5*e)+' '+r1(d[1]-70*e)+'v'+r1(-34*e),'none','stroke="'+K+'" stroke-width="'+r1(3.4*e)+'" stroke-linecap="round"')+pol([[x1+37*e,d[1]-105*e],[x1+68*e,d[1]-94*e],[x1+37*e,d[1]-83*e]],C9);
      for(j=0;j<TT;j++){f=Math.floor(j/c2);o+=carpa(x1+160*e+(j%c2)*p2+(f?p2*.42:0),d[1]-(f?-4:36)*e,.34*e,{c:M},0)}}
    else{o+=fogata(x0+94*e,d[1]+2,.56*e)+carpa(x0,d[1],.84*e,{c:T,av:u.av},0);
    for(j=0;j<T0;j++){f=Math.floor(j/co);o+=carpa(x0+152*e+(j%co)*pw+(f?pw*.4:0),d[1]-(T0>co?(f?-2:34)*e:16*e),.4*e,{c:j>=P?T:M},0)}}
    var Ls=lineas(u.n,chica?16:cel?26:n>3?20:22);Ls.forEach(function(l,r){o+=txt(d[0],d[1]+t*1.6+r*t*1.1,l,t)});
    var s9=chica&&u.s.length>21&&u.s.indexOf(' · ')>0?[u.s.slice(0,u.s.indexOf(' · ')),u.s.slice(u.s.indexOf(' · ')+3)]:[u.s];if(s9.length>1&&Ls.length>1)s9=[s9[1]];s9.forEach(function(l,r){o+=txt(d[0],d[1]+t*2.75+(Ls.length-1+r)*t*1.1,l,z,'#E3E5F4')});b+=toca(u,d[0],d[1]-(cel?48:66),rx*1.8,cel?108:146,o)});
  /* la fogata y su gente */
  b+=fogata(X,c+(cel?28:40),cel?.76:1.12);
  var yo=corto(q.yo||'',28),zc=Math.min(cel?17:25,(cel?200:330)/(Math.max(yo.length,4)*.56)),an=yo.length*zc*.55+zc*2,al=zc*1.75,yc=c+(cel?72:86);
  if(yo){[-1,1].forEach(function(v){b+=pol([[X+v*(an/2-8),yc-al/2+6],[X+v*(an/2+15),yc-al/2+6],[X+v*(an/2+7),yc+6],[X+v*(an/2+15),yc+al/2+6],[X+v*(an/2-8),yc+al/2+6]],'#C58F2C')});
    b+=rect(r1(X-an/2),r1(yc-al/2),r1(an),r1(al),4,M)+'<text x="'+r1(X)+'" y="'+r1(yc+zc*.35)+'" text-anchor="middle" fill="'+N+'" style="font:800 '+r1(zc)+"px 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em\">"+esc(yo)+'</text>'}
  var una=function(u,x,y){var o=carpa(x-4*s,y,s,{c:M,av:u.av,luz:u.luz},0),Ls=lineas(u.n,cel?14:16);Ls.forEach(function(l,r){o+=txt(x,y+t*1.3+4+r*t*1.1,l,t)});o+=txt(x,y+t*2.45+4+(Ls.length-1)*t*1.1,u.s,z,'#D5D8EE');b+=toca(u,x,y-(cel?44:66),cel?118:150,(cel?92:128)+(Ls.length-1)*t,o)};
  lad.forEach(function(u,k){una(u,X+(k?1:-1)*fx,c+(cel?6:pocas?48:26))});
  ab.forEach(function(u,k){var v=lugar(k);una(u,v[0],v[1])});
  return{svg:'<svg class="g-camp" viewBox="0 0 '+w+' '+r1(H)+'" role="group" aria-label="'+esc(q.al||'Tu gente')+'">'+b+'</svg>',mas:mas}}
/* qué es cada dibujo */
function leyenda(){return[['Una persona',{c:M}],['Ya tiene su grupo',{c:T},1],['Necesita tu palabra',{c:M,av:1}]].map(function(k){return'<div><svg viewBox="-72 -118 '+(k[2]?204:150)+' 132" aria-hidden="true">'+(k[2]?fogata(96,4,.46):'')+carpa(0,0,1,k[1],0).replace(/(M0 -68V-112" fill="none" stroke=")#F2EDE4/,'$1'+N)+'</svg><span>'+k[0]+'</span></div>'}).join('')}
function mini(c,av){return'<svg viewBox="-70 -118 150 126" width="92" aria-hidden="true">'+carpa(0,0,1,{c:c,av:av},0)+'</svg>'}
window.G27={valle:valle,leyenda:leyenda,mini:mini,col:{al_dia:V,atrasado:M,retomar:C,ritmo:T,pausa:L,sin_entrar:K,termino:N},N:N,K:K,V:V,M:M,C:C,T:T,L:L,
  ic:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-4 2.8-6.4 6.5-6.4s6.5 2.4 6.5 6.4M15.5 4.9a3.4 3.4 0 0 1 0 6.2M18 14.2c2.2.9 3.5 2.9 3.5 5.8"/></svg>'};
})();
