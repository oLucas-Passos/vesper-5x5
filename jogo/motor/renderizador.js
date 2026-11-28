/* Renderizador WebGL, cenas, câmeras e redimensionamento da tela
   Arquivo: jogo/motor/renderizador.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- renderizador ---------- */
const canvas=$('c');
const GFXP={min:{rs:.5,light:0,tex:0,sh:0,pl:0,det:0,dist:0,aa:0,chars:0},low:{rs:.65,light:1,tex:1,sh:0,pl:0,det:0,dist:1,aa:0,chars:1},med:{rs:.85,light:2,tex:2,sh:2,pl:0,det:1,dist:2,aa:1,chars:1},high:{rs:1,light:2,tex:2,sh:3,pl:1,det:1,dist:2,aa:1,chars:1},ultra:{rs:Math.min(1.5,window.devicePixelRatio||1),light:2,tex:2,sh:3,pl:1,det:1,dist:2,aa:1,chars:1}};
const PORDER=['min','low','med','high','ultra'],PNAME={min:'Mínimo',low:'Baixo',med:'Médio',high:'Alto',ultra:'Ultra'};
const GFX=(()=>{let g=null;try{g=JSON.parse(localStorage.getItem('vesper.gfx')||'null');}catch(e){}if(!g||!g.preset){const weak=(navigator.deviceMemory&&navigator.deviceMemory<=8)||(navigator.hardwareConcurrency||8)<=4;const b=weak?'low':'med';g=Object.assign({preset:b,auto:true},GFXP[b]);}return g;})();
const saveGfx=()=>{try{localStorage.setItem('vesper.gfx',JSON.stringify(GFX));}catch(e){}};
const renderer=new THREE.WebGLRenderer({canvas,antialias:!!GFX.aa,powerPreference:'high-performance',stencil:false});
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.autoClear=false;
const ANISO=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const scene=new THREE.Scene(),vScene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(74,1,.05,700);cam.rotation.order='YXZ';
const vCam=new THREE.PerspectiveCamera(64,1,.01,20);vCam.rotation.order='YXZ';vScene.add(vCam);
function resize(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(GFX.rs);renderer.setSize(w,h,false);cam.aspect=vCam.aspect=w/h;cam.updateProjectionMatrix();vCam.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
