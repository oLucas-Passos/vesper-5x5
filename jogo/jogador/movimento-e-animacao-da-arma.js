/* Movimento (andar, pular, agachar, deslizar), tiro, recarga, mira e animação da arma
   Arquivo: jogo/jogador/movimento-e-animacao-da-arma.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- jogador e animação da arma ---------- */
const pl={mode:0,slideT:0,slideCd:0,chain:0,shPrev:false,crS:0,slS:0,h:1.75,pos:new THREE.Vector3(),vel:new THREE.Vector3(),vy:0,ground:true,eye:1.62,yaw:0,pitch:0,ammo:30,res:90,team:'A',base:0};
function spawn(team){const s=MAP.spawns[team][(Math.random()*5)|0];pl.team=team;pl.pos.set(s.x,s.y,s.z);pl.vel.set(0,0,0);pl.vy=0;pl.yaw=s.yaw;pl.base=s.yaw;pl.pitch=0;pl.eye=s.y+1.62;const el=$('team');el.textContent=team==='A'?'EQUIPE AZUL':'EQUIPE VERMELHA';el.style.setProperty('--tc',team==='A'?'#2a5cc4':'#c41e24');}
spawn('A');
const ST={ads:0,sprint:0,bob:0,swX:0,swY:0,recZ:0,recX:0,recY:0,cd:0,reload:-1,inspect:-1,draw:0,flash:0,shake:0,next:-1,act:-1,slide:0,pull:false,rc:-1,rend:-1};
let keys={},mouseL=false,mouseR=false,locked=false,started=false,paused=true,now=0;
let HIP=new THREE.Vector3(.11,-.118,-.28),ADSP=new THREE.Vector3(0,-SIGHT,-.24);const RDUR=2.35,IDUR=3.4;
let LGRAB=new THREE.Vector3(-.035,-.17,-.1),LDOWN=new THREE.Vector3(-.09,-.42,.02),QPALM=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.9,.3,0));
function collide(p){p.x=clamp(p.x,-RX+.3,RX-.3);p.z=clamp(p.z,-RZ+.3,RZ-.3);for(const b of boxes){if(b.m||b.b[1]>1.6)continue;if(p.x>b.a[0]-.3&&p.x<b.b[0]+.3&&p.z>b.a[2]-.3&&p.z<b.b[2]+.3){const dx=Math.min(p.x-(b.a[0]-.3),b.b[0]+.3-p.x),dz=Math.min(p.z-(b.a[2]-.3),b.b[2]+.3-p.z);
 if(dx<dz)p.x=p.x-(b.a[0]-.3)<b.b[0]+.3-p.x?b.a[0]-.3:b.b[0]+.3;else p.z=p.z-(b.a[2]-.3)<b.b[2]+.3-p.z?b.a[2]-.3:b.b[2]+.3;}}}
