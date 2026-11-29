/* CAIXA VESPER: roleta horizontal, revelação do item, inventário e lista de chances
   Arquivo: jogo/itens/roleta/roleta.js (a ordem de carregamento está em jogo/carregador.js)
   O item é sorteado ANTES de a roleta girar (sorteio seguro do navegador, chances em jogo/itens/catalogo.js) e já vai
   para o inventário; a roleta só mostra o resultado parando em cima dele. As imagens dos itens são renderizadas aqui mesmo. */
'use strict';
const CXS={open:false,spin:false,tab:'abrir',rv:null,raf:0,thQ:[],thBusy:false,last:null};
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- prévia 3D: renderizador só da caixa, com luz de estúdio (reflexo bonito no metal) ---------- */
const PRV={r:null,sc:null,cam:null,mode:'',fail:false};
function prv(){if(PRV.r||PRV.fail)return PRV;
 try{const r=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.setPixelRatio(1);r.setClearColor(0,0);
  const sc=new THREE.Scene(),es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(10,10,10),new THREE.MeshBasicMaterial({color:0x1c1e22,side:THREE.BackSide})));
  const sb=(w,h,x,y,z,k,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c||0xffffff).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m);};
  sb(6,2.2,0,4.6,0,4);sb(2,5,-4.6,.5,1.5,2.2,0xffe2c4);sb(2,5,4.6,.8,-1.5,2.6,0xc8dcff);sb(5,1.2,0,-1,4.6,1.3);sb(1.2,1.2,2,2,4.6,3);
  const pm=new THREE.PMREMGenerator(r);sc.environment=pm.fromScene(es,.02).texture;pm.dispose();
  const k=new THREE.DirectionalLight(0xfff1e0,1.5);k.position.set(1.2,2.4,2.2);const rim=new THREE.DirectionalLight(0xa8c4ff,1.1);rim.position.set(-2,1.2,-2.4);
  sc.add(k,rim,new THREE.HemisphereLight(0xc9d6ff,0x2a2420,.35));Object.assign(PRV,{r,sc,cam:new THREE.PerspectiveCamera(22,1.6,.01,10)});}
 catch(e){console.warn('CAIXA: sem prévia 3D',e);PRV.fail=true;}return PRV;}
const GLASS3=new THREE.MeshStandardMaterial({color:0x1d2a33,metalness:.9,roughness:.05,envMapIntensity:2});
/* cópia visual de uma arma, já com a skin do item (sem mexer na arma do jogo) */
function cloneVis(o,it){let c;
 if(o.isMesh){let m=o.userData.def||o.userData.m0||o.material;if(m===lensMat)m=GLASS3;const r=o.userData.role;
  if(it&&it.p&&r&&PAINT.has(r)&&!(!METAL.has(r)&&it.so==='metal'))m=skinMatFor(it,it.w,!METAL.has(r),r==='gun2');c=new THREE.Mesh(o.geometry,m);c.renderOrder=o.renderOrder;}
 else c=new THREE.Group();
 c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);c.visible=o.visible;for(const ch of o.children)c.add(cloneVis(ch,it));return c;}
const QSTR=basis(V(0,0,1),V(1,0,0),V(0,1,0));   // faca deitada: lâmina para a direita, fio para baixo, face para a câmera
function prvHolder(it){const h=new THREE.Group(),inner=new THREE.Group(),knife=it.tipo==='faca';h.add(inner);
 if(knife){const K=buildKnifeModel(it),hold=new THREE.Group();K.g.userData.grp=K.grp;K.g.quaternion.copy(QSTR);hold.add(K.g);hold.rotation.z=K.grip.mode==='claw'?Math.PI-.45:.3;inner.add(hold);}
 else{const c=cloneVis(WEAP[it.w].g,it);c.visible=true;c.rotation.y=Math.PI/2;inner.add(c);}
 inner.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(inner),s=b.getSize(new THREE.Vector3());inner.position.sub(b.getCenter(new THREE.Vector3()));
 h.userData={s,rad:s.length()/2,knife,grp:knife?h.children[0].children[0].children[0].userData.grp:null};return h;}
