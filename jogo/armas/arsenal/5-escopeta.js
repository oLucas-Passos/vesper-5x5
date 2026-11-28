/* Escopeta 12 (pump)
   Arquivo: jogo/armas/arsenal/5-escopeta.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 8: escopeta pump */
addW({name:'Escopeta 12',magSize:8,res:40,rof:1.25,auto:false,sp0:.004,spH:.01,pellets:9,pel:.055,kick:[.07,.15,.02,.01],shk:2,snd:snd(1500,180,.78,1.6),hip:V(.11,-.12,-.27),shell:1.5,flash:.14,zoom:.22,adsT:.18,mob:.97,rtype:'shell',act:'pump',actDur:.6},(g,m)=>{
 Pf([[-.135,.012],[.1,.012],[.1,.062],[-.12,.062],[-.135,.052]],.034,.003,M.gun);Bp(.003,.018,.045,M.dark,.0172,.044,-.02);Bp(.02,.004,.05,M.dark,0,.0105,-.03);
 lowerAR(M.gun,M.poly,true);Cz(.0115,.62,M.steel,0,.042,-.41,20);Cz(.0148,.13,M.gun,0,.044,-.175,20);for(let i=0;i<4;i++)for(const sx of[-1,1])Bx(.003,.008,.018,.001,M.dark,sx*.0148,.046,-.13-i*.03);CX(.0042,.034,M.steel,0,.008,.028);Bp(.0345,.0016,.2,M.dark,0,.03,-.015);mesh(new THREE.CircleGeometry(.0085,14),M.dark,0,.042,-.7205,GG,0,Math.PI,0);Bp(.008,.004,.6,M.gun,0,.0555,-.41);Cz(.0105,.5,M.gun,0,.015,-.35,18);Cz(.012,.02,M.gun,0,.015,-.6,18);Bx(.026,.05,.02,.004,M.gun,0,.028,-.575);
 const pump=new THREE.Group();g.add(pump);const g0=GG;GG=pump;Cz(.0235,.15,M.poly,0,.02,-.32,24);for(let i=0;i<6;i++)sh(mesh(new THREE.TorusGeometry(.0236,.0017,6,24),M.dark,0,.02,-.265-i*.022,GG));GG=g0;
 Bx(.012,.012,.03,.002,M.gun,0,.062,-.69);Bx(.022,.012,.03,.002,M.gun,0,.066,.06);const sg=irons(.06,-.69,.088);
 stock('fixed',M.poly);
 return{pump,sight:sg,muz:V(0,.042,-.73),port:V(.02,.045,-.02),lpose:hgPose(V(0,.02,-.32),.04),lgrab:V(-.04,-.06,-.04)};});
