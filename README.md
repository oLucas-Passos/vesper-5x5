# VESPER 5x5

FPS de navegador feito com three.js: bairro europeu, 11 armas + faca, bots, salas numeradas (1 a 9) e modos equipes, mata-mata e rouba-bandeira. Multiplayer sem login (conexão direta entre navegadores).

Cada partida vencida dá uma **CAIXA VESPER**: a roleta sorteia 1 entre 12 facas (karambit e borboleta) e 40 skins de armas (faca: ~1 a cada 100 caixas; Karambit | Aurora: 1 em 1000).

## Rodar no seu PC

Não abre clicando duas vezes no `index.html`; precisa de um servidor local:

```
npx serve .
```

ou a extensão **Live Server** do VS Code. Não tem passo de build: mexeu em qualquer arquivo, é só recarregar a página.

## Onde mexer para...

| Quero mudar... | Arquivo |
|---|---|
| Cadência, pente, recuo, mira de uma arma | `jogo/armas/arsenal/` (um arquivo por tipo de arma) |
| Luneta da sniper em tela cheia (zoom, retícula) | `jogo/armas/visual/mira-da-luneta.js` |
| Dano de cada arma (tabela `DMG`) | `jogo/multiplayer/regras-e-equipes.js` |
| Cor/textura/acabamento das armas, marcações gravadas | `jogo/armas/acabamento/texturas-e-marcacoes.js` |
| Andar, pular, agachar, deslizar, tiro, recarga, mira | `jogo/jogador/movimento-e-animacao-da-arma.js` |
| Presets e menu de gráficos | `jogo/graficos/qualidade-e-menu-de-graficos.js` |
| Como os bots andam e atiram | `jogo/multiplayer/bots/inteligencia-dos-bots.js` |
| Regras dos modos (rodadas, limite de abates, bandeira) | `jogo/multiplayer/modos/` |
| Tela de criar sala / lista de salas | `jogo/multiplayer/rede/saguao-e-salas.js` |
| Placar, avisos, tabela do TAB | `jogo/interface/hud-da-partida.js` |
| Visual dos menus e do HUD (cores, posições) | `estilos/` |
| Onde fica cada carro, banco, poste... | `mapa/8-onde-fica-cada-coisa/objetos-por-rua.js` |
| Nome das áreas embaixo do minimapa, onde cada time nasce | `mapa/8-onde-fica-cada-coisa/zonas-e-nascimento.js` |
| Ruas, praças, becos (o desenho do bairro) | `mapa/5-bairro/tracado-das-ruas.js` |
| Prédios, janelas, portas, telhados | `mapa/4-predios/` |
| Interiores (Lumière, padaria, garagem) | `mapa/7-interiores/` |
| Céu, sol, neblina | `mapa/3-ceu-e-luz/ceu-sol-e-neblina.js` |
| Chances da caixa, lista de facas e skins (nome, raridade, cores) | `jogo/itens/catalogo.js` |
| Desenho dos padrões das skins (camuflado, fade, galáxia...) | `jogo/itens/padroes-de-skin.js` |
| Formato 3D de cada faca | `jogo/itens/facas/modelos-das-facas.js` |
| Contorno exato da karambit e da borboleta (tirado das fotos de referência) | `jogo/itens/facas/contornos-das-facas.js` |
| Dano, alcance e animação da faca, pegada na mão | `jogo/itens/facas/faca-na-mao.js` |
| Quando se ganha caixa, o que fica salvo | `jogo/itens/inventario.js` |
| A roleta, a revelação do item, inventário e chances | `jogo/itens/roleta/roleta.js` (visual: `estilos/telas/roleta-e-inventario.css`) |

## Estrutura

