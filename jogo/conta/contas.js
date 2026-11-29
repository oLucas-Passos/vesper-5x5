/* Contas: ID de login + senha, no servidor do jogo (jogo/conta/servidor.js + servidor/banco-de-dados.sql).
   Arquivo: jogo/conta/contas.js (a ordem de carregamento está em jogo/carregador.js)
   - O ID de login é secreto (só serve para entrar). Os outros veem o NOME NO JOGO, que tem que ser diferente do ID.
   - "Manter conectado": o servidor devolve um código de sessão que fica salvo neste navegador (como um cookie);
     da próxima vez o jogo entra sozinho, sem pedir ID e senha. A sessão dura 90 dias e renova quando você joga.
   - Sem servidor configurado (ou sem entrar), o jogo funciona como antes: inventário só neste navegador. */
'use strict';
/* MODO TESTE: com ?teste no fim do link, as caixas são infinitas e tudo o que sair fica num inventário separado
   (localStorage "vesper.inv-teste"), sem conta e sem mercado. */
const TESTE=/[?&]teste\b/i.test(location.search)||document.documentElement.dataset.teste==='1';
const temServidor=()=>!TESTE&&!!(SERVIDOR.url&&SERVIDOR.chave);
const CONTA={on:false,t:'',nome:'',login:'',moedas:0,itens:[],equip:{},trocas:0,vit:0,busy:false};
/* sessão salva: localStorage ("manter conectado") ou só até fechar o navegador (sessionStorage) */
const SESS={get(){try{return localStorage.getItem('vesper.sessao')||sessionStorage.getItem('vesper.sessao')||'';}catch(e){return '';}},
 set(t,lembrar){try{localStorage.removeItem('vesper.sessao');sessionStorage.removeItem('vesper.sessao');if(t)(lembrar?localStorage:sessionStorage).setItem('vesper.sessao',t);}catch(e){}}};
/* chamada a uma função do servidor (POST /rest/v1/rpc/nome). Erro vira Error com a mensagem em português. */
async function rpc(fn,args){if(!temServidor())throw new Error('O servidor de contas ainda não foi configurado.');
 const k=SERVIDOR.chave,h={'Content-Type':'application/json',apikey:k};if(/^eyJ/.test(k))h.Authorization='Bearer '+k;
 let r;try{r=await fetch(SERVIDOR.url.replace(/\/+$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(args||{})});}
 catch(e){const er=new Error('Sem conexão com o servidor de contas.');er.rede=true;throw er;}
 const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null;}catch(e){}
 if(!r.ok){if(j&&j.hint==='sessao')contaSaiu('Sua sessão expirou. Entre de novo.');throw new Error(j&&j.message||'Erro no servidor ('+r.status+').');}
 if(j&&typeof j==='object'&&!Array.isArray(j)&&j.erro)throw new Error(j.erro);return j;}
/* chamada já com o código da sessão */
const rpcT=(fn,args)=>rpc(fn,Object.assign({p_t:CONTA.t},args||{}));
function aplicarPerfil(p){if(!p)return;const era=CONTA.on;CONTA.on=true;CONTA.nome=p.nome;CONTA.login=p.login||CONTA.login;CONTA.moedas=p.moedas|0;
 CONTA.itens=Array.isArray(p.itens)?p.itens:[];CONTA.equip=p.equip&&typeof p.equip==='object'?p.equip:{};CONTA.trocas=p.trocas|0;CONTA.vit=p.vitorias|0;
 me.name=CONTA.nome;const nk=$('nick');nk.value=CONTA.nome;nk.disabled=true;nk.title='Nome da sua conta';if(!era&&typeof lobbyPres==='function')lobbyPres();
 if(typeof invDoServidor==='function')invDoServidor();contaUI();}
function contaSaiu(msg){if(!CONTA.on&&!CONTA.t)return;const t=CONTA.t;CONTA.on=false;CONTA.t='';CONTA.itens=[];CONTA.equip={};CONTA.trocas=0;SESS.set('');
 const nk=$('nick');nk.disabled=false;nk.title='';me.name=clean(store.get('nick',''),14)||me.name;nk.value=me.name;if(typeof lobbyPres==='function')lobbyPres();
 if(typeof invLocal==='function')invLocal();contaUI();if(msg)toast(msg);return t;}
