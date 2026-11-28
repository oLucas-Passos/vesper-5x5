// Árvores, bancos, postes, lixeiras, mesas, bicicletas, caçambas, caixotes... — mapa/6-objetos/objetos-de-rua.js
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
