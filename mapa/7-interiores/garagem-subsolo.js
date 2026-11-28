// Garagem Vesper: rampa, vagas, escada para a praça — mapa/7-interiores/garagem-subsolo.js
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
