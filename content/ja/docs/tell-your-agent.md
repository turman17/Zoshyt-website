---
title: "Zoshyt の指示を AGENTS.md に追加"
description: "Claude Code のプラグインを入れるか、AGENTS.md に指示を追加し、メモやテスト結果を Zoshyt に表示します。"
h1: "エージェントに Zoshyt の使い方を伝える"
updated: 2027-01-02
---

Claude Code では Zoshyt のプラグインをインストールします。ほかのエージェントでは、プロジェクトに短い指示を一度貼り付けます。

## Claude Code: プラグインをインストールする

プラグインが Claude に Zoshyt のコマンドを教えるので、何も貼り付ける必要はありません。次のコマンドを一度だけ実行します。

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

次に、各プロジェクトで最初に一度 `/zoshyt:watch` と入力します。Claude が最初のメモを投稿し、それ以降はそのプロジェクトでセッションを始めるたびにペインがあることを把握します。ノートブックには `/zoshyt:notebook` と入力します。プラグインの中身は[テキストと小さなスクリプト一つ](https://github.com/turman17/zoshyt/tree/main/claude-plugin)です。

## ほかのエージェント: 指示文を貼り付ける

プロジェクトの `AGENTS.md` または `CLAUDE.md` に短い指示を一度貼り付けます。使う Zoshyt コマンドをエージェントに伝えると、メモ、テスト結果、ノートブックのセルがペインに表示されます。git の無視対象でない画像と Markdown ファイルは、この指示がなくても表示されます。

エージェントに合わせてファイルを選びます。

- **Codex** は [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md) を読みます。
- **Claude Code** は `CLAUDE.md` を読み込むので、指示文はそこに書いておくと確実です。最近のバージョンでは、現在のディレクトリとその上位ディレクトリのどこにも `CLAUDE.md` や `CLAUDE.local.md` がない場合に限り、`AGENTS.md` も読み込まれます。複数のエージェントで同じ指示文を使うには、`AGENTS.md` に指示を書き、`CLAUDE.md` に `@AGENTS.md` の行を追加します（[Claude Code のドキュメント](https://code.claude.com/docs/en/memory#agents-md)）。
- **ほかのエージェント**では、そのエージェントが読むファイルを使います。指示文は通常の Markdown です。

用途に合う部分を使います。前半は `zoshyt watch` 用、後半はノートブック用です。

## 監視ペイン用

以下の指示ブロックはエージェントが読むため、英語のままです。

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

## ノートブック用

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

## 動作を確認する

エージェントを再起動して新しい指示を読み込ませます。そのあと、次に何をするかをメモに投稿するように頼みます。ペインにメモが出なければ、以下を確認してください。

- ペインで `zoshyt watch` を同じプロジェクトフォルダーから実行しているか。
- エージェントにシェルコマンドの実行権限があるか。
- エージェントが読むファイルに指示文が入っているか。複数のペインが開いている場合、`--selected` は最後に選択を動かしたペインを使います。

## 指示の意図

`--about` は各セルに短い説明を保存します。`c` を押すと、AI に別途問い合わせずにコードの説明を読めます。`zoshyt test` はコマンドの出力と終了コードをそのまま残すため、エージェントは従来と同じ結果を読み取れます。`--selected` なら、画面上の対象を言葉で説明せずに指し示せます。`--if-id` は、`b` でセルを追加した後に、エージェントが誤ったセルを変更するのを防ぎます。

バージョン 0.2.0 より前にノートブック用の指示文を貼り付けた場合は、上の指示文に置き換えてください。古い指示文は id を使いません。古いコマンドは引き続き使えます。

プロジェクトに合わせて指示を書き換えてください。独自のテストコマンドを指定したり、不要なら数式のルールを削ったりできます。指示は強制されないため、エージェントが忘れることもあります。メモやテストカードがなければ指示を思い出させてください。

関連項目は [プロジェクトを監視する](/docs/watch/) と [実行中のノートブック](/docs/notebook/) です。
