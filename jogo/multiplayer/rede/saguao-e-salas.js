/* Saguão (lista de salas), criar sala (número, modo, jogadores, armas) e entrar/sair
   Arquivo: jogo/multiplayer/rede/saguao-e-salas.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- salas: saguão (lista de salas abertas) e salas numeradas de 1 a 9 ---------- */
function cfgArr(){return[CFG.m,CFG.mx,CFG.w,CFG.b,CFG.n];}
function readCfg(a){if(!Array.isArray(a))return null;const m=a[0]==='d'||a[0]==='f'?a[0]:'t';return{m,mx:clamp(num(a[1],10)|0,2,10),w:(num(a[2],0)>>>0)&((1<<WEAP.length)-1)||(1<<WEAP.length)-1,b:a[3]?1:0};}
function adoptCfg(a){const c=readCfg(a);if(!c)return;const ch=c.m!==CFG.m||c.mx!==CFG.mx||c.w!==CFG.w||c.b!==CFG.b;Object.assign(CFG,c);const was=cfgOk;cfgOk=true;
 if(ch||!was){markWL();if(!wOK(cwi))equip(firstOK());if(CFG.m==='d'&&me.joined&&pl.team!=='D')pl.team='D';if(CFG.m!=='d'&&pl.team==='D'){pl.team='';me.joined=false;me.alive=false;}showInRoom();updateNet();}}
function markWL(){[...WL.children].forEach((d,k)=>d.classList.toggle('off',!wOK(k)));}
function updateNet(){const n=humanCount();let t;
 if(!inRoom){let o=0;try{if(LOBBY)o=LOBBY.peers().filter(p=>!p.isMe&&p.kind==='viewer').length;}catch(e){}t=net==='off'?'Sem conexão multiplayer agora (a rede pode estar bloqueando). Dá pra jogar sozinho com bots; tenta recarregar a página.':net==='wait'?'Conectando…':(o?'No saguão agora: você e mais '+o+(o>1?' jogadores.':' jogador.'):'No saguão agora: só você. Quem abrir o link do jogo aparece aqui.');}
 else{const others=[...ents.values()].map(e=>e.name||'Jogador');t='Sala '+CFG.n+' · '+MODEN[CFG.m]+' · '+MODED[CFG.m]+'. '+(others.length?'Aqui: você, '+others.slice(0,8).join(', ')+'.':'Só você por enquanto.')+(CFG.b?' Bots completam até '+CFG.mx+'.':' Sem bots.');}
 setText($('netm'),t);setText($('net'),inRoom?('Sala '+CFG.n+' · '+MODEN[CFG.m]+' · '+n+'/'+CFG.mx):net==='off'?'○ Offline':'… conectando');
 if(!inRoom)return;
 const set=(b,main,sub)=>{const k=main+'|'+sub;if(b._k===k)return;b._k=k;b.replaceChildren(main);const sm=document.createElement('small');sm.textContent=sub;b.append(sm);};
 if(CFG.m==='d'){$('goB').hidden=true;set($('go'),started&&me.joined?'CONTINUAR':'ENTRAR NA PARTIDA',n+' de '+CFG.mx+' jogadores');}
 else{$('goB').hidden=false;for(const T of['A','B']){const h=humans(T),b=$(T==='A'?'go':'goB');set(b,started&&me.joined?(T===pl.team?'CONTINUAR':'TROCAR P/ '+TNAME[T]):'EQUIPE '+TNAME[T],h+' de '+teamCap()+(CFG.b?', o resto é bot':''));}}
 setText($('roomInfo'),'Sala '+CFG.n+' · '+MODEN[CFG.m]+' · até '+CFG.mx+' jogadores · '+WEAP.filter((w,i)=>wOK(i)).length+' de '+WEAP.length+' armas');}
