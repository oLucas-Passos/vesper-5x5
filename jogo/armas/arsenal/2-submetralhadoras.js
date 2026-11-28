/* Sub compacta e Sub tática
   Arquivo: jogo/armas/arsenal/2-submetralhadoras.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 4-5: submetralhadoras */
addW({name:'Sub compacta',magSize:32,res:160,rof:15,auto:true,sp0:.006,spH:.012,kick:[.014,.02,.0026,.004],snd:snd(2900,460,.4,.85),hip:V(.1,-.12,-.26),shell:.75,flash:.07,mob:1.06,adsT:.13,rdur:2.1,lgrab:V(-.03,-.19,-.08)},(g,m)=>{
 upperSMG(M.gun);lowerAR(M.gun,M.poly);hgRound(.11,M.poly,.021);Cz(.0075,.07,M.steel,0,BORE,-.29,16);Cz(.0095,.014,M.steel,0,BORE,-.322,16);stock('fold');magGeo('stick',m,M.dark);
 return{sight:irons(.1,-.235,.078),muz:V(0,BORE,-.33),port:V(.02,.04,-.01),lpose:hgPose(V(0,BORE,-.205),.037)};});
addW({name:'Sub tática',magSize:30,res:150,rof:13,auto:true,sp0:.005,spH:.011,kick:[.013,.018,.0024,.0035],snd:()=>{nz(1300,.07,.2);nz(420,.12,.14);tone(160,.05,.08,'sine');},hip:V(.1,-.12,-.27),shell:.8,flash:.03,mob:1.04,adsT:.14,rdur:2.2},(g,m)=>{
 upperSMG(M.poly);lowerAR(M.poly,M.poly);rail(.11,-.13,.059);hgOcta(.15,M.poly);Cz(.0078,.03,M.steel,0,BORE,-.305,16);muzzle('supp',-.32);stock('ar',M.poly);magGeo('straight',m,M.poly);
 return{sight:redDot(-.02),muz:V(0,BORE,-.5),port:V(.02,.04,-.01),lpose:hgPose(V(0,BORE,-.235),.038)};});
