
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
function tree(x,z,s,solid){const M=AT(x,0,z,rnd()*6.3,s,s,s);tc(MAT.bark,M,0,1.6,0,.2,3.2,9,.12);for(let i=0;i<3;i++){const a=i*2.1+rnd();tc(MAT.bark,M,Math.cos(a)*.35,3.3,Math.sin(a)*.35,.07,1.4,6,.04,Math.sin(a)*.5,-Math.cos(a)*.5);}
 const ico=new THREE.IcosahedronGeometry(1,1);for(let i=0;i<12;i++){const a=i*.9+rnd(),r=i?rr(.6,1.5):0,cy=i?rr(3.5,5.3):4.5,cs=i?rr(.7,1.05):1.35;const g=ico.clone(),p=g.attributes.position;for(let k=0;k<p.count;k++){const f=1+(H2(k,i*7+(x|0))-.5)*.34;p.setXYZ(k,p.getX(k)*f,p.getY(k)*f,p.getZ(k)*f);}g.computeVertexNormals();
  geo(MAT.leaf,g,M.clone().multiply(new THREE.Matrix4().compose(V3(Math.cos(a)*r,cy,Math.sin(a)*r),_q.set(0,0,0,1),_s.set(cs,cs*.8,cs))));}
 if(solid!==false)col(x-.22*s,0,z-.22*s,x+.22*s,3.5*s,z+.22*s);}
function treePit(x,z){bx(MAT.iron,x-.75,SW,z-.75,x+.75,SW+.02,z+.75,1,4);bx(MAT.soil,x-.7,SW+.005,z-.7,x+.7,SW+.021,z+.7,1,4);}
function bench(x,z,ry,solid){const M=AT(x,SW,z,ry);for(let i=0;i<4;i++)tb(MAT.wood,M,0,.43,-.2+i*.11,1.7,.04,.08);for(let i=0;i<3;i++)tb(MAT.wood,M,0,.62+i*.12,-.27,1.7,.08,.03,0,-.18);
 for(const sx of[-.75,.75]){tb(MAT.ironG,M,sx,.22,0,.06,.44,.48);tb(MAT.ironG,M,sx,.66,-.28,.06,.5,.05,0,-.18);}if(solid!==false){const c=Math.abs(Math.sin(ry))>.5;col(x-(c?.3:.9),SW,z-(c?.9:.3),x+(c?.3:.9),SW+.85,z+(c?.9:.3));}}
function lampClassic(x,z,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,0);tc(MAT.ironG,M,0,.25,0,.17,.5,10,.14);tc(MAT.ironG,M,0,2.1,0,.06,3.4,8,.045);tc(MAT.ironG,M,0,3.9,0,.12,.18,8,.07);
 tc(MAT.lampE,M,0,4.22,0,.16,.42,6,.13);for(let a=0;a<4;a++)tb(MAT.ironG,M,Math.cos(a*PI/2+PI/4)*.17,4.22,Math.sin(a*PI/2+PI/4)*.17,.02,.46,.02);tc(MAT.ironG,M,0,4.5,0,.24,.14,6,.02);tc(MAT.ironG,M,0,4.6,0,.03,.12,6);
 glow(x,y0+4.22,z,1.6);col(x-.16,y0,z-.16,x+.16,y0+4.4,z+.16);}
function lampStreet(x,z,dir){const M=AT(x,SW,z,dir);tc(MAT.iron,M,0,3.6,0,.09,7.2,10,.06);tb(MAT.iron,M,.7,7.1,0,1.5,.07,.07);tb(MAT.iron,M,1.45,7.05,0,.55,.12,.26);tb(MAT.lampE,M,1.45,6.98,0,.46,.02,.2);
 const[wx,wz]=[x+Math.cos(dir)*1.45,z-Math.sin(dir)*1.45];glow(wx,SW+6.95,wz,1.3);col(x-.12,SW,z-.12,x+.12,SW+7,z+.12);}
function bollard(x,z){tc(MAT.iron,AT(x,SW,z),0,.45,0,.08,.9,10,.07);tc(MAT.iron,AT(x,SW,z),0,.92,0,.09,.06,10);col(x-.1,SW,z-.1,x+.1,SW+1,z+.1);}
function bin(x,z,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z);tc(MAT.binG,M,0,.45,0,.26,.9,14,.24);tc(MAT.iron,M,0,.92,0,.28,.05,14);col(x-.28,y0,z-.28,x+.28,y0+.95,z+.28);}
function bistro(x,z,ry,n,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,ry);tc(MAT.chrome,M,0,.37,0,.03,.74,8);tc(MAT.iron,M,0,.02,0,.24,.04,12);tc(MAT.trim,M,0,.75,0,.34,.03,18);
 for(let i=0;i<(n||2);i++){const a=i*PI*2/(n||2),C=M.clone().multiply(AT(Math.cos(a)*.62,0,Math.sin(a)*.62,-a-PI/2));tb(MAT.woodL,C,0,.46,0,.42,.04,.42);tb(MAT.woodL,C,0,.72,-.2,.42,.46,.03,0,-.08);for(const sx of[-.18,.18])for(const sz of[-.18,.18])tb(MAT.iron,C,sx,.23,sz,.025,.46,.025);}
 col(x-.36,y0,z-.36,x+.36,y0+.78,z+.36);}