function fitCam(h,asp,fill,sph){const C=PRV.cam,s=h.userData.s,f=Math.tan(C.fov*Math.PI/360);C.aspect=asp;
 const H=(sph?h.userData.rad*2:Math.max(s.y,s.x/asp))*fill,d=H/2/f+(sph?h.userData.rad:s.z/2);C.position.set(0,0,d);C.near=Math.max(.005,d-1.5);C.far=d+1.5;C.lookAt(0,0,0);C.updateProjectionMatrix();}
/* ---------- miniaturas (geradas aos poucos, 1 quadro por vez, sem travar) ---------- */
const THB=new Map(),TW=360,TH=225;
function thumbNow(it){if(THB.has(it.id))return THB.get(it.id);const P=prv();let url='';
 if(!P.fail){if(P.mode!=='t'){P.r.setSize(TW,TH,false);P.mode='t';}const h=prvHolder(it);h.rotation.set(.1,h.userData.knife?0:-.18,0);P.sc.add(h);fitCam(h,TW/TH,1.1,false);P.r.render(P.sc,P.cam);P.sc.remove(h);
  const c=document.createElement('canvas');c.width=TW;c.height=TH;c.getContext('2d').drawImage(P.r.domElement,0,0);try{url=c.toDataURL('image/webp',.9);}catch(e){}}
 THB.set(it.id,url);if(url)for(const im of document.querySelectorAll('img[data-th="'+it.id+'"]'))im.src=url;return url;}
function thumbReq(it,front){if(!it||THB.has(it.id)||CXS.thQ.includes(it))return;if(front)CXS.thQ.unshift(it);else CXS.thQ.push(it);if(!CXS.thBusy){CXS.thBusy=true;requestAnimationFrame(thumbStep);}}
function thumbStep(){if(CXS.rv||CXS.spin){requestAnimationFrame(thumbStep);return;}const t0=performance.now();
 while(CXS.thQ.length&&performance.now()-t0<12){const it=CXS.thQ.shift();try{thumbNow(it);}catch(e){console.error(e);THB.set(it.id,'');}}
 if(CXS.thQ.length)requestAnimationFrame(thumbStep);else CXS.thBusy=false;}
/* ---------- cartas ---------- */
function cardEl(it,cls){const d=document.createElement('div');d.className='cx-card t-'+it.t+(cls?' '+cls:'');d.style.setProperty('--tc',RAR[it.t].cor);
 d.innerHTML='<div class="cx-ci"><img alt="" draggable="false"></div><div class="cx-cn"><small></small><b></b></div><i class="cx-cb"></i>';
 const im=d.querySelector('img');im.dataset.th=it.id;const u=THB.get(it.id);if(u)im.src=u;else thumbReq(it);
 d.querySelector('small').textContent=it.tipo==='faca'?'★ '+it.n:it.n;d.querySelector('b').textContent=it.s;return d;}
