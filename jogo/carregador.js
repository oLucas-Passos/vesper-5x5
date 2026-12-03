/* Carregador do VESPER 5x5: aqui está a ORDEM em que tudo carrega.
   1) monta o mapa juntando os arquivos da pasta mapa/ (na ordem abaixo)
   2) carrega os arquivos do jogo da pasta jogo/ (na ordem abaixo)
   Criou um arquivo novo? Coloque o caminho dele na lista certa, na posição certa.
   Mudou algo e não apareceu? Ctrl+F5 (o GitHub Pages guarda cópia por uns minutos). */
(function(){
'use strict';
const MAPA=[
 "mapa/0-inicio/abertura.js",
 "mapa/1-texturas-e-materiais/texturas.js",
 "mapa/1-texturas-e-materiais/letreiros-toldos-e-vitrines.js",
 "mapa/1-texturas-e-materiais/materiais.js",
 "mapa/2-geometria-e-colisao/lotes-de-geometria.js",
 "mapa/2-geometria-e-colisao/colisao-e-tiros.js",
 "mapa/3-ceu-e-luz/ceu-sol-e-neblina.js",
 "mapa/4-predios/fachadas-janelas-e-portas.js",
 "mapa/4-predios/telhados.js",
 "mapa/5-bairro/tracado-das-ruas.js",
 "mapa/5-bairro/chao-calcadas-e-faixas.js",
 "mapa/5-bairro/quarteiroes-passagens-e-limites.js",
 "mapa/5-bairro/cidade-ao-longe.js",
 "mapa/6-objetos/carros.js",
 "mapa/6-objetos/objetos-de-rua.js",
 "mapa/6-objetos/barreira-de-concreto.js",
 "mapa/6-objetos/registro-de-objetos.js",
 "mapa/7-interiores/edificio-lumiere.js",
 "mapa/7-interiores/padaria-boulangerie.js",
 "mapa/7-interiores/garagem-subsolo.js",
 "mapa/8-onde-fica-cada-coisa/objetos-por-rua.js",
 "mapa/8-onde-fica-cada-coisa/zonas-e-nascimento.js",
 "mapa/8-onde-fica-cada-coisa/placas-de-rua.js",
 "mapa/8-onde-fica-cada-coisa/bases-pintadas.js",
 "mapa/8-onde-fica-cada-coisa/navegacao-e-saida.js"
];
const JOGO=[
 "jogo/personagens/personagem-3d.js",
 "jogo/multiplayer/rede/conexao-sem-login.js",
 "jogo/motor/utilitarios.js",
 "jogo/motor/renderizador.js",
 "jogo/motor/texturas-procedurais.js",
 "jogo/motor/geometria-auxiliar.js",
 "jogo/mapa/carregar-mapa.js",
 "jogo/armas/visual/luz-da-arma.js",
 "jogo/armas/modelos/fuzil-original.js",
 "jogo/armas/maos/maos-anatomicas.js",
 "jogo/graficos/qualidade-e-menu-de-graficos.js",
 "jogo/armas/arsenal/0-pecas-miras-e-empunhaduras.js",
 "jogo/armas/arsenal/1-pistolas.js",
 "jogo/armas/arsenal/2-submetralhadoras.js",
 "jogo/armas/arsenal/3-fuzil-de-assalto.js",
 "jogo/armas/arsenal/4-fuzil-de-batalha.js",
 "jogo/armas/arsenal/5-escopeta.js",
 "jogo/armas/arsenal/6-dmr.js",
 "jogo/armas/arsenal/7-sniper.js",
 "jogo/armas/arsenal/8-metralhadora-leve.js",
 "jogo/armas/acabamento/texturas-e-marcacoes.js",
 "jogo/itens/catalogo.js",
 "jogo/itens/padroes-de-skin.js",
 "jogo/itens/facas/contornos-das-facas.js",
 "jogo/itens/facas/modelos-das-facas.js",
 "jogo/itens/facas/faca-na-mao.js",
 "jogo/armas/bracos/bracos-anatomicos.js",
 "jogo/armas/bracos/bracos-com-esqueleto.js",
 "jogo/efeitos/marcas-faiscas-capsulas.js",
 "jogo/efeitos/vidros-quebrando.js",
 "jogo/efeitos/som.js",
 "jogo/jogador/movimento-e-animacao-da-arma.js",
 "jogo/armas/visual/mira-da-luneta.js",
 "jogo/interface/hud-fps-e-teclado.js",
 "jogo/multiplayer/regras-e-equipes.js",
 "jogo/multiplayer/personagens/soldados-terceira-pessoa.js",
 "jogo/multiplayer/personagens/tiros-dos-outros.js",
 "jogo/multiplayer/bots/navegacao-a-estrela.js",
 "jogo/multiplayer/combate.js",
 "jogo/multiplayer/rede/anti-trapaca.js",
 "jogo/multiplayer/rede/sala-em-tempo-real.js",
 "jogo/multiplayer/rede/saguao-e-salas.js",
 "jogo/multiplayer/modos/equipes-e-mata-mata.js",
 "jogo/multiplayer/modos/rouba-bandeira.js",
 "jogo/multiplayer/bots/inteligencia-dos-bots.js",
 "jogo/multiplayer/espectador.js",
 "jogo/interface/hud-da-partida.js",
 "jogo/multiplayer/entrar-na-partida.js",
 "jogo/conta/servidor.js",
 "jogo/conta/contas.js",
 "jogo/itens/inventario.js",
 "jogo/itens/roleta/roleta.js",
 "jogo/itens/mercado/mercado.js",
 "jogo/laco-principal.js"
];
const v='?v='+(document.documentElement.dataset.versao||'1');
const aviso=t=>{const e=document.getElementById('lockmsg');if(e)e.textContent=t;};
if(typeof THREE==='undefined'){aviso('O motor 3D não carregou. Recarregue a página.');return;}
Promise.all(MAPA.map(f=>fetch(f+v).then(r=>{if(!r.ok)throw new Error(f);return r.text();}))).then(partes=>{
 const s=document.createElement('script');s.text=partes.join('')+'\n//# sourceURL=mapa-montado.js';document.body.appendChild(s);
 for(const f of JOGO){const e=document.createElement('script');e.src=f+v;e.async=false;document.body.appendChild(e);}
}).catch(e=>{console.error(e);aviso('Não deu pra carregar o mapa ('+e.message+'). Abra por um servidor (veja o LEIA-ME).');});
})();
