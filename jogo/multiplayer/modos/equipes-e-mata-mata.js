/* Rodadas, equipes (eliminação) e mata-mata
   Arquivo: jogo/multiplayer/modos/equipes-e-mata-mata.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- rodadas (o anfitrião decide; os outros seguem) ---------- */
function aliveIn(team){let n=0;if(ME.alive&&pl.team===team)n++;for(const e of ents.values())if(e.pl&&e.team===team&&e.alive&&e.rd===RS.rd)n++;for(const b of bots.values())if(b.team===team&&b.alive)n++;return n;}
/* ---------- modos: equipes (eliminação), mata-mata e rouba-bandeira ---------- */
function allPlayers(){const L=[];if(me.joined)L.push(ME);for(const e of ents.values())if(e.pl)L.push(e);for(const b of bots.values())L.push(b);return L;}
const kOf=c=>c.isMe?me.k:acKills(c);   // abates dos outros: contados pelas mortes anunciadas (anti-trapaça)
function memberCount(T){let n=humans(T);for(const b of bots.values())if(b.team===T)n++;return n;}
function pickBotW(seed){const ok=BOTW.filter(wOK);if(ok.length)return ok[Math.abs(seed)%ok.length];const any=WEAP.slice(0,NGUN).map((w,i)=>i).filter(wOK);return any.length?any[Math.abs(seed)%any.length]:5;}
function fillBots(){if(CFG.m==='d'){for(const b of[...bots.values()])if(b.team!=='D'){dropAv(b.av);bots.delete(b.id);}
  const need=CFG.b?Math.max(0,CFG.mx-humans('D')):0,mine=[...bots.values()].sort((a,b)=>+a.id.slice(2)-+b.id.slice(2));
  for(let i=need;i<mine.length;i++){dropAv(mine[i].av);bots.delete(mine[i].id);}
  for(let i=0;i<need;i++){const id='bD'+i;if(!bots.has(id)){const b=newChar(id,true,'D');b.name=botName(id);bots.set(id,b);}}return;}
 for(const b of[...bots.values()])if(b.team==='D'){dropAv(b.av);bots.delete(b.id);}
 for(const T of['A','B']){const need=CFG.b?Math.max(0,teamCap()-humans(T)):0;const mine=[...bots.values()].filter(b=>b.team===T).sort((a,b)=>a.id<b.id?-1:1);
  for(let i=need;i<mine.length;i++){dropAv(mine[i].av);bots.delete(mine[i].id);}
  for(let i=0;i<need;i++){const id='b'+T+i;if(!bots.has(id)){const b=newChar(id,true,T);b.name=botName(id);bots.set(id,b);}}}}
/* pontos de nascer do mata-mata: espalhados pelo mapa; escolhe o mais longe dos inimigos vivos */
const DMSP=[];for(const r of['P','W','E','G','N','S','P','W','E','N','S','G','P','E','W','S'])for(let k=0;k<2;k++){const c=regionCell(r);if(c>=0)DMSP.push({x:nX(c),y:NAV.Y[c],z:nZ(c)});}
function dmSpot(self){let best=null,bs=-1;for(const p of DMSP){let md=1e9;for(const c of allPlayers()){if(c===self||!c.alive)continue;md=Math.min(md,Math.hypot(c.pos.x-p.x,c.pos.z-p.z));}const sc=md+Math.random()*8;if(sc>bs){bs=sc;best=p;}}
 const p=best||DMSP[0]||{x:0,y:.15,z:-8};return{x:p.x,y:p.y,z:p.z,yaw:Math.atan2(p.x,p.z)};}
function teamSpot(T,slot){const s=MAP.spawns[T][((slot%5)+5)%5];return{x:s.x,y:s.y,z:s.z,yaw:s.yaw};}
function placeBot(b,s,i){b.pos.set(s.x,s.y,s.z);b.tgt.copy(b.pos);b.vel.set(0,0,0);b.vy=0;b.yaw=b.tyaw=s.yaw;b.pitch=0;b.hp=100;b.alive=true;b.dieT=0;
 b.w=pickBotW(i*3+RS.rd+(b.team==='B'?5:0));b.ammo=WEAP[b.w].magSize;b.cd=0;b.T=null;b.see=false;b.path=null;b.route=[];b.goal=null;b.alert=null;b.lookYaw=null;b.stuck=0;b.slT=0;b.cr=0;b.ctfT=0;}
function startRound(rd){RS.rd=rd;acNovaRodada();RS.ph='pre';RS.end=performance.now()+(CFG.m==='t'?PRE_MS:3000);RS.win='';RS.mo=0;fillBots();resetFlags();
 if(CFG.m==='d'){[...bots.values()].forEach((b,i)=>placeBot(b,dmSpot(b),i));}
 else for(const T of['A','B']){const h=humans(T);[...bots.values()].filter(b=>b.team===T).sort((a,b)=>a.id<b.id?-1:1).forEach((b,i)=>placeBot(b,teamSpot(T,h+i),i));}
 onNewRound();}
