/* Inventário: moedas, caixas, itens ganhos e o que está equipado.
   Arquivo: jogo/itens/inventario.js (a ordem de carregamento está em jogo/carregador.js)
   - COM CONTA (jogo/conta/contas.js): itens, moedas e equipados ficam no servidor; dá para vender no MERCADO e trocar (TROCAS).
   - SEM CONTA: fica só neste navegador (localStorage "vesper.inv"), sem mercado.
   Moedas: cada partida vencida dá 10 (equipes/rouba-bandeira = sua equipe venceu; mata-mata = você venceu). A caixa custa 50. */
'use strict';
const PRECO_CAIXA=50,MOEDAS_VITORIA=10,INVK=TESTE?'inv-teste':'inv';
/* inventário deste navegador (sem conta). cx = caixas grátis ganhas antes de existirem moedas (continuam valendo) */
const INVL=(()=>{const d={v:2,cx:0,mo:0,it:{},eq:{},ult:[],bv:0,lt:0},s=store.get(INVK,null);if(!s||typeof s!=='object')return d;const o=Object.assign(d,s);
 o.cx=Math.max(0,Math.min(999,o.cx|0));o.mo=Math.max(0,Math.min(1e6,o.mo|0));if(!o.it||typeof o.it!=='object')o.it={};if(!o.eq||typeof o.eq!=='object')o.eq={};if(!Array.isArray(o.ult))o.ult=[];
 for(const k of Object.keys(o.it))if(!ITEM.has(k))delete o.it[k];return o;})();
let INV=INVL;   // o que o jogo mostra agora: INVL (sem conta) ou o inventário da conta (montado em invDoServidor)
const saveInv=()=>{if(INV===INVL)store.set(INVK,INVL);};
if(TESTE){INVL.cx=99;INVL.bv=1;for(const it of ITENS)if(!(INVL.it[it.id]>0))INVL.it[it.id]=1;}   // modo teste: todos os itens liberados para testar
const temItem=id=>id==='k-padrao'||(INV.it[id]|0)>0;
const caixasPossiveis=()=>TESTE?99:(INV.cx|0)+Math.floor((INV.mo|0)/PRECO_CAIXA);
function addItem(id){INVL.it[id]=(INVL.it[id]|0)+1;INVL.ult.unshift(id);INVL.ult.length=Math.min(INVL.ult.length,30);saveInv();}
const equipado=it=>it.tipo==='faca'?(INV.eq.k||'k-padrao')===it.id:(it.p?INV.eq['w'+it.w]===it.id:!INV.eq['w'+it.w]);
/* põe nas armas o que está equipado (só refaz o que mudou) */
const EQA={};
function aplicarEquip(){for(let i=0;i<NGUN;i++){const id=INV.eq['w'+i],v=id&&temItem(id)?id:null;if(EQA['w'+i]!==v){EQA['w'+i]=v;applySkin(i,v);}}
 const k=INV.eq.k&&temItem(INV.eq.k)?INV.eq.k:'k-padrao';if(EQA.k!==k){EQA.k=k;setKnife(k);}}
const invMudou=()=>{aplicarEquip();if(typeof cxBadge==='function')cxBadge();if(typeof cxRefresh==='function')cxRefresh();};
/* inventário da conta: conta quantos de cada item e traduz o equipado (uid do item) para o id do item */
function invDoServidor(){const it={},eq={},uid={};
 for(const x of CONTA.itens){if(!ITEM.has(x.item))continue;it[x.item]=(it[x.item]|0)+1;uid[x.uid]=x.item;}
 for(const k in CONTA.equip){const id=uid[CONTA.equip[k]];if(id)eq[k]=id;}
 INV={v:2,cx:0,mo:CONTA.moedas,it,eq,ult:[],online:true};invMudou();}
function invLocal(){INV=INVL;invMudou();}
function equipar(it){if(!it||!temItem(it.id))return false;const slot=it.tipo==='faca'?'k':'w'+it.w,padrao=it.tipo==='faca'?it.id==='k-padrao':!it.p;
 if(padrao)delete INV.eq[slot];else INV.eq[slot]=it.id;
 if(INV.online){const x=padrao?null:CONTA.itens.find(y=>y.item===it.id&&!y.an)||CONTA.itens.find(y=>y.item===it.id);
  if(padrao)delete CONTA.equip[slot];else CONTA.equip[slot]=x.uid;
  rpcT('equipar',{p_slot:slot,p_uid:padrao?null:x.uid}).then(e=>{if(e&&typeof e==='object')CONTA.equip=e;}).catch(e=>toast(e.message));}
 else saveInv();
 aplicarEquip();if(typeof cxBadge==='function')cxBadge();return true;}
