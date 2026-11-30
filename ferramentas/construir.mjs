/* Monta a VERSÃO DE PRODUÇÃO do VESPER 5x5 na pasta publicar/ (é ela que vai para o site).
   Uso:  cd ferramentas && npm install && npm run construir
   O que muda em relação aos arquivos de desenvolvimento:
   - mapa + jogo viram UM arquivo só (vesper.min.js), minificado e fechado numa função: nada do jogo fica acessível
     pelo console do navegador (dá pra mexer em vida, moedas, dano etc. digitando no F12 na versão de desenvolvimento,
     na de produção não).
   - ganchos de teste (window.__sk, __cx, __sala) saem; o modo ?teste fica desligado.
   - só vão para o site o index.html, os estilos e os modelos 3D (o código-fonte separado não vai). */
import fs from 'node:fs';import path from 'node:path';import {minify} from 'terser';import crypto from 'node:crypto';
const RAIZ=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),OUT=path.join(RAIZ,'publicar');
const ler=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
/* ordem dos arquivos: a mesma do carregador */
const car=ler('jogo/carregador.js'),lista=nome=>JSON.parse(car.match(new RegExp('const '+nome+'=(\\[[\\s\\S]*?\\]);'))[1]);
const MAPA=lista('MAPA'),JOGO=lista('JOGO');
let mapa=MAPA.map(ler).join('');
if(!mapa.includes('window.VESPER_BUILD='))throw new Error('mapa: não achei window.VESPER_BUILD');
mapa=mapa.replace('window.VESPER_BUILD=','const VESPER_BUILD=');
/* trocas de produção: cada uma tem que achar o texto exato (se não achar, a montagem para) */
const TROCAS=[
 ['jogo/mapa/carregar-mapa.js','window.VESPER_BUILD(','VESPER_BUILD('],
 ['jogo/armas/bracos/bracos-com-esqueleto.js','window.__sk=SK;','window.__sk={get ok(){return SK.ok;}};'],
 ['jogo/conta/contas.js',"const TESTE=/[?&]teste\\b/i.test(location.search)||document.documentElement.dataset.teste==='1';",'const TESTE=false;'],
];
const RX=[ // ganchos de teste: some a linha inteira
 ['jogo/itens/roleta/roleta.js',/^window\.__cx=\{[^\n]*\n/m],
 ['jogo/laco-principal.js',/^window\.__sala=\{[^\n]*\n/m],
];
const src={};for(const f of JOGO)src[f]=ler(f);
for(const[f,a,b]of TROCAS){if(!src[f]||!src[f].includes(a))throw new Error('troca não encontrada em '+f+': '+a.slice(0,50));src[f]=src[f].split(a).join(b);}
for(const[f,rx]of RX){if(!rx.test(src[f]))throw new Error('gancho não encontrado em '+f);src[f]=src[f].replace(rx,'');}
const tudo="(function(){'use strict';\n"+mapa+'\n'+JOGO.map(f=>'/* '+f+' */\n'+src[f]).join('\n;\n')+'\n})();\n';
const r=await minify(tudo,{ecma:2020,compress:{passes:2,drop_debugger:true,pure_getters:false},mangle:{toplevel:false},format:{comments:false}});
if(!r.code)throw new Error('minify falhou');
const hash=crypto.createHash('sha256').update(r.code).digest('hex').slice(0,10),nomeJs='vesper.'+hash+'.min.js';
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(path.join(OUT,nomeJs),r.code);
/* index.html: troca o carregador pelo arquivo único */
let html=ler('index.html');const tag='<script src="jogo/carregador.js"></script>';
if(!html.includes(tag))throw new Error('index.html: não achei o carregador');
html=html.replace(tag,'<script src="'+nomeJs+'"></script>').replace(/<!-- o resto \(mapa e jogo\)[^>]*-->\n?/,'');
fs.writeFileSync(path.join(OUT,'index.html'),html);
const copiar=(de,para)=>{fs.cpSync(path.join(RAIZ,de),path.join(OUT,para||de),{recursive:true});};
copiar('estilos');copiar('recursos');
fs.writeFileSync(path.join(OUT,'.nojekyll'),'');
fs.writeFileSync(path.join(OUT,'404.html'),'<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./"><title>VESPER 5x5</title>');
const kb=n=>(n/1024).toFixed(0)+' KB';
console.log('ok: publicar/'+nomeJs+' ('+kb(r.code.length)+', era '+kb(tudo.length)+'), '+JOGO.length+' arquivos do jogo + '+MAPA.length+' do mapa');
