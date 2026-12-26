---
title: "Testergebnisse neben deinem Coding-Agenten sehen"
description: "Fehlgeschlagene Tests im Blick, während der Agent arbeitet: mit Watchern, dem Watch-Modus oder einer Ergebniskarte."
h1: "Testergebnisse neben deinem Agenten"
updated: 2026-12-26
---

Um Testergebnisse neben deinem Coding-Agenten zu behalten, führe die Tests in einem zweiten Pane aus. Ein Watch-Modus oder ein Datei-Watcher startet sie neu, wenn sich Dateien ändern. `zoshyt test` zeigt dagegen jeden Lauf deines Agenten als Karte, sodass du siehst, welche Tests warum fehlschlugen, ohne im Chat zurückzuscrollen.

## Das Problem

Ein Agent führt Tests in seiner eigenen Ausgabe aus. Das Ergebnis scrollt weg, während er weiterarbeitet. Ein Fehler von vorhin liegt viele Zeilen weiter oben, und vielleicht merkst du nicht, dass es nie einen späteren Lauf gab.

![Zwei Terminalfenster. Im ersten ist eine Zeile mit einem roten Kreuz nach oben aus dem Blick gerollt. Im zweiten bleibt eine Karte mit dem roten Kreuz sichtbar.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "In der Ausgabe des Agenten rollt ein Fehlschlag aus dem Blick. Eine Karte in einem zweiten Pane bleibt.")

Es gibt zwei Ansätze. Du führst die Tests selbst bei jeder Änderung aus, oder du beobachtest die Läufe des Agenten.

## Tests bei jeder Änderung neu ausführen

Viele Test-Runner haben einen Watch-Modus:

```sh
vitest          # beobachtet in einem Entwicklungsterminal
jest --watch    # führt Tests für geänderte Dateien erneut aus
```

Siehe die Dokumentation der Kommandozeile von [Vitest](https://vitest.dev/guide/cli.html) und [Jest](https://jestjs.io/docs/cli).

Für Python führt [pytest-watcher](https://github.com/olzhasar/pytest-watcher) pytest neu aus, wenn sich Code ändert:

```sh
ptw .
```

Für jede Sprache beobachtet [watchexec](https://github.com/watchexec/watchexec) Dateien und führt einen Befehl aus:

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/) macht etwas Ähnliches mit einer Dateiliste auf stdin:

```sh
ls *.py | entr pytest -q
```

Das funktioniert, ohne etwas an deinem Agenten zu ändern. Der Preis: Tests können mitten in einer Änderung laufen, und sie laufen doppelt, wenn auch der Agent sie ausführt.

## Die Läufe deines Agenten anzeigen

`zoshyt test` umschließt einen Befehl. Der Befehl läuft wie gewohnt, mit derselben Ausgabe und demselben Exit-Code, und das Ergebnis wird zu einer Karte im Pane von `zoshyt watch`.

```sh
zoshyt watch                # in einem zweiten Pane
zoshyt test pytest -q       # was der Agent ausführt
```

Die Karte zeigt `✓ passed`, wenn der Exit-Code 0 ist, und `✗ failed`, wenn nicht. Das funktioniert also für Tests, Linter und Builds. Nach `Ctrl+C` zeigt sie `interrupted`. Der nächste Lauf desselben Befehls im selben Ordner ersetzt die Karte, unten im Feed.

Bei pytest, cargo test, go test, vitest und jest zeigt die Karte zu einem fehlgeschlagenen Lauf die Namen von bis zu 10 fehlgeschlagenen Tests und bis zu 60 Zeilen zum ersten Fehler. Sie zählt die Tests auch, außer die Ausgabe lässt Zweifel. `go test` sagt nur mit `-v`, wie viele bestanden haben. Bei anderen Befehlen zeigt die Karte bis zu 60 Zeilen.

![Eine Testkarte mit failed, 2 of 4 tests, mit den Namen beider Tests und dem fehlgeschlagenen assert. Darunter die Karte nach dem nächsten Lauf: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "Die Karte von `pytest -q` mit zwei fehlgeschlagenen Tests und die Karte, die sie nach der Korrektur ersetzt hat.")

Drücke `z`, um die ganze Ausgabe zu öffnen. Ist eine Ausgabe größer als 1 MB, bleiben nur Anfang und Ende erhalten, und die Karte hat keine Zahlen.

## Den Agenten dazu bringen, es zu nutzen

Füge eine Regel in `AGENTS.md` oder `CLAUDE.md` ein:

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

Für eine Zeile mit `&&` oder einer Pipe:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

Mit dem [vollständigen Text für deinen Agenten](/docs/tell-your-agent/) kannst du auch auf eine Karte zeigen und „dieser Fehler“ sagen.

Ein Agent kann eine Regel vergessen. Erscheint keine Karte, erinnere ihn.

## Gut zu wissen

- Ausgaben werden unverändert in `.zoshyt/` gespeichert, mit Passwörtern oder Schlüsseln, die der Befehl ausgibt. Sie bleiben auf deinem Computer, und git ignoriert den Ordner. Falls git sie sehen könnte, weil die Ignore-Datei des Ordners geändert wurde oder der Feed bereits von git verfolgt wird, speichert `zoshyt test` keine Karte und gibt eine Warnung aus.
- Eine Ausgabe belegt bis etwa 1 MB, alle zusammen bis 50 MB.
- Manche Werkzeuge lassen Farben weg, wenn du `zoshyt test` von Hand ausführst, weil ihre Ausgabe durch Zoshyt läuft.
- Zoshyt läuft unter macOS und Linux, nicht unter Windows.

## Was du wählen solltest

| Du willst | Nimm |
|---|---|
| Tests nach jedem Speichern | den Watch-Modus deines Runners |
| beliebige Befehle bei Dateiänderungen | watchexec oder entr |
| das Ergebnis dessen, was der Agent ausgeführt hat | `zoshyt test` |
| einen Bericht, den ein anderes Werkzeug lesen kann | den Bericht deines Runners, etwa [JUnit XML von pytest](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

Eine Karte enthält nur den letzten Lauf eines Befehls. Um mehrere Läufe zu vergleichen, speichere Berichte. Du kannst die Wege kombinieren: einen Watcher für deine eigenen Änderungen, Karten für den Agenten.

## Fragen

### Ändert zoshyt test, wie meine Tests laufen?

Ausgabe und Exit-Code bleiben gleich. Es zeichnet das Ergebnis auf. Es nimmt einen Befehl entgegen, keine Zeile für die Shell.

### Muss das Pane offen sein?

Nein. `zoshyt test` funktioniert bei geschlossenem Pane, und die Karte ist da, wenn du es öffnest. Fehlt eine Karte, such in der Ausgabe des Befehls nach einer Warnung.

### Schickt das meinen Code irgendwohin?

Testkarten nutzen keine KI und werden nirgendwohin gesendet. Das Pane fragt GitHub nach der neuesten Versionsnummer, was du mit `ZOSHYT_NO_UPDATE_CHECK=1` abschalten kannst.
