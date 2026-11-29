/* Modelos 3D das facas: karambit, talon, baioneta M9, borboleta, flip, gut, bowie, tantō, kukri e a faca de combate (padrão)
   Arquivo: jogo/itens/facas/modelos-das-facas.js (a ordem de carregamento está em jogo/carregador.js)
   Cada faca é montada no "espaço da faca": y = ao longo da lâmina (0 = logo acima de onde o indicador encosta),
   z+ = lado do lombo, z− = lado do fio, x = espessura. A lâmina tem face plana + chanfro dos dois lados, como lâmina de verdade.
   Peças: blade (lâmina, recebe o acabamento), handle (cabo), acc (guarda, anel, pinos), dark (peças pretas), inlay (filete que brilha). */
'use strict';
function triN(P,t){const a=t[0]*3,b=t[1]*3,c=t[2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];return[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];}
/* lâmina a partir de estações (da base para a ponta): s = [y,z] do lombo, e = [y,z] do fio, t = espessura no lombo.
   gr = onde começa o chanfro (0 = lombo, 1 = fio). UV: u = comprimento ao longo da lâmina, v = distância a partir do lombo. */
function bladeGeo(st,gr){gr=gr==null?.45:gr;const P=[],U=[],I=[];let n0=0;
 const L=[0];for(let i=1;i<st.length;i++){const a=st[i-1],b=st[i];L.push(L[i-1]+Math.hypot((a.s[0]+a.e[0]-b.s[0]-b.e[0])/2,(a.s[1]+a.e[1]-b.s[1]-b.e[1])/2));}
 const strip=(A,B,hint)=>{const n=A.length;for(let i=0;i<n;i++)for(const p of[A[i],B[i]]){P.push(p[0],p[1],p[2]);U.push(p[3]/WS,p[4]/WS);}
  for(let i=0;i<n-1;i++){const a=n0+i*2,h=hint(i);for(const t of[[a,a+1,a+2],[a+1,a+3,a+2]]){const q=triN(P,t);if(q[0]*h[0]+q[1]*h[1]+q[2]*h[2]<0){const k=t[1];t[1]=t[2];t[2]=k;}I.push(t[0],t[1],t[2]);}}
  n0+=n*2;};
 const SL=[],SR=[],GL=[],GR=[],E=[];
 st.forEach((q,i)=>{const gy=q.s[0]+(q.e[0]-q.s[0])*gr,gz=q.s[1]+(q.e[1]-q.s[1])*gr,w=Math.hypot(q.e[0]-q.s[0],q.e[1]-q.s[1]),tg=q.t*.9;
  SL.push([-q.t/2,q.s[0],q.s[1],L[i],0]);SR.push([q.t/2,q.s[0],q.s[1],L[i],0]);GL.push([-tg/2,gy,gz,L[i],w*gr]);GR.push([tg/2,gy,gz,L[i],w*gr]);E.push([0,q.e[0],q.e[1],L[i],w]);});
 const sL=()=>[-1,0,0],sR=()=>[1,0,0],sp=i=>{const q=st[i];return[0,q.s[0]-q.e[0],q.s[1]-q.e[1]];};
 strip(SL,GL,sL);strip(GL,E,sL);strip(SR,GR,sR);strip(GR,E,sR);strip(SL,SR,sp);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();g.userData.len=L[L.length-1];return g;}
const bladeFn=(n,f)=>{const st=[];for(let i=0;i<=n;i++)st.push(f(i/n));return st;};
/* lâmina reta: comprimento L, sp(s)/ed(s) = altura (z) do lombo e do fio ao longo de s (0 base, 1 ponta) */
const straightB=(L,sp,ed,t0,gr)=>bladeGeo(bladeFn(30,s=>({s:[s*L,sp(s)],e:[s*L,ed(s)],t:t0*(1-.78*Math.pow(s,1.4))})),gr);
/* lâmina curva (karambit/talon): pontos [z,y] do lombo (curva de fora) e do fio (curva de dentro), mesma quantidade */
function curvedB(sp,ed,t0,gr){const cs=new THREE.SplineCurve(sp.map(p=>new THREE.Vector2(p[0],p[1]))),ce=new THREE.SplineCurve(ed.map(p=>new THREE.Vector2(p[0],p[1])));
 return bladeGeo(bladeFn(36,s=>{const a=cs.getPoint(s),b=ce.getPoint(s);return{s:[a.y,a.x],e:[b.y,b.x],t:t0*(1-.72*Math.pow(s,1.3))};}),gr);}
