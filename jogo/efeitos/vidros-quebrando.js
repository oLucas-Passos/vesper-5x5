/* Vidros quebrando: todo tiro (seu, dos outros e dos bots) quebra os vidros que atravessa, e o tiro continua.
   Arquivo: jogo/efeitos/vidros-quebrando.js. Os vidros ficam no mapa (MAP.glass, mapa/8-onde-fica-cada-coisa/navegacao-e-saida.js).
   Cada um quebra os vidros ao ver o traçado do tiro, então todo mundo vê os mesmos vidros quebrados.
   Na rodada nova os vidros voltam. */
'use strict';
const VQ={sh:[],raf:0,geo:null,mat:null,d:[0,0,0]};
function quebraVidros(o,e){if(!MAP||!MAP.glass||!MAP.glass.n)return;const dx=e[0]-o[0],dy=e[1]-o[1],dz=e[2]-o[2],L=Math.hypot(dx,dy,dz);if(L<.3)return;
 const d=VQ.d;d[0]=dx/L;d[1]=dy/L;d[2]=dz/L;for(const i of MAP.glass.hit(o,d,L+.05)){const g=MAP.glass.brk(i);if(g)vidroFx(g,d);}}
function vidroFx(g,d){const cx=(g.a[0]+g.b[0])/2,cy=(g.a[1]+g.b[1])/2,cz=(g.a[2]+g.b[2])/2,w=Math.max(g.b[0]-g.a[0],g.b[2]-g.a[2]),h=g.b[1]-g.a[1];
 const dist=Math.hypot(cx-cam.position.x,cy-cam.position.y,cz-cam.position.z),v=clamp(1/(1+dist/7),.04,1);
 try{nz(5200,.32,.26*v,'highpass');nz(2600,.18,.14*v,'bandpass');for(let k=0;k<5;k++)setTimeout(()=>tone(2600+Math.random()*2400,.07,.05*v,'triangle'),40+k*45+Math.random()*30);}catch(er){}
 if(dist>70)return;
 if(!VQ.geo){VQ.geo=new THREE.BufferGeometry();VQ.geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,.06,0,0,.02,.08,0],3));VQ.geo.computeVertexNormals();
  VQ.mat=new THREE.MeshBasicMaterial({color:0xc8dde6,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false});}
 const n=Math.min(26,8+Math.round(w*h*6));
 for(let k=0;k<n;k++){const m=new THREE.Mesh(VQ.geo,VQ.mat);const u=Math.random()-.5,s=.4+Math.random()*1.3;
  m.position.set(cx+(g.f==='n'||g.f==='s'?u*w:0),cy+(Math.random()-.5)*h,cz+(g.f==='e'||g.f==='w'?u*w:0));m.scale.setScalar(s);m.rotation.set(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3);
  m.userData={v:new THREE.Vector3(d[0]*(1.5+Math.random()*2.5)+(Math.random()-.5),d[1]*2+Math.random()*1.2,d[2]*(1.5+Math.random()*2.5)+(Math.random()-.5)),r:new THREE.Vector3(Math.random()*9,Math.random()*9,Math.random()*9),t:0,fl:MAP.groundAt(m.position.x,m.position.z,m.position.y,.1)};
  scene.add(m);VQ.sh.push(m);}
 if(!VQ.raf){let t0=performance.now();const f=()=>{const t=performance.now(),dt=Math.min(.05,(t-t0)/1000);t0=t;
  for(let i=VQ.sh.length-1;i>=0;i--){const m=VQ.sh[i],U=m.userData;U.t+=dt;
   if(m.position.y>U.fl+.01){U.v.y-=9.8*dt;m.position.addScaledVector(U.v,dt);m.rotation.x+=U.r.x*dt;m.rotation.y+=U.r.y*dt;m.rotation.z+=U.r.z*dt;if(m.position.y<=U.fl+.01){m.position.y=U.fl+.01;U.v.set(0,0,0);m.rotation.x=-Math.PI/2;}}
   if(U.t>6){scene.remove(m);VQ.sh.splice(i,1);}}
  VQ.raf=VQ.sh.length?requestAnimationFrame(f):0;};VQ.raf=requestAnimationFrame(f);}}
function vidrosNovaRodada(){if(MAP&&MAP.glass)MAP.glass.reset();for(const m of VQ.sh)scene.remove(m);VQ.sh.length=0;}
