/* ---------- traçado do bairro ----------
   Os espaços abertos (ruas, becos, pátios, passagens) são desenhados à mão; os prédios preenchem todo o resto.
   Nada de ruas paralelas de ponta a ponta: as ruas dão desvios, há chicanes, pátios e passagens que cortam as quadras.
   tipos: R rua com calçada · N rua estreita de pedra · P praça · A beco · C pátio · K passagem coberta · S serviço · X chão feito à mão */
const OPEN=[
 // NE · Rua dos Apartamentos (base azul): beco sem saída a leste, desvia para oeste na Rua Estreita
 ['R',18,-40,56,-30],['N',-14,-34,24,-27],
 // NO · passagem coberta e Largo do Poço
 ['K',-20,-33,-14,-29],['C',-34,-39,-20,-28],
 // O · Beco Antigo (sobe no meio) e a passagem em arco para a praça
 ['X',-34,-28,-30,10],['X',-30,-2,-22,2],
 // SO · Pátio das Lavadeiras, ligação em L com a praça e arco para a Rua do Mercado
 ['C',-34,10,-22,22],['A',-26,4,-22,10],['K',-29,22,-25,26],
 // S · Rua do Mercado (base vermelha), larga no oeste e estreita com chicanes no leste
 ['R',-56,26,-20,38],['N',-20,26,-2,32],['N',-2,29,4,32],['N',4,26,24,32],['N',24,26,34,29],
 // centro · Praça Vesper, irregular
 ['P',-22,-14,16,8],['P',-14,8,24,14],['P',16,-6,24,8],
 // Travessa do Relógio em zigue-zague e passagem coberta ao lado do Lumière
 ['A',-14,-27,-11,-21],['A',-17,-21,-9,-17],['A',-12,-17,-9,-14],['K',8,-27,11,-14],
 // NE · Pátio das Glicínias e ligações
 ['K',23,-30,26,-26],['C',20,-26,28,-17],['A',28,-23,30,-20],['A',24,-17,27,-3],
 // Rua do Café (praça → comercial)
 ['N',24,-3,34,3],
 // L · Rua Saint-Clair (comercial) com chicane no meio
 ['R',30,-30,42,-8],['N',34,-8,42,6],['N',38,6,42,13],['N',34,13,42,16],['N',34,16,38,23],['N',34,23,42,32],
 // corredor de serviço atrás da padaria
 ['S',52,-30,55,4],
 // ligações do sul para a praça (por cima da garagem)
 ['K',-14,14,-11,26],['A',9,14,12,26]];
const ANCH=[[-6,-27,8,-14],[42,-8,52,4],[12,14,22,26]];
const GX0=-64,GZ0=-48,GQ=.5,GW=256,GH=188,TYPES='RNPACKSX';
const CELL=new Uint8Array(GW*GH),RESV=new Uint8Array(GW*GH);
function gmark(a,x0,z0,x1,z1,v){const i0=Math.max(0,Math.round((x0-GX0)/GQ)),i1=Math.min(GW,Math.round((x1-GX0)/GQ)),j0=Math.max(0,Math.round((z0-GZ0)/GQ)),j1=Math.min(GH,Math.round((z1-GZ0)/GQ));for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++)a[j*GW+i]=v;}
for(const o of OPEN)gmark(CELL,o[1],o[2],o[3],o[4],TYPES.indexOf(o[0])+1);
for(const r of ANCH)gmark(RESV,r[0],r[1],r[2],r[3],1);
const LAYOUT={x0:GX0,z0:GZ0,q:GQ,w:GW,h:GH,cell:CELL,resv:RESV};
const gopen=(i,j)=>i>=0&&j>=0&&i<GW&&j<GH&&CELL[j*GW+i]>0;
const gsolid=(i,j)=>i<0||j<0||i>=GW||j>=GH||(!CELL[j*GW+i]);
const gx=i=>GX0+i*GQ,gz=j=>GZ0+j*GQ;
/* junta células iguais em retângulos (guloso) */
function grects(key){const seen=new Uint8Array(GW*GH),out=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=key(i,j);if(!k||seen[j*GW+i])continue;
 let w=1;while(i+w<GW&&!seen[j*GW+i+w]&&key(i+w,j)===k)w++;let h=1;
 for(;j+h<GH;h++){let ok=true;for(let q=0;q<w;q++)if(seen[(j+h)*GW+i+q]||key(i+q,j+h)!==k){ok=false;break;}if(!ok)break;}
 for(let a=0;a<h;a++)for(let q=0;q<w;q++)seen[(j+a)*GW+i+q]=1;out.push({i,j,w,h,k});}return out;}

