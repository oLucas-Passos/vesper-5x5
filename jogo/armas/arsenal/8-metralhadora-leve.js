/* Metralhadora leve
   Arquivo: jogo/armas/arsenal/8-metralhadora-leve.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 11: metralhadora leve */
addW({name:'Metralhadora leve',magSize:100,res:200,rof:12,auto:true,sp0:.004,spH:.02,kick:[.02,.028,.0038,.006],snd:snd(2200,320,.58,1.1),hip:V(.12,-.13,-.27),shk:1.2,flash:.1,zoom:.28,adsT:.26,mob:.82,rdur:3.4,lgrab:V(-.06,-.17,-.1)},(g,m)=>{
 upperAR(M.gun);lowerAR(M.gun,M.poly);rail(.135,-.2,.059);hgRound(.33,M.poly,.026);Cz(.0105,.2,M.steel,0,BORE,-.57,18);Cz(.013,.05,M.gun,0,BORE,-.47,18);const mz=muzzle('flash',-.67);stock('fixed',M.poly);magGeo('box',m,MF.od);bipod(-.6);vfg(-.33,M.poly);
 return{sight:redDot(-.06),muz:V(0,BORE,mz),port:V(.02,.038,-.02),lpose:vfgPose(V(0,-.04,-.33),.12)};});
