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

## Multiplayer

Dentro do Claude o jogo usa a sala ao vivo do próprio Claude. Fora dele (GitHub Pages) essa conexão não existe, então hoje o jogo roda só no modo solo com bots. A troca por conexão direta entre navegadores (PeerJS) está planejada para o multiplayer funcionar no GitHub Pages sem login.
