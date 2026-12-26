---
title: "ターミナルで Mermaid の図を表示する方法"
description: "ブラウザーなしで Mermaid を表示します。mermaid-ascii の文字表示、mermaid-cli の PNG、監視ペインを比較します。"
h1: "ターミナルで Mermaid の図を表示する"
updated: 2026-12-26
---

ターミナルで Mermaid の図を見るには、三つの方法があります。mermaid-ascii で文字に変換する、mermaid-cli で PNG を生成して表示する、または `zoshyt watch` ペインを開き、新しい図を自動で描画する方法です。画像対応のターミナルが必要なのは画像を表示する場合です。

## 図のサンプル

次の内容を `flow.mmd` として保存します。

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![A flowchart from left to right: Order leads to the question Milk left?. Yes leads to Make drink, no leads to Buy milk and then to Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "The sample as Zoshyt draws it, in the colors of a dark terminal.")

## 方法 1：文字で描く

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) は罫線文字を使って図を表示します。

```sh
mermaid-ascii --file flow.mmd
```

画像表示が不要なので、SSH でも使えます。すべての Mermaid の図に対応するわけではないため、使いたい種類が README に載っているか確認してください。

## 方法 2：PNG を生成して表示する

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) は Mermaid プロジェクトのコマンドラインツールです。SVG、PNG、PDF ファイルを生成できます。

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

生成した PNG を [timg](https://github.com/hzeller/timg) や [chafa](https://github.com/hpjansson/chafa) などのビューアーで表示します。

```sh
timg flow.png
```

生成された画像ファイルは文書やプルリクエストにも貼れます。変更のたびに二つのコマンドを実行する必要があります。

## 方法 3：変更された図を自動表示するペインを使う

[Zoshyt](/docs/install/) はプロジェクトを監視します。ペインを開いている間に作成・変更された `.mmd`、`.mermaid` ファイルや、Markdown ファイル内の `mermaid` コードブロックを描画します。

```sh
zoshyt watch
```

エディターやエージェントの横に開いておきます。メモに図を添えて投稿することもできます。

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![A note in the Zoshyt pane with two boxes, Order and Make drink, joined by an arrow.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "The note from this command: the pane shows the diagram, not its code.")

`z` を押すと、テキストと図をペイン全体に表示できます。壊れている図はコードのままとなり、理由が一行で表示されます。

フローチャート、シーケンス図、クラス図、状態図、ER 図、ガントチャート、マインドマップは確認済みです。Ghostty、kitty、WezTerm など、Kitty graphics プロトコル対応のターミナルが必要です。画像非対応の場合はコードのままです。Linux では DejaVu Sans などの一般的なフォントも必要で、ターミナルの画像表示は未確認です。Windows 版はありません。

## 図のサイズ

ターミナルのペインは小さいため、図は小さくまとめます。箱が数個のフローチャートは読みやすく、登場要素が多い横長のシーケンス図はラベルが読みづらいほど縮むことがあります。大きな設計は、問いごとに二枚か三枚の図に分けます。幅が狭いペインでは `flowchart TD` で上から下に並べると収まりやすくなります。長いラベルは箱を広げ、画像全体を縮めるため、短いラベルも有効です。

![The sample flowchart from top to bottom in a narrow pane, with labels that are easy to read.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "The same sample with `flowchart TD`, in a pane only 26 characters wide.")

## ブラウザーが向いている場合

ターミナル以外で見るほうが便利な場合もあります。GitHub は Markdown ファイル、Issue、プルリクエストで [Mermaid ブロックを描画](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)します。図をチームで共有するには、プッシュするだけで済みます。構文は [Mermaid のサイト](https://mermaid.js.org)に載っています。

## 方法の比較

| 方法 | 画像表示機能が必要か | 自動更新 | 出力 |
|---|---|---|---|
| mermaid-ascii | 不要 | なし | テキスト |
| mermaid-cli とビューアー | 鮮明な画像を見るには必要 | なし | SVG、PNG、PDF |
| zoshyt watch | 必要 | あり | ペイン内の画像 |
| GitHub | 不要。ブラウザーを使用 | プッシュ時 | Web ページ |

## エージェントから図を受け取る

Claude Code などのエージェントは、設計を Mermaid ブロックで説明することがあります。描画した状態で見るには、`.mmd` に保存するか、`zoshyt post` で投稿するように頼みます。[エージェント向けの指示](/docs/tell-your-agent/)では、文よりも図で伝わりやすいときに、メモに図を添えるよう伝えています。

## よくある質問

### Node を入れなくても Mermaid を表示できますか？

はい。mermaid-ascii はバイナリで配布され、Zoshyt は Homebrew または uv でインストールできます。mermaid-cli のインストールは npm を使います。

### Zoshyt で図がコードのままなのはなぜですか？

図が壊れているか大きすぎる、またはターミナルが画像に対応していないか、Linux に一般的なフォントがありません。画像非対応のターミナルではメッセージは出ません。ほかの場合は理由が一行で表示されます。

### 独自の配色は使えますか？

Zoshyt はターミナルの配色で描画し、図でテーマや色が指定されていればその設定を維持します。
