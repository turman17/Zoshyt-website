---
title: "Deinem Agenten Zoshyt erklären: Text für AGENTS.md"
description: "Installiere das Plugin für Claude Code oder kopiere einen Text in AGENTS.md, damit dein Agent Notizen und Tests zeigt."
h1: "Sag es deinem Agenten"
updated: 2027-01-02
---

Installiere in Claude Code das Zoshyt-Plugin. Für jeden anderen Agenten fügst du einmal einen kurzen Text in dein Projekt ein.

## Claude Code: das Plugin installieren

Das Plugin bringt Claude die Zoshyt-Befehle bei, du musst also nichts einfügen. Führe das einmal aus:

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

Gib dann beim ersten Mal in einem Projekt `/zoshyt:watch` ein. Claude sendet eine erste Notiz und weiß von da an bei jedem Sitzungsstart in diesem Projekt von dem Pane. Für ein Notebook gibst du `/zoshyt:notebook` ein. Das Plugin besteht aus [Text und einem kleinen Skript](https://github.com/turman17/zoshyt/tree/main/claude-plugin).

## Andere Agenten: einen Text einfügen

Füge einmal einen kurzen Text in die `AGENTS.md` oder `CLAUDE.md` deines Projekts ein. Er sagt deinem Coding-Agenten, welche Zoshyt-Befehle er nutzen soll, damit Notizen, Testergebnisse und Notebook-Zellen in deinem Pane erscheinen. Bilder und Markdown-Dateien, die git nicht ignoriert, erscheinen auch ohne ihn.

Welche Datei du nimmst:

- **Codex** liest [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- **Claude Code** liest `CLAUDE.md`, das ist also der sichere Ort. Neuere Versionen lesen auch `AGENTS.md`, aber nur, wenn es in diesem Ordner oder darüber keine `CLAUDE.md` oder `CLAUDE.local.md` gibt. Um einen Text für mehrere Agenten zu pflegen, schreib ihn in `AGENTS.md` und setze die Zeile `@AGENTS.md` in die `CLAUDE.md` ([Dokumentation von Claude Code](https://code.claude.com/docs/en/memory#agents-md)).
- **Ein anderer Agent**: Nimm die Datei, die er liest. Der Text ist einfaches Markdown.

Nimm den Teil, den du brauchst: den ersten für `zoshyt watch`, den zweiten für ein Notebook.

## Für das Watch-Pane

Die folgenden Textblöcke bleiben auf Englisch, weil Agenten sie lesen.

````markdown
## Watch pane
I watch this project in a zoshyt pane. New images, Markdown files and Mermaid files
(`.mmd`) appear there by themselves.
- Post a short note when you try something, and when you decide: what, why, and the result. Put a
  formula where it helps, between `$$` on lines of its own:
  ```sh
  zoshyt post <<'EOF'
  Trying ridge regression, because the features are correlated:

  $$\hat\beta = (X^T X + \lambda I)^{-1} X^T y$$
  EOF
  ```
- Where a picture explains better than words, such as a flow, a design or a plan, put a `mermaid`
  code block in the note.
- Show an image, a diagram or a Markdown file that git ignores: `zoshyt post build/plot.png`.
- Put `zoshyt test` in front of commands that run tests, a linter or a build, such as
  `zoshyt test pytest -q`. It passes on the output and the exit code, and I see the result. With
  `&&`, a pipe or a variable in front (`CI=1 …`): `zoshyt test bash -c '…'`.
- When I say "this image", "this card", "this note" or "this failure", run
  `zoshyt show --selected .` first: it prints the text of the note, the path of the file to open, or
  the result of the run with its failures and the path of the whole output.
````

## Für das Notebook

````markdown
## Notebook
I watch `notes.ipynb` in a zoshyt pane. Use these commands and do not edit the file directly.
- Add and run a cell (prints its number, then its output):
  ```sh
  zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
  print("hello")
  EOF
  ```
- Add text: `zoshyt add notes.ipynb --markdown`, with the text on stdin. Where a picture explains
  better, such as a flow or a design, put a `mermaid` code block in it.
- Fix cell 3: numbers shift when I add a cell, so get its id with
  `zoshyt show notes.ipynb 3 --with-id` and check that it is the cell you mean. Then
  `zoshyt edit notes.ipynb 3 --if-id=ID` with the new source on stdin, and
  `zoshyt run notes.ipynb 3 --if-id=ID`. An error that the cell does not have the id means that
  nothing was changed or run: it names the number to use now. Editing keeps the id. Leave
  `--if-id` out only for a cell with `no saved id`.
- Whenever you add or edit a code cell, pass `--about` with 1-3 plain sentences, without code, that
  say what it does.
- See cell 3 with its plots: `zoshyt show notes.ipynb 3` prints the paths of PNG files; open them.
- When I say "this cell", "this chart" or "this table", I mean the cell selected in my pane. Run
  `zoshyt show notes.ipynb --selected` first: it prints that cell with its number and plots. If I
  opened one plot over the pane, its line starts with `[selected plot:`, and I mean that one.
- Variables persist between cells. `zoshyt run notes.ipynb --all` starts afresh.
````

## Prüfen, ob es funktioniert

Starte deinen Agenten neu, damit er die neuen Anweisungen liest. Bitte ihn dann, eine Notiz zu posten, was er als Nächstes tun wird. Die Notiz sollte in deinem Pane erscheinen. Wenn nicht, prüfe Folgendes:

- Im Pane läuft `zoshyt watch` im selben Projektordner.
- Der Agent darf Shell-Befehle ausführen.
- Der Text steht in der Anweisungsdatei, die dein Agent liest. Sind mehrere Panes offen, nutzt `--selected` dasjenige, in dem du zuletzt die Auswahl bewegt hast.

## Warum der Text diese Dinge verlangt

`--about` speichert zu jeder Zelle eine einfache Erklärung. Dann kannst du `c` drücken und lesen, was der Code tut, ohne eine eigene KI-Anfrage. `zoshyt test` behält Ausgabe und Exit-Code des Befehls, sodass dein Agent dasselbe Ergebnis liest wie vorher. Mit `--selected` kannst du auf etwas am Bildschirm zeigen, statt es zu beschreiben. `--if-id` verhindert, dass der Agent die falsche Zelle ändert, nachdem du mit `b` eine hinzugefügt hast.

Hast du den Notebook-Text vor Version 0.2.0 eingefügt? Ersetze ihn durch den obigen, denn der ältere Text nutzt keine ids. Die älteren Befehle funktionieren weiterhin.

Passe die Formulierung an dein Projekt an. Nenne zum Beispiel deinen eigenen Testbefehl, oder streiche die Formelregel, wenn du sie nie brauchst. Anweisungen sind eine Orientierung für den Agenten, kein Zwang, deshalb kann er eine Regel manchmal vergessen. Erinnere ihn, wenn eine Notiz oder eine Testkarte fehlt.

Siehe auch: [ein Projekt beobachten](/docs/watch/) und [das Live-Notebook](/docs/notebook/).