async function sairDaConta(){const t=contaSaiu();if(t)try{await rpc('sair',{p_t:t});}catch(e){}toast('Você saiu da conta.');}
/* atualiza do servidor (moedas, itens, trocas pendentes) */
async function contaAtualizar(){if(!CONTA.on||CONTA.busy)return false;try{aplicarPerfil(await rpcT('meu_perfil'));return true;}catch(e){return false;}}
/* ---------- barra da conta (no cartão inicial) ---------- */
function contaUI(){const tx=$('accTxt'),bt=$('accBtn');if(!tx)return;tx.replaceChildren();
 if(TESTE){tx.textContent='Modo teste: sem conta, caixas infinitas.';bt.hidden=true;return;}
 if(!temServidor()){tx.textContent='Contas ainda não ligadas: inventário só neste navegador.';bt.hidden=true;return;}
 bt.hidden=false;
 if(CONTA.on){const b=document.createElement('b');b.textContent=CONTA.nome;const m=document.createElement('span');m.className='moeda';m.textContent=String(CONTA.moedas);tx.append(b,m);
  if(CONTA.trocas){const tr=document.createElement('em');tr.textContent=CONTA.trocas+(CONTA.trocas===1?' proposta de troca':' propostas de troca');tx.append(tr);}
  bt.textContent='SAIR';bt.className='mini ghost';}
 else{tx.textContent='Sem conta: inventário só neste navegador, sem mercado.';bt.textContent='ENTRAR / CRIAR CONTA';bt.className='mini';}
 if(typeof cxBadge==='function')cxBadge();}
/* ---------- janela de login ---------- */
let ctModo='in';
function ctAbrir(modo){if(!temServidor())return;ctModo=modo||'in';$('ct').hidden=false;ctModoUI();setText($('ctErr'),'');setTimeout(()=>$('ctId').focus(),30);}
function ctFechar(){$('ct').hidden=true;}
function ctModoUI(){const up=ctModo==='up';for(const b of document.querySelectorAll('.ct-tabs button'))b.classList.toggle('on',b.dataset.ct===ctModo);
 $('ctNmL').hidden=!up;$('ctPw2L').hidden=!up;$('ctNm').required=up;$('ctPw2').required=up;$('ctPw').autocomplete=up?'new-password':'current-password';
 setText($('ctGo'),up?'CRIAR CONTA':'ENTRAR');setText($('ctErr'),'');}
async function ctEnviar(e){e.preventDefault();if(CONTA.busy)return;const id=$('ctId').value.trim(),pw=$('ctPw').value,err=$('ctErr'),go=$('ctGo');
 let args,fn;
 if(ctModo==='up'){const nm=$('ctNm').value.trim().replace(/\s+/g,' ');
  if(!/^[a-z0-9_.-]{3,20}$/i.test(id)){setText(err,'O ID de login precisa ter de 3 a 20 caracteres: letras sem acento, números, ponto, hífen ou _.');return;}
  if(nm.length<3||nm.length>14){setText(err,'O nome no jogo precisa ter de 3 a 14 caracteres.');return;}
  if(nm.toLowerCase()===id.toLowerCase()){setText(err,'O nome no jogo tem que ser diferente do ID de login (o ID fica em segredo).');return;}
  if(pw.length<6){setText(err,'A senha precisa ter pelo menos 6 caracteres.');return;}
  if(pw!==$('ctPw2').value){setText(err,'As duas senhas estão diferentes.');return;}
  fn='criar_conta';args={p_login:id,p_nome:nm,p_senha:pw};}
 else{if(!id||!pw){setText(err,'Preencha o ID de login e a senha.');return;}fn='entrar';args={p_login:id,p_senha:pw};}
 CONTA.busy=true;go.disabled=true;setText(go,'AGUARDE…');setText(err,'');
 try{const j=await rpc(fn,args);CONTA.t=j.t;SESS.set(j.t,$('ctLb').checked);CONTA.busy=false;aplicarPerfil(j.perfil);ctFechar();$('ctPw').value=$('ctPw2').value='';
  toast(fn==='criar_conta'?'Conta criada! Você ganhou 50 moedas (1 caixa) de boas-vindas.':'Bem-vindo de volta, '+CONTA.nome+'!');}
 catch(x){setText(err,x.message);}
 finally{CONTA.busy=false;go.disabled=false;setText(go,ctModo==='up'?'CRIAR CONTA':'ENTRAR');}}
$('accBtn').addEventListener('click',()=>{if(CONTA.on)sairDaConta();else ctAbrir('in');});
for(const b of document.querySelectorAll('.ct-tabs button'))b.addEventListener('click',()=>{ctModo=b.dataset.ct;ctModoUI();$('ctId').focus();});
$('ctF').addEventListener('submit',ctEnviar);$('ctX').addEventListener('click',ctFechar);
addEventListener('keydown',e=>{if($('ct').hidden||e.code!=='Escape')return;e.preventDefault();e.stopPropagation();ctFechar();},true);
/* ao abrir o jogo: entra sozinho com a sessão salva */
(async()=>{contaUI();if(!temServidor())return;const t=SESS.get();if(!t)return;CONTA.t=t;
 try{aplicarPerfil(await rpc('meu_perfil',{p_t:t}));}
 catch(e){if(e.rede){CONTA.t='';toast('Sem conexão com o servidor de contas: jogando sem conta por enquanto.');}else contaSaiu();}})();
/* de tempo em tempo (fora da partida): moedas de vendas, propostas de troca novas */
setInterval(()=>{if(CONTA.on&&!(me.joined&&RS.ph==='live'))contaAtualizar();},60000);
