/* Padrões das skins e das lâminas das facas, todos desenhados por código (nenhuma imagem), e a troca de material nas armas
   Arquivo: jogo/itens/padroes-de-skin.js (a ordem de carregamento está em jogo/carregador.js)
   Cada padrão vira uma textura de 256×256 que se repete a cada 16 cm, no mesmo UV das armas (WS em texturas-e-marcacoes.js).
   Tipos (k): sol (cor lisa), camo, dig (digital), lis (listras), fade, carb (carbono), dam (damasco), mar (mármore),
   hex (colmeia), resp (respingo), circ (circuito), ouro (gravado), gal (galáxia), lava, aur (aurora), dop (doppler),
   ond (ondas), esc (escamas), tri (triângulos).
   Escala: s = tamanho do ladrilho em metros (padrão 0,16); su/sv = só ao longo / só na altura. */
'use strict';
const hx3=s=>{const n=parseInt(s.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];};
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const frc=x=>x-Math.floor(x);
const rnd=seed=>{let q=(seed>>>0)%2147483646+1;return()=>(q=q*16807%2147483647)/2147483647;};
const hash2=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
const PN=256;
/* desenho pixel a pixel: f(u,v,cor,brilho,x,y), com u,v de 0 a 1 (v=1 no alto da textura) */
function pixC(f,emis){const c=cv(PN),g=c.getContext('2d'),D=g.createImageData(PN,PN),d=D.data;let ec=null,ED=null,ed=null;
 if(emis){ec=cv(PN);ED=ec.getContext('2d').createImageData(PN,PN);ed=ED.data;}
 const o=[0,0,0],e=[0,0,0];
 for(let y=0;y<PN;y++)for(let x=0;x<PN;x++){const u=(x+.5)/PN,v=1-(y+.5)/PN;e[0]=e[1]=e[2]=0;f(u,v,o,e,x,y);const i=(y*PN+x)*4;
  d[i]=o[0]*255;d[i+1]=o[1]*255;d[i+2]=o[2]*255;d[i+3]=255;if(ed){ed[i]=e[0]*255;ed[i+1]=e[1]*255;ed[i+2]=e[2]*255;ed[i+3]=255;}}
 g.putImageData(D,0,0);if(ec)ec.getContext('2d').putImageData(ED,0,0);return{c,e:ec};}
/* desenho com canvas; W(fn) desenha 9 vezes deslocado para a textura emendar sem costura */
function canvC(bg,draw,emis){const c=cv(PN),g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,PN,PN);let ec=null,ge=null;
 if(emis){ec=cv(PN);ge=ec.getContext('2d');ge.fillStyle='#000';ge.fillRect(0,0,PN,PN);}
 const W=fn=>{for(const ox of[-PN,0,PN])for(const oy of[-PN,0,PN]){g.save();g.translate(ox,oy);if(ge){ge.save();ge.translate(ox,oy);}fn(g,ge);g.restore();if(ge)ge.restore();}};
 draw(g,ge,W);return{c,e:ec};}
