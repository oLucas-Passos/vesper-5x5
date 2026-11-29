/* MERCADO e TROCAS (só com conta): abas dentro da janela das caixas.
   Arquivo: jogo/itens/mercado/mercado.js (visual em estilos/telas/conta-e-mercado.css)
   - MERCADO: compre itens que os outros puseram à venda (por moedas) ou anuncie os seus pelo preço que quiser.
   - TROCAS: proponha uma troca a outro jogador (seus itens + moedas por itens dele + moedas). Ele aceita ou recusa.
   Tudo é conferido no servidor (servidor/banco-de-dados.sql): se o item já foi vendido ou faltar moeda, a operação não acontece. */
'use strict';
const MK={lista:[],busca:'',raro:'',ord:'novo',vista:'comprar',conf:0};
const TRQS={lista:[],novo:null};
const mkEl=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
const moedaEl=n=>mkEl('span','moeda',String(n));
function chipEl(it){const d=mkEl('div','mk-chip t-'+it.t);d.style.setProperty('--tc',RAR[it.t].cor);const im=mkEl('img');im.alt='';im.draggable=false;im.dataset.th=it.id;
 const u=THB.get(it.id);if(u)im.src=u;else thumbReq(it,true);d.append(im,mkEl('span','',(it.tipo==='faca'?'★ ':'')+nomeItem(it)));d.title=RAR[it.t].n;return d;}
function mkMsg(box,txt){box.replaceChildren(mkEl('p','mk-msg',txt));}
function precisaConta(box,txt){const d=mkEl('div','mk-vazio');d.append(mkEl('p','',txt));
 if(temServidor()){const b=mkEl('button','mk-bt','ENTRAR / CRIAR CONTA');b.type='button';b.onclick=()=>ctAbrir('in');d.append(b);}
 else d.append(mkEl('p','small','As contas ainda não foram ligadas neste jogo.'));box.replaceChildren(d);}
const quando=s=>{const m=Math.max(0,Math.round((Date.now()-new Date(s).getTime())/60000));return m<1?'agora':m<60?'há '+m+' min':m<1440?'há '+Math.round(m/60)+' h':'há '+Math.round(m/1440)+' d';};
/* botão que pede confirmação no segundo clique */
function btConfirma(txt,txt2,fn,cls){const b=mkEl('button','mk-bt'+(cls?' '+cls:''),txt);b.type='button';let arm=0;
 b.onclick=async()=>{if(b.disabled)return;if(Date.now()-arm>3000){arm=Date.now();b.textContent=txt2;b.classList.add('arm');setTimeout(()=>{if(Date.now()-arm>=2900){b.textContent=txt;b.classList.remove('arm');}},3000);return;}
  b.disabled=true;b.textContent='AGUARDE…';try{await fn();}catch(e){toast(e.message);tone(180,.18,.08,'sawtooth');b.disabled=false;b.textContent=txt;b.classList.remove('arm');arm=0;}};return b;}
/* depois de comprar/vender/trocar: busca moedas e itens de novo */
async function posAcao(){await contaAtualizar();cxBadge();}
/* ===================== MERCADO ===================== */
async function renderMercado(recarregar){const box=$('mk');box.dataset.on=CONTA.on?'1':'0';
 if(!CONTA.on){precisaConta(box,'O mercado é para quem tem conta: os itens e as moedas ficam guardados no servidor, e dá para comprar e vender com segurança.');return;}
 if(recarregar!==false){mkMsg(box,'Carregando o mercado…');try{MK.lista=await rpcT('ver_mercado')||[];}catch(e){mkMsg(box,e.message);return;}}
 const top=mkEl('div','mk-top'),mo=mkEl('div','mk-mo');mo.append(mkEl('small','','SUAS MOEDAS'),moedaEl(CONTA.moedas));
 const seg=mkEl('div','mk-seg');for(const[v,t]of[['comprar','À VENDA'],['vender','VENDER UM ITEM']]){const b=mkEl('button',MK.vista===v?'on':'',t);b.type='button';b.onclick=()=>{MK.vista=v;renderMercado(false);};seg.append(b);}
 const rf=mkEl('button','mk-bt ghost','↻');rf.type='button';rf.title='Atualizar';rf.onclick=()=>renderMercado();top.append(mo,seg,rf);
 const corpo=mkEl('div','mk-corpo');box.replaceChildren(top,corpo);
 if(MK.vista==='vender')mkVender(corpo);else mkComprar(corpo);}
