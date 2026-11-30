/* Texturas das armas (metal, polímero, madeira, inox), acabamento de cada arma e marcações gravadas
   Arquivo: jogo/armas/acabamento/texturas-e-marcacoes.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- acabamento das armas: texturas reais em todas as 11 ----------
   Toda peça recebe UV por projeção de caixa no espaço da peça (1 ladrilho = 16 cm), então a textura tem a mesma
   densidade em qualquer arma. Cada arma troca os materiais-base por um acabamento próprio (anodizado, oxidado,
   cerakote, polímero, madeira, inox escovado) e ganha marcações gravadas dos dois lados. */
const WS=.16;
function scratchMask(N,n,len,seed){const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');let q=seed;const r=()=>(q=(q*16807)%2147483647)/2147483647;
 g.fillStyle='#000';g.fillRect(0,0,N,N);g.lineCap='round';
 for(let i=0;i<n;i++){const x=r()*N,y=r()*N,a=(r()-.5)*.35+(r()<.25?Math.PI/2:0),L=len*(.25+r()*.75),dx=Math.cos(a)*L,dy=Math.sin(a)*L;g.strokeStyle='rgba(255,255,255,'+(.2+r()*.7)+')';g.lineWidth=.5+r()*1.2;
  for(const ox of[-N,0,N])for(const oy of[-N,0,N]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+dx+ox,y+dy+oy);g.stroke();}}
 const d=g.getImageData(0,0,N,N).data,m=new Float32Array(N*N);for(let i=0;i<N*N;i++)m[i]=d[i*4]/255;return m;}
