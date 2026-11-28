// Bases A e B pintadas no asfalto e fechamento dos lotes — mapa/8-onde-fica-cada-coisa/bases-pintadas.js
/* bases pintadas no asfalto: letra grande e moldura na cor da equipe */
const bdTex=canvasTex(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.scale(.5,.5);[['A','BASE AZUL','#3a6fe0'],['B','BASE VERMELHA','#d23a36']].forEach(([L,t,c],i)=>{g.save();g.translate(i*512,0);g.strokeStyle=c;g.fillStyle=c;
 g.lineWidth=16;g.strokeRect(22,22,468,468);g.font='900 300px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(L,256,330);g.font='800 50px Arial,Helvetica,sans-serif';g.fillText(t,256,440);
 g.globalCompositeOperation='destination-out';let q=91+i*7;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let k=0;k<900;k++){g.globalAlpha=.2+r()*.6;g.beginPath();g.arc(r()*512,r()*512,.6+r()*2.4,0,7);g.fill();}g.restore();});});
MAT.baseDecal=ST({map:bdTex,alphaTest:.45,roughness:.75,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-2});MAT.baseDecal.name='baseDecal';MAT.baseDecal.userData.noCast=true;
for(const[x,z,ry,h,sz]of[[50.2,-34.05,PI/2,0,3.6],[-50,32.1,-PI/2,1,4.4]]){const g=new THREE.PlaneGeometry(sz,sz).rotateX(-PI/2),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,(uv.getX(i)>.5?.5:0)+h*.5);geo(MAT.baseDecal,g,AT(x,groundAt(x,z,1,.45)+.02,z,ry));}
MAT.rail.userData.noCast=true;MAT.sign.userData.noCast=true;
let tris=0;const MESHES=[];for(const[k,b]of BAT){const m=b.m;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));
 g.setIndex(b.c>65000?new THREE.Uint32BufferAttribute(b.i,1):new THREE.Uint16BufferAttribute(b.i,1));g.computeBoundingSphere();tris+=b.i.length/3;const ms=new THREE.Mesh(g,m);ms.castShadow=!m.userData.noCast&&!m.transparent;ms.receiveShadow=true;ms.matrixAutoUpdate=false;ms.updateMatrix();ms.userData.det=b.det;ms.userData.isMap=true;scene.add(ms);MESHES.push(ms);}
const nMeshes=BAT.size;BAT.clear();buildGrid();

