/* Sniper de ferrolho
   Arquivo: jogo/armas/arsenal/7-sniper.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 10: sniper de ferrolho */
addW({name:'Sniper de ferrolho',magSize:5,res:30,rof:1.2,auto:false,sp0:.0003,spH:.06,kick:[.08,.12,.03,.01],shk:2.2,snd:snd(1400,160,.88,1.8),hip:V(.11,-.12,-.27),flash:.13,shell:1.2,zoom:.35,adsT:.28,mob:.88,rdur:2.6,act:'bolt',actDur:1.05,lgrab:V(-.03,-.13,-.09)},(g,m)=>{
 upperBolt(M.gun);rail(.11,-.12,.059);lowerAR(MF.od,MF.od,true);hgRound(.38,MF.od,.024);Cz(.0115,.3,M.steel,0,BORE,-.67,20);for(let i=0;i<6;i++)for(const a of[0,Math.PI/2,Math.PI,-Math.PI/2])Bp(.0025,.0025,.2,M.dark,Math.cos(a)*.0112,BORE+Math.sin(a)*.0112,-.67,a);
 const mz=muzzle('brake',-.82);stock('prec',MF.od);magGeo('bolt',m,M.poly);bipod(-.63);for(const sx of[-1,1])Bx(.012,.006,.016,.002,M.rubber,sx*.0085,BORE-.037,-.44);
 const bolt=new THREE.Group();bolt.position.set(0,BORE,0);g.add(bolt);const g0=GG;GG=bolt;Cz(.011,.11,M.steel,0,0,.07,18);sh(mesh(new THREE.CylinderGeometry(.0042,.0042,.036,10).rotateZ(Math.PI/2),M.steel,.03,0,.078,GG));sh(mesh(new THREE.SphereGeometry(.0085,14,10),M.dark,.05,-.002,.078,GG));GG=g0;
 return{bolt,sight:scope(-.06,.3,.025,8),muz:V(0,BORE,mz),port:V(.02,.04,.0),lpose:hgPose(V(0,BORE,-.31),.04)};});
