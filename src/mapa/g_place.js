/* ---------- distribuição dos objetos ---------- */
// Rua dos Apartamentos (base azul) e a junção com a Rua Estreita
[[24,0,0],[31,PI,2,1],[38,0,5]].forEach(([x,r,c,t])=>car(x,-36.85,r,c,t||0));car(50.5,-36.85,PI,3,2);[[26.3,PI,4,1],[31,0,1,1],[42.5,PI,6]].forEach(([x,r,c,t])=>car(x,-33.15,r,c,t||0));
for(const x of[22,34,46])lampStreet(x,-39.3,-PI/2);for(const x of[30.4,45])lampStreet(x,-30.7,PI/2);for(const x of[30.8,42.2])treePit(x,-39),tree(x,-39,.85);
{const M=AT(20.2,SW,-32.5);tb(MAT.awn[1],M,0,1.25,0,2.6,2.5,2);tb(MAT.dark,M,0,2.6,0,3,.12,2.4);tb(MAT.poster,M,0,1.4,-1.02,2.2,1.6,.02);col(18.9,SW,-33.5,21.5,SW+2.66,-31.5);}
bin(26.4,-30.6);bin(44,-39.4);
// Rua Estreita: estreita, de pedra, com o Lumière no meio
car(15,-28.2,0,6,1,true,SW);car(-9.5,-32.9,PI,1,1,true,SW);bike(4.4,-27.5,0);bike(6.3,-27.5,PI);postbox(-1.6,-27.6,0);bin(-12.5,-33.5);bin(9.5,-33.5);
for(const x of[-10,2,16])wallLamp(x,3.5,-33.8,0);for(const x of[-3,12])wallLamp(x,3.5,-27.2,PI);
// Largo do Poço
{const M=AT(-27,SW,-33.5);tc(MAT.stone,M,0,.45,0,1.15,.9,20);tc(MAT.water,M,0,.82,0,.98,.02,20);for(const s of[-1,1])tb(MAT.wood,M,s*1.05,1.4,0,.12,2,.12);tb(MAT.tiles,M,0,2.45,0,2.6,.12,1.6);col(-28.15,SW,-34.65,-25.85,SW+.9,-32.35);}
bench(-31.5,-37.2,0);bench(-26,-37.2,0);treePit(-31,-30);tree(-31,-30,.95);treePit(-28.75,-38.1);tree(-28.75,-38.1,.8);lampClassic(-27,-29.2);
for(const[x,z]of[[-33.4,-36],[-20.6,-35]])pLight('#ffb870',.6,9,x,3.4,z);
// Beco Antigo
for(const z of[-20,-2,16-12])wallLamp(-33.72,3.4+(Math.abs(z)<6?.9:0),z,PI/2);for(const z of[-23,-11,6])wallLamp(-30.28,3.3+(Math.abs(z)<6?.9:0),z,-PI/2);pLight('#ffb870',.9,10,-32,3.6,-12);
dumpster(-32.95,-20.5,PI/2);
for(const[z,y,z2]of[[-25.5,9,-22.5],[-15,12,-12],[-5,13,-7],[5,12,7.5]]){pipeV(-33.85,z,0,y);pipeV(-30.12,z2,0,y-1);}
tc(MAT.rust,AT(-33.9,0,-9),0,2.65,0,.045,38,8,null,PI/2);
for(const[z,y]of[[-22,7.6],[-12.5,8.2],[3.5,9]])cable(V3(-33.8,y,z),V3(-30.2,y-.4,z+1.6),.45);
// Pátio das Lavadeiras
{tb(MAT.stone,AT(-29.5,SW,15),0,.4,0,2.2,.8,1.2);col(-30.6,SW,14.4,-28.4,SW+.8,15.6);tb(MAT.water,AT(-29.5,SW,15),0,.78,0,2,.02,1);
 for(const[a,b]of[[[-33.8,4.2,12],[-22.2,4.2,13]],[[-33.8,4.4,18],[-22.2,4.4,19.5]]]){cable(V3(...a),V3(...b),.35);for(let k=1;k<6;k++){const t=k/6,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t,y=a[1]-.35*4*t*(1-t)-.05;tb(pick([MAT.curtain,MAT.awn[0],MAT.awn[2],MAT.white]),AT(x,y-.45,z),0,0,0,.8,.9,.02);}}
 treePit(-25,18.5);tree(-25,18.5,.8);bench(-23,11.5,-PI/2);
 for(const[x,z]of[[-33.6,13],[-22.4,20]])wallLamp(x,3.3,z,x<-28?PI/2:-PI/2);pLight('#ffb870',.7,10,-28,3.6,16);}
