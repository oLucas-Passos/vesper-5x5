/* Personagem de terceira pessoa (modelo riggado, animações e IK das mãos na arma). Usa recursos/modelos/personagem.json */
/* VESPER · personagens em terceira pessoa
   Corpo humano riggado (mesmo estilo dos braços), com o rosto, a pele, a roupa, o cabelo cacheado e os óculos da ficha.
   Manga curta: a parte do braço abaixo da barra vira pele (afinada até a grossura de um braço).
   Animações parado/andando/correndo vêm redirecionadas no arquivo; o tronco inclina com a mira e as mãos seguram a arma por IK. */
(function(){
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function srgb(h){return new THREE.Color(h).convertSRGBToLinear();}
const comp=(a,i,k)=>k===0?a.getX(i):k===1?a.getY(i):k===2?a.getZ(i):a.getW(i);
function boneIdx(sk,name){return sk.bones.findIndex(b=>b.name===name);}
/* troca a manga longa por manga curta + antebraço de pele */
function shortSleeves(top,bones,skinCol){const g=top.geometry,P=g.attributes.position,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,I=g.index.array,sk=top.skeleton;
 const sides=['Left','Right'].map(s=>{const S=bones[s+'Arm'].getWorldPosition(V()),E=bones[s+'ForeArm'].getWorldPosition(V()),W=bones[s+'Hand'].getWorldPosition(V());
  return{S,E,W,ids:new Set([s+'Arm',s+'ForeArm',s+'Hand'].map(n=>boneIdx(sk,n)))};});
 const sv=new Float32Array(P.count).fill(-1),side=new Int8Array(P.count).fill(-1),v=V(),a=V(),c=V();
 for(let i=0;i<P.count;i++){let bw=0,bi=-1;for(let k=0;k<4;k++){const w=comp(SW,i,k);if(w>bw){bw=w;bi=comp(SI,i,k);}}
  for(let s=0;s<2;s++){const A=sides[s];if(!A.ids.has(bi))continue;v.fromBufferAttribute(P,i);a.subVectors(A.E,A.S);let u=v.clone().sub(A.S).dot(a)/a.lengthSq();
   if(u>1){c.subVectors(A.W,A.E);u=1+v.clone().sub(A.E).dot(c)/c.lengthSq();}sv[i]=u;side[i]=s;}}
 const CUT=.52,keep=[],skin=[];for(let t=0;t<I.length;t+=3){const x=I[t],y=I[t+1],z=I[t+2];const s=(sv[x]+sv[y]+sv[z])/3;
  if(side[x]>=0&&side[x]===side[y]&&side[y]===side[z]&&s>CUT)skin.push(x,y,z);else keep.push(x,y,z);}
 const g2=g.clone();g.setIndex(keep);g2.setIndex(skin);const P2=g2.attributes.position;
 for(let i=0;i<P2.count;i++){if(side[i]<0||sv[i]<CUT-.1)continue;const A=sides[side[i]],u=sv[i];v.fromBufferAttribute(P2,i);
  let q,R;if(u<=1){q=A.S.clone().lerp(A.E,u);R=.047;}else{q=A.E.clone().lerp(A.W,Math.min(u-1,1));R=THREE.MathUtils.lerp(.043,.029,Math.min(1,u-1));}
  const d=v.clone().sub(q),r=d.length();if(r>R)d.multiplyScalar(R/r);v.copy(q).add(d);P2.setXYZ(i,v.x,v.y,v.z);}
 for(let i=0;i<P.count;i++){if(side[i]<0||sv[i]<=CUT||sv[i]>1)continue;const A=sides[side[i]];v.fromBufferAttribute(P,i);const ax=A.E.clone().sub(A.S),L2=ax.lengthSq();const dd=(CUT-sv[i]);v.addScaledVector(ax,dd);P.setXYZ(i,v.x,v.y,v.z);}
 P.needsUpdate=true;g2.computeVertexNormals();
 const m=new THREE.MeshStandardMaterial({color:skinCol,roughness:.62,metalness:0,skinning:true});const sm=new THREE.SkinnedMesh(g2,m);sm.name='VC_forearms';sm.bind(sk,top.bindMatrix);g2.boundingSphere=new THREE.Sphere(V(0,.95,0),1.25);top.parent.add(sm);
 // barra da camiseta no quadril (a peça original tem cauda de fraque)
 const I2=g.index.array,k2=[];for(let t=0;t<I2.length;t+=3){let cx=0,cy=0,cz=0;for(let k=0;k<3;k++){cx+=P.getX(I2[t+k])/3;cy+=P.getY(I2[t+k])/3;cz+=P.getZ(I2[t+k])/3;}
  if(cy<.955)continue;if(Math.abs(cx)<.09&&cy>1.4&&cy<1.6&&cz>.072)continue;k2.push(I2[t],I2[t+1],I2[t+2]);}g.setIndex(k2);}
/* cabelo cacheado: centenas de cachinhos irregulares em volta do crânio */
function hair(headBone,col){const hp=headBone.getWorldPosition(V()),C=hp.clone().add(V(0,.098,.012)),RS=V(.096,.104,.112),geos=[],rnd=(()=>{let s=11;return()=>((s=s*16807%2147483647)/2147483647);})();
 const N=460,base=new THREE.IcosahedronGeometry(1,0).toNonIndexed(),cv=new THREE.Color();
 for(let k=0;k<N;k++){const y=1-2*(k+.5)/N,r=Math.sqrt(1-y*y),th=k*2.39996;const d=V(Math.cos(th)*r,y,Math.sin(th)*r);
  const front=d.z>.25,back=d.z<-.3,sideE=Math.abs(d.x)>.72;let ok=front?d.y>.38+(Math.abs(d.x)<.5?.04:-.12):back?d.y>-.5:sideE?d.y>-.12:d.y>-.2;if(!ok)continue;
  const ext=1.08+.26*Math.max(0,d.y)+.12*(front?0:1)+rnd()*.16-(front&&d.y<.55?.06:0);const p=V(d.x*RS.x*ext,d.y*RS.y*ext,d.z*RS.z*ext).add(C);
  const s=.019+rnd()*.016,g=base.clone(),pa=g.attributes.position;for(let i=0;i<pa.count;i++){const f=.75+rnd()*.5;pa.setXYZ(i,pa.getX(i)*s*f,pa.getY(i)*s*f,pa.getZ(i)*s*f);}
  const nr=new Float32Array(pa.count*3);for(let i=0;i<pa.count;i++){const nx=pa.getX(i),ny=pa.getY(i),nz=pa.getZ(i),l=Math.hypot(nx,ny,nz)||1;nr[i*3]=nx/l*.7+d.x*.3;nr[i*3+1]=ny/l*.7+d.y*.3;nr[i*3+2]=nz/l*.7+d.z*.3;}g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.translate(p.x,p.y,p.z);const br=.75+rnd()*.5,cl=new Float32Array(pa.count*3);cv.copy(col).multiplyScalar(br);for(let i=0;i<pa.count;i++){cl[i*3]=cv.r;cl[i*3+1]=cv.g;cl[i*3+2]=cv.b;}g.setAttribute('color',new THREE.BufferAttribute(cl,3));geos.push(g);}
 // calota por baixo para não aparecer couro cabeludo entre os cachos
 const cap=new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI*.5);cap.scale(RS.x*1.03,RS.y*1.03,RS.z*1.03);cap.rotateX(-.4);cap.translate(C.x,C.y-.004,C.z-.006);
 const cc=new Float32Array(cap.attributes.position.count*3);cv.copy(col).multiplyScalar(.7);for(let i=0;i<cc.length;i+=3){cc[i]=cv.r;cc[i+1]=cv.g;cc[i+2]=cv.b;}cap.setAttribute('color',new THREE.BufferAttribute(cc,3));
 const cn=cap.toNonIndexed();cn.computeVertexNormals();const all=[cn,...geos],n=all.reduce((s,g)=>s+g.attributes.position.count,0),Pp=new Float32Array(n*3),Cc=new Float32Array(n*3),Nn=new Float32Array(n*3);let o=0;
 for(const g of all){Pp.set(g.attributes.position.array,o*3);Cc.set(g.attributes.color.array,o*3);Nn.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(Pp,3));G.setAttribute('color',new THREE.BufferAttribute(Cc,3));G.setAttribute('normal',new THREE.BufferAttribute(Nn,3));
 G.applyMatrix4(headBone.matrixWorld.clone().invert());const m=new THREE.Mesh(G,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0}));m.name='VC_hair';m.frustumCulled=false;headBone.add(m);}
