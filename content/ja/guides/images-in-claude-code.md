---
title: "Claude Code で画像を見る方法"
description: "対応ターミナルでは Claude Code のサムネイルを使えます。ほかの環境でグラフを見るには別ペインや画像ビューアーを使います。"
h1: "Claude Code で画像を見る"
updated: 2026-12-26
---

まず使っているターミナルを確認します。最近の Claude Code は Ghostty、kitty、iTerm2 の全画面モードでサムネイルを表示します。ほかの環境で表示したい場合や、新しいグラフを常に見えるようにしたい場合は、別ペインで `zoshyt watch` を使うか、ターミナル用画像ビューアーでファイルを表示します。

## Claude Code の標準機能

[Claude Code の変更履歴](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)には次のように記載されています。

- 2.1.353 で Ghostty と kitty の全画面の会話ログにサムネイルが追加され、クリックして拡大できます。
- 2.1.354 で iTerm2 3.7.9 以降にも追加されました。tmux 内では使えません。
- どちらもサードパーティーのプロバイダーでは使えません。

入力欄で `/tui fullscreen` を実行すると、全画面表示に切り替わります。Ghostty と kitty のサムネイルは `CLAUDE_CODE_IMAGE_THUMBNAILS=0` で無効にできます（[環境変数](https://code.claude.com/docs/en/env-vars)）。

これで足りる場合は追加のツールは不要です。リストにないターミナルを使う場合、iTerm2 で tmux を使う場合、スクリプトが出力する画像を会話の横に表示し続けたい場合は、以下の方法が使えます。

![Three terminal windows: a small plot inside the chat, a plot printed below a viewer command, and a side pane with two plots beside the chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Three places for a picture: inside the chat, below a viewer command, or in a pane beside the agent.")

## 方法 1：ビューアーのコマンドを使う

ターミナル用画像ビューアーはシェルで画像を表示します。エージェントのチャットから離れ、別ペインのシェルから実行してください。

| ツール | ドキュメントにある機能 |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | kitty で画像を表示し、tmux を経由した表示も可能 |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | WezTerm と iTerm2 で画像を表示 |
| [`chafa`](https://github.com/hpjansson/chafa) | ターミナル用グラフィックスまたは文字で画像を表示 |
| [`timg`](https://github.com/hzeller/timg) | Sixel、Kitty、iTerm2 に対応。利用できない場合はブロック文字で表示 |
| [`viu`](https://github.com/atanunq/viu) | Sixel、iTerm2、Kitty に対応。利用できない場合はブロック文字で表示 |

```sh
wezterm imgcat plot.png
timg plot.png
```

一つのファイルをさっと見たいときや、SSH で作業中に、プロジェクトの監視ツールを増やしたくないときに向いています。

## 方法 2：新しい画像を自動表示するペインを使う

[Zoshyt](/docs/install/) はエージェントの横に開くペインです。開いている間にプロジェクトで作成・変更された PNG、JPEG、GIF、WebP、SVG を表示します。

```sh
brew trust turman17/tap        # 初回のみ
brew install turman17/tap/zoshyt
zoshyt watch                   # プロジェクト内の別ペインで実行
```

Claude にグラフを作成してファイルに保存するよう頼みます。グラフがペインに表示され、新しいものほど下に並びます。`z` を押すとペイン全体に広がります。

![A card named plot.png in the Zoshyt pane, with a line plot that rises from 2 to 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "The plot from the Python example below, in the pane a moment after the script saved it.")

`build/` などは git の無視対象になることが多く、Zoshyt はその中のファイルを自動表示しません。その場合はファイルを投稿します。

```sh
zoshyt post build/plot.png
```

Zoshyt には Ghostty、kitty、WezTerm など、Kitty graphics プロトコル対応のターミナルが必要です。macOS と Linux で動作します。Windows 版はありません。Linux のターミナルでの画像表示は未確認です。[プロジェクトを監視する](/docs/watch/) を参照してください。

## 方法 3：ターミナルの外で開く

OS の画像ビューアーなら常に使えます。macOS では次を実行します。

```sh
open plot.png
```

多くの Linux デスクトップでは `xdg-open plot.png` を使います。数枚なら手軽ですが、エージェントが数分置きに保存するグラフを毎回開くのは手間がかかります。

## Python のグラフ

ターミナルで作業しているとグラフのウィンドウを見落としやすく、サーバーには表示する画面もありません。グラフはファイルに保存し、Claude にも同じように頼みます。

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

データ分析では [ターミナルで実行中のノートブック](/guides/jupyter-in-the-terminal/)を使うと、グラフを作ったセルの下にそのまま表示できます。

## どの方法を選ぶか

| 目的 | 選択肢 |
|---|---|
| 対応ターミナルでチャット内の画像を見る | Claude Code のサムネイル |
| ファイルを一度見る | ビューアーのコマンド |
| 新しいグラフや図を毎回見る | 監視ペイン |
| 設定なしで画像を原寸で見る | OS の画像ビューアー |

## よくある質問

### ファイル名やプレースホルダーしか表示されないのはなぜですか？

ターミナルか表示モードが画像に対応していない可能性があります。上の一覧を確認し、全画面表示と、通常のシェルからビューアーを実行する方法を試してください。

### tmux 内でも使えますか？

ツールごとに異なります。tmux 内では、Claude Code の iTerm2 用サムネイルは無効です。kitty のドキュメントでは、マルチプレクサーに対応がないと、画像プロトコルが動作しないことがあると説明しています。

### Claude も画像を確認できますか？

Claude は独自のツールで画像ファイルを読みます。ビューアーや Zoshyt のペインが変えるのはあなたの画面表示だけです。
