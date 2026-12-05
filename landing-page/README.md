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
| Super Maravilhosas VR | `dist/jogos/super-maravilhosas-vr/index.html` | `dist/en-us/games/super-maravilhosas-vr/index.html` |
| RacketSphere | `dist/jogos/racketsphere/index.html` | `dist/en-us/games/racketsphere/index.html` |
| Blade in Action | `dist/jogos/blade-in-action/index.html` | `dist/en-us/games/blade-in-action/index.html` |
| Cockpit GP | `dist/jogos/cockpit-gp/index.html` | `dist/en-us/games/cockpit-gp/index.html` |
| Fence Class | `dist/jogos/fence-class/index.html` | `dist/en-us/games/fence-class/index.html` |
| Política de Privacidade | `dist/privacidade/index.html` | `dist/en-us/privacy/index.html` |

Para alterar o e-mail do estúdio, atualize o texto e o destino dos links `mailto:` nas páginas da tabela. Atualize a política conforme as práticas do estúdio, dos jogos e do serviço de hospedagem.

## Mídia dos jogos

As páginas carregam as capas e galerias de `dist/assets/`. Os PNGs em alta resolução para a Meta Horizon Store ficam em `store/`, fora da pasta publicada. Para Super Maravilhosas VR, o site e a loja usam os mesmos trailers em MP4. O kit inclui os links e os textos da ficha nos dois idiomas.

| Jogo | Galeria do site | Material da loja |
| --- | --- | --- |
| Super Maravilhosas VR | [Capturas PT-BR e EN-US](dist/assets/screenshots/super-maravilhosas-vr/) | [Kit, trailers e textos da ficha](store/super-maravilhosas-vr/README.md) |
| Blade in Action | [Capturas PT-BR e EN-US](dist/assets/screenshots/blade-in-action/) | [Capas e capturas](store/blade-in-action/) |
| Cockpit GP | [Galeria e comparativo dos carros](dist/assets/screenshots/cockpit-gp/) | [Capas e capturas](store/cockpit-gp/) |
| Fence Class | [Capturas PT-BR e EN-US](dist/assets/screenshots/fence-class/) | [Capas e capturas](store/fence-class/) |
| RacketSphere | [Galeria](dist/assets/screenshots/racketsphere/) | [Capas, ícone e capturas](store/racketsphere/) |

O ZIP de divulgação do Blade in Action fica em `store/blade-in-action/blade-in-action-divulgacao.zip` na cópia local. Ele reúne as capturas, a capa do site e o guia original. Os arquivos individuais são versionados.

O arquivo `.openai/hosting.json` aponta para `dist`, que contém todos os arquivos servidos pelo site. O logo veio do arquivo fornecido e a capa do Fence Class, do projeto do jogo.
