/* Braços riggados (recursos/modelos/bracos.json) com IK nas duas mãos
   Arquivo: jogo/armas/bracos/bracos-com-esqueleto.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- braços humanos com esqueleto (modelo GLB riggado) ----------
   Substitui os tubos procedurais: malha esculpida (ombro, bíceps, cotovelo, antebraço, punho, mão com falanges)
   deformada por ossos. IK de 2 ossos com eixo de dobra anatômico do cotovelo, mão orientada pelo alvo da arma,
   torção do punho dividida com o antebraço e dedos curvados nos ossos reais. */
const SK={ok:false,arms:[]};window.__sk=SK;
const RS_DES=new THREE.Vector3(.19,-.24,.1),BODY_YAW=-.35,SH_R=new THREE.Vector3(.2,-.25,.08),SH_L=new THREE.Vector3(-.19,-.26,-.17);
const KP=new THREE.Vector3(0,.085,-.003);
const k_a=new THREE.Vector3(),k_b=new THREE.Vector3(),k_c=new THREE.Vector3(),k_d=new THREE.Vector3(),k_e=new THREE.Vector3(),k_f=new THREE.Vector3(),k_p=new THREE.Vector3();
const k_q1=new THREE.Quaternion(),k_q2=new THREE.Quaternion(),k_q3=new THREE.Quaternion(),k_q4=new THREE.Quaternion(),k_m=new THREE.Matrix4();
function recolor(tex,tone,pw){const im=tex.image,w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);
 const d=g.getImageData(0,0,w,h),a=d.data;let s=0;for(let i=0;i<a.length;i+=4)s+=a[i]*.3+a[i+1]*.59+a[i+2]*.11;const mean=s/(a.length/4)||1;
 for(let i=0;i<a.length;i+=4){const k=Math.min(1.12,Math.max(.72,Math.pow((a[i]*.3+a[i+1]*.59+a[i+2]*.11)/mean,pw)));a[i]=tone[0]*k;a[i+1]=tone[1]*k;a[i+2]=tone[2]*k;}
 g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.flipY=tex.flipY;t.encoding=THREE.sRGBEncoding;t.wrapS=tex.wrapS;t.wrapT=tex.wrapT;t.anisotropy=8;return t;}
// remove a geometria dos botões de punho do paletó original (ilhas de malha mapeadas na área marrom da textura)
function dropButtons(geo,tex){const im=tex.image,w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);const a=g.getImageData(0,0,w,h).data;
 const uv=geo.attributes.uv,ix=geo.index;if(!ix)return;const src=ix.array,out=[];
 const brown=(u,v)=>{const x=Math.min(w-1,Math.max(0,u*w|0)),y=Math.min(h-1,Math.max(0,v*h|0)),i=(y*w+x)*4,r=a[i],gg=a[i+1],b=a[i+2];return r>55&&r<175&&gg<r*.78&&b<gg*.72&&(r*.3+gg*.59+b*.11)<120;};
 for(let t=0;t<src.length;t+=3){let u=0,v=0;for(let k=0;k<3;k++){u+=uv.getX(src[t+k]);v+=uv.getY(src[t+k]);}if(!brown(u/3,v/3))out.push(src[t],src[t+1],src[t+2]);}
 geo.setIndex(out);}
/* luva tática: dedos mais "gordinhos". Cada vértice dos dedos é afastado do eixo do osso do dedo (mais quanto mais preso ao dedo ele está) */
function fattenFingers(o,B,k){const g=o.geometry,pos=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,sk=o.skeleton,bones=sk.bones,G4=['getX','getY','getZ','getW'];
 const bp=i=>new THREE.Vector3().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(o.bindMatrixInverse),seg=new Map();
 for(const sd of['Right','Left'])for(const f of['Thumb','Index','Middle','Ring','Pinky'])for(let n=1;n<=4;n++){const i=bones.indexOf(B[sd+'Hand'+f+n]);if(i<0)continue;
  const a=bones.indexOf(B[sd+'Hand'+f+(n<4?n:n-1)]),b=bones.indexOf(B[sd+'Hand'+f+(n<4?n+1:n)]);if(a<0||b<0||a===b)continue;const A=bp(a),ax=bp(b).sub(A);if(ax.lengthSq()<1e-8)continue;seg.set(i,{A,ax});}
 const v=new THREE.Vector3(),c=new THREE.Vector3();
 for(let i=0;i<pos.count;i++){let wf=0,best=-1,bw=0;for(let q=0;q<4;q++){const w=sw[G4[q]](i),bi=si[G4[q]](i);if(seg.has(bi)){wf+=w;if(w>bw){bw=w;best=bi;}}}
  if(wf<.25)continue;const S=seg.get(best);v.fromBufferAttribute(pos,i);const t=clamp(v.clone().sub(S.A).dot(S.ax)/S.ax.lengthSq(),-.3,1.3);
  c.copy(S.A).addScaledVector(S.ax,t);v.sub(c).multiplyScalar(1+k*Math.min(1,wf)).add(c);pos.setXYZ(i,v.x,v.y,v.z);}
 pos.needsUpdate=true;g.computeBoundingSphere();}