// Rua do Mercado (base vermelha)
[[-44,0,2],[-36,PI,0],[-28,0,6,1]].forEach(([x,r,c,t])=>car(x,35.1,r,c,t||0));[[-41,PI,7],[-25,0,3,1]].forEach(([x,r,c,t])=>car(x,29.15,r,c,t||0));
stall(-38,-33,26.65,1);stall(-31,-26,37.35,-1);for(const x of[-46,-32,-22])lampStreet(x,27.3,-PI/2);for(const x of[-40,-26])lampStreet(x,36.7,PI/2);
postbox(-21,26.6,PI);
// trecho estreito do mercado, com chicanes
car(-12,30.9,0,4,1,true,SW);stall(-9,-5,31.4,-1);bike(6,26.4,0);bike(6.9,26.4,0);bin(8.5,26.5);bin(27,28.6);
{const M=AT(22,SW,26.7);tc(MAT.iron,M,0,.55,0,.08,1.1,8);tb(MAT.white,M,-1.6,1.2,0,3.2,.08,.08,0,0,-.5);for(let k=0;k<4;k++)tb(MAT.red,M,-.4-k*.8,1.24,0,.3,.085,.085,0,0,-.5);col(21.9,SW,26.6,22.1,SW+1.2,26.8);}
for(const x of[16.6,22.3])bollard(x,26.5);for(const x of[-15,0,13])wallLamp(x,3.4,31.8,PI);
// Praça Vesper: fonte, árvores, bancos, luminárias, café
{const cx=1,cz=0,M=AT(cx,SW,cz),fs=MAT.stone.clone();fs.side=THREE.DoubleSide;
 geo(fs,new THREE.LatheGeometry([[3.88,.05],[4.62,.05],[4.66,.47],[4.5,.58],[3.98,.58],[3.9,.5],[3.86,.1]].map(p=>new THREE.Vector2(p[0],p[1])),56),M);
 geo(MAT.concD,new THREE.CircleGeometry(3.9,40).rotateX(-PI/2),AT(cx,SW+.08,cz));geo(MAT.water,new THREE.CircleGeometry(3.9,48).rotateX(-PI/2),AT(cx,SW+.38,cz));
 geo(fs,new THREE.LatheGeometry([[.001,0],[.8,0],[.8,.32],[.52,.44],[.38,1.4],[.52,1.5],[1.62,1.6],[1.68,1.7],[1.52,1.78],[.32,1.8],[.26,2.6],[.92,2.68],[.95,2.78],[.2,2.82],[.14,3.4],[.24,3.5],[.001,3.62]].map(p=>new THREE.Vector2(p[0],p[1])),40),M);
 geo(MAT.water,new THREE.CircleGeometry(1.48,32).rotateX(-PI/2),AT(cx,SW+1.72,cz));geo(MAT.water,new THREE.CircleGeometry(.84,24).rotateX(-PI/2),AT(cx,SW+2.74,cz));
 const fall=MAT.water.clone();fall.opacity=.35;geo(fall,new THREE.CylinderGeometry(1.64,1.72,1.3,40,1,true),AT(cx,SW+1.05,cz));geo(fall,new THREE.CylinderGeometry(.96,1.02,.9,32,1,true),AT(cx,SW+2.3,cz));
 for(let i=0;i<24;i++){const a=i/24*PI*2,x=cx+Math.cos(a)*4.27,z=cz+Math.sin(a)*4.27;col(x-.42,0,z-.42,x+.42,SW+.58,z+.42);}col(cx-3.6,0,cz-3.6,cx+3.6,SW+.36,cz+3.6);col(cx-.8,0,cz-.8,cx+.8,SW+3.6,cz+.8);}
