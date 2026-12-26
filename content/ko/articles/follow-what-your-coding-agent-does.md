---
title: "코딩 에이전트의 작업을 확인하는 방법"
description: "계획 모드, 대화 기록, git diff, 훅과 메모 및 테스트 결과를 표시하는 패널로 에이전트의 작업을 확인합니다."
h1: "코딩 에이전트의 작업 확인하기"
updated: 2026-12-26
---

에이전트의 작업을 보려면 계획, 변경 사항, 검사 통과 여부를 확인하세요. 계획 모드와 대화 기록으로 계획을 보고, git으로 변경 사항을 확인하고, 테스트 결과로 통과 여부를 판단합니다. 옆 패널에 메모, 다이어그램, 결과를 도착하는 대로 표시할 수도 있습니다.

## 작업 전에 계획 요청하기

Claude Code에는 계획 모드가 있습니다. `Shift+Tab`으로 [권한 모드](https://code.claude.com/docs/en/permission-modes)를 순서대로 전환해 계획 모드로 들어가세요. 파일이 바뀌기 전에 접근 방식을 검토할 수 있습니다. 다른 에이전트에게는 “단계부터 나열해 줘”라고 요청하면 됩니다.

어디서 멈추고 사용자에게 물어봐야 하는지도 정하세요. 예를 들어 가져오기 과정에 잘못된 행을 처리하는 방식을 바꾼다면 변경 내역에서 처음 알아차리기보다 코드를 쓰기 전에 결정하는 편이 좋습니다.

![A line in three parts. Before the work: a plan. During it: the transcript and notes. After it: the diff and the tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "What to look at before, during and after the work.")

## 작업 중에는 대화 기록 보기

Claude Code에서 `Ctrl+O`를 누르면 자세한 도구 사용 내역을 담은 [대화 기록 뷰어](https://code.claude.com/docs/en/interactive-mode)가 열립니다. 정확히 어떤 명령을 실행했는지 확인할 때 사용합니다.

전체 기록이 들어 있어 길어집니다. 한 단계를 확인하기에는 좋지만 전체를 빠르게 파악하기는 어렵습니다.

## git으로 변경 사항 보기

에이전트가 뭐라고 하든 디스크의 변경 사항은 git으로 확인할 수 있습니다.

```sh
git status --short
git diff --stat
git diff
```

새 파일은 스테이징하기 전까지 `git diff`에 나타나지 않으므로 상태 목록도 확인하세요. 큰 작업을 하기 전에 커밋하면 새 변경 사항만 diff에 표시됩니다. 병렬 작업 시 Claude Code에서 세션별로 별도의 [git worktree](https://code.claude.com/docs/en/common-workflows)를 사용하면 편집이 충돌하지 않습니다.

## 입력이 필요할 때 알림 받기

Claude Code의 [훅](https://code.claude.com/docs/en/hooks-guide)은 이벤트에 맞춰 사용자가 지정한 명령을 실행합니다. 예를 들어 입력을 기다릴 때 알림을 보내거나 파일을 편집할 때마다 명령을 실행할 수 있습니다. 다른 창에서 작업 중이라면 편리합니다.

## 메모, 다이어그램, 테스트를 옆 패널에 표시하기

[zoshyt watch](/docs/watch/)는 에이전트가 만든 결과물을 모아 보여 주는 옆 패널입니다.

```sh
zoshyt watch
```

새 이미지, Markdown 파일, Mermaid 다이어그램은 자동으로 표시됩니다. 에이전트가 무엇을 시도하는지, 그 이유는 무엇인지 짧은 메모를 게시할 수도 있습니다.

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

테스트 실행 결과는 카드로 표시할 수 있습니다.

```sh
zoshyt test pytest -q
```

카드에는 `✓ passed` 또는 `✗ failed`가 표시됩니다. 같은 명령을 다시 실행하면 카드가 교체됩니다. 에이전트에게 [지침](/docs/tell-your-agent/)을 주어 메모를 게시하고 테스트를 zoshyt test로 실행하도록 하세요.

![The Zoshyt pane with a note, Trying a smaller step: the loss jumps, and a test card that says passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "A note and a test card from the two commands above.")

패널에는 에이전트가 게시하거나 저장한 항목이 표시됩니다. 모든 동작, diff, 로그를 볼 수는 없습니다. 메모는 에이전트가 작성하므로 중요한 주장은 git과 테스트로 확인하세요. macOS와 Linux에서 실행되며 Windows 버전은 없습니다. 이미지에는 Kitty graphics 프로토콜이 필요합니다. Linux 터미널의 이미지 표시는 아직 확인하지 않았습니다.

## 설계를 다이어그램으로 확인하기

흐름은 문단 세 개보다 다이어그램 하나로 확인하는 편이 빠를 수 있습니다. Mermaid 블록을 요청해 보세요. GitHub는 Markdown의 블록을 그려 주며, [Mermaid 가이드](/guides/mermaid-in-the-terminal/)에서는 터미널에서 보는 방법을 소개합니다.

## 무엇을 살펴볼까

무엇에 주의할지 알면 작업을 살펴보는 것이 도움이 됩니다. 다음과 같은 상황을 발견하면 에이전트를 멈추고 물어보세요.

- 검사를 통과시키려고 테스트를 수정하거나 건너뛰었습니다.
- 작업에 필요 없는 파일이 변경되었습니다.
- 요청하지 않은 의존성을 추가했습니다.
- 작게 수정하면서 같은 명령이 여러 번 실패했습니다.
- 마지막 수정 후 테스트를 실행하지 않고 성공했다고 합니다.

확인 목록은 의도적으로 짧게 구성했습니다. 각 항목은 `git diff`나 테스트 카드로 쉽게 확인할 수 있습니다.

## 상황에 맞는 도구

| 질문 | 도구 |
|---|---|
| 무엇을 할 예정인가요? | 계획 모드 |
| 방금 무엇을 실행했나요? | 대화 기록 |
| 무엇이 바뀌었나요? | `git status`, `git diff` |
| 여전히 작동하나요? | 감시 도구나 카드의 테스트 결과 |
| 왜 이 방법을 택했나요? | 메모와 다이어그램 |
| 내 입력을 기다리나요? | 훅 |

전부 쓸 필요는 없습니다. 작은 수정은 diff와 테스트 한 번으로 충분합니다. 오래 걸리는 작업에서는 계획, 짧은 메모, 테스트 카드를 확인하면 작업이 잘못된 방향으로 갈 때 일찍 중단할 수 있습니다.

## 자주 묻는 질문

### Claude Code 이외의 에이전트와도 쓸 수 있나요?

git과 테스트 감시 도구는 어떤 에이전트와도 사용할 수 있습니다. `zoshyt`는 셸 명령을 실행할 수 있는 모든 터미널 에이전트 옆에서 작동합니다. 여기에서 설명한 계획 모드, 대화 기록 뷰어, 훅은 Claude Code의 기능입니다.

### 실수를 발견하면 에이전트를 중단할 수 있나요?

가능합니다. Claude Code에서는 `Esc`를 눌러 작업을 중단한 뒤 무엇이 잘못됐는지 설명하세요. 잘못된 방향으로 오래 진행한 뒤 되돌리는 것보다 일찍 고치는 편이 쉽습니다.

### 작성한 코드를 한 줄씩 모두 읽어야 하나요?

커밋하거나 병합하기 전에 diff를 읽으세요. 메모와 카드는 어느 부분을 살펴볼지 알려 줍니다. 실제 변경 사항도 직접 확인하세요.
