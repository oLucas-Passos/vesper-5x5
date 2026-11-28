/* Fuzil de assalto (usa o modelo de armas/modelos/fuzil-original.js)
   Arquivo: jogo/armas/arsenal/3-fuzil-de-assalto.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 6: fuzil de assalto (o original) */
const RIFLE={name:'Fuzil de assalto',g:gun,mag,magSize:30,res:120,rof:11,auto:true,sp0:.0025,spH:.012,kick:[.022,.036,.0045,.003],snd:()=>shotSnd(),hip:V(.11,-.118,-.28),ads:V(0,-SIGHT,-.24),
 sight:{y:SIGHT,ez:-.03,ret:reticle,nm:'HOLO'},muz:MUZ.clone(),port:PORT.clone(),rp:RH_.root.position.clone(),rq:RH_.root.quaternion.clone(),lpose:{p:L0P.clone(),q:L0Q.clone()},rcyl:[{p:V(0,-.068,.02),d:V(0,-.97,.25).normalize(),r:.019}],lcyl:[{p:V(0,-.03,-.36),d:V(0,Math.cos(.12),Math.sin(.12)),r:.0175},{p:V(0,BORE,-.36),d:V(0,0,1),r:.025}]};
{const w=Object.assign({ammo:30,shR:V(.2,-.25,.08),shL:V(-.19,-.26,-.17),zoom:.3,adsT:.16,mob:1,shell:1,flash:.09,shk:1,pellets:1,pel:0,rtype:'mag',rdur:2.35,act:null,lgrab:V(-.035,-.17,-.1)},RIFLE);
 w.lp=w.lpose.p;w.lq=w.lpose.q;w.rc=mcurl(.03,true,.42,.06);w.rt=[.25,.55,0,.25,.2];w.lc=mcurl(.03,false,.52,.05);w.lt=[.15,.45,0,.2,.15];w.sightY=SIGHT;w.ret=reticle;w.scope=null;w.label='FUZIL DE ASSALTO · HOLO';WEAP.push(w);gun.visible=false;}
