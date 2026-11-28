// Chão: asfalto, calçadas, meio-fio, degraus, faixas e bueiros — mapa/5-bairro/chao-calcadas-e-faixas.js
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

