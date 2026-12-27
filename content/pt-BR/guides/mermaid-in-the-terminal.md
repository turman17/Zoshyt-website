---
title: "Diagramas Mermaid no terminal: como visualizar"
description: "Veja diagramas Mermaid sem navegador: texto com mermaid-ascii, PNG com mermaid-cli ou um painel ao vivo."
h1: "Diagramas Mermaid no terminal"
updated: 2026-12-27
---

Para ver um diagrama Mermaid no terminal, escolha um de três caminhos. Transforme-o em caracteres de texto com o mermaid-ascii, gere um PNG com o mermaid-cli e exiba, ou deixe aberto um painel `zoshyt watch` que desenha cada diagrama novo. Texto não precisa de gráficos; imagens precisam de um terminal com suporte a imagens.

## Um diagrama de exemplo

Salve isto como `flow.mmd`:

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![Um fluxograma da esquerda para a direita: Order leva à pergunta Milk left?. Yes leva a Make drink, no leva a Buy milk e depois a Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "O exemplo como o Zoshyt o desenha, com as cores de um terminal escuro.")

## Caminho 1: desenhar com caracteres

O [mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) desenha diagramas com caracteres de caixa.

```sh
mermaid-ascii --file flow.mmd
```

Não precisa de suporte a imagens, então também funciona por SSH. Ele não cobre todo tipo de diagrama Mermaid, então confira o README dele para o seu.

## Caminho 2: gerar um PNG e exibir

O [mermaid-cli](https://github.com/mermaid-js/mermaid-cli) é a ferramenta de linha de comando do projeto Mermaid. Ele grava arquivos SVG, PNG ou PDF.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

Depois mostre o PNG com um visualizador como [timg](https://github.com/hzeller/timg) ou [chafa](https://github.com/hpjansson/chafa):

```sh
timg flow.png
```

Isso dá um arquivo de imagem que você também pode colocar em um documento ou pull request. O custo são dois comandos a cada mudança.

## Caminho 3: um painel que desenha diagramas quando mudam

O [Zoshyt](/docs/install/) observa o seu projeto. Ele desenha arquivos `.mmd` e `.mermaid`, e blocos de código `mermaid` em arquivos Markdown, quando são criados ou alterados com o painel aberto.

```sh
zoshyt watch
```

Deixe-o aberto ao lado do editor ou do agente. Você também pode enviar um diagrama em uma nota:

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![Uma nota no painel do Zoshyt com duas caixas, Order e Make drink, ligadas por uma seta.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "A nota deste comando: o painel mostra o diagrama, não o código.")

Aperte `z` para ver o texto com o diagrama no painel inteiro. Um diagrama quebrado continua como código, com uma linha que diz o motivo.

Os tipos verificados são fluxograma, sequência, classes, estados, ER, Gantt e mapa mental. Você precisa de um terminal com o protocolo Kitty graphics, como Ghostty, kitty ou WezTerm. Sem imagens, os diagramas continuam como código, e `z` ou um clique abre o desenho no Pré-Visualização, ou no Linux no seu visualizador de imagens. No Linux você também precisa de uma fonte comum como DejaVu Sans; lá as imagens foram conferidas no kitty. Não há versão para Windows.

## Que tamanho de diagrama funciona

Um painel de terminal é pequeno, então faça diagramas pequenos. Um fluxograma com poucas caixas se lê bem. Uma sequência larga com muitos participantes pode encolher até os rótulos ficarem difíceis de ler. Divida um design grande em dois ou três diagramas, um por pergunta. Experimente `flowchart TD` para um layout de cima para baixo quando o painel for estreito. Rótulos curtos também ajudam, porque texto longo alarga todas as caixas e diminui a imagem inteira.

![O fluxograma de exemplo de cima para baixo em um painel estreito, com rótulos fáceis de ler.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "O mesmo exemplo com `flowchart TD`, em um painel com apenas 26 caracteres de largura.")

## Quando o navegador é melhor

Às vezes o terminal é o lugar errado. O GitHub [desenha blocos Mermaid](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) em arquivos Markdown, issues e pull requests. Para um diagrama que você compartilha com o time, um push basta. O [site do Mermaid](https://mermaid.js.org) documenta a sintaxe.

## Compare os caminhos

| Caminho | Precisa de suporte a imagens | Atualiza sozinho | Saída |
|---|---|---|---|
| mermaid-ascii | não | não | texto |
| mermaid-cli e um visualizador | para uma imagem nítida | não | SVG, PNG, PDF |
| zoshyt watch | sim | sim | imagem no painel |
| GitHub | não, usa um navegador | no push | página web |

## Diagramas de um agente de código

Agentes como o Claude Code costumam explicar um design com um bloco Mermaid. Para vê-lo desenhado, peça ao agente que o salve como arquivo `.mmd`, ou o publique com `zoshyt post`. O [texto para o seu agente](/docs/tell-your-agent/) pede diagramas nas notas quando uma imagem explica melhor que palavras.

## Perguntas

### Consigo ver Mermaid sem instalar o Node?

Sim. O mermaid-ascii é distribuído como binário, e o Zoshyt é instalado com Homebrew ou uv. O mermaid-cli é instalado com npm.

### Por que meu diagrama continua como código no Zoshyt?

Ele está quebrado ou é grande demais, seu terminal não mostra imagens, ou um sistema Linux não tem uma fonte comum. Em um terminal sem imagens não há mensagem. Nos outros casos, uma linha diz o motivo.

### Cores personalizadas funcionam?

O Zoshyt desenha nas cores do seu terminal. Um tema ou cores que o próprio diagrama define são mantidos.
