---
title: "macOS와 Linux에 Zoshyt 설치하기"
description: "Homebrew나 uv로 Zoshyt를 설치하고 에이전트 옆에 패널을 엽니다. 업데이트와 삭제는 각각 명령 한 줄로 할 수 있습니다."
h1: "Zoshyt 설치하기"
updated: 2026-12-27
---

macOS나 Linux에 Homebrew 또는 uv로 Zoshyt를 설치하세요. 그런 다음 에이전트 옆 패널을 열고 프로젝트에서 `zoshyt watch`를 실행하세요. 그래프를 보려면 Kitty graphics 프로토콜을 지원하는 터미널이 필요합니다. 노트북을 실행하려면 프로젝트에 `ipykernel`도 필요합니다.

## 준비물

- macOS 또는 Linux. Windows 버전은 없습니다. Linux에서는 Debian 12에서 작동을, kitty에서 이미지 표시를 확인했습니다. 사용해 보셨다면 결과를 알려 주세요.
- 그래프를 보려면 Ghostty, kitty, WezTerm처럼 [Kitty graphics 프로토콜](https://sw.kovidgoyal.net/kitty/graphics-protocol/)을 지원하는 터미널이 필요합니다. macOS의 터미널 같은 다른 터미널에서는 그래프가 한 줄로 표시되며, `z`를 누르거나 클릭하면 미리보기로, Linux에서는 사용 중인 이미지 뷰어로 열립니다. SSH에서는 그 한 줄만 보입니다.
- 노트북을 쓰려면 프로젝트에 `ipykernel`이 설치된 Python 환경이 필요합니다.

## Homebrew로 설치하기

```sh
brew trust turman17/tap        # 한 번만 실행하세요. 최신 Homebrew는 타사 tap을 사용하기 전에 확인합니다
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh)는 macOS와 Linux에서 실행됩니다.

## uv로 설치하기

[uv](https://docs.astral.sh/uv/)는 Python이 설치되어 있지 않으면 함께 설치합니다.

```sh
uv tool install zoshyt
```

설치하지 않고 써 보려면 프로젝트에서 `uvx zoshyt watch`를 실행하세요. 에이전트가 사용하려면 설치해야 합니다.

저장소를 복제했다면 그 안에서 `uv tool install .`을 실행하세요.

## 노트북 커널 추가하기

셀은 노트북의 디렉터리 또는 그 위에 있는 가장 가까운 `.venv`에서 실행됩니다. 다음 명령 중 하나로 그 환경에 `ipykernel`을 추가하세요.

```sh
uv add --dev ipykernel
# 또는
uv pip install ipykernel
```

`.venv`가 없으면 Zoshyt는 노트북에 지정된 Jupyter 커널을 사용합니다. `zoshyt watch`만 사용한다면 이 단계는 건너뛰어도 됩니다.

## 첫 패널 열기

터미널을 분할하세요. 새 패널에서 프로젝트 디렉터리로 이동한 뒤 다음 중 하나를 실행하세요.

```sh
zoshyt watch               # 이 프로젝트에서 에이전트가 만든 항목을 표시합니다
zoshyt open notes.ipynb    # 또는 노트북을 엽니다. 파일이 아직 없어도 됩니다
```

에이전트 없이 시험하려면 다른 패널에서 아래 명령을 실행하세요.

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

그런 다음 [에이전트에게 패널을 알려 주세요](/docs/tell-your-agent/). 프로젝트마다 한 번이면 됩니다.

## Herdr에서 사용하기

[Herdr](https://herdr.dev)에서 패널을 열 수도 있습니다. Zoshyt를 설치한 뒤 플러그인을 추가하세요.

```sh
herdr plugin install turman17/zoshyt
```

Herdr 설정에서 키를 지정하세요.

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

이 키를 누르면 포커스된 패널 오른쪽에서 같은 폴더의 `zoshyt watch`가 열립니다. 닫으려면 `q`를 누르세요.

## 업데이트와 삭제

| | Homebrew | uv |
|---|---|---|
| 업데이트 | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| 삭제 | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

패널을 열면 백그라운드에서 GitHub에 최신 릴리스 번호를 조회합니다. 사용 중인 버전이 이전 버전이면 알림이 한 줄 표시됩니다. 요청에 사용자나 프로젝트 정보는 들어가지 않지만 일반적인 요청과 마찬가지로 GitHub는 IP 주소를 알 수 있습니다. 조회를 끄려면 `ZOSHYT_NO_UPDATE_CHECK=1`을 설정하세요.

## 다음 단계

- [프로젝트 감시하기](/docs/watch/)
- [실행 중인 노트북 사용하기](/docs/notebook/)