function mkFiltros(corpo,onChange){const f=mkEl('div','mk-fil'),q=mkEl('input');q.type='search';q.placeholder='Procurar item ou vendedor';q.value=MK.busca;q.maxLength=40;
 const r=mkEl('select');r.append(new Option('Todas as raridades',''));for(const t of[...RORD].reverse())r.append(new Option(RAR[t].n.replace('★ ',''),t));r.value=MK.raro;
 const o=mkEl('select');for(const[v,t]of[['novo','Mais novos'],['barato','Mais baratos'],['caro','Mais caros'],['raro','Mais raros']])o.append(new Option(t,v));o.value=MK.ord;
 q.oninput=()=>{MK.busca=q.value;onChange();};r.onchange=()=>{MK.raro=r.value;onChange();};o.onchange=()=>{MK.ord=o.value;onChange();};f.append(q,r,o);corpo.append(f);}
function mkComprar(corpo){const grid=mkEl('div','mk-grid');
 const draw=()=>{grid.replaceChildren();const b=MK.busca.trim().toLowerCase();
  let L=MK.lista.map(a=>({a,it:ITEM.get(a.item)})).filter(x=>x.it&&(!MK.raro||x.it.t===MK.raro)&&(!b||nomeItem(x.it).toLowerCase().includes(b)||String(x.a.vendedor).toLowerCase().includes(b)));
  const R=t=>RORD.indexOf(t);L.sort(MK.ord==='barato'?(x,y)=>x.a.preco-y.a.preco:MK.ord==='caro'?(x,y)=>y.a.preco-x.a.preco:MK.ord==='raro'?(x,y)=>R(y.it.t)-R(x.it.t)||y.a.preco-x.a.preco:(x,y)=>new Date(y.a.criado)-new Date(x.a.criado));
  if(!L.length){grid.append(mkEl('p','mk-msg',MK.lista.length?'Nada com esse filtro.':'Ninguém está vendendo nada agora. Que tal ser o primeiro? (VENDER UM ITEM)'));return;}
  for(const{a,it}of L){const w=mkEl('div','mk-it'+(a.meu?' meu':''));w.append(cardEl(it));const ft=mkEl('div','mk-ft'),pr=mkEl('div','mk-pr');pr.append(moedaEl(a.preco),mkEl('small','',a.meu?'seu anúncio':'de '+a.vendedor));ft.append(pr);
   if(a.meu)ft.append(btConfirma('RETIRAR','CONFIRMAR?',async()=>{await rpcT('cancelar_anuncio',{p_id:a.id});toast('Anúncio retirado.');await posAcao();renderMercado();},'ghost'));
   else{const pode=CONTA.moedas>=a.preco,b=btConfirma('COMPRAR','PAGAR '+a.preco+'?',async()=>{await rpcT('comprar',{p_id:a.id});tone(1320,.12,.08,'triangle');toast('Comprou '+nomeItem(it)+'! Está no seu inventário.');await posAcao();renderMercado();});
    if(!pode){b.disabled=true;b.title='Moedas insuficientes';b.textContent='FALTAM '+(a.preco-CONTA.moedas);}ft.append(b);}
   w.append(ft);grid.append(w);}};
 mkFiltros(corpo,draw);corpo.append(grid);draw();}