/* abre 1 ou 10 caixas: na conta o sorteio é feito no servidor; sem conta, aqui mesmo. Devolve a lista do que saiu.
   Item vai para o inventário; prêmio em moedas (tipo 'moeda') cai no saldo. O saldo só aparece na tela depois da roleta. */
async function pegarCaixas(n){n=n===10?10:1;
 if(TESTE){const L=[];for(let i=0;i<n;i++){const w=sortearItem();if(w.tipo!=='moeda')addItem(w.id);L.push(w);}return L;}
 if(INV.online){const j=await rpcT('abrir_caixas',{p_n:n}),L=[];
  for(const p of j.premios||[]){const w=ITEM.get(p.item);if(!w)throw new Error('Saiu um item que este jogo ainda não conhece: atualize a página (Ctrl+F5).');
   if(p.uid)CONTA.itens.unshift({uid:p.uid,item:p.item,an:false});L.push(w);}
  CONTA.moedas=INV.mo=j.moedas|0;return L;}
 if(caixasPossiveis()<n)throw new Error('Você precisa de '+n*PRECO_CAIXA+' moedas para abrir '+(n===1?'1 caixa.':n+' caixas de uma vez.'));
 const gr=Math.min(INVL.cx,n);INVL.cx-=gr;INVL.mo-=(n-gr)*PRECO_CAIXA;const L=[];
 for(let i=0;i<n;i++){const w=sortearItem();if(w.tipo==='moeda')INVL.mo+=w.v;else addItem(w.id);L.push(w);}saveInv();return L;}
/* depois da roleta: mostra o item novo no inventário (a conta só é remontada aqui, para não mexer em nada durante o giro) */
function caixaTerminou(){if(INV.online){invDoServidor();if(typeof contaUI==='function')contaUI();}else invMudou();}
aplicarEquip();
/* boas-vindas (só a primeira vez neste navegador): 50 moedas = 1 caixa. Conta nova ganha as 50 no servidor. */
if(TESTE)setTimeout(()=>toast('MODO TESTE: todos os itens liberados (menu → CAIXAS → INVENTÁRIO) e caixas infinitas. Nada disso vai para o inventário de verdade.'),2500);
else if(!INVL.bv){INVL.bv=1;INVL.mo+=PRECO_CAIXA;saveInv();setTimeout(()=>{if(!INV.online)toast('Você ganhou '+PRECO_CAIXA+' moedas de boas-vindas: dá 1 caixa! Abra em CAIXAS, no menu.');},3000);}
/* +10 moedas quando a partida termina e você está do lado vencedor */
function moedaGanha(n){if(typeof cxBadge==='function')cxBadge();toast('+'+n+' MOEDAS pela vitória! A caixa custa '+PRECO_CAIXA+' (menu → CAIXAS).');if(typeof cxGanhou==='function')cxGanhou();}
async function ganhouPartida(){
 if(TESTE){toast('Vitória! (modo teste: aqui não conta moedas)');return;}
 if(INV.online){try{const j=await rpcT('registrar_vitoria',{p_chave:String(HOST||'?')+'-'+RS.mt+'-'+CFG.m});CONTA.moedas=INV.mo=j.moedas|0;if(typeof contaUI==='function')contaUI();
   if(j.ganho)moedaGanha(j.ganho);else if(j.aviso)toast(j.aviso);}catch(e){toast('Vitória! Mas não deu para salvar as moedas: '+e.message);}return;}
 if(Date.now()-(INVL.lt||0)<15000)return;INVL.lt=Date.now();INVL.mo+=MOEDAS_VITORIA;saveInv();moedaGanha(MOEDAS_VITORIA);}
let cxFim=false;
setInterval(()=>{const fim=!!(me.joined&&RS.ph==='end'&&RS.mo);if(fim&&!cxFim&&RS.win){const ganhei=CFG.m==='d'?RS.win===myId():RS.win===pl.team;if(ganhei)ganhouPartida();}
 cxFim=fim;},300);
