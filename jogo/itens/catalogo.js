/* Catálogo da CAIXA VESPER: raridades, as 10 facas, as 40 skins de armas e a chance de cada item
   Arquivo: jogo/itens/catalogo.js (a ordem de carregamento está em jogo/carregador.js)
   Quer mudar uma chance? Mexa em CHANCE_DA_RARIDADE e em PREMIOS_MOEDA (a soma de tudo tem que dar 100).
   Mudou chance ou item? Rode de novo o servidor/banco-de-dados.sql no Supabase (lá o sorteio usa a mesma tabela).
   Quer uma skin nova? Copie uma linha de SKINS e troque id, arma, nome, raridade e padrão.
   NUNCA troque o id de um item que já existe: é ele que fica salvo no inventário de quem já ganhou. */
'use strict';
/* raridades, da mais comum para a mais rara */
const RAR={
 c:{n:'Comum',cor:'#9aabbd'},
 i:{n:'Incomum',cor:'#4b8bff'},
 r:{n:'Raro',cor:'#9258ff'},
 e:{n:'Épico',cor:'#e040fb'},
 l:{n:'Lendário',cor:'#ff4053'},
 f:{n:'★ Faca',cor:'#ffc23a'},
 m:{n:'★ Mítico',cor:'#4dffc3'}
};
const RORD=['c','i','r','e','l','f','m'];
/* % de cair cada raridade (dividido igualmente entre os itens dela). O Mítico (Karambit | Aurora) é 1 item só */
const CHANCE_DA_RARIDADE={c:39.9999,i:25,r:11,e:4,l:2,f:.9,m:.1};   // ~1 faca a cada 100 caixas; Aurora = 1 em 1000
/* PRÊMIOS EM MOEDAS: saem na mesma roleta e caem na hora no seu saldo (não vão para o inventário).
   [id, moedas, cor (raridade), chance %]. O de 1 milhão sai 1 vez em 1 milhão de caixas (0,0001%). */
const PREMIOS_MOEDA=[['m20',20,'i',10],['m50',50,'r',5],['m100',100,'e',2],['m1m',1000000,'m',.0001]];
/* armas (mesma ordem do arsenal): 0 Pistola 9mm, 1 Pistola automática, 2 Pistola .50, 3 Sub compacta, 4 Sub tática,
   5 Fuzil de assalto, 6 Fuzil de batalha, 7 Escopeta 12, 8 DMR, 9 Sniper de ferrolho, 10 Metralhadora leve
   padrão (p): k = tipo do desenho (veja jogo/itens/padroes-de-skin.js), c = cores, m = metal (0-1), r = aspereza (0-1)
   so:'metal' = pinta só as peças de metal e deixa a coronha/empunhadura original */
