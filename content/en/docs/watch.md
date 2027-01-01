---
title: "zoshyt watch: a live feed of your agent's work"
description: "zoshyt watch shows new images, diagrams, Markdown notes and test results from your project in a terminal pane."
h1: "Watch a project"
updated: 2027-01-02
---

`zoshyt watch` is a terminal pane that shows what your coding agent makes in a project. Images, diagrams, documents, short notes and test results appear there, newest at the bottom. You leave it open beside the agent and do not need to open files one by one.

```sh
zoshyt watch             # the current folder
zoshyt watch ~/my-app    # another folder
```

## What appears by itself

Images (PNG, JPEG, GIF, WebP, SVG), Markdown files and Mermaid files (`.mmd`, `.mermaid`) appear when they are created or changed while the pane is open. These do not:

- files and folders that git ignores, and hidden ones
- files in submodules and in other repositories inside the project
- more than 10 files at once, such as after a branch switch. They make one line, for example `34 files changed`.

## Post a file or a note

`zoshyt post` shows any image, diagram or Markdown file, also one that git ignores. It works with the pane closed too.

```sh
zoshyt post build/plot.png
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
```

Files from outside the project are shown only if you posted them on this computer.

A formula alone on a line, between `$$` or `$`, is drawn. Inside a sentence it becomes readable text such as `x²`, or stays as written.

## Diagrams

A `mermaid` code block in a note or a Markdown file is drawn as a picture in your terminal's colors. These kinds are checked: flowchart, sequence, class, state, ER, Gantt and mind map. Others may work.

A broken or too large diagram stays as code, with a line that says why. On Linux, diagrams also stay as code without a common font such as DejaVu Sans, Liberation Sans or Noto Sans. In a terminal without images, all diagrams stay as code.

## Test results

Put `zoshyt test` in front of a command, and its result becomes a card:

```sh
zoshyt test pytest -q
```

The command runs as usual, with the same output and exit code. The card says `✓ passed` or `✗ failed`, or `interrupted` after `Ctrl+C`. The next run of the same command in the same folder replaces the card.

For `&&` or a pipe, wrap the line:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

More in the guide on [test results beside your agent](/guides/test-results-beside-your-agent/).

## Keys and mouse

| Key | Action |
|---|---|
| `↓` / `↑` | next or previous card; a card taller than the pane is scrolled through first |
| `j` / `k` | next or previous card, always at once |
| `PgUp` `PgDn` | scroll |
| `g` / `G` | top or bottom |
| `z` | open a picture, table or long text over the whole pane |
| `p` | in a zoomed picture: pin it, to compare it with another |
| `space` | in a zoomed picture: flip between the pinned one and the current one |
| `q` or `Ctrl+C` | quit |

A click selects a card and the wheel scrolls. Because the pane uses the mouse, selecting text needs your terminal's bypass key, often `Shift`.

## Ask the agent about a card

Select a card, then say "this note" or "this failure" to your agent. The agent can run this command to read it:

```sh
zoshyt show --selected .
```

Add that rule to your project's instructions, see [tell your agent](/docs/tell-your-agent/).

## What is kept, and what is sent

The last 200 cards are kept in `.zoshyt/` in the project. Git ignores that folder without a change to your `.gitignore`. Watching uses no AI. Its only use of the network is to look for a new version, which you can switch off with `ZOSHYT_NO_UPDATE_CHECK=1`.

Test output is saved as it is, including any passwords or keys that the command prints. One output takes up to about 1 MB and all together up to 50 MB.
