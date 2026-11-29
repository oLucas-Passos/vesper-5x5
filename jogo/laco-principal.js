/* Laço principal: roda a cada quadro e chama todo o resto
   Arquivo: jogo/laco-principal.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- laço ---------- */
let last=performance.now(),indoorK=1,zoneName='',zoneT=0;
function loop(t){requestAnimationFrame(loop);const raw=Math.max(0,(t-last)/1000),dt=Math.min(.05,raw);last=t;now=t/1000;
 try{if(keys.ArrowLeft)pl.yaw+=dt*2.2;if(keys.ArrowRight)pl.yaw-=dt*2.2;
  updatePlayer(dt);if(!started){pl.yaw=pl.base+Math.sin(now*.25)*.3;}updateGun(dt);
  syncPeers();HOST=hostId();if(amHost()&&inRoom)hostTick();updateChars(dt);if(started&&!me.alive&&me.joined)specCam(dt);
  vCam.position.copy(cam.position);vCam.quaternion.copy(cam.quaternion);vCam.updateMatrixWorld(true);if(SK.ok)updateSK();else updateArms();
  const f=new THREE.Vector3(0,0,-.35).applyQuaternion(cam.quaternion).add(cam.position);vKey.target.position.copy(f);vKey.position.copy(f).addScaledVector(MAP.sunDir,1.4);{const Z=MAP.zoneAt(pl.pos.x,pl.pos.y+.5,pl.pos.z),kk=Z?Z.k:1;indoorK+=(kk-indoorK)*Math.min(1,dt*3);vKey.intensity=.35+1.95*indoorK;vRim.intensity=.25+.85*indoorK;vWarm.intensity=(1-indoorK)*1.1;vWarm.position.copy(f).add(new THREE.Vector3(0,.8,0));vHemi.intensity=.35+.27*indoorK;MAP.sun.intensity=sunI0*(GFX.sh>=2?1:.3+.7*indoorK);if(Z&&Z.n!==zoneName){zoneName=Z.n;zoneT=2.6;setText($('zone'),Z.n);}}MAP.update(now,cam.position);vRim.target.position.copy(f);vRim.position.copy(f).add(new THREE.Vector3(0,.5,0)).addScaledVector(new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),1.4).addScaledVector(new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion),-.5);
  hud(raw);hud2(raw);zoneT-=raw;{const zo=$('zone'),o=zoneT>0&&started?'1':'0';if(zo._o!==o){zo._o=o;zo.style.opacity=o;}}
  lunTick();
  if(CW.scope&&ST.ads>.04&&!LUN.on){const sc=CW.scope;sc.lens.getWorldPosition(TV);const d=TV.distanceTo(vCam.position),sv=Math.tan(Math.atan(sc.r/d))/Math.tan(vCam.fov*Math.PI/360),th=sv*Math.tan(cam.fov*Math.PI/360)/sc.zoom;scopeCam.fov=Math.atan(th)*360/Math.PI;scopeCam.updateProjectionMatrix();scopeCam.position.copy(cam.position);scopeCam.quaternion.copy(cam.quaternion).multiply(rig.quaternion);renderer.setRenderTarget(scopeRT);renderer.clear();renderer.render(scene,scopeCam);renderer.setRenderTarget(null);}
  lensMat.color.setScalar(CW.scope?.05+.95*clamp(ST.ads*2.5,0,1):1);
  if(typeof CXS==='undefined'||!CXS.open){renderer.clear();renderer.render(scene,cam);renderer.clearDepth();renderer.shadowMap.needsUpdate=true;if((me.alive||!me.joined)&&!LUN.on)renderer.render(vScene,vCam);}   // com a CAIXA aberta o jogo não desenha (roleta lisa)
  updFx(dt);updFx2(dt);publish();
 }catch(err){console.error(err);}}
equip(5);applyGfx();syncGfxUI();requestAnimationFrame(loop);
window.__sala={inRoomF:()=>inRoom,get inRoom(){return inRoom;},CFG,FL,cwi:()=>cwi,leaveSala,roomsList,fire,setKey:(k,v)=>{keys[k]=v;},setNow:t=>{now=t;},getNow:()=>now,updatePlayer,botTick,me,RS,bots,ents,NAV,astar,nearOK,joinTeam,hostTick,amHost,chars,updateChars,botTick,perceive,specCam,MAP,spawn,GFX,setPreset,applyGfx,pl,ST,fire,startReload,cam,renderer,vScene,vCam,rig,scene,WEAP,equip,switchTo,poseW,mcurl,hgPose,gripPose,cupPose,vfgPose,wrapPose,V,HGP,graspW};
