---
title: "Jupyter im Terminal: Werkzeuge für .ipynb-Dateien"
description: "Jupyter-Notebooks im Terminal ausführen mit euporie, netbook oder Zoshyt, oder nur lesen. So wählst du."
h1: "Jupyter-Notebooks im Terminal"
updated: 2027-01-02
---

Jupyter läuft auch im Terminal, ohne Browser. Nimm euporie oder netbook, um Notebooks von Hand zu bearbeiten. Nimm Zoshyt, wenn ein Coding-Agent Zellen schreibt und ausführt, während du zusiehst. Mit nbconvert machst du aus einem Notebook ein Skript oder Markdown. Für Plots braucht es ein Terminal, das Bilder zeichnen kann.

## Der kurze Vergleich

| Werkzeug | Gut für | Bearbeiten in der App |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | eine vollständige Jupyter-Arbeitsumgebung im Terminal | ja |
| [netbook](https://github.com/lyovushka/netbook) | das Gefühl des klassischen Notebooks | ja |
| [Zoshyt](https://github.com/turman17/zoshyt) | einen Kernel mit einem Coding-Agenten teilen | nein |
| [nbtui](https://github.com/chentoast/nbtui) | gespeicherte Notebooks lesen; archiviert, zuletzt 2021 geändert | nein |
| [nbconvert](https://github.com/jupyter/nbconvert) | ein Notebook konvertieren | nein |

## euporie

euporie beschreibt sich selbst als terminalbasierte Umgebung für interaktives Rechnen mit Jupyter. Es hat eine Notebook-App, eine Konsole, ein Vorschauwerkzeug und einen Hub. Sein [README](https://github.com/joouha/euporie) empfiehlt es für SSH-Server und Container.

Nimm es, wenn du Zellen selbst schreibst und bearbeitest und mehr als eine Notebook-Ansicht willst, etwa auch eine Konsole.

## netbook

netbook will wie das klassische Jupyter Notebook funktionieren. Sein [README](https://github.com/lyovushka/netbook) nennt Bildunterstützung in kitty, iTerm2, WezTerm, Ghostty und anderen. Es zeigt auch, wie du es ohne Installation ausprobierst:

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

Nimm es, wenn du die Tasten des klassischen Notebooks kennst und dasselbe im Terminal willst.

## Zoshyt

Zoshyt ist für eine andere Aufgabe gebaut. Du lässt es in einem Pane offen, und dein Agent ändert das Notebook mit Shell-Befehlen:

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![Eine Notebook-Zelle im Zoshyt-Pane: Python-Code, der mit pandas eine Tabelle erzeugt, und darunter die Tabelle mit sieben Zeilen.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "Eine Zelle und ihre Ausgabe im Pane, aus dem Beispiel zur Datenanalyse.")

Du und der Agent teilt euch einen Python-Kernel. Du kannst eine Zelle mit `r` ausführen, `e` öffnet sie in deinem eigenen Editor, und `b` fügt darunter eine Codezelle hinzu. Im Pane selbst kannst du nicht tippen und dort keine Zellen löschen oder verschieben. Es führt nur Python-Kernel aus, unter macOS und Linux. Plots zeichnet es in Terminals mit dem Protokoll Kitty graphics. Widgets, HTML- und LaTeX-Ausgaben gibt es nicht.

![Der Agent und das Zoshyt-Pane zeigen beide auf einen Kernel, und der Kernel zeigt auf die Datei notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "Du und der Agent nutzt denselben Kernel, also seht ihr dieselben Variablen. Ausgaben werden in der Notebook-Datei gespeichert.")

Nimm es, wenn du sehen willst, was ein Agent in einem Notebook tut. Alle Tasten stehen unter [das Live-Notebook](/docs/notebook/).

## Ein Notebook nur lesen

Für einen kurzen Blick brauchst du vielleicht gar keine App. [nbconvert](https://github.com/jupyter/nbconvert) macht aus einem Notebook Markdown oder ein Skript:

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui ist ein Betrachter, der in kitty Plots zeichnet. Sein Repository ist archiviert und wurde zuletzt 2021 geändert, rechne also nicht mit Korrekturen.

## Jupyter über SSH

Liegt dein Code auf einem Server, erspart dir ein Terminal-Werkzeug die Portweiterleitung, die ein Browser braucht. Installiere das Werkzeug auf dem Server, neben deiner Python-Umgebung. Bilder reisen als Terminalgrafik, also muss dein lokales Terminal sie unterstützen.

![Ein Server hält das Notebook und den Kernel. Daten gehen über SSH an ein Terminal, das einen Plot zeigt.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "Das Notebook und sein Kernel bleiben auf dem Server. Dein eigenes Terminal zeichnet den Plot.")

In tmux hängt die Bildunterstützung vom Werkzeug und deinen tmux-Einstellungen ab. Das README von netbook führt tmux als funktionierend mit Konfiguration.

## Git und Notebook-Dateien

Arbeit im Terminal geht oft mit git einher. Eine `.ipynb`-Datei ist JSON und kann Ausgaben wie Plots enthalten, deshalb werden ihre Diffs lang. Sieh dir an, was du committest. Willst du eine lesbare Fassung fürs Review, konvertiere das Notebook mit nbconvert in ein Skript und vergleiche das. Prüfe die Ausgaben vor dem Push auf Schlüssel oder private Daten, denn sie werden in der Datei gespeichert.

## Bevor du wählst

- Schreibst du Zellen überwiegend von Hand? Nimm euporie oder netbook.
- Schreibt überwiegend ein Agent? Nimm Zoshyt.
- Brauchst du R oder Julia? Zoshyt führt nur Python aus, nimm ein anderes Werkzeug.
- Brauchst du interaktive Widgets? Bleib bei JupyterLab im Browser.

Eine Warnung zu gemeinsam genutzten Dateien: JupyterLab kennt die Dateisperre von Zoshyt nicht. Ist dasselbe Notebook in beiden offen, kann jedes die Änderungen des anderen überschreiben.

## Fragen

### Kann ich eine vorhandene .ipynb-Datei verwenden?

Ja. Diese Werkzeuge lesen normale Notebook-Dateien. Zoshyt behält die Datei als normales `.ipynb`, du kannst sie später in Jupyter öffnen.

### Funktionieren Plots in jedem Terminal?

Nein. Du brauchst ein Terminal, das Bilder zeichnet. Für Zoshyt heißt das das Protokoll Kitty graphics. Ohne es ist ein Plot eine einzelne Zeile, und `z` oder ein Klick öffnet ihn in Vorschau oder unter Linux in deinem Bildbetrachter. Siehe [welche Terminals Bilder anzeigen](/articles/terminals-that-show-images/).

### Muss Jupyter trotzdem installiert sein?

Für Zoshyt brauchst du `ipykernel` in deinem Projekt, nicht die Web-App JupyterLab:

```sh
uv add --dev ipykernel
```
