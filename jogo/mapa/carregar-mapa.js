/* Monta o mapa (vem da pasta mapa/) dentro da cena
   Arquivo: jogo/mapa/carregar-mapa.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- mapa VESPER ---------- */
const MAP=window.VESPER_BUILD({THREE,scene,vScene,renderer,genTex,canvasTex,fbm,vn,C,clamp,lerp,ANISO});
const boxes=MAP.colliders;
const flashW=new THREE.PointLight(C('#ffb46a'),0,7,2);scene.add(flashW);
renderer.shadowMap.needsUpdate=true;
