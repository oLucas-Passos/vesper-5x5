// Boulangerie Aurora: salão, balcão, pães — mapa/7-interiores/padaria-boulangerie.js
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
