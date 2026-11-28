/* Funções pequenas usadas em todo lugar ($, clamp, lerp, cores) e configuração inicial
   Arquivo: jogo/motor/utilitarios.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
const seg=(t,a,b)=>ease(clamp((t-a)/(b-a),0,1));
const C=h=>new THREE.Color(h).convertSRGBToLinear();
const setText=(el,v)=>{if(el._v!==v){el._v=v;el.textContent=v;}};