function parasol(x,z){const M=AT(x,SW,z);tc(MAT.chrome,M,0,1.2,0,.025,2.4,6);const g=new THREE.ConeGeometry(1.5,.45,8,1,true);geo(MAT.awn[0],g,M.clone().multiply(AT(0,2.42,0)));}
function planter(x0,z0,x1,z1,y0){y0=y0==null?SW:y0;sol(MAT.concD,x0,y0,z0,x1,y0+.55,z1,1.5);const ico=new THREE.IcosahedronGeometry(1,1);for(let x=x0+.35;x<x1-.2;x+=.55)for(let z=z0+.35;z<z1-.2;z+=.55)geo(MAT.hedge,ico,AT(x,y0+.75,z,rnd()*6,.38,.32,.38));}
function bike(x,z,ry,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,ry),t=new THREE.TorusGeometry(.33,.025,6,20);for(const sx of[-.52,.52])geo(MAT.rubber,t,M.clone().multiply(AT(sx,.35,0)));
 tb(MAT.red,M,0,.62,0,.72,.04,.04,0,0,.18);tb(MAT.red,M,-.25,.52,0,.05,.42,.04,0,0,.35);tb(MAT.red,M,.3,.55,0,.05,.46,.04,0,0,-.3);tb(MAT.dark,M,-.28,.86,0,.22,.05,.12);tb(MAT.iron,M,.42,.95,0,.05,.05,.5);}
function postbox(x,z,ry){const M=AT(x,SW,z,ry);tc(MAT.iron,M,0,.45,0,.05,.9,6);tb(MAT.post,M,0,1.15,0,.42,.5,.3);tb(MAT.dark,M,0,1.28,.155,.26,.03,.01);col(x-.22,SW,z-.2,x+.22,SW+1.4,z+.2);}
function signPost(x,z,ry,slot,q){const M=AT(x,SW,z,ry);tc(MAT.iron,M,0,1.3,0,.035,2.6,6);const g=new THREE.PlaneGeometry(.6,.6),r=sqUV(slot,q),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,r[0]+(r[2]-r[0])*uv.getX(i),r[1]+(r[3]-r[1])*uv.getY(i));geo(MAT.sign,g,M.clone().multiply(AT(0,2.35,.05)));tb(MAT.iron,M,0,2.35,-.005,.6,.6,.01);}
function adColumn(x,z){const M=AT(x,SW,z);tc(MAT.ironG,M,0,.15,0,.62,.3,20);const g=new THREE.CylinderGeometry(.55,.55,2.4,24,1,true);geo(MAT.poster,g,M.clone().multiply(AT(0,1.5,0)));tc(MAT.ironG,M,0,2.75,0,.64,.12,20);tc(MAT.ironG,M,0,2.95,0,.5,.3,20,.15);col(x-.6,SW,z-.6,x+.6,SW+3.1,z+.6);}
function crate(x,y,z,ry,s){s=s||1;const M=AT(x,y,z,ry,s);tb(MAT.woodL,M,0,.2,0,.6,.4,.42);for(const sy of[.06,.34])tb(MAT.wood,M,0,sy,.215,.6,.06,.012);col(x-.32*s,y,z-.32*s,x+.32*s,y+.4*s,z+.32*s);}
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

/* registro de onde cada objeto foi colocado (para conferir se caiu em lugar que não faz sentido) */
const PROPLOG=[];{const W=(n,f,ix,iz,ir,yf)=>(...a)=>{PROPLOG.push([n,a[ix],a[iz],ir==null?0:a[ir],yf?yf(a):SW]);return f(...a);},A=(i,d)=>a=>a[i]==null?d:a[i];
 car=W('carro',car,0,1,2,A(6,0));tree=W('árvore',tree,0,1,null,()=>0);treePit=W('canteiro',treePit,0,1);bench=W('banco',bench,0,1,2);lampClassic=W('poste',lampClassic,0,1,null,A(2,SW));lampStreet=W('poste rua',lampStreet,0,1,2);
 bollard=W('balizador',bollard,0,1);bin=W('lixeira',bin,0,1,null,A(2,SW));bistro=W('mesa',bistro,0,1,2,A(4,SW));parasol=W('guarda-sol',parasol,0,1);bike=W('bicicleta',bike,0,1,2,A(3,SW));postbox=W('caixa correio',postbox,0,1,2);
 signPost=W('placa',signPost,0,1,2);adColumn=W('coluna anúncio',adColumn,0,1);crate=W('caixote',crate,0,2,3,A(1,0));dumpster=W('caçamba',dumpster,0,1,2,A(3,SW));wallLamp=W('arandela',wallLamp,0,2,3,A(1,0));pipeV=W('cano',pipeV,0,1,null,A(2,0));
 const pl0=planter;planter=(x0,z0,x1,z1)=>{PROPLOG.push(['floreira',(x0+x1)/2,(z0+z1)/2,0,SW,x1-x0,z1-z0]);return pl0(x0,z0,x1,z1);};const st0=stall;stall=(x0,x1,z,d)=>{PROPLOG.push(['barraca',(x0+x1)/2,z,0,SW,x1-x0,.6]);return st0(x0,x1,z,d);};}
