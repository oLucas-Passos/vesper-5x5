/* Marcas de tiro, faíscas e cápsulas ejetadas
   Arquivo: jogo/efeitos/marcas-faiscas-capsulas.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- efeitos: marcas, faíscas, cápsulas ---------- */
const holeTex=canvasTex(64,64,(g,w)=>{const c=w/2,r=g.createRadialGradient(c,c,0,c,c,c);r.addColorStop(0,'rgba(6,6,6,1)');r.addColorStop(.25,'rgba(16,16,16,.95)');r.addColorStop(.45,'rgba(50,50,50,.5)');r.addColorStop(1,'rgba(60,60,60,0)');g.fillStyle=r;g.fillRect(0,0,w,w);});
const ZERO=new THREE.Matrix4().makeScale(0,0,0),DO=new THREE.Object3D(),DN=96;
const decals=new THREE.InstancedMesh(new THREE.PlaneGeometry(.05,.05),new THREE.MeshStandardMaterial({map:holeTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,roughness:1}),DN);
for(let i=0;i<DN;i++)decals.setMatrixAt(i,ZERO);decals.frustumCulled=false;scene.add(decals);let decI=0;
function decal(p,n){DO.position.set(p.x+n[0]*.003,p.y+n[1]*.003,p.z+n[2]*.003);DO.lookAt(p.x+n[0],p.y+n[1],p.z+n[2]);DO.rotateZ(Math.random()*6.3);DO.scale.setScalar(.8+Math.random()*.5);DO.updateMatrix();decals.setMatrixAt(decI,DO.matrix);decI=(decI+1)%DN;decals.instanceMatrix.needsUpdate=true;}
const SPN=240,spP=new Float32Array(SPN*3),spC=new Float32Array(SPN*3),spV=new Float32Array(SPN*3),spL=new Float32Array(SPN);let spI=0;
const spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.BufferAttribute(spP,3));spG.setAttribute('color',new THREE.BufferAttribute(spC,3));
const dot=canvasTex(32,32,(g,w)=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,w);});
const sparks=new THREE.Points(spG,new THREE.PointsMaterial({size:.025,map:dot,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));sparks.frustumCulled=false;scene.add(sparks);
function spark(p,n){for(let k=0;k<7;k++){const i=spI;spI=(spI+1)%SPN;spP[i*3]=p.x;spP[i*3+1]=p.y;spP[i*3+2]=p.z;spV[i*3]=n[0]*2+(Math.random()-.5)*3;spV[i*3+1]=n[1]*2+Math.random()*2.5;spV[i*3+2]=n[2]*2+(Math.random()-.5)*3;spL[i]=.2+Math.random()*.2;}}
const SHN=40,shells=new THREE.InstancedMesh(new THREE.CylinderGeometry(.0048,.0048,.045,10),M.brass,SHN),SH=[];shells.castShadow=true;shells.frustumCulled=false;scene.add(shells);
for(let i=0;i<SHN;i++){shells.setMatrixAt(i,ZERO);SH.push({p:new THREE.Vector3(),v:new THREE.Vector3(),q:new THREE.Quaternion(),w:new THREE.Vector3(),t:0});}let shI=0;
function ejectShell(){const s=SH[shI];shI=(shI+1)%SHN;gun.localToWorld(s.p.copy(PORT));const r=new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion),u=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion),f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion);
 s.v.copy(r).multiplyScalar(1.8+Math.random()*.7).addScaledVector(u,1.3+Math.random()*.6).addScaledVector(f,-.3).add(pl.vel);s.q.setFromEuler(new THREE.Euler(Math.random()*3,Math.random()*3,Math.PI/2));s.w.set((Math.random()-.5)*30,(Math.random()-.5)*30,(Math.random()-.5)*30);s.t=6;s.k=CW.shell;}
const QT=new THREE.Quaternion(),EU=new THREE.Euler(),ONE=new THREE.Vector3(1,1,1);
function updFx(dt){for(let i=0;i<SPN;i++){if(spL[i]<=0){spC[i*3]=spC[i*3+1]=spC[i*3+2]=0;continue;}spL[i]-=dt;spV[i*3+1]-=9*dt;spP[i*3]+=spV[i*3]*dt;spP[i*3+1]+=spV[i*3+1]*dt;spP[i*3+2]+=spV[i*3+2]*dt;const k=Math.max(0,spL[i]/.4);spC[i*3]=1*k;spC[i*3+1]=.7*k;spC[i*3+2]=.35*k;}
 spG.attributes.position.needsUpdate=spG.attributes.color.needsUpdate=true;
 let any=false;for(let i=0;i<SHN;i++){const s=SH[i];if(s.t<=0)continue;any=true;s.t-=dt;if(s.t<=0){shells.setMatrixAt(i,ZERO);continue;}s.v.y-=9.8*dt;s.p.addScaledVector(s.v,dt);
  const gy=MAP.groundAt(s.p.x,s.p.z,s.p.y+.3,.3)+.005;if(s.p.y<gy){s.p.y=gy;if(s.v.y<0){s.v.y*=-.35;s.v.x*=.6;s.v.z*=.6;s.w.multiplyScalar(.6);if(Math.abs(s.v.y)>.4)tink();}}
  QT.setFromEuler(EU.set(s.w.x*dt,s.w.y*dt,s.w.z*dt));s.q.multiply(QT);DO.position.copy(s.p);DO.quaternion.copy(s.q);DO.scale.setScalar(s.k||1);DO.updateMatrix();shells.setMatrixAt(i,DO.matrix);}
 if(any)shells.instanceMatrix.needsUpdate=true;}
