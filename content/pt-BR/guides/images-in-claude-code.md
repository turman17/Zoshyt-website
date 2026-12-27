---
title: "Como ver imagens no terminal do Claude Code"
description: "O Claude Code mostra miniaturas em alguns terminais. Nos outros, abra os gráficos em um painel ou com um visualizador."
h1: "Ver imagens no Claude Code"
updated: 2026-12-27
---

Para ver imagens no Claude Code, primeiro confira o seu terminal. Versões recentes mostram miniaturas no modo de tela cheia no Ghostty, kitty e iTerm2. Nos outros casos, ou para manter cada gráfico novo à vista, use um segundo painel com `zoshyt watch`, ou imprima o arquivo com um visualizador de imagens de terminal.

## O que o Claude Code faz sozinho

O [changelog do Claude Code](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) diz:

- a versão 2.1.353 adicionou miniaturas de imagens à transcrição em tela cheia no Ghostty e no kitty, e dá para clicar em uma para ampliar
- a versão 2.1.354 as adicionou no iTerm2 3.7.9 ou mais novo, mas não no tmux
- nenhuma das duas funciona com provedores de terceiros

Execute `/tui fullscreen` no prompt para mudar para a renderização em tela cheia. `CLAUDE_CODE_IMAGE_THUMBNAILS=0` desliga as miniaturas no Ghostty e no kitty ([variáveis de ambiente](https://code.claude.com/docs/en/env-vars)).

Se isso cobre o seu caso, não precisa de mais nada. Pode não cobrir se o seu terminal não está na lista, se você usa tmux com iTerm2, ou se quer que as imagens gravadas por um script fiquem na tela ao lado da conversa.

![Três janelas de terminal: um gráfico pequeno dentro do chat, um gráfico impresso abaixo do comando de um visualizador e um painel lateral com dois gráficos ao lado do chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Três lugares para uma imagem: dentro do chat, abaixo do comando de um visualizador ou em um painel ao lado do agente.")

## Opção 1: um comando visualizador

Um visualizador de imagens de terminal imprime uma imagem no prompt do seu shell. Execute-o em outro painel, não dentro do chat do agente.

| Ferramenta | O que diz a documentação |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | mostra imagens no kitty; consegue repassá-las pelo tmux |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | mostra imagens no WezTerm, também no iTerm2 |
| [`chafa`](https://github.com/hpjansson/chafa) | usa gráficos de terminal ou arte com caracteres |
| [`timg`](https://github.com/hzeller/timg) | usa gráficos Sixel, Kitty ou iTerm2; senão, blocos de caracteres |
| [`viu`](https://github.com/atanunq/viu) | usa Sixel, iTerm2 ou Kitty; senão, caracteres de bloco |

```sh
wezterm imgcat plot.png
timg plot.png
```

É a melhor escolha para uma olhada rápida, ou por SSH quando você não quer mais um programa observando o projeto.

## Opção 2: um painel que mostra imagens novas sozinho

O [Zoshyt](/docs/install/) é um painel ao lado do seu agente. Ele mostra as imagens criadas ou alteradas no projeto enquanto está aberto: PNG, JPEG, GIF, WebP e SVG.

```sh
brew trust turman17/tap        # uma vez
brew install turman17/tap/zoshyt
zoshyt watch                   # no seu projeto, em um segundo painel
```

Peça ao Claude que faça um gráfico e salve como arquivo. Ele aparece no painel, os mais novos embaixo. Aperte `z` para abri-lo no painel inteiro.

![Um cartão chamado plot.png no painel do Zoshyt, com um gráfico de linha que sobe de 2 a 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "O gráfico do exemplo em Python abaixo, no painel um instante depois de o script salvá-lo.")

Algumas pastas, como `build/`, costumam ser ignoradas pelo git, e o Zoshyt não mostra os arquivos delas sozinho. Publique um arquivo desses:

```sh
zoshyt post build/plot.png
```

O Zoshyt desenha imagens em terminais com o protocolo Kitty graphics, como Ghostty, kitty ou WezTerm. Nos outros, `z` ou um clique abre a imagem no Pré-Visualização, ou no Linux no seu visualizador de imagens. Roda no macOS e no Linux, não no Windows. No Linux as imagens foram conferidas no kitty. Veja [observar um projeto](/docs/watch/).

## Opção 3: abrir o arquivo fora do terminal

O visualizador de imagens do sistema sempre funciona. No macOS:

```sh
open plot.png
```

Na maioria dos desktops Linux, use `xdg-open plot.png`. Serve para poucas imagens. Fica cansativo quando o agente salva um gráfico novo a cada poucos minutos.

## Gráficos a partir do Python

Em um fluxo de trabalho no terminal, é fácil perder uma janela de gráfico, e um servidor não tem tela para ela. Salve a figura em um arquivo e peça ao Claude que faça o mesmo:

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

Para trabalho com dados, um [notebook ao vivo no terminal](/guides/jupyter-in-the-terminal/) mostra os gráficos embaixo da célula que os criou.

## Qual escolher

| Você quer | Escolha |
|---|---|
| imagens que façam parte do chat, em um terminal compatível | as miniaturas do Claude Code |
| uma olhada em um arquivo | um comando visualizador |
| cada gráfico e diagrama novo à vista | um painel de observação |
| uma imagem em tamanho real, sem configuração | o visualizador do sistema |

## Perguntas

### Por que vejo só um nome de arquivo ou um marcador?

Seu terminal ou seu modo talvez não desenhe imagens. Confira a lista acima, tente a renderização em tela cheia e experimente um comando visualizador em um shell comum.

### Isso funciona dentro do tmux?

Depende da ferramenta. As miniaturas do Claude Code no iTerm2 ficam desligadas no tmux. A documentação do kitty diz que o protocolo de imagens dele pode não funcionar dentro de um multiplexador que não o suporte.

### O Claude também consegue ver as imagens?

O Claude lê arquivos de imagem com as próprias ferramentas. Um visualizador ou um painel do Zoshyt muda só o que você vê.