/* textura de luva tática (tecido trançado fino + granulado irregular + manchas de uso), repetida pela mão em ladrilhos de ~1/6 do tamanho da mão:
   cor, relevo (normal map) e brilho variando. O tamanho do ladrilho é medido no próprio modelo (UV por unidade de comprimento). */
function gloveTex(o,B){const g=o.geometry,pos=g.attributes.position,uv=g.attributes.uv,si=g.attributes.skinIndex,sk=o.skeleton,bones=sk.bones;if(!uv)return;
 const hb=new Set(bones.map((b,i)=>/Hand/.test(b.name)?i:-1).filter(i=>i>=0)),bp=i=>new THREE.Vector3().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(o.bindMatrixInverse);
 const hand=bones.indexOf(B.RightHand),tip=bones.indexOf(B.RightHandMiddle4),handLen=hand>=0&&tip>=0?bp(hand).distanceTo(bp(tip)):.18;
 let su=0,sp=0;const ix=g.index?g.index.array:null,n=ix?ix.length:pos.count,P=new THREE.Vector3(),Q=new THREE.Vector3();
 for(let t=0;t<n;t+=3){const a=ix?ix[t]:t,b=ix?ix[t+1]:t+1;if(!hb.has(si.getX(a))||!hb.has(si.getX(b)))continue;P.fromBufferAttribute(pos,a);Q.fromBufferAttribute(pos,b);
  sp+=P.distanceTo(Q);su+=Math.hypot(uv.getX(a)-uv.getX(b),uv.getY(a)-uv.getY(b));}
 const uvPer=sp>0?su/sp:1,rep=1/((handLen/6)*uvPer),N=256,H=new Float32Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,weave=.5+.5*Math.sin(u*Math.PI*2*48+1.2*Math.sin(v*Math.PI*2*6))*Math.sin(v*Math.PI*2*48),peb=vn(u*40,v*40,40)*.6+vn(u*96,v*96,96)*.4,blot=vn(u*5,v*5,5);
  H[y*N+x]=.3*weave+.6*peb+.25*blot;}
 const cA=cv(N),cN=cv(N),cR=cv(N),dA=cA.getContext('2d').createImageData(N,N),dN=cN.getContext('2d').createImageData(N,N),dR=cR.getContext('2d').createImageData(N,N),h=(x,y)=>H[((y+N)%N)*N+((x+N)%N)];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,k=h(x,y),nx=(h(x-1,y)-h(x+1,y))*2.2,ny=(h(x,y-1)-h(x,y+1))*2.2,l=1/Math.hypot(nx,ny,1),cvar=.82+.28*k+.06*(vn(x/N*6,y/N*6,6)-.5);
  dA.data[i]=60*cvar;dA.data[i+1]=58*cvar;dA.data[i+2]=52*cvar;dA.data[i+3]=255;dN.data[i]=(nx*l*.5+.5)*255;dN.data[i+1]=(ny*l*.5+.5)*255;dN.data[i+2]=(l*.5+.5)*255;dN.data[i+3]=255;
  const r=(.68+.25*(1-k))*255;dR.data[i]=dR.data[i+1]=dR.data[i+2]=r;dR.data[i+3]=255;}
 cA.getContext('2d').putImageData(dA,0,0);cN.getContext('2d').putImageData(dN,0,0);cR.getContext('2d').putImageData(dR,0,0);
 const tx=(c,srgb)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=ANISO;if(srgb)t.encoding=THREE.sRGBEncoding;return t;};
 const m=o.material;m.map=tx(cA,true);m.color.set('#ffffff');m.normalMap=tx(cN);m.normalScale.set(1,1);m.roughnessMap=tx(cR);m.roughness=1;m.metalness=0;m.needsUpdate=true;}
