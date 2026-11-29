/* Inventário: caixas, itens ganhos e o que está equipado (fica salvo neste navegador, em localStorage "vesper.inv").
   Arquivo: jogo/itens/inventario.js (a ordem de carregamento está em jogo/carregador.js)
   Ganha 1 CAIXA VESPER a cada partida vencida: equipes/rouba-bandeira = sua equipe venceu; mata-mata = você venceu. */
'use strict';
/* MODO TESTE: com ?teste no fim do link, as caixas são infinitas e tudo o que sair fica num inventário separado
   (localStorage "vesper.inv-teste"); abrindo o link normal, volta o inventário de verdade. */
const TESTE=/[?&]teste\b/i.test(location.search)||document.documentElement.dataset.teste==='1',INVK=TESTE?'inv-teste':'inv';
const INV=(()=>{const d={v:1,cx:0,it:{},eq:{},ult:[],bv:0,lt:0},s=store.get(INVK,null);if(!s||typeof s!=='object')return d;const o=Object.assign(d,s);
 o.cx=Math.max(0,Math.min(999,o.cx|0));if(!o.it||typeof o.it!=='object')o.it={};if(!o.eq||typeof o.eq!=='object')o.eq={};if(!Array.isArray(o.ult))o.ult=[];
 for(const k of Object.keys(o.it))if(!ITEM.has(k))delete o.it[k];return o;})();
const saveInv=()=>store.set(INVK,INV);
if(TESTE){INV.cx=99;INV.bv=1;}
const temItem=id=>id==='k-padrao'||(INV.it[id]|0)>0;
function addItem(id){INV.it[id]=(INV.it[id]|0)+1;INV.ult.unshift(id);INV.ult.length=Math.min(INV.ult.length,30);saveInv();}
const equipado=it=>it.tipo==='faca'?(INV.eq.k||'k-padrao')===it.id:(it.p?INV.eq['w'+it.w]===it.id:!INV.eq['w'+it.w]);
function equipar(it){if(!it||!temItem(it.id))return false;
 if(it.tipo==='faca'){INV.eq.k=it.id;setKnife(it.id);}
 else if(!it.p){delete INV.eq['w'+it.w];applySkin(it.w,null);}
 else{INV.eq['w'+it.w]=it.id;applySkin(it.w,it.id);}
 saveInv();if(typeof cxBadge==='function')cxBadge();return true;}
for(let i=0;i<NGUN;i++){const id=INV.eq['w'+i];if(id&&temItem(id))applySkin(i,id);}
if(INV.eq.k&&temItem(INV.eq.k))setKnife(INV.eq.k);
/* caixa de boas-vindas (só a primeira vez), para todo mundo conhecer a roleta */
if(TESTE)setTimeout(()=>toast('MODO TESTE: caixas infinitas. O que sair aqui não vai para o inventário de verdade.'),2500);
else if(!INV.bv){INV.bv=1;INV.cx++;saveInv();setTimeout(()=>toast('Você ganhou 1 CAIXA VESPER de boas-vindas! Abra em CAIXAS, no menu.'),3000);}
/* +1 caixa quando a partida termina e você está do lado vencedor */
let cxFim=false;
setInterval(()=>{const fim=!!(me.joined&&RS.ph==='end'&&RS.mo);if(fim&&!cxFim&&RS.win){const ganhei=CFG.m==='d'?RS.win===myId():RS.win===pl.team;
  if(ganhei&&Date.now()-(INV.lt||0)>15000){INV.cx++;INV.lt=Date.now();saveInv();if(typeof cxBadge==='function')cxBadge();toast('+1 CAIXA VESPER! Abra em CAIXAS, no menu (Esc).');if(typeof cxGanhou==='function')cxGanhou();}}
 cxFim=fim;},300);
