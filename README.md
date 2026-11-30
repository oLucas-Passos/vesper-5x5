# VESPER 5x5

FPS de navegador feito com three.js: bairro europeu, 11 armas + faca, bots, salas numeradas (1 a 9) e modos equipes, mata-mata e rouba-bandeira. Multiplayer por conexão direta entre navegadores; conta opcional para guardar itens e negociar.

Cada partida vencida dá **10 moedas**; a **CAIXA VESPER** custa 50. A roleta sorteia 1 entre 12 facas (karambit e borboleta), 40 skins de armas e prêmios em moedas (20, 50, 100 e o **prêmio máximo de 1.000.000**, 1 em 1 milhão). Faca: ~1 a cada 100 caixas; Karambit | Aurora: 1 em 1000. Com **conta** (ID + senha), os itens ficam no servidor e dá para **vender no mercado** e **trocar** com outros jogadores.

## Rodar no seu PC

Não abre clicando duas vezes no `index.html`; precisa de um servidor local:

```
npx serve .
```

ou a extensão **Live Server** do VS Code. Para desenvolver não tem passo de build: mexeu em qualquer arquivo, é só recarregar a página.

## Publicar (o site onde todo mundo joga)

O site é montado sozinho pelo GitHub a cada `git push` na `main` (`.github/workflows/publicar.yml`), em 1–2 minutos.

- **Uma vez só:** no GitHub, **Settings → Pages → Source: GitHub Actions**. Depois o link fica em **Settings → Pages** (algo como `https://olucas-passos.github.io/vesper-5x5/`).
- O site recebe a **versão de produção** (`ferramentas/construir.mjs`): mapa e jogo num arquivo só, minificado e fechado numa função. Ninguém consegue mexer em vida, dano, moedas etc. pelo console (F12) do site; o modo `?teste` fica desligado.
- Para ver a versão de produção no seu PC: `cd ferramentas && npm install && npm run construir`, depois `npx serve publicar`.
- Veja se publicou: aba **Actions** do repositório (bolinha verde = no ar).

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
| Moedas por vitória, preço da caixa, o que fica salvo | `jogo/itens/inventario.js` |
| Login, criar conta, sessão salva | `jogo/conta/contas.js` (endereço do servidor: `jogo/conta/servidor.js`) |
| Mercado e trocas | `jogo/itens/mercado/mercado.js` (visual: `estilos/telas/conta-e-mercado.css`) |
| Banco de dados (tabelas e regras do servidor) | `servidor/banco-de-dados.sql` |
| Anti-trapaça do multiplayer | `jogo/multiplayer/rede/anti-trapaca.js` |
| Versão de produção (o que vai pro site) | `ferramentas/construir.mjs` e `.github/workflows/publicar.yml` |
| A roleta, a revelação do item, inventário e chances | `jogo/itens/roleta/roleta.js` (visual: `estilos/telas/roleta-e-inventario.css`) |

## Estrutura

