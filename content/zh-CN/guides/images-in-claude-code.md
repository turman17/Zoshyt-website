---
title: "如何在 Claude Code 终端中查看图片"
description: "Claude Code 在部分终端中支持图片缩略图。在其他终端中，可以用侧边窗格或终端图片查看器查看绘图。"
h1: "在 Claude Code 中查看图片"
updated: 2026-12-26
---

先看看你用的是什么终端。较新的 Claude Code 会在 Ghostty、kitty 和 iTerm2 的全屏模式里显示缩略图。要在其他终端看图片，或让新绘图一直可见，可以在第二个窗格运行 `zoshyt watch`，也可以用终端图片查看器显示文件。

## Claude Code 自带的功能

[Claude Code 更新日志](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)列出了以下变化。

- 2.1.353 版在 Ghostty 和 kitty 的全屏会话记录中新增了图片缩略图，点击即可放大。
- 2.1.354 版为 iTerm2 3.7.9 及后续版本加了缩略图，在 tmux 中不可用。
- 使用第三方提供商时，这两种缩略图都不可用。

在输入框运行 `/tui fullscreen` 可切换到全屏渲染。在 Ghostty 和 kitty 中，可以用 `CLAUDE_CODE_IMAGE_THUMBNAILS=0` 关闭缩略图（见[环境变量](https://code.claude.com/docs/en/env-vars)）。

如果内置功能已能满足你的需要，就不用另装工具。如果终端不在列表中、你在 iTerm2 里用 tmux，或你想让脚本生成的图片一直留在会话旁边，可以考虑以下方法。

![Three terminal windows: a small plot inside the chat, a plot printed below a viewer command, and a side pane with two plots beside the chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Three places for a picture: inside the chat, below a viewer command, or in a pane beside the agent.")

## 方法一：运行查看器命令

终端图片查看器会在 shell 提示符处显示图片。请到另一个窗格运行查看器，避开智能体的聊天输入框。

| 工具 | 文档说明 |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | 在 kitty 中显示图片，可以透过 tmux 传递图片 |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | 在 WezTerm 和 iTerm2 中显示图片 |
| [`chafa`](https://github.com/hpjansson/chafa) | 支持终端图形或字符画 |
| [`timg`](https://github.com/hzeller/timg) | 使用 Sixel、Kitty 或 iTerm2 图形，否则显示块状字符 |
| [`viu`](https://github.com/atanunq/viu) | 使用 Sixel、iTerm2 或 Kitty，否则显示块状字符 |

```sh
wezterm imgcat plot.png
timg plot.png
```

如果你只想快速看一次，或通过 SSH 工作时不想额外运行监视项目的程序，这种方法最方便。

## 方法二：用窗格自动显示新图片

[Zoshyt](/docs/install/) 是智能体旁边的一个窗格。它会显示打开期间项目中新建或改动的 PNG、JPEG、GIF、WebP 和 SVG 图片。

```sh
brew trust turman17/tap        # 只需执行一次
brew install turman17/tap/zoshyt
zoshyt watch                   # 在项目的第二个窗格中运行
```

让 Claude 生成绘图并保存为文件。绘图会出现在窗格里，最新的排在底部。按 `z` 可铺满整个窗格。

![A card named plot.png in the Zoshyt pane, with a line plot that rises from 2 to 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "The plot from the Python example below, in the pane a moment after the script saved it.")

`build/` 等文件夹经常被 git 忽略，其中的文件不会自动显示。你可以手动发布这类文件。

```sh
zoshyt post build/plot.png
```

Zoshyt 需要 Ghostty、kitty 或 WezTerm 等支持 Kitty graphics 协议的终端。它支持 macOS 和 Linux，没有 Windows 版本。Linux 上还未在终端中检查过图片显示效果。请参阅[监视项目](/docs/watch/)。

## 方法三：在终端外打开文件

你也可以直接用系统的图片查看器。在 macOS 上运行下面的命令。

```sh
open plot.png
```

大多数 Linux 桌面可以用 `xdg-open plot.png`。只有几张图时这样很方便。如果智能体每隔几分钟就保存一张新图，反复打开会比较麻烦。

## 查看 Python 绘图

在终端工作时，绘图窗口容易错过，服务器上也没有屏幕供它显示。把图保存成文件，并让 Claude 也这么做。

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

分析数据时，你可以在[终端中运行笔记本](/guides/jupyter-in-the-terminal/)，绘图会显示在生成它的单元格下面。

## 按需要选择

| 需要 | 选择 |
|---|---|
| 在支持的终端中查看聊天里的图片 | Claude Code 缩略图 |
| 快速看一次单个文件 | 查看器命令 |
| 持续查看新绘图和图表 | 监视窗格 |
| 无需配置，按原尺寸查看图片 | 系统图片查看器 |

## 常见问题

### 为什么只看到文件名或占位文字？

你的终端或当前模式可能不支持图片显示。核对上面的列表，试试全屏渲染，也可以在普通 shell 里运行查看器命令。

### 在 tmux 中能用吗？

取决于工具。Claude Code 的 iTerm2 缩略图在 tmux 中不可用。kitty 文档指出，如果终端复用器不支持 kitty 的图片协议，图片可能无法显示。

### Claude 也能看图片吗？

Claude 会用自己的工具读取图片文件。查看器或 Zoshyt 窗格仅改变你看到的内容。
