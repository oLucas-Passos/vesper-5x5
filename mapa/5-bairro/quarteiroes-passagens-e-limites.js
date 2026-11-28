// Quarteirões de prédios, passagens cobertas, terraço da praça e limites do mapa — mapa/5-bairro/quarteiroes-passagens-e-limites.js
/* ---------- prédios ---------- */
const shopF=(signs,awn,ex)=>Object.assign({gf:'shop',shops:signs.length,signs,awn},ex||{});
const resF=(ex)=>Object.assign({gf:'res'},ex||{});
// âncoras com interior (posições fixas)
const LUM={x0:-6,x1:8,z0:-27,z1:-14,fl:4,gh:3.8,fh:3.2,roof:'mansard',wallM:MAT.pl[2],col:false,core:false,lit:.0,shut:true,glassF:{1:MAT.glassT},
 faces:{n:resF({door:6.5,openDoor:true,gm0:MAT.glassT,num:1,bal:0}),s:resF({door:7.5,openDoor:true,gm0:MAT.glassT,openBal:{k:1,b:1}})}};
B(LUM);
const S4={x0:12,x1:22,z0:14,z1:26,fl:4,gh:4,roof:'pitch',col:false,core:false,faces:{n:shopF([9],2),s:{gf:'garage'}}};B(S4);
const BAK={x0:42,x1:52,z0:-8,z1:4,fl:4,gh:4.2,roof:'pitch',wallM:MAT.pl[6],col:false,core:false,faces:{w:shopF([0],0,{door:5.2,open:true,bakery:true})}};B(BAK);
// o resto: blocos sólidos viram lotes de 6 a 13 m com fachada só onde dá para a rua
const SIGNP=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,30,31];
function sideOpen(i0,j0,i1,j1,f){let n=0,o=0,ty={};const add=(i,j)=>{n++;if(gopen(i,j)){o++;const t=TYPES[CELL[j*GW+i]-1];ty[t]=(ty[t]||0)+1;}};
 if(f==='n')for(let i=i0;i<i1;i++)add(i,j0-1);else if(f==='s')for(let i=i0;i<i1;i++)add(i,j1);else if(f==='w')for(let j=j0;j<j1;j++)add(i0-1,j);else for(let j=j0;j<j1;j++)add(i1,j);
 let best='',bn=0;for(const t in ty)if(ty[t]>bn){bn=ty[t];best=t;}return{f:o/Math.max(1,n),t:best};}
const solidKey=(i,j)=>(!CELL[j*GW+i]&&!RESV[j*GW+i])?1:0;
const LOTS=[];
for(const r of grects(solidKey)){const W=r.w*GQ,D=r.h*GQ;const nx=Math.max(1,Math.round(W/rr(8,12))),nz=D>17?Math.max(2,Math.round(D/rr(9,13))):1;
 for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const i0=r.i+Math.round(r.w*a/nx),i1=r.i+Math.round(r.w*(a+1)/nx),j0=r.j+Math.round(r.h*b/nz),j1=r.j+Math.round(r.h*(b+1)/nz);if(i1-i0<2||j1-j0<2)continue;LOTS.push([i0,j0,i1,j1]);}}
for(const[i0,j0,i1,j1]of LOTS){const x0=gx(i0),x1=gx(i1),z0=gz(j0),z1=gz(j1),faces={};let front=false,narrow=false;
 for(const f of['n','s','w','e']){const L=f==='n'||f==='s'?x1-x0:z1-z0;if(L<4)continue;const s=sideOpen(i0,j0,i1,j1,f);if(s.f<.5)continue;front=true;
  const wide=s.t==='R'||s.t==='P'||s.t==='N';if(s.t==='A'||s.t==='K'||s.t==='X')narrow=true;
  if(wide&&chance(.62)){const n=Math.max(1,Math.min(3,Math.floor(L/6)));faces[f]=shopF(Array.from({length:n},()=>pick(SIGNP)),pick([0,1,2,3,null]));}
  else faces[f]=resF({bal:wide?rr(.15,.35):0,door:chance(.6)?rr(1.2,Math.max(1.3,L-1.2)):undefined});}
 const far=!front;B({x0,x1,z0,z1,fl:far?pick([4,5,5,6]):narrow?pick([4,5]):pick([3,4,4,5]),gh:pick([4,4.2]),roof:pick(['mansard','pitch','mansard','flat','pitch']),faces});}
// passagens cobertas: o prédio continua por cima, com arcos de pedra nas bocas
function archAt(o,horizX,pos,w,c){const hw=w/2,ir=hw-.25,sp=4.05-ir;const s=new THREE.Shape();s.moveTo(-hw,0);s.lineTo(-ir,0);s.lineTo(-ir,sp);s.absarc(0,sp,ir,PI,0,true);s.lineTo(ir,0);s.lineTo(hw,0);s.lineTo(hw,4.7);s.lineTo(-hw,4.7);s.lineTo(-hw,0);
 const g=new THREE.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false,curveSegments:16});g.translate(0,0,-.35);geo(MAT.stone,g,horizX?new THREE.Matrix4().makeRotationY(PI/2).setPosition(pos,0,c):new THREE.Matrix4().setPosition(c,0,pos));}
let KID=200;for(const o of OPEN){if(o[0]!=='K'&&!(o[0]==='X'&&o[1]===-30))continue;const[,x0,z0,x1,z1]=o,alongX=(x1-x0)>(z1-z0)||o[0]==='X',wm=pick(MAT.pl),H=4.2+2*3.25;
 bx(wm,x0,4.6,z0,x1,H,z1,3);col(x0,4.6,z0,x1,H+3,z1);roof({x0,x1,z0,z1,H,roof:'flat',wallM:wm,id:++KID});
 if(alongX){for(const x of[x0,x1])archAt(o,true,x,z1-z0,(z0+z1)/2);}else{for(const z of[z0,z1])archAt(o,false,z,x1-x0,(x0+x1)/2);}}
// terraço elevado na praça (oeste), com escada e balaustrada
{const T0=-22,T1=-17,U0=-12,U1=-4,TH=SW+1.5;bx(MAT.stone,T0,0,U0,T1,TH-.12,U1,2.4);col(T0,0,U0,T1,TH,U1);flo(MAT.cob,T0,U0,T1,U1,TH,.12,1.3);
 for(let k=0;k<5;k++){const x0=T1+k*.5;flo(MAT.stone,x0,-9.5,x0+.5,-6.5,TH-(k+1)*.3,.3+k*.3,2.4);}
 const bal=(x0,z0,x1,z1)=>{bx(MAT.stone,x0,TH,z0,x1,TH+.95,z1,2.4);col(x0,TH,z0,x1,TH+.95,z1);};bal(T1-.25,U0,T1,-9.5);bal(T1-.25,-6.5,T1,U1);bal(T0,U0,T1,U0+.25);bal(T0,U1-.25,T1,U1);}
// limites: tudo que não é aberto já é prédio; parede invisível no alto para ninguém subir em telhado
col(-64,0,-48.5,64,40,-48);col(-64,0,46,64,40,46.5);col(-64.5,0,-48,-64,40,46);col(64,0,-48,64.5,40,46);