function rayBox(o,d,mn,mx,maxT,out){let t0=0,t1=maxT,ax=-1,sg=1;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-9){if(o[i]<mn[i]||o[i]>mx[i])return Infinity;continue;}const inv=1/d[i];let a=(mn[i]-o[i])*inv,b=(mx[i]-o[i])*inv;if(a>b){const s=a;a=b;b=s;}if(a>t0){t0=a;ax=i;sg=d[i]>0?-1:1;}if(b<t1)t1=b;if(t1<t0)return Infinity;}out[0]=ax;out[1]=sg;return t0;}
const HB=new Map(),FE=new THREE.Vector3(),FM=new THREE.Vector3();
function fire(){const w=CW;ST.cd=1/w.rof;ST.pull=false;pl.ammo--;const mv=(pl.mode===2?.4:Math.min(1,Math.hypot(pl.vel.x,pl.vel.z)/5.6))*(pl.mode===1?.7:1)+(pl.ground?0:.6);
 const sp=(w.sp0+(1-ST.ads)*w.spH+mv*.02)*(1+ST.recX*6),o=[cam.position.x,cam.position.y,cam.position.z],tmp=[0,0];
 for(let k=0;k<w.pellets;k++){let ax=(Math.random()-.5)*sp,ay=(Math.random()-.5)*sp;if(w.pel){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*w.pel;ax+=Math.cos(a)*r;ay+=Math.sin(a)*r;}
  const d=new THREE.Vector3(ax,ay,-1).normalize().applyQuaternion(cam.quaternion),dd=[d.x,d.y,d.z];let best=MAP.ray(o,dd,150),n=MAP.rayN.slice();const he=castChars(o,dd,best,ME);{const tt=Math.min(best,he.t);quebraVidros(o,[o[0]+dd[0]*tt,o[1]+dd[1]*tt,o[2]+dd[2]*tt]);}if(k===0){const tt=Math.min(best,he.t);FE.set(o[0]+dd[0]*tt,o[1]+dd[1]*tt,o[2]+dd[2]*tt);}
  if(he.e){const v=HB.get(he.e)||{dm:0,head:false};v.dm+=w.dmg*(he.head?w.hm:1)*falloff(w,he.t,w.pellets>1);v.head=v.head||he.head;HB.set(he.e,v);}
  else if(best<150){const p=new THREE.Vector3(o[0]+dd[0]*best,o[1]+dd[1]*best,o[2]+dd[2]*best);decal(p,n);if(k<3)spark(p,n);}}
 for(const[e,v]of HB){if(RS.ph==='live'){applyHit(e,v.dm,v.head,cwi,myId());hitMark(v.head,false);}}HB.clear();
 gun.localToWorld(FM.copy(MUZ));pushT([myId(),r2(FM.x),r2(FM.y),r2(FM.z),r2(FE.x),r2(FE.y),r2(FE.z),cwi]);ME.shotT=now;
 const K=w.kick;ST.recZ+=K[0];ST.recX+=K[1]*(.85+Math.random()*.35);ST.recY+=(Math.random()-.5)*K[1]*.6;pl.pitch=clamp(pl.pitch+K[2]*(1-ST.ads*.25)*(.8+Math.random()*.45),-1.4,1.4);pl.yaw+=(Math.random()-.5)*K[3];
 ST.flash=.05;ST.shake=.6*w.shk;w.snd();if(w.act)ST.act=0;else ejectShell();if(w.slide)ST.slide=1;}
function startReload(){if(ST.reload<0&&ST.inspect<0&&ST.act<0&&ST.next<0&&pl.ammo<CW.magSize&&pl.res>0){ST.reload=0;ST.rc=-1;ST.rend=-1;nz(900,.06,.12,'bandpass');}}
function stepY(dt,can){const g=MAP.groundAt(pl.pos.x,pl.pos.z,pl.pos.y,.45);
 if(can&&keys.Space&&pl.ground){pl.vy=5.3;pl.ground=false;if(pl.mode===2){pl.mode=0;pl.chain=1;}const v=Math.hypot(pl.vel.x,pl.vel.z),mx=6.2;if(v>mx){pl.vel.x*=mx/v;pl.vel.z*=mx/v;}}   // pulo segura no máximo 6,2 m/s
 if(pl.ground&&pl.vy<=0&&pl.pos.y-g<=.5){pl.pos.y=g;pl.vy=0;}
 else{pl.vy-=17*dt;pl.pos.y+=pl.vy*dt;if(pl.pos.y<=g){pl.pos.y=g;pl.vy=0;pl.ground=true;}else pl.ground=false;}
 const hd=MAP.headAt(pl.pos.x,pl.pos.z,pl.pos.y,.32),hh=pl.h+.05;if(pl.pos.y+hh>hd){pl.pos.y=Math.max(g,hd-hh);if(pl.vy>0)pl.vy=0;}
 if(pl.pos.y<-30)spawn(pl.team);
 const tgt=pl.pos.y+1.62-.56*pl.crS-.8*pl.slS;pl.eye=tgt>pl.eye?lerp(pl.eye,tgt,1-Math.exp(-dt*16)):tgt;if(Math.abs(pl.eye-tgt)>.6)pl.eye=tgt;}
