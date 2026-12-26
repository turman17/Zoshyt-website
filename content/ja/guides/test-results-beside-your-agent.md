---
title: "エージェントの横でテスト結果を見る方法"
description: "ファイル監視、テストランナーのウォッチモード、結果カードを使い、エージェントの作業中もテストの失敗を確認できます。"
h1: "エージェントの横でテスト結果を見る"
updated: 2026-12-26
---

エージェントの横でテスト結果を見るには、別ペインで実行します。ウォッチモードやファイルウォッチャーなら、ファイルが変わるたびに再実行できます。`zoshyt test` はエージェントのテスト実行を一回ずつカードにし、失敗したテストと理由をチャットをさかのぼらずに確認できます。

## 結果を見逃しやすい理由

エージェントは自身の出力欄でテストを実行します。作業が続くとテスト結果が流れていきます。前の失敗は何行も上にあり、そのあとテストを再実行していないことにも気づかない場合があります。

![Two terminal windows. In the first, a line with a red cross has moved up out of view. In the second, a card with the red cross stays in view.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "In the agent’s output a failure scrolls out of view. A card in a second pane stays.")

変更のたびに自分でテストを実行する方法と、エージェントが実行したテストを確認する方法があります。

## 変更のたびにテストを実行する

多くのテストランナーにはウォッチモードがあります。

```sh
vitest          # 開発用のターミナルで変更を監視
jest --watch    # 変更されたファイルのテストを再実行
```

[Vitest](https://vitest.dev/guide/cli.html) と [Jest](https://jestjs.io/docs/cli) のコマンドラインのドキュメントを参照してください。

Python では、コードが変わると [pytest-watcher](https://github.com/olzhasar/pytest-watcher) が pytest を再実行します。

```sh
ptw .
```

[watchexec](https://github.com/watchexec/watchexec) は言語を問わずファイルを監視し、コマンドを実行します。

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/) も同様に使えます。監視するファイルの一覧は標準入力で渡します。

```sh
ls *.py | entr pytest -q
```

エージェントの設定を変えずに使えます。編集の途中でテストが走る場合があり、エージェントもテストを実行すると二重に実行されます。

## エージェントが実行した結果を表示する

`zoshyt test` はコマンドをラップして実行します。コマンドは通常どおり動き、出力と終了コードも同じです。結果は `zoshyt watch` ペインのカードになります。

```sh
zoshyt watch                # 別ペインで実行
zoshyt test pytest -q       # エージェントが実行するコマンド
```

終了コードが 0 ならカードに `✓ passed`、それ以外なら `✗ failed` と表示されます。テスト、リンター、ビルドに使えます。`Ctrl+C` で中断すると `interrupted` と表示されます。同じディレクトリで同じコマンドを再実行すると、フィードの末尾でカードが置き換わります。

pytest、cargo test、go test、vitest、jest の場合、失敗カードには失敗したテスト名が最大 10 件、最初の失敗の内容が最大 60 行表示されます。出力から確実に分かる場合は件数も表示します。`go test` が成功件数を出力するのは `-v` を指定したときだけです。ほかのコマンドでは最大 60 行を表示します。

![A test card that says failed, 2 of 4 tests, with the names of both tests and the failed assert. Below it, the card after the next run: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "The card of `pytest -q` with two failed tests, and the card that replaced it after the fix.")

`z` を押すと出力全体を開けます。1 MB を超える出力は先頭と末尾だけが保存され、カードに件数は表示されません。

## エージェントに使わせる

`AGENTS.md` または `CLAUDE.md` にルールを一つ追加します。

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

`&&` やパイプのあるコマンド行は次のようにします。

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

[エージェント向けの指示全文](/docs/tell-your-agent/)を使えば、カードを選んで「この失敗」と伝えることもできます。

エージェントがルールを忘れることもあります。カードが表示されなければ、もう一度指示してください。

## 利用上の注意

- 出力は `.zoshyt/` にそのまま保存されます。コマンドが出力したパスワードやキーも含まれます。ファイルは手元のコンピューターに残り、このディレクトリは git の無視対象になります。
- 出力一件につき約 1 MB まで、全体で 50 MB まで保存します。
- 手元で `zoshyt test` を実行すると、出力が Zoshyt を経由するため、一部のツールは色を出力しません。
- Zoshyt は macOS と Linux で動作します。Windows 版はありません。

## 目的別の選び方

| 目的 | 使うもの |
|---|---|
| 保存するたびにテストする | テストランナーのウォッチモード |
| ファイル変更時に任意のコマンドを実行する | watchexec または entr |
| エージェントが実行した結果を見る | `zoshyt test` |
| ほかのツールで読めるレポートを作る | テストランナーのレポート。例は [pytest の JUnit XML](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

カードに残るのは、そのコマンドの最新の実行結果だけです。複数回の結果を比較するには、レポートを保存します。自分の編集にはウォッチャー、エージェントの実行にはカードというように併用できます。

## よくある質問

### zoshyt test でテストの動作は変わりますか？

出力と終了コードは変わらず、結果だけが記録されます。受け取るのはコマンド一つです。シェルの構文を含む行は、上の例のようにシェル経由で渡します。

### ペインは開いておく必要がありますか？

いいえ。`zoshyt test` はペインを閉じた状態でも動作し、次にペインを開けばカードを確認できます。

### コードはどこかに送信されますか？

テストカードは AI を使わず、外部にも送られません。ペインは GitHub に最新バージョン番号を問い合わせます。この確認は `ZOSHYT_NO_UPDATE_CHECK=1` で無効にできます。
