---
title: "macOS・Linux に Zoshyt をインストール"
description: "Homebrew または uv で Zoshyt を入れ、エージェントの横にペインを開きます。更新と削除もそれぞれ一つのコマンドでできます。"
h1: "Zoshyt のインストール"
updated: 2026-12-27
---

macOS または Linux に Homebrew か uv で Zoshyt をインストールします。次にエージェントの横にペインを開き、プロジェクト内で `zoshyt watch` を実行します。グラフの表示には Kitty graphics プロトコル対応のターミナルが必要です。ノートブックを実行する場合は、プロジェクトに `ipykernel` を入れます。

## 必要なもの

- macOS または Linux。Windows 版はありません。Linux では Debian 12 で動作を、kitty で画像表示を確認しました。試した結果をお寄せください。
- グラフの表示には Ghostty、kitty、WezTerm など、[Kitty graphics プロトコル](https://sw.kovidgoyal.net/kitty/graphics-protocol/)対応のターミナルが必要です。macOS のターミナルなど、ほかのターミナルではグラフは一行の表示になり、`z` キーかクリックでプレビュー、Linux ではお使いの画像ビューアーで開けます。SSH 経由では、その一行が表示されるだけです。
- ノートブックを使う場合は、プロジェクトに `ipykernel` を入れた Python 環境が必要です。

## Homebrew でインストールする

```sh
brew trust turman17/tap        # 初回のみ。新しい Homebrew はサードパーティーの tap の使用前に確認する
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) は macOS と Linux で使えます。

## uv でインストールする

[uv](https://docs.astral.sh/uv/) は、Python がなければ取得してくれます。

```sh
uv tool install zoshyt
```

インストールせずに試すには、プロジェクト内で `uvx zoshyt watch` を実行します。エージェントから使うにはインストールが必要です。

リポジトリをクローンした場合は、その中で `uv tool install .` を実行します。

## ノートブックのカーネルを追加する

セルはノートブックと同じディレクトリか、その上にある最も近い `.venv` で実行されます。次のいずれかのコマンドで、そこに `ipykernel` を追加します。

```sh
uv add --dev ipykernel
# または
uv pip install ipykernel
```

`.venv` がなければ、Zoshyt はノートブックで指定された Jupyter カーネルを使います。`zoshyt watch` だけを使う場合は、この手順を省略できます。

## 最初のペインを開く

ターミナルを分割します。新しいペインでプロジェクトのディレクトリに移動し、次のいずれかを実行します。

```sh
zoshyt watch               # このプロジェクトでエージェントが作ったものを表示
zoshyt open notes.ipynb    # ノートブックを開く。ファイルはまだなくてもよい
```

エージェントなしで試すには、別のペインで次を実行します。

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

次に [エージェントにペインのことを伝えます](/docs/tell-your-agent/)。プロジェクトごとに一度で十分です。

## Herdr で使う

[Herdr](https://herdr.dev) からペインを開くこともできます。Zoshyt のインストール後、プラグインを追加します。

```sh
herdr plugin install turman17/zoshyt
```

Herdr の設定でキーを割り当てます。

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

そのキーを押すと、フォーカス中のペインの右側で、同じディレクトリに `zoshyt watch` が開きます。閉じるには `q` を押します。

## 更新とアンインストール

| | Homebrew | uv |
|---|---|---|
| 更新 | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| アンインストール | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

ペインを開くと、バックグラウンドで GitHub に最新のリリース番号を問い合わせます。使用中のバージョンが古いと、一行の通知が出ます。問い合わせにあなたやプロジェクトの情報は含まれませんが、通常の通信と同じく GitHub に IP アドレスは伝わります。`ZOSHYT_NO_UPDATE_CHECK=1` で無効にできます。

## 次の手順

- [プロジェクトを監視する](/docs/watch/)
- [実行中のノートブックを使う](/docs/notebook/)
