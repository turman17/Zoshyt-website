---
title: "zoshyt open: a live Jupyter notebook in the terminal"
description: "Open an .ipynb in your terminal. You and your coding agent share one Python kernel, with plots, keys and commands."
h1: "The live notebook"
updated: 2027-01-02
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

Cells run in the nearest `.venv` at or above the notebook. Without one, Zoshyt uses the Jupyter kernel named in the notebook. Only Python kernels work. Plots need a terminal with the Kitty graphics protocol. In other terminals, such as the Terminal of macOS, a plot is one line, and `z` or a click opens it in Preview, or on Linux in your image viewer. See [install](/docs/install/).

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
| `zoshyt edit FILE N [--about TEXT] [--if-id=ID]` | replace a cell's source and clear its output |
| `zoshyt run FILE N [--if-id=ID]` | run a cell, save its output and print the text |
| `zoshyt run FILE --all` | run every cell on a fresh kernel, up to the first failure |
| `zoshyt show FILE [N]` | print source and output, and save plots as PNG files |
| `zoshyt show FILE --selected` | the same for the cell selected in your pane; a plot you zoomed there is marked `[selected plot: PATH]` |
| `zoshyt show FILE … --with-id` | also print the id of each cell |
| `zoshyt stop FILE` | end the kernel |

A failing cell makes the command exit with status 1, an interrupted one with 130.

Numbers change when a cell is added or removed above, but ids stay. With `--if-id=ID`, `edit` and `run` do nothing if cell N does not have that id, and the error names the cell that does.

If `run --all` stops at a cell that fails, later cells keep their old results. A line above each one says so: `Earlier output · run stopped at cell 2`. It goes when the cell runs again or its code is edited.

## Keys

| Key | Action |
|---|---|
| `↓` / `↑` | next or previous cell; a cell taller than the pane is scrolled through first |
| `j` / `k` | next or previous cell, always at once |
| `PgUp` `PgDn` | scroll |
| `g` / `G` | top or bottom |
| `r` | run the selected cell |
| `e` | edit the selected cell in your own editor |
| `b` | add a code cell below the selected one, in your own editor |
| `i` | cancel your first waiting `r`, otherwise interrupt the running cell |
| `enter` | show the selected cell's explanation, or its code again |
| `c` | show explanations in place of all code, and back |
| `z` | open a plot, diagram, long table or long text over the whole pane |
| `p` | in a zoomed plot: pin it, to compare it with another |
| `space` | in a zoomed plot: flip between the pinned plot and the current one |
| `q` or `Ctrl+C` | quit; the kernel stays |

The page shows the first 20 rows of a table. A long text shows its first and last 10 lines. Tracebacks are always whole.

A mark turns beside a cell that you run with `r`. `*` is beside the cells that wait, and `✓` or `✗` shows how the last one ended.

## Compare two plots

Open a plot with `z` and press `p` to pin it. Then run the cell again, or close the plot and open another. `space` flips between the two, and the status line starts with `pinned` or `current`. The pin stays until you pin another plot or quit the pane.

The status line also says which plot you opened, such as `plot 2 of 3`. Your agent can find the same one with `zoshyt show FILE --selected`. While the pinned plot is shown, no plot is marked for the agent.

## Edit a cell by hand

Press `e` to open the selected cell in your own terminal editor. Zoshyt uses `$VISUAL`, then `$EDITOR`, then nano or vi. Save and close, and the cell has your text and no old output. Press `r` to run it.

Your agent can go on while the editor is open. If the same cell changed meanwhile, the new version stays, your text is kept in a file, and the status line says where.

An editor with its own window must wait until you close the file, for example `EDITOR="code --wait"`. Otherwise your change is not saved to the notebook.

To paste code, press `e` and paste in the editor. The pane itself ignores a paste.

## Add a cell by hand

Press `b`, write some code in the editor, then save and close it. A new code cell appears directly below the selected one. Nothing runs until you press `r`. Close the file empty, and nothing is added.

The cells below get new numbers. An agent that uses `--if-id` then gets an error instead of changing or running the wrong cell.

## Explanations in plain words

Press `c` to read what each cell does in a few sentences. An AI writes them, and details such as counts can be wrong, so check the code before you rely on one.

Asking for explanations needs the `claude` command, installed and logged in. It uses Haiku, or the provider you set for `claude`. When the pane first needs an explanation, it asks whether to send code to Anthropic or that provider. Press `y` to allow it or `n` to decline. The answer applies until you close the pane. If you allow it, the code of cells without an explanation is sent, and so is a new or changed cell while its code stays hidden. The code goes as it is, including any keys written in it, up to the first 8,000 characters of a cell. Outputs are never sent. `zoshyt open FILE --no-ai` turns off the requests and the question.

## Limits

- JupyterLab does not know Zoshyt's file lock. If the same notebook is open in both, one can overwrite the other's changes.
- You cannot type in the pane itself. It cannot add text cells, or delete or move cells.
- There are no widgets and no HTML or LaTeX output.
- One run at a time. A cell started during another run waits.
- The kernel lives until `zoshyt stop`, or until its code ends it.

To compare with other tools, see [Jupyter in the terminal](/guides/jupyter-in-the-terminal/).