function updatePlayer(dt){const can=started&&!paused&&me.alive&&RS.ph!=='pre'&&!chatOpen;let ix=0,iz=0;if(can){if(keys.KeyW)iz++;if(keys.KeyS)iz--;if(keys.KeyD)ix++;if(keys.KeyA)ix--;}
 const sprint=false,sh=can&&(keys.ShiftLeft||keys.ShiftRight),sy=Math.sin(pl.yaw),cy=Math.cos(pl.yaw);let wx=-sy*iz+cy*ix,wz=-cy*iz-sy*ix;const l=Math.hypot(wx,wz);if(l){wx/=l;wz/=l;}
 const hs=Math.hypot(pl.vel.x,pl.vel.z),wasG=pl.ground;pl.slideCd-=dt;
 const canStand=()=>MAP.headAt(pl.pos.x,pl.pos.z,pl.pos.y,.32)>=pl.pos.y+1.8;
 const startSlide=()=>{let dx=pl.vel.x,dz=pl.vel.z;if(hs<.5){dx=l?wx:-sy;dz=l?wz:-cy;}const L=Math.hypot(dx,dz)||1,v=pl.chain?Math.min(hs,6.2):Math.min(9,Math.max(hs,4.5)+3.4);   // deslizar depois de pulo não acelera (sem pulo de velocidade)
  pl.vel.x=dx/L*v;pl.vel.z=dz/L*v;pl.mode=2;pl.slideT=.8;pl.slideCd=1.1;pl.chain=0;ST.shake=Math.max(ST.shake,.5);try{nz(500,.42,.16,'lowpass');}catch(e){}};
 if(pl.mode!==2&&pl.ground&&sh&&hs>3.4&&pl.slideCd<=0&&(!pl.shPrev||pl.chain))startSlide();
 if(pl.mode===2){pl.slideT-=dt;if(!sh||pl.slideT<=0||hs<2.2){pl.mode=sh?1:(canStand()?0:1);}}
 else if(pl.ground){if(sh)pl.mode=1;else if(pl.mode===1&&canStand())pl.mode=0;}
 pl.shPrev=sh;if(pl.ground&&pl.mode!==2&&!sh)pl.chain=0;
 const spd=(pl.mode===1?2.6:ST.ads>.5?3:5.6)*CW.mob;
 if(pl.mode===2&&pl.ground){const f=Math.exp(-dt*1.5);pl.vel.x=pl.vel.x*f+wx*dt*2.2;pl.vel.z=pl.vel.z*f+wz*dt*2.2;}
 else if(pl.ground){const k=Math.min(1,dt*10);pl.vel.x+=(wx*spd-pl.vel.x)*k;pl.vel.z+=(wz*spd-pl.vel.z)*k;}
 else{const cap=Math.max(Math.min(hs,7),spd);pl.vel.x+=wx*dt*12;pl.vel.z+=wz*dt*12;const n=Math.hypot(pl.vel.x,pl.vel.z);if(n>cap){pl.vel.x*=cap/n;pl.vel.z*=cap/n;}}
 pl.h=pl.mode===2?.95:pl.mode===1?1.2:1.75;
 pl.pos.x+=pl.vel.x*dt;pl.pos.z+=pl.vel.z*dt;MAP.collide(pl.pos,.32,pl.h,.45);
 stepY(dt,can);if(!wasG&&pl.ground&&sh&&pl.mode!==2&&Math.hypot(pl.vel.x,pl.vel.z)>4.2&&pl.slideCd<=0)startSlide();
 pl.crS+=((pl.mode===1?1:0)-pl.crS)*Math.min(1,dt*12);pl.slS+=((pl.mode===2?1:0)-pl.slS)*Math.min(1,dt*12);
 ST.sprint=clamp(ST.sprint+(sprint?dt:-dt)*5,0,1);const wantAds=can&&mouseR&&!CW.melee&&!sprint&&ST.reload<0&&ST.inspect<0&&ST.next<0;ST.ads=clamp(ST.ads+(wantAds?dt:-dt)/CW.adsT,0,1);
 ST.cd-=dt;
 if(ST.reload>=0&&CW.rtype==='shell'&&mouseL&&pl.ammo>0&&ST.reload>.3){ST.reload=-1;ST.cd=Math.max(ST.cd,.12);}
 if(CW.melee)meleeTick(dt,can);
 else if(can&&mouseL&&ST.cd<=0&&ST.sprint<.2&&ST.reload<0&&ST.act<0&&ST.draw>=1&&ST.next<0&&(CW.auto||ST.pull)){if(ST.inspect>=0)ST.inspect=-1;if(pl.ammo>0)fire();else{mouseL=false;ST.pull=false;click();startReload();}}
 if(ST.act>=0){const a0=ST.act;ST.act+=dt;const ej=CW.act==='pump'?.24:.45;if(a0<ej&&ST.act>=ej){ejectShell();nz(CW.act==='pump'?600:1100,.07,.2,'bandpass');}if(CW.act==='bolt'&&a0<.12&&ST.act>=.12)nz(1500,.04,.12,'bandpass');if(ST.act>=CW.actDur)ST.act=-1;}
 if(ST.reload>=0){const r0=ST.reload;ST.reload+=dt;
  if(CW.rtype==='shell'){const c=Math.floor((ST.reload-.35)/.5);if(ST.reload>.35&&c>ST.rc&&ST.rend<0){ST.rc=c;if(c>0&&pl.ammo<CW.magSize&&pl.res>0){pl.ammo++;pl.res--;nz(800,.05,.18,'bandpass');}}
   if(ST.rend<0&&ST.reload>.35&&(pl.ammo>=CW.magSize||pl.res<=0))ST.rend=ST.reload;if(ST.rend>=0&&ST.reload>ST.rend+.35)ST.reload=-1;}
  else{const k=CW.rdur/RDUR;if(r0<1.28*k&&ST.reload>=1.28*k)nz(1400,.05,.15,'bandpass');if(r0<1.55*k&&ST.reload>=1.55*k)nz(700,.08,.2);if(ST.reload>=CW.rdur){const t=Math.min(CW.magSize-pl.ammo,pl.res);pl.ammo+=t;pl.res-=t;ST.reload=-1;}}}
 if(ST.inspect>=0){ST.inspect+=dt;if(ST.inspect>=IDUR)ST.inspect=-1;}
 if(ST.next>=0){ST.draw=Math.max(0,ST.draw-dt/.2);if(ST.draw<=0){equip(ST.next);ST.next=-1;}}else ST.draw=Math.min(1,ST.draw+dt/.5);
 const sp=Math.hypot(pl.vel.x,pl.vel.z);ST.bob+=dt*sp*1.55;ST.shake=Math.max(0,ST.shake-dt*6);
 cam.position.set(pl.pos.x,pl.eye+Math.sin(ST.bob*2)*.012*Math.min(1,sp/4)*(pl.ground?1:0),pl.pos.z);cam.rotation.set(pl.pitch+(Math.random()-.5)*ST.shake*.004,pl.yaw,-.07*pl.slS);
 const fov=LUN.on?74/lunZoom():74/(1+CW.zoom*ease(ST.ads))+ST.sprint*4+pl.slS*6;if(Math.abs(cam.fov-fov)>.02){cam.fov=fov;cam.updateProjectionMatrix();}}
