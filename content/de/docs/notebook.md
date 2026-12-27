---
title: "zoshyt open: Jupyter-Notebook live im Terminal"
description: "Öffne ein .ipynb im Terminal. Du und dein Coding-Agent teilt einen Python-Kernel, mit Plots, Tasten und Befehlen."
h1: "Das Live-Notebook"
updated: 2026-12-27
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
| `zoshyt edit FILE N [--about TEXT]` | ersetzt den Quelltext einer Zelle und löscht ihre Ausgabe |
| `zoshyt run FILE N` | führt eine Zelle aus, speichert die Ausgabe und gibt den Text aus |
| `zoshyt run FILE --all` | führt alle Zellen in einem frischen Kernel aus, bis zum ersten Fehler |
| `zoshyt show FILE [N]` | gibt Quelltext und Ausgabe aus und speichert Plots als PNG-Dateien |
| `zoshyt show FILE --selected` | dasselbe für die in deinem Pane ausgewählte Zelle |
| `zoshyt stop FILE` | beendet den Kernel |

Eine fehlschlagende Zelle lässt den Befehl mit Status 1 enden, eine unterbrochene mit 130.

## Tasten

| Taste | Wirkung |
|---|---|
| `↓` / `↑` | nächste oder vorige Zelle; durch eine Zelle, die höher als das Pane ist, wird erst gescrollt |
| `j` / `k` | nächste oder vorige Zelle, immer sofort |
| `PgUp` `PgDn` | scrollen |
| `g` / `G` | Anfang oder Ende |
| `r` | die ausgewählte Zelle ausführen |
| `e` | die ausgewählte Zelle in deinem eigenen Editor bearbeiten |
| `i` | die erste mit `r` eingereihte Ausführung abbrechen; ist die Warteschlange leer, die laufende Zelle unterbrechen |
| `enter` | die Erklärung der ausgewählten Zelle zeigen, oder wieder ihren Code |
| `c` | Erklärungen anstelle des gesamten Codes zeigen, und zurück |
| `z` | Plot, Diagramm, lange Tabelle oder langen Text über das ganze Pane öffnen |
| `q` oder `Ctrl+C` | beenden; der Kernel bleibt |

Die Seite zeigt die ersten 20 Zeilen einer Tabelle. Ein langer Text zeigt seine ersten und letzten 10 Zeilen. Tracebacks sind immer vollständig.

Neben einer Zelle, die du mit `r` ausführst, dreht sich ein Zeichen. `*` steht neben den Zellen, die warten, und `✓` oder `✗` zeigt, wie die letzte ausgegangen ist.

## Eine Zelle von Hand bearbeiten

Drücke `e`, um die ausgewählte Zelle in deinem eigenen Terminal-Editor zu öffnen. Zoshyt nutzt `$VISUAL`, dann `$EDITOR`, dann nano oder vi. Speichere und schließe, und die Zelle enthält deinen Text und keine alte Ausgabe. Drücke `r`, um sie auszuführen.

Dein Agent kann weiterarbeiten, während der Editor offen ist. Hat sich inzwischen dieselbe Zelle geändert, bleibt die neue Version, dein Text wird in einer Datei aufbewahrt, und die Statuszeile sagt, wo.

Ein Editor mit eigenem Fenster muss warten, bis du die Datei schließt, zum Beispiel mit `EDITOR="code --wait"`. Sonst wird deine Änderung nicht im Notebook gespeichert.

## Erklärungen in einfachen Worten

Drücke `c`, um in wenigen Sätzen zu lesen, was jede Zelle tut. Eine KI schreibt sie, und Details wie Anzahlen können falsch sein. Prüfe deshalb den Code, bevor du dich darauf verlässt.

Für Erklärungen muss der Befehl `claude` installiert und angemeldet sein. Er nutzt Haiku oder den Anbieter, den du für `claude` eingestellt hast. Mit `c` geht der Code der Zellen ohne Erklärung an Anthropic oder diesen Anbieter. Auch der Code einer neuen oder geänderten Zelle wird gesendet, solange der Code ausgeblendet bleibt. Der Code wird unverändert gesendet, einschließlich darin stehender Schlüssel, bis zu den ersten 8.000 Zeichen einer Zelle. Ausgaben werden nie gesendet. `zoshyt open FILE --no-ai` schaltet das ab.

## Grenzen

- JupyterLab kennt die Dateisperre von Zoshyt nicht. Ist dasselbe Notebook in beiden offen, kann eines die Änderungen des anderen überschreiben.
- Im Pane selbst kann man nicht tippen, und es gibt keine Widgets und keine HTML- oder LaTeX-Ausgabe.
- Es läuft immer nur eine Zelle gleichzeitig. Weitere gestartete Zellen warten.
- Der Kernel lebt bis `zoshyt stop` oder bis sein Code ihn beendet.

Zum Vergleich mit anderen Werkzeugen siehe [Jupyter im Terminal](/guides/jupyter-in-the-terminal/).
