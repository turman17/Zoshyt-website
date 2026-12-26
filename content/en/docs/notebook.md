---
title: "zoshyt open: a live Jupyter notebook in the terminal"
description: "Open an .ipynb in your terminal. You and your coding agent share one Python kernel, with plots, keys and commands."
h1: "The live notebook"
updated: 2026-12-26
---

`zoshyt open notes.ipynb` shows a live Jupyter notebook in your terminal. Your coding agent adds and runs cells with shell commands, and you see them appear. You both share one Python kernel, so variables stay between cells. The file stays a standard `.ipynb`.

```sh
zoshyt open notes.ipynb    # the file does not have to exist yet
```

## Before you start

Add `ipykernel` to your project's environment:

```sh
uv add --dev ipykernel
```

Cells run in the nearest `.venv` at or above the notebook. Without one, Zoshyt uses the Jupyter kernel named in the notebook. Only Python kernels work. Plots need a terminal with the Kitty graphics protocol. In other terminals a plot is a one-line placeholder. See [install](/docs/install/).

## Add and run cells

Cells are numbered from 1. The source is read from stdin.

```sh
zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
print("hello")
EOF
```

| Command | Action |
|---|---|
| `zoshyt add FILE [--run] [--about TEXT]` | append a code cell and print its number |
| `zoshyt add FILE --markdown` | append a text cell |
| `zoshyt edit FILE N [--about TEXT]` | replace a cell's source and clear its output |
| `zoshyt run FILE N` | run a cell, save its output and print the text |
| `zoshyt run FILE --all` | run every cell on a fresh kernel, up to the first failure |
| `zoshyt show FILE [N]` | print source and output, and save plots as PNG files |
| `zoshyt show FILE --selected` | the same for the cell selected in your pane |
| `zoshyt stop FILE` | end the kernel |

A failing cell makes the command exit with status 1, an interrupted one with 130.

## Keys

| Key | Action |
|---|---|
| `j` / `k` | next or previous cell |
| `↑` `↓` `PgUp` `PgDn` | scroll |
| `g` / `G` | top or bottom |
| `r` | run the selected cell |
| `i` | cancel your first waiting `r`, otherwise interrupt the running cell |
| `enter` | show the selected cell's explanation, or its code again |
| `c` | show explanations in place of all code, and back |
| `z` | open a plot, diagram, long table or long text over the whole pane |
| `q` or `Ctrl+C` | quit; the kernel stays |

The page shows the first 20 rows of a table. A long text shows its first and last 10 lines. Tracebacks are always whole.

## Explanations in plain words

Press `c` to read what each cell does in a few sentences. An AI writes them, and details such as counts can be wrong, so check the code before you rely on one.

Asking for explanations needs the `claude` command, installed and logged in. It uses Haiku, or the provider you set for `claude`. Pressing `c` sends the code of cells without an explanation to Anthropic or that provider. So does a new or changed cell while the code stays hidden. The code goes as it is, including any keys written in it, up to the first 8,000 characters of a cell. Outputs are never sent. `zoshyt open FILE --no-ai` turns this off.

## Limits

- JupyterLab does not know Zoshyt's file lock. If the same notebook is open in both, one can overwrite the other's changes.
- There is no editing inside the pane, and no widgets, HTML or LaTeX output.
- One run at a time. A cell started during another run waits.
- The kernel lives until `zoshyt stop`, or until its code ends it.

To compare with other tools, see [Jupyter in the terminal](/guides/jupyter-in-the-terminal/).
