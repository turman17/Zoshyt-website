---
title: "用 Claude Code 做数据分析：实例"
description: "和 Claude Code 共用一个运行中的笔记本，通过一个小例子学习如何制作表格、计算相关系数和绘图。"
h1: "用 Claude Code 做数据分析"
updated: 2026-12-26
---

用 Claude Code 分析数据时，可以和智能体共用一个笔记本。它负责添加和执行单元格并保留变量，表格和绘图一出现，你就能看到。这个例子使用虚构的销售数据和 Zoshyt，同样的做法也适用于其他笔记本工具。

## 为什么用笔记本

脚本每次都从头运行，绘图还要另开文件才能看到。笔记本将加载的数据保存在内存中，并把每一步的结果放在相应代码下方。你可以先检查这一步，再接着做下一步。

## 准备工作

你需要 macOS 或 Linux、支持 Kitty graphics 协议的终端，以及 [Zoshyt](/docs/install/)。

```sh
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

在 Claude Code 旁边的窗格运行第二条命令。然后把[笔记本说明](/docs/tell-your-agent/)添加到项目说明中，将文件名写成 `shop.ipynb`。

## 分析示例

数据是虚构的，记录了某家咖啡馆一周的气温和冰饮销量。你可以问：“生成这组数据，看看冰饮销量是否随气温变化。”

### 单元格 1：数据

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales.to_csv("sales.csv", index=False)
sales
EOF
```

命令会打印单元格编号和表格。你在窗格里看到的是同一张表。

### 单元格 2：一个数字

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

相关系数是 0.998，因为这组数据特意做得很规整。实际销量的波动更大。

![Two notebook cells in the Zoshyt pane: a table with seven days, temperatures and iced drink sales, and the number 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Cells 1 and 2 in the pane. After `c`, the `--about` texts stand in place of the code.")

### 单元格 3：绘图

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

命令打印了 `8.8 more iced drinks per degree`，窗格也显示了绘图。按 `z` 可以放大。智能体也可以打开图片。

![A notebook cell with a scatter plot of iced drinks against temperature. A straight line runs close to all seven points, from 34 drinks at 12 °C to 160 at 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "Cell 3 in the pane: the seven days, the fitted line and the printed result.")

```sh
zoshyt show shop.ipynb 3
```

命令会打印源代码、输出和 PNG 文件路径。Claude 可以直接看绘图，了解其中显示了什么。

## 检查结果

- 遇到意料之外的数字时，阅读生成它的代码。按 `c` 可以看到通俗解读，但解读可能有误，还是要检查代码。
- 选中一个单元格，问“为什么要写这一行？”。智能体会运行 `zoshyt show shop.ipynb --selected` 读取它。
- 用 `zoshyt edit` 修改单元格，然后用 `zoshyt run shop.ipynb 3` 重新执行。
- 在采信结果前，运行 `zoshyt run shop.ipynb --all`。它会启动新内核，避免残留变量影响执行。

一家咖啡馆七天的数据说明不了多少问题。相关性也无法证明是温度升高导致了销量变化。你可以问智能体还有什么可能的解释。

## 隐私

笔记本在你的电脑上运行。Claude Code 本身是 AI 服务，所以智能体读取的内容（包括单元格输出）会发给你使用的提供商。`c` 的解读功能只发送代码，不发送输出。启动时加上 `--no-ai` 可以关闭它。只向智能体提供你有权共享的数据。

## 其他做法

Claude Code 也可以写脚本、把绘图保存为文件，请参阅[在 Claude Code 中查看图片](/guides/images-in-claude-code/)。如果你手动编辑单元格，[euporie 或 netbook](/guides/jupyter-in-the-terminal/) 可能更合适。需要交互式控件时，可以用浏览器里的 JupyterLab。

## 常见问题

### Claude 能读取我的 CSV 文件吗？

它可以用自己的工具读取项目文件，单元格中的代码也可以用 pandas 加载文件。两种方式都可能将内容发给模型提供商。

### 之后还能在 Jupyter 中使用这个笔记本吗？

可以，文件采用标准的 `.ipynb` 格式。不要同时在 JupyterLab 和 Zoshyt 中打开它，否则一方可能覆盖另一方的改动。

### 使用 Zoshyt 需要订阅 Claude 吗？

不需要。只有解读功能需要 `claude` 命令。笔记本和监视窗格无需此命令即可使用。