function tightenCuffs(o,B,fn){const g=o.geometry,pos=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,sk=o.skeleton,bones=sk.bones,G4=['getX','getY','getZ','getW'];
 const sets=[['RightForeArm','RightHand'],['LeftForeArm','LeftHand']].map(([f,h])=>{const fi=bones.indexOf(B[f]),hi=bones.indexOf(B[h]),bp=i=>new THREE.Vector3().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(o.bindMatrixInverse);const E=bp(fi),H=bp(hi);return{fi,hi,E,ax:H.sub(E)};});
 const v=new THREE.Vector3(),c=new THREE.Vector3();
 for(let i=0;i<pos.count;i++){let best=-1,bw=0;for(let k=0;k<4;k++){const w=sw[G4[k]](i);if(w>bw){bw=w;best=si[G4[k]](i);}}
  for(const S of sets){if(best!==S.fi&&best!==S.hi)continue;v.fromBufferAttribute(pos,i);const t=v.clone().sub(S.E).dot(S.ax)/S.ax.lengthSq();if(t<.55||t>1.08)continue;
   c.copy(S.E).addScaledVector(S.ax,t);const f=fn(t);if(f===1)continue;v.sub(c).multiplyScalar(f).add(c);pos.setXYZ(i,v.x,v.y,v.z);}}
 pos.needsUpdate=true;}
