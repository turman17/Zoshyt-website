---
title: Install Zoshyt on macOS or Linux
description: Install Zoshyt with Homebrew or uv, update it, remove it, and see what your terminal and your Python project need.
h1: Install Zoshyt
updated: 2026-12-26
---

Zoshyt runs on macOS and Linux. Install it with Homebrew or uv, then run `zoshyt watch` in your project.

## Homebrew

```sh
brew trust turman17/tap        # once; recent Homebrew asks before using a third-party tap
brew install turman17/tap/zoshyt
```

## uv

```sh
uv tool install git+https://github.com/turman17/zoshyt
```

## Update and remove

| | Homebrew | uv |
|---|---|---|
| Update | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Remove | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

## Next

1. Open [the watch pane](/docs/watch/).
2. [Tell your agent](/docs/tell-your-agent/) about it.
