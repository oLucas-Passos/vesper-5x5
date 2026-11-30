/* Multiplayer fora do Claude: conexão direta entre navegadores (WebRTC via PeerJS), sem login e sem servidor próprio.
   Imita a "sala ao vivo" do Claude (claude.use('room')) para o jogo não precisar mudar:
   - saguão e cada sala numerada são uma "estrela": o primeiro que chega vira o centro (repassa para todos);
     os outros se conectam nele. Se o centro sai, quem sobrar assume sozinho em ~1 s.
   - presence/peers/onPeers/onConnection/connected/join/leave com o mesmo comportamento que o jogo usa.
   Dentro do Claude este arquivo não faz nada (lá vale a sala do próprio Claude). */
(function(){
'use strict';
if(/(^|\.)claude\.(ai|com)$|claudeusercontent|anthropic/.test(location.hostname))return;
if(window.claude&&typeof window.claude.use==='function')return;
const Q=new URLSearchParams(location.search),PH=Q.get('peerhost');
const PFX='vesper5x5-v1-',ME=Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-5);
/* STUN acha o caminho direto; TURN (retransmissão grátis do PeerJS) é o plano B para quem está em 4G/5G ou rede com NAT fechado */
const OPTS={debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},
 {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}]}};
if(PH){const[h,p]=PH.split(':');Object.assign(OPTS,{host:h,port:+(p||9000),path:'/',secure:false,config:{iceServers:[]}});}
const DBG=Q.has('peerdebug'),log=(...a)=>{if(DBG)console.log('[peer]',...a);};
let libP=null;
const lib=()=>libP||(libP=new Promise((res,rej)=>{if(window.Peer)return res();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';s.onload=()=>res();s.onerror=()=>rej(new Error('peerjs'));document.head.appendChild(s);}));
const later=f=>setTimeout(f,0);
const freezeP=(label,presence,me)=>Object.freeze({peer:label,by:null,isMe:!!me,sameTab:!!me,kind:'viewer',guest:false,presence,updatedAt:Date.now()});

class Star{
 constructor(name){this.name=name;this.hubId=PFX+String(name).toLowerCase().replace(/[^a-z0-9_-]/g,'-');this.mine=Object.freeze({});this.meP=freezeP(ME,this.mine,true);
  this.others=new Map();this.snap=Object.freeze([this.meP]);this.subs=new Set();this.csubs=new Set();this.ok=false;this.dead=false;this.isHub=false;
  this.conns=new Map();this.seen=new Map();this.hubConn=null;this.peer=null;this.lastHub=0;this.nq=false;this.tries=0;
  this.tick=setInterval(()=>this.beat(),2000);lib().then(()=>this.claim(),()=>this.fail());}
 /* ---- estado e avisos ---- */
 rebuild(){this.snap=Object.freeze([this.meP,...[...this.others.values()]]);if(this.nq)return;this.nq=true;later(()=>{this.nq=false;const ch={peers:this.snap,joined:[],left:[],updated:[]};for(const f of[...this.subs])try{f(ch);}catch(e){console.error(e);}});}
 setOk(v){if(this.ok===v)return;this.ok=v;for(const f of[...this.csubs])later(()=>{try{f(v);}catch(e){}});}
 setPres(l,p){if(l===ME||typeof l!=='string'||!p||typeof p!=='object')return;this.others.set(l,freezeP(l,Object.freeze(p),false));this.rebuild();}
 delPres(l){if(this.others.delete(l))this.rebuild();}
 /* ---- conexão: tenta ser o centro; se já existe um, conecta nele ---- */
 claim(){if(this.dead)return;log(this.name,'claim');const p=new Peer(this.hubId,OPTS);this.peer=p;let decided=false;
  p.on('open',()=>{if(decided||this.dead)return;decided=true;this.becomeHub(p);});
  p.on('error',e=>{if(decided){if(this.isHub&&p.disconnected&&!p.destroyed)setTimeout(()=>{try{p.reconnect();}catch(_){}},1500);return;}decided=true;log(this.name,'claim err',e&&e.type);try{p.destroy();}catch(_){}
   if(e&&e.type==='unavailable-id')this.joinHub();else this.retry();});}
 becomeHub(p){log(this.name,'HUB');this.isHub=true;this.tries=0;this.setOk(true);
  p.on('connection',c=>{log(this.name,'conn in',c.peer);if(DBG){c.on('open',()=>log(this.name,'in open'));c.on('error',e=>log(this.name,'in err',e&&e.type));setTimeout(()=>{const pc=c.peerConnection;log(this.name,'in ice',pc&&pc.iceConnectionState,pc&&pc.signalingState);},4000);}c.on('data',d=>this.hubData(c,d));c.on('close',()=>this.hubDrop(c));c.on('error',()=>this.hubDrop(c));});
  p.on('disconnected',()=>{if(!this.dead&&!p.destroyed)setTimeout(()=>{try{p.reconnect();}catch(_){}},1000);});}
 hubData(c,d){if(this.dead||!d||typeof d!=='object')return;this.seen.set(c,Date.now());
  if(d.t==='bye'){this.hubDrop(c);return;}
  if(d.t==='p'&&typeof d.l==='string'){const l=d.l.slice(0,40);if(!this.conns.has(c)){this.conns.set(c,l);const ps=[[ME,this.mine]];for(const[k,v]of this.others)ps.push([k,v.presence]);try{c.send({t:'all',ps});}catch(_){}}
   this.setPres(l,d.p);this.cast({t:'p',l,p:d.p},c);}}
 hubDrop(c){const l=this.conns.get(c);this.seen.delete(c);if(l==null)return;this.conns.delete(c);try{c.close();}catch(_){}this.delPres(l);this.cast({t:'x',l});}
 cast(m,except){for(const c of this.conns.keys())if(c!==except&&c.open)try{c.send(m);}catch(_){}}
 joinHub(){if(this.dead)return;log(this.name,'join');const p=new Peer(OPTS);this.peer=p;
  p.on('open',()=>{if(this.dead)return;const c=p.connect(this.hubId,{reliable:true});this.hubConn=c;let opened=false;
   const to=setTimeout(()=>{if(!opened&&this.hubConn===c){this.hubConn=null;try{p.destroy();}catch(_){}this.retry();}},15000);
   c.on('open',()=>{log(this.name,'connected');opened=true;clearTimeout(to);this.tries=0;this.lastHub=Date.now();this.setOk(true);try{c.send({t:'p',l:ME,p:this.mine});}catch(_){}});
   c.on('data',d=>this.clientData(c,d));c.on('close',()=>{if(this.hubConn===c)this.lostHub();});c.on('error',e=>log(this.name,'conn err',e&&e.type,e&&e.message));
   if(DBG)setTimeout(()=>{const pc=c.peerConnection;log(this.name,'ice',pc&&pc.iceConnectionState,pc&&pc.signalingState);},4000);});
  p.on('error',e=>{log(this.name,'join err',e&&e.type);if(this.hubConn&&this.hubConn.open)return;this.hubConn=null;try{p.destroy();}catch(_){}this.retry(e&&e.type==='peer-unavailable');});}
 clientData(c,d){if(this.dead||c!==this.hubConn||!d||typeof d!=='object')return;this.lastHub=Date.now();
  if(d.t==='all'&&Array.isArray(d.ps)){this.others.clear();for(const[l,p]of d.ps)if(l!==ME&&p&&typeof p==='object')this.others.set(l,freezeP(l,Object.freeze(p),false));this.rebuild();}
  else if(d.t==='p')this.setPres(d.l,d.p);else if(d.t==='x')this.delPres(d.l);else if(d.t==='bye')this.lostHub();}
 lostHub(){log(this.name,'lost hub');const c=this.hubConn;this.hubConn=null;try{c&&c.close();}catch(_){}try{this.peer&&this.peer.destroy();}catch(_){}this.setOk(false);if(this.others.size){this.others.clear();this.rebuild();}this.retry(true);}
 retry(fast){if(this.dead)return;this.tries++;const d=fast?250+Math.random()*900:Math.min(8000,800*this.tries)+Math.random()*600;setTimeout(()=>this.claim(),d);}
 fail(){this.dead=true;this.setOk(false);}
 beat(){if(this.dead)return;const t=Date.now();
  if(this.isHub){this.cast({t:'k'});for(const[c,s]of[...this.seen])if(t-s>8000)this.hubDrop(c);}
  else if(this.hubConn&&this.hubConn.open){try{this.hubConn.send({t:'k'});}catch(_){}if(t-this.lastHub>7000)this.lostHub();}}
 /* ---- API igual à da sala do Claude ---- */
 presence(patch){if(this.dead)return Promise.reject({code:'invalid_argument',message:'room left'});const m={...this.mine};for(const k in patch){if(patch[k]===null)delete m[k];else m[k]=patch[k];}
  this.mine=Object.freeze(m);this.meP=freezeP(ME,this.mine,true);this.rebuild();
  if(this.isHub)this.cast({t:'p',l:ME,p:this.mine});else if(this.hubConn&&this.hubConn.open)try{this.hubConn.send({t:'p',l:ME,p:this.mine});}catch(_){}
  return Promise.resolve();}
 peers(){return this.snap;}
 connected(){return this.ok;}
 onPeers(f){this.subs.add(f);later(()=>{if(this.subs.has(f))try{f({peers:this.snap,joined:this.snap,left:[],updated:[]});}catch(e){console.error(e);}});return()=>this.subs.delete(f);}
 onConnection(f){this.csubs.add(f);later(()=>{if(this.csubs.has(f))try{f(this.ok);}catch(e){}});return()=>this.csubs.delete(f);}
 emit(){return Promise.resolve();}
 on(){return()=>{};}
 leave(){if(this.dead)return Promise.resolve();this.dead=true;clearInterval(this.tick);this.subs.clear();this.csubs.clear();
  if(this.isHub)this.cast({t:'bye'});else if(this.hubConn&&this.hubConn.open)try{this.hubConn.send({t:'bye'});}catch(_){}
  for(const c of this.conns.keys())try{c.close();}catch(_){}try{this.hubConn&&this.hubConn.close();}catch(_){}setTimeout(()=>{try{this.peer&&this.peer.destroy();}catch(_){}},150);return Promise.resolve();}
}
let LOBBY=null;const rooms=new Map();
function lobby(){if(LOBBY)return LOBBY;LOBBY=new Star('lobby');
 LOBBY.join=async name=>{const k=String(name);let r=rooms.get(k);if(r&&!r.dead)return r;r=new Star('sala-'+k);rooms.set(k,r);
  const t0=Date.now();while(!r.ok&&!r.dead&&Date.now()-t0<12000)await new Promise(z=>setTimeout(z,100));if(!r.ok){r.leave();rooms.delete(k);throw{code:'upstream_error',message:'sem conexão'};}return r;};
 return LOBBY;}
window.claude={use:async n=>{if(n!=='room')return null;try{await lib();}catch(e){return null;}return lobby();}};
addEventListener('beforeunload',()=>{for(const r of rooms.values())r.leave();if(LOBBY)LOBBY.leave();});
addEventListener('pagehide',()=>{for(const r of rooms.values())r.leave();if(LOBBY)LOBBY.leave();});
})();
