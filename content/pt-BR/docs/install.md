---
title: "Instalar o Zoshyt no macOS ou Linux (Homebrew ou uv)"
description: "Instale o Zoshyt com Homebrew ou uv, abra um painel ao lado do seu agente de código e atualize ou remova com um comando."
h1: "Instalar o Zoshyt"
updated: 2026-12-27
---

Instale o Zoshyt no macOS ou Linux com Homebrew ou uv. Depois execute `zoshyt watch` no seu projeto, em um painel ao lado do agente. Você precisa de um terminal com o protocolo Kitty graphics para ver gráficos, e de `ipykernel` no projeto se quiser executar notebooks.

## Do que você precisa

- macOS ou Linux. Não há versão para Windows. No Linux ele foi verificado no Debian 12, com as imagens no kitty. Relatos são bem-vindos.
- Um terminal com o [protocolo Kitty graphics](https://sw.kovidgoyal.net/kitty/graphics-protocol/) para ver gráficos, como Ghostty, kitty ou WezTerm. Em outros terminais, como o Terminal do macOS, um gráfico vira uma única linha, e `z` ou um clique o abre no Pré-Visualização, ou no Linux no seu visualizador de imagens. Por SSH há somente a linha.
- Para notebooks, Python com `ipykernel` no seu projeto.

## Instalar com Homebrew

```sh
brew trust turman17/tap        # uma vez; o Homebrew recente pergunta antes de usar um tap de terceiros
brew install turman17/tap/zoshyt
```

O [Homebrew](https://brew.sh) roda no macOS e no Linux.

## Instalar com uv

O [uv](https://docs.astral.sh/uv/) também baixa o Python se você não tiver.

```sh
uv tool install zoshyt
```

Para testar sem instalar nada, execute `uvx zoshyt watch` no seu projeto. Seu agente só poderá usá-lo depois da instalação.

A partir de um clone do repositório, execute `uv tool install .` em vez disso.

## Adicionar o kernel do notebook

As células rodam no `.venv` mais próximo, na pasta do notebook ou acima. Adicione `ipykernel` a ele com um destes comandos:

```sh
uv add --dev ipykernel
# ou
uv pip install ipykernel
```

Sem um `.venv`, o Zoshyt usa o kernel Jupyter indicado no notebook. Você pode pular esta etapa se só usa `zoshyt watch`.

## Abra o primeiro painel

Divida o seu terminal. No novo painel, vá até o projeto e execute um destes:

```sh
zoshyt watch               # o que o agente cria neste projeto
zoshyt open notes.ipynb    # ou um notebook; o arquivo ainda não precisa existir
```

Para experimentar sem um agente, execute isto em outro painel:

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

Depois [conte ao seu agente](/docs/tell-your-agent/) sobre o painel, uma vez por projeto.

## Usar no Herdr

O [Herdr](https://herdr.dev) pode abrir o painel para você. Com o Zoshyt instalado, adicione o plugin:

```sh
herdr plugin install turman17/zoshyt
```

Associe uma tecla na configuração do Herdr:

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

A tecla abre o `zoshyt watch` à direita do painel em foco, na pasta desse painel. Aperte `q` para fechar.

## Atualizar e remover

| | Homebrew | uv |
|---|---|---|
| Atualizar | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Remover | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

Quando um painel abre, ele pergunta ao GitHub, em segundo plano, qual é o número da versão mais recente. Se a sua for mais antiga, ele mostra uma linha. A requisição não diz nada sobre você ou o seu projeto, mas o GitHub vê o seu endereço IP, como em qualquer requisição. Para desligar, defina `ZOSHYT_NO_UPDATE_CHECK=1`.

## Próximos passos

- [Observar um projeto](/docs/watch/)
- [Usar o notebook ao vivo](/docs/notebook/)
