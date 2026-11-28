/* Braços procedurais de reserva (quando o modelo riggado não carrega)
   Arquivo: jogo/armas/bracos/bracos-anatomicos.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- braços anatômicos: malha única ombro-pulso com IK ---------- */
const NS=60,NR=30;
const AK=[[0,.062,.058],[.08,.057,.054],[.2,.05,.052],[.32,.047,.054],[.44,.044,.046],[.515,.041,.043],[.58,.047,.042],[.68,.045,.039],[.8,.038,.032],[.9,.034,.029],[.94,.036,.032],[.97,.039,.035],[1,.038,.034]];
function armProf(s,o){let k=0;while(k<AK.length-2&&s>AK[k+1][0])k++;const a=AK[k],b=AK[k+1],t=sm(a[0],b[0],s);o[0]=lerp(a[1],b[1],t);o[1]=lerp(a[2],b[2],t);}
const ARMS_M=[];function makeArm(S,L1,L2,pole,side){const n=(NS+1)*(NR+1),pos=new Float32Array(n*3),col=new Float32Array(n*3),uv=new Float32Array(n*2),idx=[];
 for(let i=0;i<=NS;i++)for(let j=0;j<=NR;j++){const k=i*(NR+1)+j;uv[k*2]=j/NR;uv[k*2+1]=i/NS*2;}
 for(let i=0;i<NS;i++)for(let j=0;j<NR;j++){const a=i*(NR+1)+j,b=a+NR+1;idx.push(a,a+1,b,b,a+1,b+1);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(col,3).setUsage(THREE.DynamicDrawUsage));
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);const m=new THREE.Mesh(g,M.sleeve);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;vCam.add(m);ARMS_M.push(m);
 const strap=mesh(rbox(.03,.036,.007,.0025),M.strap2,0,0,0,vCam);strap.castShadow=true;
 return{S,L1,L2,pole:pole.normalize(),side,g,pos,col,strap,C:Array.from({length:NS+1},()=>new THREE.Vector3())};}