```
index.html                 a página (marcação do HUD e dos menus)
estilos/                   todo o CSS
  base/                    cores e tela cheia
  hud/                     vida, munição, mira, placar, avisos, minimapa
  telas/                   menu inicial, apelido/equipes, salas, caixa/roleta
jogo/                      o código do jogo
  carregador.js            ORDEM em que tudo carrega (mapa e jogo)
  laco-principal.js        roda a cada quadro e chama o resto
  motor/                   renderizador, texturas por código, formas auxiliares
  mapa/                    pega o mapa montado e coloca na cena
  graficos/                qualidade e menu GRÁFICOS
  armas/
    arsenal/               as 11 armas (0 = peças e miras comuns)
    acabamento/            texturas e marcações das armas
    modelos/               modelo do fuzil original
    bracos/  maos/  visual/
  itens/                   CAIXA VESPER: catálogo, skins, inventário
    facas/                 modelos das facas e a faca na mão (tecla V)
    roleta/                roleta, revelação, inventário e chances
  jogador/                 movimento, tiro, recarga, animação da arma
  efeitos/                 marcas, faíscas, cápsulas, som
  interface/               HUD, FPS, teclado, placar da partida
  personagens/             personagem 3D de terceira pessoa
  multiplayer/
    rede/                  conexão sem login, saguão, salas, envio de estado
    modos/                 equipes, mata-mata, rouba-bandeira
    bots/                  navegação e inteligência dos bots
    personagens/           soldados vistos de fora, tiros dos outros
mapa/                      o mapa, em partes numeradas na ordem de montagem
  0-inicio/  1-texturas-e-materiais/  2-geometria-e-colisao/  3-ceu-e-luz/
  4-predios/  5-bairro/  6-objetos/  7-interiores/  8-onde-fica-cada-coisa/
recursos/modelos/          braços e personagem (glTF em .json)
```

## Regras importantes

- **A ordem importa.** Os arquivos carregam na ordem listada em `jogo/carregador.js`. Criou um arquivo novo? Coloque o caminho lá, na posição certa (depois de tudo que ele usa).
- **Os arquivos do `mapa/` são pedaços de um texto só.** Eles são colados um atrás do outro na ordem numerada; uma função pode começar num arquivo e continuar no seguinte. Mexa dentro do que já existe.
- **Os arquivos do `jogo/` compartilham as variáveis.** Algo criado com `const` num arquivo pode ser usado nos arquivos que vêm depois.
- Mudou e não apareceu no site? **Ctrl+F5** (o GitHub Pages guarda cópia por alguns minutos). Se quiser forçar para todo mundo, aumente o `data-versao` no `index.html`.

## Caixas, facas e skins

- **Ganhar caixa:** vencer uma partida (equipes/rouba-bandeira: sua equipe; mata-mata: você). Todo mundo começa com 1 caixa de boas-vindas.
- **Sorteio:** acontece antes da roleta girar, com o gerador aleatório seguro do navegador. Cada raridade divide a chance igualmente entre os seus itens (tabela `CHANCE_DA_RARIDADE`, a soma tem que dar 100).
- **Inventário:** fica salvo no navegador de cada um (localStorage `vesper.inv`). Trocar de navegador/PC = inventário novo.
- **Modo teste:** coloque `?teste` no fim do link (ex.: `.../vesper-5x5/?teste`). Caixas infinitas e um inventário separado; tirando o `?teste`, volta o inventário de verdade.
- **Faca:** tecla V. Clique = corte rápido (34; o segundo seguido em menos de 1 s tira 21), botão direito = estocada (62). Atrás do inimigo a faca se levanta e o botão direito vira facada de cima para baixo (100). F inspeciona. Ela sempre pode ser usada, mesmo com armas bloqueadas na sala.
- **Nunca troque o `id` de um item que já existe** no catálogo: é ele que fica salvo no inventário de quem já ganhou.

## Trabalhando em dupla

- Antes de começar: `git pull`.
- Uma coisa por vez, e manda logo (`git add`, `git commit`, `git push`).
- Mudança grande: crie uma branch e abra um pull request.

## Multiplayer

`jogo/multiplayer/rede/conexao-sem-login.js` liga os navegadores direto (WebRTC, pela biblioteca PeerJS). O primeiro que chega vira o centro do saguão/sala e repassa os dados; se ele sair, outro assume em cerca de 1 segundo. Não precisa de conta. Em redes muito fechadas (empresa, faculdade, alguns 4G) a conexão direta pode não abrir.

Teste com servidor PeerJS local: `index.html?peerhost=127.0.0.1:9000` (com `&peerdebug=1` mostra o passo a passo no console).
