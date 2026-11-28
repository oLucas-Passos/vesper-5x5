/* Cérebro dos bots (só roda no anfitrião): andar, mirar, atirar, deslizar
   Arquivo: jogo/multiplayer/bots/inteligencia-dos-bots.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- bots (rodam só no anfitrião) ---------- */
const BE=[0,0,0],BD=[0,0,0];
function canSee(b,T,dist){BE[0]=b.pos.x;BE[1]=b.pos.y+1.6;BE[2]=b.pos.z;const ty=T.pos.y+(Math.random()<.5?1.65:1.15)*hfOf(T);BD[0]=T.pos.x-BE[0];BD[1]=ty-BE[1];BD[2]=T.pos.z-BE[2];const L=Math.hypot(BD[0],BD[1],BD[2])||1;BD[0]/=L;BD[1]/=L;BD[2]/=L;return MAP.ray(BE,BD,L)>=L-.35;}
function perceive(b){let best=null,bd=1e9;const foes=[];for(const c of chars())if(c.alive&&c!==b&&isFoe(b,c))foes.push(c);if(ME.alive&&isFoe(b,ME))foes.push(ME);
 for(const f of foes){const dx=f.pos.x-b.pos.x,dz=f.pos.z-b.pos.z,dy=f.pos.y-b.pos.y,dist=Math.hypot(dx,dz);if(dist>80||Math.abs(dy)>7)continue;
  let ang=Math.abs(lerpA(0,Math.atan2(-dx,-dz)-b.yaw,1));const heard=now-f.shotT<1.2&&dist<38;if(ang>1.25&&dist>9&&!heard&&f!==b.T)continue;
  if(dist<bd&&canSee(b,f,dist)){bd=dist;best=f;}}
 if(best){if(best!==b.T||!b.see){b.react=(.45+Math.random()*.4)*(bd>30?1.35:1);b.engT=now;b.burst=0;}b.T=best;b.see=true;b.seeT=now;b.lastSeen=best.pos.clone();}else b.see=false;
 if(!best&&b.alert&&now-b.alert.t<2.5)b.lookYaw=Math.atan2(-(b.alert.x-b.pos.x),-(b.alert.z-b.pos.z));}
