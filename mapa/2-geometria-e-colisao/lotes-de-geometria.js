// Junta toda a geometria estática por material (deixa o jogo leve) — mapa/2-geometria-e-colisao/lotes-de-geometria.js
/* ---------- lotes de geometria (tudo estático é fundido por material) ---------- */
const BAT=new Map();let DET=0;
function bat(m){const k=DET?m.uuid+'#d':m.uuid;let b=BAT.get(k);if(!b){b={m,det:!!DET,p:[],n:[],u:[],i:[],c:0};BAT.set(k,b);}return b;}
const det=f=>{const o=DET;DET=1;try{f();}finally{DET=o;}};
// caixa com UV no espaço do mundo (texturas contínuas). faces: 1 +x, 2 -x, 4 +y, 8 -y, 16 +z, 32 -z
function bx(m,x0,y0,z0,x1,y1,z1,t,f){if(x1<x0){const q=x0;x0=x1;x1=q;}if(y1<y0){const q=y0;y0=y1;y1=q;}if(z1<z0){const q=z0;z0=z1;z1=q;}t=t||1;f=f==null?63:f;const b=bat(m);
 const F=(n,vs,uf)=>{const s=b.c;for(const v of vs){b.p.push(v[0],v[1],v[2]);b.n.push(n[0],n[1],n[2]);const uv=uf(v);b.u.push(uv[0]/t,uv[1]/t);}b.i.push(s,s+1,s+2,s,s+2,s+3);b.c+=4;};
 if(f&1)F([1,0,0],[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],v=>[-v[2],v[1]]);
 if(f&2)F([-1,0,0],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],v=>[v[2],v[1]]);
 if(f&4)F([0,1,0],[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],v=>[v[0],-v[2]]);
 if(f&8)F([0,-1,0],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],v=>[v[0],v[2]]);
 if(f&16)F([0,0,1],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],v=>[v[0],v[1]]);
 if(f&32)F([0,0,-1],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],v=>[-v[0],v[1]]);}
const _v=new THREE.Vector3(),_nm=new THREE.Matrix3();
function geo(m,g,M){const b=bat(m),P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,s=b.c;_nm.getNormalMatrix(M);
 for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i).applyMatrix4(M);b.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(N,i).applyMatrix3(_nm).normalize();b.n.push(_v.x,_v.y,_v.z);if(U)b.u.push(U.getX(i),U.getY(i));else b.u.push(0,0);}
 if(g.index){const I=g.index.array;for(let i=0;i<I.length;i++)b.i.push(s+I[i]);}else for(let i=0;i<P.count;i++)b.i.push(s+i);b.c+=P.count;}
const _q=new THREE.Quaternion(),_e=new THREE.Euler(),_s=new THREE.Vector3();
const AT=(x,y,z,ry,sx,sy,sz)=>new THREE.Matrix4().compose(V3(x,y,z),_q.setFromEuler(_e.set(0,ry||0,0)),_s.set(sx||1,sy==null?(sx||1):sy,sz==null?(sx||1):sz));
const UBOX=new THREE.BoxGeometry(1,1,1),CYL={};
const cylG=(seg,r0,r1)=>{const k=seg+':'+(r1==null?1:(r1/r0).toFixed(3));return CYL[k]||(CYL[k]=new THREE.CylinderGeometry(r1==null?1:r1/r0,1,1,seg));};
// caixa/cilindro em coordenadas locais de um objeto (matriz do objeto M)
const tb=(m,M,x,y,z,w,h,d,ry,rx,rz)=>geo(m,UBOX,M.clone().multiply(new THREE.Matrix4().compose(V3(x,y,z),_q.setFromEuler(_e.set(rx||0,ry||0,rz||0)),_s.set(w,h,d))));
const tc=(m,M,x,y,z,r,h,seg,r1,rx,rz)=>geo(m,cylG(seg||12,r,r1),M.clone().multiply(new THREE.Matrix4().compose(V3(x,y,z),_q.setFromEuler(_e.set(rx||0,0,rz||0)),_s.set(r,h,r))));

