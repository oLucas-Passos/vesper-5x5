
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
/* Boulangerie Aurora: salão com mesas, balcão com vitrine, prateleiras de pão, porta dos fundos para o pátio de serviço */
{const b=BAK,x0=b.x0,x1=b.x1,z0=b.z0,z1=b.z1,F=.2,TOP=b.gh;
 bx(MAT.inwall,x0,TOP,z0,x1,b.H,z1,3);col(x0,TOP,z0,x1,b.H+3,z1);
 col(x0-.32,0,z0,x0+.02,TOP,-2.8);col(x0-.32,0,-1.5,x0+.02,TOP,z1);col(x0-.32,2.42,-2.8,x0+.02,TOP,-1.5);
 flo(MAT.checker,x0,z0,x1,z1,F,.5,1.6);
 sol(MAT.subway,x1-.4,0,z0,x1,TOP,1.6,1.5);sol(MAT.subway,x1-.4,0,2.8,x1,TOP,z1,1.5);sol(MAT.subway,x1-.4,2.4,1.6,x1,TOP,2.8,1.5);
 bx(b.wallM,x1,0,z0,x1+.015,TOP,1.6,3,1);bx(b.wallM,x1,0,2.8,x1+.015,TOP,z1,3,1);bx(b.wallM,x1,2.4,1.6,x1+.015,TOP,2.8,3,1);bx(MAT.wood,x1+.02,F,1.6,x1+.06,2.35,2.25,1.2);for(const z of[1.6,2.8])bx(MAT.frame[1],x1-.45,F,z-.05,x1+.05,2.45,z+.05,1);
 for(const z of[z0,z1-.02]){bx(MAT.subway,x0,F,z,x1-.4,2.1,z+.02,1.5);bx(MAT.inwall2,x0,2.1,z,x1-.4,TOP,z+.02,3);}
 bx(MAT.wood,x0,TOP-.3,-3,x1,TOP,-2.6,1.2,8|16|32);bx(MAT.wood,x0,TOP-.3,1.6,x1,TOP,2.0,1.2,8|16|32);
 // balcão + vitrine + caixa
 sol(MAT.woodG,47.2,F,-6.6,48.2,1.12,1.4,1.2);bx(MAT.trim,47.1,1.12,-6.7,48.3,1.17,1.5,1);bx(MAT.glassT,47.22,1.17,-6.4,47.78,1.6,.5,1);bx(MAT.chrome,47.2,1.6,-6.42,47.8,1.62,.52,1);
 for(let z=-6.2;z<.4;z+=.26){geo(MAT.bread,new THREE.SphereGeometry(.07,6,4),AT(47.5,1.24,z,0,1.3,.6,1));geo(MAT.bread2,new THREE.TorusGeometry(.05,.025,4,7,PI),AT(47.4,1.22,z+.12,z,1,1,1));}
 tb(MAT.dark,AT(47.7,1.17,1.0,PI/2),0,.12,0,.36,.24,.3);tb(MAT.chrome,AT(47.7,1.17,1.0,PI/2),0,.28,-.05,.3,.1,.2);
 sol(MAT.woodL,x1-1.1,F,z0+.4,x1-.4,1.0,1.2,1.2);bx(MAT.trim,x1-1.15,1.0,z0+.4,x1-.4,1.04,1.2,1);tb(MAT.chrome,AT(x1-.75,1.04,-4.5,PI/2),0,.3,0,.6,.6,.45);tb(MAT.dark,AT(x1-.75,1.04,-4.5,PI/2),0,.25,.24,.4,.25,.05);
 for(let s=0;s<4;s++){const y=1.5+s*.5;bx(MAT.woodL,x1-.8,y,z0+.4,x1-.4,y+.04,1.0,1);for(let z=z0+.5;z<.9;z+=.3){const k=(s+((z*10)|0))%3;if(k===0)geo(MAT.bread,new THREE.SphereGeometry(.12,6,4),AT(x1-.6,y+.1,z,0,1,.65,1.4));else if(k===1)for(let q=0;q<3;q++)tc(MAT.bread2,AT(x1-.6,y+.06,z-.08+q*.08),0,0,0,.035,.5,6,null,0,PI/2);else geo(MAT.bread,new THREE.SphereGeometry(.1,8,6),AT(x1-.6,y+.09,z,0,1.2,.7,1.2));}}
 for(const z of[1.9,2.4]){tc(MAT.woodL,AT(46.6,F,z),0,.25,0,.22,.5,10,.25);for(let q=0;q<5;q++)tc(MAT.bread2,AT(46.6+Math.cos(q)*.08,F+.6,z+Math.sin(q)*.08),0,0,0,.03,.7,6,null,.25,.15*q);}
 for(const z of[-6.6,-4.6,.4,2.6])bistro(43.4,z,z,2,F);
 signPlane(wallFD(x0,z0+.03,0),7.2,3.15,2.3,.58,0,28);
 for(const[x,z]of[[44,-4.6],[44,2.5],[47.7,-4.5],[47.7,-.5],[50.5,-3]]){tc(MAT.iron,AT(x,0,z),0,TOP-.35,0,.006,.7,4);tc(MAT.ironG,AT(x,0,z),0,TOP-.78,0,.07,.2,12,.18);tc(MAT.lampE,AT(x,0,z),0,TOP-.89,0,.16,.02,12);}
 pLight('#ffc888',1.3,9,44.5,3.2,-2);pLight('#ffc888',1.2,9,49,3.2,-2.5);
 wallLamp(x1+.02,2.75,2.2,PI/2);pLight('#ffb870',.7,7,x1+.6,2.6,2.2);
}
/* Garagem Vesper (subsolo): rampa pela Rua do Mercado, escada para a praça, pilares, vagas, luz fria */
{const GF=-3.2,GC=-.45,X0=-6,X1=21.5,Z0=8,Z1=26,RX0=17,RX1=21.5;
 const S=S4;bx(S.wallM,12,4,14,22,S.H,26,3);col(12,4,14,22,S.H+3,26);sol(S.wallM,12,0,14,16.6,4,26,3);
 sol(MAT.conc,16.6,GC,14,17,4,26,3);sol(MAT.conc,21.5,GF,14,21.9,4,26,3);bx(S.wallM,21.9,0,14,22,4,26,3);col(21.9,0,14,22,4,26);sol(MAT.conc,16.6,GC,14,21.9,4,14.4,3);
 bx(MAT.conc,16.6,3.92,14,21.9,4,26,3,8);for(const z of[17,21,24.5])bx(MAT.tubeE,18.6,3.88,z,19.9,3.92,z+.12,1,8);
 // rampa
 RAMPS.push({x0:RX0,x1:RX1,z0:10,z1:Z1,y0:GF,y1:SW,ax:'z'});
 {const g=new THREE.BufferGeometry(),L=Math.hypot(Z1-10,SW-GF);g.setAttribute('position',new THREE.Float32BufferAttribute([RX0,GF,10,RX1,GF,10,RX1,SW,Z1,RX0,SW,Z1],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,(RX1-RX0)/3,0,(RX1-RX0)/3,L/3,0,L/3],2));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();geo(MAT.conc,g,new THREE.Matrix4());
  const ang=-Math.atan2(SW-GF,Z1-10);for(const x of[RX0+.1,RX1-.1])tb(MAT.yellow,new THREE.Matrix4(),x,(GF+SW)/2+.012,(10+Z1)/2,.12,.02,L,0,ang);
  for(let z=11;z<Z1;z+=1.2){const y=GF+(SW-GF)*(z-10)/(Z1-10);tb(MAT.dark,new THREE.Matrix4(),(RX0+RX1)/2,y+.01,z,RX1-RX0-.4,.015,.08,0,ang);}}
 for(const[a,b2,t]of[[13,16,-2.62],[16,19,-1.99],[19,22,-1.36],[22,26,-.74]])sol(MAT.concD,RX0,GF,a,RX1,t,b2,3,1|2|16|32);
 sol(MAT.conc,16.8,GF,16,17,GC,26,3);for(let z=11;z<16;z+=1.2)tc(MAT.yellow,AT(16.9,0,z),0,(GF+(SW-GF)*(z-10)/16)+.5,0,.04,1,6);
 // casca da garagem
 flo(MAT.concD,X0,Z0,X1,Z1,GF,.4,3);sol(MAT.conc,X0-.4,GF,Z0,X0,GC,Z1,3);sol(MAT.conc,X0,GF,Z0-.4,-5,GC,Z0,3);sol(MAT.conc,-2.5,GF,Z0-.4,X1,GC,Z0,3);sol(MAT.conc,X0,GF,Z1,16.8,GC,Z1+.4,3);
 bx(MAT.conc,X0,GC-.02,Z0,RX0,GC,14,3,8);bx(MAT.conc,RX0,GC-.02,Z0,21.9,GC,14,3,8);sol(MAT.conc,21.5,GF,Z0,21.9,GC,14,3);sol(MAT.conc,X0,GC,9,21.9,0,14,3,1|2|16|32);sol(MAT.conc,X0,GC,Z0,-5,0,9,3,1|2|16|32);sol(MAT.conc,-2.5,GC,Z0,21.9,0,9,3,1|2|16|32);sol(MAT.conc,X0,GC,14,16.6,0,Z1,3,8|1|2|16|32);
 for(const x of[-1.5,4.5,10.5])for(const z of[13.5,20.5]){sol(MAT.conc,x-.25,GF,z-.25,x+.25,GC,z+.25,1.5);for(let k=0;k<4;k++)bx(k%2?MAT.dark:MAT.yellow,x-.26,GF+k*.25,z-.26,x+.26,GF+k*.25+.25,z+.26,1);}
 for(let x=-1;x<16;x+=2.7){bx(MAT.white,x,GF,8.3,x+.1,GF+.01,13,1,4);bx(MAT.white,x,GF,21,x+.1,GF+.01,25.7,1,4);}
 bx(MAT.yellow,X0,GF,16.9,16,GF+.01,17.1,1,4);
 [[.35,10.7,PI/2,0],[3.05,10.7,PI/2,2],[8.45,10.7,-PI/2,3],[11.15,10.7,PI/2,6],[-1.0+.35,23.3,-PI/2,1],[4.4,23.3,PI/2,4],[9.8,23.3,-PI/2,5],[12.5,23.3,PI/2,7]].forEach(([x,z,r,c],i)=>car(x+1.0,z,r,c,i%3===1?1:0,true,GF));
 for(const x of[-3,2,7,12])for(const z of[11,17,23])bx(MAT.tubeE,x,GC-.08,z,x+1.2,GC-.04,z+.1,1,8);
 tc(MAT.red,AT(0,GC-.18,17.6),0,0,0,.05,28,8,null,0,PI/2);tc(MAT.concD,AT(0,GC-.25,12),0,0,0,.09,28,8,null,0,PI/2);
 pLight('#e6eeff',1.25,13,2,-1.0,17);pLight('#e6eeff',1.25,13,12,-1.0,17);
 signPlane(wallFD(X0,Z0+.03,0),4.65,-1.15,1.9,.48,0,22);signPlane(wallFD(RX0-.25,16.2,-PI/2),0,-1.1,.9,.9,0,24,1);
 // escada da garagem para a praça (18 degraus)
 for(let k=1;k<=18;k++){const zA=9-k*.2778,zB=9-(k-1)*.2778,top=GF+k*.186;sol(MAT.stone,-5,GF-.4,zA,-2.5,top,zB,1.2);}
 sol(MAT.conc,-5.4,GF,4,-5,SW,8,3);sol(MAT.conc,-2.5,GF,4,-2.1,SW,8,3);sol(MAT.conc,-5,GF,3.6,-2.5,SW,4,3);
 const rail=(a,b,c,e)=>{bx(MAT.iron,a,SW+1.0,b,c,SW+1.06,e,1);bx(MAT.iron,a,SW+.5,b,c,SW+.54,e,1);col(a,SW,b,c,SW+1.08,e);const L2=Math.max(c-a,e-b);for(let t=0;t<=L2+.01;t+=1.25){const px=c-a>e-b?a+t:(a+c)/2,pz=c-a>e-b?(b+e)/2:b+t;bx(MAT.iron,px-.025,SW,pz-.025,px+.025,SW+1.06,pz+.025,1);}};
 rail(-5.08,4,-4.98,9);rail(-2.52,4,-2.42,9);rail(-5.08,8.98,-2.42,9.08);
}