const PADW=[];
const padraoArma=w=>PADW[w]||(PADW[w]={id:'w'+w+'-padrao',tipo:'skin',w,n:NOME_ARMA[w],s:'Padrão',t:'c',p:null});
/* ---------- abrir / fechar / abas ---------- */
function cxBadge(){const n=caixasPossiveis(),mo=INV.mo|0;setText($('cxBadge'),TESTE?'∞':String(n));$('cxBtn').classList.toggle('tem',n>0);
 setText($('cxN'),TESTE?'MODO TESTE · caixas infinitas':(INV.cx?INV.cx+(INV.cx===1?' caixa grátis · ':' caixas grátis · '):'')+mo+(mo===1?' moeda':' moedas')+' · caixa: '+PRECO_CAIXA);
 const tb=document.querySelector('.cx-tabs [data-tab="tr"]');if(tb)tb.dataset.n=CONTA.on&&CONTA.trocas?String(CONTA.trocas):'';
 if(!CXS.spin&&!CXS.prep){setText($('cxGo'),TESTE?'ABRIR CAIXA':n<=0?'FALTAM '+(PRECO_CAIXA-mo)+' MOEDAS':INV.cx>0?'ABRIR CAIXA (GRÁTIS)':'ABRIR CAIXA · '+PRECO_CAIXA+' MOEDAS');
  setText($('cxHint'),TESTE?'Modo teste: abra quantas quiser. Para o jogo de verdade, tire o ?teste do link.':'Cada partida vencida dá '+MOEDAS_VITORIA+' moedas.'+(INV.online?' Venda e troque itens nas abas MERCADO e TROCAS.':temServidor()?' Entre numa conta para vender e trocar itens.':''));}}
/* algo mudou no inventário (login, compra, venda, troca): redesenha a aba aberta */
function cxRefresh(){if(!CXS.open||CXS.spin||CXS.prep)return;if(CXS.tab==='inv'&&$('cxWin').hidden)renderInv();
 if(CXS.tab==='mk'&&$('mk').dataset.on!==(CONTA.on?'1':'0'))renderMercado();if(CXS.tab==='tr'&&$('trc').dataset.on!==(CONTA.on?'1':'0'))renderTrocas();}
function cxGanhou(){$('cxBtn').classList.add('novo');setTimeout(()=>$('cxBtn').classList.remove('novo'),6000);}
function cxAbrir(tab){audioInit();$('cx').hidden=false;CXS.open=true;cxBadge();cxTab(tab||'abrir');if(!$('cxTrack').children.length)cxVitrine();for(const it of ITENS)thumbReq(it);}
function cxFechar(){if(CXS.spin)return;revStop();$('cx').hidden=true;CXS.open=false;}
function cxTab(t){if(CXS.spin)return;CXS.tab=t;for(const b of document.querySelectorAll('.cx-tabs button'))b.classList.toggle('on',b.dataset.tab===t);
 for(const k of['abrir','inv','mk','tr','ch'])$('cxP-'+k).hidden=k!==t;if(t==='inv')renderInv();if(t==='ch')renderCh();if(t==='abrir')renderOdds();if(t==='mk')renderMercado();if(t==='tr')renderTrocas();}
/* vitrine parada antes de girar, com o Mítico bem no meio */
function cxVitrine(){const tr=$('cxTrack'),L=[];for(let i=0;i<15;i++)L.push(sortearItem(Math.random()*100));L[7]=ITENS.find(i=>i.t==='m');L[4]=ITENS.filter(i=>i.t==='f')[Math.floor(Math.random()*9)];
 tr.replaceChildren(...L.map(it=>cardEl(it)));const c=tr.children[7];tr.style.transform='translate3d('+($('cxReel').clientWidth/2-c.offsetLeft-c.offsetWidth/2)+'px,0,0)';}
function renderOdds(){const box=$('cxOdds');if(box.children.length)return;for(const t of RORD){const s=document.createElement('span');s.className='t-'+t;s.style.setProperty('--tc',RAR[t].cor);s.innerHTML='<i></i><em></em><b></b>';
 s.querySelector('em').textContent=RAR[t].n.replace('★ ','');s.querySelector('b').textContent=pct(CHANCE_DA_RARIDADE[t]);box.append(s);}}