const grain=(u,v,o,c,k)=>{const n=(vn(u*128,v*128,128)-.5)*k;o[0]=c[0]+n;o[1]=c[1]+n;o[2]=c[2]+n;};
const ramp=(C,t)=>{t=clamp(t,0,1)*(C.length-1);const i=Math.min(C.length-2,Math.floor(t));return mix3(C[i],C[i+1],sst(0,1,t-i));};
const PAT={
 camo(P){const C=P.c.map(hx3),F=P.f||4;return pixC((u,v,o)=>{let c=C[0];
  if(fbm(u*F,v*F,F,4)>.53)c=C[1];if(fbm(u*F+3.7,v*F+9.1,F,4)>.56)c=C[2];if(C[3]&&fbm(u*F*2+1.3,v*F*2+5.2,F*2,3)>.6)c=C[3];grain(u,v,o,c,.05);});},
 dig(P){const C=P.c.map(hx3),F=P.f||4,Q=P.q||32;return pixC((u,v,o)=>{const a=(Math.floor(u*Q)+.5)/Q,b=(Math.floor(v*Q)+.5)/Q;let c=C[0];
  if(fbm(a*F,b*F,F,3)>.52)c=C[1];if(fbm(a*F+3.7,b*F+9.1,F,3)>.57)c=C[2];if(C[3]&&fbm(a*F*2+1.3,b*F*2+5.2,F*2,3)>.62)c=C[3];grain(u,v,o,c,.04);});},
 lis(P){const C=P.c.map(hx3),F=P.f||5,w=P.w||.4;return pixC((u,v,o)=>{const wp=fbm(u*2,v*2,2,4),s=Math.sin(2*Math.PI*(u*F+.55*wp+.08*Math.sin(2*Math.PI*v)));
  const th=1-w*(.35+1.1*fbm(u*4+2,v*2+7,2,3)),k=sst(th-.04,th+.04,s);grain(u,v,o,mix3(C[0],C[1],k),.05);});},
 fade(P){const C=P.c.map(hx3);return pixC((u,v,o)=>{const n=(vn(u*220,v*220,220)-.5)*.035,c=ramp(C,u);o[0]=c[0]+n;o[1]=c[1]+n;o[2]=c[2]+n;});},
 carb(P){const C=P.c.map(hx3),Q=32;return pixC((u,v,o)=>{const a=u*Q,b=v*Q,i=Math.floor(a),j=Math.floor(b),la=a-i,lb=b-j,hor=(((i+j)>>1)&1)===0;
  const ac=hor?lb:la,al=hor?la:lb,k=.3+.7*Math.pow(Math.sin(Math.PI*ac),.7)*(.8+.2*Math.sin(Math.PI*al));const c=mix3(C[0],C[1],k*.6);o[0]=c[0];o[1]=c[1];o[2]=c[2];});},
 dam(P){const C=P.c.map(hx3);return pixC((u,v,o)=>{const t=.5+.5*Math.sin(2*Math.PI*(v*5+1.4*fbm(u*2,v*2,2,5)+.3*Math.sin(2*Math.PI*u*2)));grain(u,v,o,mix3(C[0],C[1],sst(.3,.7,t)),.06);});},
 mar(P){const C=P.c.map(hx3);return pixC((u,v,o)=>{const w1=fbm(u*2,v*2,2,5),w2=fbm(u*2+5,v*2+3,2,4);let c;
  if(P.cf)c=ramp(C,u+.22*(w2-.5));else c=mix3(C[0],[C[0][0]*.8,C[0][1]*.8,C[0][2]*.83],sst(.45,.72,fbm(u*4,v*4,4,4)));
  const a=Math.abs(Math.sin(2*Math.PI*(u+v*2+1.6*w1))),b=Math.abs(Math.sin(2*Math.PI*(u*2-v+1.3*w2)));
  c=mix3(c,P.cf?[c[0]*.22,c[1]*.18,c[2]*.24]:C[1],(1-sst(0,.05,a))*(P.cf?.6:.92));if(!P.cf&&C[2])c=mix3(c,C[2],(1-sst(0,.025,b))*.85);o[0]=c[0];o[1]=c[1];o[2]=c[2];});},
 hex(P){const C=P.c.map(hx3),NX=7,NY=8,S=Math.sqrt(3)/2;return pixC((u,v,o,e)=>{let d1=9,d2=9,id=0;const r0=Math.floor(v*NY);
  for(let r=r0-1;r<=r0+1;r++){const rr=((r%NY)+NY)%NY,sh=(rr&1)*.5,q0=Math.floor(u*NX-sh);for(let q=q0-1;q<=q0+1;q++){const dx=(u-(q+sh+.5)/NX)*NX,dy=(v-(r+.5)/NY)*NY*S,d=Math.hypot(dx,dy);
   if(d<d1){d2=d1;d1=d;id=((q%NX)+NX)%NX+rr*NX;}else if(d<d2)d2=d;}}
  const ed=1-sst(.04,.11,d2-d1),k=.82+.34*hash2(id,7);let c=[C[0][0]*k,C[0][1]*k,C[0][2]*k];c=mix3(c,C[1],ed*.85);o[0]=c[0];o[1]=c[1];o[2]=c[2];
  if(P.e){const g=Math.max(ed,.22*(1-sst(0,.3,d2-d1)));e[0]=C[1][0]*g;e[1]=C[1][1]*g;e[2]=C[1][2]*g;}},!!P.e);},
 resp(P){const R=rnd(P.c.join('').length*97+13),sp=[];
  for(let i=0;i<14;i++)sp.push({x:R()*PN,y:R()*PN,r:6+R()*24,k:1+Math.floor(R()*(P.c.length-1)),dots:Array.from({length:10},()=>({a:R()*6.283,d:1+R()*1.4,r:1+R()*4})),drip:Array.from({length:2+Math.floor(R()*3)},()=>({x:(R()-.5)*1.4,l:10+R()*46,w:1.5+R()*3}))});
  return canvC(P.c[0],(g,ge,W)=>W((g,ge)=>{for(const s of sp)for(const G of ge?[g,ge]:[g]){G.fillStyle=P.c[s.k];G.beginPath();G.arc(s.x,s.y,s.r,0,6.283);G.fill();
   for(const d of s.dots){G.beginPath();G.arc(s.x+Math.cos(d.a)*s.r*d.d,s.y+Math.sin(d.a)*s.r*d.d,d.r,0,6.283);G.fill();}
   for(const d of s.drip){const x=s.x+d.x*s.r;G.fillRect(x-d.w/2,s.y,d.w,d.l+s.r*.5);G.beginPath();G.arc(x,s.y+d.l+s.r*.5,d.w*.9,0,6.283);G.fill();}}}),!!P.e);},
 circ(P){const C=P.c,R=rnd(91),st=16,paths=[],chips=[];
  for(let i=0;i<10;i++)chips.push({x:Math.floor(R()*16)*st+3,y:Math.floor(R()*16)*st+3,w:st*(1+Math.floor(R()*2))-6,h:st*(1+Math.floor(R()*3))-6});
  for(let i=0;i<34;i++){let x=Math.floor(R()*16)*st,y=Math.floor(R()*16)*st,dir=Math.floor(R()*4)*2;const pts=[[x,y]],L=3+Math.floor(R()*8);
   for(let k=0;k<L;k++){if(R()<.35)dir=(dir+(R()<.5?1:7))%8;x+=[1,1,0,-1,-1,-1,0,1][dir]*st;y+=[0,1,1,1,0,-1,-1,-1][dir]*st;pts.push([x,y]);}paths.push({pts,w:R()<.3?3:1.6,c:R()<.72?2:3});}
  return canvC(C[0],(g,ge,W)=>W((g,ge)=>{g.fillStyle=C[1];for(const b of chips)g.fillRect(b.x,b.y,b.w,b.h);
   for(const p of paths)for(const G of[g,ge]){G.strokeStyle=C[p.c];G.globalAlpha=G===g?.75:1;G.lineWidth=p.w;G.lineJoin=G.lineCap='round';G.beginPath();G.moveTo(p.pts[0][0],p.pts[0][1]);for(const q of p.pts)G.lineTo(q[0],q[1]);G.stroke();
    const e=p.pts[p.pts.length-1];G.fillStyle=C[p.c];G.beginPath();G.arc(e[0],e[1],p.w+2.2,0,6.283);G.fill();G.fillStyle=G===g?C[0]:'#000';G.beginPath();G.arc(e[0],e[1],1.3,0,6.283);G.fill();G.globalAlpha=1;}}),true);},
 ouro(P){const C=P.c.map(hx3),base=pixC((u,v,o)=>{const n=fbm(u*6,v*6,6,4);grain(u,v,o,mix3(C[0],[C[0][0]*1.12,C[0][1]*1.07,C[0][2]*.9],n),.06);}).c;
  const g=base.getContext('2d'),R=rnd(55),cs=[];for(let i=0;i<7;i++)cs.push({x:R()*PN,y:R()*PN,r:14+R()*20,a:R()*6.283,s:R()<.5?1:-1});
  g.strokeStyle=P.c[1];g.lineCap='round';
  for(const ox of[-PN,0,PN])for(const oy of[-PN,0,PN])for(const c of cs){g.lineWidth=1.7;g.beginPath();for(let t=0;t<=1.0001;t+=.02){const a=c.a+c.s*t*9.5,rr=c.r*(1-t*.9),x=c.x+ox+Math.cos(a)*rr,y=c.y+oy+Math.sin(a)*rr;t?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
   g.lineWidth=1.2;for(let k=0;k<5;k++){const a=c.a+k*1.25,x=c.x+ox+Math.cos(a)*c.r*1.28,y=c.y+oy+Math.sin(a)*c.r*1.28;g.beginPath();g.ellipse(x,y,6.5,2.3,a+1.2,0,6.283);g.stroke();}}
  return{c:base,e:null};},
 gal(P){const C=P.c.map(hx3);return pixC((u,v,o,e,x,y)=>{const w=fbm(u*2,v*2,2,4),n=fbm(u*3+1.5*w,v*3+1.5*w,3,5),m=fbm(u*4+7+w,v*4+2,4,4);
  let c=mix3(C[0],C[1],sst(.34,.7,n)*.9);c=mix3(c,C[2],sst(.48,.8,m)*.75);c=mix3(c,C[3],sst(.6,.9,fbm(u*5+3,v*5+5,5,3))*.45);
  const h=hash2(x,y),s=h>.9965?1:h>.992?.45:0;o[0]=c[0]+s;o[1]=c[1]+s;o[2]=c[2]+s;e[0]=c[0]*.4+s;e[1]=c[1]*.4+s;e[2]=c[2]*.4+s;},true);},
 lava(P){const C=P.c.map(hx3),R=rnd(7),pts=[];for(let i=0;i<26;i++)pts.push([R(),R()]);
  return pixC((u,v,o,e)=>{let d1=9,d2=9;for(const p of pts){let dx=Math.abs(u-p[0]),dy=Math.abs(v-p[1]);dx=Math.min(dx,1-dx);dy=Math.min(dy,1-dy);const d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
   const gp=Math.sqrt(d2)-Math.sqrt(d1),w=fbm(u*4,v*4,4,4),cr=1-sst(.002,.011+.008*w,gp),gl=1-sst(0,.05,gp);
   const rock=mix3(C[0],[C[0][0]*1.7,C[0][1]*1.55,C[0][2]*1.4],fbm(u*8,v*8,8,4)),hot=mix3(C[1],C[2],cr),c=mix3(rock,hot,cr*.9),k=Math.max(cr,gl*.35);
   o[0]=c[0];o[1]=c[1];o[2]=c[2];e[0]=hot[0]*k;e[1]=hot[1]*k;e[2]=hot[2]*k;},true);},
 aur(P){const C=P.c.map(hx3);return pixC((u,v,o,e,x,y)=>{let r=0,g=0,b=0;
  for(let k=0;k<3;k++){const yc=.5+.2*Math.sin(2*Math.PI*(u+k*.31))+.12*(fbm(u*3+k*2.3,k*1.7,3,3)-.5),sg=.07+.03*k,band=Math.exp(-Math.pow((v-yc)/sg,2)),
   ray=.5+.5*Math.pow(.5+.5*Math.sin(2*Math.PI*(u*28+2*fbm(u*4,v*2+k,2,3))),3),I=band*ray,col=C[1+k];r+=col[0]*I;g+=col[1]*I;b+=col[2]*I;}
  const h=hash2(x,y),s=h>.996?1:h>.99?.35:0;o[0]=C[0][0]+r*.6+s*.6;o[1]=C[0][1]+g*.6+s*.6;o[2]=C[0][2]+b*.6+s*.6;e[0]=r+s;e[1]=g+s;e[2]=b+s;},true);},
 dop(P){const C=P.c.map(hx3),K=C.length-1;return pixC((u,v,o)=>{const w1=fbm(u*2+3,v*2,2,4),w2=fbm(u*2,v*2+7,2,4),t=fbm(u*2+1.8*w1,v*2+1.8*w2,2,5);
  const s=frc(t*2.2+.15*fbm(u*8,v*8,8,3))*K,i=Math.floor(s),c=mix3(C[1+i%K],C[1+(i+1)%K],sst(0,1,s-i)),dk=sst(.55,.75,fbm(u*3+9,v*3+1,3,4));
  grain(u,v,o,mix3(c,C[0],dk*.85),.07);});},
 ond(P){const C=P.c,R0=PN/8;return canvC(C[0],g=>{for(let j=-2;j<=17;j++)for(let i=-1;i<=4;i++){const x=i*2*R0+(j&1)*R0,y=j*R0*.5;
  for(let k=4;k>=1;k--){g.fillStyle=k===4?C[1]:k===3?C[0]:k===2?C[2]:C[1];g.beginPath();g.arc(x,y,R0*k/4,0,6.283);g.fill();}}});},
 esc(P){const C=P.c,R0=PN/8;return canvC(C[2],g=>{for(let j=-2;j<=17;j++)for(let i=-1;i<=4;i++){const x=i*2*R0+(j&1)*R0,y=j*R0*.5,gr=g.createRadialGradient(x,y-R0*.4,R0*.1,x,y,R0);
  gr.addColorStop(0,C[1]);gr.addColorStop(.62,C[0]);gr.addColorStop(1,C[2]);g.fillStyle=gr;g.beginPath();g.arc(x,y,R0,0,6.283);g.fill();g.strokeStyle=C[2];g.lineWidth=1.4;g.stroke();}});},
 tri(P){const C=P.c.map(hx3),Q=P.q||8;return pixC((u,v,o)=>{const a=u*Q,b=v*Q,i=Math.floor(a),j=Math.floor(b),up=(a-i)>(b-j)?1:0,c=C[Math.floor(hash2(i+up*31,j+7)*C.length)%C.length],k=.86+.22*hash2(i+5,j+up*13);
  o[0]=c[0]*k;o[1]=c[1]*k;o[2]=c[2]*k;});}
};
/* textura de cada padrão (uma só por padrão, compartilhada) */
const PTEX=new Map();
function patTex(P){const key=JSON.stringify(P);if(PTEX.has(key))return PTEX.get(key);const f=PAT[P.k],r=f?f(P):null;let t=null;
 if(r){const mk=c=>{const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=ANISO;return x;};t={map:mk(r.c),em:r.e?mk(r.e):null};}
 PTEX.set(key,t);return t;}
const isFadeP=P=>P.k==='fade'||!!P.cf;
/* animação: galáxia e aurora correm devagar; lava, circuito e colmeia neon pulsam */
const ANIMT=new Map(),ANIMM=[];
function patMat(P,fm){let m;
 if(P.k==='sol'){const B=P.tx==='none'?null:P.tx==='brush'?WT.brush:P.tx==='poly'?WT.poly:WT.metal,mt=P.m==null?.5:P.m;
  m=new THREE.MeshStandardMaterial({color:C(P.c),metalness:mt,roughness:B?(P.r==null?.55:P.r)/.7:(P.r==null?.3:P.r),map:B?B.map:null,normalMap:B?B.normalMap:null,roughnessMap:B?B.roughnessMap:null,normalScale:new THREE.Vector2(.4,.4),envMapIntensity:mt>.8?1.6:1.1});}
 else{const T=patTex(P);let map=T.map,em=T.em;const fade=isFadeP(P),mt=P.m==null?.3:P.m;
  if(fade){map=map.clone();map.needsUpdate=true;map.wrapS=THREE.ClampToEdgeWrapping;const L=Math.max(.02,fm?fm.o1-fm.o0:.16);map.repeat.set(WS/L,1);map.offset.set(fm?-fm.o0/L:0,0);
   if(em){em=em.clone();em.needsUpdate=true;}}
  else if(P.s||P.su||P.sv){map.repeat.set(WS/(P.su||P.s||WS),WS/(P.sv||P.s||WS));}
  m=new THREE.MeshStandardMaterial({map,color:0xffffff,metalness:mt,roughness:fade?(P.r==null?.25:P.r):(P.r==null?.55:P.r)/.7,roughnessMap:fade?null:WT.metal.roughnessMap,normalMap:fade?null:WT.metal.normalMap,normalScale:new THREE.Vector2(.3,.3),
   envMapIntensity:mt>.8?1.6:1.1,emissive:em?0xffffff:0x000000,emissiveMap:em||null,emissiveIntensity:P.ei||(P.k==='gal'?.9:1)});
  if(P.k==='gal'||P.k==='aur')ANIMT.set(map,P.k==='gal'?.005:.018);
  if(P.k==='lava'||P.an||P.k==='aur')ANIMM.push({m,b:m.emissiveIntensity,k:P.k});}
 return m;}
(function animSkins(){requestAnimationFrame(animSkins);const t=performance.now()/1000;
 for(const[x,vel]of ANIMT)x.offset.x=frc(t*vel);
 for(const a of ANIMM){const s=a.k==='lava'?.72+.28*Math.sin(t*2.1)+.06*Math.sin(t*7.3):a.k==='aur'?.85+.25*Math.sin(t*1.3):.55+.55*(.5+.5*Math.sin(t*3.2));a.m.emissiveIntensity=a.b*s;}})();
/* aplicar a skin numa arma: cada peça guarda o papel do material (gun, poly...) e o material original */
const PAINT=new Set(['gun','gun2','ss','tan','od','poly']),METAL=new Set(['gun','gun2','ss']),SKMAT=new Map();
function boxOf(g){const b=new THREE.Box3(),v=new THREE.Vector3();g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert();
 g.traverse(o=>{if(!o.isMesh||!o.geometry)return;const gg=o.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,M=inv.clone().multiply(o.matrixWorld);
  for(let i=0;i<8;i++){v.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(M);b.expandByPoint(v);}});return b;}
function skinMatFor(it,wi,furn,dbl){const key=it.id+(furn&&it.p2?'b':'a')+(dbl?'2':'');let m=SKMAT.get(key);if(m)return m;
 const P=furn&&it.p2?it.p2:it.p;let fm=null;if(isFadeP(P)){const b=boxOf(WEAP[wi].g);fm={o0:b.min.z,o1:b.max.z};}
 m=patMat(P,fm);if(dbl)m.side=THREE.DoubleSide;
 SKMAT.set(key,m);return m;}
function setMeshMat(o,m){o.userData.m0=m;if(gfxApplied){const L=GFX.light===0?1:GFX.light;o.material=matVar(m,L,Math.max(1,GFX.tex),false);}else o.material=m;}
function applySkin(wi,id){const w=WEAP[wi];if(!w||w.melee)return false;const it=id?ITEM.get(id):null,ok=!!(it&&it.tipo==='skin'&&it.w===wi);
 w.g.traverse(o=>{if(!o.isMesh||!o.userData.role)return;const r=o.userData.role;let m=o.userData.def;
  if(ok&&PAINT.has(r)){const furn=!METAL.has(r);if(!(furn&&it.so==='metal'))m=skinMatFor(it,wi,furn,r==='gun2');}setMeshMat(o,m);});
 w.skin=ok?id:null;return ok;}
