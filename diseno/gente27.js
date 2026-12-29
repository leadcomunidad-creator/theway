/* Mi gente (28-dic-2026, diseño aprobado por Juan): el campamento. Una carpa por persona o por grupo; las de la bandera necesitan una palabra. Solo dibuja: no lee ni guarda datos. */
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
/* m: cel, tab o pc. U: [{n:nombre, t:nombre completo, c:color, av:necesita, luz, dato:atributos}]. Las que necesitan van adelante, junto al fuego. */
function camp(m,U,al){
  var cel=m==='cel',w=cel?390:m==='tab'?820:1180,k=w/820,av=U.filter(function(u){return u.av}),fr=av.slice(0,cel?3:4),at=av.slice(fr.length).concat(U.filter(function(u){return!u.av})),tope=cel?20:m==='tab'?24:33,mas=Math.max(0,at.length-tope);at=at.slice(0,tope);
  var por=cel?5:m==='tab'?8:11;if(at.length<=por-1)por=Math.max(at.length,1);else if(at.length<=2*(por-1)&&at.length>por)por=Math.ceil(at.length/2);
  var s=cel?(por<5?.6:.46):(por<8?.86:.7),alto=cel?(por<5?90:82):112,y0=cel?166:214,filas=Math.ceil(at.length/por),ult=filas?y0+(filas-1)*alto:cel?96:130,tam=cel?(por<5?14:13):16.5;
  var fy=ult+(cel?128:166),h=cel?(fr.length===3?fy+196:fr.length?fy+96:fy+34):fy+(fr.length?74:44);
  var b=cielo(w,h,cel?88:118,cel?[[40,22,5],[330,28,6],[210,14,4],[120,38,3.5]]:[[60*k,30,6],[690*k,40,7],[430*k,22,5],[250*k,54,4],[560*k,64,4]]);
  b+=cel?pino(12,126,.6)+pino(380,128,.62):pino(22,166,.9)+pino(w-22,170,.9);
  at.forEach(function(u,i){var f=Math.floor(i/por),n=f===filas-1?at.length-f*por:por,j=i-f*por,p=w/(por+(cel?0:.4));
    b+=carpa(w/2+(j-(n-1)/2)*p-(cel?4:6),y0+f*alto,s,Object.assign({},u,{n:corto(u.n,cel?(por<5?12:10):13)}),tam)});
  var P=cel?[[68,fy+56],[316,fy+56],[190,fy+154]]:({1:[.27],2:[.25,.75],3:[.15,.33,.74],4:[.13,.31,.69,.87]}[fr.length]||[]).map(function(x){return[w*x,fy+26]}),fs=cel?.86:fr.length>2&&m==='tab'?.98:1.2;
  b+=fogata(cel?195:w/2,fy,cel?.74:.98);
  fr.forEach(function(u,i){b+=carpa(P[i][0],P[i][1],fs,Object.assign({},u,{n:corto(u.n,cel?17:18)}),cel?16:19)});
  return{svg:'<svg class="g-camp" viewBox="0 0 '+w+' '+r1(h)+'" role="group" aria-label="'+esc(al)+'">'+b+'</svg>',mas:mas}}
function mini(c,av){return'<svg viewBox="-70 -118 150 126" width="92" aria-hidden="true">'+carpa(0,0,1,{c:c,av:av},0)+'</svg>'}
window.G27={camp:camp,mini:mini,col:{al_dia:V,atrasado:M,retomar:C,ritmo:T,pausa:L,sin_entrar:K,termino:N},N:N,K:K,V:V,M:M,C:C,T:T,L:L,
  ic:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-4 2.8-6.4 6.5-6.4s6.5 2.4 6.5 6.4M15.5 4.9a3.4 3.4 0 0 1 0 6.2M18 14.2c2.2.9 3.5 2.9 3.5 5.8"/></svg>'};
})();