const SCR=scratchMask(512,320,70,4242),ROWN=(()=>{const a=new Float32Array(256);let q=77;for(let i=0;i<256;i++){q=(q*16807)%2147483647;a[i]=q/2147483647;}return a;})();
const px=(u,v,N)=>((v*N+.5)|0)%N*N+((u*N+.5)|0)%N;
const WT={
 metal:genTex(512,(u,v,o)=>{const g=vn(u*420,v*420,420),m=fbm(u*5,v*5,5,4),wr=fbm(u*3+7,v*3,3,4),s=SCR[px(u,v,512)],k=clamp((wr-.6)*3.5,0,1)*(.6+g*.4);
  const c=.8+m*.12+(g-.5)*.08+k*.2+s*.22;o[0]=o[1]=o[2]=255*clamp(c,0,1);o[3]=g*.25+m*.2-s*.4;o[4]=clamp(.64+m*.12+(g-.5)*.1-k*.3-s*.25,.12,1);},.9),
 poly:genTex(256,(u,v,o)=>{const b=vn(u*128,v*128,128),n=fbm(u*4,v*4,4,3),w=fbm(u*2+9,v*2,2,3),k=clamp((w-.66)*4,0,1);
  o[0]=o[1]=o[2]=255*clamp(.86+n*.08+(b-.5)*.07+k*.1,0,1);o[3]=b;o[4]=clamp(.8+b*.1-k*.22,0,1);},1.3),
 wood:genTex(256,(u,v,o)=>{const d=fbm(u*2,v*2,2,4),r=Math.sin((v*26+d*6+Math.sin(u*Math.PI*2*2+d*3)*.9)*Math.PI),ring=Math.pow(Math.abs(r),.55),po=vn(u*160,v*160,160),fl=fbm(u*3+2,v*3,3,4);
  const pr=po>.8,l=.52+ring*.34+(fl-.5)*.28-(pr?.16:0);o[0]=112*l;o[1]=76*l;o[2]=52*l;o[3]=ring*.4+(pr?-.4:0);o[4]=clamp(.48+(1-ring)*.12+(pr?.2:0),0,1);},1.4),
 brush:genTex(256,(u,v,o)=>{const row=(v*256+.5|0)%256,s=ROWN[row],s2=ROWN[(row*7+3)%256],n=fbm(u*4,v*4,4,3),sc=SCR[px(u*.5,v*.5,512)];o[0]=o[1]=o[2]=255*clamp(.84+(s-.5)*.14+(s2-.5)*.06+n*.06+sc*.1,0,1);o[3]=s*.5-sc*.3;o[4]=clamp(.3+(s-.5)*.12+n*.08-sc*.1,0,1);},.7)
};
for(const k in WT)for(const t of[WT[k].map,WT[k].normalMap,WT[k].roughnessMap])t.repeat.set(1,1);
const wMat=(t,c,mt,ex)=>new THREE.MeshStandardMaterial(Object.assign({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,color:C(c),metalness:mt,envMapIntensity:1.15},ex||{}));
const WM={
 anod:wMat(WT.metal,'#4a4d53',.55,{normalScale:new THREE.Vector2(.45,.45)}),
 graph:wMat(WT.metal,'#5d6066',.6,{normalScale:new THREE.Vector2(.45,.45)}),
 park:wMat(WT.metal,'#62656a',.72,{normalScale:new THREE.Vector2(.6,.6)}),
 blued:wMat(WT.metal,'#3e4655',.78,{normalScale:new THREE.Vector2(.35,.35),envMapIntensity:1.5}),
 inox:wMat(WT.brush,'#c4c7cb',.92,{normalScale:new THREE.Vector2(.3,.3),envMapIntensity:1.4}),
 cTan:wMat(WT.metal,'#b39c74',.18,{normalScale:new THREE.Vector2(.5,.5)}),
 cOD:wMat(WT.metal,'#6b7254',.18,{normalScale:new THREE.Vector2(.5,.5)}),
 cGrey:wMat(WT.metal,'#7a7e84',.25,{normalScale:new THREE.Vector2(.5,.5)}),
 pBlk:wMat(WT.poly,'#38393d',0,{normalScale:new THREE.Vector2(.45,.45),envMapIntensity:.8}),
 pTan:wMat(WT.poly,'#a08c68',0,{normalScale:new THREE.Vector2(.45,.45),envMapIntensity:.8}),
 pFDE:wMat(WT.poly,'#7f6b50',0,{normalScale:new THREE.Vector2(.45,.45),envMapIntensity:.8}),
 pOD:wMat(WT.poly,'#5d6545',0,{normalScale:new THREE.Vector2(.45,.45),envMapIntensity:.8}),
 rub:wMat(WT.poly,'#2a2b2d',0,{normalScale:new THREE.Vector2(.8,.8),envMapIntensity:.5}),
 wood:wMat(WT.wood,'#ffffff',0,{normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.9}),
 stl:wMat(WT.metal,'#55585d',.8,{normalScale:new THREE.Vector2(.4,.4)})
};
WM.anod2=WM.anod.clone();WM.anod2.side=THREE.DoubleSide;
/* acabamento por arma: material-base → material final */
const WFIN=[
 {gun:WM.graph,poly:WM.pBlk},                       // Pistola 9mm: ferrolho grafite, armação preta
 {gun:WM.anod,tan:WM.pTan},                         // Pistola automática: armação areia
 {poly:WM.pBlk,ss:WM.inox},                         // Pistola .50: ferrolho inox escovado
 {gun:WM.park,poly:WM.pBlk},                        // Sub compacta: aço fosfatizado
 {poly:WM.pOD},                                     // Sub tática: polímero verde-oliva
 {gun:WM.anod,poly:WM.pFDE},                        // Fuzil de assalto: coronha e guarda-mão terra
 {gun:WM.anod,tan:WM.cTan},                         // Fuzil de batalha: cerakote areia
 {gun:WM.blued,poly:WM.wood},                       // Escopeta 12: aço oxidado azulado e madeira
 {gun:WM.cGrey,poly:WM.pBlk},                       // DMR: cerakote cinza
 {gun:WM.anod,od:WM.cOD,poly:WM.pBlk},              // Sniper: cerakote verde-oliva
 {gun:WM.anod,poly:WM.pBlk,od:WM.pOD}               // Metralhadora leve
];
const WBASE=new Map([[M.gun,'gun'],[MF.gun2,'gun2'],[M.poly,'poly'],[M.steel,'steel'],[M.rubber,'rubber'],[MF.tan,'tan'],[MF.od,'od'],[MF.ss,'ss']]);
const UVC=new Map(),_ua=new THREE.Vector3(),_ub=new THREE.Vector3(),_uc=new THREE.Vector3();
function boxProjUV(geo){let g=UVC.get(geo.uuid);if(g)return g;g=geo.index?geo.toNonIndexed():geo.clone();const P=g.attributes.position,n=P.count,uv=new Float32Array(n*2);
 for(let t=0;t<n;t+=3){_ua.fromBufferAttribute(P,t);_ub.fromBufferAttribute(P,t+1).sub(_ua);_uc.fromBufferAttribute(P,t+2).sub(_ua);_ub.cross(_uc);const ax=Math.abs(_ub.x),ay=Math.abs(_ub.y),az=Math.abs(_ub.z);
  for(let k=0;k<3;k++){const x=P.getX(t+k),y=P.getY(t+k),z=P.getZ(t+k);let u,v;if(ax>=ay&&ax>=az){u=z;v=y;}else if(ay>=az){u=z;v=x;}else{u=x;v=y;}uv[(t+k)*2]=u/WS;uv[(t+k)*2+1]=v/WS;}}
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2));UVC.set(geo.uuid,g);return g;}
/* marcações gravadas: atlas de texto, uma faixa por inscrição */
const MKT=[['VESPER P9','9×19mm · Nº 041733'],['VESPER P9-A','9×19mm · AUTO'],['VESPER .50 AE','MAGNUM · Nº 7710'],['VESPER K32','9×19mm · S-E-F'],['VESPER K30-T','9×19mm · SUPP'],
 ['VESPER ARMS · M4V','CAL 5.56×45 NATO'],['VESPER ARMS · B20','CAL 7.62×51 NATO'],['VESPER 870-V','12 GA · 3 IN'],['VESPER DMR-4','CAL 7.62×51'],['VESPER LR-8','CAL .338 LAPUA'],['VESPER MG-100','CAL 5.56×45 · BELT'],
 ['SAFE · SEMI · AUTO',''],['Nº 0K-21-0457','MADE IN VESPER']];
