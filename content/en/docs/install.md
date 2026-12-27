---
title: "Install Zoshyt on macOS or Linux (Homebrew or uv)"
description: "Install Zoshyt with Homebrew or uv, open a pane beside your coding agent, then update or remove it with one command."
h1: "Install Zoshyt"
updated: 2026-12-27
---

Install Zoshyt on macOS or Linux with Homebrew or uv. Then run `zoshyt watch` in your project, in a pane beside your agent. You need a terminal with the Kitty graphics protocol to see plots, and `ipykernel` in your project if you want to run notebooks.

## What you need

- macOS or Linux. There is no Windows version. On Linux it was checked on Debian 12, with the pictures in kitty. Reports are welcome.
- A terminal with the [Kitty graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/) to see plots, such as Ghostty, kitty or WezTerm. In other terminals, such as the Terminal of macOS, a plot is one line, and `z` or a click opens it in Preview, or on Linux in your image viewer. Over SSH there is only the line.
- For notebooks, Python with `ipykernel` in your project.

## Install with Homebrew

```sh
brew trust turman17/tap        # once; recent Homebrew asks before using a third-party tap
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) runs on macOS and Linux.

## Install with uv

[uv](https://docs.astral.sh/uv/) also gets Python if you have none.

```sh
uv tool install zoshyt
```

To try it without installing anything, run `uvx zoshyt watch` in your project. Your agent can use it only once it is installed.

From a clone of the repository, run `uv tool install .` instead.

## Add the notebook kernel

Cells run in the nearest `.venv` at or above the notebook. Add `ipykernel` to it with one of these commands:

```sh
uv add --dev ipykernel
# or
uv pip install ipykernel
```

Without a `.venv`, Zoshyt uses the Jupyter kernel named in the notebook. You can skip this step if you only use `zoshyt watch`.

## Open your first pane

Split your terminal. In the new pane, go to your project and run one of these:

```sh
zoshyt watch               # what the agent makes in this project
zoshyt open notes.ipynb    # or a notebook; the file does not have to exist yet
```

To try it without an agent, run this in another pane:

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

Then [tell your agent](/docs/tell-your-agent/) about the pane, once per project.

## Use it in Herdr

[Herdr](https://herdr.dev) can open the pane for you. With Zoshyt installed, add the plugin:

```sh
herdr plugin install turman17/zoshyt
```

Bind a key in Herdr's config:

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

The key opens `zoshyt watch` to the right of the focused pane, in that pane's folder. Press `q` to close it.

## Update and remove

| | Homebrew | uv |
|---|---|---|
| Update | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Remove | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

When a pane opens, it asks GitHub in the background for the newest release number. If yours is older, it shows one line. The request says nothing about you or your project, but GitHub sees your IP address, as with any request. To switch it off, set `ZOSHYT_NO_UPDATE_CHECK=1`.

## Next steps

- [Watch a project](/docs/watch/)
- [Use the live notebook](/docs/notebook/)