function mkVender(corpo){const meus=CONTA.itens.map(x=>({x,it:ITEM.get(x.item)})).filter(o=>o.it),meusAn=MK.lista.filter(a=>a.meu),menor={};
 for(const a of MK.lista)if(!a.meu&&(menor[a.item]==null||a.preco<menor[a.item]))menor[a.item]=a.preco;
 corpo.append(mkEl('p','mk-dica','Escolha o preço e clique em VENDER. O item fica no mercado até alguém comprar (as moedas caem na sua conta) ou até você retirar. Se estiver equipado, ele sai do equipamento quando vender.'));
 const livres=meus.filter(o=>!o.x.an);
 if(!meus.length){corpo.append(mkEl('p','mk-msg','Você ainda não tem itens. Abra uma caixa ou compre no mercado.'));return;}
 const grid=mkEl('div','mk-grid');
 for(const{x,it}of livres){const w=mkEl('div','mk-it');const c=cardEl(it);if(Object.values(CONTA.equip).includes(x.uid)){const u=mkEl('u','cx-eq','EQUIPADA');c.append(u);}w.append(c);
  const ft=mkEl('div','mk-ft mk-sell'),inp=mkEl('input');inp.type='number';inp.min='1';inp.max='1000000';inp.step='1';inp.inputMode='numeric';inp.placeholder='preço';
  if(menor[x.item]!=null)inp.placeholder='menor: '+menor[x.item];
  const b=mkEl('button','mk-bt','VENDER');b.type='button';
  b.onclick=async()=>{const p=Math.floor(+inp.value);if(!(p>=1&&p<=1e6)){inp.focus();inp.classList.add('bad');setTimeout(()=>inp.classList.remove('bad'),600);return;}
   b.disabled=true;b.textContent='…';try{await rpcT('anunciar',{p_uid:x.uid,p_preco:p});tone(990,.1,.07,'triangle');toast(nomeItem(it)+' está à venda por '+p+' moedas.');await posAcao();renderMercado();}
   catch(e){toast(e.message);b.disabled=false;b.textContent='VENDER';}};
  inp.onkeydown=e=>{if(e.key==='Enter')b.click();};ft.append(inp,b);w.append(ft);grid.append(w);}
 if(livres.length)corpo.append(grid);else corpo.append(mkEl('p','mk-msg','Todos os seus itens já estão à venda.'));
 if(meusAn.length){corpo.append(mkEl('h4','mk-h','Seus anúncios'));const g2=mkEl('div','mk-grid');
  for(const a of meusAn){const it=ITEM.get(a.item);if(!it)continue;const w=mkEl('div','mk-it meu');w.append(cardEl(it));const ft=mkEl('div','mk-ft'),pr=mkEl('div','mk-pr');pr.append(moedaEl(a.preco),mkEl('small','',quando(a.criado)));
   ft.append(pr,btConfirma('RETIRAR','CONFIRMAR?',async()=>{await rpcT('cancelar_anuncio',{p_id:a.id});toast('Anúncio retirado.');await posAcao();renderMercado();},'ghost'));w.append(ft);g2.append(w);}
  corpo.append(g2);}}
/* ===================== TROCAS ===================== */
async function renderTrocas(recarregar){const box=$('trc');box.dataset.on=CONTA.on?'1':'0';
 if(!CONTA.on){precisaConta(box,'Trocas são para quem tem conta: você oferece itens e moedas a outro jogador, e ele aceita ou recusa.');return;}
 if(TRQS.novo){trNovo(box);return;}
 if(recarregar!==false){mkMsg(box,'Carregando suas trocas…');try{TRQS.lista=await rpcT('minhas_trocas')||[];}catch(e){mkMsg(box,e.message);return;}}
 const top=mkEl('div','mk-top'),mo=mkEl('div','mk-mo');mo.append(mkEl('small','','SUAS MOEDAS'),moedaEl(CONTA.moedas));
 const nv=mkEl('button','mk-bt','NOVA PROPOSTA');nv.type='button';nv.onclick=()=>{TRQS.novo={nome:'',deles:null,meus:new Set(),pede:new Set(),md:0,mp:0};renderTrocas(false);};
 const rf=mkEl('button','mk-bt ghost','↻');rf.type='button';rf.title='Atualizar';rf.onclick=()=>{renderTrocas();contaAtualizar();};top.append(mo,nv,rf);box.replaceChildren(top);
 const rec=TRQS.lista.filter(t=>t.estado==='aberta'&&!t.minha),env=TRQS.lista.filter(t=>t.estado==='aberta'&&t.minha),fim=TRQS.lista.filter(t=>t.estado!=='aberta');
 const sec=(titulo,L,vazio)=>{box.append(mkEl('h4','mk-h',titulo));if(!L.length){box.append(mkEl('p','mk-msg',vazio));return;}for(const t of L)box.append(trLinha(t));};
 sec('Recebidas',rec,'Nenhuma proposta esperando você.');sec('Enviadas',env,'Você não tem propostas esperando resposta.');if(fim.length)sec('Últimos 7 dias',fim,'');}