/* contorno no plano y-z ([z,y]) extrudado na espessura x, com cantos arredondados */
function sideExt(pts,th,bev,holes){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)sh.lineTo(pts[i][0],pts[i][1]);sh.closePath();
 for(const h of holes||[]){const p=new THREE.Path();p.moveTo(h[0][0],h[0][1]);for(let i=1;i<h.length;i++)p.lineTo(h[i][0],h[i][1]);p.closePath();sh.holes.push(p);}
 const b=Math.min(bev,th/2.2),g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(1e-4,th-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:8});
 g.translate(0,0,-(th-2*b)/2);g.rotateY(-Math.PI/2);return boxProjUV(g);}
/* cabo: de y0 (topo) até y1 (fundo); costas (lado do lombo) e frente (lado dos dedos) como funções de s (0 topo, 1 fundo) */
function handleGeo(y0,y1,back,front,th,bev,holes){const n=26,A=[],B=[];for(let i=0;i<=n;i++){const s=i/n,y=y0+(y1-y0)*s;A.push([back(s),y]);B.push([front(s),y]);}return sideExt(A.concat(B.reverse()),th,bev,holes);}
const grooves=(s,k,d)=>s>.06&&s<.82?-d*Math.pow(Math.sin(Math.PI*(s-.06)/.76*k),2):0;
const rb=(w,h,d,b)=>boxProjUV(rbox(w,h,d,b));
const cylXg=(r,l,s)=>new THREE.CylinderGeometry(r,r,l,s||14).rotateZ(Math.PI/2);
const ringG=(R,r)=>new THREE.TorusGeometry(R,r,12,36).rotateY(Math.PI/2);
const KPART=(geo,role,x,y,z,rx,ry,rz,grp)=>({geo,role,p:[x||0,y||0,z||0],r:[rx||0,ry||0,rz||0],grp});
/* contorno liso passando pelos pontos (fechado) */
const smoothPts=(pts,n)=>new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],0)),true,'centripetal').getPoints(n).slice(0,-1).map(v=>[v.x,v.y]);
/* retângulo de pontas redondas no plano y-z: de y0 a y1, meia largura w, raio r */
const rrPts=(y0,y1,w,r)=>{const P=[],arc=(cy,cz,a0)=>{for(let i=0;i<=8;i++){const a=a0+i/8*Math.PI/2;P.push([cz+Math.cos(a)*r,cy+Math.sin(a)*r]);}};
 arc(y0-r,w-r,0);arc(y0-r,-w+r,Math.PI/2);arc(y1+r,-w+r,Math.PI);arc(y1+r,w-r,1.5*Math.PI);return P;};
