/* DMR
   Arquivo: jogo/armas/arsenal/6-dmr.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 9: DMR */
addW({name:'DMR',magSize:20,res:100,rof:5,auto:false,sp0:.0012,spH:.016,kick:[.034,.06,.009,.004],snd:snd(2100,280,.62,1.2),hip:V(.11,-.12,-.27),shk:1.3,flash:.1,zoom:.35,adsT:.22,mob:.94,rdur:2.5},(g,m)=>{
 upperAR(M.gun);lowerAR(M.gun,M.poly);rail(.135,-.48,.059);hgOcta(.34,M.gun);Cz(.009,.2,M.steel,0,BORE,-.585,18);const mz=muzzle('flash',-.685);stock('prec',M.poly);magGeo('straight',m,M.poly);
 return{sight:scope(-.05,.23,.02,4),muz:V(0,BORE,mz),port:V(.02,.038,-.02),lpose:hgPose(V(0,BORE,-.34),.038)};});
