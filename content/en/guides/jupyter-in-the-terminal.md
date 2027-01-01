---
title: "Jupyter in the terminal: tools for .ipynb files"
description: "Run Jupyter notebooks in a terminal with euporie, netbook or Zoshyt, or just read them. How to pick."
h1: "Jupyter notebooks in the terminal"
updated: 2027-01-02
---

You can run Jupyter in the terminal without a browser. Use euporie or netbook to edit notebooks by hand. Use Zoshyt when a coding agent writes and runs cells while you watch. Use nbconvert to turn a notebook into a script or Markdown. Plots need a terminal that can draw images.

## The short comparison

| Tool | Best for | Edit in the app |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | a full terminal workspace for Jupyter | yes |
| [netbook](https://github.com/lyovushka/netbook) | a classic notebook feel | yes |
| [Zoshyt](https://github.com/turman17/zoshyt) | sharing a kernel with a coding agent | no |
| [nbtui](https://github.com/chentoast/nbtui) | reading saved notebooks; archived, last changed in 2021 | no |
| [nbconvert](https://github.com/jupyter/nbconvert) | converting a notebook | no |

## euporie

euporie describes itself as a terminal based interactive computing environment for Jupyter. It has a notebook app, a console, a preview tool and a hub. Its [README](https://github.com/joouha/euporie) suggests it for SSH servers and containers.

Pick it if you write and edit cells yourself and want more than a notebook view, such as a console too.

## netbook

netbook aims to work like the classic Jupyter Notebook. Its [README](https://github.com/lyovushka/netbook) lists image support in kitty, iTerm2, WezTerm, Ghostty and others. It also gives a way to try it without installing:

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

Pick it if you know the classic notebook keys and want the same in a terminal.

## Zoshyt

Zoshyt is built for a different job. You keep it open in a pane, and your agent changes the notebook with shell commands:

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![A notebook cell in the Zoshyt pane: Python code that makes a table with pandas, and the table with seven rows below it.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "A cell and its output in the pane, from the data analysis example.")

You and the agent share one Python kernel. You can run a cell with `r`, `e` opens it in your own editor, and `b` adds a code cell below it. You cannot type in the pane itself, or delete or move cells there. It runs Python kernels only, on macOS and Linux. It draws plots in terminals with the Kitty graphics protocol. It has no widgets, HTML or LaTeX output.

![The agent and the Zoshyt pane both point to one kernel, and the kernel points to the file notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "The agent and you use the same kernel, so you see the same variables. Outputs are saved in the notebook file.")

Pick it if you want to see what an agent does in a notebook. Read [the live notebook](/docs/notebook/) for all keys.

## Just reading a notebook

For a quick look, you may not need an app at all. [nbconvert](https://github.com/jupyter/nbconvert) turns a notebook into Markdown or a script:

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui is a viewer that draws plots in kitty. Its repository is archived and had its last change in 2021, so do not expect fixes.

## Jupyter over SSH

If your code lives on a server, a terminal tool saves you the port forwarding that a browser needs. Install the tool on the server, next to your Python environment. Images then travel as terminal graphics, so your local terminal is the one that must support them.

![A server holds the notebook and the kernel. Data goes over SSH to a terminal, which shows a plot.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "The notebook and its kernel stay on the server. Your own terminal draws the plot.")

Inside tmux, image support depends on the tool and on your tmux settings. netbook's README lists tmux as working with configuration.

## Git and notebook files

A terminal workflow often goes with git. A `.ipynb` file is JSON and can hold outputs such as plots, so its diffs get long. Look at what you commit. If you want a readable version for review, convert the notebook to a script with nbconvert and compare that. Check outputs for keys or private data before you push, because they are saved in the file.

## Before you pick

- Do you mostly write cells by hand? Choose euporie or netbook.
- Does an agent do most of the writing? Choose Zoshyt.
- Do you need R or Julia? Zoshyt runs only Python, so use another tool.
- Do you need interactive widgets? Stay in JupyterLab in the browser.

A warning about shared files: JupyterLab does not know Zoshyt's file lock. With the same notebook open in both, either one can overwrite the other's changes.

## Questions

### Can I use an existing .ipynb file?

Yes. These tools read standard notebook files. Zoshyt keeps the file as a normal `.ipynb`, so you can open it in Jupyter later.

### Do plots work in every terminal?

No. You need a terminal that draws images. For Zoshyt that means the Kitty graphics protocol. Without it, a plot is one line, and `z` or a click opens it in Preview, or on Linux in your image viewer. See [which terminals show images](/articles/terminals-that-show-images/).

### Do I still need Jupyter installed?

For Zoshyt you need `ipykernel` in your project, not the JupyterLab web app:

```sh
uv add --dev ipykernel
```
