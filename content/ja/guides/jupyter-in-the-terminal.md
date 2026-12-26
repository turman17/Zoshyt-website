---
title: "ターミナルで Jupyter を使うツール"
description: "ターミナルで Jupyter ノートブックを実行・閲覧するための euporie、netbook、Zoshyt などの選び方を紹介します。"
h1: "ターミナルで Jupyter ノートブックを使う"
updated: 2026-12-26
---

Jupyter はブラウザーなしでターミナルでも使えます。手作業でノートブックを編集するなら euporie や netbook を使います。コーディングエージェントによるセルの作成や実行を確認するには Zoshyt が使えます。スクリプトや Markdown に変換するには nbconvert を使います。グラフの表示には画像対応のターミナルが必要です。

## ツールの比較

| ツール | 向いている用途 | アプリ内で編集 |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | Jupyter の本格的なターミナル作業環境 | 可 |
| [netbook](https://github.com/lyovushka/netbook) | 従来のノートブックと同じように操作 | 可 |
| [Zoshyt](https://github.com/turman17/zoshyt) | コーディングエージェントとカーネルを共有 | 不可 |
| [nbtui](https://github.com/chentoast/nbtui) | 保存済みノートブックの閲覧。アーカイブ済みで、最終変更は 2021 年 | 不可 |
| [nbconvert](https://github.com/jupyter/nbconvert) | ノートブックの形式変換 | 不可 |

## euporie

euporie は、ターミナルで動く Jupyter の対話型コンピューティング環境です。ノートブックアプリ、コンソール、プレビュー、ハブがあります。[README](https://github.com/joouha/euporie) では SSH サーバーやコンテナーでの利用が紹介されています。

セルを自分で書いて編集し、ノートブック表示に加えてコンソールなども使いたい場合に向いています。

## netbook

netbook は従来の Jupyter Notebook に近い操作を目指しています。[README](https://github.com/lyovushka/netbook) には kitty、iTerm2、WezTerm、Ghostty などで画像を表示できることが記載されています。インストールせずに試す方法も載っています。

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

従来のノートブックのキー操作に慣れていて、ターミナルでも同じように操作したい場合に向いています。

## Zoshyt

Zoshyt をペインに開いておくと、エージェントがシェルコマンドでノートブックを変更できます。

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![A notebook cell in the Zoshyt pane: Python code that makes a table with pandas, and the table with seven rows below it.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "A cell and its output in the pane, from the data analysis example.")

一つの Python カーネルをエージェントと共有します。`r` でセルを実行できますが、ペイン内でセルを編集することはできません。macOS と Linux で動作し、対応するのは Python カーネルのみです。Kitty graphics プロトコル対応のターミナルでグラフを描画します。ウィジェットや HTML、LaTeX の出力には対応しません。

![The agent and the Zoshyt pane both point to one kernel, and the kernel points to the file notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "The agent and you use the same kernel, so you see the same variables. Outputs are saved in the notebook file.")

エージェントがノートブックで行う処理を確認したい場合に向いています。キー一覧は [実行中のノートブック](/docs/notebook/) を参照してください。

## ノートブックを読むだけの場合

簡単な確認ならアプリは不要なこともあります。[nbconvert](https://github.com/jupyter/nbconvert) でノートブックを Markdown やスクリプトに変換できます。

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui は kitty でグラフも表示できるビューアーです。リポジトリはアーカイブ済みで、最終変更は 2021 年なので、今後の修正は期待できません。

## SSH 上の Jupyter

サーバーにコードがある場合、ターミナル用ツールを使えばブラウザーに必要なポート転送を省けます。サーバー上の Python 環境と同じ場所にツールをインストールします。画像はターミナル用のグラフィックスとして送られるため、手元のターミナルが対応している必要があります。

![A server holds the notebook and the kernel. Data goes over SSH to a terminal, which shows a plot.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "The notebook and its kernel stay on the server. Your own terminal draws the plot.")

tmux 内で画像を表示できるかは、ツールと tmux の設定次第です。netbook の README によると、設定すれば tmux で動作します。

## Git とノートブックのファイル

ターミナルでの作業では git をよく使います。`.ipynb` は JSON で、グラフなどの出力も入るため、差分が長くなります。コミットする内容を確認してください。読みやすい状態でレビューしたい場合は、nbconvert でスクリプトに変換して比較します。出力もファイルに保存されるため、プッシュ前にキーや非公開のデータが含まれていないか確認します。

## 選ぶ前の確認

- セルを手で編集するなら、euporie か netbook を選びます。
- エージェントが編集するなら、Zoshyt を選びます。
- R や Julia が必要なら別のツールを使います。Zoshyt は Python のみに対応します。
- 対話型ウィジェットが必要なら、ブラウザーで JupyterLab を使い続けます。

JupyterLab は Zoshyt のファイルロックを認識しません。同じノートブックを両方で開くと、互いの変更を上書きすることがあります。

## よくある質問

### 手持ちの .ipynb ファイルは使えますか？

はい。各ツールは標準のノートブックファイルを読めます。Zoshyt は通常の `.ipynb` として保存するので、あとから Jupyter で開けます。

### すべてのターミナルでグラフを表示できますか？

画像対応のターミナルが必要です。Zoshyt では Kitty graphics プロトコルを使います。未対応の場合、グラフは一行のプレースホルダーになります。[画像を表示できるターミナル](/articles/terminals-that-show-images/) を参照してください。

### Jupyter は別途インストールする必要がありますか？

Zoshyt で必要なのはプロジェクト内の `ipykernel` です。JupyterLab の Web アプリは不要です。

```sh
uv add --dev ipykernel
```