/* ---------- girar ---------- */
const NCARD=64;
const tick=()=>{tone(1650+Math.random()*450,.03,.055,'square');nz(5200,.02,.04,'highpass');};
async function abrirCaixa(){if(CXS.spin||CXS.prep)return;const go=$('cxGo');
 const nope=()=>{go.classList.remove('nope');void go.offsetWidth;go.classList.add('nope');tone(180,.18,.08,'sawtooth');};
 if(caixasPossiveis()<=0){nope();return;}
 audioInit();revStop();CXS.prep=true;go.disabled=true;setText(go,'SORTEANDO…');let win;
 try{win=await pegarCaixa();}catch(e){CXS.prep=false;go.disabled=false;cxBadge();setText($('cxHint'),e.message);nope();return;}   // na conta, o sorteio é feito no servidor
 CXS.last=win;
 const WI=50+Math.floor(Math.random()*7),L=[];for(let i=0;i<NCARD;i++)L.push(sortearItem(Math.random()*100));L[WI]=win;
 if(win.t!=='f'&&win.t!=='m'&&Math.random()<.6){const kn=ITENS.filter(x=>x.t==='f');L[WI+(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*3))]=kn[Math.floor(Math.random()*kn.length)];}
 const falta=[...new Set(L)].filter(it=>!THB.has(it.id));if(falta.length){setText(go,'PREPARANDO…');for(const it of falta){try{thumbNow(it);}catch(e){THB.set(it.id,'');}await new Promise(r=>setTimeout(r,0));}}CXS.prep=false;
 const tr=$('cxTrack');tr.replaceChildren(...L.map(it=>cardEl(it)));tr.style.transform='translate3d(0,0,0)';
 const cs=tr.children,c0=cs[0].offsetLeft,step=cs[1].offsetLeft-c0,cw=cs[0].offsetWidth,mid=$('cxReel').clientWidth/2,end=mid-(cs[WI].offsetLeft+cw*(.1+Math.random()*.8));
 CXS.spin=true;$('cx').classList.add('spin');go.disabled=true;setText(go,'BOA SORTE…');setText($('cxHint'),'');nz(700,.5,.08,'bandpass');
 const T=6500,t0=performance.now();let li=-1;   // ~6,5 s freando devagar: no fim ainda passa carta por carta
 (function f(){const t=Math.min(1,(performance.now()-t0)/T),x=end*(1-Math.pow(1-t,2.3));tr.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
  const i=Math.floor((mid-x-c0)/step);if(i!==li){li=i;tick();}if(t<1)requestAnimationFrame(f);else fimGiro(cs[WI],win);})();}
function fimGiro(card,it){card.classList.add('won');tone(it.t==='f'||it.t==='m'?1320:990,.2,.09,'triangle');
 setTimeout(()=>{CXS.spin=false;$('cx').classList.remove('spin');$('cxGo').disabled=false;caixaTerminou();cxBadge();mostrarItem(it);},750);}
/* ---------- revelação ---------- */
function mostrarItem(it){const W=$('cxWin');W.className='cx-win t-'+it.t;W.style.setProperty('--tc',RAR[it.t].cor);W.hidden=false;
 setText($('cxWt'),RAR[it.t].n.toUpperCase());const h=$('cxWn');h.textContent='';const sp=document.createElement('span');sp.textContent=(it.tipo==='faca'?'★ ':'')+it.n+' | ';h.append(sp,it.s);
 setText($('cxWs'),'Chance de sair: '+pct(it.ch)+' · você tem '+(INV.it[it.id]|0));
 const eq=$('cxEq'),ja=equipado(it);eq.disabled=ja;eq.textContent=ja?'EQUIPADO ✓':'EQUIPAR';$('cxMore').hidden=caixasPossiveis()<=0;setText($('cxMore'),TESTE?'ABRIR OUTRA':INV.cx>0?'ABRIR OUTRA (GRÁTIS)':'ABRIR OUTRA · '+PRECO_CAIXA+' MOEDAS');
 revStart(it);if(it.t==='l'||it.t==='f'||it.t==='m')confete(RAR[it.t].cor,it.t==='m'?280:it.t==='f'?200:120);fanfarra(it.t);}
