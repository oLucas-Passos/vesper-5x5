/* Acerto, dano, abates
   Arquivo: jogo/multiplayer/combate.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- combate ---------- */
function falloff(w,t,pel){const k=(t-w.f0)/Math.max(1,w.f1-w.f0);return pel?clamp(1-k,.2,1):clamp(1-k*.5,.5,1);}
function applyHit(e,dmg,head,w,shooter){if(RS.ph!=='live'||dmg<=0)return;
 if(e.isMe)hurt(dmg,shooter,head,w);
 else if(e.isBot){if(amHost())botDamage(e,dmg,head,w,shooter);else pushE(['h',e.id,Math.round(dmg),head?1:0,w,shooter]);}
 else{pushE(['h',e.id,Math.round(dmg),head?1:0,w,shooter]);acDano(e.id,dmg);}}   // anfitrião soma o dano que cada jogador levou (anti-trapaça)
let vig=0,dirT=0,dirSrc=null,hitT=0,hitK=false;
function hitMark(head,kill){const el=$('hit');el.style.setProperty('--hc',head?'#ff3b30':'#fff');el.style.transform='translate(-50%,-50%) scale('+(kill?1.5:1)+')';hitT=kill?.35:.14;hitK=kill;tone(head?1900:1250,.05,.12,'square');}
function hurt(dmg,src,head,w){if(!me.alive||RS.ph!=='live')return;me.hp-=dmg;me.lastHurt=now;vig=Math.min(.9,vig+.3+dmg/150);ST.shake=Math.min(2,ST.shake+.6+dmg/60);
 const c=charById(src);if(c){dirSrc={x:c.pos.x,z:c.pos.z};dirT=1;}tone(170,.15,.2,'sawtooth');if(me.hp<=0)die(src,w,head);}
function die(src,w,head){me.alive=false;me.hp=0;me.d++;me.deathT=now;me.killer=src;mouseL=mouseR=false;ST.ads=0;me.spec=0;pushE(['x',src,myId(),w,head?1:0]);onKill(src,myId(),w,head);}
function botDamage(b,dmg,head,w,shooter){if(!b.alive)return;b.hp-=dmg;const c=charById(shooter);if(c)b.alert={x:c.pos.x,z:c.pos.z,t:now};
 if(b.hp<=0){b.hp=0;b.alive=false;b.dieT=now;b.d++;pushE(['x',shooter,b.id,w,head?1:0]);onKill(shooter,b.id,w,head);}}
function onKill(killer,victim,w,head){acAbate(killer,victim);const kn=nameOf(killer),vn=nameOf(victim);feed(kn,teamOf(killer),vn,teamOf(victim),w,head,killer===myId()||victim===myId());
 if(killer===myId()&&victim!==myId()){me.k++;hitMark(head,true);toast('Você eliminou '+vn+(head?' · na cabeça':''));setTimeout(()=>tone(1050,.12,.18,'square'),80);}
 if(amHost()){const kb=bots.get(killer);if(kb&&killer!==victim)kb.k++;}
 const v=ents.get(victim)||(!amHost()&&bots.get(victim));if(v&&v.alive){v.alive=false;v.dieT=now;}}
function feed(kn,kt,vn,vt,w,head,mine){const el=$('feed'),li=document.createElement('div'),a=document.createElement('b'),s=document.createElement('span'),v=document.createElement('b');
 a.textContent=kn;a.style.color=TCOL[kt]||'#fff';v.textContent=vn;v.style.color=TCOL[vt]||'#fff';s.textContent=(WEAP[w]?WEAP[w].name:'')+(head?' · cabeça':'');li.append(a,s,v);if(mine)li.className='mine';
 el.prepend(li);while(el.children.length>5)el.lastChild.remove();setTimeout(()=>li.remove(),7000);}
