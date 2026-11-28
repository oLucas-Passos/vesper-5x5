/* Gerador de texturas por código (ruído) e as texturas-base do motor
   Arquivo: jogo/motor/texturas-procedurais.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- texturas procedurais (cor, relevo, aspereza) ---------- */
const PERM=new Uint8Array(512);{let s=7;const p=[];for(let i=0;i<256;i++)p[i]=i;for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);const t=p[i];p[i]=p[j];p[j]=t;}for(let i=0;i<512;i++)PERM[i]=p[i&255];}
function vn(x,y,P){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),x0=((xi%P)+P)%P&255,y0=((yi%P)+P)%P&255,x1=((x0+1)%P)&255,y1=((y0+1)%P)&255;
 const a=PERM[PERM[x0]+y0],b=PERM[PERM[x1]+y0],c=PERM[PERM[x0]+y1],d=PERM[PERM[x1]+y1];return(a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)/255;}
function fbm(x,y,P,o){let s=0,a=.5,n=0,f=1;for(let i=0;i<o;i++){s+=a*vn(x*f,y*f,P*f);n+=a;a*=.5;f*=2;}return s/n;}
const cv=N=>{const c=document.createElement('canvas');c.width=c.height=N;return c;};
function genTex(N,fn,nS,rep){const c1=cv(N),c2=cv(N),c3=cv(N),g1=c1.getContext('2d'),g2=c2.getContext('2d'),g3=c3.getContext('2d'),A=g1.createImageData(N,N),B=g2.createImageData(N,N),R=g3.createImageData(N,N),H=new Float32Array(N*N),o=[0,0,0,0,0];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){fn(x/N,y/N,o);const i=y*N+x,k=i*4;A.data[k]=o[0];A.data[k+1]=o[1];A.data[k+2]=o[2];A.data[k+3]=255;H[i]=o[3];R.data[k]=R.data[k+1]=R.data[k+2]=clamp(o[4],0,1)*255;R.data[k+3]=255;}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N],dy=H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x],nx=-dx*nS,ny=dy*nS,l=Math.hypot(nx,ny,1),k=(y*N+x)*4;B.data[k]=(nx/l*.5+.5)*255;B.data[k+1]=(ny/l*.5+.5)*255;B.data[k+2]=(1/l*.5+.5)*255;B.data[k+3]=255;}
 g1.putImageData(A,0,0);g2.putImageData(B,0,0);g3.putImageData(R,0,0);
 const t=[new THREE.CanvasTexture(c1),new THREE.CanvasTexture(c2),new THREE.CanvasTexture(c3)];t[0].encoding=THREE.sRGBEncoding;
 for(const x of t){x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=ANISO;if(rep)x.repeat.set(rep,rep);}
 return{map:t[0],normalMap:t[1],roughnessMap:t[2]};}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;return t;}
