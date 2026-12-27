---
title: "How to see images in Claude Code's terminal"
description: "Claude Code shows thumbnails in some terminals. Elsewhere, open plots in a side pane or with a terminal image viewer."
h1: "See images in Claude Code"
updated: 2026-12-27
---

To see images in Claude Code, first check your terminal. Recent versions show thumbnails in fullscreen mode in Ghostty, kitty and iTerm2. Elsewhere, or to keep every new plot in view, use a second pane with `zoshyt watch`, or print the file with a terminal image viewer.

## What Claude Code does by itself

The [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) says:

- version 2.1.353 added image thumbnails to the fullscreen transcript in Ghostty and kitty, and you can click one to enlarge it
- version 2.1.354 added them in iTerm2 3.7.9 and later, but not in tmux
- neither works with third-party providers

Run `/tui fullscreen` at the prompt to switch to fullscreen rendering. `CLAUDE_CODE_IMAGE_THUMBNAILS=0` turns the thumbnails off in Ghostty and kitty ([environment variables](https://code.claude.com/docs/en/env-vars)).

If that covers your case, you need nothing else. It may not if your terminal is not on the list, you use tmux with iTerm2, or you want the pictures a script writes to stay on screen beside the conversation.

![Three terminal windows: a small plot inside the chat, a plot printed below a viewer command, and a side pane with two plots beside the chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Three places for a picture: inside the chat, below a viewer command, or in a pane beside the agent.")

## Option 1: a viewer command

A terminal image viewer prints a picture at your shell prompt. Run it in another pane, not inside the agent's chat.

| Tool | What its docs say |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | shows images in kitty; can pass them through tmux |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | shows images in WezTerm, also in iTerm2 |
| [`chafa`](https://github.com/hpjansson/chafa) | uses terminal graphics or character art |
| [`timg`](https://github.com/hzeller/timg) | uses Sixel, Kitty or iTerm2 graphics, else character blocks |
| [`viu`](https://github.com/atanunq/viu) | uses Sixel, iTerm2 or Kitty, else block characters |

```sh
wezterm imgcat plot.png
timg plot.png
```

This is the best choice for one quick look, or over SSH when you want no extra program watching your project.

## Option 2: a pane that shows new images by itself

[Zoshyt](/docs/install/) is a pane beside your agent. It shows images that are created or changed in your project while it is open: PNG, JPEG, GIF, WebP and SVG.

```sh
brew trust turman17/tap        # once
brew install turman17/tap/zoshyt
zoshyt watch                   # in your project, in a second pane
```

Ask Claude to make a plot and save it as a file. It appears in the pane, newest at the bottom. Press `z` to open it over the whole pane.

![A card named plot.png in the Zoshyt pane, with a line plot that rises from 2 to 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "The plot from the Python example below, in the pane a moment after the script saved it.")

Some folders, such as `build/`, are often ignored by git, and Zoshyt does not show their files by itself. Post such a file:

```sh
zoshyt post build/plot.png
```

Zoshyt draws pictures in terminals with the Kitty graphics protocol, such as Ghostty, kitty or WezTerm. In others, `z` or a click opens a picture in Preview, or on Linux in your image viewer. It runs on macOS and Linux, not Windows. On Linux the pictures were checked in kitty. See [watch a project](/docs/watch/).

## Option 3: open the file outside the terminal

Your system's image viewer always works. On macOS:

```sh
open plot.png
```

On most Linux desktops, use `xdg-open plot.png`. This is fine for a few images. It gets tiring when the agent saves a new plot every few minutes.

## Plots from Python

In a terminal workflow, a plot window is easy to miss, and a server has no screen for it. Save the figure to a file instead, and tell Claude to do the same:

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

For data work, a [live notebook in the terminal](/guides/jupyter-in-the-terminal/) shows plots under the cell that made them.

## Which one to pick

| You want | Pick |
|---|---|
| images that are part of the chat, in a supported terminal | Claude Code's thumbnails |
| one look at one file | a viewer command |
| every new plot and diagram in view | a watch pane |
| a picture at full size, no setup | your system viewer |

## Questions

### Why do I see only a file name or a placeholder?

Your terminal or your mode may not draw pictures. Check the list above, try fullscreen rendering, and try a viewer command in a plain shell.

### Does this work inside tmux?

It depends on the tool. Claude Code's iTerm2 thumbnails are off in tmux. kitty's docs say its image protocol may not work inside a multiplexer unless the multiplexer supports it.

### Can Claude see the images too?

Claude reads image files with its own tools. A viewer or a Zoshyt pane only changes what you see.
