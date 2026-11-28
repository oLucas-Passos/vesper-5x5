// Onde fica cada objeto, rua por rua — mapa/8-onde-fica-cada-coisa/objetos-por-rua.js
/* ---------- distribuição dos objetos ---------- */
// Rua dos Apartamentos (base azul) e a junção com a Rua Estreita
[[24,0,0],[31,PI,2,1],[38,0,5]].forEach(([x,r,c,t])=>car(x,-36.85,r,c,t||0));car(50.5,-36.85,PI,3,2);[[26.3,PI,4,1],[31,0,1,1],[42.5,PI,6]].forEach(([x,r,c,t])=>car(x,-33.15,r,c,t||0));
for(const x of[22,34,46])lampStreet(x,-39.3,-PI/2);for(const x of[30.4,45])lampStreet(x,-30.7,PI/2);for(const x of[30.8,42.2])treePit(x,-39),tree(x,-39,.85);
{const M=AT(20.2,SW,-32.5);tb(MAT.awn[1],M,0,1.25,0,2.6,2.5,2);tb(MAT.dark,M,0,2.6,0,3,.12,2.4);tb(MAT.poster,M,0,1.4,-1.02,2.2,1.6,.02);col(18.9,SW,-33.5,21.5,SW+2.66,-31.5);}
bin(26.4,-30.6);bin(44,-39.4);
// Rua Estreita: estreita, de pedra, com o Lumière no meio
car(15,-28.2,0,6,1,true,SW);car(-9.5,-32.9,PI,1,1,true,SW);bike(4.4,-27.5,0);bike(6.3,-27.5,PI);postbox(-1.6,-27.6,0);bin(-12.5,-33.5);bin(9.5,-33.5);
for(const x of[-10,2,16])wallLamp(x,3.5,-33.8,0);for(const x of[-3,12])wallLamp(x,3.5,-27.2,PI);
// Largo do Poço
{const M=AT(-27,SW,-33.5);tc(MAT.stone,M,0,.45,0,1.15,.9,20);tc(MAT.water,M,0,.82,0,.98,.02,20);for(const s of[-1,1])tb(MAT.wood,M,s*1.05,1.4,0,.12,2,.12);tb(MAT.tiles,M,0,2.45,0,2.6,.12,1.6);col(-28.15,SW,-34.65,-25.85,SW+.9,-32.35);}
bench(-31.5,-37.2,0);bench(-26,-37.2,0);treePit(-31,-30);tree(-31,-30,.95);treePit(-28.75,-38.1);tree(-28.75,-38.1,.8);lampClassic(-27,-29.2);
for(const[x,z]of[[-33.4,-36],[-20.6,-35]])pLight('#ffb870',.6,9,x,3.4,z);
// Beco Antigo
for(const z of[-20,-2,16-12])wallLamp(-33.72,3.4+(Math.abs(z)<6?.9:0),z,PI/2);for(const z of[-23,-11,6])wallLamp(-30.28,3.3+(Math.abs(z)<6?.9:0),z,-PI/2);pLight('#ffb870',.9,10,-32,3.6,-12);
dumpster(-32.95,-20.5,PI/2);
for(const[z,y,z2]of[[-25.5,9,-22.5],[-15,12,-12],[-5,13,-7],[5,12,7.5]]){pipeV(-33.85,z,0,y);pipeV(-30.12,z2,0,y-1);}
tc(MAT.rust,AT(-33.9,0,-9),0,2.65,0,.045,38,8,null,PI/2);
for(const[z,y]of[[-22,7.6],[-12.5,8.2],[3.5,9]])cable(V3(-33.8,y,z),V3(-30.2,y-.4,z+1.6),.45);
// Pátio das Lavadeiras
{tb(MAT.stone,AT(-29.5,SW,15),0,.4,0,2.2,.8,1.2);col(-30.6,SW,14.4,-28.4,SW+.8,15.6);tb(MAT.water,AT(-29.5,SW,15),0,.78,0,2,.02,1);
 for(const[a,b]of[[[-33.8,4.2,12],[-22.2,4.2,13]],[[-33.8,4.4,18],[-22.2,4.4,19.5]]]){cable(V3(...a),V3(...b),.35);for(let k=1;k<6;k++){const t=k/6,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t,y=a[1]-.35*4*t*(1-t)-.05;tb(pick([MAT.curtain,MAT.awn[0],MAT.awn[2],MAT.white]),AT(x,y-.45,z),0,0,0,.8,.9,.02);}}
 treePit(-25,18.5);tree(-25,18.5,.8);bench(-23,11.5,-PI/2);
 for(const[x,z]of[[-33.6,13],[-22.4,20]])wallLamp(x,3.3,z,x<-28?PI/2:-PI/2);pLight('#ffb870',.7,10,-28,3.6,16);}