for(const[x,z,s]of[[-10,-10,1],[12,-10.5,.9],[10,10.5,1],[-9,11,1.05],[20,10.5,.95],[-18,4,1]]){treePit(x,z);tree(x,z,s);}
for(const a of[PI/4,PI/2+.3,PI+PI/4,-PI/4]){const x=1+Math.cos(a)*7.4,z=Math.sin(a)*7.4;bench(x,z,Math.atan2(1-x,-z));}
for(const[x,z]of[[-21.3,-13.3],[-21.3,7.3],[-7.5,-13.2],[13.2,-13.2],[23.3,-5.3],[23.3,13.3],[-13.3,13.3]])lampClassic(x,z);
lampClassic(-20,-11,SW+1.5);lampClassic(-20,-5,SW+1.5);
adColumn(-12,4.5);
for(const[x,z]of[[17.5,-4.6],[20,-4.6],[14.6,-11.5],[14.6,-8.8]])bistro(x,z,x+z,2);parasol(18.8,-4.4);parasol(14.4,-10.2);
for(const x of[5.2,6.1,7.0])bike(x,12.95,PI/2);bin(-3.5,-13.3);
planter(-21.6,-3.6,-19.4,-2.4);
// Travessa do Relógio
for(const[x,z]of[[-13.7,-25],[-9.3,-16]])wallLamp(x,3.4,z,x<-11?PI/2:-PI/2);pLight('#ffb870',.6,9,-13,3.4,-19);
// Pátio das Glicínias: pérgola com trepadeira
{for(const[x,z]of[[21.2,-24.8],[26.8,-24.8],[21.2,-18.2],[26.8,-18.2]]){tc(MAT.iron,AT(x,SW,z),0,1.4,0,.06,2.8,8);col(x-.07,SW,z-.07,x+.07,SW+2.8,z+.07);}
 for(const z of[-24.8,-21.5,-18.2])tb(MAT.wood,AT(24,SW+2.86,z),0,0,0,6,.12,.12);for(const x of[21.2,24,26.8])tb(MAT.wood,AT(x,SW+2.98,-21.5),0,0,0,.12,.12,7);
 for(let k=0;k<26;k++)geo(MAT.leaf,new THREE.IcosahedronGeometry(rr(.45,.8),0),AT(rr(21,27),SW+rr(3,3.4),rr(-25,-18)));
 bench(22.4,-21.5,PI/2);bench(25.6,-21.5,-PI/2);planter(20.4,-25.6,27.6,-25.2);pLight('#ffcf90',.8,10,24,2.6,-21.5);}

