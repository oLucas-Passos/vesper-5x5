
/* ---------- gerador de prédios: fachada com profundidade real ----------
   A fachada é uma "pele" de 22 cm sobre o plano do prédio: pilares e peitoris formam vãos de verdade,
   onde ficam caixilho, vidro, cortinas, persianas e sacadas. Coordenadas da fachada: u (esq->dir visto de fora), v (altura), d (para fora). */
function FD(o,f){const W=f==='n'||f==='s'?o.x1-o.x0:o.z1-o.z0;
 const map=f==='s'?(u,d)=>[o.x0+u,o.z1+d]:f==='n'?(u,d)=>[o.x1-u,o.z0-d]:f==='e'?(u,d)=>[o.x1+d,o.z1-u]:(u,d)=>[o.x0-d,o.z0+u];
 return{W,map,f,ry:f==='s'?0:f==='n'?PI:f==='e'?PI/2:-PI/2};}
function fb(fd,m,u0,u1,v0,v1,d0,d1,t,fc){const[a,b]=fd.map(u0,d0),[c,e]=fd.map(u1,d1);bx(m,a,v0,b,c,v1,e,t,fc);}
function fcol(fd,u0,u1,v0,v1,d0,d1){const[a,b]=fd.map(u0,d0),[c,e]=fd.map(u1,d1);return col(a,v0,b,c,v1,e);}
function fm(fd,u,v,d,rx){const[x,z]=fd.map(u,d),M=new THREE.Matrix4().makeRotationY(fd.ry);if(rx)M.multiply(new THREE.Matrix4().makeRotationX(rx));M.setPosition(x,v,z);return M;}
function signPlane(fd,uc,vc,w,h,d,slot,q){const g=new THREE.PlaneGeometry(w,h),r=q==null?slotUV(slot):sqUV(slot,q),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,r[0]+(r[2]-r[0])*uv.getX(i),r[1]+(r[3]-r[1])*uv.getY(i));geo(MAT.sign,g,fm(fd,uc,vc,d));}
function windowAt(fd,uc,v0,ww,wh,o,op){const fr=o.frameM,u0=uc-ww/2,u1=uc+ww/2,v1=v0+wh,ft=.07;
 if(!op.open){det(()=>{fb(fd,fr,u0,u1,v0,v0+ft,.02,.11);fb(fd,fr,u0,u1,v1-ft,v1,.02,.11);fb(fd,fr,u0,u0+ft,v0,v1,.02,.11);fb(fd,fr,u1-ft,u1,v0,v1,.02,.11);
  fb(fd,fr,uc-.03,uc+.03,v0,v1,.03,.1);const tv=v0+wh*.74;fb(fd,fr,u0,u1,tv-.03,tv+.03,.03,.1);});
  const gm=op.gm||(op.lit?MAT.litWin:MAT.glass);fb(fd,gm,u0+ft,u1-ft,v0+ft,v1-ft,.05,.06,1,op.gm===MAT.glassT?48:63);
  det(()=>{if(!op.lit&&op.cur&&op.gm!==MAT.glassT&&!op.far){fb(fd,MAT.curtain,u0+ft,u0+ft+ww*.22,v0+ft,v1-ft,.03,.04);fb(fd,MAT.curtain,u1-ft-ww*.22,u1-ft,v0+ft,v1-ft,.03,.04);}
  if(op.blind)fb(fd,MAT.blind,u0+ft,u1-ft,v1-ft-(wh-2*ft)*op.blind,v1-ft,.068,.078);});}
 else{fb(fd,fr,u0,u1,v1-ft,v1,.02,.11);fb(fd,fr,u0,u0+ft,v0,v1,.02,.11);fb(fd,fr,u1-ft,u1,v0,v1,.02,.11);// porta-janela aberta: folhas encostadas no vão
  fb(fd,fr,u0+ft,u0+ft+.05,v0,v1-ft,.02,ww*.48);fb(fd,MAT.glassT,u0+ft+.01,u0+ft+.04,v0+.1,v1-.15,.05,ww*.45,1,3);fb(fd,fr,u1-ft-.05,u1-ft,v0,v1-ft,.02,ww*.48);fb(fd,MAT.glassT,u1-ft-.04,u1-ft-.01,v0+.1,v1-.15,.05,ww*.45,1,3);}
 det(()=>{if(!op.french)fb(fd,MAT.trim,u0-.08,u1+.08,v0-.07,v0,0,.3);
 if(op.ped){fb(fd,MAT.trim,u0-.14,u1+.14,v1+.04,v1+.2,0,.3);fb(fd,MAT.trim,u0-.2,u1+.2,v1+.2,v1+.28,0,.36);}
 else{fb(fd,MAT.trim,u0-.06,u1+.06,v1,v1+.14,0,.25);if(op.key&&!op.far)fb(fd,MAT.trim,uc-.09,uc+.09,v1-.04,v1+.22,0,.28);}
 if(o.surround){fb(fd,MAT.trim,u0-.12,u0,v0,v1,0,.26);fb(fd,MAT.trim,u1,u1+.12,v0,v1,0,.26);}});}
