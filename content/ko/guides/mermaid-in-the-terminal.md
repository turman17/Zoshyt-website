---
title: "터미널에서 Mermaid 다이어그램 보기"
description: "Mermaid를 브라우저 없이 봅니다. mermaid-ascii 문자 출력, mermaid-cli의 PNG, 감시 패널을 비교합니다."
h1: "터미널의 Mermaid 다이어그램"
updated: 2026-12-26
---

터미널에서는 세 가지 방법 중 하나로 Mermaid 다이어그램을 볼 수 있습니다. mermaid-ascii로 문자로 바꾸거나, mermaid-cli로 PNG를 렌더링해 표시하거나, `zoshyt watch` 패널을 열어 새 다이어그램을 자동으로 표시합니다. 텍스트에는 그래픽 지원이 필요 없지만 이미지를 보려면 지원되는 터미널이 필요합니다.

## 다이어그램 예제

아래 내용을 `flow.mmd`로 저장하세요.

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![A flowchart from left to right: Order leads to the question Milk left?. Yes leads to Make drink, no leads to Buy milk and then to Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "The sample as Zoshyt draws it, in the colors of a dark terminal.")

## 방법 1. 문자로 그리기

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii)는 상자 그리기 문자로 다이어그램을 표시합니다.

```sh
mermaid-ascii --file flow.mmd
```

이미지 지원이 필요 없어 SSH에서도 작동합니다. 모든 Mermaid 다이어그램 유형을 지원하지는 않으므로 필요한 유형을 README에서 확인하세요.

## 방법 2. PNG를 만들어 표시하기

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli)는 Mermaid 프로젝트의 명령줄 도구입니다. SVG, PNG 또는 PDF 파일을 생성합니다.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

만든 PNG를 [timg](https://github.com/hzeller/timg)나 [chafa](https://github.com/hpjansson/chafa) 같은 뷰어로 표시하세요.

```sh
timg flow.png
```

만들어진 이미지는 문서나 풀 리퀘스트에도 넣을 수 있습니다. 변경할 때마다 명령 두 개를 실행해야 합니다.

## 방법 3. 다이어그램을 변경할 때마다 표시하는 패널

[Zoshyt](/docs/install/)는 프로젝트를 감시합니다. 패널을 열어 둔 동안 `.mmd`와 `.mermaid` 파일 또는 Markdown 파일에 포함된 `mermaid` 코드 블록이 생성되거나 변경되면 다이어그램을 그립니다.

```sh
zoshyt watch
```

편집기나 에이전트 옆에 패널을 열어 두세요. 메모에 다이어그램을 담아 게시할 수도 있습니다.

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![A note in the Zoshyt pane with two boxes, Order and Make drink, joined by an arrow.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "The note from this command: the pane shows the diagram, not its code.")

`z`를 누르면 텍스트와 다이어그램이 패널 전체에 표시됩니다. 문법이 잘못된 다이어그램은 코드로 남고 이유가 한 줄로 표시됩니다.

확인한 유형은 순서도, 시퀀스, 클래스, 상태, ER, 간트, 마인드맵입니다. Ghostty, kitty, WezTerm처럼 Kitty graphics 프로토콜을 지원하는 터미널이 필요합니다. 이미지 지원이 없으면 다이어그램이 코드로 남습니다. Linux에서는 DejaVu Sans 같은 일반 글꼴이 필요하며 터미널의 이미지 표시는 아직 확인하지 않았습니다. Windows 버전은 없습니다.

## 적당한 다이어그램 크기

터미널 패널은 작으므로 다이어그램도 작게 유지하세요. 상자가 몇 개뿐인 순서도는 읽기 쉽습니다. 참여자가 많은 가로형 시퀀스 다이어그램은 글자를 읽기 어려울 정도로 작아질 수 있습니다. 큰 설계는 질문별로 다이어그램 두세 개로 나누세요. 패널이 좁으면 `flowchart TD`로 위에서 아래로 배치해 보세요. 텍스트가 길면 상자가 넓어져 전체 그림이 작아지므로 짧은 레이블이 좋습니다.

![The sample flowchart from top to bottom in a narrow pane, with labels that are easy to read.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "The same sample with `flowchart TD`, in a pane only 26 characters wide.")

## 브라우저가 더 적합한 경우

터미널 밖이 더 편한 경우도 있습니다. GitHub는 Markdown 파일, 이슈, 풀 리퀘스트의 [Mermaid 블록을 표시합니다](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). 팀에 다이어그램을 공유하려면 푸시하면 됩니다. 문법은 [Mermaid 웹사이트](https://mermaid.js.org)에 나와 있습니다.

## 방법 비교

| 방법 | 이미지 지원 필요 | 자동 갱신 | 출력 |
|---|---|---|---|
| mermaid-ascii | 아니요 | 아니요 | 텍스트 |
| mermaid-cli와 뷰어 | 선명한 이미지에 필요 | 아니요 | SVG, PNG, PDF |
| zoshyt watch | 예 | 예 | 패널 안의 이미지 |
| GitHub | 아니요. 브라우저 사용 | 푸시할 때 | 웹 페이지 |

## 코딩 에이전트가 만든 다이어그램

Claude Code 같은 에이전트는 설계를 Mermaid 블록으로 설명하는 경우가 많습니다. 이미지로 보려면 에이전트에게 `.mmd` 파일로 저장하거나 `zoshyt post`로 게시해 달라고 요청하세요. [에이전트에게 줄 지침](/docs/tell-your-agent/)에는 글보다 그림이 설명하기 좋을 때 메모에 다이어그램을 넣으라는 내용이 있습니다.

## 자주 묻는 질문

### Node를 설치하지 않고 Mermaid를 볼 수 있나요?

가능합니다. mermaid-ascii는 바이너리로 배포되며 Zoshyt는 Homebrew나 uv로 설치합니다. mermaid-cli는 npm으로 설치합니다.

### Zoshyt에서 다이어그램이 코드로 남는 이유는 무엇인가요?

다이어그램이 잘못됐거나 너무 크거나, 터미널이 이미지를 표시할 수 없거나, Linux 시스템에 일반 글꼴이 없는 경우입니다. 이미지를 지원하지 않는 터미널에서는 메시지가 없습니다. 다른 경우는 이유가 한 줄로 표시됩니다.

### 색을 직접 지정할 수 있나요?

Zoshyt는 터미널 색상으로 그립니다. 다이어그램에서 지정한 테마나 색상은 그대로 유지됩니다.
