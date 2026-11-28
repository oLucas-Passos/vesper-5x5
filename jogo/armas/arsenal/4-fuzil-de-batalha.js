/* Fuzil de batalha
   Arquivo: jogo/armas/arsenal/4-fuzil-de-batalha.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 7: fuzil de batalha */
addW({name:'Fuzil de batalha',magSize:20,res:100,rof:9,auto:true,sp0:.002,spH:.014,kick:[.03,.046,.0068,.004],snd:snd(2000,300,.6,1.15),hip:V(.11,-.12,-.27),shk:1.3,flash:.11,zoom:.35,adsT:.2,mob:.95,rdur:2.5},(g,m)=>{
 upperAR(M.gun);lowerAR(M.gun,MF.tan);rail(.135,-.2,.059);hgRound(.32,MF.tan,.023);Cz(.0095,.2,M.steel,0,BORE,-.56,18);const mz=muzzle('brake',-.72);stock('fixed',MF.tan);magGeo('straight',m,M.gun);
 return{sight:scope(-.045,.2,.018,3),muz:V(0,BORE,mz),port:V(.02,.038,-.02),lpose:hgPose(V(0,BORE,-.33),.039)};});