function trLado(titulo,itens,moedas){const s=mkEl('div','tr-lado');s.append(mkEl('h5','',titulo));const l=mkEl('div','tr-itens');
 for(const x of itens){const it=ITEM.get(x.item);if(it)l.append(chipEl(it));}if(moedas>0){const m=mkEl('div','tr-mo');m.append(mkEl('span','','+'),moedaEl(moedas));l.append(m);}
 if(!l.children.length)l.append(mkEl('em','','nada'));s.append(l);return s;}
function trLinha(t){const r=mkEl('div','tr-row est-'+t.estado),outro=t.minha?t.para:t.de,h=mkEl('div','tr-hd'),q=mkEl('span');
 q.append(t.minha?'Para ':'De ',mkEl('b','',outro),' · '+quando(t.criado));h.append(q);
 const EST={aberta:t.minha?'esperando resposta':'esperando você',aceita:'aceita',recusada:'recusada',cancelada:'cancelada',falhou:'não deu certo'};h.append(mkEl('em','tr-est',EST[t.estado]||t.estado));r.append(h);
 const dou=t.minha?[t.itens_de,t.moedas_de]:[t.itens_para,t.moedas_para],recebo=t.minha?[t.itens_para,t.moedas_para]:[t.itens_de,t.moedas_de];
 const c=mkEl('div','tr-cols');c.append(trLado('VOCÊ DÁ',dou[0],dou[1]),mkEl('i','tr-seta','⇄'),trLado('VOCÊ RECEBE',recebo[0],recebo[1]));r.append(c);
 if(t.estado==='aberta'){const a=mkEl('div','tr-act');
  if(t.minha)a.append(btConfirma('CANCELAR','CONFIRMAR?',async()=>{await rpcT('cancelar_troca',{p_id:t.id});toast('Proposta cancelada.');renderTrocas();},'ghost'));
  else{a.append(btConfirma('ACEITAR','CONFIRMAR TROCA?',async()=>{const j=await rpcT('responder_troca',{p_id:t.id,p_aceitar:true});if(j&&j.perfil)aplicarPerfil(j.perfil);
     tone(1320,.12,.08,'triangle');toast('Troca feita com '+outro+'!');renderTrocas();}),
    btConfirma('RECUSAR','CONFIRMAR?',async()=>{await rpcT('responder_troca',{p_id:t.id,p_aceitar:false});toast('Proposta recusada.');await posAcao();renderTrocas();},'ghost'));}
  r.append(a);}
 return r;}
