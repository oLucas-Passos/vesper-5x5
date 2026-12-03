/* Placar, tempo, avisos e tabela (TAB) da partida
   Arquivo: jogo/interface/hud-da-partida.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- HUD da partida ---------- */
const radar=$('radar'),rctx=radar.getContext('2d'),LY=MAP.layout,RMAP=document.createElement('canvas'),pings=[];RMAP.width=LY.w;RMAP.height=LY.h;
/* minimapa: só o que é chão andável (rua, beco, pátio, passagem) e o que é prédio; sem carros nem objetos */
{const g=RMAP.getContext('2d'),im=g.createImageData(LY.w,LY.h),D=im.data,C=LY.cell,Rv=LY.resv,W=LY.w,H=LY.h,open=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&C[j*W+i]>0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,o=k*4;let r,gg,b,a;
  if(C[k]>0){r=206;gg=200;b=188;a=225;}else if(Rv[k]){r=120;gg=112;b=98;a=225;}
  else{const edge=open(i-1,j)||open(i+1,j)||open(i,j-1)||open(i,j+1);if(edge){r=70;gg=76;b=88;a=235;}else{r=24;gg=27;b=32;a=235;}}
  D[o]=r;D[o+1]=gg;D[o+2]=b;D[o+3]=a;}g.putImageData(im,0,0);}
function ping(x,z){pings.push({x,z,t:now});if(pings.length>24)pings.shift();}
let radT=0;
function drawRadar(){if(now-radT<1/20)return;radT=now;const W=radar.width,c=W/2,sc=c/30,P=cam.position,yaw=cam.rotation.y;rctx.setTransform(1,0,0,1,0,0);rctx.clearRect(0,0,W,W);rctx.save();rctx.beginPath();rctx.arc(c,c,c-1,0,7);rctx.clip();
 rctx.fillStyle='rgb(24,27,32)';rctx.fillRect(0,0,W,W);rctx.translate(c,c);rctx.rotate(yaw);rctx.scale(sc,sc);rctx.translate(-P.x,-P.z);rctx.imageSmoothingEnabled=false;rctx.drawImage(RMAP,LY.x0,LY.z0,LY.w*LY.q,LY.h*LY.q);
 for(const p of pings){const a=1-(now-p.t)/2.5;if(a<=0)continue;rctx.fillStyle='rgba(255,60,60,'+a.toFixed(2)+')';rctx.beginPath();rctx.arc(p.x,p.z,1.3,0,7);rctx.fill();}
 for(const e of chars())if(e.alive&&CFG.m!=='d'&&e.team===pl.team){rctx.fillStyle=TCOL[e.team];rctx.strokeStyle='rgba(0,0,0,.8)';rctx.lineWidth=.35;rctx.beginPath();rctx.arc(e.pos.x,e.pos.z,1,0,7);rctx.fill();rctx.stroke();}
 rctx.setTransform(1,0,0,1,0,0);rctx.fillStyle='#fff';rctx.strokeStyle='rgba(0,0,0,.7)';rctx.lineWidth=1.5;rctx.beginPath();rctx.moveTo(c,c-8);rctx.lineTo(c+5.5,c+6);rctx.lineTo(c,c+3);rctx.lineTo(c-5.5,c+6);rctx.closePath();rctx.stroke();rctx.fill();
 const na=yaw-Math.PI/2,nr=c-11;rctx.font='700 13px Rajdhani,sans-serif';rctx.textAlign='center';rctx.textBaseline='middle';rctx.fillStyle='#ffd166';rctx.fillText('N',c+Math.cos(na)*nr,c+Math.sin(na)*nr);rctx.restore();
 rctx.strokeStyle='rgba(255,255,255,.22)';rctx.lineWidth=2;rctx.beginPath();rctx.arc(c,c,c-1,0,7);rctx.stroke();}
