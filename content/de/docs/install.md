---
title: "Zoshyt auf macOS oder Linux installieren (Homebrew, uv)"
description: "Installiere Zoshyt mit Homebrew oder uv, öffne ein Pane neben deinem Coding-Agenten, aktualisiere oder entferne es."
h1: "Zoshyt installieren"
updated: 2026-12-27
---

Installiere Zoshyt unter macOS oder Linux mit Homebrew oder uv. Führe dann `zoshyt watch` in deinem Projekt aus, in einem Pane neben deinem Agenten. Für Plots brauchst du ein Terminal mit dem Protokoll Kitty graphics, und für Notebooks `ipykernel` in deinem Projekt.

## Was du brauchst

- macOS oder Linux. Eine Windows-Version gibt es nicht. Unter Linux wurde es auf Debian 12 geprüft, die Bilder in kitty. Berichte sind willkommen.
- Ein Terminal mit dem [Protokoll Kitty graphics](https://sw.kovidgoyal.net/kitty/graphics-protocol/), um Plots zu sehen, etwa Ghostty, kitty oder WezTerm. In anderen Terminals, etwa dem Terminal von macOS, ist ein Plot eine einzelne Zeile, und `z` oder ein Klick öffnet ihn in Vorschau oder unter Linux in deinem Bildbetrachter. Über SSH gibt es nur die Zeile.
- Für Notebooks Python mit `ipykernel` in deinem Projekt.

## Mit Homebrew installieren

```sh
brew trust turman17/tap        # einmalig; neuere Homebrew-Versionen fragen vor einem Tap von Drittanbietern
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) läuft unter macOS und Linux.

## Mit uv installieren

[uv](https://docs.astral.sh/uv/) lädt auch Python, falls du keines hast.

```sh
uv tool install zoshyt
```

Zum Ausprobieren ohne Installation führe `uvx zoshyt watch` in deinem Projekt aus. Dein Agent kann Zoshyt erst nutzen, wenn es installiert ist.

Aus einem Klon des Repositorys führst du stattdessen `uv tool install .` aus.

## Den Notebook-Kernel hinzufügen

Zellen laufen in der nächsten `.venv` im Ordner des Notebooks oder darüber. Füge ihr `ipykernel` mit einem dieser Befehle hinzu:

```sh
uv add --dev ipykernel
# oder
uv pip install ipykernel
```

Ohne `.venv` nutzt Zoshyt den Jupyter-Kernel, der im Notebook steht. Wenn du nur `zoshyt watch` nutzt, kannst du diesen Schritt überspringen.

## Das erste Pane öffnen

Teile dein Terminal. Wechsle im neuen Pane in dein Projekt und führe einen dieser Befehle aus:

```sh
zoshyt watch               # was der Agent in diesem Projekt erzeugt
zoshyt open notes.ipynb    # oder ein Notebook; die Datei muss noch nicht existieren
```

Um es ohne Agenten auszuprobieren, führe das in einem weiteren Pane aus:

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

Dann [erzähle deinem Agenten](/docs/tell-your-agent/) vom Pane, einmal pro Projekt.

## In Herdr verwenden

[Herdr](https://herdr.dev) kann das Pane für dich öffnen. Wenn Zoshyt installiert ist, füge das Plugin hinzu:

```sh
herdr plugin install turman17/zoshyt
```

Belege eine Taste in der Konfiguration von Herdr:

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

Die Taste öffnet `zoshyt watch` rechts neben dem fokussierten Pane, im Ordner dieses Panes. Mit `q` schließt du es.

## Aktualisieren und entfernen

| | Homebrew | uv |
|---|---|---|
| Aktualisieren | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Entfernen | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

Wenn ein Pane geöffnet wird, fragt es GitHub im Hintergrund nach der neuesten Release-Nummer. Ist deine älter, zeigt es eine Zeile. Die Anfrage sagt nichts über dich oder dein Projekt, aber GitHub sieht deine IP-Adresse, wie bei jeder Anfrage. Zum Abschalten setze `ZOSHYT_NO_UPDATE_CHECK=1`.

## Nächste Schritte

- [Ein Projekt beobachten](/docs/watch/)
- [Das Live-Notebook verwenden](/docs/notebook/)
