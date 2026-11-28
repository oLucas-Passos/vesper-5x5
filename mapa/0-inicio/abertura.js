// Começo do mapa: semente aleatória e funções de apoio — mapa/0-inicio/abertura.js
/* VESPER — mapa urbano de um bairro europeu fictício (17h30, parcialmente nublado).
   Gera geometria agrupada por material, materiais PBR procedurais, colisão por caixas com grade espacial,
   chão em vários níveis (escadas, beco elevado, garagem subterrânea, rampa), luz, céu, interiores e objetos. */
window.VESPER_BUILD=function(X){
'use strict';
const {THREE,scene,renderer,genTex,canvasTex,fbm,vn,C,clamp,lerp}=X;
const PI=Math.PI,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
let SEED=90211;const rnd=()=>(SEED=(SEED*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[(rnd()*a.length)|0],chance=p=>rnd()<p;
const H2=(a,b)=>{let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295;};

