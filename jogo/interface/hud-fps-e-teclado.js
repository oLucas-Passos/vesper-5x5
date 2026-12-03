/* HUD básico, contador de FPS e teclado/mouse
   Arquivo: jogo/interface/hud-fps-e-teclado.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* sensibilidade do mouse (1 = padrão), salva no navegador; ajusta em GRÁFICOS → Sensibilidade */
const SENS={v:(()=>{try{return Math.min(4,Math.max(.1,+localStorage.getItem('vesper.sens')||1));}catch(e){return 1;}})()};
/* ---------- HUD, FPS, entrada ---------- */
const H={mag:$('mag'),res:$('res'),rel:$('rel'),xh:$('xh'),fps:$('fps'),fpsn:$('fpsn'),fpsx:$('fpsx')};let pf=0,pt=0;
function hud(raw){if(CW.melee){setText(H.mag,'—');setText(H.res,'—');setText(H.rel,'');}else{setText(H.mag,String(pl.ammo));setText(H.res,String(pl.res));setText(H.rel,ST.reload>=0?'RECARREGANDO':pl.ammo===0&&pl.res===0?'SEM MUNIÇÃO':pl.ammo===0?'APERTE R':'');}
 const o=ST.ads>.4||ST.sprint>.3?'0':'1';if(H.xh._o!==o){H.xh._o=o;H.xh.style.opacity=o;}const g=Math.round(5+ST.recX*90+(pl.mode===2?.4:Math.min(1,Math.hypot(pl.vel.x,pl.vel.z)/5.6))*6)+'px';if(H.xh._g!==g){H.xh._g=g;H.xh.style.setProperty('--g',g);}
 wlT-=raw;const wo=wlT>0?'1':'0';if(WL._o!==wo){WL._o=wo;WL.style.opacity=wo;}
 toastT-=raw;if(toastT<=0&&toastT>-1){toastT=-2;$('toast').style.opacity='0';}
 pf++;pt+=raw;if(pt>=.5){const f=pf/pt;autoGfx(f);setText(H.fpsn,Math.round(f)+' FPS');setText(H.fpsx,(pt*1000/pf).toFixed(1)+' ms');H.fps.style.setProperty('--fc',f>=55?'#4fe07a':f>=30?'#ffd23f':'#ff4a3a');pf=0;pt=0;}}
function lockFail(){$('lockmsg').textContent='O navegador não deixou travar o mouse aqui. Abra a página numa aba própria pra mirar direito; as setas também viram a câmera.';}
function reqLock(){try{const r=canvas.requestPointerLock();if(r&&r.catch)r.catch(lockFail);}catch(e){lockFail();}}
let skip=0;
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===canvas;skip=2;if(locked){paused=false;$('start').hidden=true;$('hud').hidden=false;}else if(started){paused=true;$('start').hidden=false;updateNet();keys={};mouseL=mouseR=false;}});
document.addEventListener('pointerlockerror',lockFail);
canvas.addEventListener('mousedown',()=>{if(started&&!locked)reqLock();});
document.addEventListener('mousemove',e=>{if(!started||paused)return;if(skip>0){skip--;return;}if(Math.abs(e.movementX)>250||Math.abs(e.movementY)>250)return;const s=SENS.v*(LUN.on?.0021*1.1/lunZoom():.0021/(1+CW.zoom*ST.ads)/(CW.scope?1+(CW.scope.zoom-1)*.55*ST.ads:1));pl.yaw-=e.movementX*s;pl.pitch=clamp(pl.pitch-e.movementY*s,-1.4,1.4);ST.swX=clamp(ST.swX-e.movementX*.02,-1.5,1.5);ST.swY=clamp(ST.swY+e.movementY*.02,-1.5,1.5);});
document.addEventListener('mousedown',e=>{if(!started||paused)return;if(e.button===0){mouseL=true;ST.pull=true;}if(e.button===2)mouseR=true;});
document.addEventListener('mouseup',e=>{if(e.button===0)mouseL=false;if(e.button===2)mouseR=false;});
document.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!started||paused||chatOpen||document.activeElement===$('chatin'))return;keys[e.code]=true;if(e.code==='KeyR')startReload();if(/^Digit[0-9]$/.test(e.code)){const d=+e.code[5];switchTo(d===0?9:d-1);}if(e.code==='Minus')switchTo(10);if(e.code==='KeyV')switchTo(NGUN);if(e.code==='KeyQ'&&lastW>=0)switchTo(lastW);if(e.code==='KeyF'&&ST.reload<0&&ST.inspect<0)ST.inspect=0;if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();});
let wheelT=0;addEventListener('wheel',e=>{if(!started||paused||performance.now()-wheelT<140)return;wheelT=performance.now();if(LUN.on){lunNivel();return;}const n=WEAP.length,b=ST.next>=0?ST.next:cwi;{let j=b;for(let k=0;k<n;k++){j=(j+(e.deltaY>0?1:-1)+n)%n;if(typeof wOK!=='function'||wOK(j))break;}switchTo(j);}},{passive:true});
addEventListener('keyup',e=>{keys[e.code]=false;});addEventListener('blur',()=>{keys={};mouseL=mouseR=false;});

{const r=$('gSens'),o=$('gSensV'),upd=()=>{o.textContent=SENS.v.toFixed(2).replace('.',',');};r.value=SENS.v;upd();
 r.addEventListener('input',()=>{SENS.v=+r.value;try{localStorage.setItem('vesper.sens',String(SENS.v));}catch(e){}upd();});}
