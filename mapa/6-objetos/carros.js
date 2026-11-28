// Carros (sedã, hatch, van) — mapa/6-objetos/carros.js

/* ---------- objetos urbanos (modelos procedurais, fundidos nos lotes) ---------- */
/* carro procedural: carroceria em seções (loft) com caixas de roda, estufa de vidro, teto e colunas na cor, rodas com aro de raios */
const CARP=[
 {L:4.6,W:1.84,ax:[1.38,-1.38],belt:.96,roof:1.43,nose:[2.3,.72],cowl:[1.0,.92],ws:[.95,.12],rw:[-.98,-1.58],tail:[-2.3,.94],deck:.99,bp:-.38,vanSide:0},
 {L:4.1,W:1.8,ax:[1.26,-1.25],belt:.93,roof:1.46,nose:[2.05,.7],cowl:[.86,.88],ws:[.82,.02],rw:[-1.58,-1.93],tail:[-2.05,.98],deck:1.0,bp:-.45,vanSide:0},
 {L:5.0,W:1.9,ax:[1.72,-1.66],belt:1.06,roof:2.0,nose:[2.5,.92],cowl:[1.95,1.06],ws:[1.9,1.28],rw:[-2.42,-2.47],tail:[-2.5,1.06],deck:1.06,bp:.45,vanSide:1}];
const smoothstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const sel=(t,n)=>{const c=Math.cos(t),s=Math.sin(t);return[Math.sign(c)*Math.pow(Math.abs(c),2/n),Math.sign(s)*Math.pow(Math.abs(s),2/n)];};
function loftG(xs,sec,closed){const P=[],U=[],I=[];let K=0;xs.forEach((x,i)=>{const s=sec(i,x);K=s.length;for(let j=0;j<K;j++){P.push(x,s[j][0],s[j][1]);U.push(i/(xs.length-1)*3,j/(K-1));}});
 const KK=closed?K:K-1;for(let i=0;i<xs.length-1;i++)for(let j=0;j<KK;j++){const a=i*K+j,b=i*K+(j+1)%K,c=(i+1)*K+j,d=(i+1)*K+(j+1)%K;I.push(a,c,b,b,c,d);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;}
function capG(x,pts,front){const P=[];let cy=0,cz=0;for(const p of pts){cy+=p[0];cz+=p[1];}cy/=pts.length;cz/=pts.length;
 for(let j=0;j<pts.length;j++){const a=pts[j],b=pts[(j+1)%pts.length];if(front)P.push(x,cy,cz,x,b[0],b[1],x,a[0],a[1]);else P.push(x,cy,cz,x,a[0],a[1],x,b[0],b[1]);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g;}
const _cm=new THREE.Matrix4(),_cq=new THREE.Quaternion(),_cv=new THREE.Vector3(),_cx=new THREE.Vector3(1,0,0);
function beamC(m,M,a,b,w,h){const d=_cv.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length();_cq.setFromUnitVectors(_cx,d.normalize());geo(m,UBOX,M.clone().multiply(new THREE.Matrix4().compose(V3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),_cq,_s.set(L,h,w))));}
const TIRE=new THREE.LatheGeometry([[.2,-.112],[.27,-.118],[.31,-.106],[.33,-.07],[.334,0],[.33,.07],[.31,.106],[.27,.118],[.2,.112]].map(p=>new THREE.Vector2(p[0],p[1])),16).rotateX(PI/2);
const RIMB=new THREE.CylinderGeometry(.205,.205,.17,14,1,true).rotateX(PI/2),RIMF=new THREE.TorusGeometry(.188,.021,4,16),HUB=new THREE.CylinderGeometry(.055,.06,.05,10).rotateX(PI/2),DISC=new THREE.CylinderGeometry(.16,.16,.02,16).rotateX(PI/2);
function car(x,z,ry,ci,type,solid,y0){y0=y0||0;type=type|0;const C_=CARP[type],M=AT(x,y0,z,ry),L=C_.L,W=C_.W/2,body=MAT.car[ci%MAT.car.length],van=type===2;
 const wy=.334,AR=.43,arch=xx=>{let y=.27;for(const a of C_.ax){const d=xx-a;if(Math.abs(d)<AR)y=Math.max(y,wy+Math.sqrt(AR*AR-d*d)*.98);}return y;};
 const top=xx=>{if(xx>C_.cowl[0])return lerp(C_.cowl[1],C_.nose[1],smoothstep(C_.cowl[0],C_.nose[0],xx)*(.6+.4*smoothstep(C_.cowl[0],C_.nose[0],xx)));if(xx>C_.rw[1])return C_.belt;return lerp(C_.deck,C_.tail[1],smoothstep(C_.rw[1]-.2,C_.tail[0],xx));};
 const halfW=xx=>{const e=Math.min(1,(L/2-Math.abs(xx))/.55);return W*(.86+.14*Math.sqrt(Math.max(0,e)));};
 // carroceria de baixo (até a linha de cintura)
 const xs=[];for(let i=0;i<=44;i++)xs.push(-L/2+L*i/44);const K=18,secB=(i,xx)=>{const y0_=arch(xx),y1=top(xx)+(i===0||i===44?-.04:0),cy=(y0_+y1)/2,hh=(y1-y0_)/2,w=halfW(xx)*(i===0||i===44?.94:1),o=[];
  for(let j=0;j<K;j++){const t=j/K*PI*2,[c,s]=sel(t,s0(t));o.push([cy+hh*s,w*c*(1-.07*Math.max(0,s))]);}return o;};
 const s0=t=>Math.sin(t)>0?3.2:5.5;geo(body,loftG(xs,secB,true),M);geo(body,capG(xs[0],secB(0,xs[0]),false),M);geo(body,capG(xs[44],secB(44,xs[44]),true),M);
 // estufa: vidro em volta, teto e colunas na cor do carro
 const g0=C_.ws[0],g1=C_.rw[1],rf=xx=>{if(xx>C_.ws[1])return lerp(C_.roof,C_.belt,smoothstep(C_.ws[1],g0,xx)*.6+(xx-C_.ws[1])/(g0-C_.ws[1])*.4);if(xx>C_.rw[0])return C_.roof+.015*Math.cos((xx-(C_.ws[1]+C_.rw[0])/2)/(C_.ws[1]-C_.rw[0])*PI);return lerp(C_.roof,C_.belt,clamp((C_.rw[0]-xx)/(C_.rw[0]-g1+1e-3),0,1));};
 const gx=[];for(let i=0;i<=24;i++)gx.push(g1+(g0-g1)*i/24);const wb=W*.93,wt=W*(van?.9:.74),KG=12;
 const secG=(off,a0,a1)=>(i,xx)=>{const yb=C_.belt-.02,yr=rf(xx)+off,o=[];for(let j=0;j<=KG;j++){const t=a0+(a1-a0)*j/KG,[c,s]=sel(t,van?6:3.4),hy=yb+(yr-yb)*s,k=clamp((hy-yb)/Math.max(.05,yr-yb),0,1);o.push([hy,(wb+(wt-wb)*k+off)*c]);}return o;};
 if(!van)geo(MAT.carGlass,loftG(gx,secG(0,0,PI),false),M);
 else{geo(body,loftG(gx,secG(0,0,PI),false),M);const fx=C_.ws[0],tx=C_.ws[1];for(const s of[-1,1]){const pts=[[fx-.05,C_.belt+.06],[tx-.02,C_.roof-.1],[tx-.75,C_.roof-.1],[tx-.75,C_.belt+.06]];const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))sh.lineTo(p[0],p[1]);const g=new THREE.ShapeGeometry(sh);if(s<0)g.scale(1,1,-1).index.array.reverse();g.translate(0,0,s*(wb+.012));geo(MAT.carGlass,g,M);}
  const wsx=[];for(let i=0;i<=6;i++)wsx.push(C_.ws[1]+(C_.ws[0]-C_.ws[1])*i/6);geo(MAT.carGlass,loftG(wsx,secG(.01,PI*.08,PI*.92),false),M);}
 if(!van){const rx=[];for(let i=0;i<=16;i++)rx.push(C_.rw[0]+(C_.ws[1]-C_.rw[0])*i/16);geo(body,loftG(rx,secG(.012,PI*.2,PI*.8),false),M);
  const st=(a,b,n)=>{const o=[];for(let i=0;i<=n;i++)o.push(a+(b-a)*i/n);return o;},cw=type===1?[0,.25]:[.1,.24];
  for(const[a0,a1]of[[.16,.235],[.765,.84]])geo(body,loftG(st(C_.ws[1]-.02,g0,8),secG(.01,PI*a0,PI*a1),false),M);
  for(const[a0,a1]of[[0,.21],[.79,1]])geo(body,loftG(st(C_.bp-.055,C_.bp+.055,2),secG(.01,PI*a0,PI*a1),false),M);
  for(const[a0,a1]of[[cw[0],cw[1]],[1-cw[1],1-cw[0]]])geo(body,loftG(st(g1,C_.rw[0]+.03,8),secG(.011,PI*a0,PI*a1),false),M);
  const yb=C_.belt;for(const s of[-1,1])beamC(MAT.chrome,M,[Math.max(g1,C_.rw[0]-.25)+.05,yb+.005,s*(wb+.012)],[g0-.05,yb+.005,s*(wb+.012)],.02,.022);}
 // rodas: pneu com flanco arredondado, aro de cinco raios, disco de freio
 for(const ax of C_.ax)for(const s of[-1,1]){const wz=s*(W-.15),R=M.clone().multiply(new THREE.Matrix4().makeTranslation(ax,wy,wz));geo(MAT.rubber,TIRE,R);geo(MAT.dark,RIMB,R);
  geo(MAT.chrome,RIMF,R.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,s*.082)));det(()=>{geo(MAT.chrome,HUB,R.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,s*.1)));geo(MAT.iron,DISC,R.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,-s*.02)));
   for(let k=0;k<5;k++){const a=k/5*PI*2+ax;geo(MAT.chrome,UBOX,R.clone().multiply(new THREE.Matrix4().compose(V3(Math.cos(a)*.115,Math.sin(a)*.115,s*.09),_q.setFromEuler(_e.set(0,0,a)),_s.set(.15,.034,.024))));}});
  geo(MAT.dark,UBOX,M.clone().multiply(new THREE.Matrix4().compose(V3(ax,wy+.12,s*(W-.5)),_q.identity(),_s.set(.74,.4,.26))));}
 // fundo escuro entre as rodas (esconde o vão das caixas de roda)
 tb(MAT.dark,M,0,.38,0,L-.5,.22,C_.W-.5);
 // frente e traseira, no plano das tampas: faróis, lanternas, grade, para-choques, placas
 const xF=L/2+.004,xR=-L/2-.004,wF=halfW(L/2)*.94,yF=top(L/2)-.04,yR=top(-L/2)-.04,yb0=arch(L/2);
 for(const s of[-1,1]){tb(MAT.head,M,xF+.012,yF-.11,s*(wF-.2),.025,.1,.3);det(()=>{tb(MAT.dark,M,xF+.004,yF-.11,s*(wF-.2),.012,.13,.34);tb(MAT.tail,M,xF+.014,yF-.2,s*(wF-.12),.02,.04,.1);});
  tb(MAT.tail,M,xR-.012,yR-.1,s*(wF-.27),.025,.11,.24);det(()=>tb(MAT.white,M,xR-.014,yR-.1,s*(wF-.43),.02,.07,.07));if(van)tb(MAT.tail,M,xR-.012,1.45,s*(wF-.06),.025,.5,.08);}
 tb(MAT.dark,M,xF+.008,yF-.25,0,.016,.14,wF*1.05);det(()=>{for(const y of[-.21,-.26,-.31])tb(MAT.chrome,M,xF+.018,yF+y,0,.008,.01,wF*1.0);tb(MAT.chrome,M,xF+.022,yF-.17,0,.02,.05,.07);});
 tb(MAT.plastic,M,xF+.03,yb0+.05,0,.06,.1,wF*1.8);tb(MAT.plastic,M,xR-.03,arch(-L/2)+.06,0,.06,.12,wF*1.8);
 {const sl=C_.ax[0]-C_.ax[1]-2*AR-.08,sc=(C_.ax[0]+C_.ax[1])/2;for(const s of[-1,1])tb(MAT.plastic,M,sc,.31,s*(W-.13),sl,.06,.05);}
 det(()=>{tb(MAT.white,M,xF+.064,yb0+.17,0,.01,.11,.5);tb(MAT.dark,M,xF+.06,yb0+.17,0,.008,.125,.52);tb(MAT.white,M,xR-.016,yR-.3,0,.01,.11,.5);tb(MAT.dark,M,xR-.012,yR-.3,0,.008,.125,.52);
  tc(MAT.chrome,M,xR-.05,arch(-L/2)+.02,wF*.6,.035,.14,8,null,0,PI/2);});
 // retrovisores, maçanetas, frisos das portas, limpadores, antena
 det(()=>{const my=C_.belt+.08,mx=C_.ws[0]-.18;for(const s of[-1,1]){tb(body,M,mx,my,s*(W+.07),.18,.11,.14);tb(MAT.plastic,M,mx+.02,my-.03,s*(W-.01),.06,.04,.12);tb(MAT.carGlass,M,mx-.091,my,s*(W+.075),.005,.08,.11);
   const side=(xx,y)=>{const y0_=arch(xx),y1=top(xx),cy=(y0_+y1)/2,hh=(y1-y0_)/2,w=halfW(xx),sv=clamp((y-cy)/hh,-1,1),n=sv>0?3.2:5.5;return w*Math.pow(Math.max(0,1-Math.pow(Math.abs(sv),n)),1/n)*(1-.07*Math.max(0,sv))+.004;};
   const doors=van?[C_.ws[0]-.02,C_.ws[0]-1.0,C_.ax[1]+.5]:[C_.ws[0]-.02,C_.bp,type===1?C_.ax[1]+.42:C_.rw[1]+.08];
   for(const dx of doors)for(let k=0;k<6;k++){const ya=.42+k*(C_.belt-.47)/6,yb2=ya+(C_.belt-.47)/6;if(ya<arch(dx)+.04)continue;beamC(MAT.dark,M,[dx,ya,s*side(dx,ya)],[dx,yb2,s*side(dx,yb2)],.006,.012);}
   for(const hx of(van?[C_.ws[0]-.35,C_.ax[1]+.8]:[C_.bp+.42,doors[2]+.3])){if(hx<doors[2])continue;tb(MAT.chrome,M,hx,C_.belt-.1,s*(side(hx,C_.belt-.1)+.012),.16,.035,.025);}}
  for(const s of[-.3,.3])beamC(MAT.dark,M,[C_.ws[0]-.06,C_.belt+.03,s*W],[C_.ws[0]-.24,C_.belt+.16,s*W+.18*Math.sign(s)*-1],.02,.018);
  if(!van)tb(MAT.dark,M,C_.rw[0]+.12,C_.roof+.05,0,.18,.06,.06);else{for(const s of[-1,1])tb(MAT.iron,M,-.3,C_.roof+.05,s*(W-.2),L-1.4,.04,.04);}});
 if(solid!==false){const c=Math.abs(Math.sin(ry))>.5;const hx=c?C_.W/2:L/2+.05,hz=c?L/2+.05:C_.W/2;col(x-hx,y0,z-hz,x+hx,y0+(van?2.02:1.42),z+hz);}}
