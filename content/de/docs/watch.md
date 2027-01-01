---
title: "zoshyt watch: Live-Feed der Arbeit deines Agenten"
description: "zoshyt watch zeigt neue Bilder, Diagramme, Markdown-Notizen und Testergebnisse deines Projekts in einem Terminal-Pane."
h1: "Ein Projekt beobachten"
updated: 2027-01-02
---

`zoshyt watch` ist ein Terminal-Pane, das zeigt, was dein Coding-Agent in einem Projekt erzeugt. Bilder, Diagramme, Dokumente, kurze Notizen und Testergebnisse erscheinen dort, das Neueste unten. Du lässt es neben dem Agenten offen und musst Dateien nicht einzeln öffnen.

```sh
zoshyt watch             # der aktuelle Ordner
zoshyt watch ~/my-app    # ein anderer Ordner
```

## Was von selbst erscheint

Bilder (PNG, JPEG, GIF, WebP, SVG), Markdown-Dateien und Mermaid-Dateien (`.mmd`, `.mermaid`) erscheinen, wenn sie bei offenem Pane erstellt oder geändert werden. Diese nicht:

- Dateien und Ordner, die git ignoriert, und versteckte
- Dateien in Submodulen und in anderen Repositorys innerhalb des Projekts
- mehr als 10 Dateien auf einmal, etwa nach einem Branch-Wechsel. Sie ergeben eine Zeile, zum Beispiel `34 files changed`.

## Eine Datei oder Notiz posten

`zoshyt post` zeigt jedes Bild, Diagramm oder jede Markdown-Datei an, auch eine, die git ignoriert. Es funktioniert auch bei geschlossenem Pane.

```sh
zoshyt post build/plot.png
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
```

Dateien von außerhalb des Projekts werden nur gezeigt, wenn du sie auf diesem Computer gepostet hast.

Eine Formel allein in einer Zeile, zwischen `$$` oder `$`, wird gezeichnet. Innerhalb eines Satzes wird sie zu lesbarem Text wie `x²` oder bleibt wie geschrieben.

## Diagramme

Ein `mermaid`-Codeblock in einer Notiz oder Markdown-Datei wird als Bild in den Farben deines Terminals gezeichnet. Geprüft sind diese Arten: Flussdiagramm, Sequenz-, Klassen-, Zustands-, ER-, Gantt-Diagramm und Mindmap. Andere funktionieren vielleicht.

Ein fehlerhaftes oder zu großes Diagramm bleibt Code, mit einer Zeile, die den Grund nennt. Unter Linux bleiben Diagramme auch ohne eine gängige Schrift wie DejaVu Sans, Liberation Sans oder Noto Sans Code. In einem Terminal ohne Bilder bleiben alle Diagramme Code.

## Testergebnisse

Setze `zoshyt test` vor einen Befehl, und sein Ergebnis wird zu einer Karte:

```sh
zoshyt test pytest -q
```

Der Befehl läuft wie gewohnt, mit derselben Ausgabe und demselben Exit-Code. Die Karte zeigt `✓ passed` oder `✗ failed`, oder `interrupted` nach `Ctrl+C`. Der nächste Lauf desselben Befehls im selben Ordner ersetzt die Karte.

Bei `&&` oder einer Pipe verpackst du die Zeile:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

Mehr steht im Leitfaden zu [Testergebnissen neben deinem Agenten](/guides/test-results-beside-your-agent/).

## Tasten und Maus

| Taste | Wirkung |
|---|---|
| `↓` / `↑` | nächste oder vorige Karte; durch eine Karte, die höher als das Pane ist, wird erst gescrollt |
| `j` / `k` | nächste oder vorige Karte, immer sofort |
| `PgUp` `PgDn` | scrollen |
| `g` / `G` | Anfang oder Ende |
| `z` | Bild, Tabelle oder langen Text über das ganze Pane öffnen |
| `p` | in einem gezoomten Bild: es anheften, um es mit einem anderen zu vergleichen |
| `space` | in einem gezoomten Bild: zwischen dem angehefteten und dem aktuellen wechseln |
| `q` oder `Ctrl+C` | beenden |

Ein Klick wählt eine Karte aus, das Rad scrollt. Weil das Pane die Maus nutzt, brauchst du zum Markieren von Text die Umgehungstaste deines Terminals, oft `Shift`.

## Den Agenten zu einer Karte fragen

Wähle eine Karte aus und sag deinem Agenten „diese Notiz“ oder „dieser Fehler“. Der Agent kann diesen Befehl ausführen, um sie zu lesen:

```sh
zoshyt show --selected .
```

Nimm diese Regel in die Anweisungen deines Projekts auf, siehe [sag es deinem Agenten](/docs/tell-your-agent/).

## Was gespeichert und was gesendet wird

Die letzten 200 Karten liegen in `.zoshyt/` im Projekt. Git ignoriert diesen Ordner, ohne dass sich deine `.gitignore` ändert. Das Beobachten nutzt keine KI. Ins Netz geht es nur, um nach einer neuen Version zu suchen, und das kannst du mit `ZOSHYT_NO_UPDATE_CHECK=1` abschalten.

Testausgaben werden unverändert gespeichert, einschließlich Passwörtern oder Schlüsseln, die der Befehl ausgibt. Eine Ausgabe belegt bis etwa 1 MB, alle zusammen bis 50 MB.
