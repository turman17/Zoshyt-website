---
title: "Terminals mit Bildanzeige: Kitty, Sixel, iTerm2"
description: "Welche Terminals Bilder zeichnen und mit welchem Protokoll: Kitty graphics, Sixel oder iTerm2 Inline Images."
h1: "Terminals, die Bilder anzeigen können"
updated: 2026-12-27
---

Terminals zeigen Bilder über drei wichtige Protokolle: Kitty graphics, Sixel und die Inline-Bilder von iTerm2. Ghostty und kitty nutzen das Kitty-Protokoll, iTerm2 und WezTerm unterstützen mehrere, und Windows Terminal unterstützt Sixel. Ein Programm muss ein Protokoll sprechen, das dein Terminal versteht.

## Die drei Protokolle

**Kitty graphics** stammt vom Terminal kitty. Ein Programm sendet Pixel mit speziellen Escape-Sequenzen. Die [Protokollseite](https://sw.kovidgoyal.net/kitty/graphics-protocol/) nennt auch andere Terminals, die es umsetzen.

**Sixel** ist ein älteres Format, das ein Bild als Textzeichen kodiert. Werkzeuge wie [chafa](https://github.com/hpjansson/chafa) können Terminalgrafik erzeugen, auch in dieser Art.

**iTerm2 Inline Images** ist die eigene [Escape-Sequenz](https://iterm2.com/documentation-images.html) von iTerm2. Sein Skript `imgcat` zeigt Bilder.

Die Protokolle sind nicht austauschbar. Ein Werkzeug, das nur Kitty graphics schreibt, zeichnet in einem Terminal, das nur Sixel kennt, nichts Brauchbares.

![Ein Programm sendet Kitty graphics an ein Terminal, das Kitty versteht, und ein Plot erscheint. Ein anderes sendet Sixel an ein Terminal derselben Art, und es gibt kein Bild.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "Das Bild erscheint nur, wenn Programm und Terminal dasselbe Protokoll nutzen.")

## Welches Terminal was kann

| Terminal | Kitty graphics | Sixel | iTerm2-Bilder |
|---|---|---|---|
| kitty | ja | nein | |
| Ghostty | ja | nein | |
| WezTerm | ja | ja, experimentell | ja |
| iTerm2 | ja | ja | ja |
| Konsole | ja | ja | |
| Warp | ja | nein | ja |
| foot | | ja | |
| Windows Terminal (ab 1.22) | | ja | |
| xterm | | ja | |
| VS-Code-Terminal | | ja, mit einer Einstellung | |

Eine leere Zelle bedeutet, dass wir es nicht bestätigt haben, nicht dass es fehlt.

Quellen: Die Unterstützung für Kitty graphics stammt von der [Protokollseite von kitty](https://sw.kovidgoyal.net/kitty/graphics-protocol/). Der Sixel-Stand stammt von [Are We Sixel Yet?](https://www.arewesixelyet.com/). Die [Funktionsliste](https://wezterm.org/features.html) von WezTerm nennt alle drei Protokolle. Die Sixel-Unterstützung von Windows Terminal wurde [mit Version 1.22 angekündigt](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

Für VS Code schreibt Are We Sixel Yet?, dass du `terminal.integrated.enableImages` aktivieren musst. Die Seite meldet außerdem, dass Apples Terminal.app und GNOME Terminal kein Sixel unterstützen.

## Prüfe dein Terminal

Am schnellsten geht es, einen Betrachter auf eine beliebige PNG-Datei anzuwenden.

```sh
kitten icat photo.png        # in kitty
wezterm imgcat photo.png     # in WezTerm
timg photo.png               # wählt die Methode selbst
viu photo.png                # wählt die Methode selbst
```

[timg](https://github.com/hzeller/timg) und [viu](https://github.com/atanunq/viu) weichen auf Blockzeichen aus, wenn kein Protokoll verfügbar ist. Ein grobes, klotziges Bild bedeutet also, dass das Werkzeug keines gefunden hat.

## Multiplexer und SSH

Über SSH reisen Bilder als Escape-Sequenzen, also zeichnet sie dein lokales Terminal. Der entfernte Rechner braucht nur das Programm, das sie schreibt.

tmux sitzt zwischen Programm und Terminal. Die Dokumentation von kitty warnt, dass das Protokoll in tmux oder screen nicht funktionieren kann, wenn der Multiplexer es nicht unterstützt, und `kitten icat` hat einen Passthrough-Modus. Laut Are We Sixel Yet? unterstützt tmux Sixel, wenn es mit `--enable-sixel` gebaut wurde. Zellij unterstützt Sixel seit Version 0.31.0, aus derselben Quelle.

![Zwei Reihen mit je einem Programm, tmux und einem Terminal. In der ersten reicht tmux das Bild weiter und ein Plot erscheint. In der zweiten nicht, und das Terminal bleibt leer.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux muss das Bild weiterreichen. Tut es das nicht, bekommt dein Terminal es nie.")

Wenn Bilder in einem Multiplexer verschwinden, teste einmal außerhalb.

## Was das für Coding-Agenten bedeutet

Claude Code hat laut seinem [Changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) Bildvorschauen im Vollbildmodus in Ghostty, kitty und iTerm2 ergänzt. Die Grenzen stehen unter [Bilder in Claude Code ansehen](/guides/images-in-claude-code/).

[Zoshyt](/docs/install/), ein Seiten-Pane für Agenten, braucht das Protokoll Kitty graphics, um Plots zu zeichnen. Wir nennen dafür Ghostty, kitty und WezTerm. Andere Terminals aus der Kitty-Spalte funktionieren vielleicht, aber wir haben es nicht bestätigt. Ohne das Protokoll ist ein Plot eine einzelne Zeile, und `z` oder ein Klick öffnet ihn unter macOS in Vorschau, unter Linux in deinem Bildbetrachter. Zoshyt läuft unter macOS und Linux; unter Linux wurden die Bilder in kitty geprüft.

## Wie du ein Terminal wählst

- Du willst das Kitty-Protokoll: kitty, Ghostty, WezTerm, iTerm2, Konsole oder Warp.
- Du brauchst Sixel für ältere Werkzeuge: WezTerm, iTerm2, Konsole, foot, xterm oder Windows Terminal.
- Du arbeitest meist über SSH in tmux: Teste genau dein Setup, bevor du dich darauf verlässt.

Bilder sind nur einer von vielen Gründen für ein Terminal. Gefällt dir dein jetziges, reicht vielleicht ein Betrachter mit Textausweich.

## Fragen

### Warum zeigt mein Terminal seltsame Zeichen statt eines Bildes?

Das Programm hat vielleicht ein Protokoll gesendet, das dein Terminal nicht versteht. Nimm einen Betrachter, der auf Blockzeichen ausweicht, oder ein Terminal aus der Tabelle.

### Ist Sixel oder Kitty besser?

Das hängt von deinen Werkzeugen ab. Sieh nach, welches Protokoll das Programm schreibt, und wähle ein Terminal, das es liest. WezTerm, iTerm2 und Konsole lesen beide.

### Funktionieren Bilder im VS-Code-Terminal?

Sixel ja, nachdem du die oben genannte Einstellung aktiviert hast. Ein Werkzeug, das das Kitty-Protokoll braucht, zeichnet dort eventuell nicht.
