/* Jesús Es · dónde se guarda todo (30-dic-2026). No pinta pantallas.
   En este dispositivo: el avance y lo que la persona escribe (tw_jesus_prog_{uid}). Lo escrito NUNCA sale de aquí.
   En la nube, solo días hechos y fecha de inicio: apps/jesus/hitos/{uid} { v, inicio, hechos, pareja:null, actualizado }, con el mismo formato
   de Uniendo Caminos; lo leen su dueño y quien lo acompaña. El acceso (derechos/{uid}.apps.jesus.activo) lo abre la inscripción gratis.
   Sin calendario: cada quien va a su ritmo. Los días van en orden y la semana siguiente se abre al terminar la anterior. */
(function(){'use strict';
var CURSO='jesus',S=function(){return window.TW_SESION},yo=null,X=null,ultimo='',tN=0;
function limpio(){return{v:1,inicio:null,hechos:{},pasos:{},campos:{}}}
function clave(){return'tw_jesus_prog_'+yo.uid}
function guarda(){try{localStorage.setItem(clave(),JSON.stringify(X));return true}catch(e){return false}}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ref(){return S().firestore().then(function(db){return db.collection('apps').doc(CURSO).collection('hitos').doc(yo.uid)})}
/* si falla (sin red), el curso sigue igual y se vuelve a intentar en el próximo guardado o al volver a entrar */
function nube(){if(!yo||!X.inicio)return;var h={};Object.keys(X.hechos).forEach(function(n){h[n]={v:true,t:X.hechos[n].t||0}});var f=JSON.stringify([X.inicio,h]);if(f===ultimo)return;var antes=ultimo;ultimo=f;
  ref().then(function(r){return r.set({v:1,inicio:X.inicio,hechos:h,pareja:null,actualizado:firebase.firestore.FieldValue.serverTimestamp()})}).catch(function(e){console.warn('avance',e&&e.code);if(ultimo===f)ultimo=antes})}
/* entra: null si no hay sesión; si la hay, {uid, acceso} */
function abrir(){return S().listo().then(function(){yo=S().usuario();X=limpio();if(!yo)return null;
  return S().firestore().then(function(db){return db.collection('derechos').doc(yo.uid).get()}).then(function(d){var a=d.exists&&d.data().apps&&d.data().apps[CURSO],si=!!(a&&a.activo===true);
    if(!si)return{uid:yo.uid,acceso:false};
    try{var l=JSON.parse(localStorage.getItem(clave())||'null');if(l&&l.v===1)X=Object.assign(limpio(),l)}catch(e){}
    return ref().then(function(r){return r.get()}).then(function(s){var n=s.exists&&s.data();if(n){if(n.inicio&&(!X.inicio||n.inicio<X.inicio))X.inicio=n.inicio;
        Object.keys(n.hechos||{}).forEach(function(k){if(n.hechos[k]&&n.hechos[k].v===true&&!X.hechos[k])X.hechos[k]={t:n.hechos[k].t||0}})}}).catch(function(e){console.warn('avance',e&&e.code)})
      .then(function(){guarda();nube();return{uid:yo.uid,acceso:true}})})})}
var hecho=function(n){return!!X.hechos[n]};
function hoy(){for(var i=1;i<=20;i++)if(!hecho(i))return i;return 21}
function abiertas(){return Math.min(20,Math.ceil(Math.min(20,hoy())/5)*5)}
function puede(n){return n>=1&&n<=20&&n<=hoy()}
window.JE_DATOS={abrir:abrir,hoy:hoy,abiertas:abiertas,puede:puede,hecho:hecho,
  hechos:function(){var o={};Object.keys(X.hechos).forEach(function(n){o[n]=true});return o},
  pasos:function(n){return X.pasos[n]||0},
  paso:function(n,k){if(!puede(n)||hecho(n)||(X.pasos[n]||0)>=k)return;if(!X.inicio)X.inicio=iso(new Date());X.pasos[n]=k;guarda();nube()},
  dia:function(n){if(!puede(n)||hecho(n))return;if(!X.inicio)X.inicio=iso(new Date());X.hechos[n]={t:Date.now()};guarda();nube()},
  campos:function(){return Object.assign({},X.campos)},
  escribe:function(k,v){X.campos[k]=String(v);return guarda()}};
})();
