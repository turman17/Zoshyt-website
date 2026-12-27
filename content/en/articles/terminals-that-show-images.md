---
title: "Terminals that show images: Kitty, Sixel, iTerm2"
description: "Which terminals draw pictures, and by which protocol: Kitty graphics, Sixel or iTerm2 inline images."
h1: "Terminals that can show images"
updated: 2026-12-27
---

Terminals show images through three main protocols: Kitty graphics, Sixel and iTerm2 inline images. Ghostty and kitty use the Kitty protocol, iTerm2 and WezTerm support several, and Windows Terminal supports Sixel. A program must speak a protocol that your terminal understands.

## The three protocols

**Kitty graphics** comes from the kitty terminal. A program sends pixels with special escape codes. The [protocol page](https://sw.kovidgoyal.net/kitty/graphics-protocol/) also lists other terminals that implement it.

**Sixel** is an older format that encodes a picture as text characters. Tools such as [chafa](https://github.com/hpjansson/chafa) can produce terminal graphics, including this kind.

**iTerm2 inline images** is iTerm2's own [escape code](https://iterm2.com/documentation-images.html). Its `imgcat` script shows pictures.

The protocols are not interchangeable. A tool that only writes Kitty graphics draws nothing useful in a terminal that only knows Sixel.

![A program sends Kitty graphics to a terminal that knows Kitty, and a plot appears. Another sends Sixel to the same kind of terminal, and there is no picture.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "The picture appears only if the program and the terminal use the same protocol.")

## Which terminal has which

| Terminal | Kitty graphics | Sixel | iTerm2 images |
|---|---|---|---|
| kitty | yes | no | |
| Ghostty | yes | no | |
| WezTerm | yes | yes, experimental | yes |
| iTerm2 | yes | yes | yes |
| Konsole | yes | yes | |
| Warp | yes | no | yes |
| foot | | yes | |
| Windows Terminal (1.22 and later) | | yes | |
| xterm | | yes | |
| VS Code terminal | | yes, with a setting | |

An empty cell means that we did not confirm it, not that it is missing.

Sources: Kitty graphics support comes from [kitty's protocol page](https://sw.kovidgoyal.net/kitty/graphics-protocol/). Sixel status comes from [Are We Sixel Yet?](https://www.arewesixelyet.com/). WezTerm's [feature list](https://wezterm.org/features.html) names all three protocols. Windows Terminal's Sixel support was [announced with version 1.22](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

For VS Code, Are We Sixel Yet? says you must enable `terminal.integrated.enableImages`. It also reports no Sixel support for Apple's Terminal.app and GNOME Terminal.

## Check your terminal

The fastest test is to try a viewer on any PNG file.

```sh
kitten icat photo.png        # in kitty
wezterm imgcat photo.png     # in WezTerm
timg photo.png               # picks a method itself
viu photo.png                # picks a method itself
```

[timg](https://github.com/hzeller/timg) and [viu](https://github.com/atanunq/viu) fall back to block characters when no protocol is available. So a coarse, blocky picture means that the tool did not find one.

## Multiplexers and SSH

Over SSH, images travel as escape codes, so your local terminal draws them. The remote machine only needs the program that writes them.

tmux sits between the program and the terminal. kitty's docs warn that the protocol may not work inside tmux or screen unless the multiplexer supports it, and `kitten icat` has a passthrough mode. According to Are We Sixel Yet?, tmux supports Sixel when built with `--enable-sixel`. Zellij has supported Sixel since release 0.31.0, from the same source.

![Two rows, each with a program, tmux and a terminal. In the first, tmux passes the picture on and a plot appears. In the second it does not, and the terminal stays empty.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux has to pass the picture on. If it does not, your terminal never gets it.")

If pictures vanish inside a multiplexer, test once outside it.

## What this means for coding agents

Claude Code added image thumbnails in fullscreen mode in Ghostty, kitty and iTerm2, according to its [changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md). The limits are listed in [see images in Claude Code](/guides/images-in-claude-code/).

[Zoshyt](/docs/install/), a side pane for agents, needs the Kitty graphics protocol to draw plots. We name Ghostty, kitty and WezTerm for it. Other terminals in the Kitty column may work, but we have not confirmed it. Without the protocol, a plot is one line, and `z` or a click opens it in Preview on macOS, or in your image viewer on Linux. Zoshyt runs on macOS and Linux; on Linux the pictures were checked in kitty.

## How to choose a terminal

- You want the Kitty protocol: kitty, Ghostty, WezTerm, iTerm2, Konsole or Warp.
- You need Sixel for older tools: WezTerm, iTerm2, Konsole, foot, xterm or Windows Terminal.
- You work mostly over SSH in tmux: test your exact setup before you rely on it.

Images are one reason among many to pick a terminal. If you like your current one, a viewer with a text fallback may be enough.

## Questions

### Why does my terminal show strange characters instead of a picture?

The program may have sent a protocol that your terminal does not understand. Use a viewer that falls back to block characters, or a terminal from the table.

### Is Sixel or Kitty better?

It depends on your tools. Check which protocol the program writes, then pick a terminal that reads it. WezTerm, iTerm2 and Konsole read both.

### Can images work in the VS Code terminal?

Sixel can, after you enable the setting named above. A tool that needs the Kitty protocol may not draw there.
