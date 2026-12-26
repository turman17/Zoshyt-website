---
title: A live Jupyter notebook in your terminal
description: Open a Jupyter notebook in a terminal pane with zoshyt open. You and your coding agent share one live Python kernel.
h1: A live notebook in your terminal
updated: 2026-12-26
---

`zoshyt open notes.ipynb` is a live Jupyter notebook in a terminal pane. You and your agent share one Python kernel, and the file stays a normal `.ipynb`.

## Open a notebook

```sh
zoshyt open notes.ipynb
```

Cells need Python with `ipykernel` in your project. See [Install](/docs/install/).

## Limits

> Python kernels only. There are no widgets, and you cannot edit inside the pane.
