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
| Política de Privacidade | `dist/privacidade/index.html` | `dist/en-us/privacy/index.html` |

Quando o e-mail do estúdio estiver ativo, preencha `contactEmail` em `dist/assets/site.js`. O endereço aparecerá como link nas duas versões da landing page e da política. Atualize a política conforme as práticas do estúdio, dos jogos e do serviço de hospedagem.

O arquivo `.openai/hosting.json` aponta para `dist`, que contém todos os arquivos servidos pelo site. O logo veio do arquivo fornecido e a capa do Fence Class, do projeto do jogo.