const T={
 wall:genTex(256,(u,v,o)=>{const n=fbm(u*4,v*4,4,5),g=vn(u*80,v*80,80),st=fbm(u*2+.4,v*1.5,2,4),pu=u*2%1,pv=v*4%1,seam=Math.min(pu,1-pu)*2.4<.006||Math.min(pv,1-pv)*.6<.004;
  let hole=false;for(const a of[.1,.9])for(const b of[.18,.82])if(Math.hypot((pu-a)*1.2,(pv-b)*.6)<.012)hole=true;
  const s=(.78+n*.22-st*.16+(g-.5)*.08)*(seam?.7:1)*(hole?.45:1);o[0]=126*s;o[1]=128*s;o[2]=129*s;o[3]=(seam?.2:1)-(hole?.6:0)+n*.2+g*.06;o[4]=.82+n*.12-(st>.65?.1:0);},3),
 floor:genTex(256,(u,v,o)=>{const n=fbm(u*4,v*4,4,5),g=vn(u*120,v*120,120),wet=fbm(u*2+3,v*2,2,4),joint=Math.min(u%.5,.5-u%.5)<.003||Math.min(v%.5,.5-v%.5)<.003,ag=g>.8?(g-.8)*2:0;
  const w=clamp((wet-.55)*5,0,1),s=(.72+n*.2+ag*.3)*(1-w*.25)*(joint?.6:1);o[0]=92*s;o[1]=93*s;o[2]=95*s;o[3]=n*.3+ag*.3+(joint?-.5:0);o[4]=lerp(.5+n*.15,.08,w);},2),
 metal:genTex(256,(u,v,o)=>{const n=fbm(u*8,v*8,8,4),sc=fbm(u*2,v*64,2,3),s=.92+n*.12;o[0]=o[1]=o[2]=255*s;o[3]=n*.5;o[4]=.5+n*.1-(sc>.78?.18:0);},.6,4),
 stip:genTex(128,(u,v,o)=>{const b=vn(u*48,v*48,48),n=fbm(u*6,v*6,6,3);o[0]=o[1]=o[2]=255*(.92+n*.1);o[3]=b;o[4]=.72+b*.12;},3,18),
 fab:genTex(128,(u,v,o)=>{const a=Math.sin(u*Math.PI*2*16),b=Math.sin(v*Math.PI*2*16),w=(Math.floor(u*16)+Math.floor(v*16))%2?a:b,n=fbm(u*4,v*4,4,3);o[0]=o[1]=o[2]=255*(.9+n*.12+w*.03);o[3]=w*.5+.5;o[4]=.86+n*.08;},2.2,22)
};
const M={
 wall:new THREE.MeshStandardMaterial(Object.assign({color:0xffffff,envMapIntensity:.5},T.wall)),
 red:new THREE.MeshStandardMaterial(Object.assign({color:C('#b33a2c'),envMapIntensity:.5},T.wall)),
 floor:new THREE.MeshStandardMaterial(Object.assign({color:0xffffff,envMapIntensity:1.1},T.floor)),
 gun:new THREE.MeshStandardMaterial({color:C('#232427'),metalness:.55,envMapIntensity:1.2,normalMap:T.metal.normalMap,roughnessMap:T.metal.roughnessMap,roughness:1,normalScale:new THREE.Vector2(.25,.25)}),
 steel:new THREE.MeshStandardMaterial({color:C('#2c2d30'),metalness:.85,roughness:.42,envMapIntensity:1.3}),
 poly:new THREE.MeshStandardMaterial({color:C('#1d1e20'),metalness:0,roughness:1,roughnessMap:T.stip.roughnessMap,normalMap:T.stip.normalMap,normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.8}),
 rubber:new THREE.MeshStandardMaterial({color:C('#151516'),roughness:.95}),
 dark:new THREE.MeshStandardMaterial({color:C('#08090a'),roughness:.85}),
 glass:new THREE.MeshStandardMaterial({color:C('#5d7f99'),metalness:.9,roughness:.04,transparent:true,opacity:.2,envMapIntensity:2,depthWrite:false}),
 glove:new THREE.MeshStandardMaterial({color:C('#34353a'),roughness:1,roughnessMap:T.fab.roughnessMap,normalMap:T.fab.normalMap,normalScale:new THREE.Vector2(.55,.55),envMapIntensity:.6}),
 knuck:new THREE.MeshStandardMaterial({color:C('#4a4d53'),roughness:.42,metalness:.1,envMapIntensity:1}),
 strap2:new THREE.MeshStandardMaterial({color:C('#1f2023'),roughness:.8,normalMap:T.fab.normalMap}),
 sleeve:new THREE.MeshStandardMaterial({color:C('#2d2e31'),vertexColors:true,side:THREE.DoubleSide,roughness:1,roughnessMap:T.fab.roughnessMap,normalMap:T.fab.normalMap,normalScale:new THREE.Vector2(.8,.8),envMapIntensity:.5}),
 case:new THREE.MeshStandardMaterial({color:C('#2b2e2f'),roughness:1,roughnessMap:T.stip.roughnessMap,normalMap:T.stip.normalMap,normalScale:new THREE.Vector2(.4,.4)}),
 strap:new THREE.MeshStandardMaterial({color:C('#9c8058'),roughness:.9,normalMap:T.fab.normalMap}),
 brass:new THREE.MeshStandardMaterial({color:C('#c39a5a'),metalness:.95,roughness:.28,envMapIntensity:1.4}),
 lamp:new THREE.MeshBasicMaterial({color:new THREE.Color(3.2,2.1,1.2)}),
 panel:new THREE.MeshBasicMaterial({color:new THREE.Color(3,3.1,3.4)})
};
