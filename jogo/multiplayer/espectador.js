/* Câmera de espectador quando você morre
   Arquivo: jogo/multiplayer/espectador.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- espectador ---------- */
function specTargets(){const l=[];for(const c of chars())if(c.alive&&(CFG.m==='d'||c.team===pl.team))l.push(c);return l;}
let specYaw=0,specPitch=0;
function specCam(dt){const L=specTargets();if(!L.length){setText($('spec'),me.joined?(RS.ph==='end'||RS.ph==='pre'?'':'Sem colegas vivos'):'');return;}
 me.spec=((me.spec%L.length)+L.length)%L.length;const c=L[me.spec];specYaw=lerpA(specYaw,c.yaw,Math.min(1,dt*10));specPitch+=(c.pitch-specPitch)*Math.min(1,dt*10);
 cam.position.set(c.pos.x,c.pos.y+1.62*hfOf(c),c.pos.z);cam.rotation.set(specPitch,specYaw,0);if(cam.fov!==74){cam.fov=74;cam.updateProjectionMatrix();}c.av.g.visible=false;c.av.blob.visible=false;
 setText($('spec'),'Assistindo '+c.name+(L.length>1?' · clique pra trocar':''));}
