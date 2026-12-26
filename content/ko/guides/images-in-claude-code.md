---
title: "Claude Code에서 이미지 보는 방법"
description: "Claude Code는 일부 터미널에서 썸네일을 표시합니다. 다른 환경에서는 옆 패널이나 터미널 이미지 뷰어로 그래프를 봅니다."
h1: "Claude Code에서 이미지 보기"
updated: 2026-12-26
---

먼저 사용 중인 터미널을 확인하세요. 최근 버전은 Ghostty, kitty, iTerm2의 전체 화면 모드에서 썸네일을 표시합니다. 다른 환경에서 보거나 새 그래프를 모두 화면에 유지하려면 두 번째 패널에서 `zoshyt watch`를 쓰거나 터미널 이미지 뷰어로 파일을 표시하세요.

## Claude Code의 기본 기능

[Claude Code 변경 이력](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)에 따르면 다음 버전에서 기능이 추가되었습니다.

- 2.1.353은 Ghostty와 kitty의 전체 화면 대화 기록에 이미지 썸네일을 추가했습니다. 클릭하면 확대할 수 있습니다.
- 2.1.354는 iTerm2 3.7.9 이상에 썸네일을 추가했습니다. tmux에서는 사용할 수 없습니다.
- 두 방식 모두 타사 제공업체를 사용하면 작동하지 않습니다.

입력창에서 `/tui fullscreen`을 실행하면 전체 화면으로 전환합니다. `CLAUDE_CODE_IMAGE_THUMBNAILS=0`으로 Ghostty와 kitty의 썸네일을 끌 수 있습니다([환경 변수](https://code.claude.com/docs/en/env-vars)).

이 기능으로 충분하다면 추가 도구가 필요 없습니다. 목록에 없는 터미널이나 iTerm2에서 tmux를 쓰는 경우, 또는 스크립트가 만든 이미지를 대화 옆에 계속 두고 싶은 경우에는 아래 방법을 사용하세요.

![Three terminal windows: a small plot inside the chat, a plot printed below a viewer command, and a side pane with two plots beside the chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Three places for a picture: inside the chat, below a viewer command, or in a pane beside the agent.")

## 방법 1. 뷰어 명령

터미널 이미지 뷰어는 셸에서 이미지를 표시합니다. 에이전트의 채팅창 밖에 있는 별도 패널에서 실행하세요.

| 도구 | 문서에 나온 기능 |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | kitty에서 이미지 표시, tmux를 통해서도 전송 가능 |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | WezTerm과 iTerm2에서 이미지 표시 |
| [`chafa`](https://github.com/hpjansson/chafa) | 터미널 그래픽 또는 문자 그림 사용 |
| [`timg`](https://github.com/hzeller/timg) | Sixel, Kitty, iTerm2 그래픽 사용. 불가능하면 블록 문자로 표시 |
| [`viu`](https://github.com/atanunq/viu) | Sixel, iTerm2, Kitty 사용. 불가능하면 블록 문자로 표시 |

```sh
wezterm imgcat plot.png
timg plot.png
```

파일을 한 번 빠르게 보거나 SSH에서 프로젝트를 감시하는 별도 프로그램을 띄우고 싶지 않을 때 적합합니다.

## 방법 2. 새 이미지를 자동 표시하는 패널

[Zoshyt](/docs/install/)는 에이전트 옆에 여는 패널입니다. 열려 있는 동안 프로젝트에서 생성하거나 변경한 PNG, JPEG, GIF, WebP, SVG 이미지를 보여 줍니다.

```sh
brew trust turman17/tap        # 한 번만 실행
brew install turman17/tap/zoshyt
zoshyt watch                   # 프로젝트의 두 번째 패널에서 실행
```

Claude에게 그래프를 만들어 파일로 저장하라고 요청하세요. 패널에 그래프가 표시되며 최신 항목이 아래에 옵니다. `z`를 누르면 패널 전체에 열립니다.

![A card named plot.png in the Zoshyt pane, with a line plot that rises from 2 to 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "The plot from the Python example below, in the pane a moment after the script saved it.")

git은 `build/` 같은 폴더를 무시하는 경우가 많습니다. Zoshyt는 이런 폴더의 파일을 자동으로 표시하지 않으므로 직접 게시하세요.

```sh
zoshyt post build/plot.png
```

Zoshyt는 Ghostty, kitty, WezTerm처럼 Kitty graphics 프로토콜을 지원하는 터미널이 필요합니다. macOS와 Linux에서 실행되며 Windows 버전은 없습니다. Linux 터미널의 이미지 표시는 아직 확인하지 않았습니다. [프로젝트 감시하기](/docs/watch/)를 참고하세요.

## 방법 3. 터미널 밖에서 파일 열기

운영체제의 이미지 뷰어는 언제나 사용할 수 있습니다. macOS에서는 다음을 실행하세요.

```sh
open plot.png
```

대부분의 Linux 데스크톱에서는 `xdg-open plot.png`를 사용하세요. 이미지가 적을 때는 편하지만 에이전트가 몇 분마다 새 그래프를 저장하면 번거로워집니다.

## Python 그래프

터미널 작업 중에는 그래프 창을 놓치기 쉽고, 서버에는 그래프를 띄울 화면이 없습니다. 그래프를 파일로 저장하고 Claude에게도 같은 방법으로 저장하라고 요청하세요.

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

데이터 작업에서는 [터미널에서 실행 중인 노트북](/guides/jupyter-in-the-terminal/)을 쓰면 그래프가 그 그래프를 만든 셀 아래에 표시됩니다.

## 필요에 맞는 방법

| 필요한 작업 | 선택할 방법 |
|---|---|
| 지원되는 터미널에서 채팅에 포함된 이미지 보기 | Claude Code 썸네일 |
| 파일 하나 빠르게 보기 | 뷰어 명령 |
| 모든 새 그래프와 다이어그램 보기 | 감시 패널 |
| 설정 없이 원래 크기로 이미지 보기 | 운영체제 이미지 뷰어 |

## 자주 묻는 질문

### 왜 파일 이름이나 자리 표시자만 보이나요?

터미널이나 현재 모드가 이미지를 표시하지 못할 수 있습니다. 위 목록을 확인하고 전체 화면 모드와 일반 셸의 뷰어 명령을 시험해 보세요.

### tmux 안에서도 작동하나요?

도구마다 다릅니다. tmux에서는 Claude Code의 iTerm2 썸네일이 꺼져 있습니다. kitty 문서에 따르면 멀티플렉서가 프로토콜을 지원하지 않으면 이미지 표시가 작동하지 않을 수 있습니다.

### Claude도 이미지를 볼 수 있나요?

Claude는 자체 도구로 이미지 파일을 읽습니다. 뷰어나 Zoshyt 패널은 사용자 화면에 무엇이 표시되는지에만 영향을 줍니다.