function revStart(it){const P=prv();if(P.fail)return;const cvs=$('cxPrev');P.r.setSize(cvs.width,cvs.height,false);P.mode='r';
 const h=prvHolder(it);P.sc.add(h);fitCam(h,cvs.width/cvs.height,h.userData.knife?.92:1.14,h.userData.knife);CXS.rv={h,t0:performance.now()/1000,ctx:cvs.getContext('2d'),knife:h.userData.knife};cancelAnimationFrame(CXS.raf);revLoop();}
function revLoop(){const R=CXS.rv;if(!R)return;CXS.raf=requestAnimationFrame(revLoop);const t=performance.now()/1000-R.t0;
 R.h.rotation.y=R.knife?t*.75:-.18+Math.sin(t*.7)*.5;const G=R.h.userData.grp;if(G&&G.bl){const f=t%4.5,a=f>1.2&&f<3.2?4*Math.PI*ease((f-1.2)/2):0;G.bl.rotation.x=a;G.hB.rotation.x=-a+.9*Math.sin(a);}R.h.rotation.x=.1+Math.sin(t*1.1)*.03;R.h.position.y=Math.sin(t*1.5)*.003;
 PRV.r.render(PRV.sc,PRV.cam);R.ctx.clearRect(0,0,R.ctx.canvas.width,R.ctx.canvas.height);R.ctx.drawImage(PRV.r.domElement,0,0);}
function revStop(){if(CXS.rv){PRV.sc.remove(CXS.rv.h);CXS.rv=null;}cancelAnimationFrame(CXS.raf);$('cxWin').hidden=true;if(CXS.tab==='inv'&&CXS.open)renderInv();}
function fanfarra(t){const s={c:[880],i:[660,990],r:[587,880,1175],e:[587,740,880,1175],l:[523,659,784,1047],f:[523,659,784,1047,1319],m:[392,523,659,784,1047,1319,1568]}[t]||[880];
 s.forEach((f,i)=>setTimeout(()=>{tone(f,.35,.07,'triangle');tone(f*2,.2,.025,'sine');},i*85));if(t==='f'||t==='m')setTimeout(()=>nz(7000,.9,.05,'highpass'),s.length*85);}
function confete(cor,n){const c=$('cxFx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=[cor,'#ffffff','#ffd56a',cor],P=[];
 for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*1.7,v=6+Math.random()*10;P.push({x:c.width/2+(Math.random()-.5)*140,y:c.height*.42,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,w:5+Math.random()*6,h:8+Math.random()*8,c:cols[i%4]});}
 const t0=performance.now();(function f(){const t=(performance.now()-t0)/1000;g.clearRect(0,0,c.width,c.height);
  for(const p of P){p.vy+=.25;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=Math.max(0,1-t/3.4);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2)));g.restore();}
  if(t<3.5)requestAnimationFrame(f);else g.clearRect(0,0,c.width,c.height);})();}
/* ---------- inventário ---------- */
function renderInv(){const box=$('cxInv');box.replaceChildren();let tot=0;for(const k in INV.it)tot+=INV.it[k];
 const top=document.createElement('p');top.className='cx-invtop';top.textContent=(tot?'Clique num item seu para equipar. '+tot+(tot===1?' item.':' itens.'):'Você ainda não ganhou nada: abra uma caixa! Os itens apagados são os que ainda podem sair.')+(INV.online?' Inventário da conta '+CONTA.nome+' (fica salvo no servidor).':TESTE?'':' Sem conta: este inventário fica só neste navegador.');box.append(top);
 const sec=(title,its)=>{const h=document.createElement('h4');h.textContent=title;const g=document.createElement('div');g.className='cx-grid';for(const it of its)g.append(invTile(it));box.append(h,g);};
 sec('Facas',[FACA_PADRAO,...ITENS.filter(i=>i.tipo==='faca')]);for(let w=0;w<NGUN;w++)sec(NOME_ARMA[w],[padraoArma(w),...ITENS.filter(i=>i.tipo==='skin'&&i.w===w)]);}