function railing(fd,u0,u1,v,d0,d1){fb(fd,MAT.rail,u0,u1,v,v+.9,d0,d1,.48,1|2|16|32);fb(fd,MAT.iron,u0-.02,u1+.02,v+.88,v+.95,d0-.02,d1+.02);fb(fd,MAT.iron,u0,u1,v+.04,v+.08,d0,d1);}
function balcony(fd,u0,u1,v0,o,solid){const D=.95,d0=.22,d1=.22+D;fb(fd,MAT.trim,u0,u1,v0-.04,v0+.13,d0,d1);for(const u of[u0+.18,u1-.18])fb(fd,MAT.trim,u-.07,u+.07,v0-.36,v0-.04,d0,d0+D*.72);
 railing(fd,u0+.04,u1-.04,v0+.13,d1-.05,d1-.02);railing(fd,u0+.02,u0+.05,v0+.13,d0,d1-.04);railing(fd,u1-.05,u1-.02,v0+.13,d0,d1-.04);
 if(solid){fcol(fd,u0,u1,v0-.04,v0+.13,0,d1);fcol(fd,u0,u1,v0+.13,v0+1.08,d1-.08,d1);fcol(fd,u0,u0+.08,v0+.13,v0+1.08,0,d1);fcol(fd,u1-.08,u1,v0+.13,v0+1.08,0,d1);}}
function shutters(fd,uc,ww,v0,wh,o){const sw=ww/2+.02;for(const s of[-1,1]){const a=s<0?uc-ww/2-sw-.03:uc+ww/2+.03;fb(fd,o.shutM,a,a+sw,v0,v0+wh,.22,.26,.5);}}
function acUnit(fd,u,v){fb(fd,MAT.acM,u-.39,u+.39,v,v+.56,.22,.52);fb(fd,MAT.dark,u-.22,u+.18,v+.08,v+.48,.52,.525);fb(fd,MAT.iron,u-.3,u-.26,v-.12,v,.22,.5);fb(fd,MAT.iron,u+.26,u+.3,v-.12,v,.22,.5);}
function awning(fd,uc,w,vt,m){const a=Math.atan2(.85,1.45),g=new THREE.BoxGeometry(w,.035,1.68);geo(m,g,fm(fd,uc,vt-.425,.3+.725,a));geo(m,new THREE.BoxGeometry(w,.27,.025),fm(fd,uc,vt-.85-.12,1.75));
 for(const s of[-1,1]){const g2=new THREE.CylinderGeometry(.012,.012,1.62,6);geo(MAT.iron,g2,fm(fd,uc+s*(w/2-.1),vt-.6,1.0,PI/2+a*.3));}}
const DOORS=[];
function doorRes(fd,uc,o,open){{const p=fd.map(uc,.3),q=fd.map(uc,1.3);DOORS.push([p[0],p[1],q[0]-p[0],q[1]-p[1]]);}const dw=1.4,dh=2.7;fb(fd,MAT.trim,uc-dw/2-.26,uc-dw/2,0,dh+.3,0,.36);fb(fd,MAT.trim,uc+dw/2,uc+dw/2+.26,0,dh+.3,0,.36);fb(fd,MAT.trim,uc-dw/2-.32,uc+dw/2+.32,dh+.05,dh+.42,0,.42);
 fb(fd,MAT.glass,uc-dw/2,uc+dw/2,dh-.5,dh,.04,.05);fb(fd,o.frameM,uc-dw/2,uc+dw/2,dh-.56,dh-.48,.03,.11);
 if(!open){for(const s of[-1,1]){const a=s<0?uc-dw/2:uc;fb(fd,o.doorM,a,a+dw/2,0,dh-.56,.04,.1,1.2);for(const vv of[.3,1.15])fb(fd,o.doorM,a+.1,a+dw/2-.1,vv,vv+.68,.1,.13,1.2);}fb(fd,MAT.brass,uc-.1,uc-.04,1.0,1.08,.1,.16);fb(fd,MAT.brass,uc+.04,uc+.1,1.0,1.08,.1,.16);}
 else for(const s of[-1,1]){const a=s<0?uc-dw/2:uc+dw/2-.07;fb(fd,o.doorM,a,a+.07,0,dh-.56,.04-.62*0,-.62,1.2);}
 fb(fd,MAT.stone,uc-dw/2-.32,uc+dw/2+.32,-.05,.13,0,.48,2.4);}
