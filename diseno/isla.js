/* THE WAY · Mi Mapa: el mapa del tesoro (Juan, 29-dic-2026). UN solo mapa con las 3 expediciones, las 9 montañas y sus rutas.
   Marca dónde va la persona (un punto que alumbra y que, al tocarlo, abre la brújula de su curso) y, desde el 30-dic-2026, el camino que ya anduvo desde el Campamento Base y una bandera en cada curso terminado.
   Solo dibuja; no lee ni guarda nada. Necesita antes arte.js y 2027.js. Al abrir un curso nuevo: ponerle nombre y el 1 de «ya abierto» en MT. */
(function(){'use strict';
const {A,carpa,pino,suave,linea,rect,circ,tx,to,g,pol}=TW27.dib,esc=TW27.esc,N='#1B2145',K='#F2EDE4',C='#FF7F57',M='#E6B24C',T='#6CC0C4';
const W=3400,H=3120;
function mapa(mios,hechos){
/* mios: [{area:'21', ruta:0, dia:2, h:enlace, n:nombre}] · hechos, los cursos terminados: [{area, ruta}] */
const HE=hechos||[],listo=k=>HE.some(q=>q.area+q.ruta===k),MO='#B8862F';
/* bandera que ondea y agua que se mueve: el movimiento está en inicio/index.html (.ond, .ola y .lla) */
const asta=(X,Y,s,f,k)=>g(X,Y,s,'<path d="M0 0V-32" stroke="'+N+'" stroke-width="3" stroke-linecap="round"/><g class="ond" style="animation-delay:-'+(k||0)*.7%2.6+'s">'+pol([[1,-32],[25,-24],[1,-16]],f)+'</g>');
const ola=(X,Y,w,a,c,k,v)=>`<path class="ola" style="animation-delay:-${k*1.1%3.4}s" d="M${X-w*2} ${Y}q${w} ${-a} ${w*2} 0t${w*2} 0" stroke="${c}" stroke-width="${v}" fill="none" stroke-linecap="round"/>`;
const x=(n,l,a)=>({n,l,a}),o=x('','');
/* pie del sendero (x,y) y tamaño: lo lejano, más pequeño */
const MT=[
['Espiritual',1210,985,1.12,0,[o,o,o],'10'],['Emocional',1700,1130,1.2,0,[o,o,o],'11'],['Física',2190,985,1.12,0,[o,o,o],'12'],
['Renovación',930,1580,1.32,1,[o,x('Metanoia','',1),o],'02'],['Vocacionales',2470,1580,1.32,0,[o,o,o],'22'],
['Sanidad',500,2080,1.5,1,[x('¿Cómo está tu Alma?'),x('Reset 1'),x('Reset 2')],'01'],['Personales',2900,2080,1.5,0,[o,o,o],'20'],
['Identidad',1080,2640,1.7,1,[x('De Regreso a Casa'),x('Sit Walk Stand'),x('Como en el Cielo')],'00'],['Relacionales',2330,2640,1.7,0,[x('Uniendo Caminos','Antes de casarse',1),x('Fortalecer el matrimonio','Durante'),x('Matrimonios en crisis','Después')],'21']];
const cerr=(Q,n)=>{const m=Q.length,o=[];n=n||10;for(let i=0;i<m;i++){const a=Q[(i-1+m)%m],b=Q[i],c=Q[(i+1)%m],d=Q[(i+2)%m];for(let k=0;k<n;k++){const t=k/n,u=t*t,v=u*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v)))}}return o};
const PA=(Q,f,ex)=>`<path d="${linea(Q)}Z" fill="${f}" ${ex||''}/>`;
const agr=(Q,k,dy)=>{const cx=1700,cy=1700;return Q.map(p=>[cx+(p[0]-cx)*(1+k),cy+(p[1]-cy)*(1+k*1.05)+(dy||0)])};
const via=(Q,c,w,d)=>`<path d="${linea(Q)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${d?`stroke-dasharray="${d}"`:''}/>`;
/* cinta de pergamino con las puntas dobladas */
const cinta=(cx,cy,w,h,f,os,gr)=>`<g transform="rotate(${gr||0} ${cx} ${cy})">`+[-1,1].map(s=>pol([[cx+s*(w/2-10),cy-h/2+7],[cx+s*(w/2+16),cy-h/2+7],[cx+s*(w/2+8),cy+7],[cx+s*(w/2+16),cy+h/2+7],[cx+s*(w/2-10),cy+h/2+7]],os)).join('')+rect(cx-w/2,cy-h/2,w,h,3,f)+'</g>';
/* ---- la tierra de color (Juan, 30-dic-2026): 0 Mentalidad lila, 1 Capacidad turquesa, 2 Habilidad coral, como los letreros de Ver cursos. El Campamento Base y su camino quedan en verde.
   c y o: letrero · s y p: suelo y pradera · h e i: loma, luz y sombra. RI, RD: ríos · BI, BD: bordes con el camino del centro ---- */
