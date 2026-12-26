---
title: "에이전트 옆에서 테스트 결과 보기"
description: "파일 감시 도구, 테스트 러너의 감시 모드, 결과 카드로 에이전트가 작업하는 동안 실패한 테스트를 확인합니다."
h1: "에이전트 옆의 테스트 결과"
updated: 2026-12-26
---

코딩 에이전트 옆에서 테스트 결과를 보려면 두 번째 패널에서 테스트를 실행하세요. 감시 모드나 파일 감시 도구는 파일이 바뀌면 테스트를 다시 실행합니다. `zoshyt test`는 에이전트의 실행 결과를 매번 카드 하나로 표시하므로 채팅을 거슬러 올라가지 않고도 어떤 테스트가 왜 실패했는지 알 수 있습니다.

## 테스트 결과를 놓치는 이유

에이전트는 자체 출력 영역에서 테스트를 실행합니다. 작업을 계속하는 동안 결과가 위로 밀려납니다. 이전 실패는 한참 위에 있어서 이후에 다시 실행되지 않았다는 사실을 놓칠 수 있습니다.

![Two terminal windows. In the first, a line with a red cross has moved up out of view. In the second, a card with the red cross stays in view.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "In the agent’s output a failure scrolls out of view. A card in a second pane stays.")

변경할 때마다 직접 테스트를 실행하거나 에이전트가 실행한 결과를 확인하는 두 가지 방법이 있습니다.

## 변경할 때마다 테스트 다시 실행하기

많은 테스트 러너가 감시 모드를 지원합니다.

```sh
vitest          # 개발용 터미널에서 변경 사항 감시
jest --watch    # 변경된 파일의 테스트 다시 실행
```

[Vitest](https://vitest.dev/guide/cli.html)와 [Jest](https://jestjs.io/docs/cli)의 명령줄 문서를 참고하세요.

Python에서는 코드가 바뀌면 [pytest-watcher](https://github.com/olzhasar/pytest-watcher)가 pytest를 다시 실행합니다.

```sh
ptw .
```

언어에 관계없이 [watchexec](https://github.com/watchexec/watchexec)로 파일을 감시하고 명령을 실행할 수 있습니다.

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/)는 표준 입력으로 파일 목록을 받아 비슷한 작업을 합니다.

```sh
ls *.py | entr pytest -q
```

에이전트를 따로 설정하지 않아도 됩니다. 편집 중간에 테스트가 실행될 수 있고, 에이전트도 테스트를 실행하면 두 번 실행됩니다.

## 에이전트가 실행한 결과 보기

`zoshyt test`는 명령을 감싸서 실행합니다. 명령은 평소처럼 실행되며 출력과 종료 코드는 그대로 유지됩니다. 결과는 `zoshyt watch` 패널의 카드가 됩니다.

```sh
zoshyt watch                # 두 번째 패널에서 실행
zoshyt test pytest -q       # 에이전트가 실행하는 명령
```

종료 코드가 0이면 `✓ passed`, 아니면 `✗ failed`가 카드에 표시됩니다. 테스트, 린터, 빌드에 사용할 수 있습니다. `Ctrl+C`를 누르면 `interrupted`로 표시됩니다. 같은 폴더에서 같은 명령을 재실행하면 피드 맨 아래에서 카드가 교체됩니다.

pytest, cargo test, go test, vitest, jest의 실패 카드에는 실패한 테스트 이름을 최대 10개, 첫 실패의 내용을 최대 60줄 표시합니다. 출력만으로 정확히 알 수 있으면 테스트 개수도 표시합니다. `go test`는 `-v`를 지정한 경우에만 통과 개수를 알려 줍니다. 다른 명령은 카드에 최대 60줄을 표시합니다.

![A test card that says failed, 2 of 4 tests, with the names of both tests and the failed assert. Below it, the card after the next run: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "The card of `pytest -q` with two failed tests, and the card that replaced it after the fix.")

`z`를 누르면 출력 전체를 열 수 있습니다. 출력이 1 MB를 넘으면 처음과 끝만 저장하고 카드에 개수는 표시하지 않습니다.

## 에이전트가 사용하도록 설정하기

`AGENTS.md`나 `CLAUDE.md`에 규칙을 하나 추가하세요.

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

`&&`나 파이프가 있는 명령줄은 다음처럼 작성하세요.

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

[에이전트에게 줄 전체 지침](/docs/tell-your-agent/)을 쓰면 카드를 가리켜 “이 실패”라고 말할 수 있습니다.

에이전트가 규칙을 잊을 수 있습니다. 카드가 나오지 않으면 지침을 다시 알려 주세요.

## 사용 시 알아둘 점

- 출력은 `.zoshyt/`에 그대로 저장되며 명령이 출력한 비밀번호나 키도 포함됩니다. 출력은 컴퓨터에 남고 git은 해당 폴더를 무시합니다.
- 출력 한 건당 최대 약 1 MB, 전체 최대 50 MB까지 저장합니다.
- `zoshyt test`를 직접 실행하면 출력이 Zoshyt를 거치므로 일부 도구가 색상 정보를 빼고 출력합니다.
- Zoshyt는 macOS와 Linux에서 실행됩니다. Windows 버전은 없습니다.

## 상황에 맞는 방법

| 필요한 작업 | 사용할 도구 |
|---|---|
| 저장할 때마다 테스트 실행 | 테스트 러너의 감시 모드 |
| 파일이 변경될 때 임의의 명령 실행 | watchexec 또는 entr |
| 에이전트가 실행한 결과 확인 | `zoshyt test` |
| 다른 도구가 읽을 수 있는 보고서 저장 | 테스트 러너의 보고서. 예를 들어 [pytest의 JUnit XML](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

카드에는 해당 명령의 최신 실행 결과만 남습니다. 여러 실행을 비교하려면 보고서를 저장하세요. 직접 편집할 때는 감시 도구, 에이전트에게는 결과 카드를 함께 사용할 수 있습니다.

## 자주 묻는 질문

### zoshyt test가 테스트 실행 방식을 바꾸나요?

출력과 종료 코드는 그대로 유지되고 결과가 기록됩니다. 명령 하나를 받습니다. 셸 구문이 포함된 명령줄을 전달하려면 위 예시처럼 셸을 명시적으로 실행하세요.

### 패널을 열어 둬야 하나요?

`zoshyt test`는 패널을 닫아도 작동합니다. 패널을 열면 카드가 표시됩니다.

### 코드가 어디로 전송되나요?

테스트 카드는 AI를 사용하지 않으며 외부로 전송되지 않습니다. 패널은 GitHub에 최신 버전 번호를 조회합니다. 이 기능은 `ZOSHYT_NO_UPDATE_CHECK=1`로 끌 수 있습니다.
