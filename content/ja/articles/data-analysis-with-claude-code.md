---
title: "Claude Code でデータ分析する実例"
description: "Claude Code とノートブックを共有してデータを分析します。表、相関、グラフを使った小さな例を紹介します。"
h1: "Claude Code でデータを分析する"
updated: 2027-01-02
---

Claude Code でデータを分析するときは、エージェントとノートブックを共有します。エージェントがセルを追加・実行して変数を保持し、あなたは表やグラフをその場で確認できます。ここでは架空の売上データと Zoshyt を使いますが、同じ進め方はほかのノートブックツールにも応用できます。

## ノートブックを使う理由

スクリプトは毎回最初から実行され、グラフを見るには出力ファイルを開きます。ノートブックでは読み込んだデータがメモリに残り、各結果は元のコードの下に表示されます。次の処理に進む前に、今の処理を確認できます。

## 準備

macOS または Linux、Kitty graphics プロトコル対応のターミナル、[Zoshyt](/docs/install/) が必要です。

新しい空のディレクトリで始めます。

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

最後のコマンドは、Claude Code の横のペインで同じディレクトリに移動してから実行します。そのあと、プロジェクトの指示に [ノートブック用の指示文](/docs/tell-your-agent/)を追加し、ファイル名を `shop.ipynb` にします。

## 分析の例

架空のカフェの気温と冷たい飲み物の売上を、一週間分用意します。たとえば「このデータを作り、冷たい飲み物の売上が気温に連動するか調べて」と頼みます。

### セル 1：データ

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales
EOF
```

コマンドはセル番号と表を表示します。ペインにも同じ表が表示されます。

### セル 2：数値

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

相関係数は 0.998 です。関係がきれいに出るように作ったデータだからです。実際の売上にはもっとばらつきがあります。

![Zoshyt のペインにあるノートブックの 2 つのセル。7 日間の気温と冷たい飲み物の販売数を並べた表と、数値 0.998 が表示されている。](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "ペインに表示されたセル 1 と 2 です。`c` を押すと、コードに代わって `--about` の説明文が表示されます。")

### セル 3：グラフ

```sh
zoshyt add shop.ipynb --run --about "Fits a straight line and plots it with the sales." <<'EOF'
import numpy as np
import matplotlib.pyplot as plt

slope, start = np.polyfit(sales["temperature"], sales["iced"], 1)
fig, ax = plt.subplots()
ax.scatter(sales["temperature"], sales["iced"])
ax.plot(sales["temperature"], start + slope * sales["temperature"])
ax.set_xlabel("temperature, °C")
ax.set_ylabel("iced drinks")
plt.show()
print(f"{slope:.1f} more iced drinks per degree")
EOF
```

`8.8 more iced drinks per degree` が出力され、ペインにグラフが表示されます。`z` を押すと拡大できます。エージェントも画像を開けます。

![気温と冷たい飲み物の販売数の散布図を表示するノートブックのセル。12 °C で 34 杯、26 °C で 160 杯まで、7 つの点すべての近くを直線が通る。](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "ペインに表示されたセル 3 です。7 日間のデータ、当てはめた直線、出力された結果が表示されています。")

```sh
zoshyt show shop.ipynb 3
```

コマンドはソース、出力、PNG ファイルのパスを表示します。Claude は推測せず、実際のグラフを確認できます。

## 作業を確認する

- 意外な数値が出たら、元のコードを読みます。`c` を押すと平易な説明が表示されます。説明が誤っていることもあるため、コードも確認してください。
- セルを選び、「この行はなぜ必要？」と聞きます。エージェントは `zoshyt show shop.ipynb --selected` を実行して読み取ります。`z` でグラフを開いていた場合は、出力でそのグラフに印が付きます。
- グラフの二つの版を比較するには、一つ目を `z` で開いて `p` で固定し、変更したセルを実行してから、`space` で切り替えます。
- `zoshyt edit` でセルを修正し、`zoshyt run shop.ipynb 3` で実行し直します。
- 結果を信用する前に `zoshyt run shop.ipynb --all` を実行します。新しいカーネルで実行するため、前の変数が残っていてたまたま動くことを防げます。セルが失敗すると、それ以降の結果には `Earlier output` と表示されます。

一軒のカフェの七日間だけでは、分かることは限られます。また、相関だけで気温の高さが売上の原因だとは言えません。ほかにどんな要因があり得るか、エージェントに聞いてみてください。

## プライバシー

ノートブックは手元のコンピューターで動きます。Claude Code は AI サービスなので、セルの出力などエージェントが読んだ内容は使用中のプロバイダーに送信されます。`c` を押し、`y` で許可するまで、説明機能はコードを送信しません。有効な間は、追加・変更したセルも含め、ノートブックのセルのコードがプロバイダーに送信されます。出力は送信されません。`--no-ai` を付けて開くと、その回は説明機能が無効のままです。共有できないデータはエージェントに渡さないでください。

## ほかの方法

Claude Code にスクリプトを書かせ、グラフをファイルに保存する方法もあります。詳しくは [Claude Code で画像を見る](/guides/images-in-claude-code/) を参照してください。主に自分の手でセルを書くなら、[euporie や netbook](/guides/jupyter-in-the-terminal/) が向いている場合があります。対話型ウィジェットにはブラウザーの JupyterLab が向いています。

## よくある質問

### Claude は CSV ファイルを読めますか？

Claude はツールでプロジェクト内のファイルを読めます。セル内のコードから pandas で読み込むこともできます。どちらも、内容がモデルのプロバイダーに送信される場合があります。

### あとから Jupyter でノートブックを開けますか？

はい。標準の `.ipynb` です。JupyterLab と Zoshyt の両方で開きっぱなしにすると、互いの変更を上書きすることがあるため、同時に開かないでください。

### Zoshyt に Claude の契約は必要ですか？

不要です。`claude` コマンドが必要なのは説明機能だけです。ノートブックと監視ペインはそのコマンドなしで動きます。