// Rua do Mercado (base vermelha)
[[-44,0,2],[-36,PI,0],[-28,0,6,1]].forEach(([x,r,c,t])=>car(x,35.1,r,c,t||0));[[-41,PI,7],[-25,0,3,1]].forEach(([x,r,c,t])=>car(x,29.15,r,c,t||0));
stall(-38,-33,26.65,1);stall(-31,-26,37.35,-1);for(const x of[-46,-32,-22])lampStreet(x,27.3,-PI/2);for(const x of[-40,-26])lampStreet(x,36.7,PI/2);
postbox(-21,26.6,PI);
// trecho estreito do mercado, com chicanes
car(-12,30.9,0,4,1,true,SW);stall(-9,-5,31.4,-1);bike(6,26.4,0);bike(6.9,26.4,0);bin(8.5,26.5);bin(27,28.6);
{const M=AT(22,SW,26.7);tc(MAT.iron,M,0,.55,0,.08,1.1,8);tb(MAT.white,M,-1.6,1.2,0,3.2,.08,.08,0,0,-.5);for(let k=0;k<4;k++)tb(MAT.red,M,-.4-k*.8,1.24,0,.3,.085,.085,0,0,-.5);col(21.9,SW,26.6,22.1,SW+1.2,26.8);}
for(const x of[16.6,22.3])bollard(x,26.5);for(const x of[-15,0,13])wallLamp(x,3.4,31.8,PI);
// Praça Vesper: fonte, árvores, bancos, luminárias, café
{const cx=1,cz=0,M=AT(cx,SW,cz),fs=MAT.stone.clone();fs.side=THREE.DoubleSide;
 geo(fs,new THREE.LatheGeometry([[3.88,.05],[4.62,.05],[4.66,.47],[4.5,.58],[3.98,.58],[3.9,.5],[3.86,.1]].map(p=>new THREE.Vector2(p[0],p[1])),56),M);
 geo(MAT.concD,new THREE.CircleGeometry(3.9,40).rotateX(-PI/2),AT(cx,SW+.08,cz));geo(MAT.water,new THREE.CircleGeometry(3.9,48).rotateX(-PI/2),AT(cx,SW+.38,cz));
 geo(fs,new THREE.LatheGeometry([[.001,0],[.8,0],[.8,.32],[.52,.44],[.38,1.4],[.52,1.5],[1.62,1.6],[1.68,1.7],[1.52,1.78],[.32,1.8],[.26,2.6],[.92,2.68],[.95,2.78],[.2,2.82],[.14,3.4],[.24,3.5],[.001,3.62]].map(p=>new THREE.Vector2(p[0],p[1])),40),M);
 geo(MAT.water,new THREE.CircleGeometry(1.48,32).rotateX(-PI/2),AT(cx,SW+1.72,cz));geo(MAT.water,new THREE.CircleGeometry(.84,24).rotateX(-PI/2),AT(cx,SW+2.74,cz));
 const fall=MAT.water.clone();fall.opacity=.35;geo(fall,new THREE.CylinderGeometry(1.64,1.72,1.3,40,1,true),AT(cx,SW+1.05,cz));geo(fall,new THREE.CylinderGeometry(.96,1.02,.9,32,1,true),AT(cx,SW+2.3,cz));
 for(let i=0;i<24;i++){const a=i/24*PI*2,x=cx+Math.cos(a)*4.27,z=cz+Math.sin(a)*4.27;col(x-.42,0,z-.42,x+.42,SW+.58,z+.42);}col(cx-3.6,0,cz-3.6,cx+3.6,SW+.36,cz+3.6);col(cx-.8,0,cz-.8,cx+.8,SW+3.6,cz+.8);}