/* ---------- chão ---------- */
const SW=.15,HOLE=[-5,4,-2.5,9];gmark(CELL,HOLE[0],HOLE[1],HOLE[2],HOLE[3],0);
const nearSolid=(i,j,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(gsolid(i+a,j+b)&&!(i+a>=Math.round((HOLE[0]-GX0)/GQ)&&i+a<Math.round((HOLE[2]-GX0)/GQ)&&j+b>=Math.round((HOLE[1]-GZ0)/GQ)&&j+b<Math.round((HOLE[3]-GZ0)/GQ)))return true;return false;};
const FK=new Uint8Array(GW*GH);// 1 asfalto, 2 calçada, 3 pedra miúda, 4 laje de pátio, 5 concreto
for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const t=TYPES[CELL[j*GW+i]-1];if(!t||t==='X')continue;FK[j*GW+i]=t==='R'?(nearSolid(i,j,4)?2:1):t==='C'?4:t==='S'?5:3;}
gmark(CELL,HOLE[0],HOLE[1],HOLE[2],HOLE[3],3);
{const FM=[null,[MAT.asph,0,4],[MAT.walk,SW,2],[MAT.cob,SW,1.3],[MAT.stone,SW,2.4],[MAT.conc,SW,3]];
 for(const r of grects((i,j)=>FK[j*GW+i])){const f=FM[r.k];flo(f[0],gx(r.i),gz(r.j),gx(r.i+r.w),gz(r.j+r.h),f[1],.4,f[2]);}
 // meio-fio entre asfalto e calçada
 const fk=(i,j)=>i<0||j<0||i>=GW||j>=GH?0:FK[j*GW+i];
 for(let j=0;j<GH;j++){let s=-1;for(let i=0;i<=GW;i++){const e=i<GW&&fk(i,j)===1&&fk(i,j-1)===2;if(e&&s<0)s=i;if(!e&&s>=0){bx(MAT.curb,gx(s),-.25,gz(j),gx(i),SW+.006,gz(j)+.16,1.2,4|16|32);s=-1;}}
  s=-1;for(let i=0;i<=GW;i++){const e=i<GW&&fk(i,j)===1&&fk(i,j+1)===2;if(e&&s<0)s=i;if(!e&&s>=0){bx(MAT.curb,gx(s),-.25,gz(j+1)-.16,gx(i),SW+.006,gz(j+1),1.2,4|16|32);s=-1;}}}
 for(let i=0;i<GW;i++){let s=-1;for(let j=0;j<=GH;j++){const e=j<GH&&fk(i,j)===1&&fk(i-1,j)===2;if(e&&s<0)s=j;if(!e&&s>=0){bx(MAT.curb,gx(i),-.25,gz(s),gx(i)+.16,SW+.006,gz(j),1.2,1|2|4);s=-1;}}
  s=-1;for(let j=0;j<=GH;j++){const e=j<GH&&fk(i,j)===1&&fk(i+1,j)===2;if(e&&s<0)s=j;if(!e&&s>=0){bx(MAT.curb,gx(i+1)-.16,-.25,gz(s),gx(i+1),SW+.006,gz(j),1.2,1|2|4);s=-1;}}}}
// Beco Antigo: sobe 0,9 m no meio com degraus de pedra
const AX0=-34,AX1=-30,AT0=SW;flo(MAT.cob,AX0,-28,AX1,-9,AT0,.4,1.3);flo(MAT.cob,AX0,9,AX1,10,AT0,.4,1.3);
for(let k=1;k<=5;k++){flo(MAT.stone,AX0,-9+(k-1)*.6,AX1,-9+k*.6,AT0+k*.18,1.2,2.4);flo(MAT.stone,AX0,9-k*.6,AX1,9-(k-1)*.6,AT0+k*.18,1.2,2.4);}
flo(MAT.cob,AX0,-6,AX1,6,AT0+.9,1.2,1.3);
flo(MAT.cob,-30,-2,-26.4,2,AT0+.9,1.2,1.3);for(let k=1;k<=5;k++)flo(MAT.stone,-26.4+(k-1)*.6,-2,-26.4+k*.6,2,AT0+.9-k*.18,1.2,2.4);flo(MAT.cob,-23.4,-2,-22,2,AT0,.6,1.3);
// faixas e bueiros nas ruas largas
for(let x=20;x<54;x+=4.5)bx(MAT.white,x,0,-35.06,x+2.2,.012,-34.94,1,4);for(let x=-54;x<-22;x+=4.5)bx(MAT.white,x,0,31.94,x+2.2,.012,32.06,1,4);for(let z=-28;z<-10;z+=4.5)bx(MAT.white,35.94,0,z,36.06,.012,z+2.2,1,4);
for(const[x,z]of[[30,-35],[44,-35],[-40,32],[-28,30],[36,-18]])tc(MAT.iron,AT(x,0,z),0,.004,0,.34,.012,20);