const mkTex=canvasTex(1024,512,(g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<MKT.length;i++){const x=(i%4)*256,y=Math.floor(i/4)*64,[a,b]=MKT[i];
 g.fillStyle='rgba(225,228,232,.95)';g.textAlign='center';g.font='700 21px Arial,sans-serif';g.fillText(a,x+128,y+(b?27:40));if(b){g.font='600 16px Arial,sans-serif';g.fillText(b,x+128,y+52);}}});
const mkMat=new THREE.MeshStandardMaterial({map:mkTex,alphaTest:.35,transparent:true,depthWrite:false,roughness:.45,metalness:.5,color:C('#d9dbde'),polygonOffset:true,polygonOffsetFactor:-4,envMapIntensity:1});
function mkPlane(slot,w,h,x,y,z,parent){const flip=x>0;const g=new THREE.PlaneGeometry(w,h),c=slot%4,r=Math.floor(slot/4),u0=c/4,u1=(c+1)/4,v1=1-r/8,v0=1-(r+1)/8,U=g.attributes.uv;
 for(let i=0;i<U.count;i++){U.setXY(i,U.getX(i)?u1:u0,U.getY(i)?v1:v0);}const m=new THREE.Mesh(g,mkMat);m.position.set(x,y,z);m.rotation.y=flip?Math.PI/2:-Math.PI/2;m.renderOrder=3;parent.add(m);return m;}
/* onde gravar em cada arma: [x da face, y, z, largura] lado esquerdo (nome) e direito (série) */
const MKP=[[[0,-.0134,.036,-.012,.075],[12,.0134,.034,-.012,.06]],[[1,-.0134,.036,-.012,.075],[12,.0134,.034,-.012,.06]],[[2,-.0154,.042,-.014,.085],[12,.0154,.039,-.014,.068]],
 [[3,-.0174,.03,-.03,.1],[11,.0174,.03,.065,.08]],[[4,-.0174,.03,-.03,.1],[11,.0174,.03,.065,.08]],[[5,-.0136,-.045,-.086,.068],[12,.0136,-.045,-.086,.068]],[[6,-.0136,-.045,-.086,.068],[12,.0136,-.045,-.086,.068]],
 [[7,-.0175,.036,0,.09],[12,.0175,.033,.07,.07]],[[8,-.0136,-.045,-.086,.068],[12,.0136,-.045,-.086,.068]],[[9,-.0136,0,-.04,.085],[12,.0136,0,-.04,.07]],[[10,-.0154,.039,.065,.08]]];
