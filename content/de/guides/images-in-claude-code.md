---
title: "Bilder im Terminal von Claude Code anzeigen"
description: "Claude Code zeigt in manchen Terminals Vorschaubilder. Sonst öffnest du Plots in einem Seiten-Pane oder Bildbetrachter."
h1: "Bilder in Claude Code ansehen"
updated: 2026-12-27
---

Um Bilder in Claude Code zu sehen, prüfe zuerst dein Terminal. Neuere Versionen zeigen im Vollbildmodus in Ghostty, kitty und iTerm2 Vorschaubilder. Sonst, oder um jeden neuen Plot im Blick zu behalten, nimm ein zweites Pane mit `zoshyt watch`, oder gib die Datei mit einem Bildbetrachter für das Terminal aus.

## Was Claude Code selbst macht

Im [Changelog von Claude Code](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) steht:

- Version 2.1.353 hat im Vollbild-Transkript in Ghostty und kitty Bildvorschauen ergänzt, die du per Klick vergrößern kannst
- Version 2.1.354 hat sie in iTerm2 ab 3.7.9 ergänzt, aber nicht in tmux
- beides funktioniert nicht mit Drittanbietern

Führe `/tui fullscreen` am Prompt aus, um auf die Vollbilddarstellung zu wechseln. `CLAUDE_CODE_IMAGE_THUMBNAILS=0` schaltet die Vorschauen in Ghostty und kitty ab ([Umgebungsvariablen](https://code.claude.com/docs/en/env-vars)).

Wenn das deinen Fall abdeckt, brauchst du nichts weiter. Es reicht vielleicht nicht, wenn dein Terminal nicht auf der Liste steht, du tmux mit iTerm2 nutzt oder die von einem Skript geschriebenen Bilder neben dem Gespräch sichtbar bleiben sollen.

![Drei Terminalfenster: ein kleiner Plot im Chat, ein Plot unter dem Befehl eines Bildbetrachters und ein seitliches Pane mit zwei Plots neben dem Chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Drei Orte für ein Bild: im Chat, unter dem Befehl eines Bildbetrachters oder in einem Pane neben dem Agenten.")

## Option 1: ein Betrachter-Befehl

Ein Bildbetrachter für das Terminal gibt ein Bild an deinem Shell-Prompt aus. Führe ihn in einem anderen Pane aus, nicht im Chat des Agenten.

| Werkzeug | Was seine Dokumentation sagt |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | zeigt Bilder in kitty; kann sie durch tmux durchreichen |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | zeigt Bilder in WezTerm, auch in iTerm2 |
| [`chafa`](https://github.com/hpjansson/chafa) | nutzt Terminalgrafik oder Zeichenkunst |
| [`timg`](https://github.com/hzeller/timg) | nutzt Sixel-, Kitty- oder iTerm2-Grafik, sonst Zeichenblöcke |
| [`viu`](https://github.com/atanunq/viu) | nutzt Sixel, iTerm2 oder Kitty, sonst Blockzeichen |

```sh
wezterm imgcat plot.png
timg plot.png
```

Das ist die beste Wahl für einen kurzen Blick oder über SSH, wenn kein zusätzliches Programm dein Projekt beobachten soll.

## Option 2: ein Pane, das neue Bilder von selbst zeigt

[Zoshyt](/docs/install/) ist ein Pane neben deinem Agenten. Es zeigt Bilder, die in deinem Projekt bei offenem Pane erstellt oder geändert werden: PNG, JPEG, GIF, WebP und SVG.

```sh
brew trust turman17/tap        # einmalig
brew install turman17/tap/zoshyt
zoshyt watch                   # in deinem Projekt, in einem zweiten Pane
```

Bitte Claude, einen Plot zu erstellen und als Datei zu speichern. Er erscheint im Pane, das Neueste unten. Mit `z` öffnest du ihn über das ganze Pane.

![Eine Karte namens plot.png im Zoshyt-Pane mit einem Liniendiagramm, das von 2 auf 9 steigt.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "Der Plot aus dem Python-Beispiel unten, im Pane kurz nachdem das Skript ihn gespeichert hat.")

Manche Ordner, etwa `build/`, ignoriert git oft, und Zoshyt zeigt ihre Dateien nicht von selbst. Poste eine solche Datei:

```sh
zoshyt post build/plot.png
```

Zoshyt zeichnet Bilder in Terminals mit dem Protokoll Kitty graphics, etwa Ghostty, kitty oder WezTerm. In anderen öffnet `z` oder ein Klick ein Bild in Vorschau oder unter Linux in deinem Bildbetrachter. Es läuft unter macOS und Linux, nicht unter Windows. Unter Linux wurden die Bilder in kitty geprüft. Siehe [ein Projekt beobachten](/docs/watch/).

## Option 3: die Datei außerhalb des Terminals öffnen

Der Bildbetrachter deines Systems funktioniert immer. Unter macOS:

```sh
open plot.png
```

Auf den meisten Linux-Desktops nimmst du `xdg-open plot.png`. Für ein paar Bilder ist das gut. Es wird mühsam, wenn der Agent alle paar Minuten einen neuen Plot speichert.

## Plots aus Python

Bei der Arbeit im Terminal übersieht man ein Plot-Fenster leicht, und ein Server hat dafür keinen Bildschirm. Speichere die Abbildung stattdessen in eine Datei und sag Claude, es genauso zu machen:

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

Für Datenarbeit zeigt ein [Live-Notebook im Terminal](/guides/jupyter-in-the-terminal/) Plots unter der Zelle, die sie erzeugt hat.

## Was du wählen solltest

| Du willst | Nimm |
|---|---|
| Bilder als Teil des Chats, in einem unterstützten Terminal | die Vorschaubilder von Claude Code |
| einen Blick auf eine Datei | einen Betrachter-Befehl |
| jeden neuen Plot und jedes Diagramm im Blick | ein Watch-Pane |
| ein Bild in voller Größe, ohne Einrichtung | den Betrachter deines Systems |

## Fragen

### Warum sehe ich nur einen Dateinamen oder einen Platzhalter?

Dein Terminal oder dein Modus zeichnet vielleicht keine Bilder. Prüfe die Liste oben, probiere die Vollbilddarstellung und einen Betrachter-Befehl in einer normalen Shell.

### Funktioniert das in tmux?

Das hängt vom Werkzeug ab. Die iTerm2-Vorschauen von Claude Code sind in tmux aus. Laut Dokumentation von kitty funktioniert sein Bildprotokoll in einem Multiplexer eventuell nicht, wenn dieser es nicht unterstützt.

### Kann Claude die Bilder auch sehen?

Claude liest Bilddateien mit seinen eigenen Werkzeugen. Ein Betrachter oder ein Zoshyt-Pane ändert nur, was du siehst.
