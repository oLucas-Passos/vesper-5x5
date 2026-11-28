/* Modelo 3D do fuzil de assalto original
   Arquivo: jogo/armas/modelos/fuzil-original.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- fuzil ---------- */
const gun=new THREE.Group(),rig=new THREE.Group();rig.add(gun);vCam.add(rig);
const G=(geo,mat,x,y,z,rx,ry,rz)=>{const m=mesh(geo,mat,x,y,z,gun,rx,ry,rz);m.castShadow=m.receiveShadow=true;return m;};
const BORE=.035,SIGHT=.099;
G(side([[-.135,.022],[.14,.022],[.14,.056],[-.118,.056],[-.135,.048]],.03,.0025),M.gun);
G(new THREE.BoxGeometry(.003,.016,.058),M.dark,.0158,.036,-.022);G(cylZ(.0068,.03,14),M.gun,.019,.043,.075);G(rbox(.042,.009,.03,.002),M.gun,0,.052,.148);
G(side([[-.13,.022],[.122,.022],[.128,-.012],[.124,-.07],[.05,-.074],[.044,-.02],[-.02,-.02],[-.08,-.012],[-.13,.002]],.026,.0025),M.gun);
G(side([[-.042,-.044],[.036,-.044],[.036,-.05],[-.042,-.05]],.012,.001),M.gun);G(side([[.03,-.02],[.037,-.02],[.037,-.05],[.03,-.05]],.012,.001),M.gun);
G(side([[.001,-.019],[.007,-.019],[.003,-.04],[-.002,-.038]],.006,.0008),M.steel);G(rbox(.004,.006,.024,.0015),M.steel,-.0145,.004,.01);G(cylZ(.004,.006,12).rotateY(Math.PI/2),M.steel,.014,.0,-.05);
G(side([[-.026,-.012],[.016,-.012],[-.012,-.12],[-.046,-.124],[-.058,-.112],[-.046,-.034]],.03,.0045),M.poly);
G(cylZ(.0148,.2,22),M.gun,0,.022,.23);
G(side([[-.215,.044],[-.355,.044],[-.368,.033],[-.368,-.07],[-.352,-.082],[-.295,-.05],[-.215,-.004]],.037,.0045),M.poly);
G(side([[-.36,.046],[-.381,.046],[-.386,-.074],[-.366,-.084]],.042,.003),M.rubber);
{const oc=prof([[-.012,-.023],[.012,-.023],[.022,-.012],[.022,.012],[.012,.023],[-.012,.023],[-.022,.012],[-.022,-.012]]);const g=new THREE.ExtrudeGeometry(oc,{depth:.296,bevelEnabled:true,bevelThickness:.002,bevelSize:.0015,bevelSegments:2});g.translate(0,BORE,-.44);G(g,M.gun);
 for(let i=0;i<5;i++)for(const sx of[-1,1])G(rbox(.003,.009,.032,.0012),M.dark,sx*.0226,BORE,-.19-i*.05);for(let i=0;i<4;i++)G(rbox(.012,.003,.03,.0012),M.dark,0,BORE-.0235,-.21-i*.055);}
G(new THREE.BoxGeometry(.022,.006,.58),M.gun,0,.059,-.15);
{const tg=new THREE.BoxGeometry(.023,.0045,.0052);for(let z=.135;z>-.435;z-=.0102)G(tg,M.gun,0,.0642,z);}
G(cylZ(.0086,.13,18),M.steel,0,BORE,-.505);G(cylZ(.0112,.052,18),M.steel,0,BORE,-.594);for(let i=0;i<3;i++){const a=i*2.1;G(new THREE.BoxGeometry(.004,.004,.03),M.dark,Math.cos(a)*.0108,BORE+Math.sin(a)*.0108,-.6,0,0,a);}
G(side([[.395,.064],[.428,.064],[.424,.1],[.414,.1],[.404,.076]],.016,.0012),M.gun);G(rbox(.02,.008,.03,.002),M.gun,0,.07,.1);
G(rbox(.032,.096,.034,.008,.012),M.poly,0,-.03,-.36,.12);G(rbox(.036,.012,.05,.003),M.gun,0,.009,-.355);
G(rbox(.044,.022,.112,.004),M.gun,0,.078,-.035);G(rbox(.044,.018,.05,.004),M.gun,0,.077,.006);for(const sx of[-1,1])G(rbox(.009,.007,.012,.002),M.rubber,sx*.011,.08,.033);
G(rbox(.046,.006,.064,.002),M.gun,0,.118,-.06);for(const sx of[-1,1])G(rbox(.007,.042,.064,.002),M.gun,sx*.0195,.097,-.06);
mesh(new THREE.PlaneGeometry(.032,.034),M.glass,0,SIGHT,-.058,gun);
const retTex=canvasTex(128,128,(g,w)=>{g.clearRect(0,0,w,w);g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(w/2,w/2,44,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(w/2,w/2,6,0,7);g.fill();});
let reticle=mesh(new THREE.PlaneGeometry(.02,.02),new THREE.MeshBasicMaterial({map:retTex,color:new THREE.Color(3,.22,.14),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),0,SIGHT,-.062,gun);
let mag=new THREE.Group();gun.add(mag);
{const mg=side([[.052,-.016],[.118,-.016],[.126,-.1],[.142,-.188],[.146,-.204],[.076,-.215],[.068,-.2],[.058,-.1]],.023,.0025);const m=mesh(mg,M.poly,0,0,0,mag);m.castShadow=m.receiveShadow=true;
 const bp=mesh(side([[.072,-.206],[.15,-.196],[.152,-.212],[.074,-.222]],.027,.002),M.poly,0,0,0,mag);bp.castShadow=true;for(let i=0;i<3;i++)mesh(rbox(.025,.003,.05,.001),M.dark,0,-.13-i*.022,-.115+i*.006,mag);}
const MUZ=new THREE.Vector3(0,BORE,-.625),PORT=new THREE.Vector3(.02,.038,-.02);
const flashTex=canvasTex(128,128,(g,w)=>{const c=w/2;g.translate(c,c);for(let i=0;i<6;i++){g.rotate(Math.PI/3);const gr=g.createLinearGradient(0,0,c,0);gr.addColorStop(0,'rgba(255,240,210,1)');gr.addColorStop(1,'rgba(255,150,50,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,-6);g.lineTo(c*.95,0);g.lineTo(0,6);g.fill();}
 const r=g.createRadialGradient(0,0,0,0,0,c*.5);r.addColorStop(0,'rgba(255,255,235,1)');r.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=r;g.fillRect(-c,-c,w,w);});
const flashS=new THREE.Sprite(new THREE.SpriteMaterial({map:flashTex,blending:THREE.AdditiveBlending,depthWrite:false,color:new THREE.Color(2.2,1.7,1.2)}));flashS.position.copy(MUZ).add(new THREE.Vector3(0,0,-.03));flashS.visible=false;gun.add(flashS);