function invTile(it){const own=it.tipo==='skin'&&!it.p||temItem(it.id),eq=equipado(it),d=cardEl(it,(own?'':'lock')+(eq?' eq':''));
 const n=INV.it[it.id]|0;if(n>1){const b=document.createElement('em');b.textContent='×'+n;d.append(b);}
 if(eq){const u=document.createElement('u');u.className='cx-eq';u.textContent='EQUIPADA';d.append(u);}
 if(!own){const u=document.createElement('u');u.className='cx-lk';u.textContent=pct(it.ch||0);d.append(u);}
 else{d.tabIndex=0;d.setAttribute('role','button');d.title=eq&&it.p?'Clique para voltar ao padrão':'Clique para equipar';
  const go=()=>{const alvo=eq&&it.id!=='k-padrao'&&it.p?(it.tipo==='faca'?FACA_PADRAO:padraoArma(it.w)):it;if(equipar(alvo)){tone(1200,.06,.05,'triangle');renderInv();}};
  d.onclick=go;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};}
 return d;}
/* ---------- chances ---------- */
function renderCh(){const box=$('cxCh');box.replaceChildren();const p=document.createElement('p');p.className='cx-invtop';
 p.textContent=(INV.online?'Com conta, o sorteio é feito no servidor do jogo antes da roleta girar (ninguém consegue escolher o item).':'O sorteio é feito antes da roleta girar, com o gerador aleatório seguro do navegador.')+' Cada raridade divide a chance igualmente entre os seus itens.';box.append(p);
 for(const t of[...RORD].reverse()){const its=ITENS.filter(i=>i.t===t);if(!its.length)continue;const s=document.createElement('section');s.className='cx-tier t-'+t;s.style.setProperty('--tc',RAR[t].cor);
  s.innerHTML='<header><b></b><span></span></header><div class="cx-chl"></div>';s.querySelector('b').textContent=RAR[t].n;
  s.querySelector('span').textContent=pct(CHANCE_DA_RARIDADE[t])+' no total'+(its.length>1?' · '+pct(its[0].ch)+' cada item':' · 1 em '+Math.round(100/its[0].ch));
  const l=s.querySelector('.cx-chl');for(const it of its){const r=document.createElement('div');r.className='cx-chi';r.innerHTML='<img alt=""><span></span><b></b>';const im=r.querySelector('img');im.dataset.th=it.id;
   const u=THB.get(it.id);if(u)im.src=u;else thumbReq(it);r.querySelector('span').textContent=nomeItem(it);r.querySelector('b').textContent=pct(it.ch);l.append(r);}
  box.append(s);}}
/* ---------- botões ---------- */
$('cxBtn').addEventListener('click',()=>cxAbrir('abrir'));$('invBtn').addEventListener('click',()=>cxAbrir('inv'));$('cxX').addEventListener('click',cxFechar);
for(const b of document.querySelectorAll('.cx-tabs button'))b.addEventListener('click',()=>cxTab(b.dataset.tab));
$('cxGo').addEventListener('click',abrirCaixa);$('cxOk').addEventListener('click',revStop);$('cxMore').addEventListener('click',()=>{revStop();abrirCaixa();});
$('cxEq').addEventListener('click',()=>{if(CXS.last&&equipar(CXS.last)){$('cxEq').textContent='EQUIPADO ✓';$('cxEq').disabled=true;tone(1200,.08,.06,'triangle');}});
addEventListener('keydown',e=>{if(!CXS.open||e.code!=='Escape')return;e.preventDefault();e.stopPropagation();if(CXS.spin)return;if(!$('cxWin').hidden)revStop();else cxFechar();},true);
cxBadge();
window.__cx={CXS,INV,THB,abrirCaixa,cxAbrir,cxFechar,mostrarItem,revStop,sortearItem,equipar,thumbNow,ITENS};
