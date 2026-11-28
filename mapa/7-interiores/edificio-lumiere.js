// Edifício Lumière: lobby, escada e apartamento — mapa/7-interiores/edificio-lumiere.js

/* ---------- interiores ---------- */
const wallFD=(x,z,ry)=>({map:ry===0?(u,d)=>[x+u,z+d]:ry===PI?(u,d)=>[x-u,z-d]:ry===PI/2?(u,d)=>[x+d,z-u]:(u,d)=>[x-d,z+u],ry});
/* Edifício Lumière: lobby que atravessa da rua para a praça, escada e apartamento no 1º andar com sacada para a praça */
{const L=LUM,x0=L.x0,x1=L.x1,z0=L.z0,z1=L.z1,G=.3,F1=3.8,F2=7.0,H=L.H,dx=1.5;
 bx(MAT.inwall,x0,F2,z0,x1,H,z1,3);col(x0,F2,z0,x1,H+3,z1);
 bx(MAT.stone,x1,0,z0,x1+.03,4.62,z1,2.4,1);col(x1,0,z0,x1+.03,F2,z1);// parede de pedra do lado da Passagem Coberta
 // paredes externas (colisão) com o vão das portas e da porta-janela da sacada
 col(x0,0,z0-.22,dx-.7,H,z0);col(dx+.7,0,z0-.22,x1,H,z0);col(dx-.7,2.7,z0-.22,dx+.7,H,z0);
 const bu0=-6+4.2-.645,bu1=-6+4.2+.645;col(x0,0,z1,bu0,H,z1+.22);col(bu0,0,z1,bu1,F1+.16,z1+.22);col(bu0,F1+.16+2.45,z1,bu1,H,z1+.22);col(bu1,0,z1,dx-.7,H,z1+.22);col(dx-.7,2.7,z1,dx+.7,H,z1+.22);col(dx+.7,0,z1,x1,H,z1+.22);
 flo(MAT.lobby,x0,z0,x1,z1,G,.6,1.6);
 sol(MAT.inwall,3.6,G,z0,x1,F1-.25,z1,3);// loja fechada a leste do lobby
 sol(MAT.inwall2,-.6,G,z0,-.4,F1-.25,-17.6,3);sol(MAT.inwall2,-.6,G,-16.2,-.4,F1-.25,z1,3);sol(MAT.inwall2,-.6,2.6,-17.6,-.4,F1-.25,-16.2,3);
 for(const z of[-17.6,-16.2])bx(MAT.wood,-.68,G,z-.06,-.32,2.66,z+.06,1);bx(MAT.wood,-.68,2.6,-17.66,-.32,2.68,-16.14,1);
 // escada (19 degraus) subindo para o norte junto à parede oeste
 const S0=-16.4,R=(F1-G)/19,T=.28;for(let k=1;k<=19;k++){sol(MAT.stone,x0,G,S0-k*T,-4.4,G+k*R,S0-(k-1)*T,1.2);bx(MAT.woodL,x0,G+k*R,S0-k*T-.02,-4.4,G+k*R+.03,S0-k*T+.04,1);}
 for(let k=0;k<=19;k+=2){const z=S0-k*T-.14,y=G+k*R;tc(MAT.iron,AT(-4.48,y,z),0,.48,0,.015,.96,5);}
 {const a=V3(-4.48,G+1.0,S0),b=V3(-4.48,F1+1.0,S0-19*T);const g=new THREE.CylinderGeometry(.03,.03,a.distanceTo(b),6);const m=new THREE.Matrix4().lookAt(a,b,V3(0,1,0)).multiply(new THREE.Matrix4().makeRotationX(PI/2));m.setPosition(a.clone().add(b).multiplyScalar(.5));geo(MAT.woodL,g,m);}
 // laje do 1º andar (piso de tacos, forro de gesso), com a abertura da escada
 const slab=(a,b,c,e)=>{bx(MAT.inwall,a,F1-.25,b,c,F1-.04,e,3,8|1|2|16|32);bx(MAT.parquet,a,F1-.04,b,c,F1,e,1.2,4);col(a,F1-.25,b,c,F1,e);};
 slab(-4.4,z0,x1,z1);slab(x0,z0,-4.4,S0-19*T);slab(x0,S0,-4.4,z1);
 const rl=(a,b,c,e)=>{bx(MAT.iron,a,F1+.98,b,c,F1+1.04,e,1);col(a,F1,b,c,F1+1.05,e);const L2=Math.max(c-a,e-b);for(let t=0;t<=L2;t+=.14){const px=c-a>e-b?a+t:a,pz=c-a>e-b?b:b+t;bx(MAT.iron,px-.01,F1,pz-.01,px+.01,F1+1,pz+.01,1);}};
 rl(-4.45,S0-19*T,-4.35,S0);rl(x0,S0-.05,-4.4,S0+.05);
 // forros, luminárias
 bx(MAT.inwall2,x0+.01,F1,z0,x0+.02,F2,z1,3,1);bx(MAT.inwall2,x1-.02,F1,z0,x1-.01,F2,z1,3,2);
 tc(MAT.lampE,AT(dx,0,-20.5),0,F1-.3,0,.25,.06,16);tc(MAT.lampE,AT(2,0,-20),0,F2-.08,0,.3,.06,16);pLight('#ffd6a0',1.0,9,dx,F1-.6,-20.5);pLight('#ffcf98',1.1,10,2,F2-.5,-20);
 // lobby: caixas de correio, banco, vaso
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){bx(MAT.brass,-.4,1.15+j*.26,-24.2+i*.42,-.34,1.37+j*.26,-23.84+i*.42,1);}
 {const L2=19*T,s=new THREE.Shape();s.moveTo(0,G);s.lineTo(L2,G);s.lineTo(L2,F1+.12);s.lineTo(0,G+R+.12);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false});g.rotateY(PI/2);geo(MAT.inwall2,g,AT(-4.4,0,S0));
  bx(MAT.woodL,-4.41,G,S0-L2,-4.35,G+.1,S0,1,1|4|16|32);}
 // apartamento: cozinha ao norte, sala ao sul (com sacada para a praça)
 const A=F1;sol(MAT.cream,1.2,A,z0+.05,7.6,A+.9,z0+.68,1);bx(MAT.trim,1.2,A+.9,z0+.05,7.6,A+.95,z0+.72,1);bx(MAT.cream,1.2,A+1.55,z0+.05,7.6,A+2.3,z0+.38,1);bx(MAT.chrome,4,A+.9,z0+.2,4.6,A+.96,z0+.55,1);
 sol(MAT.acM,6.95,A,z0+.75,7.65,A+1.95,z0+1.45,1);
 sol(MAT.wood,2.2,A+.72,-23.3,4.0,A+.77,-22.3,1);for(const[x,z]of[[2.4,-23.3],[3.8,-23.3],[2.4,-22.3],[3.8,-22.3]])bx(MAT.wood,x-.03,A,z-.03,x+.03,A+.72,z+.03,1);
 for(const[x,z,r]of[[2.7,-23.85,0],[3.5,-23.85,0],[2.7,-21.75,PI],[3.5,-21.75,PI]]){const M=AT(x,A,z,r);tb(MAT.wood,M,0,.45,0,.42,.04,.42);tb(MAT.wood,M,0,.7,-.2,.42,.5,.03);for(const sx of[-.18,.18])for(const sz of[-.18,.18])tb(MAT.wood,M,sx,.22,sz,.03,.45,.03);}
 bx(MAT.rug,1.4,A,-19.6,6.2,A+.012,-15.4,1.2,4);sol(MAT.sofa,2.4,A,-19.4,5.6,A+.45,-18.5,1);bx(MAT.sofa,2.4,A+.45,-19.4,5.6,A+.9,-19.1,1);for(const x of[2.4,5.3])bx(MAT.sofa,x,A+.45,-19.4,x+.3,A+.65,-18.5,1);
 for(const x of[3,4.2])bx(MAT.cushion,x,A+.45,-19.05,x+.6,A+.75,-18.9,1);sol(MAT.woodL,3.2,A+.38,-17.6,4.8,A+.43,-16.8,1);for(const[x,z]of[[3.3,-17.5],[4.7,-17.5],[3.3,-16.9],[4.7,-16.9]])bx(MAT.woodL,x-.025,A,z-.025,x+.025,A+.38,z+.025,1);
 sol(MAT.wood,7.55,A,-23,7.95,A+2.2,-19.6,1);for(let s=0;s<4;s++){bx(MAT.wood,7.5,A+.4+s*.5,-23,7.95,A+.43+s*.5,-19.6,1);for(let z=-22.9;z<-19.7;z+=.07+H2(s,(z*100)|0)*.05)bx(MAT.fruit[(H2(s,(z*31)|0)*5)|0],7.6,A+.43+s*.5,z,7.88,A+.43+s*.5+.32+H2((z*97)|0,s)*.1,z+.05,1);}
 tc(MAT.iron,AT(6.4,A,-16),0,.8,0,.02,1.6,6);tc(MAT.cream,AT(6.4,A,-16),0,1.65,0,.22,.3,12,.14);tc(MAT.concD,AT(-3.2,A,-15),0,.25,0,.25,.5,12,.2);geo(MAT.hedge,new THREE.IcosahedronGeometry(.42,1),AT(-3.2,A+.85,-15));
}
