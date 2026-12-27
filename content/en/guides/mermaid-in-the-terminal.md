---
title: "Mermaid diagrams in the terminal: how to view them"
description: "View Mermaid diagrams without a browser: text output with mermaid-ascii, PNG with mermaid-cli, or a live pane."
h1: "Mermaid diagrams in the terminal"
updated: 2026-12-27
---

To view a Mermaid diagram in the terminal, choose one of three ways. Turn it into text characters with mermaid-ascii, render a PNG with mermaid-cli and display it, or keep a `zoshyt watch` pane open that draws each new diagram. Text needs no graphics; pictures need a terminal with image support.

## A sample diagram

Save this as `flow.mmd`:

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![A flowchart from left to right: Order leads to the question Milk left?. Yes leads to Make drink, no leads to Buy milk and then to Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "The sample as Zoshyt draws it, in the colors of a dark terminal.")

## Way 1: draw it with characters

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) renders diagrams as box characters.

```sh
mermaid-ascii --file flow.mmd
```

It needs no image support, so it also works over SSH. It does not cover every kind of Mermaid diagram, so check its README for yours.

## Way 2: render a PNG and display it

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) is the command line tool from the Mermaid project. It writes SVG, PNG or PDF files.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

Then show the PNG with a viewer such as [timg](https://github.com/hzeller/timg) or [chafa](https://github.com/hpjansson/chafa):

```sh
timg flow.png
```

This gives you a picture file that you can also put in a document or a pull request. The cost is two commands after every change.

## Way 3: a pane that draws diagrams as they change

[Zoshyt](/docs/install/) watches your project. It draws `.mmd` and `.mermaid` files, and `mermaid` code blocks in Markdown files, when they are created or changed while the pane is open.

```sh
zoshyt watch
```

Leave it open beside your editor or agent. You can also send a diagram in a note:

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![A note in the Zoshyt pane with two boxes, Order and Make drink, joined by an arrow.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "The note from this command: the pane shows the diagram, not its code.")

Press `z` to see the text with its diagram over the whole pane. A broken diagram stays as code, with a line that says why.

The checked kinds are flowchart, sequence, class, state, ER, Gantt and mind map. You need a terminal with the Kitty graphics protocol, such as Ghostty, kitty or WezTerm. Without images, diagrams stay as code, and `z` or a click opens the drawing in Preview, or on Linux in your image viewer. On Linux you also need a common font such as DejaVu Sans; the pictures there were checked in kitty. There is no Windows version.

## Which diagram size works

A terminal pane is small, so keep diagrams small. A flowchart with a few boxes reads well. A wide sequence with many participants may shrink until its labels are hard to read. Split a large design into two or three diagrams, one per question. Try `flowchart TD` for a top to bottom layout when your pane is narrow. Short labels help too, because long text makes every box wider and the whole picture smaller.

![The sample flowchart from top to bottom in a narrow pane, with labels that are easy to read.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "The same sample with `flowchart TD`, in a pane only 26 characters wide.")

## When a browser is better

Sometimes the terminal is the wrong place. GitHub [draws Mermaid blocks](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) in Markdown files, issues and pull requests. For a diagram you share with a team, a push is enough. The [Mermaid website](https://mermaid.js.org) documents the syntax.

## Compare the ways

| Way | Needs image support | Updates by itself | Output |
|---|---|---|---|
| mermaid-ascii | no | no | text |
| mermaid-cli and a viewer | for a sharp picture | no | SVG, PNG, PDF |
| zoshyt watch | yes | yes | picture in the pane |
| GitHub | no, uses a browser | on push | web page |

## Diagrams from a coding agent

Agents such as Claude Code often explain a design with a Mermaid block. To see it drawn, ask the agent to save it as a `.mmd` file, or to post it with `zoshyt post`. The [text for your agent](/docs/tell-your-agent/) asks for diagrams in notes where a picture explains better than words.

## Questions

### Can I see Mermaid without installing Node?

Yes. mermaid-ascii ships as a binary, and Zoshyt installs with Homebrew or uv. mermaid-cli is installed with npm.

### Why does my diagram stay as code in Zoshyt?

It is broken or too large, your terminal cannot show images, or a Linux system has no common font. In a terminal without images there is no message. In the other cases a line says why.

### Do custom colors work?

Zoshyt draws in your terminal's colors. A theme or colors that the diagram sets itself are kept.