/* óculos de armação preta retangular */
function glasses(headBone,eL,eR){const m=new THREE.MeshStandardMaterial({color:srgb('#0b0b0c'),roughness:.28,metalness:.1}),g=new THREE.Group(),z=Math.max(eL.z,eR.z)+.03,y=(eL.y+eR.y)/2-.006;
 const rim=(cx)=>{const W=.053,H=.033,t=.0042,o=new THREE.Shape();o.moveTo(-W/2,-H/2);o.lineTo(W/2,-H/2);o.lineTo(W/2,H/2);o.lineTo(-W/2,H/2);o.lineTo(-W/2,-H/2);
  const h=new THREE.Path();h.moveTo(-W/2+t,-H/2+t);h.lineTo(-W/2+t,H/2-t*1.4);h.lineTo(W/2-t,H/2-t*1.4);h.lineTo(W/2-t,-H/2+t);h.lineTo(-W/2+t,-H/2+t);o.holes.push(h);
  const ge=new THREE.ExtrudeGeometry(o,{depth:.006,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0012,bevelSegments:1});ge.translate(cx,y,z);return new THREE.Mesh(ge,m);};
 const cx=(eL.x+eR.x)/2,hw=Math.abs(eL.x-eR.x)/2;g.add(rim(cx+hw),rim(cx-hw));
 const br=new THREE.Mesh(new THREE.BoxGeometry(hw*2-.053,.005,.005),m);br.position.set(cx,y+.008,z+.003);g.add(br);
 for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(.005,.006,.105),m);t.position.set(cx+s*(hw+.03),y+.012,z-.05);t.rotation.y=s*.06;g.add(t);}
 const lens=new THREE.MeshStandardMaterial({color:srgb('#9fb2c0'),roughness:.05,metalness:.4,transparent:true,opacity:.18,depthWrite:false});
 for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.PlaneGeometry(.045,.025),lens);l.position.set(cx+s*hw,y,z+.004);g.add(l);}
 g.updateMatrixWorld(true);const inv=headBone.matrixWorld.clone().invert();g.traverse(o=>{if(o.isMesh){o.geometry=o.geometry.clone();o.updateMatrixWorld(true);o.geometry.applyMatrix4(o.matrixWorld);o.position.set(0,0,0);o.rotation.set(0,0,0);o.geometry.applyMatrix4(inv);}});
 g.name='VC_glasses';headBone.add(g);}