const Z=[{c:'#97A4E6',o:'#7F8CD4',s:'#C3CBF3',p:'#AEB9EE',h:'#97A4E6',i:'#7F8CD4'},{c:'#6CC0C4',o:'#4FA5A9',s:'#A9DBDC',p:'#8FCDCF',h:'#6CC0C4',i:'#4FA5A9'},{c:'#FF7F57',o:'#D9603C',s:'#FFC4AE',p:'#FFAE92',h:'#FF9C7C',i:'#E0663F'}];
const RI=[[1440,1580],[1330,1420],[1130,1330],[960,1080],[700,960],[380,860]],RD=[[1960,1580],[2080,1420],[2280,1330],[2440,1080],[2680,960],[3000,840]];
const BI=[[1440,1580],[1470,1720],[1560,1850],[1596,1980],[1560,2130],[1530,2300],[1560,2450],[1480,2570],[1420,2690],[1390,2920]],BD=[[2070,1430],[2230,1560],[2240,1730],[2130,1860],[1960,1950],[1850,2100],[1810,2300],[1850,2450],[1930,2570],[1985,2690],[2010,2920]];
const inv=q=>q.slice().reverse(),TI=[inv(suave(BI,16)).concat(suave(RI,16),[[60,820],[60,3000]]),suave(RI,16).concat([[60,820],[60,250],[3400,250],[3400,800]],inv(suave(RD,16))),inv(suave(BD,16)).concat(suave(RD.slice(1),16),[[3400,800],[3400,3000]])];
const zona=(X,Y)=>Y<1300&&X>900&&X<2500?1:X<1600?0:X>1840?2:-1;
let b='';/* el fondo lo pone la página: el mapa flota sobre el agua */
/* ---- pergamino: bordes gastados ---- */
const izq=[],der=[];for(let i=0;i<=30;i++){const t=i/30,y=190+t*2700,a=150-t*200+[0,16,-8,22,4,-14,10,26,-4,12][i%10],c=3250+t*200-[8,-10,18,2,24,-6,14,0,20,-12][i%10];izq.push([a,y]);der.unshift([c,y])}
const papel=izq.concat(der);
b+=PA(papel.map(p=>[p[0]+34,p[1]+40]),'#11152E')+PA(papel,'#D9B871')+PA(papel.map(p=>[1700+(p[0]-1700)*.983,p[1]]),'#F3DFAF');
/* ---- mar e isla: el borde de la isla tiene altura ---- */
const isla=cerr([[760,560],[1010,430],[1330,372],[1700,420],[2080,366],[2400,436],[2680,560],[2790,800],[2990,1010],[3010,1290],[3190,1560],[3170,1900],[3230,2180],[3040,2440],[2960,2690],[2560,2800],[2160,2770],[1950,2850],[1690,2870],[1440,2845],[1200,2780],[800,2800],[430,2680],[330,2430],[170,2190],[240,1880],[210,1540],[400,1290],[410,1010],[610,810]]);
b+=PA(agr(isla,.036,14),'#CDE7E4')+PA(agr(isla,.02,24),'#93D3D6')+PA(isla.map(p=>[p[0],p[1]+44]),'#B8862F')+PA(isla.map(p=>[p[0],p[1]+22]),M)+PA(isla,'#C6E0A0');b+=`<g clip-path="url(#is)">`+TI.map((q,i)=>PA(q,Z[i].s)).join('')+'</g>';
/* praderas y colinas con cara de luz y cara de sombra */
[[[560,1500],[900,1380],[1330,1500],[1420,1760],[1180,2010],[760,2120],[420,1960],[380,1700]],[[2100,1450],[2500,1370],[2900,1520],[3040,1800],[2960,2040],[2500,2110],[2160,1900]],[[1000,620],[1400,520],[1900,540],[2400,610],[2480,880],[2050,1060],[1500,1050],[960,900]],[[560,2260],[1000,2180],[1500,2330],[1540,2560],[1200,2720],[600,2660],[420,2460]],[[1880,2380],[2400,2220],[2900,2300],[3010,2480],[2760,2680],[2100,2690]]].forEach((q,i)=>b+=PA(cerr(q),Z[[0,2,1,0,2][i]].p));
const loma=(X,Y,s,f,h)=>g(X,Y,s,`<path d="M-150 0Q-90 -92 0 -96Q86 -92 150 0Q0 26 -150 0Z" fill="${f||'#A3CC72'}"/><path d="M0 -96Q86 -92 150 0Q80 14 18 14Q44 -46 0 -96Z" fill="${h||'#7FAE4E'}"/>`);
/* ---- agua: laguna en el centro y dos ríos que separan las tres expediciones ---- */
const rio=(Q,w)=>{const P=suave(Q,16);return'<g clip-path="url(#is)">'+via(P,'#4FA5A9',w+10)+via(P.map(p=>[p[0],p[1]+4]),T,w)+'</g>'};b+=`<clipPath id="is"><path d="${linea(isla)}Z"/></clipPath>`;
b+=rio(RI,34)+rio(RD,34);
const lag=cerr([[1430,1560],[1560,1450],[1760,1480],[1940,1470],[2050,1590],[1980,1720],[1800,1740],[1640,1790],[1470,1720]]);
b+=PA(lag.map(p=>[p[0],p[1]-10]),'#4FA5A9')+PA(lag,T);[[1590,1570],[1790,1640],[1690,1700],[1880,1560]].forEach((p,k)=>b+=ola(p[0],p[1],17,13,K,k,6));
[[640,2230,.8],[1500,2140,1.05],[1960,2170,1],[2800,2290,.85],[1330,1190,.8],[2060,1215,.8],[620,1240,.8],[2830,1270,.85],[1330,1900,.75],[2120,1890,.75]].forEach(p=>{const k=zona(p[0],p[1]);b+=k<0?loma(...p):loma(p[0],p[1],p[2],Z[k].h,Z[k].i)});
/* olas */
[[250,900],[3100,560],[3150,900],[190,2660],[3210,2640],[2900,360],[800,330]].forEach((p,k)=>b+=ola(p[0],p[1],20,18,'#4FA5A9',k,7));
/* ---- senderos de la isla ---- */
const BX=1700,BY=2660;
const SD=[[[BX,BY],[1500,2700],[1320,2690],[1080,2640]],[[1080,2640],[820,2700],[560,2600],[640,2420],[420,2280],[500,2080]],[[500,2080],[740,2140],[900,1960],[720,1790],[930,1580]],
[[BX,BY],[1760,2470],[1640,2300],[1750,2120],[1680,1960],[1830,1840],[2110,1760],[2130,1560],[1960,1360],[1700,1130]],[[1700,1130],[1560,1200],[1420,1080],[1210,985]],[[1700,1130],[1840,1200],[1990,1080],[2190,985]],
[[BX,BY],[1900,2720],[2110,2700],[2330,2640]],[[2330,2640],[2620,2710],[2880,2590],[2760,2420],[3000,2280],[2900,2080]],[[2900,2080],[2660,2140],[2500,1960],[2690,1790],[2470,1580]]];
SD.forEach(q=>{const P=suave(q,16);b+=via(P,'#EBD49C',30)});
/* el camino andado: del Campamento Base a la montaña de cada curso, en mostaza */
const TR={'00':[0],'01':[0,1],'02':[0,1,2],'11':[3],'10':[3,4],'12':[3,5],'21':[6],'20':[6,7],'22':[6,7,8],base:[]/* Jesús Es: en el Campamento Base, no anda camino */},IDO=[...new Set([].concat(...mios.concat(HE).map(q=>TR[q.area])))].map(k=>suave(SD[k],16));
IDO.forEach(P=>b+=via(P,MO,46));IDO.forEach(P=>b+=via(P,M,34));{let r='';for(let k=0;k<7;k++)r+=rect(-78+k*22.5,-31,20,62,3,k%2?'#D9A441':M);b+=`<g transform="translate(2048 1458) rotate(56)">`+rect(-84,-36,168,72,5,'#8A6A4A')+r+'</g>'}SD.forEach(q=>b+=via(suave(q,16),N,9,'22 20'));
/* ---- montañas, de la más lejana a la más cercana ---- */
const parte=s=>{const L=s.split(' ');if(s.length<11||L.length<2)return[s];let r=null,m=99;for(let k=1;k<L.length;k++){const a=L.slice(0,k).join(' '),d=L.slice(k).join(' '),q=Math.max(a.length,d.length);if(q<m){m=q;r=[a,d]}}return r};
const ORD=[[[200,470],[196,436],[120,424],[52,398],[74,350],[140,338],[210,346],[280,338],[318,318]],[[318,318],[312,282],[262,206],[200,200],[146,204],[126,178]],[[126,178],[150,148],[186,122],[204,92],[190,58],[200,12]]];
const LIB=[[[200,470],[90,446],[66,410],[88,330],[132,262],[140,200],[172,130],[186,70],[200,12]],[[200,470],[200,392],[208,330],[193,262],[206,196],[196,128],[200,12]],[[200,470],[310,446],[334,410],[312,330],[268,262],[260,200],[228,130],[214,70],[200,12]]];
const hilo=Q=>`<path d="${linea(suave(Q,18))}" stroke="${N}" stroke-width="4.4" stroke-dasharray="9 9" stroke-linecap="round" fill="none"/>`;
const duda=(X,Y)=>circ(X,Y,16,K,`stroke="${N}" stroke-width="3"`)+tx(X,Y+8,'?',23,N);
const LETRERO={};let AREA='';/* dónde quedó el letrero de cada curso: encima va el punto */
function monte(nom,cs,ord,z){
 let b=A.monte+'<path d="M-24 428Q20 398 74 414T190 410T316 412T424 428Q330 446 200 446T-24 428Z" fill="'+Z[+AREA[0]].p+'"/>';
 b+=[[-14,432,1],[14,440,1.3],[388,436,1.25],[416,430,.95]].filter(q=>!(nom==='Sanidad'&&q[0]<100||nom==='Personales'&&q[0]>300)).map(p=>pino(...p)).join('');
 const R=ord?[[].concat(ORD[0],ORD[1].slice(1),ORD[2].slice(1))]:LIB;
 /* adentro de la montaña: hasta el letrero del curso que hace; completa si ya lo terminó */
 const AN=[0,1,2].filter(n=>listo(AREA+n)||mios.some(q=>q.area+q.ruta===AREA+n)).map(n=>{const yc=ord?[384,243,82][n]:n===1?290:350,todo=listo(AREA+n),ya=ord?[].concat(...ORD.slice(0,n)):[],Q=suave(ya.concat(ord?ORD[n]:LIB[n]),18),i=todo?-1:Q.findIndex((p,j)=>j>ya.length*18&&p[1]<=yc);return linea(i<0?Q:Q.slice(0,i+1))});
 b+=[[MO,15],[M,10.5]].map(c=>AN.map(d=>`<path d="${d}" stroke="${c[0]}" stroke-width="${c[1]}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`).join('')).join('');
 b+=R.map(hilo).join('')+asta(A.cima[0],A.cima[1]+3,1.25,C,nom.length);
 if(ord)b+=carpa(320,324,.5,C,'#D9603C')+carpa(120,184,.42,C,'#D9603C');
 cs.forEach((q,n)=>{if(!q.n){const p=ord?[[190,341],[236,202],[190,122]][n]:[[92,318],[206,338],[309,318]][n];LETRERO[AREA+n]=[p[0],p[1]-14,28,28];b+=duda(...p);return}
  const L=ord?[q.n]:parte(q.n),s=[];if(ord)s.push('Ruta '+(n+1));if(q.l)s.push(q.l);if(listo(AREA+n))s.push('Terminado');else if(q.a)s.push('Ya abierto');const S1=ord?[s.join(' · ')]:s,fs=(ord?37:32)/z,f2=(ord?25:23)/z,
   w=Math.max(...L.map(t=>t.length*fs*.57),...S1.map(t=>t.length*f2*.54))+(ord?22:12),h=fs*1.08*L.length+f2*1.12*S1.length+12,cx=ord?[198,186,nom==='Sanidad'?120-w/2:252+w/2][n]:[50,200,350][n],y=ord?[384,243,82][n]-h/2:n===1?268:330;
  LETRERO[AREA+n]=[cx,y,w,h];
  if(listo(AREA+n))b+=asta(cx+w/2-26,y+6,2.7/Math.sqrt(z),M,n);
  b+=cinta(cx,y+h/2,w,h,q.a?M:K,q.a?'#B8862F':'#D8CFBF',ord?[-1.5,1.5,-1.5][n]:[-1.5,0,1.5][n])+L.map((t,v)=>tx(cx,y+fs+2+fs*1.08*v,t,fs,N)).join('')+S1.map((t,v)=>to(cx,y+4+f2+fs*1.08*L.length+f2*1.12*v,t,f2,N)).join('')});
 const fn=54/z,w=nom.length*fn*.57+fn*1.2;return b+cinta(200,490,w,fn*1.45,N,'#0F1430')+tx(200,490+fn*.35,nom,fn,K)}
