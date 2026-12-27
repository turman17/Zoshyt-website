---
title: "在 macOS 或 Linux 上安装 Zoshyt"
description: "用 Homebrew 或 uv 安装 Zoshyt，在编程智能体旁边打开窗格。更新和卸载也各只需一条命令。"
h1: "安装 Zoshyt"
updated: 2026-12-27
---

在 macOS 或 Linux 上用 Homebrew 或 uv 安装 Zoshyt。然后在智能体旁边打开一个窗格，进入项目并运行 `zoshyt watch`。查看绘图需要支持 Kitty graphics 协议的终端，运行笔记本则需在项目中安装 `ipykernel`。

## 安装条件

- macOS 或 Linux。没有 Windows 版。Linux 上已在 Debian 12 检查过，并在 kitty 中检查了图片显示。欢迎反馈使用结果。
- 要查看绘图，你需要支持 [Kitty graphics 协议](https://sw.kovidgoyal.net/kitty/graphics-protocol/)的终端，例如 Ghostty、kitty 或 WezTerm。在其他终端（例如 macOS 自带的“终端”）中，绘图只显示为一行，按 `z` 或点击可在“预览”中打开，Linux 上则用你的图片查看器打开。通过 SSH 连接时只有这一行。
- 要使用笔记本，项目中需要带 `ipykernel` 的 Python 环境。

## 用 Homebrew 安装

```sh
brew trust turman17/tap        # 只需执行一次。较新的 Homebrew 会在使用第三方 tap 前确认
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) 支持 macOS 和 Linux。

## 用 uv 安装

如果还没有 Python，[uv](https://docs.astral.sh/uv/) 也会帮你安装。

```sh
uv tool install zoshyt
```

想先试用而不安装，可在项目中运行 `uvx zoshyt watch`。安装之后，智能体才能使用它。

如果你克隆了仓库，请在仓库中改用 `uv tool install .`。

## 添加笔记本内核

单元格在距离笔记本最近的 `.venv` 中运行，查找范围是笔记本所在目录及其上层目录。任选一条命令，把 `ipykernel` 加到这个环境里。

```sh
uv add --dev ipykernel
# 或者
uv pip install ipykernel
```

如果找不到 `.venv`，Zoshyt 会使用笔记本指定的 Jupyter 内核。如果你只用 `zoshyt watch`，可以跳过这一步。

## 打开第一个窗格

拆分终端，在新窗格中进入项目，然后任选一条命令运行。

```sh
zoshyt watch               # 显示智能体在此项目中创建的内容
zoshyt open notes.ipynb    # 也可以打开笔记本，文件可以尚未创建
```

如果你想先不启动智能体就试一下，请在另一个窗格运行以下命令。

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

然后[让你的智能体知道](/docs/tell-your-agent/)旁边有这个窗格。每个项目配置一次即可。

## 在 Herdr 中使用

[Herdr](https://herdr.dev) 可以替你打开窗格。安装 Zoshyt 后，再添加插件。

```sh
herdr plugin install turman17/zoshyt
```

在 Herdr 配置中绑定按键。

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

这个按键会在当前聚焦的窗格右侧打开 `zoshyt watch`，工作目录与原窗格相同。按 `q` 关闭。

## 更新和卸载

| | Homebrew | uv |
|---|---|---|
| 更新 | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| 卸载 | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

打开窗格时，Zoshyt 会在后台向 GitHub 查询最新发行版的版本号。如果你用的是较旧版本，窗格会显示一行提示。请求不含你或项目的信息。和一般请求一样，GitHub 能看到你的 IP 地址。设置 `ZOSHYT_NO_UPDATE_CHECK=1` 可以关闭检查。

## 后续操作

- [监视项目](/docs/watch/)
- [使用运行中的笔记本](/docs/notebook/)
