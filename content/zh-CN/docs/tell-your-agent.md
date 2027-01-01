---
title: "在 AGENTS.md 中添加 Zoshyt 说明"
description: "安装 Claude Code 插件，或将说明复制到 AGENTS.md，让智能体把笔记和测试结果发布到 Zoshyt。"
h1: "告诉智能体如何使用 Zoshyt"
updated: 2027-01-02
---

在 Claude Code 中，安装 Zoshyt 插件即可。使用其他智能体时，把一段简短的说明粘贴到项目中，一次即可。

## Claude Code：安装插件

插件会教 Claude 使用 Zoshyt 命令，因此无需粘贴任何内容。运行一次以下命令：

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

然后在每个项目中首次使用时输入 `/zoshyt:watch`。Claude 会发布第一条笔记，此后每次在该项目中开始会话时，它都知道有这个窗格。使用笔记本时，输入 `/zoshyt:notebook`。插件只包含[文本和一个小脚本](https://github.com/turman17/zoshyt/tree/main/claude-plugin)。

## 其他智能体：粘贴说明

把一段简短的说明粘贴到项目的 `AGENTS.md` 或 `CLAUDE.md`，一次即可。说明会告诉编程智能体该用哪些 Zoshyt 命令，让你在窗格里看到笔记、测试结果和笔记本单元格。git 未忽略的图片和 Markdown 文件会自动显示。

根据智能体选择文件。

- **Codex** 读取 [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md)。
- **Claude Code** 会读取 `CLAUDE.md`，因此把说明放在这个文件里最可靠。较新的版本也会读取 `AGENTS.md`，但前提是当前文件夹和所有上级文件夹中都没有 `CLAUDE.md` 或 `CLAUDE.local.md`。要让多个智能体共用同一份说明，可以把说明写在 `AGENTS.md` 中，再在 `CLAUDE.md` 中加上 `@AGENTS.md` 这一行（见 [Claude Code 文档](https://code.claude.com/docs/en/memory#agents-md)）。
- 使用**其他智能体**时，选它会读取的文件。这段说明是普通的 Markdown。

选用你需要的部分。第一段用于 `zoshyt watch`，第二段用于笔记本。

## 监视窗格的说明

以下说明代码块供智能体阅读，因此保留英文。

````markdown
## Watch pane
I watch this project in a zoshyt pane. New images, Markdown files and Mermaid files
(`.mmd`) appear there by themselves.
- Post a short note when you try something, and when you decide: what, why, and the result. Put a
  formula where it helps, between `$$` on lines of its own:
  ```sh
  zoshyt post <<'EOF'
  Trying ridge regression, because the features are correlated:

  $$\hat\beta = (X^T X + \lambda I)^{-1} X^T y$$
  EOF
  ```
- Where a picture explains better than words, such as a flow, a design or a plan, put a `mermaid`
  code block in the note.
- Show an image, a diagram or a Markdown file that git ignores: `zoshyt post build/plot.png`.
- Put `zoshyt test` in front of commands that run tests, a linter or a build, such as
  `zoshyt test pytest -q`. It passes on the output and the exit code, and I see the result. With
  `&&`, a pipe or a variable in front (`CI=1 …`): `zoshyt test bash -c '…'`.
- When I say "this image", "this card", "this note" or "this failure", run
  `zoshyt show --selected .` first: it prints the text of the note, the path of the file to open, or
  the result of the run with its failures and the path of the whole output.
````

## 笔记本的说明

````markdown
## Notebook
I watch `notes.ipynb` in a zoshyt pane. Use these commands and do not edit the file directly.
- Add and run a cell (prints its number, then its output):
  ```sh
  zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
  print("hello")
  EOF
  ```
- Add text: `zoshyt add notes.ipynb --markdown`, with the text on stdin. Where a picture explains
  better, such as a flow or a design, put a `mermaid` code block in it.
- Fix cell 3: numbers shift when I add a cell, so get its id with
  `zoshyt show notes.ipynb 3 --with-id` and check that it is the cell you mean. Then
  `zoshyt edit notes.ipynb 3 --if-id=ID` with the new source on stdin, and
  `zoshyt run notes.ipynb 3 --if-id=ID`. An error that the cell does not have the id means that
  nothing was changed or run: it names the number to use now. Editing keeps the id. Leave
  `--if-id` out only for a cell with `no saved id`.
- Whenever you add or edit a code cell, pass `--about` with 1-3 plain sentences, without code, that
  say what it does.
- See cell 3 with its plots: `zoshyt show notes.ipynb 3` prints the paths of PNG files; open them.
- When I say "this cell", "this chart" or "this table", I mean the cell selected in my pane. Run
  `zoshyt show notes.ipynb --selected` first: it prints that cell with its number and plots. If I
  opened one plot over the pane, its line starts with `[selected plot:`, and I mean that one.
- Variables persist between cells. `zoshyt run notes.ipynb --all` starts afresh.
````

## 确认是否生效

重启智能体，让它读取新说明。接着让它发一条笔记，说说下一步要做什么。你应该能在窗格里看到它。如果没有，检查以下几项。

- 窗格在同一个项目文件夹中运行 `zoshyt watch`。
- 智能体有权限运行 shell 命令。
- 说明写在智能体会读取的文件里。如果打开了多个窗格，`--selected` 会使用你上一次移动选中项的窗格。

## 这些说明有什么用

`--about` 会给每个单元格保存一段简明解读。按 `c` 就能了解代码的用途，无需再向 AI 发请求。`zoshyt test` 保留命令的输出和退出码，所以智能体读到的结果与之前一样。`--selected` 让你可以直接指向屏幕上的内容，省去口头描述。`--if-id` 能避免你用 `b` 添加单元格后，智能体改错单元格。

你是否在 0.2.0 版本之前粘贴过笔记本的说明文字？请换成上面的版本，因为旧文字不使用 id。旧命令仍然可用。

你可以按项目需要调整措辞，例如写上自己的测试命令，或删掉用不到的公式规则。说明只是引导，智能体有时会忘记规则。如果笔记或测试卡片没出现，提醒它。

另见[监视项目](/docs/watch/)和[运行中的笔记本](/docs/notebook/)。
