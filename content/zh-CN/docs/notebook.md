---
title: "zoshyt open：在终端运行笔记本"
description: "在终端打开 .ipynb，和编程智能体共用一个 Python 内核，通过快捷键和命令执行单元格、查看绘图和其他输出。"
h1: "运行中的笔记本"
updated: 2026-12-26
---

`zoshyt open notes.ipynb` 会在终端显示运行中的 Jupyter 笔记本。编程智能体通过 shell 命令添加和执行单元格，你可以即时看到它们。你们共用一个 Python 内核，变量会在单元格之间保留。文件仍采用标准的 `.ipynb` 格式。

```sh
zoshyt open notes.ipynb    # 文件可以尚未创建
```

## 开始前的准备

把 `ipykernel` 加到项目环境中。

```sh
uv add --dev ipykernel
```

单元格在距离笔记本最近的 `.venv` 中运行，查找范围是笔记本所在目录及其上层目录。如果找不到，Zoshyt 就用笔记本指定的 Jupyter 内核。仅支持 Python 内核。查看绘图需要支持 Kitty graphics 协议的终端。其他终端会用一行占位文字代替绘图。请参阅[安装说明](/docs/install/)。

## 添加和执行单元格

单元格从 1 开始编号。源代码从标准输入读取。

```sh
zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
print("hello")
EOF
```

| 命令 | 操作 |
|---|---|
| `zoshyt add FILE [--run] [--about TEXT]` | 在末尾添加代码单元格，并打印编号 |
| `zoshyt add FILE --markdown` | 在末尾添加文本单元格 |
| `zoshyt edit FILE N [--about TEXT]` | 替换单元格的源代码并清空输出 |
| `zoshyt run FILE N` | 执行单元格，保存输出并打印文本 |
| `zoshyt run FILE --all` | 在新内核中执行所有单元格，在第一次失败时停止 |
| `zoshyt show FILE [N]` | 打印源代码和输出，并将绘图保存为 PNG 文件 |
| `zoshyt show FILE --selected` | 对窗格中选中的单元格执行同样的操作 |
| `zoshyt stop FILE` | 停止内核 |

单元格执行失败时，命令以状态码 1 退出。执行被中断时，状态码为 130。

## 按键

| 按键 | 操作 |
|---|---|
| `j` / `k` | 下一个或上一个单元格 |
| `↑` `↓` `PgUp` `PgDn` | 滚动 |
| `g` / `G` | 跳到顶部或底部 |
| `r` | 执行选中的单元格 |
| `i` | 取消队列中第一个由 `r` 发起的执行。如果没有排队项，就中断正在执行的单元格 |
| `enter` | 在选中单元格的解读和代码之间切换 |
| `c` | 在所有单元格的代码和解读之间切换 |
| `z` | 在整个窗格中打开绘图、图表、长表格或长文本 |
| `q` 或 `Ctrl+C` | 退出，内核继续运行 |

页面显示表格的前 20 行。长文本显示开头和结尾各 10 行。异常堆栈始终完整显示。

## 通俗的代码解读

按 `c` 可以用几句话了解每个单元格的用途。解读由 AI 编写，数量之类的细节可能有误，采信之前请检查代码。

解读功能需要安装 `claude` 命令并登录。它使用 Haiku 或你为 `claude` 配置的提供商。按 `c` 会把尚无解读的单元格代码发送到 Anthropic 或该提供商。如果代码处于隐藏状态，新增或改动单元格也会触发发送。发送的是单元格前 8,000 个字符的原始代码，包括其中写入的密钥。输出不会发送。用 `zoshyt open FILE --no-ai` 可以关闭此功能。

## 限制

- JupyterLab 无法识别 Zoshyt 的文件锁。如果同时在两个工具里打开同一个笔记本，一方可能覆盖另一方的改动。
- 窗格中无法编辑，不支持交互式控件、HTML 或 LaTeX 输出。
- 一次只能执行一个单元格。在另一个单元格执行期间启动的单元格会排队等待。
- 内核会持续运行，直到执行 `zoshyt stop`，或内核中的代码将它停止。

如需对比其他工具，请参阅[在终端使用 Jupyter](/guides/jupyter-in-the-terminal/)。
