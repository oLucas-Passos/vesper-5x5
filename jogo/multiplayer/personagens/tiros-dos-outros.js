/* Clarões e rastros dos tiros dos outros jogadores
   Arquivo: jogo/multiplayer/personagens/tiros-dos-outros.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- efeitos de tiros dos outros ---------- */
const trGeo=new THREE.BoxGeometry(1,1,1).translate(0,0,.5),TR_N=48,TRT=new Float32Array(TR_N),TRC=new THREE.Color(),TRB=new THREE.Color(1,.82,.5);let trI=0,trLive=0;
const trIM=new THREE.InstancedMesh(trGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),TR_N);
trIM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);trIM.frustumCulled=false;for(let i=0;i<TR_N;i++){trIM.setMatrixAt(i,ZERO);trIM.setColorAt(i,TRB);}scene.add(trIM);
function tracer(a,b){const L=a.distanceTo(b);if(!(L>.4))return;DO.position.copy(a);DO.rotation.set(0,0,0);DO.scale.set(1,1,1);DO.lookAt(b);DO.scale.set(.012,.012,L);DO.updateMatrix();
 trIM.setMatrixAt(trI,DO.matrix);trIM.setColorAt(trI,TRB);TRT[trI]=.08;trI=(trI+1)%TR_N;trIM.instanceMatrix.needsUpdate=true;if(trIM.instanceColor)trIM.instanceColor.needsUpdate=true;trLive=1;}
const RFL=[];for(let i=0;i<8;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:flashTex,blending:THREE.AdditiveBlending,depthWrite:false,color:new THREE.Color(1.6,1.3,.9)}));s.visible=false;s.userData.t=0;scene.add(s);RFL.push(s);}let rflI=0;
function worldFlash(p){const s=RFL[rflI];rflI=(rflI+1)%RFL.length;s.position.copy(p);s.scale.setScalar(.45+Math.random()*.25);s.material.rotation=Math.random()*6.28;s.userData.t=.05;s.visible=true;}
const BLD=[];function bloodPuff(p){for(let k=0;k<6;k++){const i=spI;spI=(spI+1)%SPN;spP[i*3]=p.x;spP[i*3+1]=p.y;spP[i*3+2]=p.z;spV[i*3]=(Math.random()-.5)*1.6;spV[i*3+1]=Math.random()*1.2;spV[i*3+2]=(Math.random()-.5)*1.6;spL[i]=.25+Math.random()*.15;BLD[i]=1;}}
function updFx2(dt){if(trLive){let any=false;for(let i=0;i<TR_N;i++){if(TRT[i]<=0)continue;TRT[i]-=dt;if(TRT[i]<=0)trIM.setMatrixAt(i,ZERO);else{any=true;trIM.setColorAt(i,TRC.copy(TRB).multiplyScalar(TRT[i]/.08));}}trIM.instanceMatrix.needsUpdate=true;if(trIM.instanceColor)trIM.instanceColor.needsUpdate=true;trLive=any;}
 for(const s of RFL)if(s.visible){s.userData.t-=dt;if(s.userData.t<=0)s.visible=false;}
 for(let i=0;i<SPN;i++)if(BLD[i]){if(spL[i]<=0){BLD[i]=0;continue;}const k=Math.max(0,spL[i]/.4);spC[i*3]=.45*k;spC[i*3+1]=.03*k;spC[i*3+2]=.03*k;}}
const PV3=new THREE.Vector3(),PV4=new THREE.Vector3();
function shotFx(o,e,w,shooter){if(WEAP[w]&&WEAP[w].melee){const c=charById(shooter);if(c){c.meleeT=now;c.meleeK=Math.abs(e[1]-o[1])>.005?1:0;}const dist=Math.hypot(o[0]-cam.position.x,o[2]-cam.position.z);VOLK=clamp(1/(1+dist/4),.02,1);try{WEAP[w].snd();}catch(er){}VOLK=1;return;}
 PV3.set(o[0],o[1],o[2]);PV4.set(e[0],e[1],e[2]);tracer(PV3,PV4);worldFlash(PV3);quebraVidros(o,e);
 const dx=e[0]-o[0],dy=e[1]-o[1],dz=e[2]-o[2],L=Math.hypot(dx,dy,dz);if(L>.5&&L<300){const d=[dx/L,dy/L,dz/L],t=MAP.ray(o,d,L+.4);if(Math.abs(t-L)<.4){const n=MAP.rayN.slice();decal(PV4,n);spark(PV4,n);}}
 const dist=Math.hypot(o[0]-cam.position.x,o[2]-cam.position.z);VOLK=clamp(1/(1+dist/9),.03,1);try{(WEAP[w]||WEAP[5]).snd();}catch(er){}VOLK=1;
 const c=charById(shooter);if(c){c.shotT=now;if(isFoe(ME,c))ping(o[0],o[2]);}}