/* montar uma proposta nova */
function trNovo(box){const N=TRQS.novo;box.replaceChildren();const top=mkEl('div','mk-top');top.append(mkEl('b','mk-tt','NOVA PROPOSTA DE TROCA'));
 const volta=mkEl('button','mk-bt ghost','VOLTAR');volta.type='button';volta.onclick=()=>{TRQS.novo=null;renderTrocas();};top.append(volta);box.append(top);
 const bus=mkEl('div','tr-busca'),inp=mkEl('input');inp.placeholder='Nome do jogador (como aparece no jogo)';inp.maxLength=14;inp.value=N.nome;inp.setAttribute('list','trSug');inp.autocomplete='off';
 const dl=mkEl('datalist');dl.id='trSug';const ver=mkEl('button','mk-bt','VER ITENS DELE');ver.type='button';const err=mkEl('p','mk-err');err.setAttribute('aria-live','polite');
 let tm=0;inp.oninput=()=>{N.nome=inp.value;clearTimeout(tm);const q=inp.value.trim();if(q.length<2)return;tm=setTimeout(async()=>{try{const L=await rpcT('jogadores',{p_busca:q});dl.replaceChildren(...(L||[]).map(n=>new Option(n)));}catch(e){}},300);};
 const carregar=async()=>{const q=inp.value.trim();if(!q){inp.focus();return;}ver.disabled=true;setText(err,'');
  try{const j=await rpcT('inventario_de',{p_nome:q});N.nome=j.nome;N.deles=j.itens||[];N.pede=new Set();trNovo(box);}catch(e){setText(err,e.message);}finally{ver.disabled=false;}};
 ver.onclick=carregar;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();carregar();}};bus.append(inp,dl,ver);box.append(bus,err);
 if(!N.deles){box.append(mkEl('p','mk-dica','Digite o nome de quem você quer trocar e clique em VER ITENS DELE. Depois marque o que você dá e o que você pede (dá para juntar moedas dos dois lados).'));if(!N.nome)setTimeout(()=>inp.focus(),30);return;}
 const cols=mkEl('div','tr-novo');
 const lado=(titulo,lista,sel,campo,meu)=>{const s=mkEl('section','tr-pk');s.append(mkEl('h5','',titulo));const g=mkEl('div','tr-pick');
  if(!lista.length)g.append(mkEl('em','',meu?'Você não tem itens.':N.nome+' não tem itens.'));
  for(const x of lista){const it=ITEM.get(x.item);if(!it)continue;const c=chipEl(it);c.tabIndex=0;c.setAttribute('role','checkbox');
   const upd=()=>{c.classList.toggle('on',sel.has(x.uid));c.setAttribute('aria-checked',sel.has(x.uid)?'true':'false');};
   if(x.an){c.classList.add('off');c.title='À venda no mercado: tire do mercado para poder trocar';}
   else{const tg=()=>{if(sel.has(x.uid))sel.delete(x.uid);else if(sel.size<12)sel.add(x.uid);else toast('No máximo 12 itens de cada lado.');upd();};c.onclick=tg;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg();}};}
   upd();g.append(c);}
  s.append(g);const lb=mkEl('label','tr-mo'),mi=mkEl('input');mi.type='number';mi.min='0';mi.max='1000000';mi.step='1';mi.inputMode='numeric';mi.value=N[campo]||'';mi.placeholder='0';
  mi.oninput=()=>{N[campo]=Math.max(0,Math.floor(+mi.value)||0);};lb.append('+ moedas ',mi);if(meu)lb.append(mkEl('small','',' (você tem '+CONTA.moedas+')'));s.append(lb);return s;};
 cols.append(lado('VOCÊ DÁ',CONTA.itens,N.meus,'md',true),lado('VOCÊ PEDE · itens de '+N.nome,N.deles,N.pede,'mp',false));box.append(cols);
 const act=mkEl('div','tr-act'),env=mkEl('button','mk-bt','ENVIAR PROPOSTA');env.type='button';
 env.onclick=async()=>{setText(err,'');if(!N.meus.size&&!N.pede.size){setText(err,'Marque pelo menos um item (seu ou dele).');return;}if(N.md>CONTA.moedas){setText(err,'Você não tem essas moedas.');return;}
  env.disabled=true;env.textContent='ENVIANDO…';
  try{await rpcT('propor_troca',{p_nome:N.nome,p_meus:[...N.meus],p_deles:[...N.pede],p_md:N.md|0,p_mp:N.mp|0});toast('Proposta enviada para '+N.nome+'!');TRQS.novo=null;renderTrocas();}
  catch(e){setText(err,e.message);env.disabled=false;env.textContent='ENVIAR PROPOSTA';}};
 act.append(env);box.append(act);}
