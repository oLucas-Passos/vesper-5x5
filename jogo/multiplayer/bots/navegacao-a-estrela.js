/* Grade de navegação e busca de caminho (A*) dos bots
   Arquivo: jogo/multiplayer/bots/navegacao-a-estrela.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- navegação dos bots: grade + A* ---------- */
const NAV=MAP.buildNav(),NW=NAV.W,NH=NAV.H,NNN=NW*NH,PEN=new Uint8Array(NNN);
for(let j=1;j<NH-1;j++)for(let i=1;i<NW-1;i++){const k=j*NW+i;if(!NAV.OK[k])continue;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++)if(!NAV.OK[k+dj*NW+di])PEN[k]=1;}
const nIdx=(x,z)=>{const i=Math.floor((x-NAV.x0)/NAV.cs),j=Math.floor((z-NAV.z0)/NAV.cs);return(i<0||j<0||i>=NW||j>=NH)?-1:j*NW+i;};
const nX=k=>NAV.x0+((k%NW)+.5)*NAV.cs,nZ=k=>NAV.z0+(((k/NW)|0)+.5)*NAV.cs;
function nearOK(x,z){const k0=nIdx(x,z);if(k0>=0&&NAV.OK[k0])return k0;const i0=Math.floor((x-NAV.x0)/NAV.cs),j0=Math.floor((z-NAV.z0)/NAV.cs);
 for(let r=1;r<10;r++)for(let dj=-r;dj<=r;dj++)for(let di=-r;di<=r;di++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;const i=i0+di,j=j0+dj;if(i<0||j<0||i>=NW||j>=NH)continue;const k=j*NW+i;if(NAV.OK[k])return k;}return -1;}
const AS_G=new Float32Array(NNN),AS_F=new Int32Array(NNN),AS_S=new Int32Array(NNN),AS_C=new Int32Array(NNN),HPK=new Int32Array(NNN*2),HPF=new Float32Array(NNN*2);let AS_Q=0,HPN=0;
function hpush(k,f){let i=HPN++;while(i>0){const p=(i-1)>>1;if(HPF[p]<=f)break;HPK[i]=HPK[p];HPF[i]=HPF[p];i=p;}HPK[i]=k;HPF[i]=f;}
function hpop(){const r=HPK[0],lk=HPK[--HPN],lf=HPF[HPN];let i=0;for(;;){let c=2*i+1;if(c>=HPN)break;if(c+1<HPN&&HPF[c+1]<HPF[c])c++;if(HPF[c]>=lf)break;HPK[i]=HPK[c];HPF[i]=HPF[c];i=c;}HPK[i]=lk;HPF[i]=lf;return r;}
const DIRS=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
function astar(s,g){if(s<0||g<0)return null;AS_Q++;HPN=0;const OK=NAV.OK,Y=NAV.Y,gx=g%NW,gy=(g/NW)|0;AS_S[s]=AS_Q;AS_G[s]=0;AS_F[s]=-1;hpush(s,0);let it=0;
 while(HPN){const c=hpop();if(AS_C[c]===AS_Q)continue;AS_C[c]=AS_Q;if(c===g)break;if(++it>48000)return null;const cx=c%NW,cy=(c/NW)|0,gc=AS_G[c];
  for(let q=0;q<8;q++){const D=DIRS[q],nx=cx+D[0],ny=cy+D[1];if(nx<0||ny<0||nx>=NW||ny>=NH)continue;const n=ny*NW+nx;if(!OK[n]||AS_C[n]===AS_Q)continue;const dy=Math.abs(Y[n]-Y[c]);if(dy>.5)continue;
   if(D[0]&&D[1]&&(!OK[cy*NW+nx]||!OK[ny*NW+cx]))continue;const ng=gc+D[2]+(PEN[n]?.8:0)+(dy>.1?.3:0);if(AS_S[n]===AS_Q&&AS_G[n]<=ng)continue;AS_S[n]=AS_Q;AS_G[n]=ng;AS_F[n]=c;
   const hx=Math.abs(nx-gx),hy=Math.abs(ny-gy);hpush(n,ng+1.25*((hx+hy)-.586*Math.min(hx,hy)));}}
 if(AS_C[g]!==AS_Q)return null;const raw=[];for(let c=g;c!==-1&&raw.length<6000;c=AS_F[c])raw.push(c);raw.reverse();
 const out=[];for(let i=3;i<raw.length-1;i+=3)out.push(raw[i]);out.push(g);return out;}
const REG={N:[-14,50,-39,-28],S:[-50,30,26.5,37],P:[-20,22,-13,13],W:[-34,-22,-38,22],E:[30,52,-28,31],G:[20,28,-26,-17]};
function regionCell(r){const R=REG[r];for(let n=0;n<40;n++){const k=nIdx(R[0]+Math.random()*(R[1]-R[0]),R[2]+Math.random()*(R[3]-R[2]));if(k>=0&&NAV.OK[k]&&!PEN[k])return k;}return nearOK((R[0]+R[1])/2,(R[2]+R[3])/2);}
