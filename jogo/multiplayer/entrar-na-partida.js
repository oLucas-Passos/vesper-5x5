/* Escolher equipe e entrar na partida
   Arquivo: jogo/multiplayer/entrar-na-partida.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- entrada na partida (dentro da sala) ---------- */
function joinTeam(T){const n=clean($('nick').value,14);if(n){me.name=n;store.set('nick',n);}else $('nick').value=me.name;
 if(!inRoom)return false;if(CFG.m==='d')T='D';
 if(me.joined&&pl.team===T)return true;
 if(!me.joined&&humanCount()>=CFG.mx){toast('A sala '+CFG.n+' está cheia ('+CFG.mx+' jogadores)');return false;}
 if(T!=='D'&&humans(T)>=teamCap()){toast('A equipe '+TNAME[T]+' está cheia');return false;}
 const was=me.joined&&me.alive;if(was){me.alive=false;me.d++;pushE(['x',myId(),myId(),cwi,0]);onKill(myId(),myId(),cwi,false);}
 pl.team=T;me.joined=true;me.alive=false;me.deathT=-99;const el=$('team');el.textContent=T==='D'?'MATA-MATA':'EQUIPE '+TNAME[T];el.style.setProperty('--tc',T==='A'?'#2a5cc4':T==='B'?'#c41e24':'#b07a12');
 HOST=hostId();if(CFG.m==='t'){if(RS.ph==='wait'||(RS.ph==='pre'&&RS.rd))spawnMe();}else if(RS.ph!=='live')spawnMe();
 for(const e of[...ents.values(),...bots.values()])if(e.av.tag){e.av.g.remove(e.av.tag);e.av.tag.material.map.dispose();e.av.tag.material.dispose();e.av.tag=null;e.av.tagName='';}
 started=true;updateNet();setTimeout(()=>$('hud').querySelector('.keys').classList.add('off'),14000);return true;}
function goPlay(){audioInit();zoneName='';reqLock();paused=false;$('start').hidden=true;$('hud').hidden=false;}
$('go').addEventListener('click',()=>{const T=CFG.m==='d'?'D':'A';if(me.joined&&pl.team===T){goPlay();return;}if(joinTeam(T))goPlay();});
$('goB').addEventListener('click',()=>{if(me.joined&&pl.team==='B'){goPlay();return;}if(joinTeam('B'))goPlay();});
$('nick').value=me.name;$('nick').addEventListener('change',()=>{const n=clean($('nick').value,14);if(n){me.name=n;store.set('nick',n);lobbyPres();}});

addEventListener('keydown',e=>{if(document.activeElement===$('chatin')){if(e.code==='Enter'||e.code==='NumpadEnter'){e.preventDefault();sendChat();}else if(e.code==='Escape')closeChat();return;}
 if(!started||paused)return;if(e.code==='Tab'){e.preventDefault();$('board').hidden=false;boardT=0;}else if(e.code==='Enter'||e.code==='NumpadEnter'){e.preventDefault();openChat();}},true);
addEventListener('keyup',e=>{if(e.code==='Tab')$('board').hidden=true;});addEventListener('blur',()=>{$('board').hidden=true;});
document.addEventListener('mousedown',e=>{if(started&&!paused&&!me.alive&&e.button===0)me.spec++;});
updateNet();showLobby();initLobby();
