# VESPER 5x5

FPS de navegador feito com three.js: bairro europeu, 11 armas, bots, salas numeradas (1 a 9) e modos equipes, mata-mata e rouba-bandeira.

## Como rodar no seu PC

O jogo carrega arquivos `.json`, então não abre clicando duas vezes no `index.html`. É preciso um servidor local:

```
npx serve .
```

ou a extensão **Live Server** do VS Code. Depois é só abrir o endereço que aparecer (ex.: http://localhost:3000).

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O jogo inteiro: motor, armas, movimento, HUD, salas, bots, multiplayer |
| `vesper.js` | O mapa **já montado** (não edite direto, ele é gerado) |
| `src/mapa/*.js` | O mapa em partes: texturas e materiais (`a_core`), céu (`b_world`), prédios (`c_build`), ruas e quarteirões (`d_blocks`), objetos (`e_props`), interiores (`f_interiors`), onde cada objeto fica, zonas e bases (`g_place`) |
| `build-mapa.js` | Junta `src/mapa` em `vesper.js` |
| `vchar.js` + `personagem.json` | Personagem de terceira pessoa |
| `bracos.json` | Braços de primeira pessoa |

## Mexeu no mapa?

Edite os arquivos em `src/mapa/` e rode:

```
node build-mapa.js
```

Isso regenera o `vesper.js`. Faça commit dos dois.

## Trabalhando em dupla

- Antes de começar: `git pull`.
- Faça uma coisa por vez e mande logo (`git add`, `git commit`, `git push`) para não acumular conflito.
- Para mudanças grandes, use uma branch e abra um pull request.

## Multiplayer (sem login)

No GitHub Pages o jogo usa conexão direta entre navegadores (WebRTC, pela biblioteca PeerJS), em `peer-room.js`:

- O saguão e cada sala são uma "estrela": o primeiro que chega vira o centro e repassa os dados para os outros. Se ele sair, quem sobrou assume sozinho em cerca de 1 segundo.
- Não precisa de conta nem de servidor próprio; o PeerJS só ajuda os navegadores a se acharem.
- Em algumas redes muito fechadas (empresa, faculdade, alguns 4G) a conexão direta pode não abrir.
- Dentro do Claude o `peer-room.js` se desliga e vale a sala ao vivo do próprio Claude.

Para testar com um servidor PeerJS local: `index.html?peerhost=127.0.0.1:9000` (e `&peerdebug=1` mostra o passo a passo no console).
