/* Envio e recebimento do estado de cada jogador na sala
   Arquivo: jogo/multiplayer/rede/sala-em-tempo-real.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- rede: sala em tempo real ---------- */
const evT=[],evE=[];
function pushT(a){evT.push([++seq,...a]);if(evT.length>10)evT.shift();}
function pushE(a){evE.push([++seq,...a]);if(evE.length>16)evE.shift();}
const maxSeq=pr=>{let m=-1;for(const t of arr(pr.t).concat(arr(pr.e)))if(Array.isArray(t))m=Math.max(m,num(t[0],-1));return m;};
function hostId(){let h=cfgOk?myId():null;for(const e of ents.values())if(e.cfgOk&&(h===null||e.id<h))h=e.id;return h===null?myId():h;}
function humanCount(){let n=me.joined?1:0;for(const e of ents.values())if(e.pl)n++;return n;}
let HOST=null;const amHost=()=>HOST===myId();
function humans(team){let n=me.joined&&pl.team===team?1:0;for(const e of ents.values())if(e.pl&&e.team===team)n++;return n;}
function slotOf(id,team){const ids=[];if(me.joined&&pl.team===team)ids.push(myId());for(const e of ents.values())if(e.pl&&e.team===team)ids.push(e.id);ids.sort();const i=ids.indexOf(id);return i<0?0:i;}
function syncPeers(){if(!room)return;let list;try{list=room.peers();}catch(e){return;}if(list===lastList)return;lastList=list;const seen=new Set();let changed=false;
 for(const p of list){if(p.sameTab){myPeer=p.peer;continue;}if(p.kind&&p.kind!=='viewer')continue;const pr=p.presence;if(!pr||pr.g!==2)continue;seen.add(p.peer);let e=ents.get(p.peer);
  const tm=pr.tm==='A'||pr.tm==='B'||pr.tm==='D'?pr.tm:'';
  if(!e){e=newChar(p.peer,false,tm||'A');e.team=tm;ents.set(p.peer,e);e.lastSeq=maxSeq(pr);changed=true;}
  if(pr!==e.lastPr){e.lastPr=pr;applyRemote(e,pr);}}
 for(const[id,e]of ents)if(!seen.has(id)){dropAv(e.av);ents.delete(id);changed=true;}
 if(changed)updateNet();}
function applyRemote(e,pr){const n=clean(pr.n,14)||'Jogador';if(n!==e.name){e.name=n;updateNet();}
 const tm=pr.tm==='A'||pr.tm==='B'||pr.tm==='D'?pr.tm:'';if(tm&&tm!==e.team){dropAv(e.av);e.av=makeAvatar(tm);}e.cfgOk=Array.isArray(pr.cf);if(e.cfgOk&&(!cfgOk||e.id===HOST))adoptCfg(pr.cf);e.team=tm;e.pl=pr.pl?1:0;e.rd=num(pr.rd,0)|0;
 const p=arr(pr.p);e.tgt.set(clamp(num(p[0],0),-60,60),clamp(num(p[1],0),-8,30),clamp(num(p[2],0),-60,60));const a=arr(pr.a);e.tyaw=num(a[0],0);e.pitch=clamp(num(a[1],0),-1.5,1.5);
 const was=e.alive,al=!!pr.al&&!!e.pl;acVida(e,al,!!e.prAl);e.prAl=al;e.alive=al&&!ATQ.fd.has(e.id);e.hp=clamp(num(pr.hp,100),0,100);{const nw=clamp(num(pr.w,5)|0,0,WEAP.length-1);if(nw!==e.w){e.wPrev=e.w;e.wT=now;}e.w=nw;}e.k=Math.max(0,num(pr.k,0)|0);e.d=Math.max(0,num(pr.d,0)|0);e.cr=clamp(num(pr.cr,0)|0,0,2);
 if(e.alive&&!was){e.pos.copy(e.tgt);e.yaw=e.tyaw;e.dieT=0;}if(!e.alive&&was&&!e.dieT)e.dieT=now;
 if(e.id===HOST&&Array.isArray(pr.H))applyHost(pr);
 const list=[];for(const t of arr(pr.t))if(Array.isArray(t)&&num(t[0],-1)>e.lastSeq)list.push([t[0],0,t]);for(const t of arr(pr.e))if(Array.isArray(t)&&num(t[0],-1)>e.lastSeq)list.push([t[0],1,t]);
 list.sort((x,y)=>x[0]-y[0]);for(const[s,kind,t]of list){e.lastSeq=Math.max(e.lastSeq,s);try{if(kind===0)remoteShot(e,t);else remoteEvent(e,t);}catch(er){console.error(er);}}}
