---
title: "如何在终端查看 Mermaid 图表"
description: "无需浏览器即可查看 Mermaid 图表：用 mermaid-ascii 显示文本，用 mermaid-cli 生成 PNG，或用实时窗格显示。"
h1: "在终端中查看 Mermaid 图表"
updated: 2026-12-26
---

在终端中查看 Mermaid 图表有三种方法。用 mermaid-ascii 把图表变成字符，用 mermaid-cli 生成 PNG 后显示，或打开 `zoshyt watch` 窗格让它显示每张新图表。文本不需要图形支持，查看图片则需要支持图片显示的终端。

## 图表示例

将下面的内容保存为 `flow.mmd`。

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![A flowchart from left to right: Order leads to the question Milk left?. Yes leads to Make drink, no leads to Buy milk and then to Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "The sample as Zoshyt draws it, in the colors of a dark terminal.")

## 方法一：用字符画图

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) 使用制表字符渲染图表。

```sh
mermaid-ascii --file flow.mmd
```

这种方法不需要图片支持，通过 SSH 也能用。它没有覆盖所有 Mermaid 图表类型，请在 README 中确认你要用的类型是否受支持。

## 方法二：生成并显示 PNG

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) 是 Mermaid 项目的命令行工具，可以生成 SVG、PNG 或 PDF 文件。

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

然后用 [timg](https://github.com/hzeller/timg) 或 [chafa](https://github.com/hpjansson/chafa) 等查看器显示 PNG。

```sh
timg flow.png
```

生成的图片文件也可以放进文档或拉取请求。每次改动之后需要重新执行两条命令。

## 方法三：用窗格自动显示变化的图表

[Zoshyt](/docs/install/) 会监视项目。窗格打开时，新增或改动的 `.mmd`、`.mermaid` 文件，以及 Markdown 文件中的 `mermaid` 代码块都会渲染成图表。

```sh
zoshyt watch
```

把窗格开在编辑器或智能体旁边。你也可以在笔记中发布图表。

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![A note in the Zoshyt pane with two boxes, Order and Make drink, joined by an arrow.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "The note from this command: the pane shows the diagram, not its code.")

按 `z` 就能让文字和图表铺满窗格。有错误的图表会保留为代码，并附一行说明原因。

已验证的类型有流程图、时序图、类图、状态图、ER 图、甘特图和思维导图。你需要支持 Kitty graphics 协议的终端，例如 Ghostty、kitty 或 WezTerm。终端无法显示图片时，图表会保留为代码。在 Linux 上还需要 DejaVu Sans 等常用字体，且尚未在终端内检查过图片显示效果。没有 Windows 版。

## 图表多大合适

终端窗格通常不大，图表也应尽量小巧。只有几个方框的流程图很好读。参与者很多的横向时序图缩小后，标签可能很难辨认。可以把复杂设计分成两三张图，每张图回答一个问题。如果窗格很窄，试试用 `flowchart TD` 从上到下布局。标签也可以写短一点，因为长文字会撑宽方框，让整张图缩得更小。

![The sample flowchart from top to bottom in a narrow pane, with labels that are easy to read.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "The same sample with `flowchart TD`, in a pane only 26 characters wide.")

## 什么时候用浏览器更方便

有时在浏览器中看会更方便。GitHub 会[渲染 Mermaid 代码块](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)，支持 Markdown 文件、议题和拉取请求。你只需推送改动，就能和团队共享图表。[Mermaid 网站](https://mermaid.js.org)有语法文档。

## 方法对比

| 方法 | 需要图片支持 | 自动更新 | 输出 |
|---|---|---|---|
| mermaid-ascii | 否 | 否 | 文本 |
| mermaid-cli 和查看器 | 要清晰地看图则需要 | 否 | SVG、PNG、PDF |
| zoshyt watch | 是 | 是 | 窗格中的图片 |
| GitHub | 否，使用浏览器 | 推送时 | 网页 |

## 查看编程智能体生成的图表

Claude Code 等智能体常用 Mermaid 代码块解释设计。要查看渲染结果，可以让智能体将代码保存为 `.mmd` 文件，或者通过 `zoshyt post` 发布。[给智能体的说明](/docs/tell-your-agent/)要求它在图片比文字更容易说清楚时，在笔记中加入图表。

## 常见问题

### 不安装 Node 也能看 Mermaid 吗？

可以。mermaid-ascii 提供独立的可执行文件，Zoshyt 可以通过 Homebrew 或 uv 安装。mermaid-cli 用 npm 安装。

### 为什么我的图表在 Zoshyt 里还是代码？

图表可能有错误或太大，也可能是终端不支持图片，或者 Linux 系统缺少常用字体。如果终端不能显示图片，就不会提示。其他情况会用一行文字说明原因。

### 支持自定义颜色吗？

Zoshyt 使用终端配色来绘制图表。如果图表指定了主题或颜色，也会予以保留。
