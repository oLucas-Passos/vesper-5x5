// Grade de navegação dos bots e o que o mapa entrega para o jogo — mapa/8-onde-fica-cada-coisa/navegacao-e-saida.js
/* malha de navegação dos bots (nível da rua e térreos; garagem e andares de cima ficam de fora) */
function buildNav(){const cs=.5,x0=-56,z0=-52,W=224,H=208,Y=new Float32Array(W*H),OK=new Uint8Array(W*H);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=x0+(i+.5)*cs,z=z0+(j+.5)*cs,g=groundAt(x,z,1.25,.45);if(g<-.6||g>1.7)continue;let free=true;
  for(const c of near(x,z,.5)){if(c.b[1]<=g+.46||c.a[1]>=g+1.75)continue;const cx=clamp(x,c.a[0],c.b[0]),cz=clamp(z,c.a[2],c.b[2]);if((x-cx)**2+(z-cz)**2<.36*.36){free=false;break;}}
  if(free){OK[j*W+i]=1;Y[j*W+i]=g;}}
 return{cs,x0,z0,W,H,Y,OK};}
let baked=false;function bake(){if(baked)return;baked=true;const S=SUN;for(const m of MESHES){const g=m.geometry,N=g.attributes.normal,n=N.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),d=Math.max(0,nx*S.x+ny*S.y+nz*S.z),a=.4+.24*(ny*.5+.5),l=.66*d;c[i*3]=a*.95+l;c[i*3+1]=a*.98+l*.86;c[i*3+2]=a*1.04+l*.7;}g.setAttribute('color',new THREE.BufferAttribute(c,3));}}
return{props:PROPLOG,doors:DOORS,open:OPEN,layout:LAYOUT,meshes:MESHES,bake,ray,rayN:RAYN,buildNav,sun,sky,colliders:COL,ramps:RAMPS,groundAt,collide,headAt,zoneAt,spawns:SPAWNS,sunDir:SUN.clone(),lights:PL,stats:{tris,meshes:nMeshes,colliders:COL.length},
 update(t,cp){sky.position.copy(cp);}};
};