```
index.html                 a página (marcação do HUD e dos menus)
estilos/                   todo o CSS
  base/                    cores e tela cheia
  hud/                     vida, munição, mira, placar, avisos, minimapa
  telas/                   menu inicial, apelido/equipes, salas, caixa/roleta, conta e mercado
jogo/                      o código do jogo
  carregador.js            ORDEM em que tudo carrega (mapa e jogo)
  laco-principal.js        roda a cada quadro e chama o resto
  motor/                   renderizador, texturas por código, formas auxiliares
  mapa/                    pega o mapa montado e coloca na cena
  graficos/                qualidade e menu GRÁFICOS
  conta/                   login, criar conta, sessão salva, endereço do servidor
  armas/
    arsenal/               as 11 armas (0 = peças e miras comuns)
    acabamento/            texturas e marcações das armas
    modelos/               modelo do fuzil original
    bracos/  maos/  visual/
  itens/                   CAIXA VESPER: catálogo, skins, inventário
    facas/                 modelos das facas e a faca na mão (tecla V)
    roleta/                roleta, revelação, inventário e chances
    mercado/               mercado (comprar/vender) e trocas entre jogadores
  jogador/                 movimento, tiro, recarga, animação da arma
  efeitos/                 marcas, faíscas, cápsulas, som
  interface/               HUD, FPS, teclado, placar da partida
  personagens/             personagem 3D de terceira pessoa
  multiplayer/
    rede/                  conexão sem login, saguão, salas, envio de estado
    modos/                 equipes, mata-mata, rouba-bandeira
    bots/                  navegação e inteligência dos bots
    personagens/           soldados vistos de fora, tiros dos outros
servidor/                  banco de dados das contas (rodar no Supabase)
ferramentas/               monta a versão de produção (vai para o site)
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

- **Moedas:** vencer uma partida dá 10 (equipes/rouba-bandeira: sua equipe; mata-mata: você). A caixa custa 50. Começa com 50 (1 caixa). Caixas grátis ganhas antes das moedas continuam valendo.
- **Prêmios em moedas na roleta** (`PREMIOS_MOEDA` em `jogo/itens/catalogo.js`): 20 (10%), 50 (5%), 100 (2%) e 1.000.000 (0,0001%). Caem direto no saldo. Esses 17% saíram do Comum (agora 40%); facas e skins raras ficaram com a mesma chance.
- **ABRIR 10:** abre 10 caixas de uma vez (500 moedas). A roleta para no melhor item e depois mostra as 10.
- **⏩ ACELERAR:** durante o giro, o botão grande vira ACELERAR e termina a roleta em meio segundo. **Roleta rápida** (caixinha embaixo) faz todo giro durar 1,5 s; fica salvo no navegador.
- **Sorteio:** acontece antes da roleta girar. Com conta, é feito no servidor; sem conta, no navegador. Cada raridade divide a chance igualmente entre os seus itens (tabela `CHANCE_DA_RARIDADE`, a soma tem que dar 100). Mudou chances ou itens? Rode de novo o `servidor/banco-de-dados.sql` (a parte do catálogo é gerada a partir de `jogo/itens/catalogo.js`).
- **Sem conta:** inventário e moedas ficam só no navegador (localStorage `vesper.inv`), sem mercado nem trocas.
- **Com conta:** menu → ENTRAR / CRIAR CONTA. O **ID de login** é secreto; os outros veem o **nome no jogo** (tem que ser diferente do ID). "Manter conectado" guarda um código de sessão no navegador (90 dias): o jogo entra sozinho. Na janela das caixas: **MERCADO** (comprar e vender por moedas) e **TROCAS** (seus itens + moedas por itens + moedas de outro jogador; ele aceita ou recusa).
- **Anti-trapaça:** o navegador não mexe nas tabelas; só chama as funções de `servidor/banco-de-dados.sql`, que conferem moedas, donos e itens. Vitória paga 1 vez por partida, no máximo 1 a cada 2 minutos e 40 por dia. Senhas com bcrypt; 8 senhas erradas travam a conta por 10 minutos; no máximo 5 contas novas por conexão por dia.
- **Modo teste:** coloque `?teste` no fim do link (ex.: `.../vesper-5x5/?teste`). Caixas infinitas, todos os itens já liberados e um inventário separado; tirando o `?teste`, volta o inventário de verdade.
- **Faca:** tecla V. Clique = corte rápido (34; o segundo seguido em menos de 1 s tira 21), botão direito = estocada (62). Atrás do inimigo a faca se levanta e o botão direito vira facada de cima para baixo (100). F inspeciona. Ela sempre pode ser usada, mesmo com armas bloqueadas na sala.
- **Nunca troque o `id` de um item que já existe** no catálogo: é ele que fica salvo no inventário de quem já ganhou.

## Ligar as contas (Supabase, grátis)

1. Crie uma conta em supabase.com e um projeto novo (região São Paulo).
2. No projeto: **SQL Editor** → cole o arquivo `servidor/banco-de-dados.sql` inteiro → **Run**. (Pode rodar de novo quando quiser; não apaga nada.)
3. **Project Settings → API** (ou **Data API**): copie a **Project URL** e a chave pública (**anon** ou **publishable**).
4. Ponha as duas em `jogo/conta/servidor.js` e suba. Pronto: aparece ENTRAR / CRIAR CONTA no menu.
- A chave pública pode ficar no código. **Nunca** ponha a chave `service_role`/`secret` no jogo.

## Trabalhando em dupla

- Antes de começar: `git pull`.
- Uma coisa por vez, e manda logo (`git add`, `git commit`, `git push`).
- Mudança grande: crie uma branch e abra um pull request.

## Multiplayer

`jogo/multiplayer/rede/conexao-sem-login.js` liga os navegadores direto (WebRTC, pela biblioteca PeerJS). O primeiro que chega vira o centro do saguão/sala e repassa os dados; se ele sair, outro assume em cerca de 1 segundo. Não precisa de conta. Em redes fechadas (4G/5G, empresa, faculdade) a conexão passa pelos servidores de retransmissão (TURN) gratuitos do PeerJS.

**Anti-trapaça** (`jogo/multiplayer/rede/anti-trapaca.js`): cada um confere o que recebe. Acerto só vale se quem atirou mandou, está vivo, é inimigo, está com aquela arma, o dano cabe na arma, o ritmo cabe na cadência, a faca é de perto e existe linha de visão (nada através de parede). Quem manda acerto impossível 5 vezes é ignorado na partida. Cada um só anuncia a própria morte. O anfitrião soma o dano que cada jogador levou: quem passou de 150 e continua "vivo" é tirado da rodada para todos. No mata-mata o placar conta as mortes anunciadas, não o número que cada um diz.

Teste com servidor PeerJS local: `index.html?peerhost=127.0.0.1:9000` (com `&peerdebug=1` mostra o passo a passo no console).