// Rua do Café
bistro(27,-1.6,.3,2);bistro(30,1.6,.9,2);parasol(28.5,0);for(const z of[-2.6,2.6])planter(33.05,z-.3,33.95,z+.3);
// Rua Saint-Clair (comercial)
[[32.9,-24,PI/2,0],[32.9,-15,-PI/2,1],[39.1,-19,PI/2,4,1]].forEach(([x,z,r,c,t])=>car(x,z,r,c,t||0));
for(const z of[-20])lampStreet(30.8,z,0);for(const z of[-12,-27])lampStreet(41.2,z,PI);bike(41.55,-24,PI/2);bin(30.65,-14.6);
bistro(40.4,-6.2,.3,2);bistro(40.2,1.9,.9,2);{const M=AT(40.3,SW,-4.4,PI/2);tb(MAT.dark,M,0,.55,.12,.6,1,.03,0,.2);tb(MAT.dark,M,0,.55,-.12,.6,1,.03,0,-.2);col(40,SW,-4.75,40.6,SW+1,-4.05);}
bench(41,10,-PI/2);planter(34.4,17,35.2,22);bin(37.4,30);car(39.5,28,PI/2,2,1,true,SW);for(const z of[-6,10,19,31])wallLamp(z===10?41.8:34.2,3.4,z,z===10?-PI/2:PI/2);
// corredor de serviço
dumpster(54.35,-14,PI/2);crate(52.6,SW,-3.4,.05);crate(52.6,SW+.4,-3.35,-.08);crate(52.6,SW,-4.1,.1);bike(52.35,-6.5,PI/2);for(const z of[-24,-10])pipeV(52.15,z,0,12,MAT.zinc);pLight('#d8e4ff',.5,8,53.5,3.2,-20);
/* ---------- regiões, bases e API ---------- */
/* cobertura nas ruas compridas: quebra a linha de tiro direta para dentro das bases e dá onde se esconder no meio */
car(-33,29.25,0,2,2);
const ZONES=[{n:'BASE AZUL',x0:44,x1:56,z0:-40,z1:-30,y0:-1,y1:40,k:1},{n:'BASE VERMELHA',x0:-56,x1:-44,z0:26,z1:38,y0:-1,y1:40,k:1},{n:'GARAGEM VESPER',x0:-6.5,x1:22,z0:3.5,z1:26.5,y0:-6,y1:-.6,k:.12},{n:'BOULANGERIE AURORA',x0:42,x1:52,z0:-8,z1:4,y0:-1,y1:4.2,k:.3},{n:'EDIFÍCIO LUMIÈRE',x0:-6,x1:8,z0:-27,z1:-14,y0:-1,y1:7,k:.3},
 {n:'BECO ANTIGO',x0:-34,x1:-30,z0:-28,z1:10,y0:-1,y1:40,k:.7},{n:'BECO ANTIGO',x0:-30,x1:-22,z0:-2,z1:2,y0:-1,y1:40,k:.6},{n:'LARGO DO POÇO',x0:-34,x1:-14,z0:-39,z1:-28,y0:-1,y1:40,k:.85},
 {n:'PÁTIO DAS LAVADEIRAS',x0:-34,x1:-22,z0:4,z1:26,y0:-1,y1:40,k:.8},{n:'TRAVESSA DO RELÓGIO',x0:-17,x1:-9,z0:-27,z1:-14,y0:-1,y1:40,k:.75},{n:'PASSAGEM COBERTA',x0:8,x1:11,z0:-27,z1:-14,y0:-1,y1:40,k:.6},
 {n:'PÁTIO DAS GLICÍNIAS',x0:20,x1:30,z0:-30,z1:-3,y0:-1,y1:40,k:.85},{n:'PRAÇA VESPER',x0:-22,x1:24,z0:-14,z1:14,y0:-1,y1:40,k:1},{n:'RUA DO CAFÉ',x0:24,x1:34,z0:-3,z1:3,y0:-1,y1:40,k:1},
 {n:'CORREDOR DA PADARIA',x0:52,x1:56,z0:-30,z1:4,y0:-1,y1:40,k:.9},{n:'RUA SAINT-CLAIR',x0:30,x1:56,z0:-30,z1:32,y0:-1,y1:40,k:1},{n:'RUA ESTREITA',x0:-14,x1:18,z0:-35,z1:-27,y0:-1,y1:40,k:1},{n:'RUA DOS APARTAMENTOS',x0:-14,x1:56,z0:-40,z1:-27,y0:-1,y1:40,k:1},{n:'RUA DO MERCADO',x0:-56,x1:34,z0:14,z1:38,y0:-1,y1:40,k:1}];
const zoneAt=(x,y,z)=>{for(const Z of ZONES)if(x>=Z.x0&&x<=Z.x1&&z>=Z.z0&&z<=Z.z1&&y>=Z.y0&&y<=Z.y1)return Z;return null;};
const SPAWNS={A:[[50,-35.5],[50,-33],[47.5,-34.2],[52.5,-35.8],[52.5,-32.8]].map(([x,z])=>({x,y:0,z,yaw:PI/2})),B:[[-50,31],[-50,33.5],[-47.5,32.2],[-52.5,30.6],[-52.5,34]].map(([x,z])=>({x,y:SW,z,yaw:-PI/2}))};
/* placas de rua: o nome que a gente usa pra chamar posição, na parede perto das esquinas (2,5 m) */
buildGrid();
const PLN=['Rua dos Apartamentos','Rua Estreita','Largo do Poço','Beco Antigo','Pátio das Lavadeiras','Rua do Mercado','Praça Vesper','Travessa do Relógio','Passagem Coberta','Pátio das Glicínias','Rua do Café','Rua Saint-Clair','Corredor da Padaria','Base Azul','Base Vermelha'];
const plTex=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#10213f';g.fillRect(0,0,w,h);PLN.forEach((t,i)=>{const x=(i%4)*256,y=Math.floor(i/4)*64,bg=i===13?'#2457c8':i===14?'#b8262b':'#1b3f86';
 g.fillStyle=bg;g.fillRect(x+2,y+2,252,60);g.strokeStyle='rgba(244,244,236,.95)';g.lineWidth=3;g.strokeRect(x+7,y+7,242,50);g.fillStyle='#f4f4ec';g.textAlign='center';g.textBaseline='middle';
 let fs=30;g.font='700 '+fs+'px Arial,Helvetica,sans-serif';while(g.measureText(t).width>222&&fs>16){fs--;g.font='700 '+fs+'px Arial,Helvetica,sans-serif';}g.fillText(t,x+128,y+33);});});
