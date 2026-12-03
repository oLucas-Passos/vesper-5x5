// Caixas de colisão, rampas, chão e o raio que os tiros usam — mapa/2-geometria-e-colisao/colisao-e-tiros.js
/* ---------- colisão: caixas alinhadas + rampas, com grade espacial ---------- */
const COL=[],RAMPS=[];
function col(x0,y0,z0,x1,y1,z1){const c={a:[Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1)],b:[Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1)]};COL.push(c);return c;}
function sol(m,x0,y0,z0,x1,y1,z1,t,f){bx(m,x0,y0,z0,x1,y1,z1,t,f);return col(x0,y0,z0,x1,y1,z1);}
const flo=(m,x0,z0,x1,z1,top,th,t)=>sol(m,x0,top-(th||.4),z0,x1,top,z1,t||2.4,55);
const GS=4,G0=-110,GN=56;let GRID=null,STAMP=null,SQ=1;
function buildGrid(){GRID=Array.from({length:GN*GN},()=>[]);STAMP=new Uint32Array(COL.length);COL.forEach((c,ci)=>{const i0=clamp(Math.floor((c.a[0]-G0)/GS),0,GN-1),i1=clamp(Math.floor((c.b[0]-G0)/GS),0,GN-1),j0=clamp(Math.floor((c.a[2]-G0)/GS),0,GN-1),j1=clamp(Math.floor((c.b[2]-G0)/GS),0,GN-1);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)GRID[i*GN+j].push(ci);});}
function near(x,z,r){SQ++;const out=[],i0=clamp(Math.floor((x-r-G0)/GS),0,GN-1),i1=clamp(Math.floor((x+r-G0)/GS),0,GN-1),j0=clamp(Math.floor((z-r-G0)/GS),0,GN-1),j1=clamp(Math.floor((z+r-G0)/GS),0,GN-1);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(const ci of GRID[i*GN+j])if(STAMP[ci]!==SQ){STAMP[ci]=SQ;out.push(COL[ci]);}return out;}
function rampH(r,x,z){const t=r.ax==='z'?(z-r.z0)/(r.z1-r.z0):(x-r.x0)/(r.x1-r.x0);return r.y0+(r.y1-r.y0)*clamp(t,0,1);}
function groundAt(x,z,y,step){step=step==null?.45:step;let g=-1e3;for(const c of near(x,z,.3)){const m=.14;if(x>=c.a[0]-m&&x<=c.b[0]+m&&z>=c.a[2]-m&&z<=c.b[2]+m&&c.b[1]<=y+step&&c.b[1]>g)g=c.b[1];}
 for(const r of RAMPS)if(x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1){const h=rampH(r,x,z);if(h<=y+step&&h>g)g=h;}return g;}
function collide(p,r,h,step){for(let it=0;it<3;it++){let moved=false;for(const c of near(p.x,p.z,r+.2)){if(c.b[1]<=p.y+step||c.a[1]>=p.y+h)continue;const cx=clamp(p.x,c.a[0],c.b[0]),cz=clamp(p.z,c.a[2],c.b[2]),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;
  if(d2>=r*r)continue;moved=true;if(d2>1e-10){const d=Math.sqrt(d2),k=(r-d)/d;p.x+=dx*k;p.z+=dz*k;}else{const l=p.x-c.a[0],rg=c.b[0]-p.x,f=p.z-c.a[2],bk=c.b[2]-p.z,mn=Math.min(l,rg,f,bk);if(mn===l)p.x=c.a[0]-r;else if(mn===rg)p.x=c.b[0]+r;else if(mn===f)p.z=c.a[2]-r;else p.z=c.b[2]+r;}}if(!moved)break;}}
function headAt(x,z,y,r){let c0=1e3;for(const c of near(x,z,r+.2)){if(c.a[1]<y+.9)continue;if(x>c.a[0]-r*.7&&x<c.b[0]+r*.7&&z>c.a[2]-r*.7&&z<c.b[2]+r*.7&&c.a[1]<c0)c0=c.a[1];}return c0;}