const _d=new THREE.Vector3(),_n=new THREE.Vector3(),_pp=new THREE.Vector3(),_E=new THREE.Vector3(),_T=new THREE.Vector3(),_N=new THREE.Vector3(),_B=new THREE.Vector3(),_a=new THREE.Vector3(),_b=new THREE.Vector3(),_q=new THREE.Vector3(),PR=[0,0];
function bez(p0,p1,p2,p3,t,o){const u=1-t;return o.set(0,0,0).addScaledVector(p0,u*u*u).addScaledVector(p1,3*u*u*t).addScaledVector(p2,3*u*t*t).addScaledVector(p3,t*t*t);}
function solveArm(A,W,hy){const S=A.S;_d.subVectors(W,S);let dist=_d.length();const k=Math.max(1,dist/(A.L1+A.L2-.01)),l1=A.L1*k,l2=A.L2*k;dist=Math.min(dist,l1+l2-1e-4);_n.copy(_d).normalize();
 const ia=(l1*l1-l2*l2+dist*dist)/(2*dist),ih=Math.sqrt(Math.max(0,l1*l1-ia*ia));_pp.copy(A.pole).addScaledVector(_n,-A.pole.dot(_n)).normalize();_E.copy(S).addScaledVector(_n,ia).addScaledVector(_pp,ih);
 _a.subVectors(_E,S).normalize();_b.subVectors(W,_E).normalize();const flex=clamp(Math.acos(clamp(_a.dot(_b),-1,1))/1.6,0,1.3),sE=l1/(l1+l2),fil=.07;
 const P0=_E.clone(),P1=_E.clone().addScaledVector(_b,l2*.35),P2=W.clone().addScaledVector(hy,-.09),Ea=_E.clone().addScaledVector(_a,-fil),Eb=new THREE.Vector3();bez(P0,P1,P2,W,fil/l2,Eb);
 for(let i=0;i<=NS;i++){const s=i/NS,c=A.C[i];if(s<sE){const u=s/sE,dE=(1-u)*l1;if(dE>fil)c.copy(S).lerp(_E,u);else{const t=.5-dE/fil*.5;_q.copy(Ea).lerp(_E,t*2>1?1:t*2);c.copy(Ea).lerp(_E,t).lerp(_q.copy(_E).lerp(Eb,t),t);}}
  else{const v=(s-sE)/(1-sE),dE=v*l2;if(dE<fil){const t=.5+dE/fil*.5;c.copy(Ea).lerp(_E,t).lerp(_q.copy(_E).lerp(Eb,t),t);}else bez(P0,P1,P2,W,v,c);}}
 const pos=A.pos,col=A.col,side=A.side;
 for(let i=0;i<=NS;i++){const s=i/NS,c=A.C[i];_T.subVectors(A.C[Math.min(NS,i+1)],A.C[Math.max(0,i-1)]).normalize();_N.copy(_pp).addScaledVector(_T,-_pp.dot(_T)).normalize();_B.crossVectors(_T,_N);armProf(s,PR);
  const ew=Math.exp(-(((s-sE)/.06)**2));
  for(let j=0;j<=NR;j++){const th=j/NR*Math.PI*2,co=Math.cos(th),si=Math.sin(th),sl=si*side,a=PR[0],b=PR[1];let r=1/Math.sqrt(co*co/(b*b)+si*si/(a*a));
   r+=.009*Math.exp(-(((s-.31)/.09)**2))*Math.max(0,-co)**1.5+.006*Math.exp(-(((s-.24)/.1)**2))*Math.max(0,co)**1.5+.007*Math.exp(-(((s-sE-.008)/.025)**2))*Math.max(0,co)**4;
   r+=.006*Math.exp(-(((s-sE-.11)/.08)**2))*Math.max(0,sl)**2+.004*Math.exp(-(((s-sE-.15)/.1)**2))*Math.max(0,-co);
   let f=ew*(.0022+.003*flex)*Math.sin((s-sE)*95+1.6*Math.sin(th*2+1))*(.45+.55*Math.max(0,-co))-ew*.004*flex*Math.max(0,-co)**2;
   f+=.0028*Math.sin(s*31+th*1.2+.7)*Math.exp(-(((s-sE-.2)/.14)**2))+.0026*Math.sin((s-.88)*160+1.2*Math.sin(th*3))*Math.exp(-(((s-.885)/.035)**2))+.0012*Math.sin(th*3+s*9)*Math.exp(-(((s-.28)/.14)**2));
   if(s>.88)f+=.0011*Math.sin(th*13+s*40)*sm(.88,.95,s);
   let ds=th-.55;ds=Math.atan2(Math.sin(ds),Math.cos(ds));const hem=.0024*Math.exp(-(((s-.965)/.012)**2)),seam=.0011*Math.exp(-((ds/.05)**2));r+=f+hem+seam;
   const k=(i*(NR+1)+j)*3,dx=_N.x*co+_B.x*si,dy=_N.y*co+_B.y*si,dz=_N.z*co+_B.z*si;pos[k]=c.x+dx*r;pos[k+1]=c.y+dy*r;pos[k+2]=c.z+dz*r;
   const ao=clamp(1+clamp(f/.003,-1,1)*.34,0,1.25)*(1-.28*Math.exp(-((ds/.022)**2)))*lerp(.62,1,sm(0,.3,s))*(1-.3*ew*Math.min(1,flex)*Math.max(0,-co)**2)*(1+hem*60);col[k]=col[k+1]=col[k+2]=ao;}
  if(Math.abs(s-.962)<.5/NS){const th=.55,rr=1/Math.sqrt(Math.cos(th)**2/(PR[1]**2)+Math.sin(th)**2/(PR[0]**2))+.004;_a.copy(_N).multiplyScalar(Math.cos(th)).addScaledVector(_B,Math.sin(th));
   A.strap.position.copy(c).addScaledVector(_a,rr);_b.crossVectors(_T,_a);A.strap.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(_b,_T,_a));}}
 A.g.attributes.position.needsUpdate=A.g.attributes.color.needsUpdate=true;A.g.computeVertexNormals();
 const nm=A.g.attributes.normal;for(let i=0;i<=NS;i++){const a=i*(NR+1),b=a+NR;const x=nm.getX(a)+nm.getX(b),y=nm.getY(a)+nm.getY(b),z=nm.getZ(a)+nm.getZ(b),l=Math.hypot(x,y,z)||1;nm.setXYZ(a,x/l,y/l,z/l);nm.setXYZ(b,x/l,y/l,z/l);}}
const ARM_R=makeArm(new THREE.Vector3(.17,-.27,.03),.34,.32,new THREE.Vector3(.75,-1,.3),1),ARM_L=makeArm(new THREE.Vector3(-.17,-.27,-.05),.34,.32,new THREE.Vector3(-.8,-1,.15),-1);
const IW=new THREE.Matrix4(),HMW=new THREE.Matrix4(),WW=new THREE.Vector3(),HY=new THREE.Vector3();const TV=new THREE.Vector3();
function updateArms(){IW.copy(vCam.matrixWorld).invert();for(const[A,hd]of[[ARM_R,RH_],[ARM_L,LH]]){HMW.multiplyMatrices(IW,hd.root.matrixWorld);WW.set(0,-.024,0).applyMatrix4(HMW);HY.set(0,1,0).transformDirection(HMW);solveArm(A,WW,HY);}}