MAT.plaque=ST({map:plTex,roughness:.35,metalness:.1,envMapIntensity:.8,alphaTest:.01,polygonOffset:true,polygonOffsetFactor:-1});MAT.plaque.name='plaque';
const PLC=[],segD=(x,z,S)=>{const ax=S.b[0]-S.a[0],az=S.b[1]-S.a[1],L2=ax*ax+az*az||1,t=clamp(((x-S.a[0])*ax+(z-S.a[1])*az)/L2,0,1);return Math.hypot(S.a[0]+ax*t-x,S.a[1]+az*t-z);};
for(const r of OPEN){const[,x0,z0,x1,z1]=r;
 const CP=[];for(const[ax,az,bx_,bz,dx,dz]of[[x0,z0+.3,x1,z0+.3,0,-1],[x0,z1-.3,x1,z1-.3,0,1],[x0+.3,z0,x0+.3,z1,-1,0],[x1-.3,z0,x1-.3,z1,1,0]]){const L=Math.hypot(bx_-ax,bz-az),us=[.85,L-.85];if(L>=6)us.push(L/2);if(L>=14)us.push(L/4,L*3/4);
  for(const u of us)CP.push([ax+(bx_-ax)*u/L,az+(bz-az)*u/L,dx,dz]);}
 for(const[px,pz,dx,dz]of CP){
  const gy=groundAt(px,pz,2,.45);if(gy<-.5||gy>1.2)continue;const y=gy+3.25,d=[dx,0,dz],t=ray([px,y,pz],d,1.2);if(t>.8)continue;
  let flat=true;for(const[l,h]of[[-.5,0],[.5,0],[0,-.3],[0,.3]]){const tt=ray([px+(dz?l:0),y+h,pz+(dx?l:0)],d,1.2);if(Math.abs(tt-t)>.04){flat=false;break;}}if(!flat)continue;
  const hx=px+dx*t,hz=pz+dz*t;let off=.03,shop=false;for(const S of FACESEG)if(segD(hx,hz,S)<.08){if(S.shop)shop=true;else off=.28;}if(shop)continue;
  const Z=zoneAt(hx-dx*.6,gy+.5,hz-dz*.6);if(!Z)continue;const k=PLN.findIndex(q=>q.toUpperCase()===Z.n);if(k<0)continue;
  PLC.push({x:hx,z:hz,y,dx,dz,k,off,vis:ray([hx-dx*.05,y,hz-dz*.05],[-dx,0,-dz],40)});}}
PLC.sort((a,b)=>b.vis-a.vis);const PLS=[],perName={};
for(const p of PLC){const n=perName[p.k]||0;if(n>=3||p.vis<2.8)continue;if(PLS.some(q=>(q.k===p.k&&Math.hypot(q.x-p.x,q.z-p.z)<14)||Math.hypot(q.x-p.x,q.z-p.z)<2))continue;PLS.push(p);perName[p.k]=n+1;}
for(const p of PLS){const g=new THREE.PlaneGeometry(1,.25),uv=g.attributes.uv,c=p.k%4,rw=Math.floor(p.k/4),u0=c/4,u1=(c+1)/4,v1=1-rw/8,v0=1-(rw+1)/8;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)>.5?u1:u0,uv.getY(i)>.5?v1:v0);
 const ry=Math.atan2(-p.dx,-p.dz),o=p.off;geo(MAT.plaque,g,AT(p.x-p.dx*(o+.026),p.y,p.z-p.dz*(o+.026),ry));geo(MAT.iron,new THREE.BoxGeometry(1.04,.29,.025),AT(p.x-p.dx*(o+.0125),p.y,p.z-p.dz*(o+.0125),ry));}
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
