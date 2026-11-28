// Barreira de concreto e camada de detalhes — mapa/6-objetos/barreira-de-concreto.js
/* barreira de concreto (tipo New Jersey, 1,05 m): agachado cobre, em pé dá para atirar por cima */
const BARG=(()=>{const s=new THREE.Shape(),P=[[-.3,0],[.3,0],[.3,.08],[.13,.3],[.09,1.05],[-.09,1.05],[-.13,.3],[-.3,.08]];s.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)s.lineTo(P[i][0],P[i][1]);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false});g.translate(0,0,-1.3);g.rotateY(PI/2);return g;})();
function barrier(x,z,ry,y0){y0=y0||0;const M=AT(x,y0,z,ry);geo(MAT.conc,BARG,M);for(const s of[-1,1])tb(MAT.red,M,0,.86,s*.103,2.1,.09,.012);tb(MAT.dark,M,0,.012,0,2.62,.024,.62);
 const c=Math.abs(Math.sin(ry))>.5,hx=c?.3:1.3,hz=c?1.3:.3;col(x-hx,y0,z-hz,x+hx,y0+1.05,z+hz);PROPLOG.push(['barreira',x,z,ry,y0]);}
function dumpster(x,z,ry,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,ry);tb(MAT.binG,M,0,.7,0,1.8,1.05,1.1);tb(MAT.dark,M,0,1.27,-.05,1.82,.08,1.15,0,.1);for(const sx of[-.75,.75])for(const sz of[-.42,.42])tc(MAT.rubber,M,sx,.08,sz,.08,.06,8,null,PI/2);const c=Math.abs(Math.sin(ry))>.5;col(x-(c?.58:.94),y0,z-(c?.94:.58),x+(c?.58:.94),y0+1.35,z+(c?.94:.58));}
function wallLamp(x,y,z,ry){const M=AT(x,y,z,ry);tb(MAT.iron,M,0,0,.18,.04,.04,.36);tc(MAT.iron,M,0,.05,.36,.1,.06,6,.05);tc(MAT.lampE,M,0,-.12,.36,.09,.26,6,.07);tc(MAT.iron,M,0,-.28,.36,.1,.04,6);glow(x+Math.sin(ry)*.36,y-.12,z+Math.cos(ry)*.36,1.1);}
function cable(a,b,sag){const m=a.clone().add(b).multiplyScalar(.5);m.y-=sag;const c=new THREE.QuadraticBezierCurve3(a,m,b),g=new THREE.TubeGeometry(c,16,.012,4,false);geo(MAT.iron,g,new THREE.Matrix4());}
function pipeV(x,z,y0,y1,m){tc(m||MAT.rust,AT(x,0,z),0,(y0+y1)/2,0,.05,y1-y0,8);}
function stall(x0,x1,z,dir){for(let x=x0;x<x1-.5;x+=.7){const M=AT(x+.35,SW,z,0);tb(MAT.woodL,M,0,.55,0,.6,.06,.5,0,dir*.25);tb(MAT.wood,M,0,.27,0,.6,.5,.5);const fm2=MAT.fruit[Math.abs(Math.round(x*7))%5];
  for(let k=0;k<6;k++)tc(fm2,M,-.2+(k%3)*.2,.66,-.1+Math.floor(k/3)*.2,.08,.12,8,.1);}col(x0,SW,z-.3,x1,SW+.8,z+.3);}

{const wrap=f=>(...a)=>det(()=>f(...a));bike=wrap(bike);cable=wrap(cable);pipeV=wrap(pipeV);signPost=wrap(signPost);parasol=wrap(parasol);}