function botPlan(b){if(CFG.m==='f'&&ctfGoal(b))return;if(!b.route.length)b.route=[['P','W','E','G','P'][Math.random()*5|0],b.team==='A'?'S':b.team==='B'?'N':['N','S','E','W','P','G'][Math.random()*6|0]];const r=b.route.shift();b.planT=now+.6;b.goal=regionCell(r);b.path=astar(nearOK(b.pos.x,b.pos.z),b.goal);b.pi=0;b.repath=8;}
function botFire(b,T,dist){const W=WEAP[b.w],long=W.f0>=60,pelW=W.pellets>1;b.shotT=now;
 // cadência humana: automáticas em rajadas curtas a ~60% da cadência (máx. 7/s) com pausa; as outras tiro a tiro mais espaçado
 if(long||pelW||W.rof<6)b.cd=(1/Math.min(W.rof,4))*(1.5+Math.random()*.9);
 else{b.cd=1/Math.min(W.rof*.6,7)*(1+Math.random()*.3);if(--b.burst<=0){b.burst=3+(Math.random()*3|0);b.cd+=.35+Math.random()*.4;}}
 // foco: se dois bots já estão atirando nesse alvo, o terceiro segura um pouco
 const fl=T.fireLog||(T.fireLog={});fl[b.id]=now;let others=0;for(const k in fl)if(k!==b.id&&now-fl[k]<.6)others++;if(others>=2)b.cd+=.45+Math.random()*.4;
 if(--b.ammo<=0){b.ammo=W.magSize;b.cd=2.4;}
 const sy=Math.sin(b.yaw),cy=Math.cos(b.yaw),o=[b.pos.x-sy*.55+cy*.14,b.pos.y+1.45,b.pos.z-cy*.55-sy*.14];
 const mv=T.spd>3?.7:1,self=b.slT>0?.6:(Math.hypot(b.vel.x,b.vel.z)>1.5?.82:1),ramp=.55+.45*Math.min(1,(now-(b.engT||0))/1.2);
 const pHit=(long?clamp(.62-dist/200,.2,.55):clamp(.58-dist/85,.07,.58))*mv*self*ramp*(.75+.25*hfOf(T));
 const head=Math.random()<.12;let dmgT=0,hit=false;
 if(pelW){for(let i=0;i<W.pellets;i++)if(Math.random()<clamp(.9-dist/12,.03,.7)*mv*self){dmgT+=W.dmg*falloff(W,dist,true);hit=true;}}
 else if(Math.random()<pHit){hit=true;dmgT=W.dmg*(head?W.hm:1)*falloff(W,dist,false);}
 dmgT*=BOT_DMG;
 let e;if(hit)e=[T.pos.x,T.pos.y+(head?1.65:1.15)*hfOf(T),T.pos.z];else{e=[T.pos.x+(Math.random()-.5)*2.2,T.pos.y+.2+Math.random()*1.9,T.pos.z+(Math.random()-.5)*2.2];const d=[e[0]-o[0],e[1]-o[1],e[2]-o[2]],L=Math.hypot(d[0],d[1],d[2])||1;d[0]/=L;d[1]/=L;d[2]/=L;const t=MAP.ray(o,d,L+25);e=[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t];}
 shotFx(o,e,b.w,b.id);pushT([b.id,r2(o[0]),r2(o[1]),r2(o[2]),r2(e[0]),r2(e[1]),r2(e[2]),b.w]);
 if(hit){if(!T.isMe&&!T.isBot)bloodPuff(PV4.set(e[0],e[1],e[2]));else if(T.isBot)bloodPuff(PV4.set(e[0],e[1],e[2]));applyHit(T,dmgT,head&&W.pellets===1,b.w,b.id);}}
