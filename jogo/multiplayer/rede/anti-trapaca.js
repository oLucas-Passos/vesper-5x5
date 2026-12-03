/* Anti-trapaça do multiplayer. Arquivo: jogo/multiplayer/rede/anti-trapaca.js (a ordem de carregamento está em jogo/carregador.js)
   O jogo é de navegador para navegador (sem servidor no meio), então cada um confere o que recebe dos outros:
   - ACERTOS ('h'): só valem se quem atirou é quem mandou, está vivo, é inimigo, está com aquela arma, o dano cabe na arma,
     o ritmo cabe na cadência da arma (com folga para atraso de rede), a distância cabe (faca: de perto) e existe
     linha de visão (não dá para matar através de parede). Quem manda acerto impossível várias vezes é ignorado na partida.
   - MORTES ('x'): cada um só pode anunciar a própria morte (e o anfitrião, a dos bots).
   - IMORTAL: o anfitrião soma o dano válido que cada jogador levou na vida atual. Se passou bem de 100 e o jogador
     continua "vivo", o anfitrião o marca como morto para todos (ele some e os tiros dele param de valer).
   - PLACAR do mata-mata: o anfitrião conta os abates pelas mortes anunciadas (não pelo número que cada um diz ter). */
'use strict';
const ATQ={bk:new Map(),bad:new Map(),ign:new Set(),avis:new Set(),life:new Map(),over:new Map(),fd:new Set(),kt:new Map(),hist:new Map(),ktRd:-1};
const acMax=w=>{const W=WEAP[w];if(!W)return 0;if(W.melee)return 102;return W.dmg*(W.hm||1)*(W.pellets||1)*1.03+2;};
const acRof=w=>{const W=WEAP[w];return W&&W.melee?2.4:Math.max(.5,(W&&W.rof)||1);};
/* histórico curto de posições (para a linha de visão perdoar o atraso da rede) */
function acRec(id,p,hf){let h=ATQ.hist.get(id);if(!h){h=[];ATQ.hist.set(id,h);}h.push([now,p.x,p.y,p.z,hf]);while(h.length&&now-h[0][0]>1.1)h.shift();}
setInterval(()=>{if(!me.joined)return;acRec(myId(),pl.pos,hfOf(ME));for(const e of ents.values())if(e.pl&&e.alive)acRec(e.id,e.tgt,hfOf(e));for(const b of bots.values())if(b.alive)acRec(b.id,b.tgt,1);},90);
function acPts(c){const h=ATQ.hist.get(c.id),L=[];if(h)for(const r of h)L.push(r);const p=c.isMe?pl.pos:c.tgt||c.pos;L.push([now,p.x,p.y,p.z,c.isMe?hfOf(ME):hfOf(c)]);return L;}
function acSee(sc,tc){const S=acPts(sc),T=acPts(tc),o=[0,0,0],d=[0,0,0];
 for(let i=S.length-1;i>=0;i-=Math.max(1,S.length>>2)){const s=S[i];o[0]=s[1];o[1]=s[2]+1.6*s[4];o[2]=s[3];
  for(const t of T)for(const hy of[1.65,1.2,.6]){const tx=t[1]-o[0],ty=t[2]+hy*t[4]-o[1],tz=t[3]-o[2],L=Math.hypot(tx,ty,tz);if(L<.6)return true;
   d[0]=tx/L;d[1]=ty/L;d[2]=tz/L;if(MAP.ray(o,d,L)>=L-.6)return true;}}
 return false;}
function acDist(sc,tc){const a=sc.isMe?pl.pos:sc.tgt||sc.pos,b=tc.isMe?pl.pos:tc.tgt||tc.pos;return Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);}
function acRuim(id,motivo,leve){if(leve)return;const n=(ATQ.bad.get(id)||[]).filter(t=>now-t<20);n.push(now);ATQ.bad.set(id,n);
 if(n.length>=5&&!ATQ.ign.has(id)){ATQ.ign.add(id);setTimeout(()=>ATQ.ign.delete(id),60000);if(!ATQ.avis.has(id)){ATQ.avis.add(id);toast(nameOf(id)+' mandou acertos impossíveis ('+motivo+'): os tiros dele não valem mais nesta partida.');}}}
