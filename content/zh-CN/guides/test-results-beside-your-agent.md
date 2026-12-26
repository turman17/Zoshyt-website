---
title: "如何在编程智能体旁查看测试结果"
description: "智能体工作时，用文件监视工具、测试运行器的监视模式或结果卡片持续查看测试结果，及时发现失败的测试。"
h1: "在智能体旁查看测试结果"
updated: 2026-12-26
---

如果想在编程智能体旁查看测试结果，可以在第二个窗格里运行测试。用监视模式或文件监视工具，可以在文件改动时重新运行测试。`zoshyt test` 会为智能体的每次运行显示一张卡片，让你不用往回翻聊天记录也能知道哪些测试失败、为什么失败。

## 为什么容易错过结果

智能体运行测试时，会把结果写到自己的输出中。随着工作继续，结果会滚出屏幕。先前的失败已经到了很多行之前，你也可能没发现之后根本没再跑测试。

![Two terminal windows. In the first, a line with a red cross has moved up out of view. In the second, a card with the red cross stays in view.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "In the agent’s output a failure scrolls out of view. A card in a second pane stays.")

有两种做法：每次改动后自己跑测试，或查看智能体的实际运行结果。

## 每次改动后重新运行测试

很多测试运行器都有监视模式。

```sh
vitest          # 在开发终端中监视文件变化
jest --watch    # 为改动的文件重新运行测试
```

请参阅 [Vitest](https://vitest.dev/guide/cli.html) 和 [Jest](https://jestjs.io/docs/cli) 的命令行文档。

对于 Python，[pytest-watcher](https://github.com/olzhasar/pytest-watcher) 会在代码变化时重新运行 pytest。

```sh
ptw .
```

不论使用哪种语言，都可以让 [watchexec](https://github.com/watchexec/watchexec) 监视文件并运行命令。

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/) 也能做类似的事，它从标准输入读取文件列表。

```sh
ls *.py | entr pytest -q
```

这种方式不必改动智能体配置。测试可能在编辑到一半时运行，如果智能体也运行测试，就会跑两次。

## 显示智能体实际运行的测试

`zoshyt test` 会包装一条命令。命令照常运行，输出和退出码保持原样，结果会显示为 `zoshyt watch` 窗格中的一张卡片。

```sh
zoshyt watch                # 在第二个窗格中运行
zoshyt test pytest -q       # 智能体运行的命令
```

退出码为 0 时，卡片显示 `✓ passed`，否则显示 `✗ failed`。因此它也适用于代码检查和构建。按 `Ctrl+C` 后会显示 `interrupted`。下次在同一目录运行同一条命令时，新卡片会在信息流底部替换旧卡片。

对 pytest、cargo test、go test、vitest 和 jest，失败卡片最多显示 10 个失败的测试名称，以及首次失败的最多 60 行详情。如果输出足以确认数量，也会统计测试数。`go test` 只有在加 `-v` 时才会输出通过的数量。其他命令的卡片最多显示 60 行。

![A test card that says failed, 2 of 4 tests, with the names of both tests and the failed assert. Below it, the card after the next run: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "The card of `pytest -q` with two failed tests, and the card that replaced it after the fix.")

按 `z` 打开完整输出。如果输出超过 1 MB，只保留开头和结尾，卡片不显示数量。

## 让智能体使用卡片

在 `AGENTS.md` 或 `CLAUDE.md` 中加上一条规则。

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

如果命令含有 `&&` 或管道，可以这样写。

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

加入[给智能体的完整说明](/docs/tell-your-agent/)后，你也可以选中卡片对智能体说“这次失败”。

智能体有时会忘记规则。如果卡片没出现，可以提醒它。

## 使用时需要了解的限制

- 输出会原样保存在 `.zoshyt/` 中，包括命令打印的密码或密钥。它们留在你自己的电脑上，git 会忽略该文件夹。
- 每份输出最多约 1 MB，合计最多 50 MB。
- 手动运行 `zoshyt test` 时，一些工具会省略颜色，因为输出要经过 Zoshyt。
- Zoshyt 支持 macOS 和 Linux，没有 Windows 版本。

## 按需要选择

| 需要 | 使用 |
|---|---|
| 每次保存后运行测试 | 测试运行器的监视模式 |
| 文件变化时执行任意命令 | watchexec 或 entr |
| 查看智能体命令的运行结果 | `zoshyt test` |
| 保存其他工具可读取的报告 | 测试运行器的报告，例如 [pytest 的 JUnit XML](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

卡片只保留该命令最近一次运行的结果。想比较多次运行时，请保存报告。你也可以搭配使用，自己编辑时用监视工具，智能体运行时看卡片。

## 常见问题

### zoshyt test 会改变测试的运行方式吗？

输出和退出码保持原样，运行结果会被记录。它接收一条命令。要传整个 shell 命令行，需要显式调用 shell。

### 需要一直打开窗格吗？

不需要。窗格关闭时 `zoshyt test` 仍然可用，下次打开窗格就能看到卡片。

### 我的代码会被发到其他地方吗？

测试卡片不使用 AI，也不会发送到其他地方。窗格会向 GitHub 查询最新版本号，你可以用 `ZOSHYT_NO_UPDATE_CHECK=1` 关闭查询。
