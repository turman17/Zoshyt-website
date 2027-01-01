---
title: "zoshyt open: Jupyter-Notebook live im Terminal"
description: "Öffne ein .ipynb im Terminal. Du und dein Coding-Agent teilt einen Python-Kernel, mit Plots, Tasten und Befehlen."
h1: "Das Live-Notebook"
updated: 2027-01-02
---

`zoshyt open notes.ipynb` zeigt ein Jupyter-Notebook live in deinem Terminal. Dein Coding-Agent fügt mit Shell-Befehlen Zellen hinzu und führt sie aus, und du siehst sie erscheinen. Ihr teilt euch einen Python-Kernel, deshalb bleiben Variablen zwischen den Zellen erhalten. Die Datei bleibt ein normales `.ipynb`.

```sh
zoshyt open notes.ipynb    # die Datei muss noch nicht existieren
```

## Bevor du beginnst

Füge `ipykernel` zur Umgebung deines Projekts hinzu:

```sh
uv add --dev ipykernel
```

Zellen laufen in der nächsten `.venv` im Ordner des Notebooks oder darüber. Ohne sie nutzt Zoshyt den Jupyter-Kernel, der im Notebook steht. Nur Python-Kernel funktionieren. Plots brauchen ein Terminal mit dem Protokoll Kitty graphics. In anderen Terminals, etwa dem Terminal von macOS, ist ein Plot eine einzelne Zeile, und `z` oder ein Klick öffnet ihn in Vorschau oder unter Linux in deinem Bildbetrachter. Siehe [Installation](/docs/install/).

## Zellen hinzufügen und ausführen

Zellen werden ab 1 nummeriert. Der Quelltext wird von stdin gelesen.

```sh
zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
print("hello")
EOF
```

| Befehl | Wirkung |
|---|---|
| `zoshyt add FILE [--run] [--about TEXT]` | hängt eine Codezelle an und gibt ihre Nummer aus |
| `zoshyt add FILE --markdown` | hängt eine Textzelle an |
| `zoshyt edit FILE N [--about TEXT] [--if-id=ID]` | ersetzt den Quelltext einer Zelle und löscht ihre Ausgabe |
| `zoshyt run FILE N [--if-id=ID]` | führt eine Zelle aus, speichert die Ausgabe und gibt den Text aus |
| `zoshyt run FILE --all` | führt alle Zellen in einem frischen Kernel aus, bis zum ersten Fehler |
| `zoshyt show FILE [N]` | gibt Quelltext und Ausgabe aus und speichert Plots als PNG-Dateien |
| `zoshyt show FILE --selected` | dasselbe für die in deinem Pane ausgewählte Zelle; ein dort gezoomter Plot ist mit `[selected plot: PATH]` markiert |
| `zoshyt show FILE … --with-id` | gibt zusätzlich die id jeder Zelle aus |
| `zoshyt stop FILE` | beendet den Kernel |

Eine fehlschlagende Zelle lässt den Befehl mit Status 1 enden, eine unterbrochene mit 130.

Nummern ändern sich, wenn darüber eine Zelle hinzukommt oder entfernt wird, ids bleiben aber. Mit `--if-id=ID` tun `edit` und `run` nichts, wenn Zelle N diese id nicht hat, und die Fehlermeldung nennt die Zelle, die sie hat.

Bricht `run --all` bei einer fehlschlagenden Zelle ab, behalten spätere Zellen ihre alten Ergebnisse. Eine Zeile über jeder davon sagt das: `Earlier output · run stopped at cell 2`. Sie verschwindet, wenn die Zelle erneut läuft oder ihr Code bearbeitet wird.

## Tasten

| Taste | Wirkung |
|---|---|
| `↓` / `↑` | nächste oder vorige Zelle; durch eine Zelle, die höher als das Pane ist, wird erst gescrollt |
| `j` / `k` | nächste oder vorige Zelle, immer sofort |
| `PgUp` `PgDn` | scrollen |
| `g` / `G` | Anfang oder Ende |
| `r` | die ausgewählte Zelle ausführen |
| `e` | die ausgewählte Zelle in deinem eigenen Editor bearbeiten |
| `b` | unter der ausgewählten eine Codezelle hinzufügen, in deinem eigenen Editor |
| `i` | die erste mit `r` eingereihte Ausführung abbrechen; ist die Warteschlange leer, die laufende Zelle unterbrechen |
| `enter` | die Erklärung der ausgewählten Zelle zeigen, oder wieder ihren Code |
| `c` | Erklärungen anstelle des gesamten Codes zeigen, und zurück |
| `z` | Plot, Diagramm, lange Tabelle oder langen Text über das ganze Pane öffnen |
| `p` | in einem gezoomten Plot: ihn anheften, um ihn mit einem anderen zu vergleichen |
| `space` | in einem gezoomten Plot: zwischen dem angehefteten und dem aktuellen wechseln |
| `q` oder `Ctrl+C` | beenden; der Kernel bleibt |

