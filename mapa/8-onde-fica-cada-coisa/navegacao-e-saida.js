// Grade de navegação dos bots e o que o mapa entrega para o jogo — mapa/8-onde-fica-cada-coisa/navegacao-e-saida.js
/* malha de navegação dos bots (nível da rua e térreos; garagem e andares de cima ficam de fora) */
function buildNav(){const cs=.5,x0=-56,z0=-52,W=224,H=208,Y=new Float32Array(W*H),OK=new Uint8Array(W*H);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=x0+(i+.5)*cs,z=z0+(j+.5)*cs,g=groundAt(x,z,1.25,.45);if(g<-.6||g>1.7)continue;let free=true;
  for(const c of near(x,z,.5)){if(c.b[1]<=g+.46||c.a[1]>=g+1.75)continue;const cx=clamp(x,c.a[0],c.b[0]),cz=clamp(z,c.a[2],c.b[2]);if((x-cx)**2+(z-cz)**2<.36*.36){free=false;break;}}
  if(free){OK[j*W+i]=1;Y[j*W+i]=g;}}
 return{cs,x0,z0,W,H,Y,OK};}
/* vidros quebráveis: um InstancedMesh por material; quebrar = esconder a instância */
const GLASS=(()=>{const byM=new Map();GLS.forEach((g,i)=>{let L=byM.get(g.m);if(!L)byM.set(g.m,L=[]);L.push(i);});const M4=new THREE.Matrix4(),Z=new THREE.Matrix4().makeScale(0,0,0),Q=new THREE.Quaternion();
 const pos=g=>M4.compose(V3((g.a[0]+g.b[0])/2,(g.a[1]+g.b[1])/2,(g.a[2]+g.b[2])/2),Q,V3(Math.max(.002,g.b[0]-g.a[0]),g.b[1]-g.a[1],Math.max(.002,g.b[2]-g.a[2])));
 for(const[m,L]of byM){const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),m,L.length);im.frustumCulled=false;L.forEach((gi,k)=>{const g=GLS[gi];g.im=im;g.k=k;im.setMatrixAt(k,pos(g));});im.instanceMatrix.needsUpdate=true;im.userData.isMap=true;im.receiveShadow=true;scene.add(im);MESHES.push(im);}
 const out=[0,0];
 /* atrás de vidro quebrado de prédio fechado aparece um cômodo escuro (em vez da parede) */
 const BK=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0x0d0f12}),GLS.length);BK.frustumCulled=false;BK.userData.isMap=true;
 for(let i=0;i<GLS.length;i++)BK.setMatrixAt(i,Z);BK.instanceMatrix.needsUpdate=true;scene.add(BK);MESHES.push(BK);
 const NRM={s:[0,0,1],n:[0,0,-1],e:[1,0,0],w:[-1,0,0]};
 const fechado=g=>{const n=NRM[g.f]||[0,0,1],c=[(g.a[0]+g.b[0])/2+n[0]*.3,(g.a[1]+g.b[1])/2,(g.a[2]+g.b[2])/2+n[2]*.3];let t=1e9;for(const C of COL){if(fina(C))continue;const r=rbx(c,[-n[0],0,-n[2]],C.a,C.b,1.2,out);if(r<t)t=r;}return t<.75;};
 return{n:GLS.length,list:GLS,
  hit(o,d,maxT){const R=[];for(let i=0;i<GLS.length;i++){const g=GLS[i];if(g.br)continue;const t=rbx(o,d,g.a,g.b,maxT,out);if(t<maxT)R.push(i);}return R;},
  brk(i){const g=GLS[i];if(!g||g.br)return null;g.br=true;g.im.setMatrixAt(g.k,Z);g.im.instanceMatrix.needsUpdate=true;if(g.fc==null)g.fc=fechado(g);if(g.fc){const n=NRM[g.f]||[0,0,1];pos(g);M4.elements[12]-=n[0]*.035;M4.elements[14]-=n[2]*.035;BK.setMatrixAt(i,M4);BK.instanceMatrix.needsUpdate=true;}return g;},
  reset(){GLS.forEach((g,i)=>{if(g.br){g.br=false;g.im.setMatrixAt(g.k,pos(g));g.im.instanceMatrix.needsUpdate=true;BK.setMatrixAt(i,Z);BK.instanceMatrix.needsUpdate=true;}});}};})();
let baked=false;function bake(){if(baked)return;baked=true;const S=SUN;for(const m of MESHES){const g=m.geometry,N=g.attributes.normal,n=N.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),d=Math.max(0,nx*S.x+ny*S.y+nz*S.z),a=.4+.24*(ny*.5+.5),l=.66*d;c[i*3]=a*.95+l;c[i*3+1]=a*.98+l*.86;c[i*3+2]=a*1.04+l*.7;}g.setAttribute('color',new THREE.BufferAttribute(c,3));}}
return{glass:GLASS,props:PROPLOG,doors:DOORS,open:OPEN,layout:LAYOUT,meshes:MESHES,bake,ray,rayN:RAYN,buildNav,sun,sky,colliders:COL,ramps:RAMPS,groundAt,collide,headAt,zoneAt,spawns:SPAWNS,sunDir:SUN.clone(),lights:PL,stats:{tris,meshes:nMeshes,colliders:COL.length},
 update(t,cp){sky.position.copy(cp);}};
};
