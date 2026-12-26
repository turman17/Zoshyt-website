---
title: "如何跟踪编程智能体的工作"
description: "通过计划模式、会话记录、git diff、钩子，以及显示笔记和测试结果的侧边窗格，跟踪编程智能体的工作。"
h1: "跟踪编程智能体的工作"
updated: 2026-12-26
---

跟踪编程智能体时，可以关注三件事：它打算怎么做、改了什么，以及检查是否通过。计划模式和会话记录能帮你了解思路，git 能帮你看改动，测试结果能告诉你检查是否通过。还可以在旁边开一个窗格，随时看新出现的笔记、图表和结果。

## 开始前先要一份计划

Claude Code 有计划模式。按 `Shift+Tab` 轮换[权限模式](https://code.claude.com/docs/en/permission-modes)，直到切换到计划模式。这样可以在文件变化前先了解做法。使用其他智能体时，可以直接说“先列出步骤”。

还可以提前约定，智能体应该在哪里停下来问你。比如它要改变导入流程处理异常行的方式，最好在写代码之前决定，免得到看 diff 时才发现。

![A line in three parts. Before the work: a plan. During it: the transcript and notes. After it: the diff and the tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "What to look at before, during and after the work.")

## 工作期间查看会话记录

在 Claude Code 中按 `Ctrl+O` 可打开[会话记录查看器](https://code.claude.com/docs/en/interactive-mode)，查看详细的工具调用。想知道具体跑了哪条命令时，可以用它。

记录很完整，也会很长。它适合核对单个步骤，用来快速了解全局就不太方便。

## 用 git 查看改动

不论智能体怎么说，git 会显示磁盘上的变更。

```sh
git status --short
git diff --stat
git diff
```

新文件在加入暂存区之前不会出现在 `git diff` 中，所以也要查看状态列表。大任务开始前先提交一次，之后的 diff 就只包含新改动。并行工作时，Claude Code 可以为每个会话使用单独的 [git worktree](https://code.claude.com/docs/en/common-workflows)，避免编辑冲突。

## 需要你介入时接收通知

Claude Code 的[钩子](https://code.claude.com/docs/en/hooks-guide)可以在特定事件发生时执行你指定的命令，例如在等待输入时发通知。也可以在每次编辑文件后执行命令。你在另一个窗口工作时，这会很方便。

## 在侧边窗格查看笔记、图表和测试

[zoshyt watch](/docs/watch/) 会在智能体旁边打开一个窗格，汇集智能体创建的内容。

```sh
zoshyt watch
```

新图片、Markdown 文件和 Mermaid 图表会自动显示。智能体也可以发一条简短笔记，说说它在试什么、为什么要这么做。

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

智能体还可以把测试运行结果变成卡片。

```sh
zoshyt test pytest -q
```

卡片会显示 `✓ passed` 或 `✗ failed`。再次运行同一条命令时，新卡片会替换旧卡片。把[使用说明](/docs/tell-your-agent/)给你的智能体，让它发布笔记，并用包装命令运行测试。

![The Zoshyt pane with a note, Trying a smaller step: the loss jumps, and a test card that says passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "A note and a test card from the two commands above.")

窗格会显示智能体发布和保存的内容，但无法查看每个操作、diff 或日志。笔记由智能体编写，重要结论还要用 git 和测试来核实。它支持 macOS 和 Linux，没有 Windows 版本。图片需要 Kitty graphics 协议。Linux 上还未在终端内检查过图片显示效果。

## 用图表检查设计

查看一张流程图有时比读三段文字更快。可以让智能体输出一个 Mermaid 代码块。GitHub 会渲染 Markdown 中的代码块，[Mermaid 指南](/guides/mermaid-in-the-terminal/)介绍如何在终端里查看它们。

## 需要留意的情况

知道要看什么，跟踪才有用。看到以下情况时，可以停下来问智能体。

- 为让检查通过而修改或跳过测试
- 改动了任务不需要的文件
- 添加了没人要求的新依赖
- 每次小改动后，同一条命令仍反复失败
- 最后一次修改后没跑测试，却声称已经成功

这份清单特意写得很短。每项都很容易通过 `git diff` 或测试卡片核对。

## 按问题选择工具

| 你想知道什么 | 工具 |
|---|---|
| 接下来会做什么？ | 计划模式 |
| 刚才运行了什么？ | 会话记录 |
| 改了什么？ | `git status`、`git diff` |
| 还能正常工作吗？ | 在监视工具或卡片中查看测试结果 |
| 为什么选这个做法？ | 笔记和图表 |
| 正在等我输入吗？ | 钩子 |

你无需用上所有工具。小修复只需看一次 diff、跑一次测试。长任务可以结合计划、短笔记和测试卡片，发现方向不对时就能及早叫停。

## 常见问题

### 其他智能体也能用这些办法吗？

git 和测试监视工具适用于任何智能体。`zoshyt` 可以和任何能运行 shell 命令的终端智能体一起使用。这里介绍的计划模式、会话记录查看器和钩子是 Claude Code 的功能。

### 发现错误时，我能停止智能体吗？

可以。在 Claude Code 中按 `Esc` 中断，再说明哪里出了问题。尽早纠正比走了很远再返工省事。

### 需要读它写的每一行吗？

提交或合并前，请阅读 diff。笔记和卡片可以帮你找到最值得检查的位置，实际改动仍需要亲自阅读。
