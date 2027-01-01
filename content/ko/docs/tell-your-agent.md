---
title: "AGENTS.md에 Zoshyt 지침 추가하기"
description: "Claude Code 플러그인을 설치하거나 AGENTS.md에 지침을 넣어 에이전트가 Zoshyt에 메모와 테스트를 올리게 합니다."
h1: "에이전트에게 Zoshyt 사용법 알리기"
updated: 2027-01-02
---

Claude Code에서는 Zoshyt 플러그인을 설치하세요. 다른 에이전트라면 프로젝트에 짧은 지침을 한 번 붙여 넣으세요.

## Claude Code: 플러그인 설치하기

플러그인이 Claude에게 Zoshyt 명령을 알려 주므로 붙여 넣을 것이 없습니다. 다음 명령을 한 번 실행하세요.

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

그런 다음 각 프로젝트에서 처음 한 번 `/zoshyt:watch`를 입력하세요. Claude가 첫 메모를 올리고, 그 뒤로는 그 프로젝트에서 세션을 시작할 때마다 패널이 있다는 것을 압니다. 노트북에는 `/zoshyt:notebook`을 입력하세요. 플러그인은 [텍스트와 작은 스크립트 하나](https://github.com/turman17/zoshyt/tree/main/claude-plugin)로 이루어져 있습니다.

## 다른 에이전트: 지침 붙여 넣기

프로젝트의 `AGENTS.md`나 `CLAUDE.md`에 짧은 지침을 한 번 붙여 넣으세요. 에이전트가 사용할 Zoshyt 명령을 알면 메모, 테스트 결과, 노트북 셀이 패널에 표시됩니다. git이 무시하지 않는 이미지와 Markdown 파일은 지침 없이도 표시됩니다.

에이전트에 따라 파일을 선택하세요.

- **Codex**는 [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md)를 읽습니다.
- **Claude Code**는 `CLAUDE.md`를 읽으므로 이 파일에 지침을 두는 것이 확실합니다. 최근 버전은 현재 폴더와 상위 폴더 어디에도 `CLAUDE.md`나 `CLAUDE.local.md`가 없을 때만 `AGENTS.md`도 읽습니다. 여러 에이전트가 같은 지침을 사용하려면 `AGENTS.md`에 지침을 작성하고 `CLAUDE.md`에 `@AGENTS.md` 한 줄을 추가하세요([Claude Code 문서](https://code.claude.com/docs/en/memory#agents-md)).
- **다른 에이전트**라면 해당 에이전트가 읽는 파일을 사용하세요. 지침은 일반 Markdown입니다.

필요한 부분을 사용하세요. 첫 번째는 `zoshyt watch`용이고 두 번째는 노트북용입니다.

## 감시 패널용

아래 지침 블록은 에이전트가 읽으므로 영어로 유지합니다.

````markdown
## Watch pane
I watch this project in a zoshyt pane. New images, Markdown files and Mermaid files
(`.mmd`) appear there by themselves.
- Post a short note when you try something, and when you decide: what, why, and the result. Put a
  formula where it helps, between `$$` on lines of its own:
  ```sh
  zoshyt post <<'EOF'
  Trying ridge regression, because the features are correlated:

  $$\hat\beta = (X^T X + \lambda I)^{-1} X^T y$$
  EOF
  ```
- Where a picture explains better than words, such as a flow, a design or a plan, put a `mermaid`
  code block in the note.
- Show an image, a diagram or a Markdown file that git ignores: `zoshyt post build/plot.png`.
- Put `zoshyt test` in front of commands that run tests, a linter or a build, such as
  `zoshyt test pytest -q`. It passes on the output and the exit code, and I see the result. With
  `&&`, a pipe or a variable in front (`CI=1 …`): `zoshyt test bash -c '…'`.
- When I say "this image", "this card", "this note" or "this failure", run
  `zoshyt show --selected .` first: it prints the text of the note, the path of the file to open, or
  the result of the run with its failures and the path of the whole output.
````

## 노트북용

````markdown
## Notebook
I watch `notes.ipynb` in a zoshyt pane. Use these commands and do not edit the file directly.
- Add and run a cell (prints its number, then its output):
  ```sh
  zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
  print("hello")
  EOF
  ```
- Add text: `zoshyt add notes.ipynb --markdown`, with the text on stdin. Where a picture explains
  better, such as a flow or a design, put a `mermaid` code block in it.
- Fix cell 3: numbers shift when I add a cell, so get its id with
  `zoshyt show notes.ipynb 3 --with-id` and check that it is the cell you mean. Then
  `zoshyt edit notes.ipynb 3 --if-id=ID` with the new source on stdin, and
  `zoshyt run notes.ipynb 3 --if-id=ID`. An error that the cell does not have the id means that
  nothing was changed or run: it names the number to use now. Editing keeps the id. Leave
  `--if-id` out only for a cell with `no saved id`.
- Whenever you add or edit a code cell, pass `--about` with 1-3 plain sentences, without code, that
  say what it does.
- See cell 3 with its plots: `zoshyt show notes.ipynb 3` prints the paths of PNG files; open them.
- When I say "this cell", "this chart" or "this table", I mean the cell selected in my pane. Run
  `zoshyt show notes.ipynb --selected` first: it prints that cell with its number and plots. If I
  opened one plot over the pane, its line starts with `[selected plot:`, and I mean that one.
- Variables persist between cells. `zoshyt run notes.ipynb --all` starts afresh.
````

## 동작 확인하기

에이전트를 다시 시작해 새 지침을 읽게 하세요. 다음에 할 일을 메모로 게시해 달라고 요청하세요. 메모가 패널에 나타나야 합니다. 나타나지 않으면 다음을 확인하세요.

- 패널에서 `zoshyt watch`가 같은 프로젝트 폴더에서 실행 중인가요?
- 에이전트에게 셸 명령을 실행할 권한이 있나요?
- 지침이 에이전트가 읽는 파일에 들어 있나요? 패널이 여러 개 열려 있다면 `--selected`는 마지막으로 선택 항목을 옮긴 패널을 사용합니다.

## 지침을 이렇게 쓰는 이유

`--about`은 각 셀에 쉬운 설명을 저장합니다. `c`를 누르면 AI에 다시 요청하지 않고도 코드가 하는 일을 읽을 수 있습니다. `zoshyt test`는 명령의 출력과 종료 코드를 유지하므로 에이전트는 이전과 같은 결과를 읽습니다. `--selected`를 쓰면 화면의 항목을 말로 설명할 필요 없이 가리킬 수 있습니다. `--if-id`는 `b`로 셀을 추가한 뒤 에이전트가 잘못된 셀을 변경하지 않도록 막아 줍니다.

0.2.0 이전 버전일 때 노트북 지침을 붙여넣었나요? 이전 지침은 id를 사용하지 않으므로 위의 지침으로 바꾸세요. 이전 명령도 계속 작동합니다.

프로젝트에 맞게 문구를 수정할 수 있습니다. 예를 들어 자체 테스트 명령을 지정하거나 쓸 일이 없는 수식 규칙을 빼도 됩니다. 지침은 강제되지 않으므로 에이전트가 규칙을 잊기도 합니다. 메모나 테스트 카드가 보이지 않으면 지침을 다시 알려 주세요.

관련 문서는 [프로젝트 감시하기](/docs/watch/)와 [실행 중인 노트북](/docs/notebook/)입니다.