const PN=[[330,2360,2],[390,2390,2.5],[1480,1290,1.6],[1530,1310,1.9],[1790,1360,1.8],[2960,1420,1.9],[3010,1450,2.2],[390,1420,1.9],[440,1450,2.2],[3080,2320,2.2],[1560,2400,2.1],[1510,2440,2.5],[1900,2420,2.2],[1950,2455,2.6],[1300,1720,2],[1350,1750,2.3],[2090,2010,2],[2140,2040,2.3],[1270,1180,1.7],[2140,1265,1.7],[760,760,1.5],[800,785,1.7],[2620,760,1.5],[2660,785,1.8]];
MT.map(m=>[m[2],g(m[1]-200*m[3],m[2]-470*m[3],m[3],(AREA=m[6],monte)(m[0],m[5],m[4],m[3]))]).concat(PN.map(p=>[p[1],pino(...p)])).sort((a,c)=>a[0]-c[0]).forEach(p=>b+=p[1]);
/* ---- campamento base, con la fogata encendida (la misma de Mi gente) ---- */
const LL=[['M0 -122C10 -92 44 -80 42 -42C41 -14 22 -4 0 -4C-22 -4 -41 -14 -42 -42C-43 -62 -28 -70 -24 -88C-12 -80 -6 -96 0 -122Z',C],['M2 -84C8 -66 28 -58 26 -34C25 -14 14 -6 0 -6C-14 -6 -25 -14 -26 -32C-26 -46 -14 -52 -12 -64C-4 -60 0 -70 2 -84Z',M],['M0 -46C6 -36 13 -32 12 -21C11 -11 6 -7 0 -7C-6 -7 -11 -11 -12 -20C-12 -30 -4 -34 0 -46Z',K]];
const fogata=(X,Y,s)=>g(X,Y,s,[-3,-2,-1,0,1,2,3].map(i=>`<ellipse cx="${i*20}" cy="${9-Math.abs(i)*2.4}" rx="12" ry="8" fill="${i%2?'#97A4E6':'#7F8CD4'}"/>`).join('')+[[12,'#8A4B2A'],[-12,'#A9603A']].map(q=>`<g transform="translate(0 -1) rotate(${q[0]})">${rect(-44,-8,88,14,7,q[1])}</g>`).join('')+LL.map((q,i)=>`<path class="lla" style="animation-delay:-${i*.37}s" d="${q[0]}" fill="${q[1]}"/>`).join(''));
b+=PA(cerr([[1500,2690],[1590,2620],[1800,2616],[1910,2690],[1820,2760],[1590,2764]]),'#EBD49C')+carpa(1685,2716,2.5,C,'#D9603C')+fogata(1520,2722,.95)+cinta(1700,2768,480,70,N,'#0F1430')+tx(1700,2786,'Campamento Base',48,K)+(listo('base0')?g(1685,2572,2.4,'<path d="M0 0V-32" stroke="'+N+'" stroke-width="3" stroke-linecap="round"/>'+pol([[1,-32],[25,-24],[1,-16]],C)):'');
/* ---- nombres de las expediciones ---- */
[['Mentalidad','Tres rutas, en orden',455,1120,-5],['Capacidad','Escoges tu ruta',1700,318,0],['Habilidad','Escoges tu ruta',2945,1120,5]].forEach((e,i)=>{const w=e[0].length*47+70;b+=`<g transform="rotate(${e[4]} ${e[2]} ${e[3]})">`+cinta(e[2],e[3],w,176,Z[i].c,Z[i].o)+to(e[2],e[3]-42,'Expedición',34,N)+tx(e[2],e[3]+24,e[0],80,N)+to(e[2],e[3]+68,e[1],32,N)+'</g>'});
/* ---- brújula acostada sobre el papel ---- */
const ros=(X,Y,s)=>{let r=circ(0,0,120,'none',`stroke="${N}" stroke-width="7"`)+circ(0,0,100,'none',`stroke="${N}" stroke-width="3"`);for(let k=0;k<8;k++){const L=k%2?82:142,a=k*45;r+=`<g transform="rotate(${a})">`+pol([[0,-L],[0,0],[-22,-26]],k===0?C:N)+pol([[0,-L],[0,0],[22,-26]],k===0?'#D9603C':K)+'</g>'}return`<g transform="translate(${X} ${Y}) scale(${s} ${s*.78}) rotate(-12)">${r}${tx(0,-156,'N',50,N)}</g>`};
b+=ros(440,540,1.1);
/* ---- rollos del pergamino ---- */
const rollo=(x1,x2,y,r)=>rect(x1,y-r+14,x2-x1+20,2*r,r,'#11152E')+rect(x1,y-r,x2-x1,2*r,r,'#D9B871')+rect(x1+20,y-r,x2-x1-40,r*1.1,r*.55,'#F3DFAF')+[x1+r*.9,x2-r*.9].map(X=>`<ellipse cx="${X}" cy="${y}" rx="${r*.62}" ry="${r}" fill="#B8862F"/><ellipse cx="${X}" cy="${y}" rx="${r*.38}" ry="${r*.64}" fill="#F3DFAF"/><ellipse cx="${X}" cy="${y}" rx="${r*.18}" ry="${r*.32}" fill="#B8862F"/>`).join('');
b+=rollo(70,3330,120,58)+rollo(-140,3540,2970,76);
let lx=700;const ly=2966;b+=rect(lx,ly-24,72,48,6,M)+`<rect x="${lx}" y="${ly-24}" width="72" height="48" rx="6" fill="none" stroke="${N}" stroke-width="4"/>`+to(lx+92,ly+14,'Curso ya abierto',42,N,'start');lx+=520;b+=g(lx,ly,1.75,duda(0,0))+to(lx+46,ly+14,'Ruta por definir',42,N,'start');lx+=460;b+=carpa(lx,ly+26,.95,C,'#D9603C')+to(lx+76,ly+14,'Campamento: ruta terminada',42,N,'start');lx+=690;b+=g(lx,ly+30,1.9,'<path d="M0 0V-32" stroke="'+N+'" stroke-width="3" stroke-linecap="round"/>'+pol([[1,-32],[25,-24],[1,-16]],C))+to(lx+62,ly+14,'La cima',42,N,'start');
/* ---- dónde va la persona: un punto que alumbra. Al tocarlo se abre la brújula de su curso ---- */
const puntos=mios.map(q=>{const base=q.area==='base',m=base?[0,0,0,1]:MT.find(m=>m[6]===q.area),s=base?[2110,3170,300,74]:LETRERO[q.area+q.ruta],x=m[1]+(s[0]-200)*m[3],y=m[2]+(s[1]-470)*m[3]-104,al=(s[3]*m[3])+104;
 b+=`<a href="${esc(q.h)}" class="aqui" aria-label="Estás aquí: ${esc(q.n)}, día ${q.dia}. Abrir la brújula"><rect x="${x-Math.max(130,s[2]*m[3]/2)}" y="${y-110}" width="${Math.max(260,s[2]*m[3])}" height="${al+110}" fill="transparent"/>`+['#FFFFFF',M].map((c,i)=>`<circle class="luz${i?' dos':''}" style="transform-origin:${x}px ${y}px" cx="${x}" cy="${y}" r="60" fill="none" stroke="${c}" stroke-width="15"/>`).join('')+circ(x,y,62,'#FFFFFF')+circ(x,y,49,M,`stroke="${N}" stroke-width="12"`)+circ(x,y,17,N)+'</a>';
 return[x,y]});
return{svg:`<svg class="isla" role="group" aria-label="El mapa de THE WAY: tres expediciones, nueve montañas y sus rutas">${b}</svg>`,puntos,x:-200,y:46,w:3800,h:3016}}
window.TW27.isla=mapa;
})();
