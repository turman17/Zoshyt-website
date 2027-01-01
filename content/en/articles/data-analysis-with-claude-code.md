---
title: "Data analysis with Claude Code: a worked example"
description: "Analyze data with Claude Code in a live notebook: a small example with a table, a correlation and a plot."
h1: "Data analysis with Claude Code"
updated: 2027-01-02
---

For data analysis with Claude Code, give the agent a shared notebook. It adds cells, runs them and keeps variables, while you check tables and plots as they appear. This example uses made-up sales data and Zoshyt, but the same habits work with any notebook tool.

## Why a notebook

A script runs from the start every time, and its plot is a file you must open. A notebook keeps the loaded data in memory and puts each result under the code that made it. You can check a step before the next one builds on it.

## Set up

You need macOS or Linux, a terminal with the Kitty graphics protocol, and [Zoshyt](/docs/install/).

Start in a new, empty folder:

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Run the last command in a pane beside Claude Code, in the same folder. Then add the [notebook text](/docs/tell-your-agent/) to your project's instructions, with `shop.ipynb` as the file name.

## The example

The data is invented: one week of temperatures and iced drink sales in an imaginary café. You could ask: "Make this data and tell me whether iced drinks follow the temperature."

### Cell 1: the data

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales
EOF
```

The command prints the cell number and the table. In the pane, you see the same table.

### Cell 2: one number

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

The correlation is 0.998, because the data was invented to look tidy. Real sales are noisier.

![Two notebook cells in the Zoshyt pane: a table with seven days, temperatures and iced drink sales, and the number 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Cells 1 and 2 in the pane. After `c`, the `--about` texts stand in place of the code.")

### Cell 3: a plot

```sh
zoshyt add shop.ipynb --run --about "Fits a straight line and plots it with the sales." <<'EOF'
import numpy as np
import matplotlib.pyplot as plt

slope, start = np.polyfit(sales["temperature"], sales["iced"], 1)
fig, ax = plt.subplots()
ax.scatter(sales["temperature"], sales["iced"])
ax.plot(sales["temperature"], start + slope * sales["temperature"])
ax.set_xlabel("temperature, °C")
ax.set_ylabel("iced drinks")
plt.show()
print(f"{slope:.1f} more iced drinks per degree")
EOF
```

This printed `8.8 more iced drinks per degree`, and the plot appears in the pane. Press `z` to see it large. The agent can open the picture too:

![A notebook cell with a scatter plot of iced drinks against temperature. A straight line runs close to all seven points, from 34 drinks at 12 °C to 160 at 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "Cell 3 in the pane: the seven days, the fitted line and the printed result.")

```sh
zoshyt show shop.ipynb 3
```

It prints the source, the output and the path of a PNG file. Claude can then look at the plot instead of guessing what it shows.

## Check the work

- Read the code behind a surprising number. Press `c` for explanations in plain words, but check the code, since they can be wrong.
- Select a cell and say "why this line?". The agent runs `zoshyt show shop.ipynb --selected` to read it. If you opened a plot with `z`, the output marks that plot.
- Compare two versions of a plot: open the first with `z`, pin it with `p`, run the changed cell, and flip between them with `space`.
- Fix a cell with `zoshyt edit`, then rerun it with `zoshyt run shop.ipynb 3`.
- Before you trust a result, run `zoshyt run shop.ipynb --all`. It starts a fresh kernel, so leftover variables cannot help. If a cell fails, the results after it are marked `Earlier output`.

Seven days of one café prove little. A correlation also does not show that warmth causes the sales. Ask the agent what else could explain it.

## Privacy

The notebook runs on your computer. Claude Code itself is an AI service, so what the agent reads, including cell output, goes to the provider you use. Explanations, which `c` turns on, send the code of cells, never outputs, and only after you press `y` to allow it. Start with `--no-ai` to turn them off. Do not give an agent data that you may not share.

## Other ways

Claude Code can also write scripts and save plots as files; then see [images in Claude Code](/guides/images-in-claude-code/). If you mostly write cells by hand, [euporie or netbook](/guides/jupyter-in-the-terminal/) may fit better. JupyterLab in the browser is the right tool for interactive widgets.

## Questions

### Can Claude read my CSV file?

It can read files in your project with its tools, and code in a cell can load them with pandas. Both may send content to the model provider.

### Does the notebook work later in Jupyter?

Yes, it is a standard `.ipynb`. Do not keep it open in JupyterLab and Zoshyt at once, since either can overwrite the other.

### Does Zoshyt need a Claude subscription?

No. Only the explanations need the `claude` command. The notebook and the watch pane work without it.