const VCHAR={ready:false,tpl:null,clips:null,
 load(url,spec){return new Promise((res,rej)=>{const H=window.__glh||(window.__glh={n:0,cib:window.createImageBitmap});if(H.n++===0){try{window.createImageBitmap=undefined;}catch(e){}}
  const done=()=>{if(--H.n<=0){H.n=0;try{window.createImageBitmap=H.cib;}catch(e){}}};
  new THREE.GLTFLoader().load(url,g=>{done();try{this.prep(g,spec||{});this.ready=true;res(this);}catch(e){rej(e);}},undefined,e=>{done();rej(e);});});},
 prep(g,spec){const root=g.scene,meshes={},bones={};root.traverse(o=>{if(o.isSkinnedMesh)meshes[o.name]=o;if(o.isBone)bones[o.name]=o;if(o.isMesh){o.castShadow=false;o.receiveShadow=false;if(o.isSkinnedMesh){o.geometry.boundingSphere=new THREE.Sphere(V(0,.95,0),1.25);o.frustumCulled=true;}}});
  root.updateMatrixWorld(true);const skin=srgb(spec.skin||'#764c34');
  shortSleeves(meshes.Wolf3D_Outfit_Top,bones,skin);hair(bones.Head,srgb(spec.hair||'#1d140e'));
  const eL=bones.LeftEye.getWorldPosition(V()),eR=bones.RightEye.getWorldPosition(V());glasses(bones.Head,eL,eR);
  for(const n in meshes){const m=meshes[n].material;if(m&&m.map)m.map.anisotropy=4;}
  this.tpl=root;this.clips={};for(const c of g.animations)this.clips[c.name]=c;},
 /* um personagem: grupo externo olha para -Z (igual aos outros objetos do jogo) */
 make(teamCol){const S=THREE.SkeletonUtils,inner=S.clone(this.tpl),outer=new THREE.Group();inner.rotation.y=Math.PI;outer.add(inner);outer.rotation.order='YXZ';
  const B={};inner.traverse(o=>{if(o.isBone)B[o.name]=o;});
  const mixer=new THREE.AnimationMixer(inner),A={};for(const k of['walk','run']){A[k]=mixer.clipAction(this.clips[k]);A[k].play();A[k].setEffectiveWeight(0);}
  A.walk.time=Math.random();A.run.time=Math.random()*.5;
  // braçadeira da equipe nos dois braços, por cima da manga
  const band=new THREE.MeshStandardMaterial({color:teamCol.clone().convertSRGBToLinear(),roughness:.5,emissive:teamCol.clone().convertSRGBToLinear(),emissiveIntensity:.15});inner.updateMatrixWorld(true);
  for(const s of['Left','Right']){const a=B[s+'Arm'],e=B[s+'ForeArm'],pa=a.getWorldPosition(V()),pe=e.getWorldPosition(V()),c=pa.clone().lerp(pe,.36),dir=pe.clone().sub(pa).normalize();
   const m=new THREE.Mesh(new THREE.CylinderGeometry(.084,.08,.045,18,1,true),band);m.material.side=THREE.DoubleSide;m.position.copy(c);m.quaternion.setFromUnitVectors(V(0,1,0),dir);m.updateMatrixWorld(true);
   const mw=m.matrixWorld.clone(),inv=a.matrixWorld.clone().invert().multiply(mw);m.position.set(0,0,0);m.quaternion.identity();m.applyMatrix4(inv);a.add(m);}
  const rest=[];for(const n of['Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'])if(B[n])rest.push([B[n],B[n].quaternion.clone()]);
  return{outer,inner,mixer,A,B,band,mats:[band],pitch:0,rest};},
 /* pose por quadro: velocidade, mira, arma */
 pose(c,dt,spd,pitch,gun,alive,G,cr,sl){cr=cr||0;sl=sl||0;const A=c.A,wi=THREE.MathUtils.clamp(1-spd/1.1,0,1),wr=THREE.MathUtils.clamp((spd-3)/1.6,0,1),ww=Math.max(0,1-wi-wr);
  A.walk.setEffectiveWeight(ww);A.run.setEffectiveWeight(wr);A.walk.timeScale=Math.max(.6,spd/1.5);A.run.timeScale=Math.max(.7,spd/5.2);
  for(const[b,q]of c.rest)b.quaternion.copy(q);c.inner.position.y=-(.4*cr+.52*sl);c.mixer.update(dt);if(!alive)return;
  const B=c.B;c.outer.updateMatrixWorld(true);
  // mira: tronco gira (ombro esquerdo à frente, como quem segura fuzil) e inclina com a mira; cabeça volta a olhar para frente
  const oq=c.outer.getWorldQuaternion(new THREE.Quaternion()),lat=V(1,0,0).applyQuaternion(oq),up=V(0,1,0).applyQuaternion(oq),tw=G?G.tw:0;
  const rot=(b,axis,ang)=>{b.getWorldQuaternion(_wq);_q.setFromAxisAngle(axis,ang);_wq.premultiply(_q);b.parent.getWorldQuaternion(_pq);b.quaternion.copy(_pq.invert().multiply(_wq));b.updateMatrixWorld(true);};
  // agachado: coxas para frente, joelhos dobrados; deslizando: uma perna esticada à frente, a outra dobrada, tronco para trás
  if(cr>.01||sl>.01){for(const s of['Left','Right']){const f=s==='Left';rot(B[s+'UpLeg'],lat,1.25*cr+(f?1.45:.55)*sl);rot(B[s+'Leg'],lat,-2.1*cr-(f?.22:2.0)*sl);rot(B[s+'Foot'],lat,.8*cr+(f?-.3:.5)*sl);}}
  for(const[n,k]of[['Spine',.34],['Spine1',.33],['Spine2',.33]]){rot(B[n],up,tw*k);rot(B[n],lat,(pitch*.85+.25*cr-.55*sl)*k);}
  if(sl>.01){rot(B.Neck,lat,.35*sl);}
  rot(B.Neck,up,-tw*.45);rot(B.Head,up,-tw*.55);rot(B.Neck,lat,pitch*.15);
  if(gun&&G){gun.updateMatrixWorld(true);const gq=gun.getWorldQuaternion(new THREE.Quaternion());
   ik(B.RightArm,B.RightForeArm,B.RightHand,gun.localToWorld(G.r.clone()),V(1,-1.1,.5).applyQuaternion(oq));ik(B.LeftArm,B.LeftForeArm,B.LeftHand,gun.localToWorld(G.l.clone()),V(-.6,-1.2,0).applyQuaternion(oq));
   handTo(B.RightHand,G.ry,G.rz,gq);handTo(B.LeftHand,G.ly,G.lz,gq);curl(c,'Right',G.rc);curl(c,'Left',G.lc);}}};