/* anel chato (placa com furo), na espessura x */
const ringPlate=(R,ri,th)=>{const c=(r,n)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return[Math.cos(a)*r,Math.sin(a)*r];});return sideExt(c(R,40),th,th*.3,[c(ri,32).reverse()]);};
/* cada tipo devolve {parts, grip}; grip.mode: 'saber' (lâmina para frente) ou 'claw' (karambit: anel no indicador) */
const KMODEL={
 combate(){const L=.165,b=straightB(L,s=>.011-.008*Math.pow(Math.max(0,s-.62)/.38,2),s=>-.018+.021*Math.pow(Math.max(0,s-.5)/.5,2.2),.0046);
  return{parts:[KPART(b,'blade'),KPART(rb(.013,.006,.046,.002),'dark',0,-.003,-.004),
   KPART(handleGeo(-.006,-.118,s=>.0125+.0015*Math.sin(Math.PI*s),s=>-.0135-.0015*Math.sin(Math.PI*s)-grooves(s,3,.0018),.021,.0045),'handle'),
   KPART(rb(.018,.008,.03,.003),'dark',0,-.12,-.001)],grip:{mode:'saber',c:[-.062,-.001],r:.0135}};},
 m9(){const L=.178,b=straightB(L,s=>s<.66?.0135:.0135-.0135*Math.pow((s-.66)/.34,1.15),s=>-.02+.02*Math.pow(Math.max(0,s-.42)/.58,2.3),.0052);
  const P=[KPART(b,'blade'),KPART(rb(.016,.009,.062,.003),'dark',0,-.002,-.006),KPART(new THREE.TorusGeometry(.0095,.0028,10,24).rotateX(Math.PI/2),'dark',0,-.002,.031),
   KPART(handleGeo(-.008,-.124,s=>.0148,s=>-.0148,.024,.0075),'handle'),KPART(rb(.026,.012,.034,.004),'dark',0,-.131,0)];
  for(let k=0;k<11;k++)P.push(KPART(new THREE.BoxGeometry(.0032,.0042,.0042),'blade',0,.024+k*.0072,.0137,Math.PI/4));
  for(let k=0;k<6;k++)P.push(KPART(rb(.0255,.0028,.0315,.0012),'dark',0,-.022-k*.018,0));
  return{parts:P,grip:{mode:'saber',c:[-.066,0],r:.0148}};},
 /* borboleta (balisong): cabo A fica na mão; a lâmina gira no pino A e o cabo B gira no pino B (grupos 'bl' e 'hB') */
 borboleta(){const L=.13,b=straightB(L,s=>s<.5?.0112:.0112-.0102*(1-Math.pow(1-(s-.5)/.5,1.8)),s=>-.0138+(s<.12?.0028*Math.sin(Math.PI*s/.12):0)+.0148*Math.pow(Math.max(0,s-.5)/.5,2),.0047,.5);
  const bar=rrPts(-.003,-.138,.0118,.0062),slot=rrPts(-.03,-.12,.0043,.0042),cab=sideExt(bar,.0068,.0016,[slot]),ins=boxProjUV(new THREE.BoxGeometry(.0034,.088,.0082));
  return{parts:[KPART(b,'blade',0,0,0,0,0,0,'bl'),KPART(rb(.0046,.016,.026,.0015),'blade',0,-.006,0,0,0,0,'bl'),
   KPART(cab,'handle',-.0047),KPART(ins,'ins',-.0047,-.075,0),KPART(cylXg(.0031,.0172),'acc',-.0016,-.006,.006),
   KPART(cab,'handle',.0047,0,0,0,0,0,'hB'),KPART(ins,'ins',.0047,-.075,0,0,0,0,'hB'),KPART(cylXg(.0031,.0172),'acc',.0016,-.006,-.006,0,0,0,'hB'),
   KPART(rb(.0095,.016,.006,.002),'acc',.0047,-.142,-.003,0,0,0,'hB'),KPART(cylXg(.0026,.0118),'acc',.0047,-.131,-.003,0,0,0,'hB')],
   groups:{bl:{pv:[-.006,.006]},hB:{par:'bl',pv:[-.006,-.006]}},grip:{mode:'saber',c:[-.068,0],r:.0125}};},
 flip(){const L=.135,b=straightB(L,s=>.0105-.0085*Math.pow(Math.max(0,s-.55)/.45,1.6),s=>-.0165+.0185*Math.pow(Math.max(0,s-.48)/.52,2.1),.0042);
  return{parts:[KPART(b,'blade'),KPART(sideExt([[-.014,-.001],[-.029,-.011],[-.025,-.018],[-.012,-.01]],.004,.001),'blade'),
   KPART(handleGeo(-.003,-.118,s=>.0128-.0012*s,s=>-.0128+.001*Math.sin(Math.PI*s),.0155,.003),'handle'),
   KPART(cylXg(.0056,.0175,18),'acc',0,-.006,.002),KPART(cylXg(.0029,.0172),'acc',0,-.1,0),KPART(cylXg(.0029,.0172),'acc',0,-.06,.008),
   KPART(rb(.0016,.062,.008,.0006),'acc',.0086,-.08,.008)],grip:{mode:'saber',c:[-.062,0],r:.0128}};},
 gut(){const L=.152,b=straightB(L,s=>(s<.74?.0125:.0125-.0105*Math.pow((s-.74)/.26,1.3))-(s>.5&&s<.74?.0075*Math.pow(Math.sin(Math.PI*(s-.5)/.24),1.5):0),s=>-.0195+.0215*Math.pow(Math.max(0,s-.48)/.52,2),.0048);
  return{parts:[KPART(b,'blade'),KPART(rb(.012,.006,.04,.002),'acc',0,-.003,-.003),
   KPART(handleGeo(-.006,-.12,s=>.0128,s=>-.0138-grooves(s,4,.0016),.022,.0055),'handle'),KPART(rb(.02,.007,.03,.003),'acc',0,-.121,-.001)],grip:{mode:'saber',c:[-.064,0],r:.0138}};},
 bowie(){const L=.205,b=straightB(L,s=>s<.6?.0155:.0155-.0135*(1-Math.pow(1-(s-.6)/.4,2)),s=>-.0235+.0255*Math.pow(Math.max(0,s-.38)/.62,2.5),.006);
  return{parts:[KPART(b,'blade'),KPART(rb(.014,.008,.078,.003),'acc',0,-.003,-.004),
   KPART(handleGeo(-.008,-.122,s=>.0135+.002*Math.sin(Math.PI*s),s=>-.0145-.0025*Math.sin(Math.PI*s),.024,.0075),'handle'),
   KPART(rb(.026,.003,.033,.0012),'acc',0,-.012,0),KPART(rb(.026,.003,.033,.0012),'dark',0,-.016,0),KPART(rb(.026,.003,.035,.0012),'dark',0,-.114,0),
   KPART(rb(.027,.012,.038,.004),'acc',0,-.128,-.0005)],grip:{mode:'saber',c:[-.066,0],r:.015}};},
 tanto(){const L=.165,b=straightB(L,s=>.0125-.0045*Math.pow(Math.max(0,s-.75)/.25,1.5),s=>s<.84?-.0155:-.0155+.0235*((s-.84)/.16),.0058,.55);
  const tsuba=new THREE.CylinderGeometry(.024,.024,.006,32);tsuba.scale(.55,1,1);
  return{parts:[KPART(b,'blade'),KPART(boxProjUV(tsuba),'dark',0,-.004,-.002),KPART(rb(.0115,.012,.03,.002),'acc',0,.004,-.0015),
   KPART(handleGeo(-.008,-.122,s=>.013,s=>-.013,.022,.005),'handle'),KPART(rb(.024,.008,.028,.003),'dark',0,-.124,0)],grip:{mode:'saber',c:[-.065,0],r:.013}};},
 kukri(){const L=.19,b=bladeGeo(bladeFn(32,s=>{const z=.011+.008*s-.04*s*s,w=(.022+.024*Math.sin(Math.PI*s*.9))*(1-Math.pow(s,4));return{s:[s*L,z],e:[s*L,z-w],t:.0065*(1-.75*Math.pow(s,1.4))};}),.5);
  return{parts:[KPART(b,'blade'),KPART(rb(.016,.01,.034,.003),'acc',0,-.004,-.002),
   KPART(handleGeo(-.009,-.12,s=>.012+.004*Math.pow(s,3),s=>-.013-.006*Math.pow(s,3),.024,.007),'handle'),
   KPART(rb(.0255,.0028,.031,.0012),'acc',0,-.045,-.0005),KPART(rb(.0255,.0028,.031,.0012),'acc',0,-.072,-.0005),KPART(rb(.03,.006,.044,.002),'acc',0,-.122,-.0015)],grip:{mode:'saber',c:[-.064,-.001],r:.0145}};},
 /* karambit: anel no topo (indicador), cabo com 3 cavas para os dedos e o "bico" com o pino vermelho, lâmina larga em gancho */
 karambit(){const b=curvedB([[.010,-.095],[.016,-.12],[.012,-.148],[-.004,-.172],[-.030,-.188],[-.060,-.192],[-.088,-.183],[-.110,-.166],[-.126,-.146]],
   [[-.012,-.095],[-.012,-.115],[-.018,-.130],[-.032,-.142],[-.052,-.150],[-.075,-.152],[-.097,-.150],[-.114,-.148],[-.126,-.146]],.0058,.42);
  const cab=sideExt(smoothPts([[.006,.004],[.0115,-.004],[.0125,-.02],[.0128,-.045],[.0132,-.07],[.0138,-.088],[.018,-.097],[.019,-.106],[.013,-.113],[0,-.114],[-.011,-.111],
   [-.0155,-.1],[-.0158,-.091],[-.0105,-.083],[-.0162,-.072],[-.0102,-.061],[-.0165,-.049],[-.0105,-.037],[-.016,-.025],[-.0135,-.012],[-.009,-.002],[-.004,.004]],90),.0175,.0042);
  const P=[KPART(b,'blade'),KPART(ringPlate(.0205,.0125,.0046),'blade',0,.02,0),KPART(rb(.0046,.022,.016,.0015),'blade',0,-.002,0),KPART(cab,'handle'),
   KPART(cylXg(.0027,.0185),'acc',0,-.03,.002),KPART(cylXg(.0027,.0185),'acc',0,-.068,.002),KPART(cylXg(.0022,.0188),'red',0,-.101,.0145),
   KPART(rb(.0009,.07,.0032,.0004),'inlay',-.0092,-.05,-.001),KPART(rb(.0009,.07,.0032,.0004),'inlay',.0092,-.05,-.001)];
  for(let k=0;k<5;k++)P.push(KPART(rb(.0155,.0018,.004,.0006),'handle',0,-.003-k*.0042,.0125));
  return{parts:P,grip:{mode:'claw',c:[-.045,0],r:.0135,ring:[.02,0]}};},
 talon(){const b=curvedB([[.011,-.10],[.017,-.13],[.014,-.162],[0,-.19],[-.026,-.208],[-.058,-.215],[-.090,-.208],[-.116,-.192],[-.134,-.172]],
   [[-.012,-.10],[-.013,-.12],[-.019,-.138],[-.032,-.153],[-.053,-.163],[-.080,-.168],[-.104,-.170],[-.122,-.171],[-.134,-.172]],.006,.42);
  const cab=sideExt(smoothPts([[.007,.005],[.012,-.006],[.0125,-.04],[.013,-.075],[.0145,-.094],[.0175,-.104],[.012,-.113],[0,-.115],[-.012,-.112],
   [-.016,-.1],[-.0158,-.088],[-.0108,-.077],[-.0165,-.062],[-.0108,-.047],[-.0165,-.032],[-.0135,-.016],[-.009,-.002],[-.004,.005]],80),.017,.004);
  return{parts:[KPART(b,'blade'),KPART(ringPlate(.022,.0135,.0048),'blade',0,.022,0),KPART(rb(.0048,.022,.016,.0015),'blade',0,-.001,0),KPART(cab,'handle'),
   KPART(cylXg(.0026,.018),'acc',0,-.028,.001),KPART(cylXg(.0026,.018),'acc',0,-.07,.001),KPART(rb(.0185,.006,.03,.002),'acc',0,-.099,.001)],
   grip:{mode:'claw',c:[-.047,0],r:.0135,ring:[.022,0]}};}
};
const KGEO=new Map();
const kgeo=t=>{if(!KGEO.has(t))KGEO.set(t,(KMODEL[t]||KMODEL.combate)());return KGEO.get(t);};
/* materiais do cabo e dos detalhes */
const KMAT={};
const kmat=(k,f)=>KMAT[k]||(KMAT[k]=f());
const HANDLE={
 g10:()=>patMat({k:'dam',c:['#101113','#2a2c31'],m:.05,r:.75}),
 madeira:()=>wMat(WT.wood,'#c27f55',0,{normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.9}),
 borracha:()=>WM.rub,poly:()=>WM.pBlk,
 carbono:()=>patMat({k:'carb',c:['#0d0e10','#3d4249'],m:.3,r:.3}),
 cromo:()=>patMat({k:'sol',c:'#e9edf2',m:1,r:.08,tx:'none'}),
 corda:()=>patMat({k:'carb',c:['#2a0709','#9a1f26'],m:0,r:.8,s:.5}),
 couro:()=>wMat(WT.poly,'#5b3a22',0,{normalScale:new THREE.Vector2(.7,.7),envMapIntensity:.7})
};
const ACC={aco:()=>patMat({k:'sol',c:'#c9ccd1',m:.95,r:.3,tx:'brush'}),latao:()=>patMat({k:'sol',c:'#c9a24a',m:.95,r:.35,tx:'brush'}),
 preto:()=>patMat({k:'sol',c:'#1d1e21',m:.6,r:.5}),cromo:()=>HANDLE.cromo()};
