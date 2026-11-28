/* Peças comuns das armas (canos, trilhos, coronhas), miras e poses das mãos
   Arquivo: jogo/armas/arsenal/0-pecas-miras-e-empunhaduras.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- arsenal: 11 armas com empunhaduras próprias ----------
   Cada arma é um grupo no mesmo espaço do fuzil (origem da arma = origem do rig). Os alvos das mãos (RH_/LH)
   são definidos por arma; a IK dos braços com esqueleto segue esses alvos e os dedos são reposados a cada troca. */
rig.add(RH_.root,LH.root,flashS);
const WEAP=[];let CW=null,cwi=-1,lastW=-1,GG=null;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const MF={tan:new THREE.MeshStandardMaterial({color:C('#8a7a5a'),roughness:1,roughnessMap:T.stip.roughnessMap,normalMap:T.stip.normalMap,normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.8}),
 od:new THREE.MeshStandardMaterial({color:C('#464b38'),roughness:1,roughnessMap:T.stip.roughnessMap,normalMap:T.stip.normalMap,normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.8}),
 ss:new THREE.MeshStandardMaterial({color:C('#6f7277'),metalness:.9,roughness:.38,envMapIntensity:1.3,normalMap:T.metal.normalMap,normalScale:new THREE.Vector2(.15,.15)}),
 gun2:M.gun.clone()};MF.gun2.side=THREE.DoubleSide;
const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
const Pf=(pts,w,b,mat)=>sh(mesh(side(pts,w,b),mat,0,0,0,GG));
const Bx=(w,h,d,b,mat,x,y,z,rx,ry,rz)=>sh(mesh(rbox(w,h,d,b),mat,x,y,z,GG,rx,ry,rz));
const Bp=(w,h,d,mat,x,y,z,rz)=>sh(mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z,GG,0,0,rz));
const Cz=(r,l,mat,x,y,z,s)=>sh(mesh(cylZ(r,l,s||20),mat,x,y,z,GG));
const Cn=(rr,rf,l,mat,x,y,z)=>sh(mesh(new THREE.CylinderGeometry(rr,rf,l,24).rotateX(Math.PI/2),mat,x,y,z,GG));
const TG=new THREE.BoxGeometry(.023,.0045,.0052);
function rail(z0,z1,y){Bp(.022,.006,z0-z1,M.gun,0,y,(z0+z1)/2);for(let z=z0-.005;z>z1;z-=.0102)sh(mesh(TG,M.gun,0,y+.0052,z,GG));}
/* empunhaduras: a mão envolve um cilindro (eixo x da mão = indicador→mínimo, z = dorso para fora) */
function wrapPose(c,x,z,R,bk,yw){x=x.clone().normalize();z=z.clone().addScaledVector(x,-z.dot(x)).normalize();let y=new THREE.Vector3().crossVectors(z,x);if(yw){const cs=Math.cos(yw),sn=Math.sin(yw),x2=x.clone().multiplyScalar(cs).addScaledVector(y,sn);y=y.multiplyScalar(cs).addScaledVector(x,-sn);x=x2;}return{q:basis(x,y,z),p:c.clone().addScaledVector(z,R).addScaledVector(y,-(bk==null?.066:bk))};}
const gripPose=(c,rk,R)=>wrapPose(c,V(0,-Math.cos(rk),Math.sin(rk)),V(1,0,0),R||.03);
const KPV=V(0,.085,-.003),HGP={k:250,f:40,t:[-.7,.4,0,.3,.2]},HGY=V(),HGZ=V();
function hgPose(c,R){const r=R-.016,a=HGP.k*Math.PI/180,f=HGP.f*Math.PI/180,rad=V(Math.cos(a),Math.sin(a),0),tg=V(-Math.sin(a),Math.cos(a),0);
 const y=tg.multiplyScalar(Math.cos(f)).add(V(0,0,-Math.sin(f))).normalize(),z=rad.clone();z.addScaledVector(y,-z.dot(y)).normalize();const x=new THREE.Vector3().crossVectors(y,z),q=basis(x,y,z);
 const K=c.clone().addScaledVector(rad,r+.011);return{q,cyl:[{p:c.clone(),d:V(0,0,1),r:r+.0015}],p:K.sub(KPV.clone().applyQuaternion(q)),t:HGP.t.slice(),c:mcurl(r+.012,false,.35,.04)};}
