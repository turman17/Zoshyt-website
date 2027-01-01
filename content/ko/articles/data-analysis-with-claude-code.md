---
title: "Claude Code로 데이터 분석하기"
description: "Claude Code와 노트북을 공유하며 데이터를 분석합니다. 표, 상관계수, 그래프를 만드는 간단한 예제를 따라갑니다."
h1: "Claude Code로 데이터 분석하기"
updated: 2027-01-02
---

Claude Code로 데이터를 분석할 때 에이전트와 노트북을 공유합니다. 에이전트는 셀을 추가하고 실행하며 변수를 유지합니다. 표와 그래프는 나타나는 즉시 확인할 수 있습니다. 이 예제는 가상의 판매 데이터와 Zoshyt를 사용합니다. 같은 작업 방식은 어떤 노트북 도구에도 적용할 수 있습니다.

## 노트북을 사용하는 이유

스크립트는 매번 처음부터 실행되고 그래프는 파일을 열어야 볼 수 있습니다. 노트북은 불러온 데이터를 메모리에 유지하고 결과를 이를 만든 코드 바로 아래에 표시합니다. 다음 단계로 넘어가기 전에 지금 단계의 결과를 확인할 수 있습니다.

## 준비하기

macOS 또는 Linux, Kitty graphics 프로토콜을 지원하는 터미널, [Zoshyt](/docs/install/)가 필요합니다.

새 빈 폴더에서 시작하세요.

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

마지막 명령은 Claude Code 옆 패널에서 같은 폴더로 이동한 뒤 실행하세요. 그런 다음 프로젝트 지침에 [노트북용 지침](/docs/tell-your-agent/)을 추가하고 지침의 파일 이름을 `shop.ipynb`로 지정하세요.

## 예제

가상의 카페에서 일주일 동안 기록한 기온과 차가운 음료 판매량을 예시로 사용합니다. “이 데이터를 만들고 차가운 음료의 판매량이 기온과 관련 있는지 알려 줘”라고 요청할 수 있습니다.

### 셀 1. 데이터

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

명령은 셀 번호와 표를 출력합니다. 패널에도 같은 표가 표시됩니다.

### 셀 2. 숫자 하나

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

상관계수는 0.998입니다. 관계가 뚜렷하도록 만든 데이터이기 때문입니다. 실제 판매량은 변동이 더 큽니다.

![Zoshyt 패널의 노트북 셀 두 개에 7일간의 기온과 차가운 음료 판매량이 담긴 표와 숫자 0.998이 표시되어 있다.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "패널에 표시된 셀 1과 2입니다. `c`를 누르면 코드 대신 `--about`으로 지정한 설명이 표시됩니다.")

### 셀 3. 그래프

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

`8.8 more iced drinks per degree`가 출력되고 패널에 그래프가 표시됩니다. `z`를 누르면 크게 볼 수 있습니다. 에이전트도 이미지를 열 수 있습니다.

![노트북 셀에 기온에 따른 차가운 음료 판매량을 나타낸 산점도가 있다. 12 °C에서 34잔, 26 °C에서 160잔까지 일곱 점 모두의 가까이로 직선이 지나간다.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "패널에 표시된 셀 3입니다. 7일간의 데이터와 적합 직선, 출력된 결과가 보입니다.")

```sh
zoshyt show shop.ipynb 3
```

명령은 소스, 출력과 PNG 파일의 경로를 출력합니다. Claude는 실제로 그래프를 보고 무엇이 그려졌는지 확인할 수 있습니다.

## 작업 확인하기

- 예상 밖의 숫자가 나오면 그 숫자를 만든 코드를 읽어 보세요. `c`를 누르면 쉬운 설명을 볼 수 있지만 설명은 틀릴 수 있으므로 코드를 확인하세요.
- 셀을 선택하고 “이 줄은 왜 넣었어?”라고 물어보세요. 에이전트는 `zoshyt show shop.ipynb --selected`를 실행해 읽습니다. `z`로 그래프를 열었다면 출력에 그 그래프가 표시됩니다.
- 그래프의 두 버전을 비교하세요. 첫 번째를 `z`로 열고 `p`로 고정한 뒤, 수정한 셀을 실행하고 `space`로 전환합니다.
- `zoshyt edit`로 셀을 수정하고 `zoshyt run shop.ipynb 3`으로 다시 실행하세요.
- 결과를 신뢰하기 전에 `zoshyt run shop.ipynb --all`을 실행하세요. 새 커널에서 시작하므로 이전에 남은 변수가 결과에 영향을 주지 않습니다. 셀이 실패하면 그 뒤의 결과에는 `Earlier output`이 표시됩니다.

한 카페의 일주일치 데이터로는 확실한 결론을 내리기 어렵습니다. 상관관계가 있다고 해서 따뜻한 날씨가 판매의 원인이라는 뜻은 아닙니다. 다른 설명이 가능한지 에이전트에게 물어보세요.

## 개인정보 보호

노트북은 사용자 컴퓨터에서 실행합니다. Claude Code는 AI 서비스이므로 셀 출력 등 에이전트가 읽는 내용은 사용하는 제공업체로 전송됩니다. `c`를 누르고 `y`를 눌러 허용하기 전까지 설명 기능은 코드를 전송하지 않습니다. 이 기능이 켜져 있는 동안에는 새로 추가하거나 수정한 셀을 포함해 노트북의 셀 코드가 제공업체로 전송됩니다. 출력은 전송되지 않습니다. `--no-ai`로 열면 이번에는 설명 기능이 꺼진 상태로 유지됩니다. 공유할 수 없는 데이터는 에이전트에게 제공하지 마세요.

## 다른 방법

Claude Code가 스크립트를 작성하고 그래프를 파일로 저장하게 할 수도 있습니다. 이 경우 [Claude Code에서 이미지 보기](/guides/images-in-claude-code/)를 참고하세요. 셀을 주로 직접 작성한다면 [euporie나 netbook](/guides/jupyter-in-the-terminal/)이 더 잘 맞을 수 있습니다. 대화형 위젯에는 브라우저의 JupyterLab이 적합합니다.

## 자주 묻는 질문

### Claude가 제 CSV 파일을 읽을 수 있나요?

자체 도구로 프로젝트의 파일을 읽을 수 있고 셀 코드에서 pandas로 파일을 불러올 수도 있습니다. 두 경우 모두 콘텐츠가 모델 제공업체로 전송될 수 있습니다.

### 나중에 Jupyter에서 노트북을 열 수 있나요?

표준 `.ipynb` 파일이므로 열 수 있습니다. 한쪽이 다른 쪽의 변경 내용을 덮어쓸 수 있으니 JupyterLab과 Zoshyt에서 동시에 열어 두지 마세요.

### Zoshyt에 Claude 구독이 필요한가요?

필요 없습니다. `claude` 명령은 설명에만 필요합니다. 노트북과 감시 패널은 이 명령 없이도 작동합니다.
