---
title: "터미널에서 Jupyter 노트북 사용하기"
description: "euporie, netbook, Zoshyt 등으로 터미널에서 Jupyter 노트북을 실행하거나 읽는 방법을 비교합니다."
h1: "터미널의 Jupyter 노트북"
updated: 2026-12-26
---

브라우저 없이 터미널에서 Jupyter를 쓸 수 있습니다. 노트북을 손으로 편집할 때는 euporie나 netbook을 사용하세요. 코딩 에이전트가 셀을 작성하고 실행하는 모습을 확인하려면 Zoshyt를 사용하세요. 노트북을 스크립트나 Markdown으로 변환하려면 nbconvert를 사용하세요. 그래프에는 이미지를 표시할 수 있는 터미널이 필요합니다.

## 도구 비교

| 도구 | 적합한 용도 | 앱에서 편집 |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | Jupyter 작업에 필요한 종합 터미널 환경 | 가능 |
| [netbook](https://github.com/lyovushka/netbook) | 기존 노트북과 비슷한 조작 | 가능 |
| [Zoshyt](https://github.com/turman17/zoshyt) | 코딩 에이전트와 커널 공유 | 불가 |
| [nbtui](https://github.com/chentoast/nbtui) | 저장한 노트북 읽기. 저장소가 보관 처리됐으며 마지막 변경은 2021년 | 불가 |
| [nbconvert](https://github.com/jupyter/nbconvert) | 노트북 변환 | 불가 |

## euporie

euporie는 Jupyter를 위한 터미널 기반 대화형 컴퓨팅 환경입니다. 노트북 앱, 콘솔, 미리 보기 도구, 허브가 있습니다. [README](https://github.com/joouha/euporie)에서는 SSH 서버와 컨테이너에서 쓰는 방법을 제안합니다.

직접 셀을 작성하고 편집하며, 노트북뿐 아니라 콘솔 같은 추가 기능도 쓰고 싶을 때 적합합니다.

## netbook

netbook은 기존 Jupyter Notebook과 비슷하게 동작하는 것을 목표로 합니다. [README](https://github.com/lyovushka/netbook)에는 kitty, iTerm2, WezTerm, Ghostty 등에서 이미지를 지원한다고 나와 있습니다. 설치하지 않고 시험하는 방법도 제공합니다.

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

기존 노트북의 키에 익숙하고 터미널에서도 똑같이 쓰고 싶다면 netbook을 선택하세요.

## Zoshyt

Zoshyt를 패널에 열어 두면 에이전트가 셸 명령으로 노트북을 변경합니다.

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![A notebook cell in the Zoshyt pane: Python code that makes a table with pandas, and the table with seven rows below it.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "A cell and its output in the pane, from the data analysis example.")

사용자와 에이전트는 Python 커널 하나를 공유합니다. `r`로 셀을 실행할 수 있지만 패널 안에서는 편집할 수 없습니다. macOS와 Linux에서 Python 커널만 실행합니다. Kitty graphics 프로토콜을 지원하는 터미널에서 그래프를 표시합니다. 위젯과 HTML, LaTeX 출력은 지원하지 않습니다.

![The agent and the Zoshyt pane both point to one kernel, and the kernel points to the file notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "The agent and you use the same kernel, so you see the same variables. Outputs are saved in the notebook file.")

에이전트가 노트북에서 하는 일을 보려면 Zoshyt를 선택하세요. 모든 키는 [실행 중인 노트북](/docs/notebook/) 문서에서 확인할 수 있습니다.

## 노트북 읽기

간단히 보려면 앱이 없어도 됩니다. [nbconvert](https://github.com/jupyter/nbconvert)로 노트북을 Markdown이나 스크립트로 변환할 수 있습니다.

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui는 kitty에서 그래프를 표시할 수 있는 뷰어입니다. 저장소는 보관 처리되었고 2021년 이후 변경이 없어 수정 업데이트를 기대하기 어렵습니다.

## SSH에서 Jupyter 사용하기

코드가 서버에 있다면 터미널 도구를 쓰면 브라우저에 필요한 포트 포워딩을 생략할 수 있습니다. 서버의 Python 환경과 함께 도구를 설치하세요. 이미지는 터미널 그래픽으로 전송되므로 로컬 터미널에서 이 그래픽을 지원해야 합니다.

![A server holds the notebook and the kernel. Data goes over SSH to a terminal, which shows a plot.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "The notebook and its kernel stay on the server. Your own terminal draws the plot.")

tmux 안에서 이미지를 볼 수 있는지는 도구와 tmux 설정에 따라 다릅니다. netbook README에 따르면 설정을 거쳐 tmux에서 사용할 수 있습니다.

## Git과 노트북 파일

터미널로 작업할 때 git을 함께 쓰는 경우가 많습니다. `.ipynb`는 JSON 파일이고 그래프 등의 출력을 담을 수 있어 diff가 길어집니다. 커밋할 내용을 확인하세요. 읽기 쉬운 형태로 검토하려면 nbconvert로 스크립트로 변환한 뒤 스크립트를 비교하세요. 출력도 파일에 저장되므로 푸시하기 전에 키나 비공개 데이터가 포함됐는지 확인하세요.

## 도구를 선택하기 전에

- 셀을 직접 편집한다면 euporie나 netbook을 선택하세요.
- 에이전트가 편집한다면 Zoshyt를 선택하세요.
- R이나 Julia가 필요하다면 다른 도구를 사용하세요. Zoshyt는 Python만 실행합니다.
- 대화형 위젯이 필요하다면 브라우저의 JupyterLab을 사용하세요.

JupyterLab은 Zoshyt의 파일 잠금을 인식하지 않습니다. 같은 노트북을 두 프로그램에서 열면 한쪽이 다른 쪽의 변경 내용을 덮어쓸 수 있습니다.

## 자주 묻는 질문

### 기존 .ipynb 파일을 사용할 수 있나요?

가능합니다. 이 도구들은 표준 노트북 파일을 읽습니다. Zoshyt는 일반 `.ipynb` 형식을 유지하므로 나중에 Jupyter에서 열 수 있습니다.

### 모든 터미널에서 그래프가 보이나요?

이미지를 표시할 수 있는 터미널이 필요합니다. Zoshyt에서는 Kitty graphics 프로토콜을 사용합니다. 프로토콜이 없으면 그래프는 한 줄짜리 자리 표시자로 나옵니다. [이미지를 표시하는 터미널](/articles/terminals-that-show-images/)을 참고하세요.

### Jupyter를 설치해야 하나요?

Zoshyt를 쓰려면 프로젝트에 `ipykernel`이 필요합니다. JupyterLab 웹 앱은 필요 없습니다.

```sh
uv add --dev ipykernel
```
