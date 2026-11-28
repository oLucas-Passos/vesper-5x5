// Traçado do bairro: quais áreas são rua, praça, beco, passagem — mapa/5-bairro/tracado-das-ruas.js
/* ---------- traçado do bairro ----------
   Os espaços abertos (ruas, becos, pátios, passagens) são desenhados à mão; os prédios preenchem todo o resto.
   Nada de ruas paralelas de ponta a ponta: as ruas dão desvios, há chicanes, pátios e passagens que cortam as quadras.
   tipos: R rua com calçada · N rua estreita de pedra · P praça · A beco · C pátio · K passagem coberta · S serviço · X chão feito à mão */
const OPEN=[
 // NE · Rua dos Apartamentos (base azul): beco sem saída a leste, desvia para oeste na Rua Estreita
 ['R',18,-40,56,-30],['N',-14,-34,24,-27],
 // NO · passagem coberta e Largo do Poço
 ['K',-20,-33,-14,-29],['C',-34,-39,-20,-28],
 // O · Beco Antigo (sobe no meio) e a passagem em arco para a praça
 ['X',-34,-28,-30,10],['X',-30,-2,-22,2],
 // SO · Pátio das Lavadeiras, ligação em L com a praça e arco para a Rua do Mercado
 ['C',-34,10,-22,22],['A',-26,4,-22,10],['K',-29,22,-25,26],
 // S · Rua do Mercado (base vermelha), larga no oeste e estreita com chicanes no leste
 ['R',-56,26,-20,38],['N',-20,26,-2,32],['N',-2,29,4,32],['N',4,26,24,32],['N',24,26,34,29],
 // centro · Praça Vesper, irregular
 ['P',-22,-14,16,8],['P',-14,8,24,14],['P',16,-6,24,8],
 // Travessa do Relógio em zigue-zague e passagem coberta ao lado do Lumière
 ['A',-14,-27,-11,-21],['A',-17,-21,-9,-17],['A',-12,-17,-9,-14],['K',8,-27,11,-14],
 // NE · Pátio das Glicínias e ligações
 ['K',23,-30,26,-26],['C',20,-26,28,-17],['A',28,-23,30,-20],['A',24,-17,27,-3],
 // Rua do Café (praça → comercial)
 ['N',24,-3,34,3],
 // L · Rua Saint-Clair (comercial) com chicane no meio
 ['R',30,-30,42,-8],['N',34,-8,42,6],['N',38,6,42,13],['N',34,13,42,16],['N',34,16,38,23],['N',34,23,42,32],
 // corredor de serviço atrás da padaria
 ['S',52,-30,55,4],
 // ligações do sul para a praça (por cima da garagem)
 ['K',-14,14,-11,26],['A',9,14,12,26]];
const ANCH=[[-6,-27,8,-14],[42,-8,52,4],[12,14,22,26]];
const GX0=-64,GZ0=-48,GQ=.5,GW=256,GH=188,TYPES='RNPACKSX';
const CELL=new Uint8Array(GW*GH),RESV=new Uint8Array(GW*GH);
function gmark(a,x0,z0,x1,z1,v){const i0=Math.max(0,Math.round((x0-GX0)/GQ)),i1=Math.min(GW,Math.round((x1-GX0)/GQ)),j0=Math.max(0,Math.round((z0-GZ0)/GQ)),j1=Math.min(GH,Math.round((z1-GZ0)/GQ));for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++)a[j*GW+i]=v;}
for(const o of OPEN)gmark(CELL,o[1],o[2],o[3],o[4],TYPES.indexOf(o[0])+1);
for(const r of ANCH)gmark(RESV,r[0],r[1],r[2],r[3],1);
const LAYOUT={x0:GX0,z0:GZ0,q:GQ,w:GW,h:GH,cell:CELL,resv:RESV};
const gopen=(i,j)=>i>=0&&j>=0&&i<GW&&j<GH&&CELL[j*GW+i]>0;
const gsolid=(i,j)=>i<0||j<0||i>=GW||j>=GH||(!CELL[j*GW+i]);
const gx=i=>GX0+i*GQ,gz=j=>GZ0+j*GQ;
/* junta células iguais em retângulos (guloso) */
function grects(key){const seen=new Uint8Array(GW*GH),out=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=key(i,j);if(!k||seen[j*GW+i])continue;
 let w=1;while(i+w<GW&&!seen[j*GW+i+w]&&key(i+w,j)===k)w++;let h=1;
 for(;j+h<GH;h++){let ok=true;for(let q=0;q<w;q++)if(seen[(j+h)*GW+i+q]||key(i+q,j+h)!==k){ok=false;break;}if(!ok)break;}
 for(let a=0;a<h;a++)for(let q=0;q<w;q++)seen[(j+a)*GW+i+q]=1;out.push({i,j,w,h,k});}return out;}

