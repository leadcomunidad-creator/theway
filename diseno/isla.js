/* THE WAY · Mi Mapa: el mapa del tesoro (Juan, 29-dic-2026). UN solo mapa: la isla con las 3 expediciones, sus 9 montañas y las 3 rutas de cada una.
   No cambia de dibujo: se acerca (todo → la montaña → la ruta con sus 20 días). Solo dibuja; no lee ni guarda nada. Necesita antes arte.js y 2027.js.
   En orden (Mentalidad): un sendero, y un campamento donde termina cada ruta. Las demás: tres senderos, cada quien escoge el suyo. */
(function(){'use strict';
var H_=window.TW27.dib,A=H_.A,pol=H_.pol,tx=H_.tx,to=H_.to,rect=H_.rect,circ=H_.circ,g=H_.g,carpa=H_.carpa,suave=H_.suave,linea=H_.linea,pino=H_.pino,enlace=H_.enlace,bandera=H_.bandera,esc=TW27.esc,EXP=TW27.EXP;
var N='#1B2145',K='#F2EDE4',T='#6CC0C4',M='#E6B24C',C='#FF7F57',N9='#0F1430',C9='#D9603C',K9='#D8CFBF',ARENA='#EBD49C';
/* dónde va cada cosa, de 0 a 1: celular y tableta de pie (alto) · tableta acostada y computador (ancho) */
var ALTO={m:{'10':[.2,.268],'11':[.5,.318],'12':[.8,.268],'02':[.21,.56],'22':[.79,.56],'01':[.2,.752],'20':[.8,.752],'00':[.21,.94],'21':[.79,.94]},base:[.5,.868],
  e:[[.21,.352,-4],[.5,.05,0],[.79,.352,4]],lago:[.46,.49,.12,.042],
  rio:[[[.44,.47],[.38,.425],[.385,.37],[.3,.328],[.12,.318],[-.05,.3]],[[.5,.47],[.62,.425],[.615,.37],[.7,.328],[.88,.318],[1.05,.3]]],
  via:[[[.5,.88],[.42,.905],[.37,.96],[.29,.965],[.21,.94]],[[.21,.94],[.34,.915],[.4,.865],[.36,.81],[.2,.752]],[[.2,.752],[.34,.725],[.4,.67],[.36,.61],[.21,.56]],[[.5,.88],[.58,.905],[.63,.96],[.71,.965],[.79,.94]],[[.79,.94],[.66,.915],[.6,.865],[.64,.81],[.8,.752]],[[.8,.752],[.66,.725],[.61,.67],[.65,.61],[.79,.56]],[[.5,.88],[.54,.81],[.46,.75],[.54,.675],[.47,.6],[.6,.53],[.63,.45],[.52,.38],[.5,.318]],[[.5,.318],[.4,.328],[.33,.298],[.2,.268]],[[.5,.318],[.6,.328],[.67,.298],[.8,.268]]],
  p:[[.09,.6],[.91,.62],[.45,.7],[.56,.76],[.43,.6],[.58,.6],[.08,.42],[.93,.42],[.35,.15],[.65,.15],[.08,.17],[.92,.17],[.07,.8],[.94,.8],[.5,.955]],l:[[.5,.655],[.4,.8],[.36,.43],[.68,.5]],b:[.1,.045]};
var ANCHO={m:{'10':[.37,.43],'11':[.5,.52],'12':[.63,.43],'02':[.225,.47],'22':[.775,.47],'01':[.105,.72],'20':[.895,.72],'00':[.285,.9],'21':[.715,.9]},base:[.5,.9],
  e:[[.1,.17,-4],[.5,.062,0],[.9,.17,4]],lago:[.47,.705,.06,.055],
  rio:[[[.44,.7],[.39,.6],[.31,.54],[.295,.4],[.3,.2],[.27,-.05]],[[.5,.7],[.61,.6],[.69,.54],[.705,.4],[.7,.2],[.73,-.05]]],
  via:[[[.5,.92],[.43,.955],[.36,.95],[.285,.9]],[[.285,.9],[.19,.95],[.13,.87],[.105,.72]],[[.105,.72],[.19,.74],[.2,.6],[.225,.47]],[[.5,.92],[.57,.955],[.64,.95],[.715,.9]],[[.715,.9],[.81,.95],[.87,.87],[.895,.72]],[[.895,.72],[.81,.74],[.8,.6],[.775,.47]],[[.5,.92],[.55,.84],[.545,.74],[.585,.66],[.56,.58],[.5,.52]],[[.5,.52],[.44,.56],[.42,.47],[.37,.43]],[[.5,.52],[.56,.56],[.58,.47],[.63,.43]]],
  p:[[.4,.8],[.42,.83],[.6,.8],[.62,.83],[.36,.62],[.65,.65],[.14,.38],[.86,.38],[.05,.48],[.95,.48],[.06,.86],[.94,.86],[.43,.2],[.57,.2],[.185,.8],[.815,.8]],l:[[.38,.68],[.63,.72],[.055,.6],[.945,.6]],b:[.028,.955]};
/* los senderos de una montaña, en su propio cuadro de 400 */
var ORD=[[[200,470],[196,436],[120,424],[52,398],[74,350],[140,338],[210,346],[280,338],[318,318]],[[318,318],[310,290],[258,271],[150,267],[111,245],[150,224],[226,222],[258,201],[222,180],[126,178]],[[126,178],[150,148],[186,122],[204,92],[190,58],[200,12]]],
  LIB=[[[200,470],[90,446],[66,410],[88,330],[132,262],[140,200],[172,130],[186,70],[200,12]],[[200,470],[200,392],[208,330],[193,262],[206,196],[196,128],[200,12]],[[200,470],[310,446],[334,410],[312,330],[268,262],[260,200],[228,130],[214,70],[200,12]]];
function via(Q,c,w,d){return'<path d="'+linea(Q)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'}
function tapa(Q,f){return'<path d="'+linea(Q)+'Z" fill="'+f+'"/>'}
/* cinta de pergamino con las puntas dobladas; p = tamaño de la punta */
function cinta(x,y,w,h,f,os,p,gr){p=p||1;return'<g'+(gr?' transform="rotate('+gr+' '+x+' '+y+')"':'')+'>'+[-1,1].map(function(s){return pol([[x+s*(w/2-10*p),y-h/2+6*p],[x+s*(w/2+14*p),y-h/2+6*p],[x+s*(w/2+7*p),y+6*p],[x+s*(w/2+14*p),y+h/2+6*p],[x+s*(w/2-10*p),y+h/2+6*p]],os)}).join('')+rect(x-w/2,y-h/2,w,h,3*p,f)+'</g>'}
function largo(P){var L=[0],k;for(k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));return L}
function en(P,L,d){var k=1;while(k<L.length-1&&L[k]<d)k++;var t=Math.max(0,Math.min(1,(d-L[k-1])/((L[k]-L[k-1])||1)));return[P[k-1][0]+(P[k][0]-P[k-1][0])*t,P[k-1][1]+(P[k][1]-P[k-1][1])*t]}
/* los 20 días de una ruta: ini y fin dejan libre el pie, los campamentos y la bandera */
function dias(ord,n){var P=suave((ord?ORD:LIB)[n],18),L=largo(P),t=L[L.length-1],a=ord?[14,12,8][n]:18,z=ord?[14,12,14][n]:26,s=(t-a-z)/20,D=[],d;for(d=1;d<=20;d++)D.push(en(P,L,a+s*(d-.5)));return{P:P,L:L,D:D,s:s,a:a}}
function trozo(q,hasta){var o=[],k;for(k=0;k<q.P.length&&q.L[k]<hasta;k++)o.push(q.P[k]);o.push(en(q.P,q.L,hasta));return o}
function parte(s){var W=s.split(' '),r=[s],m=99,k;if(s.length<11||W.length<2)return r;for(k=1;k<W.length;k++){var a=W.slice(0,k).join(' '),b=W.slice(k).join(' '),q=Math.max(a.length,b.length);if(q<m){m=q;r=[a,b]}}return r}

function monte(k,cs,o){/* cs: tres {id,n,l,estado,dia,h} · o: {f,z} tamaño del nombre visto de lejos */
  var ord=k[0]==='0',nom=EXP[+k[0]][2][+k[1]],b,c='',mia=cs.some(function(q){return/aqui|fin/.test(q.estado)});
  b=A.monte+'<path d="M-24 428Q20 398 74 414T190 410T316 412T424 428Q330 446 200 446T-24 428Z" fill="#B4D888"/>'+[[-14,432,1],[14,440,1.3],[388,436,1.25],[416,430,.95]].map(function(p){return pino(p[0],p[1],p[2])}).join('');
  var Q=cs.map(function(q,n){return dias(ord,n)});
  b+='<g class="i-send">'+Q.map(function(q){return via(q.P,N,4.4,'9 9')}).join('')+'</g>';
  cs.forEach(function(q,n){if(/aqui|fin/.test(q.estado))b+=via(q.estado==='fin'?Q[n].P:trozo(Q[n],Q[n].a+Q[n].s*(q.dia-.5)),C,6.4,'9 9')});
  b+=bandera();
  if(ord)b+=carpa(322,323,.5,cs[0].estado==='fin'?C:'#FFFFFF',cs[0].estado==='fin'?C9:K9)+carpa(119,183,.42,cs[1].estado==='fin'?C:'#FFFFFF',cs[1].estado==='fin'?C9:K9);
  /* lejos: el nombre de la montaña y «Estás aquí» */
  cs.forEach(function(q,n){if(q.estado==='aqui'){var p=Q[n].D[q.dia-1];b+='<g class="i0 i1">'+circ(p[0],p[1],13,M,'stroke="'+N+'" stroke-width="4"')+circ(p[0],p[1],4.4,N)+'</g>'}});
  var f=o.f/o.z,w=nom.length*f*.56+f*1.1,vi=cs.some(function(q){return q.estado==='aqui'});
  c+='<g class="i0">'+(vi?rect(200-f*2.7,490-f*1.95,f*5.4,f*1.6,f*.3,M)+to(200,490-f*.98,'Estás aquí',f*.86,N):'')+cinta(200,490,w,f*1.55,mia?C:N,mia?C9:N9,f/28)+tx(200,490+f*.34,nom,f,mia?N:K)+'</g>';
  c+='<g class="i1 i2">'+cinta(200,490,nom.length*13.5+36,36,N,N9,.9)+tx(200,498.5,nom,24,K)+'</g>';
  /* la montaña de cerca: el letrero de cada ruta */
  c+='<g class="i1">'+cs.map(function(q,n){var L=!q.n?['Muy pronto']:ord?[q.n]:parte(q.n),S=[],fs=ord?20:17.5;
    if(ord)S.push('Ruta '+(n+1));if(q.l)S.push(q.l);S.push(q.estado==='aqui'?'Estás aquí · Día '+q.dia:q.estado==='fin'?'Terminada':q.estado==='ver'?'Ver curso':q.estado==='luego'?'Después de la '+n:q.n?'Muy pronto':'');S=S.filter(Boolean);
    if(ord)S=[S.join(' · ')];
    var W=Math.max.apply(0,L.map(function(t){return t.length*fs*.56}).concat(S.map(function(t){return t.length*7.3})))+(ord?26:18),h=(fs+1.5)*L.length+16*S.length+13,x=ord?[198,182,Math.min(262+W/2,432-W/2)][n]:[62,200,338][n],y=ord?[386,304,96][n]-h/2:n===1?262:334,on=q.estado==='aqui',gr=ord?[-1.5,1.5,-1.5][n]:[-1.5,0,1.5][n];
    if(ord&&n===1)y=280;
    var t='<g'+(gr?' transform="rotate('+gr+' '+x+' '+(y+h/2)+')"':'')+'>'+cinta(x,y+h/2,W,h,on?C:K,on?C9:K9,.8)+L.map(function(s,v){return tx(x,y+fs+3+(fs+1.5)*v,s,fs,N)}).join('')+S.map(function(s,v){return to(x,y+18.5+(fs+1.5)*L.length+16*v,s,14,N)}).join('')+'</g>';
    return/aqui|fin/.test(q.estado)?'<g data-ver="'+esc(q.id)+'" role="button" tabindex="0" style="cursor:pointer" aria-label="'+esc(q.n)+': ver mi ruta">'+t+'</g>':q.estado==='ver'?enlace(q.h,t,q.n+': ver curso'):t}).join('')+'</g>';
  /* la ruta de cerca: sus 20 días y el campamento de cada semana */
  cs.forEach(function(q,n){if(!/aqui|fin/.test(q.estado))return;var R=Q[n],s=R.s,fin=q.estado==='fin',hoy=fin?21:q.dia,r='',tn=[],e=ord?0:n===0?-1:1,d;
    r+=via(R.P,ARENA,s*.62)+via(R.P,N,s*.11,r2(s*.24)+' '+r2(s*.24))+via(fin?R.P:trozo(R,R.a+s*(hoy-.5)),C,s*.17);
    for(d=5;d<=20;d+=5){if(ord&&d===20&&n<2)continue;var p=R.D[d-1],ya=fin||hoy>d,z=s/(ord&&n===1?84:66),cp=null;/* la carpa, donde no tape ningún día */
      (e?[[e*1.35,.45]]:[[0,-.5],[1.3,.4],[-1.4,.4],[0,1.75],[1.3,-.2],[-1.4,-.2]]).forEach(function(v){var X=p[0]+v[0]*s,Z=p[1]+v[1]*s,m=0;R.D.forEach(function(a){if(a[0]>X-46*z-s*.3&&a[0]<X+60*z+s*.3&&a[1]>Z-62*z-s*.25&&a[1]<Z+s*.25)m++});if(!cp||m<cp[2])cp=[X,Z,m]});
      tn.push([cp[0],cp[1]-s*.4]);r+=carpa(cp[0],cp[1],z,ya?C:n===2&&ord?K:'#FFFFFF',ya?C9:n===2&&ord?'#C9BFAE':K9)}
    R.D.forEach(function(p,i){d=i+1;if(d===hoy)return;r+=circ(p[0],p[1],s*.44,d<hoy?C:K,'stroke="'+N+'" stroke-width="'+r2(s*.07)+'"')+tx(p[0],p[1]+s*.18,d,s*.51,N)});
    if(!fin){var h=R.D[hoy-1],fb=s*.6,wb=fb*5.9,hb=fb*1.75,mejor=null,x0=Math.min.apply(0,R.D.map(function(q){return q[0]})),x1=Math.max.apply(0,R.D.map(function(q){return q[0]}));
      /* el aviso va por el lado donde no tape días, carpas ni el nombre */
      [[0,-1],[0,1],[1,0],[-1,0],[0,-1,-1],[0,-1,1],[0,1,-1],[0,1,1]].forEach(function(v){var bx=h[0]+v[0]*(s*.95+wb/2)+(v[2]||0)*wb*.34,by=h[1]+v[1]*s*1.45,m=0;R.D.concat(tn).forEach(function(p,i){if(i!==hoy-1&&Math.abs(p[0]-bx)<wb/2+s*.35&&Math.abs(p[1]-by)<hb/2+s*.35)m+=i<20?2:3});
        if(by+hb/2>470&&Math.abs(bx-200)<110+wb/2)m+=4;if(e?bx-wb/2<-30||bx+wb/2>430:bx-wb/2<x0-2.1*s||bx+wb/2>x1+2.1*s)m+=3;if(!mejor||m<mejor.m)mejor={m:m,x:bx,y:by,v:v}});
      var v=mejor.v,q1=s*.6,q2=s*1.05,q3=s*.25;
      r+=pol(v[0]?[[h[0]+v[0]*q1,h[1]],[h[0]+v[0]*q2,h[1]-q3],[h[0]+v[0]*q2,h[1]+q3]]:[[h[0],h[1]+v[1]*q1],[h[0]-q3,h[1]+v[1]*q2],[h[0]+q3,h[1]+v[1]*q2]],N)+rect(mejor.x-wb/2,mejor.y-hb/2,wb,hb,hb/2,N)+to(mejor.x,mejor.y+fb*.35,'Estás aquí',fb*1.05,M)+circ(h[0],h[1],s*.58,M,'stroke="'+N+'" stroke-width="'+r2(s*.11)+'"')+tx(h[0],h[1]+s*.22,hoy,s*.62,N)}
    c+='<g class="i2 i-dias" data-dias="'+esc(q.id)+'">'+r+'</g>'});
  return'<g class="i-monte" data-area="'+k+'" role="button" tabindex="0" aria-label="'+esc(nom)+': acercarse">'+b+c+'</g>'}
function r2(n){return Math.round(n*100)/100}
function loma(x,y,s){return g(x,y,s,'<path d="M-150 0Q-90 -92 0 -96Q86 -92 150 0Q0 26 -150 0Z" fill="#A3CC72"/><path d="M0 -96Q86 -92 150 0Q80 14 18 14Q44 -46 0 -96Z" fill="#7FAE4E"/>')}
function rosa(x,y,s){var r=circ(0,0,120,'none','stroke="'+N+'" stroke-width="8"')+circ(0,0,98,'none','stroke="'+N+'" stroke-width="3"'),k;for(k=0;k<8;k++){var L=k%2?82:142;r+='<g transform="rotate('+k*45+')">'+pol([[0,-L],[0,0],[-22,-26]],k?N:C)+pol([[0,-L],[0,0],[22,-26]],k?K:C9)+'</g>'}return'<g transform="translate('+r1(x)+' '+r1(y)+') scale('+s+' '+s*.8+') rotate(-12)">'+r+'</g>'}
function r1(n){return Math.round(n*10)/10}

/* w,h: tamaño de la pantalla del mapa en puntos · montes: {'21':[ruta,ruta,ruta],…} · devuelve el dibujo y a dónde acercarse */
function isla(w,h,montes){
  var alto=w/h<1.15,Y=alto?ALTO:ANCHO,W=alto?1000:1040*w/h,H=alto?1000*h/w:1040,u=W/w,pf=Math.max(12.5,Math.min(21,w/40,h/34)),r=pf*.85*u,t=r*2.3,Hi=H-t-r*2.2,b='',z=alto?Math.min(.6,Hi*.172/500):Math.min(.74,W*.148/400,Hi*.365/500),i;
  function p(q){return[q[0]*W,t+q[1]*Hi]}function P(Q){return Q.map(p)}
  /* el pergamino, gastado a los lados */
  var iz=[],de=[],mo=[0,.5,-.3,.7,.1,-.4,.35,.8,-.15,.4],ns=Math.round(H/(r*2.4)),m=r*.75;for(i=0;i<=ns;i++){iz.push([m+mo[i%10]*r*.45,r+(H-2*r)*i/ns]);de.unshift([W-m-mo[(i*3+4)%10]*r*.45,r+(H-2*r)*i/ns])}
  b+=rect(-W,-H,3*W,3*H,0,M)+tapa(iz.concat(de).map(function(q){return[q[0]+r*.3,q[1]+r*.4]}),'#C08F32')+tapa(iz.concat(de),'#D9B871')+tapa(iz.map(function(q){return[q[0]+r*.28,q[1]]}).concat(de.map(function(q){return[q[0]-r*.28,q[1]]})),'#F3DFAF');
  /* la isla, con altura en el borde */
  function borde(k,dy){var o=[],j;for(j=0;j<72;j++){var a=j/36*Math.PI,c=Math.cos(a),s=Math.sin(a),e=alto?.42:.5,v=1+.014*Math.sin(5*a+1)+.011*Math.sin(9*a+2);o.push([W*(.5+(alto?.455:.468)*k*v*Math.sign(c)*Math.pow(Math.abs(c),e)),t+Hi*(.51+(alto?.472:.475)*k*v*Math.sign(s)*Math.pow(Math.abs(s),e*1.1))+(dy||0)])}return o}
  var I=borde(1),q9=Math.min(W,H)/1000;
  b+=tapa(borde(1.026,9*q9),'#CDE7E4')+tapa(borde(1.012,13*q9),'#93D3D6')+tapa(borde(1,17*q9),'#B8862F')+tapa(borde(1,9*q9),M)+tapa(I,'#C6E0A0');
  var cid='isla'+(++isla.n);b+='<clipPath id="'+cid+'"><path d="'+linea(I)+'Z"/></clipPath><g clip-path="url(#'+cid+')">';
  ['00','01','02','20','21','22','11'].forEach(function(k,j){var c=p(Y.m[k]),rx=400*z*(k==='11'?(alto?1.5:1.4):.8),ry=190*z*(k==='11'?1.3:1),o=[],a;for(a=0;a<40;a++){var th=a/20*Math.PI,v=1+.08*Math.sin(3*th+j)+.05*Math.sin(2*th+2*j);o.push([c[0]+rx*v*Math.cos(th),c[1]-150*z+ry*v*Math.sin(th)])}b+=tapa(o,'#B4D888')});
  Y.rio.forEach(function(q){var R=suave(P(q),16);b+=via(R,'#4FA5A9',27*q9)+via(R.map(function(a){return[a[0],a[1]+2*q9]}),T,20*q9)});b+='</g>';
  var la=[],lc=p(Y.lago),lx=Y.lago[2]*W,ly=Y.lago[3]*Hi;for(i=0;i<40;i++){var th=i/20*Math.PI,v=1+.07*Math.sin(3*th+1)+.05*Math.sin(2*th);la.push([lc[0]+lx*v*Math.cos(th),lc[1]+ly*v*Math.sin(th)])}
  b+=tapa(la.map(function(a){return[a[0],a[1]-5*q9]}),'#4FA5A9')+tapa(la,T)+[[-.4,-.2],[.3,.25],[-.1,.5]].map(function(a){var x=lc[0]+a[0]*lx,y=lc[1]+a[1]*ly,e=16*q9;return'<path d="M'+r1(x-e)+' '+r1(y)+'q'+e/2+' '+-e*.4+' '+e+' 0t'+e+' 0" stroke="'+K+'" stroke-width="'+3*q9+'" fill="none" stroke-linecap="round"/>'}).join('');
  Y.l.forEach(function(q){var a=p(q);b+=loma(a[0],a[1],.42*q9)});
  /* caminos desde el Campamento Base y el puente donde cruzan el río */
  var V=Y.via.map(function(q){return suave(P(q),16)});V.forEach(function(q){b+=via(q,ARENA,15*q9)});
  Y.rio.forEach(function(q){var R=suave(P(q),16);V.forEach(function(v){for(var a=1;a<v.length;a++)for(var c=1;c<R.length;c++){var A1=v[a-1],A2=v[a],B1=R[c-1],B2=R[c],dx=A2[0]-A1[0],dy=A2[1]-A1[1],ex=B2[0]-B1[0],ey=B2[1]-B1[1],D=dx*ey-dy*ex;if(!D)continue;var s=((B1[0]-A1[0])*ey-(B1[1]-A1[1])*ex)/D,n=((B1[0]-A1[0])*dy-(B1[1]-A1[1])*dx)/D;if(s<0||s>=1||n<0||n>=1)continue;
    var tb='',j;for(j=0;j<7;j++)tb+=rect(-39+j*11.2,-15,10,30,1.5,j%2?'#D9A441':M);b+='<g transform="translate('+r1(A1[0]+dx*s)+' '+r1(A1[1]+dy*s)+') rotate('+r1(Math.atan2(dy,dx)*180/Math.PI)+') scale('+q9+')">'+rect(-42,-18,84,36,3,'#8A6A4A')+tb+'</g>'}})});
  V.forEach(function(q){b+=via(q,N,4.4*q9,r1(11*q9)+' '+r1(10*q9))});
  /* montañas y pinos, de lo lejano a lo cercano */
  var S=Object.keys(Y.m).map(function(k){var c=p(Y.m[k]);return[c[1],g(r1(c[0]-200*z),r1(c[1]-470*z),r2(z*100)/100,monte(k,montes[k],{f:pf*u,z:z}))]});
  Y.p.forEach(function(q,j){var a=p(q);S.push([a[1],pino(a[0],a[1],(j%3?1:1.25)*q9)])});S.sort(function(a,c){return a[0]-c[0]}).forEach(function(q){b+=q[1]});
  var B=p(Y.base),fb=pf*u;b+=carpa(B[0]-fb*.3,B[1]+fb*.2,fb/19,C,C9)+cinta(B[0],B[1]+fb*1.15,fb*8.9,fb*1.55,N,N9,fb/28)+tx(B[0],B[1]+fb*1.48,'Campamento Base',fb,K);
  /* nombres de las expediciones */
  EXP.forEach(function(e,j){var c=p(Y.e[j]),f=pf*1.42*u;c[1]=Math.max(c[1],r*2.2+f*1.15);b+='<g class="i0" transform="rotate('+Y.e[j][2]+' '+r1(c[0])+' '+r1(c[1])+')">'+cinta(c[0],c[1],e[0].length*f*.57+f*.9,f*2.15,C,C9,f/36)+to(c[0],c[1]-f*.42,'Expedición',f*.56,N)+tx(c[0],c[1]+f*.6,e[0],f,N)+'</g>'});
  var ro=p(Y.b);b+=rosa(ro[0]+r*.4,ro[1],(alto?.34:.32)*q9);
  /* los rollos */
  [r*1.05,H-r*1.05].forEach(function(y){b+=rect(r*.1,y-r+r*.25,W-r*.2,2*r,r,'#C08F32')+rect(0,y-r,W,2*r,r,'#D9B871')+rect(r*.5,y-r,W-r,r*1.1,r*.55,'#F3DFAF')+[r*.9,W-r*.9].map(function(x){return[[.62,1,'#B8862F'],[.38,.64,'#F3DFAF'],[.18,.32,'#B8862F']].map(function(o){return'<ellipse cx="'+r1(x)+'" cy="'+r1(y)+'" rx="'+r1(r*o[0])+'" ry="'+r1(r*o[1])+'" fill="'+o[2]+'"/>'}).join('')}).join('')});
  function mirar(cx,cy,e,v){/* e: unidades por punto de pantalla · v: alto que queda a la vista (abajo va la franja con el botón) */e=Math.min(e,u);var vw=w*e,vh=v*e;return[Math.max(0,Math.min(W-vw,cx-vw/2)),Math.max(0,Math.min(H-vh,cy-vh/2)),vw,h*e]}
  return{svg:'<svg class="isla" role="group" aria-label="El mapa de THE WAY: tres expediciones, nueve montañas" viewBox="0 0 '+r1(W)+' '+r1(H)+'" preserveAspectRatio="xMidYMid slice">'+b+'</svg>',
    todo:[0,0,W,H],W:W,H:H,
    monte:function(k,v){var c=p(Y.m[k]),e=Math.max(500*z/w,570*z/v);return mirar(c[0],c[1]-232*z,e,v)},
    ruta:function(k,n,dia,v){var c=p(Y.m[k]),R=dias(k[0]==='0',n),X=R.D.map(function(q){return q[0]}),Z=R.D.map(function(q){return q[1]}),s=R.s,x0=Math.min.apply(0,X)-2.2*s,x1=Math.max.apply(0,X)+2.2*s,y0=Math.min.apply(0,Z)-1.8*s,y1=Math.max(Math.max.apply(0,Z)+1.8*s,k[0]!=='0'||!n?514:0),e=Math.max((x1-x0)*z/w,(y1-y0)*z/v,s*z/52),cx=(x0+x1)/2,cy=(y0+y1)/2,mx=s*z/26;
      if(e>mx){e=mx;var d=R.D[Math.max(0,Math.min(19,dia-1))];cx=d[0];cy=d[1]}
      return mirar(c[0]+(cx-200)*z,c[1]+(cy-470)*z,e,v)}}}
isla.n=0;
window.TW27.isla=isla;
})();