/* ---------- prédios ---------- */
const shopF=(signs,awn,ex)=>Object.assign({gf:'shop',shops:signs.length,signs,awn},ex||{});
const resF=(ex)=>Object.assign({gf:'res'},ex||{});
// âncoras com interior (posições fixas)
const LUM={x0:-6,x1:8,z0:-27,z1:-14,fl:4,gh:3.8,fh:3.2,roof:'mansard',wallM:MAT.pl[2],col:false,core:false,lit:.0,shut:true,glassF:{1:MAT.glassT},
 faces:{n:resF({door:6.5,openDoor:true,gm0:MAT.glassT,num:1,bal:0}),s:resF({door:7.5,openDoor:true,gm0:MAT.glassT,openBal:{k:1,b:1}})}};
B(LUM);
const S4={x0:12,x1:22,z0:14,z1:26,fl:4,gh:4,roof:'pitch',col:false,core:false,faces:{n:shopF([9],2),s:{gf:'garage'}}};B(S4);
const BAK={x0:42,x1:52,z0:-8,z1:4,fl:4,gh:4.2,roof:'pitch',wallM:MAT.pl[6],col:false,core:false,faces:{w:shopF([0],0,{door:5.2,open:true,bakery:true})}};B(BAK);
// o resto: blocos sólidos viram lotes de 6 a 13 m com fachada só onde dá para a rua
const SIGNP=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,30,31];
function sideOpen(i0,j0,i1,j1,f){let n=0,o=0,ty={};const add=(i,j)=>{n++;if(gopen(i,j)){o++;const t=TYPES[CELL[j*GW+i]-1];ty[t]=(ty[t]||0)+1;}};
 if(f==='n')for(let i=i0;i<i1;i++)add(i,j0-1);else if(f==='s')for(let i=i0;i<i1;i++)add(i,j1);else if(f==='w')for(let j=j0;j<j1;j++)add(i0-1,j);else for(let j=j0;j<j1;j++)add(i1,j);
 let best='',bn=0;for(const t in ty)if(ty[t]>bn){bn=ty[t];best=t;}return{f:o/Math.max(1,n),t:best};}
const solidKey=(i,j)=>(!CELL[j*GW+i]&&!RESV[j*GW+i])?1:0;
const LOTS=[];
for(const r of grects(solidKey)){const W=r.w*GQ,D=r.h*GQ;const nx=Math.max(1,Math.round(W/rr(8,12))),nz=D>17?Math.max(2,Math.round(D/rr(9,13))):1;
 for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const i0=r.i+Math.round(r.w*a/nx),i1=r.i+Math.round(r.w*(a+1)/nx),j0=r.j+Math.round(r.h*b/nz),j1=r.j+Math.round(r.h*(b+1)/nz);if(i1-i0<2||j1-j0<2)continue;LOTS.push([i0,j0,i1,j1]);}}
for(const[i0,j0,i1,j1]of LOTS){const x0=gx(i0),x1=gx(i1),z0=gz(j0),z1=gz(j1),faces={};let front=false,narrow=false;
 for(const f of['n','s','w','e']){const L=f==='n'||f==='s'?x1-x0:z1-z0;if(L<4)continue;const s=sideOpen(i0,j0,i1,j1,f);if(s.f<.5)continue;front=true;
  const wide=s.t==='R'||s.t==='P'||s.t==='N';if(s.t==='A'||s.t==='K'||s.t==='X')narrow=true;
  if(wide&&chance(.62)){const n=Math.max(1,Math.min(3,Math.floor(L/6)));faces[f]=shopF(Array.from({length:n},()=>pick(SIGNP)),pick([0,1,2,3,null]));}
  else faces[f]=resF({bal:wide?rr(.15,.35):0,door:chance(.6)?rr(1.2,Math.max(1.3,L-1.2)):undefined});}
 const far=!front;B({x0,x1,z0,z1,fl:far?pick([4,5,5,6]):narrow?pick([4,5]):pick([3,4,4,5]),gh:pick([4,4.2]),roof:pick(['mansard','pitch','mansard','flat','pitch']),faces});}