const FACESEG=[];
function groundFloor(o,fd,sp){const W=fd.W,gh=o.gh,t=sp.gf||'res';FACESEG.push({a:fd.map(0,0),b:fd.map(W,0),shop:t==='shop'});
 if(t==='shop'){const ns=sp.shops||Math.max(1,Math.round(W/7)),sw=W/ns;
  for(let i=0;i<=ns;i++){const u=i*sw;fb(fd,MAT.stone,Math.max(0,u-.38),Math.min(W,u+.38),0,gh-.06,0,.32,2.4);}
  for(let i=0;i<ns;i++){const u0=i*sw+.38,u1=(i+1)*sw-.38,sl=sp.signs?sp.signs[i]:null,open=sp.open&&i===0,gm=open?MAT.glassT:MAT.litShops[(o.id+i)%3];
   fb(fd,o.shopM||MAT.frame[1],u0,u1,gh-1.08,gh-.06,0,.26);if(sl!=null&&sl>=0)signPlane(fd,(u0+u1)/2,gh-.57,Math.min(u1-u0-.3,5.2),.68,.265,sl);
   const dw=1.3,du=sp.door!=null?sp.door:u1-dw-.25,d0=Math.max(u0,du),d1=Math.min(u1,du+dw),fr=o.shopM||MAT.frame[1];
   const pane=(a,b)=>{if(b-a<.3)return;fb(fd,fr,a,b,0,.48,0,.2);fb(fd,fr,a,b,gh-1.18,gh-1.08,0,.2);fb(fd,fr,a,a+.08,.48,gh-1.18,0,.2);fb(fd,fr,b-.08,b,.48,gh-1.18,0,.2);fb(fd,gm,a+.08,b-.08,.48,gh-1.18,.06,.07,1,open?48:63);
    if(sp.bakery){fb(fd,MAT.woodL,a+.1,b-.1,.48,.54,-.7,.05);fb(fd,MAT.woodL,a+.1,b-.1,1.3,1.35,-.7,-.2);}if(sp.bakery)for(let k=0;k<3;k++)for(let x=a+.3;x<b-.3;x+=.38)tb(k%2?MAT.bread:MAT.bread2,fm(fd,x,.62,-.35),0,0,0,.28,.12,.16);};
   pane(u0,d0-.04);pane(d1+.04,u1);fb(fd,fr,d0-.04,d0+.04,0,gh-1.08,0,.2);fb(fd,fr,d1-.04,d1+.04,0,gh-1.08,0,.2);fb(fd,fr,d0,d1,2.42,gh-1.08,0,.2);
   if(!open){fb(fd,gm,d0+.04,d1-.04,0,2.42,.07,.08);fb(fd,fr,d0+.04,d1-.04,1.0,1.06,.08,.12);}
   else{fb(fd,MAT.frame[1],d0+.04,d0+.1,0,2.4,.08,-.85);fb(fd,MAT.glassT,d0+.05,d0+.09,.1,2.3,.08,-.8,1,3);}
   fb(fd,MAT.stone,d0,d1,-.05,.13,0,.42,2.4);
   if(sp.awn!=null)awning(fd,(u0+u1)/2,u1-u0-.1,gh-1.12,MAT.awn[sp.awn]);}}
 else if(t==='garage'){const p0=sp.p0||5,p1=sp.p1||9.5,ph=3.4;
  fb(fd,MAT.stone,0,.4,0,gh-.06,0,.32,2.4);fb(fd,MAT.stone,p0-.4,p0,0,gh-.06,0,.32,2.4);fb(fd,MAT.stone,p1,W,0,gh-.06,0,.32,2.4);fb(fd,MAT.concD,p0,p1,ph,gh-.06,0,.32,3);
  fb(fd,MAT.frame[1],.4,p0-.4,gh-1.08,gh-.06,0,.26);signPlane(fd,p0/2,gh-.57,p0-1.1,.6,.265,5);fb(fd,MAT.frame[1],.4,p0-.4,0,.48,0,.2);fb(fd,MAT.litShop,.48,p0-.48,.48,gh-1.18,.06,.07);fb(fd,MAT.litShop,.4,p0-.4,.48,gh-1.18,.05,.06);awning(fd,p0/2,p0-.9,gh-1.12,MAT.awn[3]);
  fb(fd,MAT.zinc,p0,p1,ph-.42,ph,.04,.14,1);for(let i=0;i<5;i++)fb(fd,MAT.dark,p0,p1,ph-.4+i*.08,ph-.37+i*.08,.14,.145);
  for(const u of[p0,p1-.12])for(let k=0;k<7;k++)fb(fd,k%2?MAT.dark:MAT.yellow,u,u+.12,k*.45,Math.min(ph,k*.45+.45),.2,.33);
  signPlane(fd,(p0+p1)/2,ph+.42,2.6,.62,.33,21);}
 else{// térreo residencial: base de pedra rusticada com porta e janelas gradeadas
  const n=Math.max(1,Math.round(W/3.1)),bay=W/n,db=sp.door!=null?Math.min(n-1,Math.floor(sp.door/bay)):(n>2?1:0),dc=sp.door!=null?sp.door:(db+.5)*bay,ww=Math.min(1.2,bay*.42);
  const sk=(a,b,v0,v1)=>{if(b-a>.01&&v1-v0>.01)fb(fd,o.baseM||MAT.stone,a,b,v0,v1,0,.25,2.4);};
  const dw=1.4,dh=2.7,v0w=1.15,whw=1.75;
  for(let i=0;i<n;i++){const a=i*bay,b=(i+1)*bay,uc=(a+b)/2;
   if(i===db){sk(a,dc-dw/2,0,gh-.06);sk(dc+dw/2,b,0,gh-.06);sk(dc-dw/2,dc+dw/2,dh+.42,gh-.06);continue;}
   sk(a,uc-ww/2,0,gh-.06);sk(uc+ww/2,b,0,gh-.06);sk(uc-ww/2,uc+ww/2,0,v0w);sk(uc-ww/2,uc+ww/2,v0w+whw,gh-.06);
   windowAt(fd,uc,v0w,ww,whw,o,{lit:!sp.gm0&&H2(o.id+i,9)<o.lit,cur:true,gm:sp.gm0});for(let x=uc-ww/2+.12;x<uc+ww/2-.05;x+=.14)fb(fd,MAT.iron,x,x+.025,v0w+.05,v0w+whw-.05,.2,.23);}
  doorRes(fd,dc,o,sp.openDoor);
  if(sp.num!=null)signPlane(fd,dc+dw/2+.55,2.1,.42,.12,.28,23);}}
