---
title: "zoshyt watch：实时查看智能体工作"
description: "在终端窗格中实时查看项目的新图片、图表、Markdown 笔记和测试结果，随时了解编程智能体的进度。"
h1: "监视项目"
updated: 2026-12-27
---

`zoshyt watch` 会在终端窗格中显示编程智能体在项目中创建的内容。图片、图表、文档、简短笔记和测试结果都会显示在这里，最新的排在底部。把它开在智能体旁边，你就不用逐个打开文件。

```sh
zoshyt watch             # 当前目录
zoshyt watch ~/my-app    # 其他目录
```

## 自动显示的内容

窗格打开时，新建或改动的图片（PNG、JPEG、GIF、WebP、SVG）、Markdown 文件和 Mermaid 文件（`.mmd`、`.mermaid`）会自动显示。以下内容除外。

- git 忽略的文件和目录，以及隐藏的文件和目录
- 子模块里的文件，以及项目内部其他仓库里的文件
- 一次改动超过 10 个文件，例如切换分支时。这种情况会合并成一行，例如 `34 files changed`。

## 发布文件或笔记

`zoshyt post` 可以显示任意图片、图表或 Markdown 文件，包括 git 忽略的文件。窗格关闭时也可以运行。

```sh
zoshyt post build/plot.png
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
```

项目之外的文件，只有你在这台电脑上发布过才会显示。

用 `$$` 或 `$` 括起来的公式如果独占一行，就会渲染成图片。句子中的公式会转换为易读的文字，例如 `x²`，也可能保留原样。

## 图表

笔记或 Markdown 文件里的 `mermaid` 代码块会渲染成图片，使用你终端的配色。已经验证的类型有流程图、时序图、类图、状态图、ER 图、甘特图和思维导图。其他类型也可能可用。

有错误或太大的图表会保留为代码，并附一行说明原因。在 Linux 上，缺少 DejaVu Sans、Liberation Sans 或 Noto Sans 等常用字体时也会保留为代码。如果终端不能显示图片，所有图表都会保留为代码。

## 测试结果

在命令前加上 `zoshyt test`，就能把运行结果显示为卡片。

```sh
zoshyt test pytest -q
```

命令照常运行，输出和退出码保持原样。卡片会显示 `✓ passed`、`✗ failed`，或在你按 `Ctrl+C` 后显示 `interrupted`。下次在同一目录运行同一条命令时，新卡片会替换旧卡片。

如果命令含有 `&&` 或管道，请用 shell 执行整行命令。

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

更多用法请参阅[在智能体旁查看测试结果](/guides/test-results-beside-your-agent/)。

## 按键和鼠标

| 按键 | 操作 |
|---|---|
| `↓` / `↑` | 下一张或上一张卡片；比窗格高的卡片会先滚动看完 |
| `j` / `k` | 下一张或上一张卡片，总是立即跳转 |
| `PgUp` `PgDn` | 滚动 |
| `g` / `G` | 跳到顶部或底部 |
| `z` | 在整个窗格中打开图片、表格或长文本 |
| `q` 或 `Ctrl+C` | 退出 |

点击选择卡片，滚轮用于滚动。由于窗格会接管鼠标事件，如果你想选中文字，需要按住终端用来绕过鼠标捕获的按键，通常是 `Shift`。

## 向智能体询问卡片内容

选中一张卡片，然后对智能体说“这条笔记”或“这次失败”。智能体可以运行下面的命令读取卡片。

```sh
zoshyt show --selected .
```

将这项规则加到你的项目说明里，参阅[告诉智能体如何使用 Zoshyt](/docs/tell-your-agent/)。

## 保存和发送的数据

最近 200 张卡片保存在项目的 `.zoshyt/` 中。无需修改你的 `.gitignore`，git 就会忽略这个文件夹。监视功能不使用 AI，仅在检查新版本时访问网络，你可以用 `ZOSHYT_NO_UPDATE_CHECK=1` 关闭检查。

测试输出会原样保存，包括命令打印的密码或密钥。每份输出最多约 1 MB，合计最多 50 MB。