function skinWeapons(){WEAP.forEach((w,i)=>{const fin=WFIN[i]||{};
 w.g.traverse(o=>{if(!o.isMesh)return;const k=WBASE.get(o.material);if(!k)return;const nm=k==='gun2'?WM.anod2:fin[k]||({gun:WM.anod,poly:WM.pBlk,steel:WM.stl,rubber:WM.rub,tan:WM.pTan,od:WM.pOD,ss:WM.inox})[k];
  o.geometry=boxProjUV(o.geometry);o.material=nm;o.userData.m0=nm;o.userData.role=k;o.userData.def=nm;});
 for(const[sl,x,y,z,wd]of MKP[i]||[])mkPlane(sl,wd,wd/4,x,y,z,w.slide||w.g);});
 if(gfxApplied)applyGfx();}
skinWeapons();
/* troca de arma */
/* fechamento dos dedos por contato: cada falange fecha até encostar na peça da arma (cilindros no espaço da arma).
   Se o nó dos dedos ou a palma estiverem dentro da peça, a mão inteira é afastada antes. */
const gpM=new THREE.Matrix4(),gpT=new THREE.Matrix4(),gpQ=new THREE.Quaternion(),gpV=new THREE.Vector3(),gpV2=new THREE.Vector3(),ONE3=V(1,1,1),RF=[.0098,.0088,.0078];
function handMat(A,rp,rq){const Qh=rq.clone().multiply(A.hq),W=KPV.clone().applyQuaternion(rq).add(rp).sub(A.k.clone().applyQuaternion(Qh));return new THREE.Matrix4().compose(W,Qh,ONE3);}
function cylLocal(cyl,M){const inv=M.clone().invert(),q=new THREE.Quaternion().setFromRotationMatrix(inv);return cyl.map(c=>({p:c.p.clone().applyMatrix4(inv),d:c.d.clone().applyQuaternion(q).normalize(),r:c.r}));}
function cylDist(v,cs){let m=1e9;for(const c of cs){gpV2.copy(v).sub(c.p);gpV2.addScaledVector(c.d,-gpV2.dot(c.d));m=Math.min(m,gpV2.length()-c.r);}return m;}
function chainPts(js,qs,tip,pre){if(pre)gpM.copy(pre);else gpM.identity();const pts=[];for(let k=0;k<js.length;k++){pts.push(js[k].b.position.clone().applyMatrix4(gpM));gpT.compose(js[k].b.position,qs[k],ONE3);gpM.multiply(gpT);}pts.push(tip.position.clone().applyMatrix4(gpM));return pts;}
function segHit(a,b,rf,cs){for(let t=.2;t<=1.0001;t+=.2){gpV.copy(a).lerp(b,t);if(cylDist(gpV,cs)<rf)return true;}return false;}
function graspChain(js,tip,cs,lo,mx,pre){const n=js.length,th=new Array(n).fill(0),qs=js.map(j=>j.q0.clone());
 for(let j=0;j<n;j++){let best=lo[j];for(let a=lo[j];a<=mx[j]+1e-6;a+=.035){qs[j].copy(js[j].q0).multiply(gpQ.setFromAxisAngle(js[j].ax,a));if(segHit(...chainPts(js,qs,tip,pre).slice(j,j+2),RF[Math.min(j,2)],cs))break;best=a;}
  th[j]=best;qs[j].copy(js[j].q0).multiply(gpQ.setFromAxisAngle(js[j].ax,best));}return th;}
