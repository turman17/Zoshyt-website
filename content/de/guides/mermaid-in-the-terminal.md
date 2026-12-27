---
title: "Mermaid-Diagramme im Terminal anzeigen"
description: "Mermaid-Diagramme ohne Browser ansehen: als Text mit mermaid-ascii, als PNG mit mermaid-cli oder in einem Live-Pane."
h1: "Mermaid-Diagramme im Terminal"
updated: 2026-12-27
---

Um ein Mermaid-Diagramm im Terminal zu sehen, gibt es drei Wege. Wandle es mit mermaid-ascii in Textzeichen um, erzeuge mit mermaid-cli ein PNG und zeige es an, oder lass ein Pane mit `zoshyt watch` offen, das jedes neue Diagramm zeichnet. Text braucht keine Grafik; Bilder brauchen ein Terminal mit Bildunterstützung.

## Ein Beispieldiagramm

Speichere das als `flow.mmd`:

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![Ein Flussdiagramm von links nach rechts: Order führt zur Frage Milk left?. Yes führt zu Make drink, no führt zu Buy milk und dann zu Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "Das Beispiel, wie Zoshyt es zeichnet, in den Farben eines dunklen Terminals.")

## Weg 1: mit Zeichen zeichnen

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) stellt Diagramme mit Rahmenzeichen dar.

```sh
mermaid-ascii --file flow.mmd
```

Es braucht keine Bildunterstützung und funktioniert deshalb auch über SSH. Es deckt nicht jede Art von Mermaid-Diagramm ab, also prüfe im README, ob deine dabei ist.

## Weg 2: ein PNG erzeugen und anzeigen

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) ist das Kommandozeilenwerkzeug des Mermaid-Projekts. Es schreibt SVG-, PNG- oder PDF-Dateien.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

Zeige das PNG dann mit einem Betrachter wie [timg](https://github.com/hzeller/timg) oder [chafa](https://github.com/hpjansson/chafa):

```sh
timg flow.png
```

So erhältst du eine Bilddatei, die du auch in ein Dokument oder einen Pull Request setzen kannst. Der Preis sind zwei Befehle nach jeder Änderung.

## Weg 3: ein Pane, das Diagramme bei Änderungen zeichnet

[Zoshyt](/docs/install/) beobachtet dein Projekt. Es zeichnet `.mmd`- und `.mermaid`-Dateien und `mermaid`-Codeblöcke in Markdown-Dateien, wenn sie bei offenem Pane erstellt oder geändert werden.

```sh
zoshyt watch
```

Lass es neben deinem Editor oder Agenten offen. Du kannst ein Diagramm auch in einer Notiz senden:

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![Eine Notiz im Zoshyt-Pane mit zwei Kästen, Order und Make drink, durch einen Pfeil verbunden.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "Die Notiz aus diesem Befehl: Das Pane zeigt das Diagramm, nicht seinen Code.")

Drücke `z`, um den Text mit seinem Diagramm über das ganze Pane zu sehen. Ein fehlerhaftes Diagramm bleibt Code, mit einer Zeile, die den Grund nennt.

Geprüft sind Flussdiagramm, Sequenz-, Klassen-, Zustands-, ER-, Gantt-Diagramm und Mindmap. Du brauchst ein Terminal mit dem Protokoll Kitty graphics, etwa Ghostty, kitty oder WezTerm. Ohne Bilder bleiben Diagramme Code, und `z` oder ein Klick öffnet die Zeichnung in Vorschau oder unter Linux in deinem Bildbetrachter. Unter Linux brauchst du außerdem eine gängige Schrift wie DejaVu Sans; die Bilder wurden dort in kitty geprüft. Eine Windows-Version gibt es nicht.

## Welche Diagrammgröße funktioniert

Ein Terminal-Pane ist klein, halte Diagramme also klein. Ein Flussdiagramm mit wenigen Kästen liest sich gut. Ein breites Sequenzdiagramm mit vielen Teilnehmern kann so stark schrumpfen, dass die Beschriftungen schwer lesbar sind. Teile einen großen Entwurf in zwei oder drei Diagramme, eines pro Frage. Probiere `flowchart TD` für ein Layout von oben nach unten, wenn dein Pane schmal ist. Kurze Beschriftungen helfen auch, denn langer Text macht jeden Kasten breiter und das ganze Bild kleiner.

![Das Beispiel-Flussdiagramm von oben nach unten in einem schmalen Pane, mit gut lesbaren Beschriftungen.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "Dasselbe Beispiel mit `flowchart TD` in einem nur 26 Zeichen breiten Pane.")

## Wann ein Browser besser ist

Manchmal ist das Terminal der falsche Ort. GitHub [zeichnet Mermaid-Blöcke](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) in Markdown-Dateien, Issues und Pull Requests. Für ein Diagramm, das du mit einem Team teilst, reicht ein Push. Die [Mermaid-Website](https://mermaid.js.org) dokumentiert die Syntax.

## Die Wege im Vergleich

| Weg | Braucht Bildunterstützung | Aktualisiert sich selbst | Ausgabe |
|---|---|---|---|
| mermaid-ascii | nein | nein | Text |
| mermaid-cli und ein Betrachter | für ein scharfes Bild | nein | SVG, PNG, PDF |
| zoshyt watch | ja | ja | Bild im Pane |
| GitHub | nein, nutzt einen Browser | beim Push | Webseite |

## Diagramme von einem Coding-Agenten

Agenten wie Claude Code erklären einen Entwurf oft mit einem Mermaid-Block. Damit er gezeichnet wird, bitte den Agenten, ihn als `.mmd`-Datei zu speichern oder mit `zoshyt post` zu posten. Der [Text für deinen Agenten](/docs/tell-your-agent/) verlangt Diagramme in Notizen, wo ein Bild besser erklärt als Worte.

## Fragen

### Kann ich Mermaid sehen, ohne Node zu installieren?

Ja. mermaid-ascii wird als Binärdatei ausgeliefert, und Zoshyt installierst du mit Homebrew oder uv. mermaid-cli wird mit npm installiert.

### Warum bleibt mein Diagramm in Zoshyt Code?

Es ist fehlerhaft oder zu groß, dein Terminal kann keine Bilder anzeigen, oder einem Linux-System fehlt eine gängige Schrift. In einem Terminal ohne Bilder gibt es keine Meldung. In den anderen Fällen nennt eine Zeile den Grund.

### Funktionieren eigene Farben?

Zoshyt zeichnet in den Farben deines Terminals. Ein Theme oder Farben, die das Diagramm selbst setzt, bleiben erhalten.