// passagens cobertas: o prédio continua por cima, com arcos de pedra nas bocas
function archAt(o,horizX,pos,w,c){const hw=w/2,ir=hw-.25,sp=4.05-ir;const s=new THREE.Shape();s.moveTo(-hw,0);s.lineTo(-ir,0);s.lineTo(-ir,sp);s.absarc(0,sp,ir,PI,0,true);s.lineTo(ir,0);s.lineTo(hw,0);s.lineTo(hw,4.7);s.lineTo(-hw,4.7);s.lineTo(-hw,0);
 const g=new THREE.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false,curveSegments:16});g.translate(0,0,-.35);geo(MAT.stone,g,horizX?new THREE.Matrix4().makeRotationY(PI/2).setPosition(pos,0,c):new THREE.Matrix4().setPosition(c,0,pos));}
let KID=200;for(const o of OPEN){if(o[0]!=='K'&&!(o[0]==='X'&&o[1]===-30))continue;const[,x0,z0,x1,z1]=o,alongX=(x1-x0)>(z1-z0)||o[0]==='X',wm=pick(MAT.pl),H=4.2+2*3.25;
 bx(wm,x0,4.6,z0,x1,H,z1,3);col(x0,4.6,z0,x1,H+3,z1);roof({x0,x1,z0,z1,H,roof:'flat',wallM:wm,id:++KID});
 if(alongX){for(const x of[x0,x1])archAt(o,true,x,z1-z0,(z0+z1)/2);}else{for(const z of[z0,z1])archAt(o,false,z,x1-x0,(x0+x1)/2);}}
// terraço elevado na praça (oeste), com escada e balaustrada
{const T0=-22,T1=-17,U0=-12,U1=-4,TH=SW+1.5;bx(MAT.stone,T0,0,U0,T1,TH-.12,U1,2.4);col(T0,0,U0,T1,TH,U1);flo(MAT.cob,T0,U0,T1,U1,TH,.12,1.3);
 for(let k=0;k<5;k++){const x0=T1+k*.5;flo(MAT.stone,x0,-9.5,x0+.5,-6.5,TH-(k+1)*.3,.3+k*.3,2.4);}
 const bal=(x0,z0,x1,z1)=>{bx(MAT.stone,x0,TH,z0,x1,TH+.95,z1,2.4);col(x0,TH,z0,x1,TH+.95,z1);};bal(T1-.25,U0,T1,-9.5);bal(T1-.25,-6.5,T1,U1);bal(T0,U0,T1,U0+.25);bal(T0,U1-.25,T1,U1);}
// limites: tudo que não é aberto já é prédio; parede invisível no alto para ninguém subir em telhado
col(-64,0,-48.5,64,40,-48);col(-64,0,46,64,40,46.5);col(-64.5,0,-48,-64,40,46);col(64,0,-48,64.5,40,46);
// cidade ao longe: quadras simples além do limite, para o horizonte nunca ficar vazio; e chão contínuo por baixo
for(const[x0,z0,x1,z1]of[[-260,-260,260,-48],[-260,46,260,260],[-260,-48,-64,46],[64,-48,260,46]])bx(MAT.asph,x0,-.1,z0,x1,0,z1,8,4);
{let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let k=0;k<210;k++){const a=rnd()*PI*2,r=78+rnd()*120,cx=Math.cos(a)*r,cz=Math.sin(a)*r*.9;if(Math.abs(cx)<70&&Math.abs(cz)<54)continue;
  const w=10+rnd()*16,d=10+rnd()*16,h=12+rnd()*16,m=MAT.pl[(rnd()*7)|0];bx(m,cx-w/2,0,cz-d/2,cx+w/2,h,cz+d/2,3,55);bx(MAT.tiles,cx-w/2-.3,h,cz-d/2-.3,cx+w/2+.3,h+.4,cz+d/2+.3,2);}
 for(const[x0,z0,x1,z1]of[[-110,-60,110,-48],[-110,46,110,58],[-110,-48,-64,46],[64,-48,110,46]])for(let x=x0;x<x1;x+=14)for(let z=z0;z<z1;z+=14){const h=13+rnd()*9,m=MAT.pl[(rnd()*7)|0];bx(m,x,0,z,Math.min(x1,x+14),h,Math.min(z1,z+14),3,55);bx(MAT.tiles,x,h,z,Math.min(x1,x+14),h+.5,Math.min(z1,z+14),2);}}
