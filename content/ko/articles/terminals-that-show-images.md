---
title: "이미지를 표시하는 터미널과 지원 프로토콜"
description: "터미널마다 Kitty graphics, Sixel, iTerm2 인라인 이미지 중 어떤 프로토콜로 이미지를 표시할 수 있는지 확인합니다."
h1: "이미지를 표시하는 터미널"
updated: 2026-12-26
---

터미널 이미지는 주로 Kitty graphics, Sixel, iTerm2 인라인 이미지의 세 프로토콜을 사용합니다. Ghostty와 kitty는 Kitty 프로토콜을 사용하고 iTerm2와 WezTerm은 여러 프로토콜을 지원합니다. Windows Terminal은 Sixel을 지원합니다. 프로그램이 출력하는 프로토콜을 터미널에서 지원해야 합니다.

## 세 가지 프로토콜

**Kitty graphics**는 kitty 터미널에서 시작했습니다. 프로그램이 특수 이스케이프 시퀀스로 픽셀을 보냅니다. [프로토콜 문서](https://sw.kovidgoyal.net/kitty/graphics-protocol/)에는 이를 구현한 다른 터미널도 나와 있습니다.

**Sixel**은 이미지를 문자로 인코딩하는 오래된 형식입니다. [chafa](https://github.com/hpjansson/chafa) 같은 도구는 Sixel을 포함한 터미널 그래픽을 만들 수 있습니다.

**iTerm2 인라인 이미지**는 iTerm2의 자체 [이스케이프 시퀀스](https://iterm2.com/documentation-images.html)를 사용합니다. `imgcat` 스크립트로 이미지를 표시합니다.

프로토콜은 서로 호환되지 않습니다. Kitty graphics만 출력하는 도구는 Sixel만 지원하는 터미널에서 이미지를 표시할 수 없습니다.

![A program sends Kitty graphics to a terminal that knows Kitty, and a plot appears. Another sends Sixel to the same kind of terminal, and there is no picture.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "The picture appears only if the program and the terminal use the same protocol.")

## 터미널별 프로토콜 지원

| 터미널 | Kitty graphics | Sixel | iTerm2 이미지 |
|---|---|---|---|
| kitty | 지원 | 미지원 | |
| Ghostty | 지원 | 미지원 | |
| WezTerm | 지원 | 실험적 지원 | 지원 |
| iTerm2 | 지원 | 지원 | 지원 |
| Konsole | 지원 | 지원 | |
| Warp | 지원 | 미지원 | 지원 |
| foot | | 지원 | |
| Windows Terminal(1.22 이상) | | 지원 | |
| xterm | | 지원 | |
| VS Code 터미널 | | 설정 시 지원 | |

빈 칸은 지원 여부를 확인하지 않은 항목입니다.

Kitty graphics 지원 여부는 [kitty 프로토콜 문서](https://sw.kovidgoyal.net/kitty/graphics-protocol/), Sixel 상태는 [Are We Sixel Yet?](https://www.arewesixelyet.com/)를 참고했습니다. WezTerm [기능 목록](https://wezterm.org/features.html)에는 세 프로토콜이 모두 나옵니다. Windows Terminal의 Sixel 지원은 [1.22 버전과 함께 발표됐습니다](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

Are We Sixel Yet?에 따르면 VS Code에서는 `terminal.integrated.enableImages`를 활성화해야 합니다. Apple Terminal.app과 GNOME Terminal은 Sixel을 지원하지 않는다고도 나와 있습니다.

## 내 터미널 확인하기

가장 빠른 방법은 뷰어로 아무 PNG 파일이나 열어 보는 것입니다.

```sh
kitten icat photo.png        # kitty에서 실행
wezterm imgcat photo.png     # WezTerm에서 실행
timg photo.png               # 표시 방식을 자동으로 선택
viu photo.png                # 표시 방식을 자동으로 선택
```

[timg](https://github.com/hzeller/timg)와 [viu](https://github.com/atanunq/viu)는 사용할 수 있는 프로토콜이 없으면 블록 문자로 표시합니다. 이미지가 거친 블록 형태라면 도구가 쓸 수 있는 프로토콜을 찾지 못했다는 뜻입니다.

## 멀티플렉서와 SSH

SSH에서는 이스케이프 시퀀스로 이미지를 전송하고 로컬 터미널이 그립니다. 원격 컴퓨터에는 이 시퀀스를 출력하는 프로그램만 있으면 됩니다.

tmux는 프로그램과 터미널 사이에 있습니다. kitty 문서에 따르면 tmux나 screen이 프로토콜을 지원하지 않으면 작동하지 않을 수 있습니다. `kitten icat`은 패스스루 모드를 지원합니다. Are We Sixel Yet?에 따르면 tmux는 `--enable-sixel` 옵션으로 빌드했을 때 Sixel을 지원합니다. 같은 출처에 따르면 Zellij는 0.31.0부터 Sixel을 지원합니다.

![Two rows, each with a program, tmux and a terminal. In the first, tmux passes the picture on and a plot appears. In the second it does not, and the terminal stays empty.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux has to pass the picture on. If it does not, your terminal never gets it.")

멀티플렉서 안에서 이미지가 사라지면 밖에서 한 번 시험해 보세요.

## 코딩 에이전트와 사용할 때

[변경 이력](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)에 따르면 Claude Code는 Ghostty, kitty, iTerm2의 전체 화면 모드에 이미지 썸네일을 추가했습니다. 제약 사항은 [Claude Code에서 이미지 보기](/guides/images-in-claude-code/)에 나와 있습니다.

에이전트 옆 패널인 [Zoshyt](/docs/install/)는 그래프를 그리는 데 Kitty graphics 프로토콜이 필요합니다. 그래프를 표시할 터미널로 Ghostty, kitty, WezTerm을 안내합니다. Kitty 열의 다른 터미널에서도 작동할 수 있지만 확인되지 않았습니다. 프로토콜이 없으면 그래프는 한 줄짜리 자리 표시자로 나옵니다. Zoshyt는 macOS와 Linux에서 실행되며 Linux 터미널의 이미지 표시는 아직 확인하지 않았습니다.

## 터미널 선택하기

- Kitty 프로토콜이 필요하면 kitty, Ghostty, WezTerm, iTerm2, Konsole, Warp를 사용할 수 있습니다.
- 오래된 도구에 Sixel이 필요하면 WezTerm, iTerm2, Konsole, foot, xterm, Windows Terminal을 사용할 수 있습니다.
- 주로 SSH로 접속해 tmux에서 일한다면 실제 사용할 환경에서 미리 시험해 보세요.

이미지 지원은 터미널을 고르는 여러 기준 중 하나입니다. 지금 쓰는 터미널이 마음에 든다면 텍스트로 표시할 수 있는 뷰어로도 충분할 수 있습니다.

## 자주 묻는 질문

### 이미지 대신 이상한 문자가 나오는 이유는 무엇인가요?

프로그램이 터미널에서 지원하지 않는 프로토콜을 출력했을 수 있습니다. 블록 문자로 대체할 수 있는 뷰어나 표에 있는 터미널을 사용하세요.

### Sixel과 Kitty 중 어느 쪽이 좋나요?

쓰는 도구에 따라 다릅니다. 프로그램이 출력하는 프로토콜을 확인한 다음 그 프로토콜을 지원하는 터미널을 고르세요. WezTerm, iTerm2, Konsole은 둘 다 지원합니다.

### VS Code 터미널에 이미지를 표시할 수 있나요?

위 설정을 켜면 Sixel을 표시할 수 있습니다. Kitty 프로토콜이 필요한 도구는 이미지를 그리지 못할 수 있습니다.