function chatLine(n,t,m){const d=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span');b.textContent=n+': ';b.style.color=TCOL[t]||'#fff';s.textContent=m;d.append(b,s);$('chatlog').append(d);while($('chatlog').children.length>7)$('chatlog').firstChild.remove();setTimeout(()=>d.classList.add('old'),10000);}
function openChat(){chatOpen=true;$('chat').classList.add('open');$('chatin').value='';$('chatin').focus();keys={};mouseL=mouseR=false;}
function closeChat(){chatOpen=false;$('chat').classList.remove('open');$('chatin').blur();}
function sendChat(){const t=clean($('chatin').value,90);if(t){pushE(['m',t]);chatLine(me.name,pl.team,t);}closeChat();}
function boardRows(filter){const L=[];if(me.joined&&filter(pl.team))L.push({n:me.name+' (você)',k:me.k,d:me.d,al:me.alive,me:1});
 for(const e of ents.values())if(e.pl&&filter(e.team))L.push({n:e.name,k:e.k,d:e.d,al:e.alive&&(CFG.m!=='t'||e.rd===RS.rd)});for(const b of bots.values())if(filter(b.team))L.push({n:b.name,k:b.k,d:b.d,al:b.alive});
 L.sort((a,b)=>b.k-a.k||a.d-b.d);return L.map(p=>{const tr=document.createElement('tr');if(p.me)tr.className='me';if(!p.al)tr.classList.add('dead');for(const v of[p.n,p.k,p.d]){const td=document.createElement('td');td.textContent=v;tr.append(td);}return tr;});}
function renderBoard(){const dm=CFG.m==='d';$('board').classList.toggle('solo',dm);
 if(dm){setText($('bnA'),'MATA-MATA');setText($('bsA'),'até '+KILL_LIM);$('rowsA').replaceChildren(...boardRows(()=>true));$('rowsB').replaceChildren();return;}
 setText($('bnA'),'AZUL');setText($('bnB'),'VERMELHA');for(const T of['A','B'])$(T==='A'?'rowsA':'rowsB').replaceChildren(...boardRows(t=>t===T));
 setText($('bsA'),String(RS.sA));setText($('bsB'),String(RS.sB));}
const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
let boardT=0,pipsK='';
const FST=['na base','roubada','caída'];
let znT=0,znS='';function zoneTick(t){if(t-znT<250)return;znT=t;const p=cam.position,Z=MAP.zoneAt(p.x,p.y-1.1,p.z),s=inRoom&&started&&Z?Z.n:'';if(s!==znS){znS=s;$('zn').textContent=s;}}
function hud2(dt){const t=performance.now(),left=RS.end-t,m=CFG.m;$('sb').hidden=!inRoom;zoneTick(t);
 setText($('clk'),RS.ph==='wait'?'--:--':fmt(left));$('clk').classList.toggle('pre',RS.ph==='pre');
 let pk;
 if(m==='d'){let lead=null,lk=-1;for(const c of allPlayers()){const k=kOf(c);if(k>lk){lk=k;lead=c;}}setText($('sA'),String(me.k));setText($('sB'),String(Math.max(0,lk)));pk='d|VOCÊ|'+(lead?(lead.isMe?'VOCÊ LIDERA':'LÍDER: '+(lead.name||'')):'LÍDER');}
 else if(m==='f'){setText($('sA'),String(RS.sA));setText($('sB'),String(RS.sB));pk='f|⚑ '+FST[FL.A.st]+'|⚑ '+FST[FL.B.st];}
 else{setText($('sA'),String(RS.sA));setText($('sB'),String(RS.sB));pk='t|'+['A','B'].map(T=>{const L=[];if(me.joined&&pl.team===T)L.push(me.alive);for(const e of ents.values())if(e.pl&&e.team===T)L.push(e.alive&&e.rd===RS.rd);for(const b of bots.values())if(b.team===T)L.push(b.alive);L.sort((a,b)=>b-a);return L.map(v=>v?1:0).join('');}).join('|');}
 if(pk!==pipsK){pipsK=pk;const[mode,a,b]=pk.split('|');$('sb').className='sb m'+mode;
  if(mode==='t'){$('pA').innerHTML=[...a].map(v=>'<i class="'+(v==='1'?'on':'')+'"></i>').join('');$('pB').innerHTML=[...b].map(v=>'<i class="'+(v==='1'?'on':'')+'"></i>').join('');}
  else{$('pA').textContent=a;$('pB').textContent=b;}}
 const pre=RS.ph==='pre',end=RS.ph==='end',sec=Math.max(0,Math.ceil(left/1000));let bt='',bs='';
 if(!inRoom){}
 else if(RS.ph==='wait'&&me.joined){bt='AGUARDANDO';bs=!ready()?(m==='t'?'Precisa de gente nas duas equipes (ou bots ligados)':'Precisa de pelo menos mais 1 jogador (ou bots ligados)'):amHost()?'Você é o anfitrião: Esc → INICIAR PARTIDA':'Esperando '+nameOf(HOST)+' iniciar a partida';}
 else if(pre){bt=m==='t'?'RODADA '+RS.rd:MODEN[m].toUpperCase();bs='Começa em '+Math.max(1,sec)+' · '+MODED[m];}
 else if(end){if(m==='t'){if(RS.mo){bt=RS.win?'EQUIPE '+TNAME[RS.win]+' VENCEU A PARTIDA':'FIM DA PARTIDA';bs=RS.sA+' a '+RS.sB+' · nova partida em '+sec+'s';}else{bt=RS.win?'EQUIPE '+TNAME[RS.win]+' VENCEU A RODADA':'EMPATE';bs='Próxima rodada em '+sec+'s';}}
  else if(m==='d'){const w=RS.win;bt=w?(w===myId()?'VOCÊ VENCEU!':nameOf(w).toUpperCase()+' VENCEU'):'FIM DA PARTIDA';bs='Nova partida em '+sec+'s';}
  else{bt=RS.win?'EQUIPE '+TNAME[RS.win]+' VENCEU':'EMPATE';bs=RS.sA+' a '+RS.sB+' · nova partida em '+sec+'s';}}
 else if(me.joined&&!me.alive&&RS.ph==='live'){if(m==='t'){bt=me.killer?'ELIMINADO':'AGUARDANDO';bs=me.killer?'por '+nameOf(me.killer)+' · você volta na próxima rodada':'Você entra na próxima rodada';}
  else{const R=m==='d'?RESP_D:RESP_F;bt=me.killer&&me.killer!==myId()?'VOCÊ MORREU':'RENASCENDO';bs=(me.killer&&me.killer!==myId()?'por '+nameOf(me.killer)+' · ':'')+'volta em '+Math.max(1,Math.ceil(R-(now-me.deathT)))+'s';}}
 else if(m==='f'&&me.alive&&RS.ph==='live'){const E=OTHER[pl.team];if(E&&FL[E].st===1&&FL[E].by===myId()){bt='VOCÊ ESTÁ COM A BANDEIRA';bs=FL[pl.team].st===0?'Leve até a sua base':'Sua bandeira foi roubada: recupere antes de capturar';}}
 setText($('banT'),bt);setText($('banS'),bs);$('ban').style.opacity=bt?'1':'0';
 if(end&&m!=='d')$('banT').style.color=RS.win?TCOL[RS.win]:'#fff';else $('banT').style.color='';
 const hp=Math.max(0,Math.ceil(me.hp));setText($('hpn'),String(hp));const hw=hp+'%';if($('hpb')._w!==hw){$('hpb')._w=hw;$('hpb').style.width=hw;$('hpb').style.background=hp<=30?'#ff4a3a':'#f2f3f5';}
 const dead=!me.alive;$('hud').classList.toggle('dead',dead);if(!dead)setText($('spec'),'');
 hitT-=dt;$('hit').style.opacity=hitT>0?'1':'0';vig=Math.max(0,vig-dt*1.1);const base=me.alive?clamp((40-me.hp)/40,0,1)*.5:0;$('vig').style.opacity=Math.max(vig,base).toFixed(2);
 dirT=Math.max(0,dirT-dt*.9);$('dmgdir').style.opacity=dirT.toFixed(2);if(dirSrc&&dirT>0){const dx=dirSrc.x-pl.pos.x,dz=dirSrc.z-pl.pos.z,sy=Math.sin(pl.yaw),cy=Math.cos(pl.yaw);$('dmgdir').style.transform='rotate('+Math.atan2(dx*cy-dz*sy,-dx*sy-dz*cy).toFixed(2)+'rad)';}
 if(!$('board').hidden&&now>boardT){boardT=now+.3;renderBoard();}drawRadar();updFlags();meRespawn();if(now-lobbyT>1){lobbyT=now;lobbyPres();if(!inRoom)renderLobby();}}