const BLADEM=new Map();
function bladeMat(it,len){let m=BLADEM.get(it.id);if(!m){m=patMat(it.p,isFadeP(it.p)?{o0:0,o1:len}:null);BLADEM.set(it.id,m);}return m;}
const INLAYM=()=>kmat('inlay',()=>{const m=new THREE.MeshStandardMaterial({color:C('#0b2a22'),emissive:C('#36ffb0'),emissiveIntensity:1.5,roughness:.4,metalness:.2});ANIMM.push({m,b:1.5,k:'aur'});return m;});
/* monta a faca de um item: devolve o grupo (no espaço da faca), os grupos que se mexem (borboleta), a pegada e o comprimento da lâmina */
const REDM=()=>kmat('red',()=>new THREE.MeshStandardMaterial({color:C('#b3121b'),emissive:C('#5a0006'),roughness:.35,metalness:.3}));
const insMat=c=>kmat('ins:'+c,()=>new THREE.MeshStandardMaterial({color:C(c),roughness:.45,metalness:.25,envMapIntensity:1.1}));
function buildKnifeModel(it){const G=kgeo(it.kt),g=new THREE.Group(),blade=G.parts[0].geo,len=blade.userData.len;
 const mats={blade:bladeMat(it,len),handle:kmat('h:'+it.h,HANDLE[it.h]||HANDLE.borracha),acc:kmat('a:'+it.a,ACC[it.a]||ACC.aco),dark:kmat('a:preto',ACC.preto)};
 const grp={},abs={},defs=G.groups||{};
 const mk=n=>{if(grp[n])return grp[n];const d=defs[n],par=d.par?mk(d.par):g,pp=d.par?abs[d.par]:[0,0],o=new THREE.Group();o.position.set(0,d.pv[0]-pp[0],d.pv[1]-pp[1]);par.add(o);grp[n]=o;abs[n]=d.pv;return o;};
 for(const p of G.parts){if(p.role==='inlay'&&it.x!=='aurora')continue;
  const mat=p.role==='inlay'?INLAYM():p.role==='red'?REDM():p.role==='ins'?insMat(typeof it.x==='string'&&it.x[0]==='#'?it.x:'#2b2e33'):mats[p.role]||mats.acc;
  const m=new THREE.Mesh(p.geo,mat),par=p.grp?mk(p.grp):g,o=p.grp?abs[p.grp]:[0,0];m.position.set(p.p[0],p.p[1]-o[0],p.p[2]-o[1]);m.rotation.set(p.r[0],p.r[1],p.r[2]);
  m.castShadow=m.receiveShadow=true;m.userData.m0=m.material;m.userData.krole=p.role;par.add(m);}
 return{g,grp,grip:G.grip,len};}