function facade(o,f,sp){const fd=FD(o,f),W=fd.W,H=o.H,gh=o.gh,fh=o.fh,wm=o.wallM,sk=.22;
 groundFloor(o,fd,sp);if(sp.street!=null)signPlane(fd,sp.streetU!=null?sp.streetU:.9,gh+.6,.95,.24,.25,sp.street);
 const n=Math.max(1,Math.round(W/(sp.bay||3.1))),bay=W/n,ww=Math.min(1.35,bay*.46);
 for(let k=1;k<o.fl;k++){const v0=gh+(k-1)*fh,top=k===o.fl-1,full=sp.balFloor===k;
  fb(fd,MAT.trim,0,W,v0-.06,v0+.16,0,.34);
  for(let b=0;b<n;b++){const uc=(b+.5)*bay,u0=uc-ww/2,u1=uc+ww/2,ob=sp.openBal&&sp.openBal.k===k&&sp.openBal.b===b;
   const fr=full||ob||(sp.bal&&!top&&H2(o.id*7+b,k)<sp.bal),wh=k===1?2.25:top?1.75:2.0,sill=v0+(k===1?.6:.85),wv0=fr?v0+.16:sill,wv1=fr?v0+.16+2.45:sill+wh;
   fb(fd,wm,b*bay,u0,v0+.16,v0+fh-.06,0,sk,3);fb(fd,wm,u1,(b+1)*bay,v0+.16,v0+fh-.06,0,sk,3);if(wv0>v0+.17)fb(fd,wm,u0,u1,v0+.16,wv0,0,sk,3);fb(fd,wm,u0,u1,wv1,v0+fh-.06,0,sk,3);
   const gm=o.glassF&&o.glassF[k]?o.glassF[k]:null;
   windowAt(fd,uc,wv0,ww,wv1-wv0,o,{lit:!gm&&H2(o.id*13+b,k*3)<o.lit,cur:H2(b,o.id+k)<.6,blind:!gm&&H2(o.id+b*5,k)<.25?rr(.2,.6):0,french:fr,open:ob,gm,ped:k===1&&o.ped,key:o.key,far:k>=2});
   if(fr&&!full)balcony(fd,u0-.35,u1+.35,v0,o,ob);else if(!fr&&o.shut)shutters(fd,uc,ww,wv0,wv1-wv0,o);
   if(!fr&&H2(o.id*3+b,k*7)<o.ac)acUnit(fd,uc+ww/2+.62,sill-.15);}
  if(full)balcony(fd,.3,W-.3,v0,o);}
 fb(fd,MAT.trim,0,W,H-.3,H-.06,0,.3);fb(fd,MAT.trim,-.1,W+.1,H-.06,H+.32,0,.58);
 det(()=>{for(const u of sp.pipes||[.22,W-.22]){const[x,z]=fd.map(u,.3);tc(MAT.zinc,AT(x,0,z),0,H/2,0,.055,H,8);}});
 if(o.roof==='mansard')for(let b=0;b<n;b++){const uc=(b+.5)*bay;fb(fd,o.wallM,uc-.55,uc+.55,H+.45,H+1.95,-1.0,.05,3);fb(fd,MAT.glass,uc-.36,uc+.36,H+.68,H+1.72,.05,.07);
  fb(fd,o.frameM,uc-.42,uc+.42,H+.62,H+.68,.05,.1);fb(fd,o.frameM,uc-.42,uc-.36,H+.62,H+1.78,.05,.1);fb(fd,o.frameM,uc+.36,uc+.42,H+.62,H+1.78,.05,.1);fb(fd,MAT.zinc,uc-.66,uc+.66,H+1.95,H+2.08,-1.1,.16);}}
