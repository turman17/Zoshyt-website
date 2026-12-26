---
title: "哪些终端能显示图片：Kitty、Sixel、iTerm2"
description: "查看哪些终端能显示图片，以及各终端支持 Kitty graphics、Sixel 或 iTerm2 内嵌图片中的哪些协议。"
h1: "能显示图片的终端"
updated: 2026-12-26
---

终端显示图片主要使用三种协议：Kitty graphics、Sixel 和 iTerm2 内嵌图片。Ghostty 和 kitty 使用 Kitty 协议，iTerm2 和 WezTerm 支持多种协议，Windows Terminal 支持 Sixel。程序必须使用你的终端能识别的协议。

## 三种协议

**Kitty graphics** 出自 kitty 终端。程序通过特殊的转义序列发送像素。[协议页面](https://sw.kovidgoyal.net/kitty/graphics-protocol/)也列出了实现该协议的其他终端。

**Sixel** 是一种较早的格式，用文本字符编码图片。[chafa](https://github.com/hpjansson/chafa) 等工具可以生成包括 Sixel 在内的终端图形。

**iTerm2 内嵌图片**使用 iTerm2 自己的[转义序列](https://iterm2.com/documentation-images.html)。它的 `imgcat` 脚本可以显示图片。

这几种协议不能互换。只输出 Kitty graphics 的工具，在只支持 Sixel 的终端里无法正常显示图片。

![A program sends Kitty graphics to a terminal that knows Kitty, and a plot appears. Another sends Sixel to the same kind of terminal, and there is no picture.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "The picture appears only if the program and the terminal use the same protocol.")

## 各终端支持的协议

| 终端 | Kitty graphics | Sixel | iTerm2 图片 |
|---|---|---|---|
| kitty | 支持 | 不支持 | |
| Ghostty | 支持 | 不支持 | |
| WezTerm | 支持 | 实验性支持 | 支持 |
| iTerm2 | 支持 | 支持 | 支持 |
| Konsole | 支持 | 支持 | |
| Warp | 支持 | 不支持 | 支持 |
| foot | | 支持 | |
| Windows Terminal（1.22 及更高版本） | | 支持 | |
| xterm | | 支持 | |
| VS Code 终端 | | 配置后支持 | |

空白表示支持情况尚未确认。

Kitty graphics 的支持情况来自 [kitty 的协议页面](https://sw.kovidgoyal.net/kitty/graphics-protocol/)，Sixel 的支持情况来自 [Are We Sixel Yet?](https://www.arewesixelyet.com/)。WezTerm 的[功能列表](https://wezterm.org/features.html)列出了三种协议。Windows Terminal 的 Sixel 支持是在 [1.22 版发布时公布的](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/)。

根据 Are We Sixel Yet?，VS Code 需要开启 `terminal.integrated.enableImages`。该网站还指出，Apple 的 Terminal.app 和 GNOME Terminal 不支持 Sixel。

## 检查你的终端

最快的办法是随便找一个 PNG 文件，用查看器打开它。

```sh
kitten icat photo.png        # 在 kitty 中运行
wezterm imgcat photo.png     # 在 WezTerm 中运行
timg photo.png               # 自动选择显示方式
viu photo.png                # 自动选择显示方式
```

[timg](https://github.com/hzeller/timg) 和 [viu](https://github.com/atanunq/viu) 找不到可用协议时，会用块状字符显示图片。画面由粗大的方块组成，就说明工具没有找到可用的图片协议。

## 终端复用器和 SSH

通过 SSH 时，图片会以转义序列传输，由本地终端渲染。远程机器只需安装能输出这些序列的程序。

tmux 处在程序和终端之间。kitty 的文档指出，tmux 或 screen 如果不支持该协议，图片可能无法显示。`kitten icat` 有直通模式。根据 Are We Sixel Yet?，用 `--enable-sixel` 构建的 tmux 支持 Sixel。该网站也注明，Zellij 从 0.31.0 版起支持 Sixel。

![Two rows, each with a program, tmux and a terminal. In the first, tmux passes the picture on and a plot appears. In the second it does not, and the terminal stays empty.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux has to pass the picture on. If it does not, your terminal never gets it.")

如果图片在终端复用器里消失，可以到复用器外再试一次。

## 编程智能体的图片显示

根据 Claude Code 的[更新日志](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)，它已在 Ghostty、kitty 和 iTerm2 的全屏模式中加入图片缩略图。相关限制见[在 Claude Code 中查看图片](/guides/images-in-claude-code/)。

面向智能体的侧边窗格 [Zoshyt](/docs/install/) 需要 Kitty graphics 协议来显示绘图。文档列出了 Ghostty、kitty 和 WezTerm。表中 Kitty 一列的其他终端也可能可用，但还未验证。缺少这一协议时，绘图会变成一行占位文字。Zoshyt 支持 macOS 和 Linux，其中 Linux 尚未在终端中检查过图片显示效果。

## 如何选择终端

- 需要 Kitty 协议时，可以用 kitty、Ghostty、WezTerm、iTerm2、Konsole 或 Warp。
- 旧工具需要 Sixel 时，可以用 WezTerm、iTerm2、Konsole、foot、xterm 或 Windows Terminal。
- 如果你的工作主要通过 SSH 在 tmux 中完成，先在实际使用的环境里验证。

图片显示只是选择终端的条件之一。如果你喜欢现在的终端，用一个能回退到文本显示的查看器可能就够了。

## 常见问题

### 为什么终端显示奇怪的字符，没显示图片？

程序可能用了终端无法识别的协议。你可以用一个能回退到块状字符的查看器，也可以选用表中的终端。

### Sixel 和 Kitty 哪个更好？

要看你用什么工具。先确认程序输出哪种协议，再选择支持它的终端。WezTerm、iTerm2 和 Konsole 两种都支持。

### VS Code 终端能显示图片吗？

开启上面提到的设置后可以显示 Sixel。需要 Kitty 协议的工具可能无法显示图片。