function lobbyPres(force){if(!LOBBY)return;const p={g:3,n:me.name,s:inRoom?CFG.n:0,cfg:inRoom&&cfgOk&&amHost()?cfgArr():null};const j=JSON.stringify(p);if(!force&&j===lastLobbyJ)return;lastLobbyJ=j;LOBBY.presence(p).catch(()=>{});}
function roomsList(){const R={};if(!LOBBY)return R;let L;try{L=LOBBY.peers();}catch(e){return R;}
 for(const p of L){const pr=p.presence;if(!pr||pr.g!==3)continue;const n=num(pr.s,0)|0;if(n<1||n>9)continue;const r=R[n]||(R[n]={n,cnt:0,cfg:null,host:''});r.cnt++;if(Array.isArray(pr.cfg)){r.cfg=readCfg(pr.cfg);r.raw=pr.cfg;r.host=clean(pr.n,14)||'Jogador';}}
 return R;}
let lobbyK='';
function renderLobby(){if(inRoom)return;const R=roomsList(),box=$('rooms'),ns=Object.keys(R).map(Number).sort((a,b)=>a-b);
 const k=JSON.stringify(ns.map(n=>[n,R[n].cnt,R[n].cfg,R[n].host]))+net;if(k===lobbyK)return;lobbyK=k;
 const rows=ns.map(n=>{const r=R[n],c=r.cfg,d=document.createElement('div');d.className='room';const info=document.createElement('div'),h=document.createElement('b'),sm=document.createElement('span');
  h.textContent='Sala '+n+(c?' · '+MODEN[c.m]:'');sm.textContent=c?(r.cnt+'/'+c.mx+' jogadores · '+WEAP.filter((w,i)=>(c.w>>i)&1).length+' armas · criada por '+r.host):r.cnt+' na sala · carregando…';info.append(h,sm);
  const bt=document.createElement('button');bt.type='button';const full=c&&r.cnt>=c.mx;bt.textContent=full?'CHEIA':'ENTRAR';bt.disabled=!!full;bt.addEventListener('click',()=>joinSala(n,null,r.raw));d.append(info,bt);return d;});
 if(!rows.length){const e=document.createElement('p');e.className='small';e.textContent=net==='off'?'Sem conexão com os outros agora.':'Nenhuma sala aberta. Crie a sala 1 e chame a galera.';rows.push(e);}
 box.replaceChildren(...rows);}
/* formulário de criação */
const NEW={n:1,m:'t',mx:10,b:1,w:(1<<WEAP.length)-1};
function renderCreate(){const R=roomsList();
 const seg=(id,opts,val,on)=>{$(id).replaceChildren(...opts.map(([v,l,dis])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.className=v===val?'on':'';b.disabled=!!dis;b.addEventListener('click',()=>{on(v);renderCreate();});return b;}));};
 if(R[NEW.n]){for(let i=1;i<=9;i++)if(!R[i]){NEW.n=i;break;}}
 seg('cNum',[1,2,3,4,5,6,7,8,9].map(i=>[i,String(i),!!R[i]]),NEW.n,v=>NEW.n=v);
 seg('cMode',[['t','Equipes'],['d','Mata-mata'],['f','Rouba-bandeira']],NEW.m,v=>NEW.m=v);setText($('cModeD'),MODED[NEW.m]);
 seg('cBots',[[1,'Sim'],[0,'Não']],NEW.b,v=>NEW.b=v);
 $('cMx').value=NEW.mx;setText($('cMxV'),NEW.mx+(NEW.m==='d'?' jogadores':' ('+Math.ceil(NEW.mx/2)+' por equipe)'));
 $('cW').replaceChildren(...WEAP.map((w,i)=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=!!((NEW.w>>i)&1);c.addEventListener('change',()=>{NEW.w=c.checked?NEW.w|(1<<i):NEW.w&~(1<<i);renderCreate();});l.append(c,' '+w.name);return l;}));
 $('cOk').disabled=!NEW.w||!!R[NEW.n];setText($('cOk'),!NEW.w?'ESCOLHA PELO MENOS 1 ARMA':'CRIAR SALA '+NEW.n);}
