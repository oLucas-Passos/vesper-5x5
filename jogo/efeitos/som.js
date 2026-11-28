/* Sons gerados por código (tiros, recarga, passos)
   Arquivo: jogo/efeitos/som.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- som ---------- */
let AC=null,noise=null,master=null;
function audioInit(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.45;master.connect(AC.destination);const n=AC.sampleRate*.6|0;noise=AC.createBuffer(1,n,AC.sampleRate);const ch=noise.getChannelData(0);for(let i=0;i<n;i++)ch[i]=Math.random()*2-1;}if(AC.state==='suspended')AC.resume().catch(()=>{});}catch(e){AC=null;}}
function nz(fr,dur,vol,type){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;f.type=type||'lowpass';f.frequency.value=fr;g.gain.setValueAtTime(Math.max(.0005,vol*VOLK),t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);}
function tone(fr,dur,vol,type){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(fr,t);g.gain.setValueAtTime(Math.max(.0005,vol*VOLK),t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);}
const shotSnd=()=>{nz(2400,.12,.55);nz(380,.22,.4);tone(110,.12,.25,'sine');},click=()=>tone(1500,.025,.12),tink=()=>tone(3200+Math.random()*900,.06,.05,'triangle');