for(const[x,z,s]of[[-10,-10,1],[12,-10.5,.9],[10,10.5,1],[-9,11,1.05],[20,10.5,.95],[-18,4,1]]){treePit(x,z);tree(x,z,s);}
for(const a of[PI/4,PI/2+.3,PI+PI/4,-PI/4]){const x=1+Math.cos(a)*7.4,z=Math.sin(a)*7.4;bench(x,z,Math.atan2(1-x,-z));}
for(const[x,z]of[[-21.3,-13.3],[-21.3,7.3],[-7.5,-13.2],[13.2,-13.2],[23.3,-5.3],[23.3,13.3],[-13.3,13.3]])lampClassic(x,z);
lampClassic(-20,-11,SW+1.5);lampClassic(-20,-5,SW+1.5);
adColumn(-12,4.5);
for(const[x,z]of[[17.5,-4.6],[20,-4.6],[14.6,-11.5],[14.6,-8.8]])bistro(x,z,x+z,2);parasol(18.8,-4.4);parasol(14.4,-10.2);
for(const x of[5.2,6.1,7.0])bike(x,12.95,PI/2);bin(-3.5,-13.3);
planter(-21.6,-3.6,-19.4,-2.4);
// Travessa do Relógio
for(const[x,z]of[[-13.7,-25],[-9.3,-16]])wallLamp(x,3.4,z,x<-11?PI/2:-PI/2);pLight('#ffb870',.6,9,-13,3.4,-19);
// Pátio das Glicínias: pérgola com trepadeira
{for(const[x,z]of[[21.2,-24.8],[26.8,-24.8],[21.2,-18.2],[26.8,-18.2]]){tc(MAT.iron,AT(x,SW,z),0,1.4,0,.06,2.8,8);col(x-.07,SW,z-.07,x+.07,SW+2.8,z+.07);}
 for(const z of[-24.8,-21.5,-18.2])tb(MAT.wood,AT(24,SW+2.86,z),0,0,0,6,.12,.12);for(const x of[21.2,24,26.8])tb(MAT.wood,AT(x,SW+2.98,-21.5),0,0,0,.12,.12,7);
 for(let k=0;k<26;k++)geo(MAT.leaf,new THREE.IcosahedronGeometry(rr(.45,.8),0),AT(rr(21,27),SW+rr(3,3.4),rr(-25,-18)));
 bench(22.4,-21.5,PI/2);bench(25.6,-21.5,-PI/2);planter(20.4,-25.6,27.6,-25.2);pLight('#ffcf90',.8,10,24,2.6,-21.5);}

// Rua do Café
bistro(27,-1.6,.3,2);bistro(30,1.6,.9,2);parasol(28.5,0);for(const z of[-2.6,2.6])planter(33.05,z-.3,33.95,z+.3);
// Rua Saint-Clair (comercial)
[[32.9,-24,PI/2,0],[32.9,-15,-PI/2,1],[39.1,-19,PI/2,4,1]].forEach(([x,z,r,c,t])=>car(x,z,r,c,t||0));
for(const z of[-20])lampStreet(30.8,z,0);for(const z of[-12,-27])lampStreet(41.2,z,PI);bike(41.55,-24,PI/2);bin(30.65,-14.6);
bistro(40.4,-6.2,.3,2);bistro(40.2,1.9,.9,2);{const M=AT(40.3,SW,-4.4,PI/2);tb(MAT.dark,M,0,.55,.12,.6,1,.03,0,.2);tb(MAT.dark,M,0,.55,-.12,.6,1,.03,0,-.2);col(40,SW,-4.75,40.6,SW+1,-4.05);}
bench(41,10,-PI/2);planter(34.4,17,35.2,22);bin(37.4,30);car(39.5,28,PI/2,2,1,true,SW);for(const z of[-6,10,19,31])wallLamp(z===10?41.8:34.2,3.4,z,z===10?-PI/2:PI/2);
// corredor de serviço
dumpster(54.35,-14,PI/2);crate(52.6,SW,-3.4,.05);crate(52.6,SW+.4,-3.35,-.08);crate(52.6,SW,-4.1,.1);bike(52.35,-6.5,PI/2);for(const z of[-24,-10])pipeV(52.15,z,0,12,MAT.zinc);pLight('#d8e4ff',.5,8,53.5,3.2,-20);
