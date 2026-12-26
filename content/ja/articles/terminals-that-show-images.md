---
title: "画像を表示できるターミナルと対応プロトコル"
description: "ターミナルごとの画像表示機能を、Kitty graphics、Sixel、iTerm2 のインライン画像の対応状況から確認できます。"
h1: "画像を表示できるターミナル"
updated: 2026-12-26
---

ターミナルでの画像表示には、主に Kitty graphics、Sixel、iTerm2 のインライン画像という三つのプロトコルがあります。Ghostty と kitty は Kitty プロトコルを使い、iTerm2 と WezTerm は複数に対応し、Windows Terminal は Sixel に対応します。プログラムが使うプロトコルを、ターミナル側も理解できる必要があります。

## 三つのプロトコル

**Kitty graphics** は kitty ターミナルで生まれました。プログラムはピクセルを特殊なエスケープシーケンスで送ります。[プロトコルのページ](https://sw.kovidgoyal.net/kitty/graphics-protocol/)には、実装しているほかのターミナルも載っています。

**Sixel** は画像を文字で符号化する古い形式です。[chafa](https://github.com/hpjansson/chafa) などは、Sixel を含むターミナル用画像を生成できます。

**iTerm2 のインライン画像**は iTerm2 独自の [エスケープシーケンス](https://iterm2.com/documentation-images.html)を使います。画像を表示するスクリプトは `imgcat` です。

各プロトコルに互換性はありません。Kitty graphics しか出力しないツールでは、Sixel だけに対応するターミナルに画像を表示できません。

![A program sends Kitty graphics to a terminal that knows Kitty, and a plot appears. Another sends Sixel to the same kind of terminal, and there is no picture.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "The picture appears only if the program and the terminal use the same protocol.")

## ターミナル別の対応状況

| ターミナル | Kitty graphics | Sixel | iTerm2 の画像 |
|---|---|---|---|
| kitty | 対応 | 非対応 | |
| Ghostty | 対応 | 非対応 | |
| WezTerm | 対応 | 実験的に対応 | 対応 |
| iTerm2 | 対応 | 対応 | 対応 |
| Konsole | 対応 | 対応 | |
| Warp | 対応 | 非対応 | 対応 |
| foot | | 対応 | |
| Windows Terminal（1.22 以降） | | 対応 | |
| xterm | | 対応 | |
| VS Code のターミナル | | 設定すると対応 | |

空欄は対応状況を確認できていない項目です。

Kitty graphics の対応状況は [kitty のプロトコルページ](https://sw.kovidgoyal.net/kitty/graphics-protocol/)、Sixel は [Are We Sixel Yet?](https://www.arewesixelyet.com/) に基づきます。WezTerm の [機能一覧](https://wezterm.org/features.html)には三つすべてが載っています。Windows Terminal の Sixel 対応は [バージョン 1.22 とともに発表](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/)されました。

Are We Sixel Yet? によると、VS Code では `terminal.integrated.enableImages` を有効にする必要があります。また、Apple の Terminal.app と GNOME Terminal は Sixel に対応していないと報告されています。

## ターミナルで確認する

手早く確認するには、適当な PNG ファイルをビューアーで開きます。

```sh
kitten icat photo.png        # kitty で実行
wezterm imgcat photo.png     # WezTerm で実行
timg photo.png               # 表示方法を自動で選択
viu photo.png                # 表示方法を自動で選択
```

[timg](https://github.com/hzeller/timg) と [viu](https://github.com/atanunq/viu) は、利用可能なプロトコルがなければブロック文字で表示します。粗いブロック状の画像になるなら、ツールが利用可能なプロトコルを見つけられなかったということです。

## マルチプレクサーと SSH

SSH では画像をエスケープシーケンスとして送り、手元のターミナルが描画します。リモート側に必要なのは、そのシーケンスを出力するプログラムだけです。

tmux はプログラムとターミナルの間に入ります。kitty のドキュメントでは、tmux や screen がプロトコルをサポートしない場合は動作しないことがあると説明しています。`kitten icat` にはパススルーモードがあります。Are We Sixel Yet? によると、tmux は `--enable-sixel` を付けてビルドすると Sixel に対応します。同じ情報源によると、Zellij は 0.31.0 から Sixel に対応しています。

![Two rows, each with a program, tmux and a terminal. In the first, tmux passes the picture on and a plot appears. In the second it does not, and the terminal stays empty.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux has to pass the picture on. If it does not, your terminal never gets it.")

マルチプレクサー内で画像が消える場合は、その外で一度試してください。

## コーディングエージェントで使う場合

[変更履歴](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) によると、Claude Code は Ghostty、kitty、iTerm2 の全画面モードに画像のサムネイルを追加しました。制限は [Claude Code で画像を見る](/guides/images-in-claude-code/) にまとめています。

エージェントの横に開くペイン [Zoshyt](/docs/install/) でグラフを描くには、Kitty graphics プロトコルが必要です。グラフを表示できるターミナルとして Ghostty、kitty、WezTerm を挙げています。Kitty の列にあるほかのターミナルも動作する可能性がありますが未確認です。プロトコルが使えない場合、グラフは一行のプレースホルダーになります。Zoshyt は macOS と Linux で動作しますが、Linux のターミナルで画像表示は未確認です。

## ターミナルの選び方

- Kitty プロトコルを使うなら、kitty、Ghostty、WezTerm、iTerm2、Konsole、Warp が候補です。
- 古いツールに Sixel が必要なら、WezTerm、iTerm2、Konsole、foot、xterm、Windows Terminal が候補です。
- SSH 接続先で tmux をよく使うなら、普段の構成で実際に試してから使ってください。

画像表示はターミナルを選ぶ条件の一つです。今のターミナルが気に入っているなら、文字表示に切り替えられるビューアーで十分かもしれません。

## よくある質問

### 画像の代わりに変な文字が出るのはなぜですか？

ターミナルが対応していないプロトコルをプログラムが送った可能性があります。ブロック文字に切り替えられるビューアーか、表のターミナルを使ってください。

### Sixel と Kitty のどちらがよいですか？

使うツール次第です。プログラムが出力するプロトコルを確認し、対応するターミナルを選びます。WezTerm、iTerm2、Konsole は両方に対応します。

### VS Code のターミナルで画像を表示できますか？

上の設定を有効にすれば Sixel を表示できます。Kitty プロトコルが必要なツールでは表示できない場合があります。
