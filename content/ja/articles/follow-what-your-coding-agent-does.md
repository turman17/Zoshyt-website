---
title: "コーディングエージェントの作業を追う方法"
description: "計画モード、会話ログ、git diff、フックと、メモやテスト結果を表示するペインでエージェントの作業を追います。"
h1: "エージェントの作業を追う"
updated: 2026-12-26
---

エージェントの作業では、計画、変更内容、チェック結果の三つを確認します。計画は計画モードや会話ログ、変更は git、チェックはテスト結果で確認できます。隣のペインには、メモ、図、結果を届くたびに表示できます。

## 作業前に計画を聞く

Claude Code には計画モードがあります。`Shift+Tab` を押して [権限モード](https://code.claude.com/docs/en/permission-modes) を順に切り替えてください。ファイルが変わる前に進め方を確認できます。ほかのエージェントでも、「先に手順を挙げて」と頼めば同じように確認できます。

どの時点で作業を止めて確認するかも決めておきます。たとえばデータの取り込みで不正な行の扱いを変更するなら、差分を見て初めて知るより、実装前に決めたほうがよいでしょう。

![A line in three parts. Before the work: a plan. During it: the transcript and notes. After it: the diff and the tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "What to look at before, during and after the work.")

## 作業中は会話ログを見る

Claude Code では `Ctrl+O` で [会話ログのビューアー](https://code.claude.com/docs/en/interactive-mode) が開き、ツールの使用履歴を詳しく確認できます。どのコマンドを実行したのか正確に知りたいときに使います。

履歴はすべて載っているため長くなります。一つの手順を確認するのに向いており、全体を見るには手間がかかります。

## 変更内容は git で確認する

エージェントの説明にかかわらず、ディスク上の変更は git で確認できます。

```sh
git status --short
git diff --stat
git diff
```

新しいファイルをステージするまでは `git diff` に出ないため、ステータス一覧も確認します。大きな作業の前にコミットしておくと、差分に新しい作業の変更だけが出ます。並行作業では、Claude Code がセッションごとに別の [git worktree](https://code.claude.com/docs/en/common-workflows) を使うと、編集がぶつかりません。

## 入力が必要なときに通知を受け取る

Claude Code の [フック](https://code.claude.com/docs/en/hooks-guide) は、イベントに応じて指定したコマンドを実行します。たとえば入力待ちの通知や、ファイルを編集するたびにコマンドを実行する設定ができます。別のウィンドウで作業するときに役立ちます。

## メモ、図、テストを横のペインに表示する

[zoshyt watch](/docs/watch/) は、エージェントの成果を横で集めるペインです。

```sh
zoshyt watch
```

新しい画像、Markdown ファイル、Mermaid の図は自動で表示されます。何を試すのか、その理由とともに短いメモを投稿させることもできます。

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

テストの実行結果もカードにできます。

```sh
zoshyt test pytest -q
```

カードには `✓ passed` か `✗ failed` と表示されます。同じコマンドを再実行するとカードが置き換わります。[エージェント向けの指示](/docs/tell-your-agent/)を渡し、メモの投稿と、テストを zoshyt test 経由で実行する方法を伝えます。

![The Zoshyt pane with a note, Trying a smaller step: the loss jumps, and a test card that says passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "A note and a test card from the two commands above.")

ペインに表示されるのはエージェントが投稿・保存したもので、すべての操作や差分、ログを表示する機能はありません。メモはエージェントが書くので、重要な主張は git とテストで確認します。macOS と Linux で動作します。Windows 版はありません。画像には Kitty graphics プロトコルが必要です。Linux でのターミナル画像表示は未確認です。

## 設計を図で確認する

流れを確認するのに、三段落の説明より図のほうが早いこともあります。Mermaid ブロックを頼んでみてください。GitHub は Markdown 内のブロックを描画します。ターミナルに表示する方法は [Mermaid のガイド](/guides/mermaid-in-the-terminal/) を参照してください。

## 注意して見る点

何に注意するか分かっていると、監視が役立ちます。次のような状況を見かけたら、作業を止めて確認してください。

- テストを通すために、テスト自体が変更されたりスキップされたりしている
- 作業に不要なファイルまで変更されている
- 頼んでいない依存関係が追加されている
- 小さな変更を挟みながら同じコマンドが何度も失敗している
- 最後の編集後にテストしていないのに、成功したと報告されている

確認点はあえて絞っています。どの項目も `git diff` やテストカードで確認できます。

## 場面に合うツールを選ぶ

| 知りたいこと | ツール |
|---|---|
| これから何をするか | 計画モード |
| 直前に何を実行したか | 会話ログ |
| 何が変わったか | `git status`、`git diff` |
| まだ動くか | ウォッチャーやカードでテスト結果を確認 |
| なぜその方法を選んだか | メモと図 |
| 入力を待っているか | フック |

すべて使う必要はありません。小さな修正なら差分と一度のテストで十分です。長い作業では、計画、短いメモ、テストカードを確認すると、方向を誤った時点ですぐに止められます。

## よくある質問

### Claude Code 以外のエージェントでも使えますか？

git とテストのウォッチャーはどのエージェントでも使えます。`zoshyt` は、シェルコマンドを実行できるターミナルのエージェントの横で使えます。ここで紹介した計画モード、会話ログのビューアー、フックは Claude Code の機能です。

### 誤りに気づいたらエージェントを止められますか？

はい。Claude Code では `Esc` を押して中断し、何が問題か伝えます。早めに直すほうが、誤った方向に進んだ作業を戻すより手間がかかりません。

### エージェントが書いた行を全部読むべきですか？

コミットやマージ前に差分を読んでください。メモとカードは確認すべき場所を探す助けになります。実際の変更にも目を通します。
