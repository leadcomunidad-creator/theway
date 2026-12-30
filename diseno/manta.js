/* THE WAY 2027 · «Tus parches»: la manta del campamento (escogida por Juan el 29-dic-2026, imagen 118, opción 1).
   Una franja por expedición, una fila por montaña y un puesto por curso. Solo dibuja: no lee ni guarda nada. Necesita antes arte.js y 2027.js.
   Curso nuevo: su id aquí, en EXPE (los nombres son los de AREAS en inscripcion/index.html), y su dibujo en CUR de 2027.js. */
(function(){'use strict';
var D=TW27.dib,A=D.A,g=D.g,pol=D.pol,tx=D.tx,to=D.to,rect=D.rect,circ=D.circ;
var N='#1B2145',K='#F2EDE4',L='#97A4E6',L2='#7F8CD4',T='#6CC0C4',T2='#4FA5A9',T3='#3D8C90',V='#A3CC72',V2='#86B257',M='#E6B24C',C='#FF7F57',C2='#E0663F',S='#141936';
var _={n:''};
var EXPE=[['Mentalidad',L,L2,[['Identidad',[{n:'De Regreso a Casa'},{n:'Sit Walk Stand'},{n:'Como en el Cielo'}]],['Sanidad',[{n:'¿Cómo está tu Alma?'},{n:'Reset 1'},{n:'Reset 2'}]],['Renovación',[_,{n:'Metanoia',id:'metanoia'},_]]]],
 ['Capacidad',T,T2,[['Espiritual',[_,_,_]],['Emocional',[_,_,_]],['Física',[_,_,_]]]],
 ['Habilidad',C,C2,[['Personales',[_,_,_]],['Relacionales',[{n:'Uniendo Caminos',id:'preparados'},{n:'Fortalecer el matrimonio'},{n:'Matrimonios en crisis'}]],['Vocacionales',[_,_,_]]]]];
function P(d,f,x){return'<path d="'+d+'" fill="'+f+'" '+(x||'')+'/>'}
function st(c,w,d){return'stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(d?' stroke-dasharray="'+d+'"':'')}
function dos(t,m){if(t.length<=m)return[t];var p=t.split(' '),a='';while(p.length&&(a+p[0]).length<=Math.max(m,t.length/2))a+=(a?' ':'')+p.shift();return[a,p.join(' ')].filter(Boolean)}
var GANCHO='<g transform="translate(100 4) rotate(-14)">'+P('M-34 6H30Q42 6 42 -4T30 -14','none',st(S,9))+P('M-34 2H30Q42 2 42 -8T30 -18H-26','none',st('#D8CFBF',7))+rect(-46,-25,24,33,9,M)+'</g>';
function cosido(id,cx,cy,d,c,giro){return'<g transform="translate('+cx.toFixed(1)+' '+cy.toFixed(1)+') rotate('+giro+') scale('+(d/200)+') translate(-100 -100)">'+D.parche(id,c.hechos,c.hoy)+(c.fin?'':GANCHO)+'</g>'}
function hueco(cx,cy,d,f,t){return circ(cx,cy,d/2,f)+circ(cx,cy,d*.44,'none',st(N,Math.max(2,d*.025),(d*.07).toFixed(1)+' '+(d*.075).toFixed(1)))+tx(cx,cy+d*.12,t,d*.34,N)}
var MORRAL=P('M4 -92Q28 -122 52 -92','none',st(N,6))+rect(-14,-94,84,94,22,T)+rect(-14,-94,84,42,20,T2)+rect(0,-42,56,32,9,K)+rect(22,-62,12,24,4,M)+rect(-20,-110,96,22,11,L)+circ(-8,-99,7,L2)+rect(8,-112,7,26,2,N)+rect(41,-112,7,26,2,N);
var FOGATA='<ellipse cx="0" cy="1" rx="32" ry="7" fill="#6E9A45"/>'+P('M0 -52Q21 -30 18 -14Q15 0 0 0Q-15 0 -18 -14Q-18 -25 -9 -32Q-6 -24 -1 -24Q-8 -39 0 -52Z',C)+P('M1 -28Q11 -18 9 -9Q7 0 0 0Q-9 0 -9 -10Q-8 -16 -4 -19Q-1 -15 1 -15Q4 -21 1 -28Z',M)+P('M-24 3L20 -7M24 3L-20 -7','none',st('#C58F2C',8))+[-29,-13,13,29].map(function(x,i){return'<ellipse cx="'+x+'" cy="'+(i%3?7:3)+'" rx="8" ry="5.5" fill="'+(i%2?K:'#CFC7B7')+'"/>'}).join('');
/* W: ancho de la pantalla; ancha: las tres expediciones una al lado de la otra; mios: {id:{hechos,hoy,fin}} */
function manta(W,ancha,mios){
 var pc=ancha,cel=!pc&&W<600,k=pc?1:cel?1:W/820,b='',p=[];
 /* medidas */
 var w=pc?Math.min(W-(W<1000?116:W<1300?150:260),1360):cel?W-52:W-116*k,x0=(W-w)/2,top=cel?106:pc?172:160,lw=cel?Math.max(88,Math.min(108,w*.29)):pc?0:186*k,ew=pc?w/3:w,cw=(ew-lw-(cel?6:24))/3,chica=pc&&cw<90;/* celular acostado: el nombre sale al tocar, como en el celular de pie */
 var d=Math.min(cel?96:pc?128:104*k,cw-(cel?6:pc?12:20)),cab=cel?54:pc?84:80*k,fila=cel?d+15:pc?d+(chica?52:108):d+62*k,fr=cel?18:28,al=pc?cab+3*fila+14:3*(cab+3*fila+(cel?14:22*k)),fin=top+al,H=Math.round(fin+fr+(cel?92:150));
 var i,hz=top+al*.62,a=cel?13:26,tl=cel?9:x0-(pc?W<1000?32:W<1300?38:66:32*k),tr=W-tl;
 /* paisaje */
 b+=P('M0 '+hz+'L'+[[.16,-.2],[.3,-.05],[.5,-.26],[.74,-.04],[.88,-.17],[1,-.03]].map(function(q){return(W*q[0]).toFixed(0)+' '+(hz+al*q[1]).toFixed(0)}).join(' ')+'V'+H+'H0Z','#D49F38')+P('M0 '+(hz+20)+'Q'+W*.25+' '+(hz-30)+' '+W*.5+' '+(hz+6)+'T'+W+' '+(hz-10)+'V'+H+'H0Z',T)+P('M0 '+(hz+70)+'Q'+W*.3+' '+(hz+20)+' '+W*.6+' '+(hz+54)+'T'+W+' '+(hz+40)+'V'+H+'H0Z',V)+P('M0 '+(fin-20)+'Q'+W*.4+' '+(fin-60)+' '+W+' '+(fin-14)+'V'+H+'H0Z',V2);
 /* los dos pinos y la cuerda */
 function pino(x){var y1=top-(cel?46:78),y2=fin+fr+(cel?24:44),n=pc?1:cel?.6:.92,r=pol([[x-a*.8,y1],[x+a*.8,y1],[x+a*1.15,y2],[x-a*1.15,y2]],'#8A6A4A')+pol([[x+a*.1,y1],[x+a*.8,y1],[x+a*1.15,y2],[x+a*.3,y2]],'#6B5138');
  for(var j=0;j<3;j++){var y=top-(cel?22:36)-j*36*n;r+=pol([[x-(46-j*9)*n,y],[x,y-58*n],[x+(46-j*9)*n,y]],j%2?T3:'#2F6B57')}return r}
 b+=pino(tl)+pino(tr)+P('M'+tl+' '+(top-(cel?14:24))+'Q'+W/2+' '+(top+(cel?4:8))+' '+tr+' '+(top-(cel?14:24)),'none',st(N,cel?3:5));
 /* la tela */
 b+=rect(x0+(cel?5:9),top+(cel?6:10),w,al,cel?4:6,S);
 var pf=cel?9:13;for(i=0;i*pf<w-6;i++)b+=P('M'+(x0+4+i*pf).toFixed(1)+' '+(fin-2)+'V'+(fin+fr-i%3*3),'none',st(pc?[L2,T2,C2][Math.min(2,Math.floor(i*pf/(w/3)))]:C2,cel?4:6));
 EXPE.forEach(function(e,i){
  var eh=pc?al:al/3,X=pc?x0+i*ew:x0,Y=pc?top:top+i*eh,zy=Y+cab-(cel?10:16),n=Math.round(ew/(cel?10:16)),pz=ew/n,z='',q,hechos=0;
  for(q=0;q<=n;q++)z+=(q?'L':'M')+(X+q*pz).toFixed(1)+' '+(zy+(q%2?pz*.75:0)).toFixed(1);
  b+=rect(X,Y,ew,eh,0,e[1])+rect(X,Y,ew,zy-Y,0,e[2])+P(z+'V'+(zy-2)+'H'+X+'Z',e[2])+rect(X,Y+eh-(cel?6:10),ew,cel?6:10,0,i===1?M:K);
  e[3].forEach(function(mo,j){
   var cy=Y+cab+j*fila+(cel?fila/2+2:pc?44+d/2:d/2+14*k),nom=pc?19:cel?Math.min(14.5,lw/6.9):22*k;
   b+=pc?to(X+24,cy-d/2-23,mo[0],nom,N,'start'):to(X+(cel?12:24*k),cy+(cel?5:6),mo[0],nom,N,'start');
   mo[1].forEach(function(c,s){
    var cx=X+lw+(cel?0:12)+cw*(s+.5),t=c.id&&mios[c.id],h=t?cosido(c.id,cx,cy,d,t,[-4,3,-2][(s+j)%3]):hueco(cx,cy,d,e[2],c.n?String(s+1):'?');if(t&&t.fin)hechos++;
    if(!cel&&!chica)dos(c.n||'Muy pronto',pc?14:19).forEach(function(l,r){var f=pc?Math.min(16,cw/7.7):16*k;h+=to(cx,cy+d/2+f*1.45+r*f*1.1,l,f,N)});
    var id=p.push({n:c.n,id:c.id||'',x:cx,y:cy-d/2,d:d})-1;
    b+='<g class="pq" role="button" tabindex="0" data-pq="'+id+'" aria-label="'+TW27.esc((c.n||'Muy pronto')+(t?t.fin?', terminado':', en camino':''))+'">'+circ(cx,cy,Math.max(22,d/2),'transparent')+h+'</g>'})});
  b+=tx(X+(cel?14:24),Y+(cel?33:pc?52:50*k),e[0],cel||chica?22:33*k,N,'start')+to(X+ew-(cel?14:24),Y+(cel?32:pc?51:49*k),hechos+' de 9',cel||chica?15:19*k,N,'end')});
 /* los ganchos de la cuerda */
 var nG=cel?5:pc?10:7;for(i=0;i<nG;i++){var gx=x0+(cel?16:30)+i*(w-(cel?32:60))/(nG-1),u=(gx-tl)/(tr-tl),gy=top-(cel?14:24)+(cel?18:32)*2*u*(1-u);b+=g(gx,gy,cel?1:1.6,rect(-4,-9,8,26,2,'#8A6A4A')+rect(-4,-9,4,26,2,'#C9A06A')+rect(-5,-1,10,3,1,N))}
 /* en el piso */
 var y=H-(cel?18:34);b+=cel?g(W*.15,y,.66,A.bota)+g(W*.15+92,y,.62,A.lamp)+g(W*.77,y,.62,MORRAL):g(W*(pc?.17:.146),y,1.1,A.bota)+g(W*(pc?.17:.146)+152,y,1.05,A.lamp)+(pc?g(W/2,y-4,1.5,FOGATA):'')+g(W*.77,y,1.1,MORRAL);
 /* Jesús Es, el curso gratis: su parche va en el piso, junto a la fogata del Campamento Base (30-dic-2026) */
 if(mios.jesus){var pj=mios.jesus,jd=cel?70:pc?112:100*k,jx=cel?W*.565:pc?W*.61:W*.5,jy=y-jd/2-(cel?-6:4),ji=p.push({n:'Jesús Es',id:'jesus',x:jx,y:jy-jd/2,d:jd})-1;b+='<g class="pq" role="button" tabindex="0" data-pq="'+ji+'" aria-label="Jesús Es'+(pj.fin?', terminado':', en camino')+'">'+cosido('jesus',jx,jy,jd,pj,5)+'</g>'}
 return{svg:'<svg class="manta" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Tus parches">'+b+'</svg>',puestos:p}}
TW27.manta=manta;
})();