function initSK(gl){const root=gl.scene,B={};root.traverse(o=>{if(o.isBone)B[o.name]=o;});
 if(!B.RightArm||!B.LeftHand||!B.RightHandIndex1)return;
 root.traverse(o=>{if(!o.isMesh)return;const n=o.name;
  if(n==='Wolf3D_Outfit_Top'){const m=o.material;dropButtons(o.geometry,m.map);SK.cuffMesh=o;m.map=recolor(m.map,[46,49,43],1.1);m.color.set('#ffffff');m.metalness=0;m.roughness=1;m.normalScale.set(1.6,1.6);}
  else if(n==='Wolf3D_Body'){const m=o.material;SK.gloveMesh=o;if(m.map){m.map=recolor(m.map,[60,58,52],1.6);m.color.set('#ffffff');}else m.color.set('#3c3a34').convertSRGBToLinear();m.metalness=0;m.roughness=.78;if(m.normalMap)m.normalScale.set(1.3,1.3);}
  else{o.visible=false;return;}
  o.frustumCulled=false;o.castShadow=o.receiveShadow=true;});
 for(const n of['Head','LeftUpLeg','RightUpLeg'])if(B[n])B[n].scale.setScalar(.001);
 const SS=THREE.MathUtils.smoothstep;if(SK.cuffMesh)try{tightenCuffs(SK.cuffMesh,B,t=>1-.34*SS(t,.6,.95));}catch(e){console.warn('punhos',e);}
 if(SK.gloveMesh)try{tightenCuffs(SK.gloveMesh,B,t=>1+.36*SS(t,.76,.85)*(1-SS(t,.97,1.03)));}catch(e){console.warn('luvas',e);}
 if(SK.gloveMesh)try{fattenFingers(SK.gloveMesh,B,.2);}catch(e){console.warn('dedos',e);}
 if(SK.gloveMesh)try{gloveTex(SK.gloveMesh,B);}catch(e){console.warn('textura da luva',e);}
 root.updateMatrixWorld(true);
 const FWD=new THREE.Vector3(0,0,1);
 for(const side of[1,-1]){const P=side>0?'Right':'Left',S=B[P+'Arm'],E=B[P+'ForeArm'],H=B[P+'Hand'];
  const sp=S.getWorldPosition(new THREE.Vector3()),ep=E.getWorldPosition(new THREE.Vector3()),hp=H.getWorldPosition(new THREE.Vector3());
  const qS=S.getWorldQuaternion(new THREE.Quaternion()),qH=H.getWorldQuaternion(new THREE.Quaternion()),iqH=qH.clone().invert();
  const aS=E.position.clone().normalize(),aE=H.position.clone().normalize();
  const nW=new THREE.Vector3().crossVectors(k_a.copy(ep).sub(sp).normalize(),FWD).normalize();
  const nS=nW.applyQuaternion(qS.clone().invert());nS.addScaledVector(aS,-nS.dot(aS)).normalize();
  const sB=basis(aS,nS,new THREE.Vector3().crossVectors(aS,nS)).invert();
  const lp=n=>B[P+'Hand'+n].getWorldPosition(new THREE.Vector3()).sub(hp).applyQuaternion(iqH);
  const i1=lp('Index1'),m1=lp('Middle1'),r1=lp('Ring1'),p1=lp('Pinky1'),t1=lp('Thumb1'),t2=lp('Thumb2');
  const y=m1.clone().normalize(),x=side>0?p1.clone().sub(i1):i1.clone().sub(p1),z=new THREE.Vector3().crossVectors(x,y).normalize();x.crossVectors(y,z).normalize();
  const k=i1.clone().add(m1).add(r1).add(p1).multiplyScalar(.25);
  // eixos de flexão de cada falange, no espaço local de cada osso
  const relQ=b=>iqH.clone().multiply(b.getWorldQuaternion(new THREE.Quaternion()));
  const ax=(b,v)=>v.clone().applyQuaternion(relQ(b).invert()).normalize();
  const fin=['Index','Middle','Ring','Pinky'].map(F=>[1,2,3].map(j=>{const b=B[P+'Hand'+F+j];return{b,q0:b.quaternion.clone(),ax:ax(b,x).negate()};}));
  const td=t2.clone().sub(t1).normalize(),tf=new THREE.Vector3().crossVectors(td,z.clone().negate()).normalize();
  const th=[1,2,3].map(j=>{const b=B[P+'HandThumb'+j];return{b,q0:b.quaternion.clone(),ax:ax(b,tf),ay:ax(b,y),az:ax(b,z)};});
  SK.arms.push({side,S,E,H,s0:S.quaternion.clone(),e0:E.quaternion.clone(),h0:H.quaternion.clone(),L1:sp.distanceTo(ep),L2:ep.distanceTo(hp),aS,aE,sB,
   hq:basis(x,y,z).invert(),k,fin,th,hd:side>0?RH_:LH,
   pole:side>0?new THREE.Vector3(.9,-1,.35).normalize():new THREE.Vector3(-1,-.9,.1).normalize()});}
 const body=new THREE.Group();body.add(root);vCam.add(body);body.rotation.y=Math.PI+BODY_YAW;
 vCam.updateMatrixWorld(true);const rs=vCam.worldToLocal(B.RightArm.getWorldPosition(new THREE.Vector3()));body.position.add(RS_DES).sub(rs);
 SK.body=body;SK.B=B;
 // ombros na posição de tiro (fora do campo de visão): só a articulação do ombro é deslocada, o resto do braço vem da IK
 vCam.updateMatrixWorld(true);for(const A of SK.arms){A.pc=A.S.parent.matrixWorld.clone().invert().multiply(vCam.matrixWorld);A.S.position.copy((A.side>0?CW.shR:CW.shL).clone().applyMatrix4(A.pc));}
 for(const A of SK.arms){const P=A.side>0?'Right':'Left';A.tips=['Index','Middle','Ring','Pinky'].map(F=>B[P+'Hand'+F+'4']);A.ttip=B[P+'HandThumb4'];}
 SK.ok=true;poseW();SK.ok=false;
 for(const m of ARMS_M)m.visible=false;for(const A of[ARM_R,ARM_L])if(A.strap&&A.strap.isObject3D)A.strap.visible=false;
 RH_.root.children[0].visible=false;LH.root.children[0].visible=false;
 SK.ok=true;if(typeof gfxApplied!=='undefined'&&gfxApplied)applyGfx();}