/* confere um acerto vindo da rede. src = quem mandou; sh = quem atirou; tg = alvo. Devolve true se vale. */
function acHit(src,tg,dmg,w,sh,quieto){
 if(sh!==src.id&&!(src.id===HOST&&bots.has(sh))){if(!quieto)acRuim(src.id,'atirou no nome de outro');return false;}
 if(ATQ.ign.has(sh)||ATQ.fd.has(sh))return false;
 const sc=charById(sh),tc=charById(tg);if(!sc||!tc)return false;
 if(!sc.alive&&!(sc.dieT&&now-sc.dieT<.5))return false;
 if(!isFoe(sc,tc))return false;
 if(!sc.isBot&&w!==sc.w&&!(w===sc.wPrev&&now-(sc.wT||0)<3)&&!(typeof wOK==='function'&&wOK(w))){if(!quieto)acRuim(sh,'arma errada',1);return false;}
 if(dmg>acMax(w)){if(!quieto)acRuim(sh,'dano acima da arma');return false;}
 if(WEAP[w]&&WEAP[w].melee&&acDist(sc,tc)>6){if(!quieto)acRuim(sh,'faca de longe',acDist(sc,tc)<12);return false;}
 const k=sh+'>'+tg,R=acRof(w),cap=R*1.5+3;let b=ATQ.bk.get(k);if(!b){b={n:cap,t:now};ATQ.bk.set(k,b);}b.n=Math.min(cap,b.n+(now-b.t)*R);b.t=now;
 if(b.n<1){if(!quieto)acRuim(sh,'rápido demais',1);return false;}b.n-=1;
 if(!acSee(sc,tc)){if(!quieto)acRuim(sh,'através da parede',1);return false;}
 return true;}
/* mortes anunciadas: cada um anuncia a própria; o anfitrião, a dos bots */
const acMorteOk=(src,vit)=>vit===src.id||(src.id===HOST&&bots.has(vit));
/* anfitrião: dano válido por vida; quem passou de 150 e continua vivo por 1,5 s é marcado morto para todos */
function acDano(tg,dmg){if(!amHost()||tg===myId()||bots.has(tg))return;ATQ.life.set(tg,(ATQ.life.get(tg)||0)+dmg);}
function acVida(e,vivo,eraVivo){if(vivo&&!eraVivo){ATQ.life.delete(e.id);ATQ.over.delete(e.id);if(amHost())ATQ.fd.delete(e.id);}if(!vivo&&amHost()){ATQ.fd.delete(e.id);ATQ.over.delete(e.id);}}
setInterval(()=>{if(!amHost())return;for(const[id,d]of ATQ.life){const e=ents.get(id);if(!e||!e.alive){ATQ.over.delete(id);continue;}
  if(d>=150){if(!ATQ.over.has(id))ATQ.over.set(id,now);else if(now-ATQ.over.get(id)>1.5&&!ATQ.fd.has(id)){ATQ.fd.add(id);e.alive=false;e.dieT=now;toast(nameOf(id)+' não morria com dano nenhum: foi tirado da rodada.');}}}},250);
const acFdArr=()=>[...ATQ.fd];
function acLerFd(L){if(amHost())return;ATQ.fd.clear();if(Array.isArray(L))for(const id of L)if(typeof id==='string')ATQ.fd.add(id);
 for(const id of ATQ.fd){const e=ents.get(id);if(e&&e.alive){e.alive=false;e.dieT=now;}}
 if(ATQ.fd.has(myId())&&me.alive)die(me.killer||'',cwi,false);}
/* placar do mata-mata pelas mortes anunciadas (vale a partir do começo da partida que eu vi inteira) */
function acAbate(killer,victim){if(!killer||killer===victim||ATQ.ktRd!==RS.rd)return;ATQ.kt.set(killer,(ATQ.kt.get(killer)||0)+1);}
/* rodada nova (no mata-mata, cada partida é uma rodada só) e partida nova */
function acNovaRodada(){ATQ.fd.clear();ATQ.life.clear();ATQ.over.clear();if(CFG.m==='d'){ATQ.kt.clear();ATQ.ktRd=RS.rd;}}
function acNovaPartida(){ATQ.ign.clear();ATQ.bad.clear();}
const acKills=c=>ATQ.ktRd===RS.rd?Math.min(c.k|0,ATQ.kt.get(c.id)||0):(c.k|0);