/* VIDROS QUEBRÁVEIS: cada vidro de janela/porta das fachadas fica guardado aqui (não vai pros lotes de geometria).
   h = o vão da janela (atravessa a parede): tiro passa por ele mesmo quando a colisão da parede é inteiriça
   (era a "parede invisível" das janelas do 1º andar do Lumière). */
const GLS=[];let HGRID=null;
function holeGrid(){HGRID=Array.from({length:GN*GN},()=>[]);GLS.forEach((g,gi)=>{const i0=clamp(Math.floor((g.h.a[0]-G0)/GS),0,GN-1),i1=clamp(Math.floor((g.h.b[0]-G0)/GS),0,GN-1),j0=clamp(Math.floor((g.h.a[2]-G0)/GS),0,GN-1),j1=clamp(Math.floor((g.h.b[2]-G0)/GS),0,GN-1);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)HGRID[i*GN+j].push(gi);});}
function inHole(x,y,z){if(!HGRID)holeGrid();const i=Math.floor((x-G0)/GS),j=Math.floor((z-G0)/GS);if(i<0||i>=GN||j<0||j>=GN)return false;
 for(const gi of HGRID[i*GN+j]){const h=GLS[gi].h;if(x>=h.a[0]&&x<=h.b[0]&&y>=h.a[1]&&y<=h.b[1]&&z>=h.a[2]&&z<=h.b[2])return true;}return false;}
const fina=c=>Math.min(c.b[0]-c.a[0],c.b[2]-c.a[2])<=.5;
const RAYN=[0,1,0];
function rbx(o,d,mn,mx,maxT,out){let t0=0,t1=maxT,ax=-1,sg=1;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-9){if(o[i]<mn[i]||o[i]>mx[i])return Infinity;continue;}const inv=1/d[i];let a=(mn[i]-o[i])*inv,b=(mx[i]-o[i])*inv;if(a>b){const q=a;a=b;b=q;}if(a>t0){t0=a;ax=i;sg=d[i]>0?-1:1;}if(b<t1)t1=b;if(t1<t0)return Infinity;}out[0]=ax;out[1]=sg;return t0;}
const RBO=[0,0];
function ray(o,d,maxT){let best=maxT;RAYN[0]=0;RAYN[1]=1;RAYN[2]=0;SQ++;const sq=SQ;
 let i=Math.floor((o[0]-G0)/GS),j=Math.floor((o[2]-G0)/GS);const ax=Math.abs(d[0]),az=Math.abs(d[2]),sx=d[0]>0?1:-1,sz=d[2]>0?1:-1;
 const tdx=ax>1e-9?GS/ax:1e9,tdz=az>1e-9?GS/az:1e9;let tmx=ax>1e-9?(sx>0?(i+1)*GS+G0-o[0]:o[0]-(i*GS+G0))/ax:1e9,tmz=az>1e-9?(sz>0?(j+1)*GS+G0-o[2]:o[2]-(j*GS+G0))/az:1e9;
 for(let n=0;n<160;n++){if(i<0||i>=GN||j<0||j>=GN)break;
  for(const ci of GRID[i*GN+j]){if(STAMP[ci]===sq)continue;STAMP[ci]=sq;const c=COL[ci],t=rbx(o,d,c.a,c.b,best,RBO);if(t<best){if(GLS.length&&fina(c)&&inHole(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t))continue;best=t;RAYN[0]=RAYN[1]=RAYN[2]=0;if(RBO[0]>=0)RAYN[RBO[0]]=RBO[1];else RAYN[1]=1;}}
  const tn=Math.min(tmx,tmz);if(tn>best)break;if(tmx<tmz){i+=sx;tmx+=tdx;}else{j+=sz;tmz+=tdz;}}
 return best;}