function remoteShot(src,t){const sh=String(t[1]||''),o=[num(t[2],0),num(t[3],0),num(t[4],0)],e=[num(t[5],0),num(t[6],0),num(t[7],0)];if(sh===myId())return;shotFx(o,e,clamp(num(t[8],5)|0,0,WEAP.length-1),sh);}
function remoteEvent(src,t){const ty=t[1];
 if(ty==='h'){const tg=t[2],dmg=clamp(num(t[3],0),0,400),head=!!t[4],w=clamp(num(t[5],5)|0,0,WEAP.length-1),sh=String(t[6]||src.id);
  if(tg!==myId()&&!amHost())return;if(!acHit(src,tg,dmg,w,sh,tg!==myId()&&!bots.has(tg)))return;acDano(tg,dmg);   // anti-trapaça: só vale acerto possível
  if(tg===myId())hurt(dmg,sh,head,w);else if(amHost()){const b=bots.get(tg);if(b)botDamage(b,dmg,head,w,sh);}}
 else if(ty==='x'){const vit=String(t[3]||'');if(acMorteOk(src,vit))onKill(String(t[2]||''),vit,clamp(num(t[4],5)|0,0,WEAP.length-1),!!t[5]);}
 else if(ty==='m'){const m=clean(t[2],90);if(m)chatLine(src.name,src.team,m);}
 else if(ty==='f'){const T=t[3]==='B'?'B':'A';if(typeof t[2]==='string'&&t[2].length===1&&'pdcr'.includes(t[2]))onFlagEv(t[2],T,String(t[4]||''));}}
function applyHost(pr){const H=pr.H,rd=num(H[0],0)|0,ph=PH[num(H[1],0)|0]||'wait',ms=num(H[2],0);RS.sA=num(H[3],0)|0;RS.sB=num(H[4],0)|0;const mt=num(H[5],0)|0;RS.win=clean(H[6],48);RS.mo=H[7]?1:0;if(Array.isArray(H[8]))readFlags(H[8]);
 if(mt!==RS.mt){RS.mt=mt;me.k=me.d=0;acNovaPartida();}acLerFd(H[9]);
 const t=performance.now();if(rd!==RS.rd||ph!==RS.ph||Math.abs(RS.end-(t+ms))>700)RS.end=t+ms;
 if(rd!==RS.rd){RS.rd=rd;RS.ph=ph;onNewRound();}else RS.ph=ph;
 const B=arr(pr.B),seen=new Set();
 for(const r of B){if(!Array.isArray(r))continue;const id=String(r[0]),tm=r[1]==='B'?'B':r[1]==='D'?'D':'A';seen.add(id);let b=bots.get(id);if(!b){b=newChar(id,true,tm);b.name=botName(id);bots.set(id,b);b.pos.set(num(r[2],0),num(r[3],0),num(r[4],0));}
  b.tgt.set(num(r[2],0),num(r[3],0),num(r[4],0));b.tyaw=num(r[5],0);b.pitch=num(r[6],0);b.hp=num(r[7],100);const al=!!r[8];if(al&&!b.alive){b.pos.copy(b.tgt);b.yaw=b.tyaw;b.dieT=0;}if(!al&&b.alive)b.dieT=now;b.alive=al;b.w=clamp(num(r[9],5)|0,0,WEAP.length-1);b.k=num(r[10],0)|0;b.d=num(r[11],0)|0;b.cr=clamp(num(r[12],0)|0,0,2);}
 for(const[id,b]of bots)if(!seen.has(id)){dropAv(b.av);bots.delete(id);}}
const botName=id=>'Bot '+BOTN[((id[1]==='B'?5:0)+(+id.slice(2)||0))%BOTN.length];
function publish(){if(!room||now-lastPub<.05)return;lastPub=now;
 const pr={g:2,n:me.name,tm:pl.team,pl:me.joined?1:0,rd:me.rd,p:[r2(pl.pos.x),r2(pl.pos.y),r2(pl.pos.z)],a:[r2(pl.yaw),r2(pl.pitch)],al:me.alive?1:0,hp:Math.max(0,Math.ceil(me.hp)),w:cwi,k:me.k,d:me.d,cr:me.alive?pl.mode:0,t:evT.slice(),e:evE.slice()};if(cfgOk)pr.cf=[CFG.m,CFG.mx,CFG.w,CFG.b,CFG.n];
 if(amHost()){pr.H=[RS.rd,PH.indexOf(RS.ph),Math.max(0,Math.round(RS.end-performance.now())),RS.sA,RS.sB,RS.mt,RS.win,RS.mo,CFG.m==='f'?flagArr():0,acFdArr()];pr.B=[...bots.values()].map(b=>[b.id,b.team,r2(b.pos.x),r2(b.pos.y),r2(b.pos.z),r2(b.yaw),r2(b.pitch),Math.max(0,Math.ceil(b.hp)),b.alive?1:0,b.w,b.k,b.d,b.cr|0]);}
 let j=JSON.stringify(pr);while(ENC.encode(j).length>3600&&(pr.t.length||pr.e.length)){if(pr.t.length)pr.t.shift();else pr.e.shift();j=JSON.stringify(pr);}
 if(j===lastJson&&now-lastForce<2)return;lastJson=j;lastForce=now;room.presence(pr).catch(()=>{});}
