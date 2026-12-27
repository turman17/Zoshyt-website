---
title: "Terminais com imagens: Kitty, Sixel, iTerm2"
description: "Quais terminais desenham imagens, e por qual protocolo: Kitty graphics, Sixel ou imagens inline do iTerm2."
h1: "Terminais que mostram imagens"
updated: 2026-12-27
---

Terminais mostram imagens por três protocolos principais: Kitty graphics, Sixel e imagens inline do iTerm2. Ghostty e kitty usam o protocolo Kitty, iTerm2 e WezTerm aceitam vários, e o Windows Terminal aceita Sixel. Um programa precisa falar um protocolo que o seu terminal entenda.

## Os três protocolos

**Kitty graphics** vem do terminal kitty. Um programa envia pixels com códigos de escape especiais. A [página do protocolo](https://sw.kovidgoyal.net/kitty/graphics-protocol/) também lista outros terminais que o implementam.

**Sixel** é um formato mais antigo que codifica uma imagem como caracteres de texto. Ferramentas como o [chafa](https://github.com/hpjansson/chafa) podem produzir gráficos de terminal, inclusive deste tipo.

**Imagens inline do iTerm2** são o [código de escape](https://iterm2.com/documentation-images.html) próprio do iTerm2. O script `imgcat` dele mostra imagens.

Os protocolos não são intercambiáveis. Uma ferramenta que só escreve Kitty graphics não desenha nada útil em um terminal que só conhece Sixel.

![Um programa envia Kitty graphics a um terminal que entende Kitty, e um gráfico aparece. Outro envia Sixel ao mesmo tipo de terminal, e não há imagem.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "A imagem só aparece se o programa e o terminal usam o mesmo protocolo.")

## Qual terminal tem o quê

| Terminal | Kitty graphics | Sixel | Imagens do iTerm2 |
|---|---|---|---|
| kitty | sim | não | |
| Ghostty | sim | não | |
| WezTerm | sim | sim, experimental | sim |
| iTerm2 | sim | sim | sim |
| Konsole | sim | sim | |
| Warp | sim | não | sim |
| foot | | sim | |
| Windows Terminal (1.22 ou mais novo) | | sim | |
| xterm | | sim | |
| Terminal do VS Code | | sim, com uma configuração | |

Uma célula vazia significa que não confirmamos, não que o recurso falte.

Fontes: o suporte a Kitty graphics vem da [página do protocolo do kitty](https://sw.kovidgoyal.net/kitty/graphics-protocol/). A situação do Sixel vem do [Are We Sixel Yet?](https://www.arewesixelyet.com/). A [lista de recursos](https://wezterm.org/features.html) do WezTerm cita os três protocolos. O suporte do Windows Terminal a Sixel foi [anunciado na versão 1.22](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

Para o VS Code, o Are We Sixel Yet? diz que é preciso ativar `terminal.integrated.enableImages`. Ele também informa que o Terminal.app da Apple e o GNOME Terminal não aceitam Sixel.

## Confira o seu terminal

O teste mais rápido é usar um visualizador em qualquer arquivo PNG.

```sh
kitten icat photo.png        # no kitty
wezterm imgcat photo.png     # no WezTerm
timg photo.png               # escolhe o método sozinho
viu photo.png                # escolhe o método sozinho
```

O [timg](https://github.com/hzeller/timg) e o [viu](https://github.com/atanunq/viu) recorrem a caracteres de bloco quando nenhum protocolo está disponível. Então uma imagem grosseira e em blocos significa que a ferramenta não encontrou um.

## Multiplexadores e SSH

Por SSH, as imagens viajam como códigos de escape, então quem as desenha é o seu terminal local. A máquina remota só precisa do programa que as escreve.

O tmux fica entre o programa e o terminal. A documentação do kitty avisa que o protocolo pode não funcionar dentro do tmux ou do screen se o multiplexador não o suportar, e o `kitten icat` tem um modo de repasse. Segundo o Are We Sixel Yet?, o tmux aceita Sixel quando compilado com `--enable-sixel`. O Zellij aceita Sixel desde a versão 0.31.0, pela mesma fonte.

![Duas linhas, cada uma com um programa, o tmux e um terminal. Na primeira, o tmux repassa a imagem e um gráfico aparece. Na segunda não, e o terminal fica vazio.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "O tmux precisa repassar a imagem. Se não repassar, seu terminal nunca a recebe.")

Se as imagens somem dentro de um multiplexador, teste uma vez fora dele.

## O que isso significa para agentes de código

O Claude Code passou a mostrar miniaturas de imagens no modo de tela cheia no Ghostty, kitty e iTerm2, segundo o [changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md). Os limites estão em [ver imagens no Claude Code](/guides/images-in-claude-code/).

O [Zoshyt](/docs/install/), um painel lateral para agentes, precisa do protocolo Kitty graphics para desenhar gráficos. Citamos Ghostty, kitty e WezTerm para ele. Outros terminais da coluna Kitty podem funcionar, mas não confirmamos. Sem o protocolo, um gráfico vira uma única linha, e `z` ou um clique o abre no Pré-Visualização do macOS, ou no seu visualizador de imagens no Linux. O Zoshyt roda no macOS e no Linux; no Linux as imagens foram conferidas no kitty.

## Como escolher um terminal

- Você quer o protocolo Kitty: kitty, Ghostty, WezTerm, iTerm2, Konsole ou Warp.
- Você precisa de Sixel para ferramentas antigas: WezTerm, iTerm2, Konsole, foot, xterm ou Windows Terminal.
- Você trabalha principalmente por SSH no tmux: teste a sua configuração exata antes de depender dela.

Imagens são um motivo entre muitos para escolher um terminal. Se você gosta do atual, um visualizador com alternativa em texto pode bastar.

## Perguntas

### Por que meu terminal mostra caracteres estranhos em vez de uma imagem?

O programa pode ter enviado um protocolo que o seu terminal não entende. Use um visualizador que recorra a caracteres de bloco, ou um terminal da tabela.

### Sixel ou Kitty é melhor?

Depende das suas ferramentas. Veja qual protocolo o programa escreve e escolha um terminal que o leia. WezTerm, iTerm2 e Konsole leem os dois.

### Imagens funcionam no terminal do VS Code?

Sixel funciona, depois de ativar a configuração citada acima. Uma ferramenta que precise do protocolo Kitty pode não desenhar ali.