function botTick(b,dt){if(!b.alive)return;const live=RS.ph==='live';if(RS.ph==='pre'||RS.ph==='wait'){b.spd=0;b.vel.set(0,0,0);return;}
 b.cd-=dt;b.react-=dt;b.repath-=dt;b.pt-=dt;if(b.pt<=0){b.pt=.12+Math.random()*.08;perceive(b);}
 let mx=0,mz=0,spd=5;const T=b.T;
 const carrying=CFG.m==='f'&&FL[OTHER[b.team]].st===1&&FL[OTHER[b.team]].by===b.id;
 if(T&&b.see&&T.alive&&!carrying){const dx=T.pos.x-b.pos.x,dz=T.pos.z-b.pos.z,dist=Math.hypot(dx,dz)||1,want=Math.atan2(-dx,-dz);b.yaw=lerpA(b.yaw,want,Math.min(1,dt*7));b.pitch=Math.atan2(T.pos.y+1.2-(b.pos.y+1.6),dist);
  b.st-=dt;if(b.st<=0){b.st=.5+Math.random()*1.1;b.strafe=Math.random()<.3?0:(Math.random()<.5?-1:1);b.crouch=dist>22&&Math.random()<.3;if(b.strafe&&b.ground&&!(b.slT>0)&&Math.random()<.22){b.slT=.7;const sx=-dz/dist*b.strafe,sz=dx/dist*b.strafe;b.vel.x=sx*8.5;b.vel.z=sz*8.5;}}mx=-dz/dist*b.strafe;mz=dx/dist*b.strafe;spd=b.crouch?2.2:3.2;if(dist>40){mx+=dx/dist*.7;mz+=dz/dist*.7;}
  const err=Math.abs(lerpA(0,want-b.yaw,1));if(live&&b.react<=0&&b.cd<=0&&err<.2)botFire(b,T,Math.hypot(dist,T.pos.y-b.pos.y));b.lookYaw=null;}
 else{if(T&&!T.alive)b.T=null;
  if(!carrying&&b.T&&b.lastSeen&&now-b.seeT<4&&(!b.path||b.chase!==b.seeT)){b.chase=b.seeT;b.path=astar(nearOK(b.pos.x,b.pos.z),nearOK(b.lastSeen.x,b.lastSeen.z));b.pi=0;}
  if((!b.path||b.pi>=b.path.length||b.repath<=0)&&now>(b.planT||0))botPlan(b);
  if(b.path&&b.pi<b.path.length){const k=b.path[b.pi],tx=nX(k),tz=nZ(k),dx=tx-b.pos.x,dz=tz-b.pos.z,L=Math.hypot(dx,dz);if(L<.6)b.pi++;else{mx=dx/L;mz=dz/L;}}
  const face=b.lookYaw!=null?b.lookYaw:(mx||mz?Math.atan2(-mx,-mz):b.yaw);b.yaw=lerpA(b.yaw,face,Math.min(1,dt*(b.lookYaw!=null?6:4)));b.pitch*=.9;if(b.lookYaw!=null&&now-(b.alert?b.alert.t:0)>2.5)b.lookYaw=null;}
 if(b.slT>0){b.slT-=dt;const f=Math.exp(-dt*1.5);b.vel.x*=f;b.vel.z*=f;b.cr=2;}else{const k=Math.min(1,dt*(b.ground?10:2));b.vel.x+=(mx*spd-b.vel.x)*k;b.vel.z+=(mz*spd-b.vel.z)*k;b.cr=T&&b.see&&b.crouch?1:0;}
 const ox=b.pos.x,oz=b.pos.z;b.pos.x+=b.vel.x*dt;b.pos.z+=b.vel.z*dt;MAP.collide(b.pos,.32,b.cr===2?.95:b.cr===1?1.2:1.75,.45);
 const g=MAP.groundAt(b.pos.x,b.pos.z,b.pos.y,.5);if(b.ground&&b.vy<=0&&b.pos.y-g<=.55){b.pos.y=g;b.vy=0;}else{b.vy-=17*dt;b.pos.y+=b.vy*dt;if(b.pos.y<=g){b.pos.y=g;b.vy=0;b.ground=true;}else b.ground=false;}
 if(b.pos.y<-12){const s=MAP.spawns[b.team][0];b.pos.set(s.x,s.y,s.z);}
 const moved=Math.hypot(b.pos.x-ox,b.pos.z-oz);b.spd=moved/Math.max(dt,1e-3);
 if((mx||mz)&&moved<dt*spd*.25){b.stuck+=dt;if(b.stuck>.8&&b.ground){b.vy=5.3;b.ground=false;}if(b.stuck>2){b.path=null;b.stuck=0;b.route=[];}}else b.stuck=Math.max(0,b.stuck-dt);}
function updateChars(dt){const host=amHost(),k=Math.min(1,dt*14),kc=Math.min(1,dt*10);if(host&&inRoom)respawnTick();for(const e of[...bots.values(),...ents.values()]){e.crS=(e.crS||0)+((e.cr===1?1:0)-(e.crS||0))*kc;e.slS=(e.slS||0)+((e.cr===2?1:0)-(e.slS||0))*kc;}
 for(const b of bots.values()){if(host)botTick(b,dt);else mirror(b,dt,k);poseAvatar(b,dt);}
 for(const e of ents.values()){mirror(e,dt,k);poseAvatar(e,dt);}}
function mirror(e,dt,k){const ox=e.pos.x,oz=e.pos.z;if(e.pos.distanceToSquared(e.tgt)>16)e.pos.copy(e.tgt);else e.pos.lerp(e.tgt,k);e.spd+=(Math.hypot(e.pos.x-ox,e.pos.z-oz)/Math.max(dt,1e-3)-e.spd)*Math.min(1,dt*8);
 e.ground=Math.abs(e.pos.y-MAP.groundAt(e.pos.x,e.pos.z,e.pos.y+.2,.3))<.12;e.yaw=lerpA(e.yaw,e.tyaw,k);}