const SKINS=[
 // comum
 ['s-p9-azul',0,'Anodizado Azul','c',{k:'sol',c:'#2c5eb0',m:.7,r:.55},'metal'],
 ['s-p9-tijolo',0,'Tijolo','c',{k:'sol',c:'#9a3b2a',m:.15,r:.8}],
 ['s-pa-oliva',1,'Verde Militar','c',{k:'sol',c:'#556040',m:.12,r:.85}],
 ['s-50-bronze',2,'Bronze Velho','c',{k:'sol',c:'#8a6a3e',m:.85,r:.5,tx:'brush'},'metal'],
 ['s-sc-areia',3,'Areia','c',{k:'sol',c:'#b59d70',m:.1,r:.85}],
 ['s-st-floresta',4,'Floresta','c',{k:'camo',c:['#4a5233','#2f3621','#6b6a45','#1d2016'],f:4}],
 ['s-fa-urbano',5,'Cinza Urbano','c',{k:'dig',c:['#6e7277','#4b4f54','#9a9ea3','#2e3135'],f:4,q:32}],
 ['s-fb-deserto',6,'Deserto Digital','c',{k:'dig',c:['#b7a27a','#8f7a56','#d3c39f','#6b5a3e'],f:4,q:32}],
 ['s-esc-caca',7,'Caça','c',{k:'camo',c:['#6b5a3e','#3e3324','#8b7b55','#262019'],f:4}],
 ['s-dmr-artico',8,'Ártico','c',{k:'camo',c:['#d9dde0','#9aa2a8','#6d757c','#f4f6f7'],f:4}],
 ['s-sn-mata',9,'Mata Atlântica','c',{k:'camo',c:['#2f4a2c','#1b2b1a','#4f6b3a','#0f170e'],f:4}],
 ['s-mg-oliva',10,'Oliva Fosco','c',{k:'sol',c:'#4d5536',m:.1,r:.9}],
 // incomum
 ['s-p9-respingo',0,'Respingo','i',{k:'resp',c:['#e9e6df','#d6332f','#2f6fd6','#f2c230']}],
 ['s-pa-ondas',1,'Ondas','i',{k:'ond',c:['#1d3557','#e8edf2','#457b9d']}],
 ['s-sc-hex',3,'Hexágono','i',{k:'hex',c:['#22262b','#3ad1c6']}],
 ['s-st-escamas',4,'Escamas','i',{k:'esc',c:['#1f3b25','#6fae5a','#0c160e']}],
 ['s-fa-carbono',5,'Carbono','i',{k:'carb',c:['#121314','#4a4e55'],m:.3,r:.35}],
 ['s-fb-cobre',6,'Cobre','i',{k:'sol',c:'#b06a43',m:.9,r:.45,tx:'brush'},'metal'],
 ['s-esc-zebra',7,'Zebra','i',{k:'lis',c:['#ecebe6','#141414'],f:5,w:.45}],
 ['s-dmr-tri',8,'Triângulos','i',{k:'tri',c:['#264653','#2a9d8f','#e9c46a','#f4a261','#e76f51'],q:8}],
 ['s-sn-noturno',9,'Noturno Digital','i',{k:'dig',c:['#1b2333','#0d1119','#2d3a52','#46557a'],f:4,q:28}],
 ['s-mg-tigre',10,'Tigre Urbano','i',{k:'lis',c:['#8d9196','#1d1f22'],f:4,w:.35}],
 // raro
 ['s-p9-marmore',0,'Mármore','r',{k:'mar',c:['#f1efe9','#1d1d1f','#b8333a'],m:.25,r:.25}],
 ['s-50-damasco',2,'Damasco','r',{k:'dam',c:['#50545b','#b4b9c1'],m:.9,r:.35,sv:.022}],
 ['s-sc-gelo',3,'Fade Gelo','r',{k:'fade',c:['#c7f3ff','#3fa9f5','#5b2bd6'],m:.85,r:.2}],
 ['s-st-ambar',4,'Colmeia Âmbar','r',{k:'hex',c:['#1a1410','#ffb02e'],e:1}],
 ['s-fa-fade',5,'Fade','r',{k:'fade',c:['#ffd15c','#ff9a3c','#ff4fa3','#6f3cff'],m:.85,r:.2}],
 ['s-fb-neon',6,'Respingo Neon','r',{k:'resp',c:['#121316','#39ff88','#ff2fd1','#25c7ff'],e:1}],
 ['s-esc-tigre',7,'Tigre','r',{k:'lis',c:['#e07a1f','#151210'],f:5,w:.4}],
 ['s-sn-carbono',9,'Carbono Vermelho','r',{k:'carb',c:['#120607','#c2232f'],m:.3,r:.35}],
 // épico
 ['s-p9-safira',0,'Doppler Safira','e',{k:'dop',c:['#020a2b','#0a3cff','#47c6ff','#0a1a6b'],m:.95,r:.14}],
 ['s-pa-rubi',1,'Doppler Rubi','e',{k:'dop',c:['#2a0006','#d10b2e','#ff4d6d','#5c0010'],m:.95,r:.14}],
 ['s-fa-oleo',5,'Óleo','e',{k:'dop',c:['#1a1530','#3b2cff','#00d6a8','#e8ff3a','#ff3fa4'],m:.95,r:.12}],
 ['s-dmr-neon',8,'Colmeia Neon','e',{k:'hex',c:['#0c0d12','#ff2fd1'],e:1,an:1}],
 ['s-sn-marmorefade',9,'Mármore Fade','e',{k:'mar',c:['#ffd65a','#e8472a','#2a5bd7'],cf:1,m:.85,r:.2}],
 ['s-mg-dragao',10,'Dragão','e',{k:'esc',c:['#7a0d0d','#f0b43a','#1a0303'],m:.8,r:.3,s:.36}],
 // lendário
 ['s-fa-galaxia',5,'Galáxia','l',{k:'gal',c:['#05030f','#6a2cff','#ff3fa4','#2ec5ff']}],
 ['s-sn-lava',9,'Lava Viva','l',{k:'lava',c:['#141012','#ff5a00','#ffd23a']}],
 ['s-50-ouro',2,'Ouro Gravado','l',{k:'ouro',c:['#d8a943','#5a3b0f']}],
 ['s-st-pulso',4,'Pulso Neon','l',{k:'circ',c:['#0b0e14','#1e2533','#29f3ff','#ff36c8'],an:1}]
];
/* facas (12, todas karambit ou borboleta, no formato das referências): modelo (veja jogo/itens/facas/modelos-das-facas.js), lâmina (padrão), cabo, detalhes (anel, guarda, pinos) e, na borboleta, a cor do filete do cabo */
const FACAS=[
 ['k-aurora','karambit','Aurora','m',{k:'aur',c:['#06201c','#36ffb0','#2ad4ff','#b26bff'],m:.8,r:.25,su:.2,sv:.03,ei:1.4},'g10','cromo','aurora'],
 ['k-damasco','karambit','Aço Damasco','f',{k:'dam',c:['#34373c','#a4a9b1'],m:.95,r:.3,sv:.018},'g10','aco'],
 ['k-tigre','karambit','Dente de Tigre','f',{k:'lis',c:['#f2b33a','#7a3f08'],f:7,w:.42,m:.95,r:.2},'poly','preto'],
 ['k-safira','borboleta','Safira','f',{k:'dop',c:['#020a2b','#0a3cff','#47c6ff','#0a1a6b'],m:.95,r:.12},'cromo','cromo','#1b4dff'],
 ['k-carmesim','borboleta','Carmesim','f',{k:'fade',c:['#ff4d5e','#c8102e','#5c0010'],m:.9,r:.2},'poly','preto','#c81d25'],
 ['k-borb-fade','borboleta','Fade','f',{k:'fade',c:['#ffd15c','#ff4fa3','#6f3cff'],m:.9,r:.18},'cromo','cromo','#ff4fa3'],
 ['k-rubi','borboleta','Rubi','f',{k:'dop',c:['#2a0006','#d10b2e','#ff4d6d','#5c0010'],m:.95,r:.12},'poly','preto','#d10b2e'],
 ['k-marmore','karambit','Mármore Fade','f',{k:'mar',c:['#ffd65a','#e8472a','#2a5bd7'],cf:1,m:.9,r:.18},'borracha','aco'],
 ['k-brasa','karambit','Brasa','f',{k:'lava',c:['#1a1210','#ff3b00','#ffb03a']},'g10','latao'],
 ['k-espelho','borboleta','Espelho','f',{k:'sol',c:'#eef2f7',m:1,r:.05,tx:'none'},'poly','cromo','#9aa3ad'],
 ['k-fade','karambit','Fade','f',{k:'fade',c:['#ffd15c','#ff4fa3','#6f3cff'],m:.9,r:.18},'g10','cromo'],
 ['k-galaxia','borboleta','Galáxia','f',{k:'gal',c:['#02030c','#2b6bff','#c03bff','#2effd5']},'carbono','cromo','#7b3cff']
];
const FACA_PADRAO={id:'k-padrao',tipo:'faca',kt:'karambit',n:'Karambit',s:'Padrão',t:'c',p:{k:'sol',c:'#2a2c30',m:.75,r:.5,tx:'metal'},h:'borracha',a:'preto'};
const NOME_FACA={karambit:'Karambit',talon:'Talon',m9:'Baioneta M9',borboleta:'Borboleta',flip:'Canivete Flip',gut:'Gut',bowie:'Bowie',tanto:'Tantō',kukri:'Kukri',combate:'Faca de combate'};
const NOME_ARMA=['Pistola 9mm','Pistola automática','Pistola .50','Sub compacta','Sub tática','Fuzil de assalto','Fuzil de batalha','Escopeta 12','DMR','Sniper de ferrolho','Metralhadora leve'];
/* lista única de itens da caixa, com a chance (%) de cada um */
const ITENS=[...FACAS.map(([id,kt,s,t,p,h,a,x])=>({id,tipo:'faca',kt,n:NOME_FACA[kt],s,t,p,h,a,x})),...SKINS.map(([id,w,s,t,p,so])=>({id,tipo:'skin',w,n:NOME_ARMA[w],s,t,p,so}))];
const fmtNum=n=>Math.round(n).toLocaleString('pt-BR');
const PREMIOS=PREMIOS_MOEDA.map(([id,v,t,ch])=>({id,tipo:'moeda',v,t,ch,jack:v>=1e6,n:v>=1e6?'★ PRÊMIO MÁXIMO':'Prêmio em moedas',s:fmtNum(v)+' moedas'}));
const CAIXA=[...ITENS,...PREMIOS];   // tudo o que pode sair na caixa (itens + moedas)
const ITEM=new Map(CAIXA.map(it=>[it.id,it]));ITEM.set(FACA_PADRAO.id,FACA_PADRAO);
{const n={};for(const it of ITENS)n[it.t]=(n[it.t]||0)+1;for(const it of ITENS)it.ch=CHANCE_DA_RARIDADE[it.t]/n[it.t];
 const soma=CAIXA.reduce((a,it)=>a+it.ch,0);if(Math.abs(soma-100)>.0001)console.warn('CAIXA: as chances somam '+soma.toFixed(5)+'%, deveria ser 100%');}
/* sorteio: número aleatório seguro do navegador, de 0 a 100 */
function rand100(){try{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296*100;}catch(e){return Math.random()*100;}}
function sortearItem(r){let x=r==null?rand100():r;for(const it of CAIXA){if(x<it.ch)return it;x-=it.ch;}return CAIXA[0];}   // sobra de arredondamento: o mais comum, nunca o prêmio máximo
const nomeItem=it=>it?it.tipo==='moeda'?it.s:it.n+' | '+it.s:'';
const pct=v=>(v>=1||v<=0?v.toFixed(2):v.toFixed(Math.min(8,2-Math.floor(Math.log10(v))))).replace(/\.?0+$/,'').replace('.',',')+'%';