function ready(){if(CFG.m==='d')return allPlayers().length>=2;if(CFG.m==='t')return memberCount('A')>0&&memberCount('B')>0;return allPlayers().length>=1;}
function hostTick(){const t=performance.now(),anyone=me.joined||[...ents.values()].some(e=>e.pl);
 if(RS.ph==='wait'){if(anyone){fillBots();if(HCMD.go&&ready())startRound(RS.rd+1);}return;}
 if(!anyone){RS.ph='wait';return;}
 if(RS.ph==='pre'&&t>=RS.end){RS.ph='live';RS.end=t+(CFG.m==='t'?LIVE_MS:CFG.m==='d'?DM_MS:CTF_MS);}
 else if(RS.ph==='live'){
  if(CFG.m==='t'){if(!ready()){RS.ph='wait';return;}const a=aliveIn('A'),b=aliveIn('B');if(a===0||b===0||t>=RS.end){const w=a>b?'A':b>a?'B':'';if(w)RS['s'+w]++;RS.win=w;RS.mo=RS.sA>=WIN_R||RS.sB>=WIN_R?1:0;RS.ph='end';RS.end=t+(RS.mo?MEND_MS:END_MS);}}
  else if(CFG.m==='d'){let best=null,bk=-1;for(const c of allPlayers()){const k=kOf(c);if(k>bk){bk=k;best=c;}}if(bk>=KILL_LIM||t>=RS.end){RS.win=best?best.id:'';RS.mo=1;RS.ph='end';RS.end=t+MEND_MS;}}
  else{flagTick();if(RS.sA>=CAP_LIM||RS.sB>=CAP_LIM||t>=RS.end){RS.win=RS.sA>RS.sB?'A':RS.sB>RS.sA?'B':'';RS.mo=1;RS.ph='end';RS.end=t+MEND_MS;}}}
 else if(RS.ph==='end'&&t>=RS.end){if(RS.mo){RS.sA=RS.sB=0;RS.mt++;acNovaPartida();me.k=me.d=0;for(const b of bots.values())b.k=b.d=0;HCMD.go=false;RS.ph='wait';return;}startRound(RS.rd+1);}}   // partida acabou: volta a esperar o anfitrião
/* anfitrião: INICIAR e FINALIZAR (menu do Esc). Finalizar antes da hora não dá vencedor nem moedas. */
const HCMD={go:false};
function hostIniciar(){if(!amHost())return;if(RS.ph!=='wait'){toast('A partida já está rolando.');return;}fillBots();if(!ready()){toast(CFG.m==='t'?'Precisa de gente nas duas equipes (ou ligue os bots ao criar a sala).':'Precisa de pelo menos mais 1 jogador (ou bots).');return;}HCMD.go=true;startRound(RS.rd+1);toast('Partida iniciada!');}
function hostFinalizar(){if(!amHost()||RS.ph==='wait'||RS.ph==='end')return;RS.win='';RS.mo=1;RS.ph='end';RS.end=performance.now()+4000;toast('Partida finalizada pelo anfitrião.');}
$('hStart').addEventListener('click',hostIniciar);$('hEnd').addEventListener('click',hostFinalizar);
setInterval(()=>{const h=amHost()&&me.joined,box=$('hostCtl');box.hidden=!h;$('hStart').hidden=RS.ph!=='wait';$('hEnd').hidden=RS.ph==='wait'||RS.ph==='end';
 setText($('hostTx'),!me.joined?'':h?'Você é o anfitrião: inicie ou finalize a partida aqui.':RS.ph==='wait'?'Esperando o anfitrião ('+nameOf(HOST)+') iniciar a partida.':'');},400);
/* renascer (mata-mata e rouba-bandeira) */
function respawnTick(){if(CFG.m==='t'||RS.ph!=='live')return;const R=CFG.m==='d'?RESP_D:RESP_F;let i=0;
 for(const b of bots.values()){i++;if(!b.alive&&b.dieT&&now-b.dieT>R){placeBot(b,CFG.m==='d'?dmSpot(b):teamSpot(b.team,(Math.random()*5)|0),i);}}}
function refill(){for(const w of WEAP){w.ammo=w.magSize;w.res=w.res0;}pl.ammo=CW.magSize;pl.res=CW.res0;ST.reload=-1;}
function spawnMe(){const s=CFG.m==='d'?dmSpot(ME):CFG.m==='f'&&RS.ph==='live'?teamSpot(pl.team,(Math.random()*5)|0):teamSpot(pl.team,slotOf(myId(),pl.team));
 pl.pos.set(s.x,s.y,s.z);pl.vel.set(0,0,0);pl.vy=0;pl.yaw=s.yaw;pl.base=s.yaw;pl.pitch=0;pl.eye=s.y+1.62;pl.mode=0;pl.crS=pl.slS=0;
 me.hp=100;me.alive=true;me.rd=RS.rd;me.killer='';vig=0;dirT=0;if(!wOK(cwi))equip(firstOK());refill();}
let lastRound=0;
function onNewRound(){if(RS.rd===lastRound)return;lastRound=RS.rd;vidrosNovaRodada();if(!amHost())acNovaRodada();if(me.joined&&pl.team)spawnMe();
 for(const e of ents.values()){e.dieT=0;}}
function meRespawn(){if(CFG.m==='t'||!me.joined||me.alive||RS.ph!=='live')return;if(now-me.deathT>(CFG.m==='d'?RESP_D:RESP_F))spawnMe();}
