/* Luzes que iluminam a arma e os braços em primeira pessoa
   Arquivo: jogo/armas/visual/luz-da-arma.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- luz da arma (mesmo mundo, segue a câmera) ---------- */
const vHemi=new THREE.HemisphereLight(C('#b9c3d1'),C('#5e564d'),.62);vScene.add(vHemi);
const vKey=new THREE.DirectionalLight(C('#ffd9ad'),2.3);vKey.castShadow=true;vKey.shadow.mapSize.set(1024,1024);vKey.shadow.bias=-.0006;vKey.shadow.normalBias=.002;
{const s=vKey.shadow.camera;s.left=s.bottom=-.8;s.right=s.top=.8;s.near=.05;s.far=3.5;}vScene.add(vKey,vKey.target);
const vRim=new THREE.DirectionalLight(C('#bcd0ff'),1.1);vScene.add(vRim,vRim.target);
const vWarm=new THREE.PointLight(C('#ffc58a'),0,6,2);vScene.add(vWarm);
const vFlash=new THREE.PointLight(C('#ffb46a'),0,2.5,2);vScene.add(vFlash);
