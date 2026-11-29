/* Soldados vistos de fora (outros jogadores e bots) e as armas na mão deles
   Arquivo: jogo/multiplayer/personagens/soldados-terceira-pessoa.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- soldados em terceira pessoa (caixas fundidas, baratos) ---------- */
const AVV=new THREE.Vector3(),AVN=new THREE.Vector3(),AVS=new THREE.Vector3(1,1,1),AVQ=new THREE.Quaternion(),AVE=new THREE.Euler(),AVNM=new THREE.Matrix3(),AVD=new THREE.Vector3(0,-1,0);
function avMerge(list){const p=[],n=[],c=[],idx=[];let v=0;
 for(const[g,col,m]of list){const P=g.attributes.position,N=g.attributes.normal,I=g.index;AVNM.getNormalMatrix(m);
  for(let k=0;k<P.count;k++){AVV.fromBufferAttribute(P,k).applyMatrix4(m);AVN.fromBufferAttribute(N,k).applyMatrix3(AVNM).normalize();p.push(AVV.x,AVV.y,AVV.z);n.push(AVN.x,AVN.y,AVN.z);c.push(col[0],col[1],col[2]);}
  if(I)for(let k=0;k<I.count;k++)idx.push(I.getX(k)+v);else for(let k=0;k<P.count;k++)idx.push(k+v);v+=P.count;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeBoundingSphere();return g;}
const avT=(x,y,z,rx,ry,rz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(AVE.set(rx||0,ry||0,rz||0)),AVS);
function avLimb(a,b,r){const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length();return new THREE.Matrix4().compose(new THREE.Vector3(a[0],a[1],a[2]),new THREE.Quaternion().setFromUnitVectors(AVD,d.normalize()),new THREE.Vector3(r,L,r));}
const avB=(w,h,d)=>new THREE.BoxGeometry(w,h,d),lc=h=>{const c=new THREE.Color(h).convertSRGBToLinear();return[c.r,c.g,c.b];};
const AG={thigh:avB(.17,.42,.19).translate(0,-.21,0),shin:avB(.15,.35,.17).translate(0,-.175,0),boot:avB(.17,.09,.28).translate(0,-.045,-.04),hips:avB(.4,.2,.24),torso:avB(.42,.5,.25).translate(0,.25,0),
 vest:avB(.47,.36,.3).translate(0,.28,0),pouch:avB(.12,.1,.06),pack:avB(.3,.34,.13),neck:new THREE.CylinderGeometry(.06,.07,.1,8),head:new THREE.SphereGeometry(.125,14,10),helm:new THREE.SphereGeometry(.148,14,8,0,Math.PI*2,0,Math.PI*.55),
 gog:avB(.22,.06,.05),hand:avB(.085,.085,.1),ub:new THREE.BoxGeometry(1,1,1).translate(0,-.5,0),band:avB(.13,.06,.13)};
const AVC={fat:lc('#59574c'),dark:lc('#1d1e21'),skin:lc('#b98c6c'),gun:lc('#25272a'),A:lc('#2f63d8'),B:lc('#c8262a'),D:lc('#d99a2b')};
const AVMAT=new THREE.MeshLambertMaterial({vertexColors:true});
const BLOBM=new THREE.MeshBasicMaterial({map:canvasTex(64,64,(g,w)=>{const c=w/2,r=g.createRadialGradient(c,c,0,c,c,c);r.addColorStop(0,'rgba(0,0,0,.6)');r.addColorStop(.6,'rgba(0,0,0,.25)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,w,w);}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),BLOBG=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const GUN3=[0,1,2].map(k=>{const L=[],P=(w,h,d,x,y,z,rx)=>L.push([avB(w,h,d),AVC.gun,avT(x,y,z,rx)]);
 if(k===0){P(.04,.06,.2,0,.02,-.06);P(.035,.1,.05,0,-.05,.02,-.25);}
 else if(k===1){P(.06,.08,.32,0,0,-.1);P(.03,.03,.2,0,.01,-.35);P(.04,.12,.05,0,-.08,-.02,-.3);P(.035,.15,.045,0,-.1,-.16);P(.05,.07,.2,0,-.02,.15);}
 else{P(.06,.08,.4,0,0,-.12);P(.025,.025,.42,0,.01,-.52);P(.04,.12,.05,0,-.08,0,-.3);P(.035,.16,.06,0,-.11,-.16);P(.055,.09,.26,0,-.02,.2);P(.03,.05,.14,0,.07,-.1);}
 return avMerge(L);});
/* arma de terceira pessoa por modelo: mesma silhueta-base do tipo, com acabamento e acessórios da arma de verdade */
const FUR3=['#38393d','#a08c68','#38393d','#38393d','#5d6545','#7f6b50','#a08c68','#6e4a30','#38393d','#5d6545','#38393d'].map(lc),
 MET3=['#55585e','#3d4045','#b9bcc0','#5d6064','#4a503a','#3d4045','#3d4045','#3a4250','#70747a','#3d4045','#3d4045'].map(lc),OPT3=lc('#141518'),MAGB=lc('#5d6545');
function gun3(i){const L=[],F=FUR3[i],Mt=MET3[i],B=(w,h,d,x,y,z,c,rx)=>L.push([avB(w,h,d),c,avT(x,y,z,rx)]),Cy=(r,l,x,y,z,c)=>L.push([new THREE.CylinderGeometry(r,r,l,8).rotateX(Math.PI/2),c,avT(x,y,z)]);
 if(WEAP[i]&&WEAP[i].melee){B(.004,.03,.17,0,.014,-.1,lc('#c9ccd2'));B(.013,.012,.05,0,.004,-.006,lc('#2a2b2e'));B(.02,.028,.11,0,-.008,.06,lc('#1b1c1e'));return avMerge(L);}
 if(i<=2){const s=i===2?1.15:1;B(.04*s,.034*s,.2*s,0,.036*s,-.06,Mt);B(.036*s,.03*s,.16*s,0,.006,-.045,F);B(.035*s,(i===1?.135:.1)*s,.05*s,0,-.05*s-(i===1?.017:0),.02,F,-.25);if(i===1)B(.03,.034,.04,0,.036,-.18,Mt);}
 else if(i===7){B(.055,.075,.25,0,0,-.08,Mt);Cy(.014,.56,0,.025,-.48,Mt);Cy(.012,.44,0,-.01,-.42,Mt);B(.05,.05,.15,0,-.01,-.33,F);B(.04,.12,.05,0,-.08,-.02,F,-.3);B(.05,.08,.26,0,-.03,.17,F);}
 else if(i===3||i===4){B(.06,.08,.3,0,0,-.1,Mt);B(.04,.12,.05,0,-.08,-.02,F,-.3);B(.035,.15,.045,0,-.1,-.16,i===3?OPT3:F);
  if(i===3){Cy(.014,.14,0,.01,-.32,Mt);B(.02,.05,.16,0,-.02,.1,Mt);}else{Cy(.024,.22,0,.01,-.36,OPT3);B(.05,.07,.2,0,-.02,.15,F);B(.032,.04,.06,0,.06,-.12,OPT3);}}
 else{const lb=i===9?.6:i===10?.46:.42;B(.06,.08,.4,0,0,-.12,Mt);B(.062,.07,.26,0,-.004,-.44,i===5||i===6?F:i===9?F:Mt);Cy(.013,lb,0,.01,-.36-lb/2,Mt);B(.04,.12,.05,0,-.08,0,F,-.3);
  if(i===10)B(.1,.13,.12,0,-.12,-.16,MAGB);else B(.035,.16,.06,0,-.11,-.16,i===5||i===6?F:OPT3);
  B(.055,.09,.26,0,-.02,.2,F);
  if(i===5)B(.04,.045,.08,0,.065,-.08,OPT3);else if(i===10)B(.032,.036,.05,0,.06,-.1,OPT3);else Cy(i===9?.026:.022,i===9?.36:.26,0,.075,-.1,OPT3);
  if(i===9||i===10)for(const sx of[-1,1])B(.012,.012,.24,sx*.02,-.07,-.6,Mt,-.5);}
 return avMerge(L);}
const GUN3W=WEAP.map((w,i)=>gun3(i));
function avPart(parent,list){const m=new THREE.Mesh(avMerge(list),AVMAT);parent.add(m);return m;}
function makeBox(team){const col=AVC[team]||AVC.A,g=new THREE.Group(),I=avT(0,0,0);g.rotation.order='YXZ';
 const legs=[];for(const s of[-1,1]){const hip=new THREE.Group();hip.position.set(.11*s,.85,0);g.add(hip);avPart(hip,[[AG.thigh,AVC.fat,I]]);const knee=new THREE.Group();knee.position.y=-.42;hip.add(knee);avPart(knee,[[AG.shin,AVC.fat,I],[AG.boot,AVC.dark,avT(0,-.35,0)]]);legs.push({hip,knee});}
 const upper=new THREE.Group();upper.position.y=.85;g.add(upper);avPart(upper,[[AG.hips,AVC.fat,avT(0,.04,0)]]);
 const spine=new THREE.Group();spine.position.y=.1;upper.add(spine);
 avPart(spine,[[AG.torso,AVC.fat,I],[AG.vest,col,I],[AG.pouch,AVC.dark,avT(-.13,.2,-.165)],[AG.pouch,AVC.dark,avT(0,.2,-.165)],[AG.pouch,AVC.dark,avT(.13,.2,-.165)],[AG.pack,AVC.dark,avT(0,.3,.19)],[AG.neck,AVC.skin,avT(0,.55,0)]]);
 const head=new THREE.Group();head.position.y=.68;spine.add(head);avPart(head,[[AG.head,AVC.skin,I],[AG.helm,col,avT(0,.02,0)],[AG.gog,AVC.dark,avT(0,.035,-.105)]]);
 const arms=new THREE.Group();arms.position.y=.44;spine.add(arms);
 avPart(arms,[[AG.ub,AVC.fat,avLimb([.27,0,0],[.25,-.24,-.1],.115)],[AG.ub,AVC.fat,avLimb([.25,-.24,-.1],[.13,-.17,-.33],.105)],[AG.ub,AVC.fat,avLimb([-.27,0,0],[-.2,-.22,-.24],.115)],[AG.ub,AVC.fat,avLimb([-.2,-.22,-.24],[.08,-.11,-.56],.105)],
  [AG.hand,AVC.dark,avT(.13,-.17,-.34)],[AG.hand,AVC.dark,avT(.08,-.11,-.57)],[AG.band,col,avT(.262,-.1,-.04)],[AG.band,col,avT(-.24,-.1,-.11)]]);
 const gp=new THREE.Group();gp.position.set(.12,-.1,-.3);arms.add(gp);
 const blob=new THREE.Mesh(BLOBG,BLOBM);blob.renderOrder=2;scene.add(g,blob);g.visible=blob.visible=false;
 return{g,legs,upper,spine,head,arms,gp,blob,gun:null,gk:-1,tag:null,tagName:'',phase:0};}
function tagSprite(name,color){const t=canvasTex(256,64,(g,w,h)=>{g.font='600 30px Rubik, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(name,w/2,h/2+2);g.fillStyle=color;g.fillText(name,w/2,h/2+2);});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,depthTest:false,fog:false}));s.scale.set(.9,.225,1);s.renderOrder=9;return s;}
function dropAv(a){scene.remove(a.g,a.blob);if(a.real){a.c.band.dispose();a.g.traverse(o=>{if(o.isMesh&&o.material===a.c.band)o.geometry.dispose();});}else a.g.traverse(o=>{if(o.isMesh&&o.geometry&&!GUN3.includes(o.geometry))o.geometry.dispose();});if(a.tag){a.tag.material.map.dispose();a.tag.material.dispose();}}
function newChar(id,isBot,team){return{id,isBot,name:'',team,pos:new THREE.Vector3(0,-50,0),tgt:new THREE.Vector3(0,-50,0),vel:new THREE.Vector3(),vy:0,yaw:0,tyaw:0,pitch:0,hp:100,alive:false,w:5,k:0,d:0,spd:0,ground:true,
 av:makeAvatar(team),dieT:0,lastPr:null,lastSeq:-1,rd:0,pl:isBot?1:0,shotT:0,path:null,pi:0,goal:null,route:[],T:null,see:false,react:0,cd:0,ammo:30,pt:0,seeT:-9,lastSeen:null,alert:null,strafe:0,st:0,stuck:0,repath:0,lookYaw:null};}
function poseAvatar(e,dt){if(e.av.real)return poseReal(e,dt);const a=e.av,dying=!e.alive&&e.dieT&&now-e.dieT<1.3,vis=e.alive||dying;a.g.visible=a.blob.visible=vis;if(!vis)return;
 a.g.position.copy(e.pos);a.g.rotation.y=e.yaw;
 if(dying){const k=Math.min(1,(now-e.dieT)/.45);a.g.rotation.x=k*k*1.45;a.g.position.y-=k*.1;}else a.g.rotation.x=0;
 const amp=Math.min(1,e.spd/4.5);a.phase+=dt*e.spd*1.9;
 for(let i=0;i<2;i++){const ph=a.phase+(i?Math.PI:0),L=a.legs[i];let th,kn;if(!e.ground){th=i?.6:.15;kn=-1;}else{th=Math.sin(ph)*.6*amp;kn=-Math.max(0,Math.sin(ph-1.2))*.9*amp;}L.hip.rotation.x=th;L.knee.rotation.x=kn;}
 {const cr=e.crS||0,sl=e.slS||0,dr=.4*cr+.55*sl;for(let i=0;i<2;i++){const L=a.legs[i];L.hip.position.y=.85-dr;L.hip.rotation.x+=1.2*cr+(i?.5:1.4)*sl;L.knee.rotation.x+=-2*cr-(i?2:.2)*sl;}a.upperDrop=dr;}
 a.spine.rotation.x=e.pitch*.3-.5*(e.slS||0);a.head.rotation.x=e.pitch*.5;a.arms.rotation.x=e.pitch*.7;a.upper.position.y=.85-(a.upperDrop||0)+Math.abs(Math.sin(a.phase))*.03*amp;
 const k=WK[e.w]|0,wi=e.w|0;if(a.gw!==wi){if(a.gun)a.gp.remove(a.gun);a.gun=new THREE.Mesh(GUN3W[wi]||GUN3[k],AVMAT);a.gp.add(a.gun);a.gk=k;a.gw=wi;}
 const showTag=CFG.m!=='d'&&!!pl.team&&e.team===pl.team&&!dying;if(showTag&&a.tagName!==e.name){if(a.tag){a.g.remove(a.tag);a.tag.material.map.dispose();a.tag.material.dispose();}a.tag=tagSprite(e.name,TCOL[e.team]);a.g.add(a.tag);a.tagName=e.name;}
 if(a.tag){a.tag.visible=showTag;a.tag.position.y=2.08;}
 const gy=MAP.groundAt(e.pos.x,e.pos.z,e.pos.y+.3,.3);a.blob.position.set(e.pos.x,gy+.02,e.pos.z);a.blob.scale.setScalar(1.1);}
/* personagem realista da ficha (corpo riggado); os bonecos de caixa ficam para o gráfico Mínimo */
const useReal=()=>window.VCHAR&&VCHAR.ready&&GFX.chars!==0;
function makeAvatar(team){return useReal()?makeReal(team):makeBox(team);}
const V3_=(x,y,z)=>new THREE.Vector3(x,y,z);
/* como cada tipo de arma é segurada: posição da arma, punhos das duas mãos, direção dos dedos/dorso e giro do tronco */
const GSPEC=[{gh:V3_(.04,-.02,-.42),tw:-.25,r:V3_(.02,-.04,.08),l:V3_(-.05,-.05,.07),ry:V3_(-.1,-.7,-.7),rz:V3_(1,0,0),ly:V3_(.6,-.3,-.6),lz:V3_(-.5,-.6,.3),rc:1,lc:.9},
 {gh:V3_(.12,.02,-.3),tw:-.5,r:V3_(.035,-.05,.05),l:V3_(-.045,-.08,-.14),ry:V3_(-.25,-.6,-.75),rz:V3_(1,-.15,0),ly:V3_(.35,.35,-.87),lz:V3_(-.6,-.8,.1),rc:1,lc:.8},
 {gh:V3_(.12,.03,-.36),tw:-.55,r:V3_(.035,-.045,.075),l:V3_(-.045,-.075,-.12),ry:V3_(-.25,-.6,-.75),rz:V3_(1,-.15,0),ly:V3_(.35,.35,-.87),lz:V3_(-.6,-.8,.1),rc:1,lc:.8}];
function makeReal(team){const c=VCHAR.make(new THREE.Color(TCOL[team]||TCOL.A)),g=c.outer;const gp=new THREE.Group();gp.position.set(0,1.38,0);g.add(gp);const gh=new THREE.Group();gh.position.copy(GSPEC[2].gh);gp.add(gh);
 const blob=new THREE.Mesh(BLOBG,BLOBM);blob.renderOrder=2;scene.add(g,blob);g.visible=blob.visible=false;return{real:true,c,g,gp,gh,blob,gun:null,gk:-1,tag:null,tagName:''};}
function poseReal(e,dt){const a=e.av,dying=!e.alive&&e.dieT&&now-e.dieT<1.3,vis=e.alive||dying;a.g.visible=a.blob.visible=vis;if(!vis)return;
 a.g.position.copy(e.pos);a.g.rotation.y=e.yaw;if(dying){const k=Math.min(1,(now-e.dieT)/.45);a.g.rotation.x=k*k*1.45;a.g.position.y-=k*.1;}else a.g.rotation.x=0;
 const k=WK[e.w]|0,wi=e.w|0;if(a.gw!==wi){if(a.gun)a.gh.remove(a.gun);a.gun=new THREE.Mesh(GUN3W[wi]||GUN3[k],AVMAT);a.gh.add(a.gun);a.gk=k;a.gw=wi;a.gh.position.copy(GSPEC[k].gh);}a.gp.rotation.x=e.pitch*.85;const drop=.4*(e.crS||0)+.52*(e.slS||0);a.gp.position.y=1.38-drop;{const mu=e.meleeT?(now-e.meleeT)/.45:9,sw=mu<1?Math.sin(Math.PI*mu):0;a.gp.rotation.z=e.meleeK?0:sw*.9;if(e.meleeK)a.gp.rotation.x-=sw*.7;}   // golpe de faca visto de fora
 const far=cam.position.distanceToSquared(e.pos)>3600;a.skip=(a.skip||0)+1;if(!far||a.skip%2===0)VCHAR.pose(a.c,far?dt*2:dt,e.ground&&e.cr!==2?e.spd:0,e.pitch,a.gun,!dying,GSPEC[k],e.crS||0,e.slS||0);
 const showTag=CFG.m!=='d'&&!!pl.team&&e.team===pl.team&&!dying;if(showTag&&a.tagName!==e.name){if(a.tag){a.g.remove(a.tag);a.tag.material.map.dispose();a.tag.material.dispose();}a.tag=tagSprite(e.name,TCOL[e.team]);a.g.add(a.tag);a.tagName=e.name;}
 if(a.tag){a.tag.visible=showTag;a.tag.position.y=2.12;}
 const gy=MAP.groundAt(e.pos.x,e.pos.z,e.pos.y+.3,.3);a.blob.position.set(e.pos.x,gy+.02,e.pos.z);a.blob.scale.setScalar(1.05);}
function rebuildAvatars(){for(const e of[...ents.values(),...bots.values()]){dropAv(e.av);e.av=makeAvatar(e.team||'A');}}
if(window.VCHAR&&THREE.SkeletonUtils)VCHAR.load('recursos/modelos/personagem.json',{skin:'#764c34'}).then(()=>{if(useReal())rebuildAvatars();}).catch(er=>console.warn('personagem não carregou; usando bonecos simples',er));
const HBO=[0,0];
function castChars(o,d,maxT,shooter){let best=maxT,hit=null,head=false;for(const e of chars()){if(!e.alive||!isFoe(shooter,e))continue;const p=e.pos,hf=hfOf(e);
 const th=rayBox(o,d,[p.x-.17,p.y+1.49*hf,p.z-.17],[p.x+.17,p.y+1.84*hf,p.z+.17],best,HBO);if(th<best){best=th;hit=e;head=true;}
 const tb=rayBox(o,d,[p.x-.29,p.y,p.z-.29],[p.x+.29,p.y+1.49*hf,p.z+.29],best,HBO);if(tb<best){best=tb;hit=e;head=false;}}return{t:best,e:hit,head};}