function graspW(w){if(!SK.ok||w.gDone||!SK.arms[0].tips)return;w.gDone=true;
 for(const[A,cyl,s]of[[SK.arms[0],w.rcyl,'r'],[SK.arms[1],w.lcyl,'l']]){if(!cyl)continue;const rp=w[s+'p'],rq=w[s+'q'];poseSK(A,w[s+'c'],w[s+'t']);
  const qB=A.hq.clone().invert(),zl=V(0,0,1).applyQuaternion(qB),xl=V(1,0,0).applyQuaternion(qB),zr=V(0,0,1).applyQuaternion(rq);
  for(let it=0;it<5;it++){const cs=cylLocal(cyl,handMat(A,rp,rq));let need=0;for(const f of A.fin)need=Math.max(need,.0115-cylDist(f[0].b.position,cs));
   for(const t of[.3,.6,.9])for(const l of[-.018,0,.018])need=Math.max(need,.002-cylDist(A.k.clone().multiplyScalar(t).addScaledVector(xl,l).addScaledVector(zl,-.0115),cs));
   if(need<=0)break;rp.addScaledVector(zr,need+.0015);}
  const cs=cylLocal(cyl,handMat(A,rp,rq)),c=w[s+'c'].map(a=>a.slice());
  A.fin.forEach((f,i)=>{if(s==='r'&&i===0&&!w.melee)return;c[i]=graspChain(f,A.tips[i],cs,[-.35,-.1,-.05],[1.6,1.7,1.25]);if(w.melee&&w.kmin)c[i]=c[i].map((v,j)=>Math.max(v,w.kmin[j]));});w[s+'c']=c;   // faca: dedos sempre fechados (sem dedo apontando)
 
  if(s==='r'&&w.tfix)continue;const T=A.th,pre=new THREE.Matrix4().compose(T[0].b.position,T[0].b.quaternion,ONE3),th=graspChain([T[1],T[2]],A.ttip,cs,[-.25,-.15],[1.1,1.1],pre),t=w[s+'t'].slice();t[3]=th[0];t[4]=th[1];w[s+'t']=t;}}
function poseW(){if(SK.ok&&CW){graspW(CW);poseSK(SK.arms[0],CW.rc,CW.rt);poseSK(SK.arms[1],CW.lc,CW.lt);}}
const WL=$('wl'),WN=$('wn');let wlT=0;
/* armas longas um pouco mais altas na tela: a mão do gatilho aparece inteira (antes só o dedo aparecia na borda) */
for(let i=3;i<WEAP.length;i++){WEAP[i].hip.y+=.017;WEAP[i].hip.x+=.008;}
WL.innerHTML=WEAP.map((w,i)=>'<div><b>'+(i<9?i+1:i===9?'0':'−')+'</b>'+w.name+'</div>').join('');
function equip(i){if(CW){CW.ammo=pl.ammo;CW.res=pl.res;}lastW=cwi;cwi=i;CW=WEAP[i];for(const w of WEAP)w.g.visible=w===CW;
 mag=CW.mag;MUZ.copy(CW.muz);PORT.copy(CW.port);HIP=CW.hip;ADSP=CW.ads;L0P=CW.lp;L0Q=CW.lq;LGRAB=CW.lgrab;reticle=CW.ret;
 RH_.root.position.copy(CW.rp);RH_.root.quaternion.copy(CW.rq);flashS.position.copy(MUZ).z-=.03;
 pl.ammo=CW.ammo;pl.res=CW.res;ST.reload=-1;ST.inspect=-1;ST.act=-1;ST.slide=0;ST.draw=0;poseW();
 WN.textContent=CW.label;[...WL.children].forEach((d,k)=>d.classList.toggle('on',k===i));wlT=1.8;}
function switchTo(i){if(i<0||i>=WEAP.length||i===cwi||ST.next>=0||(typeof wOK==='function'&&!wOK(i)))return;ST.next=i;ST.reload=-1;ST.inspect=-1;}
const TV2=new THREE.Vector3(),TV3=new THREE.Vector3(),KNOFF=V(.014,.02,.004);
const QBOLT=(()=>{const x=V(0,0,-1),y=V(-1,-.35,0).normalize(),z=new THREE.Vector3().crossVectors(x,y).normalize();x.crossVectors(y,z);return basis(x,y,z);})();
