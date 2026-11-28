// Prédios simples além do limite (horizonte) — mapa/5-bairro/cidade-ao-longe.js
// cidade ao longe: quadras simples além do limite, para o horizonte nunca ficar vazio; e chão contínuo por baixo
for(const[x0,z0,x1,z1]of[[-260,-260,260,-48],[-260,46,260,260],[-260,-48,-64,46],[64,-48,260,46]])bx(MAT.asph,x0,-.1,z0,x1,0,z1,8,4);
{let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let k=0;k<210;k++){const a=rnd()*PI*2,r=78+rnd()*120,cx=Math.cos(a)*r,cz=Math.sin(a)*r*.9;if(Math.abs(cx)<70&&Math.abs(cz)<54)continue;
  const w=10+rnd()*16,d=10+rnd()*16,h=12+rnd()*16,m=MAT.pl[(rnd()*7)|0];bx(m,cx-w/2,0,cz-d/2,cx+w/2,h,cz+d/2,3,55);bx(MAT.tiles,cx-w/2-.3,h,cz-d/2-.3,cx+w/2+.3,h+.4,cz+d/2+.3,2);}
 for(const[x0,z0,x1,z1]of[[-110,-60,110,-48],[-110,46,110,58],[-110,-48,-64,46],[64,-48,110,46]])for(let x=x0;x<x1;x+=14)for(let z=z0;z<z1;z+=14){const h=13+rnd()*9,m=MAT.pl[(rnd()*7)|0];bx(m,x,0,z,Math.min(x1,x+14),h,Math.min(z1,z+14),3,55);bx(MAT.tiles,x,h,z,Math.min(x1,x+14),h+.5,Math.min(z1,z+14),2);}}
