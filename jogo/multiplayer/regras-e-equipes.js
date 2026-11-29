/* Regras do 5x5, equipes, cores e configuração da sala
   Arquivo: jogo/multiplayer/regras-e-equipes.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- multiplayer 5x5: regras, equipes, rodadas ---------- */
const num=(v,d)=>typeof v==='number'&&isFinite(v)?v:d,arr=v=>Array.isArray(v)?v:[],r2=v=>Math.round(v*100)/100;
const lerpA=(a,b,t)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*t;};
const BADC=/[\p{C}­͏؜ᅟᅠ឴឵᠋-᠏​-‏‪-‮⁠-⁯ㅤ﻿ﾠ]/gu;
const clean=(s,n)=>Array.from(String(s==null?'':s).replace(BADC,'')).slice(0,n).join('').trim();
const store={get(k,d){try{const v=localStorage.getItem('vesper.'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('vesper.'+k,JSON.stringify(v));}catch(e){}}};
const ENC=new TextEncoder();
const TEAM_N=5,WIN_R=7,PRE_MS=5000,LIVE_MS=115000,END_MS=5500,MEND_MS=9000,PH=['wait','pre','live','end'];
const TCOL={A:'#4a86ff',B:'#ff4646',D:'#f0b23a'},TNAME={A:'AZUL',B:'VERMELHA',D:'LIVRE'},OTHER={A:'B',B:'A'};
const BOTN=['Tonho','Cleitin','Jurema','Zé Ruela','Paçoca','Biscoito','Dona Cida','Tiziu','Marquinho','Juvenal'];
/* dano: [corpo, multiplicador na cabeça, distância sem queda, distância de queda máxima] */
const DMG={'Pistola 9mm':[26,2.2,18,40],'Pistola automática':[19,2,14,30],'Pistola .50':[50,2.2,20,45],'Sub compacta':[21,1.8,14,32],'Sub tática':[23,1.8,16,34],'Fuzil de assalto':[30,2.6,35,80],'Fuzil de batalha':[38,2.5,40,90],'Escopeta 12':[17,1.4,7,18],'DMR':[56,2.2,60,120],'Sniper de ferrolho':[110,2,100,200],'Metralhadora leve':[28,2,35,80]};
for(const w of WEAP){const d=DMG[w.name]||[25,2,25,60];w.dmg=d[0];w.hm=d[1];w.f0=d[2];w.f1=d[3];w.res0=w.res;}
const WK=WEAP.map(w=>w.melee||/Pistola/.test(w.name)?0:/Sub|Escopeta/.test(w.name)?1:2);
const BOTW=[5,4,6,7,5,8,3,10,6,4];
let VOLK=1;
const BOT_DMG=.85;   // bots tiram 85% do dano de um jogador com a mesma arma
const me={name:clean(store.get('nick',''),14)||('Jogador'+(100+Math.random()*900|0)),joined:false,hp:100,alive:false,k:0,d:0,rd:0,mt:0,lastHurt:-9,deathT:0,killer:'',spec:0};
pl.team='';$('team').textContent='';
const RS={rd:0,ph:'wait',end:0,sA:0,sB:0,mt:0,win:'',mo:0};
/* sala: número de 1 a 9, modo, máximo de jogadores, bots, armas liberadas (bits) */
const CFG={n:0,m:'t',mx:10,w:(1<<NGUN)-1,b:1};let cfgOk=false,inRoom=false,LOBBY=null,lastLobbyJ='',lobbyT=0,joining=false;
const MODEN={t:'Equipes',d:'Mata-mata',f:'Rouba-bandeira'},MODED={t:'eliminação por rodadas · primeira equipe a 7',d:'todos contra todos · primeiro a 20 abates',f:'traga a bandeira inimiga até a sua base · primeira a 3'};
const KILL_LIM=20,CAP_LIM=3,DM_MS=8*60000,CTF_MS=10*60000,RESP_D=3,RESP_F=4.5;
const teamCap=()=>CFG.m==='d'?CFG.mx:Math.ceil(CFG.mx/2);
function wOK(i){return !!(WEAP[i]&&WEAP[i].melee)||!!((CFG.w>>i)&1);}   // a faca sempre pode
function firstOK(){for(const i of[5,6,4,3,10,8,0,1,2,7,9])if(wOK(i))return i;return 5;}
function isFoe(a,b){if(!a||!b||a===b||a.id===b.id)return false;return CFG.m==='d'?true:(!!a.team&&!!b.team&&a.team!==b.team);}
let room=null,net='wait',myPeer=null,lastList=null,seq=0,lastPub=-9,lastJson='',lastForce=-9,chatOpen=false;
const myId=()=>myPeer||'me';
const ents=new Map(),bots=new Map();
const ME={get cr(){return pl.mode;},get crS(){return pl.crS;},get slS(){return pl.slS;},get id(){return myId();},isMe:true,get team(){return pl.team;},pos:pl.pos,get alive(){return me.alive&&me.joined;},get name(){return me.name;},shotT:0,get spd(){return Math.hypot(pl.vel.x,pl.vel.z);},get hp(){return me.hp;}};
const chars=()=>{const l=[];for(const e of ents.values())if(e.pl&&e.team)l.push(e);for(const b of bots.values())l.push(b);return l;};
const hfOf=e=>1-.34*(e.crS||0)-.48*(e.slS||0);
const charById=id=>id===myId()?ME:(ents.get(id)||bots.get(id)||null);
const nameOf=id=>{const c=charById(id);return c?c.name||'Jogador':'Alguém';};
const teamOf=id=>{const c=charById(id);return c?c.team:'';};