/* telhados: mansarda de zinco, telhado de duas águas, ou plano com platibanda */
function frustum(m,x0,z0,x1,z1,y0,y1,ins,t){const g=new THREE.BufferGeometry(),A=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],B=[[x0+ins,z0+ins],[x1-ins,z0+ins],[x1-ins,z1-ins],[x0+ins,z1-ins]],P=[],U=[],I=[];let k=0;
 for(let i=0;i<4;i++){const j=(i+1)%4,a=A[i],b=A[j],c=B[j],d=B[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),S=Math.hypot(ins,y1-y0);P.push(a[0],y0,a[1],b[0],y0,b[1],c[0],y1,c[1],d[0],y1,d[1]);U.push(0,0,L/t,0,(L-ins)/t,S/t,ins/t,S/t);I.push(k,k+2,k+1,k,k+3,k+2);k+=4;}
 P.push(B[0][0],y1,B[0][1],B[1][0],y1,B[1][1],B[2][0],y1,B[2][1],B[3][0],y1,B[3][1]);U.push(0,0,1,0,1,1,0,1);I.push(k,k+2,k+1,k,k+3,k+2);
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();geo(m,g,new THREE.Matrix4());}
function gable(m,x0,z0,x1,z1,y0,hr,alongX,wm){const g=new THREE.BufferGeometry(),P=[],U=[],I=[],o=.35;let k=0;const q=(a,b,c,d,ua)=>{P.push(...a,...b,...c,...d);U.push(...ua);I.push(k,k+2,k+1,k,k+3,k+2);k+=4;};
 if(alongX){const zm=(z0+z1)/2,L=x1-x0+2*o,S=Math.hypot((z1-z0)/2+o,hr)/1.6;q([x0-o,y0-.2,z0-o],[x1+o,y0-.2,z0-o],[x1+o,y0+hr,zm],[x0-o,y0+hr,zm],[0,0,L/1.6,0,L/1.6,S,0,S]);q([x1+o,y0-.2,z1+o],[x0-o,y0-.2,z1+o],[x0-o,y0+hr,zm],[x1+o,y0+hr,zm],[0,0,L/1.6,0,L/1.6,S,0,S]);
  for(const x of[x0,x1]){const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute([x,y0,z0,x,y0,z1,x,y0+hr*.92,zm],3));tg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,(z1-z0)/3,0,(z1-z0)/6,hr/3],2));tg.computeVertexNormals();geo(wm,tg,new THREE.Matrix4());const t2=tg.clone();t2.index=null;const p=t2.attributes.position;p.setXYZ(0,x,y0,z1);p.setXYZ(1,x,y0,z0);t2.computeVertexNormals();geo(wm,t2,new THREE.Matrix4());}}
 else{const xm=(x0+x1)/2,L=z1-z0+2*o,S=Math.hypot((x1-x0)/2+o,hr)/1.6;q([x1+o,y0-.2,z0-o],[x1+o,y0-.2,z1+o],[xm,y0+hr,z1+o],[xm,y0+hr,z0-o],[0,0,L/1.6,0,L/1.6,S,0,S]);q([x0-o,y0-.2,z1+o],[x0-o,y0-.2,z0-o],[xm,y0+hr,z0-o],[xm,y0+hr,z1+o],[0,0,L/1.6,0,L/1.6,S,0,S]);
  for(const z of[z0,z1]){const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute([x0,y0,z,x1,y0,z,xm,y0+hr*.92,z],3));tg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,(x1-x0)/3,0,(x1-x0)/6,hr/3],2));tg.computeVertexNormals();geo(wm,tg,new THREE.Matrix4());const t2=tg.clone();const p=t2.attributes.position;p.setXYZ(0,x1,y0,z);p.setXYZ(1,x0,y0,z);t2.computeVertexNormals();geo(wm,t2,new THREE.Matrix4());}}
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();geo(m,g,new THREE.Matrix4());}
function roof(o){const{x0,x1,z0,z1,H}=o,w=x1-x0,d=z1-z0;
 if(o.roof==='mansard'){frustum(MAT.zinc,x0-.12,z0-.12,x1+.12,z1+.12,H+.3,H+2.9,1.0,2);frustum(MAT.zinc,x0+.88,z0+.88,x1-.88,z1-.88,H+2.9,H+3.5,Math.min(2,Math.min(w,d)/2-1.2),2);}
 else if(o.roof==='pitch'){const ax=w>=d;gable(MAT.tiles,x0,z0,x1,z1,H+.32,Math.min(w,d)*.36,ax,o.wallM);}
 else{for(const[a,b,c,e]of[[x0,z0,x1,z0+.3],[x0,z1-.3,x1,z1],[x0,z0,x0+.3,z1],[x1-.3,z0,x1,z1]])bx(MAT.trim,a,H+.3,b,c,H+1.1,e,2);bx(MAT.concD,x0+.3,H+.3,z0+.3,x1-.3,H+.35,z1-.3,3,4);
  if(w*d>60){bx(o.wallM,x0+w*.3,H+.3,z0+d*.3,x0+w*.3+2.4,H+2.6,z0+d*.3+2.2,3);bx(MAT.acM,x0+w*.62,H+.35,z0+d*.55,x0+w*.62+1.2,H+1.3,z0+d*.55+.8,1);}}
 const nc=1+(o.id%3);for(let i=0;i<nc;i++){const cx=x0+w*(.2+.6*H2(o.id,i)),cz=z0+d*(.25+.5*H2(i,o.id)),h=o.roof==='flat'?1.6:3.8;bx(o.wallM,cx-.35,H+.3,cz-.28,cx+.35,H+h,cz+.28,3);bx(MAT.trim,cx-.42,H+h,cz-.34,cx+.42,H+h+.12,cz+.34,1);}}
let BID=0;
function B(s){const D={id:++BID,fl:4,gh:4.2,fh:3.25,frameM:pick(MAT.frame),shutM:pick(MAT.shut),doorM:pick([MAT.wood,MAT.woodG]),roof:pick(['mansard','mansard','pitch','flat']),lit:.14,ac:.07,shut:chance(.45),ped:chance(.5),key:chance(.5),surround:chance(.35),col:true,core:true,faces:{}};for(const k in D)if(s[k]===undefined)s[k]=D[k];const o=s;
 if(!o.wallM)o.wallM=pick(MAT.pl);o.H=o.gh+(o.fl-1)*o.fh;
 if(o.col)col(o.x0,0,o.z0,o.x1,o.H+3,o.z1);if(o.core)bx(o.wallM,o.x0,0,o.z0,o.x1,o.H,o.z1,3,55);
 for(const f in o.faces)facade(o,f,o.faces[f]);roof(o);return o;}

{const wrap=f=>(...a)=>det(()=>f(...a));railing=wrap(railing);shutters=wrap(shutters);acUnit=wrap(acUnit);}
