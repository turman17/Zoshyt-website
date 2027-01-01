---
title: "Tell your agent about Zoshyt: AGENTS.md text"
description: "Install the Claude Code plugin, or copy a text into AGENTS.md, so your coding agent posts notes, tests and cells to Zoshyt."
h1: "Tell your agent"
updated: 2027-01-02
---

In Claude Code, install the Zoshyt plugin. For any other agent, paste a short text into your project once.

## Claude Code: install the plugin

The plugin teaches Claude the Zoshyt commands, so there is nothing to paste. Run this once:

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

Then type `/zoshyt:watch` the first time in a project. Claude posts a first note, and from then on it knows about the pane whenever a session starts there. For a notebook, type `/zoshyt:notebook`. The plugin is [text and one small script](https://github.com/turman17/zoshyt/tree/main/claude-plugin).

## Other agents: paste a text

Paste a short text into your project's `AGENTS.md` or `CLAUDE.md`, once. It tells your coding agent which Zoshyt commands to use, so notes, test results and notebook cells show up in your pane. Images and Markdown files that git does not ignore appear without it.

Which file to use:

- **Codex** reads [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- **Claude Code** reads `CLAUDE.md`, so that is the safe place. Recent versions also read `AGENTS.md`, but only if there is no `CLAUDE.md` or `CLAUDE.local.md` in this folder or above it. To keep one text for several agents, write it in `AGENTS.md` and put the line `@AGENTS.md` into `CLAUDE.md` ([Claude Code docs](https://code.claude.com/docs/en/memory#agents-md)).
- **Another agent**: use the file it reads. The text is plain Markdown.

Use the part you need: the first for `zoshyt watch`, the second for a notebook.

## For the watch pane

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

## For the notebook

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

## Check that it works

Start your agent again so it reads the new instructions. Then ask it to post a note saying what it will do next. The note should appear in your pane. If it does not, check these:

- The pane runs `zoshyt watch` in the same project folder.
- The agent is allowed to run shell commands.
- The text is in the instructions file that your agent reads. With several panes open, `--selected` uses the one where you moved the selection last.

## Why the text asks for these things

`--about` saves a plain explanation with each cell. You can then press `c` and read what the code does without a separate AI request. `zoshyt test` keeps the command's output and exit code, so your agent reads the same result as before. `--selected` lets you point at something on screen instead of describing it. `--if-id` keeps the agent from changing the wrong cell after you add one with `b`.

Did you paste the notebook text before version 0.2.0? Replace it with the one above, because the older text does not use ids. The older commands still work.

Change the wording to fit your project. For example, name your own test command, or drop the formula rule if you never need it. Instructions are guidance for the agent, not a lock, so it can sometimes forget a rule. Remind it if a note or a test card is missing.

Related: [watch a project](/docs/watch/) and [the live notebook](/docs/notebook/).
