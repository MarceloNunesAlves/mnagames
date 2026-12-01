# MNAGames

Landing page estática do estúdio em português do Brasil e inglês dos EUA.

## Visualizar localmente

Execute na pasta do projeto e abra [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --directory dist
```

## Editar conteúdo

| Página | Português do Brasil | Inglês dos EUA |
| --- | --- | --- |
| Landing page | `dist/index.html` | `dist/en-us/index.html` |
| RacketSphere | `dist/jogos/racketsphere/index.html` | `dist/en-us/games/racketsphere/index.html` |
| Blade in Action | `dist/jogos/blade-in-action/index.html` | `dist/en-us/games/blade-in-action/index.html` |
| Cockpit GP | `dist/jogos/cockpit-gp/index.html` | `dist/en-us/games/cockpit-gp/index.html` |
| Fence Class | `dist/jogos/fence-class/index.html` | `dist/en-us/games/fence-class/index.html` |
| Política de Privacidade | `dist/privacidade/index.html` | `dist/en-us/privacy/index.html` |

Para alterar o e-mail do estúdio, atualize o texto e o destino dos links `mailto:` nas páginas da tabela. Atualize a política conforme as práticas do estúdio, dos jogos e do serviço de hospedagem.

As galerias usam cópias locais das capturas WebP em `dist/assets/screenshots/`. No projeto de cada jogo, as imagens de RacketSphere ficam em `marketing/website/`, as de Blade in Action em `divulgacao/site/assets/`, as de Cockpit GP em `media/site/` e as de Fence Class em `media/screenshots/site/`. Blade in Action e Fence Class têm capturas com a interface em cada idioma.

O arquivo `.openai/hosting.json` aponta para `dist`, que contém todos os arquivos servidos pelo site. O logo veio do arquivo fornecido e a capa do Fence Class, do projeto do jogo.
