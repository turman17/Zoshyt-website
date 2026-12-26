---
title: "在终端运行 Jupyter：.ipynb 工具"
description: "比较 euporie、netbook、Zoshyt 等工具，看看如何在终端中运行、编辑和阅读 Jupyter 笔记本。"
h1: "在终端中使用 Jupyter 笔记本"
updated: 2026-12-26
---

你可以直接在终端运行 Jupyter，无需浏览器。手动编辑笔记本可以用 euporie 或 netbook。想看着编程智能体编写和执行单元格，可以用 Zoshyt。需要把笔记本转成脚本或 Markdown 时，可以用 nbconvert。显示绘图需要终端支持图片。

## 工具速览

| 工具 | 适用场景 | 可在程序内编辑 |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | 完整的 Jupyter 终端工作环境 | 可以 |
| [netbook](https://github.com/lyovushka/netbook) | 近似经典笔记本的操作体验 | 可以 |
| [Zoshyt](https://github.com/turman17/zoshyt) | 和编程智能体共用内核 | 不可以 |
| [nbtui](https://github.com/chentoast/nbtui) | 阅读已保存的笔记本。仓库已归档，最后一次变更在 2021 年 | 不可以 |
| [nbconvert](https://github.com/jupyter/nbconvert) | 转换笔记本格式 | 不可以 |

## euporie

euporie 将自己描述为在终端中使用的 Jupyter 交互式计算环境。它提供笔记本应用、控制台、预览工具和管理中心。其 [README](https://github.com/joouha/euporie) 推荐在 SSH 服务器和容器中使用。

如果你自己编写和编辑单元格，还想使用控制台之类的功能，可以选它。

## netbook

netbook 希望提供与经典 Jupyter Notebook 相近的操作体验。它的 [README](https://github.com/lyovushka/netbook) 列出了 kitty、iTerm2、WezTerm、Ghostty 等支持显示图片的终端，也提供了免安装试用方法。

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

如果你熟悉经典笔记本的按键，希望在终端中沿用，可以选它。

## Zoshyt

把 Zoshyt 开在一个窗格里，智能体就能通过 shell 命令修改笔记本。

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![A notebook cell in the Zoshyt pane: Python code that makes a table with pandas, and the table with seven rows below it.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "A cell and its output in the pane, from the data analysis example.")

你和智能体共用一个 Python 内核。你可以用 `r` 执行单元格，窗格内无法编辑单元格。Zoshyt 在 macOS 和 Linux 上仅支持 Python 内核。在支持 Kitty graphics 协议的终端里，它能显示绘图。不支持交互式控件、HTML 或 LaTeX 输出。

![The agent and the Zoshyt pane both point to one kernel, and the kernel points to the file notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "The agent and you use the same kernel, so you see the same variables. Outputs are saved in the notebook file.")

如果你想了解智能体在笔记本里做了什么，可以选它。完整按键说明见[运行中的笔记本](/docs/notebook/)。

## 只阅读笔记本

如果只是快速查看，可能用不着另外的应用。[nbconvert](https://github.com/jupyter/nbconvert) 能把笔记本转换为 Markdown 或脚本。

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui 是一款能在 kitty 中显示绘图的查看器。仓库已归档，最后一次变更在 2021 年，因此不必期待后续修复。

## 通过 SSH 使用 Jupyter

如果你的代码在服务器上，终端工具可以省去浏览器所需的端口转发。把工具装在服务器上，与 Python 环境放在一起。图片会以终端图形传输，因此需要本地终端支持显示它们。

![A server holds the notebook and the kernel. Data goes over SSH to a terminal, which shows a plot.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "The notebook and its kernel stay on the server. Your own terminal draws the plot.")

在 tmux 中能否显示图片，取决于工具和 tmux 的配置。netbook 的 README 说明，经过配置后可以在 tmux 中使用。

## Git 和笔记本文件

在终端中工作时经常会用到 git。`.ipynb` 是 JSON 文件，可以包含绘图等输出，所以 diff 容易变长。请检查你要提交的内容。为了方便审阅，可以用 nbconvert 将笔记本转为脚本，再比较脚本的变化。推送前要检查输出是否含密钥或隐私数据，因为输出会保存在文件中。

## 选择前先确认需要什么

- 要手动编辑单元格吗？选择 euporie 或 netbook。
- 由智能体来编辑吗？选择 Zoshyt。
- 要用 R 或 Julia 吗？Zoshyt 只运行 Python，请使用其他工具。
- 需要交互式控件吗？继续用浏览器中的 JupyterLab。

JupyterLab 无法识别 Zoshyt 的文件锁。如果同时在两个工具里打开同一个笔记本，一方可能覆盖另一方的改动。

## 常见问题

### 可以用现有的 .ipynb 文件吗？

可以。这些工具都读取标准笔记本文件。Zoshyt 保留普通的 `.ipynb` 格式，所以之后可以用 Jupyter 打开。

### 所有终端都能显示绘图吗？

你需要能显示图片的终端。Zoshyt 使用 Kitty graphics 协议。没有该协议时，绘图会用一行占位文字代替。请参阅[能显示图片的终端](/articles/terminals-that-show-images/)。

### 还需要安装 Jupyter 吗？

Zoshyt 需要在项目中安装 `ipykernel`，无需安装 JupyterLab 网页应用。

```sh
uv add --dev ipykernel
```