const _m=new THREE.Matrix4();
function handTo(h,y,z,gq){const Y=y.clone().applyQuaternion(gq).normalize(),Z0=z.clone().applyQuaternion(gq),X=new THREE.Vector3().crossVectors(Y,Z0).normalize(),Z=new THREE.Vector3().crossVectors(X,Y);
 _m.makeBasis(X,Y,Z);_wq.setFromRotationMatrix(_m);h.parent.getWorldQuaternion(_pq);h.quaternion.copy(_pq.invert().multiply(_wq));h.updateMatrixWorld(true);}
const FING=['Index','Middle','Ring','Pinky'];
function curl(c,side,k){if(!k)return;for(const f of FING)for(let n=1;n<=3;n++){const b=c.B[side+'Hand'+f+n];if(!b)continue;if(!b.userData.q0)b.userData.q0=b.quaternion.clone();b.quaternion.copy(b.userData.q0);b.rotateX(k*(n===1?.9:1.1));}
 const t=c.B[side+'HandThumb2'];if(t){if(!t.userData.q0)t.userData.q0=t.quaternion.clone();t.quaternion.copy(t.userData.q0);t.rotateX(k*.5);}}
const _a=V(),_b=V(),_c=V(),_d=V(),_q=new THREE.Quaternion(),_wq=new THREE.Quaternion(),_pq=new THREE.Quaternion();
function aim(bone,child,target){bone.updateMatrixWorld(true);const p=bone.getWorldPosition(_a),cp=child.getWorldPosition(_b);const v0=cp.sub(p).normalize(),v1=_c.copy(target).sub(p).normalize();
 _q.setFromUnitVectors(v0,v1);bone.getWorldQuaternion(_wq);_wq.premultiply(_q);bone.parent.getWorldQuaternion(_pq);bone.quaternion.copy(_pq.invert().multiply(_wq));bone.updateMatrixWorld(true);}
function ik(up,lo,hand,T,pole){up.updateMatrixWorld(true);const S=up.getWorldPosition(V()),E=lo.getWorldPosition(V()),W=hand.getWorldPosition(V());const a=S.distanceTo(E),b=E.distanceTo(W);
 const st=T.clone().sub(S);let d=st.length();d=Math.min(Math.max(d,.05),a+b-.002);st.normalize();const x=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-x*x));
 const pn=pole.clone().sub(st.clone().multiplyScalar(pole.dot(st))).normalize();const Ep=S.clone().addScaledVector(st,x).addScaledVector(pn,h);
 aim(up,lo,Ep);aim(lo,hand,S.clone().addScaledVector(st,d));}
window.VCHAR=VCHAR;})();
