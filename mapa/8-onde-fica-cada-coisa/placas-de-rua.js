// Placas com o nome das ruas nas paredes — mapa/8-onde-fica-cada-coisa/placas-de-rua.js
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
