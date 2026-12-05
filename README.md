# MNAGames

A MNAGames é um estúdio independente de jogos fundado por Marcelo Nunes Alves. Seu primeiro projeto, **Fence Class**, é um jogo de esgrima em realidade virtual com aulas guiadas, treinamento livre e combate contra um adversário virtual. Em **Cockpit GP**, o jogador pilota monopostos em 15 circuitos fictícios. Em **Blade in Action**, corta alvos e desvia de obstáculos no ritmo da música em quatro eras históricas. Em **RacketSphere**, disputa partidas de tênis em quadra rápida, saibro e grama. Esses quatro jogos são compatíveis com Meta Quest 3 e 3S. Em **Super Maravilhosas VR**, quatro heroínas percorrem a cidade em seis histórias para Meta Quest 3.

## Site do estúdio

A landing page apresenta o estúdio, seus jogos, a Política de Privacidade e o canal de contato.

| Idioma | Landing page | Política de Privacidade |
| --- | --- | --- |
| Português do Brasil | [PT-BR](https://www.mnagames.com.br/) | [Política de Privacidade](https://www.mnagames.com.br/privacidade/) |
| Inglês dos EUA | [EN-US](https://www.mnagames.com.br/en-us/) | [Privacy Policy](https://www.mnagames.com.br/en-us/privacy/) |

## Publicar no GitHub Pages

1. No repositório do GitHub, acesse **Settings → Pages**. Em **Build and deployment → Source**, selecione **GitHub Actions**.
2. Envie as alterações para a branch `main`. Para iniciar a publicação manualmente, acesse **Actions → Deploy to GitHub Pages → Run workflow** e selecione `main`.
3. Depois que o workflow terminar, confira a URL exibida em **Settings → Pages**. O endereço padrão deste repositório é [marcelonunesalves.github.io/mnagames/](https://marcelonunesalves.github.io/mnagames/).

O workflow publica `landing-page/dist` e ajusta os links, os recursos e os metadados para a URL do GitHub Pages. Alterações nessa pasta são publicadas automaticamente quando chegam à `main`.

## Rodar localmente

Com Python 3 instalado, execute este comando na raiz do repositório.

```sh
python3 -m http.server 8000 --directory landing-page/dist
```

Abra [localhost:8000](http://localhost:8000). O site usa HTML, CSS e JavaScript e pode ser servido diretamente da pasta [`landing-page/dist`](landing-page/dist/).

Para localizar os arquivos de cada idioma e editar o conteúdo, consulte o [README da landing page](landing-page/README.md).

As galerias, capas, capturas e trailers dos cinco jogos estão organizados no [índice de mídia da landing page](landing-page/README.md#mídia-dos-jogos).

## Contato

Para dúvidas sobre os jogos, sugestões ou solicitações de privacidade, escreva para [mna.games.br@gmail.com](mailto:mna.games.br@gmail.com).