function poseSK(A,curls,t){A.fin.forEach((f,i)=>f.forEach((j,k)=>j.b.quaternion.copy(j.q0).multiply(k_q1.setFromAxisAngle(j.ax,curls[i][k]))));
 const T=A.th;T[0].b.quaternion.copy(T[0].q0).multiply(k_q1.setFromAxisAngle(T[0].ay,t[0]*A.side)).multiply(k_q2.setFromAxisAngle(T[0].ax,t[1])).multiply(k_q3.setFromAxisAngle(T[0].az,t[2]));
 T[1].b.quaternion.copy(T[1].q0).multiply(k_q1.setFromAxisAngle(T[1].ax,t[3]));T[2].b.quaternion.copy(T[2].q0).multiply(k_q1.setFromAxisAngle(T[2].ax,t[4]));}
function solveSK(A){const{S,E,H}=A,hr=A.hd.root;
 S.quaternion.copy(A.s0);E.quaternion.copy(A.e0);H.quaternion.copy(A.h0);S.updateMatrixWorld(true);
 // alvo: orientação da mão vem da empunhadura; punho posicionado para os nós dos dedos caírem na linha da empunhadura
 const Qh=hr.getWorldQuaternion(k_q1).multiply(A.hq);
 const W=hr.localToWorld(k_a.copy(KP)).sub(k_b.copy(A.k).applyQuaternion(Qh));
 const Sp=S.getWorldPosition(k_c),dv=k_d.copy(W).sub(Sp);let d=dv.length();const dir=dv.divideScalar(d||1);
 d=Math.min(Math.max(d,Math.abs(A.L1-A.L2)+.01),(A.L1+A.L2)*.999);
 const pole=k_e.copy(A.pole).applyQuaternion(vCam.quaternion);pole.addScaledVector(dir,-pole.dot(dir)).normalize();
 const ca=(A.L1*A.L1-A.L2*A.L2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,A.L1*A.L1-ca*ca));
 const Elb=k_f.copy(Sp).addScaledVector(dir,ca).addScaledVector(pole,hh),Wc=k_p.copy(Sp).addScaledVector(dir,d);
 const aD=k_b.copy(Elb).sub(Sp).normalize(),nD=k_a.crossVectors(pole,dir).normalize(),cD=new THREE.Vector3().crossVectors(aD,nD);
 const qSw=k_q2.setFromRotationMatrix(k_m.makeBasis(aD,nD,cD)).multiply(A.sB);
 S.quaternion.copy(S.parent.getWorldQuaternion(k_q3).invert().multiply(qSw));S.updateMatrixWorld(true);
 const qE=E.getWorldQuaternion(k_q3),fD=k_d.copy(Wc).sub(Elb).normalize(),cur=k_e.copy(A.aE).applyQuaternion(qE);
 const qEw=k_q4.setFromUnitVectors(cur,fD).multiply(qE);
 E.quaternion.copy(qSw.clone().invert().multiply(qEw));
 // torção dividida: metade da rotação do punho em torno do eixo do antebraço vai para o antebraço
 const qh=qEw.clone().invert().multiply(Qh),dq=qh.clone().multiply(A.h0.clone().invert()),t=A.aE,pr=dq.x*t.x+dq.y*t.y+dq.z*t.z;
 const tw=new THREE.Quaternion(t.x*pr,t.y*pr,t.z*pr,dq.w);if(tw.lengthSq()>1e-8){tw.normalize();const half=new THREE.Quaternion().slerp(tw,.5);E.quaternion.multiply(half);qh.premultiply(half.invert());}
 H.quaternion.copy(qh);S.updateMatrixWorld(true);}
const kT=new THREE.Vector3();function updateSK(){for(const A of SK.arms){A.S.position.lerp(kT.copy(A.side>0?CW.shR:CW.shL).applyMatrix4(A.pc),.15);solveSK(A);}}
// texturas via <img> (blob:), permitido pela política da página; ImageBitmapLoader usaria fetch
if(THREE.GLTFLoader){const H=window.__glh||(window.__glh={n:0,cib:window.createImageBitmap});if(H.n++===0){try{window.createImageBitmap=undefined;}catch(e){}}const done=()=>{if(--H.n<=0){H.n=0;try{window.createImageBitmap=H.cib;}catch(e){}}};
 new THREE.GLTFLoader().load('recursos/modelos/bracos.json',g=>{done();try{initSK(g);}catch(e){console.warn('braços: falha ao montar o modelo',e);}},undefined,e=>{done();console.warn('modelo dos braços não carregou; usando braços procedurais',e);});}