Die Seite zeigt die ersten 20 Zeilen einer Tabelle. Ein langer Text zeigt seine ersten und letzten 10 Zeilen. Tracebacks sind immer vollständig.

Neben einer Zelle, die du mit `r` ausführst, dreht sich ein Zeichen. `*` steht neben den Zellen, die warten, und `✓` oder `✗` zeigt, wie die letzte ausgegangen ist.

## Zwei Plots vergleichen

Öffne einen Plot mit `z` und drücke `p`, um ihn anzuheften. Führe dann die Zelle erneut aus, oder schließe den Plot und öffne einen anderen. `space` wechselt zwischen den beiden, und die Statuszeile beginnt mit `pinned` oder `current`. Der Plot bleibt angeheftet, bis du einen anderen anheftest oder das Pane beendest.

Die Statuszeile sagt auch, welchen Plot du geöffnet hast, etwa `plot 2 of 3`. Dein Agent findet denselben mit `zoshyt show FILE --selected`. Solange der angeheftete Plot angezeigt wird, ist für den Agenten kein Plot markiert.

## Eine Zelle von Hand bearbeiten

Drücke `e`, um die ausgewählte Zelle in deinem eigenen Terminal-Editor zu öffnen. Zoshyt nutzt `$VISUAL`, dann `$EDITOR`, dann nano oder vi. Speichere und schließe, und die Zelle enthält deinen Text und keine alte Ausgabe. Drücke `r`, um sie auszuführen.

Dein Agent kann weiterarbeiten, während der Editor offen ist. Hat sich inzwischen dieselbe Zelle geändert, bleibt die neue Version, dein Text wird in einer Datei aufbewahrt, und die Statuszeile sagt, wo.

Ein Editor mit eigenem Fenster muss warten, bis du die Datei schließt, zum Beispiel mit `EDITOR="code --wait"`. Sonst wird deine Änderung nicht im Notebook gespeichert.

Um Code einzufügen, drücke `e` und füge ihn im Editor ein. Das Pane selbst ignoriert Eingefügtes.

## Eine Zelle von Hand hinzufügen

Drücke `b`, schreibe etwas Code in den Editor, dann speichere und schließe ihn. Direkt unter der ausgewählten Zelle erscheint eine neue Codezelle. Nichts läuft, bis du `r` drückst. Schließt du die Datei leer, wird nichts hinzugefügt.

Die Zellen darunter bekommen neue Nummern. Ein Agent, der `--if-id` nutzt, erhält dann eine Fehlermeldung, statt die falsche Zelle zu ändern oder auszuführen.

## Erklärungen in einfachen Worten

Drücke `c`, um in wenigen Sätzen zu lesen, was jede Zelle tut. Eine KI schreibt sie, und Details wie Anzahlen können falsch sein. Prüfe deshalb den Code, bevor du dich darauf verlässt.

Für Erklärungen muss der Befehl `claude` installiert und angemeldet sein. Er nutzt Haiku oder den Anbieter, den du für `claude` eingestellt hast. Wenn das Pane zum ersten Mal eine Erklärung braucht, fragt es, ob es Code an Anthropic oder diesen Anbieter senden soll. Drücke `y`, um es zu erlauben, oder `n`, um abzulehnen. Die Antwort gilt, bis du das Pane schließt. Wenn du es erlaubst, wird der Code der Zellen ohne Erklärung gesendet, ebenso der einer neuen oder geänderten Zelle, solange ihr Code ausgeblendet bleibt. Der Code wird unverändert gesendet, einschließlich darin stehender Schlüssel, bis zu den ersten 8.000 Zeichen einer Zelle. Ausgaben werden nie gesendet. `zoshyt open FILE --no-ai` schaltet die Anfragen und die Frage ab.

## Grenzen

- JupyterLab kennt die Dateisperre von Zoshyt nicht. Ist dasselbe Notebook in beiden offen, kann eines die Änderungen des anderen überschreiben.
- Im Pane selbst kann man nicht tippen. Es kann keine Textzellen hinzufügen und keine Zellen löschen oder verschieben.
- Es gibt keine Widgets und keine HTML- oder LaTeX-Ausgabe.
- Es läuft immer nur eine Zelle gleichzeitig. Weitere gestartete Zellen warten.
- Der Kernel lebt bis `zoshyt stop` oder bis sein Code ihn beendet.

Zum Vergleich mit anderen Werkzeugen siehe [Jupyter im Terminal](/guides/jupyter-in-the-terminal/).