function showLobby(){$('lobby').hidden=false;$('create').hidden=true;$('inroom').hidden=true;lobbyK='';renderLobby();updateNet();}
function showCreate(){$('lobby').hidden=true;$('create').hidden=false;$('inroom').hidden=true;renderCreate();}
function showInRoom(){$('lobby').hidden=true;$('create').hidden=true;$('inroom').hidden=!inRoom;updateNet();}
$('mkBtn').addEventListener('click',showCreate);$('cCancel').addEventListener('click',showLobby);
$('cMx').addEventListener('input',e=>{NEW.mx=+e.target.value;renderCreate();});
$('cAll').addEventListener('click',()=>{NEW.w=(1<<WEAP.length)-1;renderCreate();});$('cPist').addEventListener('click',()=>{NEW.w=0;WEAP.forEach((w,i)=>{if(WK[i]===0)NEW.w|=1<<i;});renderCreate();});
$('cOk').addEventListener('click',()=>{if(!NEW.w)return;joinSala(NEW.n,{m:NEW.m,mx:NEW.mx,b:NEW.b,w:NEW.w});});
$('leaveBtn').addEventListener('click',()=>leaveSala());
function resetMatch(){for(const e of ents.values())dropAv(e.av);ents.clear();for(const b of bots.values())dropAv(b.av);bots.clear();Object.assign(RS,{rd:0,ph:'wait',end:0,sA:0,sB:0,mt:0,win:'',mo:0});lastRound=0;
 me.joined=false;me.alive=false;me.k=me.d=0;me.hp=100;pl.team='';started=false;$('team').textContent='';evT.length=0;evE.length=0;lastJson='';lastList=null;HOST=null;resetFlags();}
async function joinSala(n,newCfg,known){if(joining)return;joining=true;try{
 if(inRoom)await leaveSala(true);resetMatch();CFG.n=n;cfgOk=false;
 if(newCfg){Object.assign(CFG,newCfg);cfgOk=true;}else if(known){const c=readCfg(known);if(c){Object.assign(CFG,c);cfgOk=true;}}
 if(LOBBY){try{room=await LOBBY.join('vesper-sala-'+n);}catch(e){room=null;toast('Não deu pra entrar na sala '+n+' agora. Tenta de novo.');showLobby();return;}
  const r=room;r.onConnection(c=>{if(room!==r)return;net=c?'on':'wait';updateNet();},()=>{if(room===r){room=null;toast('A conexão com a sala caiu.');}});}
 inRoom=true;markWL();if(!wOK(cwi))equip(firstOK());showInRoom();lobbyPres(true);
 if(!cfgOk)setTimeout(()=>{if(inRoom&&CFG.n===n&&!cfgOk){cfgOk=true;showInRoom();}},3500);
}finally{joining=false;}}
async function leaveSala(silent){const r=room;room=null;inRoom=false;if(document.pointerLockElement)document.exitPointerLock();if(r){try{await r.leave();}catch(e){}}resetMatch();cfgOk=false;CFG.n=0;if(!silent)showLobby();lobbyPres(true);}
async function initLobby(){try{const t0=Date.now(),ok=()=>window.claude&&typeof window.claude.use==='function';while(!ok()&&Date.now()-t0<4000)await new Promise(r=>setTimeout(r,120));if(!ok())throw 0;
 const r=await window.claude.use('room');if(!r)throw 0;LOBBY=r;const gone=()=>{LOBBY=null;net='off';lobbyK='';renderLobby();updateNet();};
 r.onConnection(c=>{net=c?'on':'wait';lobbyK='';renderLobby();updateNet();},gone);r.onPeers(()=>{renderLobby();updateNet();if(!$('create').hidden)renderCreate();},gone);net=r.connected()?'on':'wait';lobbyPres(true);}catch(e){net='off';}
 lobbyK='';renderLobby();updateNet();}
