// Registro de onde cada objeto foi colocado (usado para conferir lugares sem sentido) — mapa/6-objetos/registro-de-objetos.js
/* registro de onde cada objeto foi colocado (para conferir se caiu em lugar que não faz sentido) */
const PROPLOG=[];{const W=(n,f,ix,iz,ir,yf)=>(...a)=>{PROPLOG.push([n,a[ix],a[iz],ir==null?0:a[ir],yf?yf(a):SW]);return f(...a);},A=(i,d)=>a=>a[i]==null?d:a[i];
 car=W('carro',car,0,1,2,A(6,0));tree=W('árvore',tree,0,1,null,()=>0);treePit=W('canteiro',treePit,0,1);bench=W('banco',bench,0,1,2);lampClassic=W('poste',lampClassic,0,1,null,A(2,SW));lampStreet=W('poste rua',lampStreet,0,1,2);
 bollard=W('balizador',bollard,0,1);bin=W('lixeira',bin,0,1,null,A(2,SW));bistro=W('mesa',bistro,0,1,2,A(4,SW));parasol=W('guarda-sol',parasol,0,1);bike=W('bicicleta',bike,0,1,2,A(3,SW));postbox=W('caixa correio',postbox,0,1,2);
 signPost=W('placa',signPost,0,1,2);adColumn=W('coluna anúncio',adColumn,0,1);crate=W('caixote',crate,0,2,3,A(1,0));dumpster=W('caçamba',dumpster,0,1,2,A(3,SW));wallLamp=W('arandela',wallLamp,0,2,3,A(1,0));pipeV=W('cano',pipeV,0,1,null,A(2,0));
 const pl0=planter;planter=(x0,z0,x1,z1)=>{PROPLOG.push(['floreira',(x0+x1)/2,(z0+z1)/2,0,SW,x1-x0,z1-z0]);return pl0(x0,z0,x1,z1);};const st0=stall;stall=(x0,x1,z,d)=>{PROPLOG.push(['barraca',(x0+x1)/2,z,0,SW,x1-x0,.6]);return st0(x0,x1,z,d);};}
