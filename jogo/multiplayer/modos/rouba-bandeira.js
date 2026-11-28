/* Rouba-bandeira: bandeiras, pegar, devolver, capturar
   Arquivo: jogo/multiplayer/modos/rouba-bandeira.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- rouba-bandeira ---------- */
const FB={A:{x:54.2,z:-35},B:{x:-54.2,z:32}};for(const T in FB)FB[T].y=MAP.groundAt(FB[T].x,FB[T].z,2,.5);
const FL={A:{},B:{}};
function resetFlag(T){Object.assign(FL[T],{st:0,by:'',x:FB[T].x,y:FB[T].y,z:FB[T].z,t:0});}
function resetFlags(){resetFlag('A');resetFlag('B');}
resetFlags();
const flagArr=()=>['A','B'].map(T=>{const F=FL[T];return[F.st,F.by,r2(F.x),r2(F.y),r2(F.z)];});
function readFlags(a){['A','B'].forEach((T,i)=>{const f=arr(a[i]);FL[T].st=clamp(num(f[0],0)|0,0,2);FL[T].by=String(f[1]||'').slice(0,48);FL[T].x=num(f[2],FB[T].x);FL[T].y=num(f[3],FB[T].y);FL[T].z=num(f[4],FB[T].z);});}
function flagEv(ty,T,who){pushE(['f',ty,T,who]);onFlagEv(ty,T,who);}
function onFlagEv(ty,T,who){const n=who?nameOf(who):'',mine=who===myId(),own=T===pl.team;
 const msg={p:(mine?'Você':n)+' pegou a bandeira '+TNAME[T],d:(mine?'Você':n)+' deixou cair a bandeira '+TNAME[T],c:(mine?'Você':n)+' capturou a bandeira '+TNAME[T]+'!',r:'A bandeira '+TNAME[T]+' voltou para a base'}[ty];
 if(!msg)return;const el=$('feed'),li=document.createElement('div'),b=document.createElement('b');b.textContent=msg;b.style.color=TCOL[ty==='r'?T:OTHER[T]];li.append(b);el.prepend(li);while(el.children.length>5)el.lastChild.remove();setTimeout(()=>li.remove(),7000);
 if(ty==='c'||mine||(ty==='p'&&own))toast(msg);try{tone(ty==='c'?880:ty==='p'?660:520,.18,.15,'triangle');if(ty==='c')setTimeout(()=>tone(1170,.22,.15,'triangle'),160);}catch(e){}}
function flagTick(){const all=allPlayers();
 for(const T of['A','B']){const F=FL[T],E=OTHER[T],B=FB[T];
  if(F.st===1){const c=charById(F.by);if(!c||!c.alive){F.st=2;F.t=now;if(c){F.x=c.pos.x;F.y=c.pos.y;F.z=c.pos.z;}flagEv('d',T,F.by);F.by='';}
   else{F.x=c.pos.x;F.y=c.pos.y;F.z=c.pos.z;const H=FB[E];if(FL[E].st===0&&Math.hypot(c.pos.x-H.x,c.pos.z-H.z)<2.4){RS['s'+E]++;const who=c.id;resetFlag(T);flagEv('c',T,who);}}}
  else{const px=F.st===0?B.x:F.x,pz=F.st===0?B.z:F.z,py=F.st===0?B.y:F.y;
   for(const c of all){if(!c.alive)continue;if(Math.hypot(c.pos.x-px,c.pos.z-pz)>1.6||Math.abs(c.pos.y-py)>2)continue;
    if(c.team===E){F.st=1;F.by=c.id;flagEv('p',T,c.id);break;}if(c.team===T&&F.st===2){resetFlag(T);flagEv('r',T,c.id);break;}}
   if(F.st===2&&now-F.t>25){resetFlag(T);flagEv('r',T,'');}}}}
/* bandeiras no mundo: mastro, pano, anel da base e um marcador que aparece através das paredes */
function makeFlag(T){const col=new THREE.Color(TCOL[T]).convertSRGBToLinear(),g=new THREE.Group();
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.4,8),new THREE.MeshStandardMaterial({color:0xd8d8d8,metalness:.6,roughness:.4}));pole.position.y=1.2;g.add(pole);
 const cg=new THREE.PlaneGeometry(.95,.62,6,1);cg.translate(.475,0,0);const cloth=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.3,side:THREE.DoubleSide,roughness:.85}));cloth.position.y=2.05;g.add(cloth);
 const base=new THREE.Mesh(new THREE.RingGeometry(1.25,1.5,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:TCOL[T],transparent:true,opacity:.6,depthWrite:false}));base.position.set(FB[T].x,FB[T].y+.03,FB[T].z);
 const mk=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(64,64,(c,w)=>{c.lineWidth=5;c.strokeStyle='#fff';c.beginPath();c.moveTo(18,6);c.lineTo(18,60);c.stroke();c.fillStyle=TCOL[T];c.beginPath();c.moveTo(21,8);c.lineTo(56,20);c.lineTo(21,33);c.closePath();c.fill();c.stroke();}),depthTest:false,depthWrite:false,sizeAttenuation:false,transparent:true,fog:false}));
 mk.scale.set(.045,.045,1);mk.renderOrder=11;scene.add(g,base,mk);return{g,cloth,base,mk};}
const FLM={A:makeFlag('A'),B:makeFlag('B')};
function updFlags(){const on=inRoom&&CFG.m==='f';for(const T of['A','B']){const M=FLM[T],F=FL[T];M.g.visible=M.base.visible=M.mk.visible=on;if(!on)continue;
  let x=F.x,y=F.y,z=F.z,s=1;if(F.st===0){x=FB[T].x;y=FB[T].y;z=FB[T].z;}else if(F.st===1){const c=charById(F.by);if(c){const yw=c.isMe?pl.yaw:c.yaw;x=c.pos.x+Math.sin(yw)*.28;z=c.pos.z+Math.cos(yw)*.28;y=c.pos.y+.35;s=.7;if(c.isMe)M.g.visible=false;}}
  M.g.position.set(x,y,z);M.g.scale.setScalar(s);M.cloth.rotation.y=Math.sin(now*2.3+(T==='A'?0:1))*.35;M.mk.position.set(x,y+2.9*s,z);}}
/* bots no rouba-bandeira: metade ataca, metade defende; quem está com a bandeira volta pra base; bandeira caída é prioridade */
function ctfGoal(b){const T=b.team,E=OTHER[T],mine=FL[T],theirs=FL[E];let gx,gz;
 if(theirs.st===1&&theirs.by===b.id){gx=FB[T].x;gz=FB[T].z;}
 else if(mine.st===2){gx=mine.x;gz=mine.z;}
 else if(mine.st===1){const c=charById(mine.by);if(c){gx=c.pos.x;gz=c.pos.z;}}
 if(gx===undefined){const atk=(+b.id.slice(2)||0)%2===0;if(atk){if(theirs.st===2){gx=theirs.x;gz=theirs.z;}else{gx=FB[E].x;gz=FB[E].z;}}else{const B=FB[T];gx=B.x+(Math.random()-.5)*14;gz=B.z+(Math.random()-.5)*6;}}
 b.planT=now+(mine.st===1?1:2.5);b.goal=nearOK(gx,gz);b.path=astar(nearOK(b.pos.x,b.pos.z),b.goal);b.pi=0;b.repath=mine.st===1?1:3;return true;}