const vfgPose=(c,rk)=>Object.assign(wrapPose(c,V(0,Math.cos(rk),Math.sin(rk)),V(-1,0,0),.031),{cyl:[{p:V(0,-.03,c.z),d:V(0,Math.cos(rk),Math.sin(rk)),r:.0175},{p:V(0,BORE,c.z),d:V(0,0,1),r:.025}]});
const cupPose=(c,rk)=>wrapPose(c,V(0,Math.cos(rk),-Math.sin(rk)),V(-1,0,-.2),.046,.055);
function mcurl(R,trig,b0,bi){const c=[[.1,.06,.035],[.11,.065,.035],[.105,.06,.032],[.085,.045,.028]].map((f,i)=>[b0+i*bi,Math.min(1.5,(f[0]/2+f[1]/2)/R),Math.min(1.2,(f[1]/2+f[2]/2)/R)]);if(trig)c[0]=[.18,.55,.3];return c;}
/* miras */
const dotTex=canvasTex(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,0,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.9)');r.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,w);});
const dotMat=new THREE.MeshBasicMaterial({map:dotTex,color:new THREE.Color(3,.25,.12),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
const scopeRT=new THREE.WebGLRenderTarget(512,512),scopeCam=new THREE.PerspectiveCamera(10,1,.05,60);
const lensMat=new THREE.MeshBasicMaterial({map:scopeRT.texture,toneMapped:false});
const sRetTex=canvasTex(512,512,(g,w)=>{const c=w/2;g.clearRect(0,0,w,w);const r=g.createRadialGradient(c,c,c*.74,c,c,c);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=r;g.fillRect(0,0,w,w);
 g.strokeStyle='rgba(0,0,0,.92)';g.lineWidth=2.5;g.beginPath();g.moveTo(0,c);g.lineTo(w,c);g.moveTo(c,0);g.lineTo(c,w);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(0,c);g.lineTo(c-80,c);g.moveTo(c+80,c);g.lineTo(w,c);g.moveTo(c,c+80);g.lineTo(c,w);g.stroke();
 g.fillStyle='#000';for(let i=1;i<6;i++)for(const s of[-1,1]){g.beginPath();g.arc(c+s*i*13,c,2.4,0,7);g.fill();g.beginPath();g.arc(c,c+s*i*13,2.4,0,7);g.fill();}g.fillStyle='#ff2a1c';g.beginPath();g.arc(c,c,2.6,0,7);g.fill();});
const sRetMat=new THREE.MeshBasicMaterial({map:sRetTex,transparent:true,depthWrite:false,toneMapped:false});
function irons(zr,zf,y){Bx(.024,.016,.02,.003,M.gun,0,y-.012,zr);sh(mesh(new THREE.TorusGeometry(.0048,.0019,8,18),M.gun,0,y,zr,GG));
 Pf([[-zf-.012,y-.026],[-zf+.012,y-.026],[-zf+.004,y-.007],[-zf-.004,y-.007]],.012,.001,M.gun);Bp(.0032,.011,.0032,M.dark,0,y-.004,zf);return{y,ez:zr,ret:null,nm:'MIRA DE FERRO'};}
function redDot(z){const y=.092;Bx(.026,.012,.044,.003,M.gun,0,.071,z);Bx(.012,.012,.03,.002,M.gun,0,.079,z);sh(mesh(new THREE.CylinderGeometry(.0168,.0168,.044,24,1,true).rotateX(Math.PI/2),MF.gun2,0,y,z,GG));
 for(const s of[-1,1])sh(mesh(new THREE.TorusGeometry(.0168,.0024,8,24),M.gun,0,y,z+s*.022,GG));Bx(.012,.01,.012,.002,M.gun,.019,y,z);
 mesh(new THREE.CircleGeometry(.0155,24),MCO,0,y,z-.019,GG);for(let i=0;i<5;i++)sh(mesh(new THREE.CylinderGeometry(.0072,.0072,.0012,16).rotateZ(Math.PI/2),M.dark,.026+i*.0017,y,z,GG));const ret=mesh(new THREE.PlaneGeometry(.0055,.0055),dotMat,0,y,z-.017,GG);return{y,ez:z+.022,ret,nm:'PONTO VERMELHO'};}
function holo(dz){const y=SIGHT;Bx(.044,.022,.112,.004,M.gun,0,.078,-.035+dz);Bx(.044,.018,.05,.004,M.gun,0,.077,.006+dz);for(const sx of[-1,1])Bx(.009,.007,.012,.002,M.rubber,sx*.011,.08,.033+dz);
 Bx(.046,.006,.064,.002,M.gun,0,.118,-.06+dz);for(const sx of[-1,1])Bx(.007,.042,.064,.002,M.gun,sx*.0195,.097,-.06+dz);mesh(new THREE.PlaneGeometry(.032,.034),M.glass,0,y,-.058+dz,GG);
 const ret=mesh(new THREE.PlaneGeometry(.02,.02),reticle.material,0,y,-.062+dz,GG);return{y,ez:-.03+dz,ret,nm:'HOLO'};}
function scope(zc,L,bR,zoom){const y=.1,ez=zc+L/2,oz=zc-L/2;Cn(.019,.0145,.05,M.gun,0,y,ez-.025);Cz(.0127,L-.12,M.gun,0,y,zc+.005,24);Cn(.0127,bR,.04,M.gun,0,y,oz+.07);Cz(bR,.05,M.gun,0,y,oz+.025,28);
 Bx(.03,.027,.044,.004,M.gun,0,y,zc+.01);sh(mesh(new THREE.CylinderGeometry(.0095,.0095,.018,18),M.gun,0,y+.021,zc+.01,GG));sh(mesh(new THREE.CylinderGeometry(.0095,.0095,.018,18).rotateZ(Math.PI/2),M.gun,.021,y,zc+.01,GG));
 for(const z of[zc+L*.2,zc-L*.17]){Cz(.0148,.017,M.gun,0,y,z,24);Bx(.022,.032,.017,.003,M.gun,0,.08,z);Bx(.03,.009,.02,.002,M.gun,0,.069,z);}
 mesh(new THREE.CircleGeometry(bR*.88,28),MCO,0,y,oz-.001,GG,0,Math.PI,0);Cz(.0158,.024,M.gun,0,y,ez-.066,24);for(let i=0;i<7;i++)sh(mesh(new THREE.TorusGeometry(.0159,.0009,6,24),M.dark,0,y,ez-.056-i*.0035,GG));for(const a of[.02,-.02])sh(mesh(new THREE.TorusGeometry(bR+.0004,.0012,6,28),M.dark,0,y,oz+.025+a,GG));const lens=mesh(new THREE.CircleGeometry(.0158,40),lensMat,0,y,ez+.0006,GG);mesh(new THREE.CircleGeometry(.0158,40),sRetMat,0,y,ez+.0012,GG);
 return{y,ez,ret:null,scope:{lens,r:.0158,zoom},nm:'LUNETA '+zoom+'X'};}
/* peças tipo AR */
const CX=(r,l,mat,x,y,z,sg)=>sh(mesh(new THREE.CylinderGeometry(r,r,l,sg||14).rotateZ(Math.PI/2),mat,x,y,z,GG));
const SP=(r,mat,x,y,z,sx,sy,sz)=>{const m=sh(mesh(new THREE.SphereGeometry(r,12,9),mat,x,y,z,GG));if(sx)m.scale.set(sx,sy,sz);return m;};
const MW=new THREE.MeshStandardMaterial({color:C('#e8e6dc'),roughness:.5,emissive:C('#5a5a52')});
const MCO=new THREE.MeshStandardMaterial({color:C('#35584a'),metalness:.95,roughness:.05,transparent:true,opacity:.62,envMapIntensity:2.4,depthWrite:false});
function pins(x,ps){for(const[y,z]of ps)CX(.0032,.003,M.steel,x,y,z,12);}
function gasBlock(z){Bx(.022,.026,.024,.003,M.gun,0,BORE-.001,z);for(const d of[-.006,.006])CX(.0026,.0235,M.steel,0,BORE-.009,z+d,10);}

function upperAR(mat){Pf([[-.135,.022],[.14,.022],[.14,.056],[-.118,.056],[-.135,.048]],.03,.0025,mat);
 Bp(.002,.017,.06,M.dark,.0153,.036,-.022);Bp(.003,.011,.044,M.steel,.0146,.037,-.02);for(let i=0;i<3;i++)Bp(.0032,.0016,.006,M.dark,.0158,.033+i*.004,-.036);
 Bx(.0024,.019,.062,.0008,mat,.0212,.021,-.022,0,0,.6);Bx(.009,.022,.022,.003,mat,.0172,.041,.018);
 Cz(.0068,.03,mat,.019,.043,.075,14);Cz(.0074,.007,M.steel,.019,.043,.093,14);Bx(.042,.008,.014,.002,mat,0,.053,.146);Bx(.012,.006,.03,.002,mat,0,.051,.126);
 Bp(.0312,.0014,.27,M.dark,0,.0222,0);pins(.0152,[[.03,.118]]);pins(-.0152,[[.03,.118]]);}
function upperSMG(mat){Bx(.034,.05,.25,.004,mat,0,.034,-.005);Bx(.014,.007,.2,.002,mat,0,.062,-.01);Bx(.012,.008,.014,.002,M.dark,-.022,.046,-.09);Bp(.003,.014,.05,M.dark,.0172,.036,-.01);}
function upperBolt(mat){Cz(.019,.26,mat,0,BORE,-.005,26);Cz(.0145,.035,mat,0,BORE,.14,20);Bx(.03,.012,.2,.003,mat,0,.016,-.01);}
function lowerAR(mL,mG,noWell){Pf(noWell?[[-.13,.022],[.13,.022],[.13,.0],[.12,-.02],[-.02,-.02],[-.08,-.012],[-.13,.002]]:[[-.13,.022],[.122,.022],[.128,-.012],[.124,-.07],[.05,-.074],[.044,-.02],[-.02,-.02],[-.08,-.012],[-.13,.002]],.026,.0025,mL);
 Pf([[-.042,-.044],[.036,-.044],[.036,-.05],[-.042,-.05]],.012,.001,mL);Pf([[.03,-.02],[.037,-.02],[.037,-.05],[.03,-.05]],.012,.001,mL);
 Pf([[.001,-.019],[.007,-.019],[.003,-.04],[-.002,-.038]],.006,.0008,M.steel);Pf([[-.026,-.012],[.016,-.012],[-.012,-.12],[-.046,-.124],[-.058,-.112],[-.046,-.034]],.03,.0045,mG);
 for(let i=1;i<4;i++){const t=i/4;SP(.0072,mG,0,-.012-.108*t,-.018+.028*t,2.05,1,1);}Bx(.032,.007,.04,.002,mG,0,-.121,.042,-.25);
 if(!noWell)Bx(.03,.006,.09,.002,mL,0,-.072,-.086);
 CX(.0045,.004,M.steel,.0142,.003,-.036);Bx(.003,.018,.009,.001,mL,-.0142,.011,-.032);CX(.0052,.003,M.steel,-.0142,.004,.032);Bx(.0025,.0045,.022,.001,M.steel,-.0152,.004,.025,.35);CX(.004,.003,M.steel,.0142,.004,.032);
 pins(.0142,[[.014,-.112],[.014,.112]]);pins(-.0142,[[.014,-.112],[.014,.112]]);CX(.0065,.004,M.steel,-.0132,.0,.122);}
function stock(t,m){if(t==='ar'){Cz(.0148,.2,M.gun,0,.022,.23);for(let i=0;i<7;i++)sh(mesh(new THREE.TorusGeometry(.0149,.0011,6,22),M.gun,0,.022,.16+i*.024,GG));Cz(.018,.012,M.steel,0,.022,.142,8);
  Pf([[-.215,.044],[-.355,.044],[-.368,.033],[-.368,-.07],[-.352,-.082],[-.295,-.05],[-.215,-.004]],.037,.0045,m);Bx(.04,.013,.07,.004,m,0,.05,.29);Bp(.0385,.012,.03,M.dark,0,-.05,.33);Bx(.008,.006,.05,.002,m,0,-.008,.255);
  Pf([[-.36,.046],[-.381,.046],[-.386,-.074],[-.366,-.084]],.042,.003,M.rubber);for(let i=0;i<5;i++)Bp(.0425,.0018,.004,M.dark,0,.03-i*.024,.385);}
 else if(t==='fixed'){Pf([[-.13,.054],[-.37,.042],[-.37,-.08],[-.335,-.086],[-.2,-.036],[-.13,-.02]],.036,.005,m);Pf([[-.366,.044],[-.386,.044],[-.386,-.084],[-.366,-.088]],.04,.003,M.rubber);
  for(let i=0;i<5;i++)Bp(.0405,.0018,.004,M.dark,0,.03-i*.024,.387);Bp(.0365,.0016,.2,M.dark,0,.035,.25);CX(.0065,.004,M.steel,-.017,-.04,.33);Bp(.037,.01,.025,M.dark,0,-.06,.3);}
 else if(t==='prec'){Bx(.026,.022,.28,.003,m,0,.032,.27);Bx(.03,.026,.13,.005,m,0,.061,.27);for(const z of[.23,.31])CX(.006,.034,M.steel,0,.05,z,12);Pf([[-.13,-.006],[-.2,-.03],[-.37,-.062],[-.37,-.078],[-.19,-.046],[-.13,-.026]],.024,.003,m);
  Bx(.038,.15,.024,.005,M.rubber,0,-.006,.41);for(let i=0;i<6;i++)Bp(.0385,.0018,.004,M.dark,0,.05-i*.022,.422);Bx(.016,.05,.012,.002,M.gun,0,-.045,.375);Cz(.006,.06,M.steel,0,-.07,.36,10);Bx(.03,.012,.02,.003,M.gun,0,-.1,.36);
  for(let i=0;i<3;i++)Bp(.0265,.012,.04,M.dark,0,.032,.17+i*.06);}
 else{Bx(.014,.014,.03,.003,M.steel,-.012,.012,.125);for(const y of[.014,-.01])Cz(.0042,.25,M.steel,-.025,y,.0,10);Bx(.008,.06,.04,.003,M.steel,-.027,.002,-.125);Bx(.006,.064,.044,.002,M.rubber,-.032,.002,-.125);}}
function hgOcta(L,m){const oc=prof([[-.012,-.023],[.012,-.023],[.022,-.012],[.022,.012],[.012,.023],[-.012,.023],[-.022,.012],[-.022,-.012]]);const g=new THREE.ExtrudeGeometry(oc,{depth:L,bevelEnabled:true,bevelThickness:.002,bevelSize:.0015,bevelSegments:2});g.translate(0,BORE,-.142-L);sh(mesh(g,m,0,0,0,GG));
 for(let i=0;i<Math.floor((L-.04)/.05);i++){const z=-.19-i*.05;for(const sx of[-1,1]){Bx(.003,.009,.032,.0012,M.dark,sx*.0226,BORE,z);Bx(.003,.0075,.032,.0012,M.dark,sx*.016,BORE-.016,z,0,0,sx*.785);}Bx(.012,.003,.032,.0012,M.dark,0,BORE-.0235,z);}
 Cz(.0215,.006,M.gun,0,BORE,-.145,8);CX(.006,.004,M.steel,-.0228,BORE,-.165);}
function hgRound(L,m,r){r=r||.022;Cz(r,L,m,0,BORE,-.142-L/2,26);for(let i=0;i<Math.floor((L-.03)/.045);i++)for(const a of[0,Math.PI,-Math.PI/2,-Math.PI/4,-3*Math.PI/4])Bx(.004,.0065,.024,.0015,M.dark,Math.cos(a)*(r+.0002),BORE+Math.sin(a)*(r+.0002),-.175-i*.045,0,0,a);
 Cz(r+.0014,.009,M.gun,0,BORE,-.147,26);Cz(r-.0015,.006,M.gun,0,BORE,-.143-L,26);Bp(.012,.004,.07,M.gun,0,BORE-r-.002,-.142-L+.05);CX(.006,.004,M.steel,-r-.001,BORE,-.17);}
function muzzle(t,z){if(t!=='supp')mesh(new THREE.CircleGeometry(.0042,14),M.dark,0,BORE,z-.0008,GG,0,Math.PI,0);if(t==='flash'){Cz(.0112,.052,M.steel,0,BORE,z+.026);for(let i=0;i<3;i++){const a=i*2.1;Bp(.004,.004,.03,M.dark,Math.cos(a)*.0108,BORE+Math.sin(a)*.0108,z+.025,a);}}
 else if(t==='brake'){Bx(.034,.026,.062,.004,M.gun,0,BORE,z+.031);for(let i=0;i<3;i++)Bp(.036,.012,.0065,M.dark,0,BORE+.002,z+.012+i*.015);}
 else if(t==='supp'){Cz(.019,.17,M.gun,0,BORE,z+.085,26);Cz(.0175,.003,M.dark,0,BORE,z-.0005,26);}
 return z-.012;}
function bipod(z){Bx(.032,.016,.024,.003,M.gun,0,BORE-.031,z);for(const sx of[-1,1])Bx(.008,.009,.19,.002,M.gun,sx*.0085,BORE-.037,z+.1);}
function vfg(z,m){Bx(.032,.096,.034,.008,m,0,-.03,z,.12);Bx(.036,.012,.05,.003,M.gun,0,.009,z+.005);}
function magGeo(t,mag,m){const g0=GG;GG=mag;
 if(t==='curved'){Pf([[.052,-.016],[.118,-.016],[.126,-.1],[.142,-.188],[.146,-.204],[.076,-.215],[.068,-.2],[.058,-.1]],.023,.0025,m);for(let i=0;i<4;i++)CX(.0021,.0236,M.dark,0,-.05-i*.03,-.066-i*.0025,8);Pf([[.072,-.206],[.15,-.196],[.152,-.212],[.074,-.222]],.027,.002,m);for(let i=0;i<3;i++)Bx(.025,.003,.05,.001,M.dark,0,-.13-i*.022,-.115+i*.006);}
 else if(t==='straight'){Pf([[.05,-.016],[.122,-.016],[.13,-.15],[.058,-.154]],.028,.0025,m);for(let i=0;i<3;i++)Bx(.0295,.003,.055,.001,M.dark,0,-.045-i*.03,-.088-i*.0025);Pf([[.054,-.15],[.134,-.146],[.136,-.162],[.056,-.166]],.032,.002,m);}
 else if(t==='stick'){Pf([[.052,-.016],[.09,-.016],[.104,-.21],[.066,-.214]],.021,.002,m);Pf([[.062,-.21],[.108,-.206],[.11,-.22],[.064,-.224]],.025,.002,m);}
 else if(t==='box'){Pf([[.048,-.016],[.13,-.016],[.13,-.03],[.15,-.035],[.15,-.15],[.04,-.15],[.04,-.035],[.048,-.03]],.07,.006,m);Bx(.072,.012,.08,.003,M.dark,0,-.09,-.095);}
 else{Pf([[.052,-.016],[.118,-.016],[.118,-.064],[.052,-.066]],.03,.002,m);}
 GG=g0;}
function addW(o,build){const g=new THREE.Group();g.visible=false;rig.add(g);GG=g;const mag=new THREE.Group();g.add(mag);const r=build(g,mag)||{};GG=null;
 const w=Object.assign({g,mag,ammo:o.magSize,res:o.res,shR:V(.2,-.25,.08),shL:V(-.19,-.26,-.17),zoom:.3,adsT:.16,mob:1,shell:1,flash:.09,shk:1,pellets:1,pel:0,rtype:'mag',rdur:2.35,act:null,lgrab:V(-.035,-.17,-.1)},o,r);
 if(!w.rp){const gp=gripPose(w.gc||V(0,-.068,.02),w.grk==null?.25:w.grk,w.gR);w.rp=gp.p;w.rq=gp.q;}
 {const rk=w.grk==null?.25:w.grk;w.rcyl=w.rcyl||[{p:(w.gc||V(0,-.068,.02)).clone(),d:V(0,-Math.cos(rk),Math.sin(rk)),r:.019*((w.gR||.03)/.03)}];}w.rc=w.rc||mcurl((w.gR||.03),true,.42,.06);w.rt=w.rt||[.25,.55,0,.25,.2];
 const lp=w.lpose;w.lp=lp.p;w.lq=lp.q;w.lc=w.lc||lp.c||mcurl(.03,false,.52,.05);w.lt=w.lt||lp.t||[.15,.45,0,.2,.15];w.lcyl=w.lcyl||lp.cyl||null;
 const s=w.sight;w.sightY=s.y;w.ret=s.ret;w.scope=s.scope||null;
 if(!w.ads){const eye=s.scope?.068:s.ret?.21:.13;w.ads=V(0,-s.y,-eye-s.ez);}
 w.label=(w.name+' · '+s.nm).toUpperCase();
 WEAP.push(w);return w;}
const snd=(hi,lo,v,len)=>()=>{nz(hi,.12,v);nz(lo,.22*len,v*.75);tone(110/len,.12*len,v*.45,'sine');};