function updateGun(dt){const a=ease(ST.ads),sp=Math.min(1,Math.hypot(pl.vel.x,pl.vel.z)/4.2),b=ST.bob,dk=Math.exp(-dt*14),dk2=Math.exp(-dt*9);
 ST.recZ*=dk;ST.recX*=dk2;ST.recY*=dk2;ST.swX*=Math.exp(-dt*10);ST.swY*=Math.exp(-dt*10);
 const bobK=(1-a*.85)*sp,idle=(1-a)*(1-sp);
 rig.position.copy(HIP).lerp(ADSP,a);rig.position.x+=Math.cos(b)*.011*bobK+ST.swX*.012+Math.sin(now*1.1)*.0015*idle;rig.position.y+=-Math.abs(Math.sin(b))*.012*bobK+ST.swY*.01+Math.sin(now*1.6)*.0015*idle-(1-ease(ST.draw))*.25;rig.position.z+=ST.recZ;
 let rx=ST.recX*(1-a*.5)+ST.swY*.06,ry=ST.recY+ST.swX*.08+Math.sin(b)*.012*bobK+.045*(1-a),rz=Math.cos(b)*.015*bobK;
 {const q=pl.slS;rig.position.y-=.035*q;rig.position.x-=.02*q;}const s=ST.sprint;rig.position.x+=.03*s;rig.position.y-=.05*s;rig.position.z+=.03*s;rx-=.24*s;ry+=.5*s;rz+=.22*s;rz+=.16*pl.slS;
 mag.visible=true;mag.position.set(0,0,0);mag.rotation.set(0,0,0);LH.root.position.copy(L0P);LH.root.quaternion.copy(L0Q);RH_.root.position.copy(CW.rp);RH_.root.quaternion.copy(CW.rq);
 if(ST.reload>=0&&CW.rtype==='mag'){const t=ST.reload*RDUR/CW.rdur,tilt=seg(t,0,.3)*(1-seg(t,1.8,2.3));rz+=.42*tilt;rx+=.12*tilt-.06*Math.sin(Math.PI*seg(t,1.5,1.65));rig.position.x-=.03*tilt;rig.position.y+=.02*tilt;
  const out=seg(t,.3,.55),grab=seg(t,.25,.5),down=seg(t,.55,.85),up=seg(t,.85,1.25),ins=seg(t,1.25,1.5),back=seg(t,1.62,1.95);
  const hp=L0P.clone().lerp(LGRAB,grab).lerp(LDOWN,down).lerp(LGRAB,up).lerp(L0P,back);LH.root.position.copy(hp);LH.root.quaternion.copy(L0Q).slerp(QPALM,Math.min(grab,1-back));
  if(t<.55){mag.position.y=-.32*out*out;mag.rotation.x=-.35*out;}else if(t<.85){mag.visible=false;}else if(t<1.25){mag.position.set(-.02*(1-up),-.06-.3*(1-up),.02*(1-up));mag.rotation.x=-.25*(1-up);}else{mag.position.y=-.06*(1-ins);}}
 if(ST.reload>=0&&CW.rtype==='shell'){const t=ST.reload,tin=seg(t,0,.3)*(ST.rend>=0?1-seg(t,ST.rend,ST.rend+.3):1);rz+=.32*tin;rx+=.08*tin;rig.position.y+=.025*tin;rig.position.x-=.02*tin;
  if(t>.35&&ST.rend<0){const f=((t-.35)%.5)/.5,dn=seg(f,0,.35)*(1-seg(f,.35,.75)),inn=seg(f,.45,.8)*(1-seg(f,.85,1));LH.root.position.copy(L0P).lerp(LDOWN,dn).lerp(LGRAB,inn);LH.root.quaternion.copy(L0Q).slerp(QPALM,Math.max(dn,inn));}}
 if(CW.pump){const p=ST.act>=0?Math.sin(Math.PI*clamp(ST.act/(CW.actDur*.85),0,1)):0;CW.pump.position.z=.075*p;LH.root.position.z+=.075*p;rx+=.03*p;}
 if(CW.bolt){let l=0,bk=0,hw=0;if(ST.act>=0){const t=ST.act;hw=seg(t,0,.16)*(1-seg(t,.85,1.02));l=seg(t,.14,.26)*(1-seg(t,.7,.82));bk=seg(t,.28,.46)*(1-seg(t,.5,.68));rz-=.12*hw;rx+=.04*hw;}
  CW.bolt.rotation.z=l*1.15;CW.bolt.position.z=.065*bk;if(hw>0){const c=Math.cos(l*1.15),sn=Math.sin(l*1.15);TV.set(.05*c+.002*sn,BORE+.05*sn-.002*c,.078+.065*bk).add(KNOFF);TV.sub(TV3.copy(KP).applyQuaternion(QBOLT));RH_.root.position.lerp(TV,hw);RH_.root.quaternion.slerp(QBOLT,hw);}}
 if(CW.slide){ST.slide=Math.max(0,ST.slide-dt*16);const lock=pl.ammo===0&&!(ST.reload>=0&&ST.reload*RDUR/CW.rdur>1.5);CW.slide.position.z=lock?.026:ST.slide>0?.026*Math.sin(Math.PI*(1-ST.slide)):0;}
 if(ST.inspect>=0&&!CW.melee){const t=ST.inspect,p1=seg(t,0,.7)*(1-seg(t,1.5,2.1)),p2=seg(t,1.5,2.1)*(1-seg(t,2.7,3.4));ry+=1.05*p1-.25*p2;rz+=.55*p1-.42*p2;rx+=.1*p1+.2*p2;rig.position.x+=-.06*p1-.02*p2;rig.position.y+=.04*p1+.03*p2;rig.position.z+=.03*p1;}
 if(CW.melee){const k=meleeAnim();rig.position.x+=k[0];rig.position.y+=k[1];rig.position.z+=k[2];rx+=k[3];ry+=k[4];rz+=k[5];}
 rig.rotation.set(rx,ry,rz);
 flashS.visible=ST.flash>0;if(ST.flash>0){flashS.material.rotation=Math.random()*6.3;flashS.scale.setScalar(CW.flash*(1+Math.random()*.55));}
 const fl=ST.flash>0?3:0;vFlash.intensity=fl;flashW.intensity=fl*1.2;ST.flash-=dt;
 if(fl){gun.localToWorld(TV.copy(MUZ));vFlash.position.copy(TV);flashW.position.copy(TV);}
 if(reticle)reticle.visible=ST.ads>.6;}
