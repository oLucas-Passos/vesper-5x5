/* Pistola 9mm, Pistola automática e Pistola .50
   Arquivo: jogo/armas/arsenal/1-pistolas.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* 1-3: pistolas */
function pistol(o,mag){const s=o.s||1,sc=p=>p.map(([a,b])=>[a*s,b*s]),S=v=>v*s,mF=o.frame||M.poly,mS=o.slideMat||M.gun,base=GG;
 Pf(sc([[-.06,.02],[.112,.02],[.112,.006],[.06,-.002],[.03,-.006],[-.02,-.006],[-.06,.0]]),S(.026),.002,mF);
 Pf(sc([[-.012,.0],[-.068,.006],[-.085,.005],[-.085,-.001],[-.072,-.03],[-.09,-.1],[-.086,-.108],[-.04,-.108],[-.036,-.1],[-.02,-.03],[-.012,-.012]]),S(.03),S(.0035),mF);
 for(let i=1;i<4;i++){const t=i/4.2;SP(S(.0068),mF,0,S(-.016-.08*t),S(.012+.022*t),2.2,1,1);}Bx(S(.035),S(.008),S(.054),S(.003),mF,0,S(-.104),S(.064),-.25);
 for(let i=0;i<6;i++)for(const sx of[-1,1])Bp(.0012,S(.0028),S(.026),M.dark,sx*S(.0152),S(-.034-i*.011),S(.062+i*.0028));
 Pf(sc([[-.012,-.028],[.038,-.028],[.042,-.022],[.042,.0],[.035,.0],[.035,-.021],[-.012,-.022]]),S(.012),.0012,mF);Pf(sc([[.004,-.004],[.011,-.004],[.007,-.022],[.002,-.021]]),S(.006),.0008,M.steel);Bp(S(.0016),S(.011),S(.0016),M.dark,0,S(-.013),S(-.0085));
 for(let i=0;i<3;i++)Bp(S(.0225),S(.0022),S(.006),M.dark,0,S(-.005),S(-.07-i*.012));
 Bx(S(.003),S(.006),S(.032),.0008,M.dark,-S(.0145),S(.019),S(-.018));Bx(S(.003),S(.005),S(.009),.0008,M.dark,-S(.0145),S(.012),S(-.05));Bx(S(.004),S(.008),S(.009),.0012,M.dark,-S(.0158),S(-.012),S(.018));
 const sl=new THREE.Group();base.add(sl);GG=sl;
 Pf(sc([[-.08,.018],[.115,.018],[.115,.046],[.108,.053],[-.074,.053],[-.08,.046]]),S(.026),S(.0028),mS);
 for(let i=0;i<7;i++)for(const sx of[-1,1])Bp(.001,S(.024),S(.0022),M.dark,sx*S(.0131),S(.036),S(.048+i*.0045));
 for(let i=0;i<4;i++)for(const sx of[-1,1])Bp(.001,S(.016),S(.0022),M.dark,sx*S(.0131),S(.04),S(-.074-i*.0045));
 Bp(S(.0108),S(.002),S(.03),M.dark,S(.005),S(.0538),S(-.012));Bp(S(.0094),S(.0018),S(.026),M.steel,S(.005),S(.0546),S(-.012));Bp(.0012,S(.004),S(.022),M.dark,S(.0132),S(.046),S(-.012));
 for(const sx of[-1,1]){Bp(S(.0075),S(.008),S(.009),M.dark,sx*S(.0068),S(.0575),S(.068));SP(S(.0013),MW,sx*S(.0068),S(.0592),S(.0634));}Bp(S(.022),S(.003),S(.009),M.dark,0,S(.0545),S(.068));
 Bp(S(.004),S(.008),S(.005),M.dark,0,S(.057),S(-.104));SP(S(.0014),MW,0,S(.0595),S(-.1016));
 Cz(S(.0066),S(.006),M.steel,0,S(.035),S(-.117),16);Cz(S(.0042),S(.004),M.steel,0,S(.0255),S(-.1165),12);
 GG=base;let mz=S(-.122);if(o.comp){Bx(S(.028),S(.034),S(.032),S(.003),mS,0,S(.036),S(-.133));for(let i=0;i<2;i++)Bp(S(.012),S(.004),S(.006),M.dark,0,S(.054),S(-.128-i*.011));mz=S(-.152);}
 else mesh(new THREE.CircleGeometry(S(.0042),14),M.dark,0,S(.035),S(-.1205),GG,0,Math.PI,0);
 if(o.light){Bx(S(.03),S(.026),S(.05),S(.004),M.poly,0,S(-.012),S(-.09));mesh(new THREE.CircleGeometry(S(.009),18),MCO,0,S(-.012),S(-.1155),GG,0,Math.PI,0);}
 const e=o.ext?.055:0;GG=mag;Pf(sc([[-.024,-.006],[-.066,-.006],[-.083-e*.2,-.104-e],[-.042-e*.2,-.104-e]]),S(.022),.002,M.dark);Pf(sc([[-.04-e*.2,-.104-e],[-.088-e*.2,-.104-e],[-.09-e*.2,-.115-e],[-.038-e*.2,-.115-e]]),S(.031),.002,mF);GG=base;
 const gc=V(0,S(-.05),S(.052)),rk=.25;
 return{slide:sl,ads:V(0,-S(.0615),-.4-S(.068)),sight:{y:S(.0615),ez:S(.068),ret:null,nm:'MIRA DE FERRO'},gc,grk:rk,gR:.03*s,muz:V(0,S(.035),mz),port:V(S(.012),S(.05),S(-.012)),lgrab:V(-.01,S(-.17)-e,S(.085)),lpose:cupPose(V(0,S(-.058),S(.03)),rk)};}
const PST={shR:V(.16,-.26,-.04),shL:V(-.16,-.26,-.04),hip:V(.1,-.115,-.4),zoom:.18,adsT:.12,mob:1.08,shell:.75,flash:.07,rtype:'mag',rdur:1.7,lc:mcurl(.048,false,.5,.05),lt:[-.6,.2,0,.1,.05],rt:[-.6,.2,0,.1,.05]};
addW(Object.assign({},PST,{name:'Pistola 9mm',magSize:17,res:85,rof:7,auto:false,sp0:.004,spH:.011,kick:[.03,.05,.006,.004],snd:snd(3000,520,.4,.9)}),(g,m)=>pistol({},m));
addW(Object.assign({},PST,{name:'Pistola automática',magSize:25,res:125,rof:17,auto:true,sp0:.007,spH:.016,kick:[.018,.03,.0032,.006],snd:snd(3300,560,.36,.85)}),(g,m)=>pistol({ext:true,comp:true,frame:MF.tan,light:true},m));
addW(Object.assign({},PST,{name:'Pistola .50',magSize:7,res:42,rof:2.8,auto:false,sp0:.003,spH:.01,kick:[.06,.13,.017,.008],shk:1.6,shell:1,flash:.11,snd:snd(1700,230,.62,1.4),rdur:1.9}),(g,m)=>pistol({s:1.16,slideMat:MF.ss},m));
