---
title: "So verfolgst du, was dein Coding-Agent gerade tut"
description: "Einen Coding-Agenten verfolgen: mit Transkript, git diff, Plan-Modus, Hooks und einem Seiten-Pane für Notizen und Tests."
h1: "Verfolge, was dein Coding-Agent tut"
updated: 2026-12-26
---

Um zu verfolgen, was ein Coding-Agent tut, beobachte drei Dinge: was er plant, was er ändert und ob die Prüfungen bestehen. Plan-Modus und Transkript decken das Erste ab, git das Zweite, Testergebnisse das Dritte. Ein Seiten-Pane kann Notizen, Diagramme und Ergebnisse zeigen, sobald sie ankommen.

## Vor dem Start: nach einem Plan fragen

Claude Code hat einen Plan-Modus. Drücke `Shift+Tab`, um durch die [Berechtigungsmodi](https://code.claude.com/docs/en/permission-modes) zu schalten, bis du ihn erreichst. Dann kannst du den Ansatz lesen, bevor sich Dateien ändern. Bei anderen Agenten erreichst du dasselbe einfach mit „Liste zuerst die Schritte auf“.

Vereinbart auch, wo er anhalten und fragen soll. Wenn ein Agent ändert, wie ein Import fehlerhafte Zeilen behandelt, willst du das entscheiden, bevor der Code existiert, und nicht erst im Diff finden.

![Eine Linie in drei Teilen. Vor der Arbeit: plan. Währenddessen: transcript und notes. Danach: diff und tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "Worauf du vor, während und nach der Arbeit schaust.")

## Während er arbeitet: das Transkript

In Claude Code öffnet `Ctrl+O` den [Transkript-Betrachter](https://code.claude.com/docs/en/interactive-mode) mit der detaillierten Werkzeugnutzung. Nutze ihn, wenn du genau wissen willst, welcher Befehl lief.

Er ist vollständig, aber lang. Gut, um einen Schritt zu prüfen, weniger gut für einen Überblick.

## Was sich geändert hat: git

Git zeigt, was auf der Festplatte liegt, egal was der Agent sagt.

```sh
git status --short
git diff --stat
git diff
```

Neue Dateien erscheinen erst in `git diff`, wenn du sie hinzufügst, also lies auch die Statusliste. Committe vor einer großen Aufgabe, damit der Diff nur die neue Arbeit enthält. Für parallele Arbeit kann Claude Code pro Sitzung einen eigenen [git worktree](https://code.claude.com/docs/en/common-workflows) nutzen, sodass Änderungen nicht kollidieren.

## Benachrichtigt werden, wenn er dich braucht

Claude-Code-[Hooks](https://code.claude.com/docs/en/hooks-guide) führen bei Ereignissen deine eigenen Befehle aus, etwa eine Benachrichtigung, wenn er auf eine Eingabe wartet. Hooks können auch nach jeder Dateiänderung einen Befehl ausführen. Das hilft, wenn du in einem anderen Fenster arbeitest.

## Ein Seiten-Pane für Notizen, Diagramme und Tests

[zoshyt watch](/docs/watch/) ist ein Pane neben dem Agenten, das sammelt, was er erzeugt:

```sh
zoshyt watch
```

Neue Bilder, Markdown-Dateien und Mermaid-Diagramme erscheinen von selbst. Der Agent kann auch eine kurze Notiz senden, was er versucht und warum:

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

Und er kann Testläufe in Karten verwandeln:

```sh
zoshyt test pytest -q
```

Eine Karte zeigt `✓ passed` oder `✗ failed`. Ein neuer Lauf desselben Befehls ersetzt sie. Gib deinem Agenten den [Anweisungstext](/docs/tell-your-agent/), damit er Notizen postet und Tests einpackt.

![Das Zoshyt-Pane mit einer Notiz, Trying a smaller step: the loss jumps, und einer Testkarte, auf der passed, 3 tests steht.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "Eine Notiz und eine Testkarte aus den beiden Befehlen oben.")

Du solltest wissen, was es nicht tut. Es zeigt, was der Agent postet und speichert, nicht jede Aktion. Es ist kein Diff-Betrachter und kein Log. Notizen schreibt der Agent, also prüfe wichtige Aussagen mit git und Tests. Es läuft unter macOS und Linux, nicht unter Windows. Bilder brauchen das Protokoll Kitty graphics, und unter Linux wurde noch nicht geprüft, wie sie in einem Terminal aussehen.

## Diagramme für den Entwurf

Ein Diagramm eines Ablaufs lässt sich schneller prüfen als drei Absätze. Bitte um einen Mermaid-Block. GitHub zeichnet diese in Markdown, und die [Mermaid-Anleitung](/guides/mermaid-in-the-terminal/) zeigt, wie du sie im Terminal ansiehst.

## Worauf du achten solltest

Beobachten hilft nur, wenn du weißt, was dich beunruhigen sollte. Halte an und frag nach, wenn du eines davon siehst:

- einen Test, der geändert oder übersprungen wurde, damit er besteht
- Änderungen an Dateien, die die Aufgabe nicht braucht
- eine neue Abhängigkeit, um die niemand gebeten hat
- denselben Befehl, der mit kleinen Änderungen mehrmals scheitert
- eine Erfolgsmeldung ohne Testlauf nach der letzten Änderung

Die Liste ist absichtlich kurz. Jeder Punkt lässt sich leicht mit `git diff` oder einer Testkarte prüfen.

## Alles zusammen

| Frage | Werkzeug |
|---|---|
| Was wird er tun? | Plan-Modus |
| Was hat er gerade ausgeführt? | Transkript |
| Was hat sich geändert? | `git status`, `git diff` |
| Funktioniert es noch? | Tests, in einem Watcher oder einer Karte |
| Warum hat er das gewählt? | Notizen und Diagramme |
| Wartet er auf mich? | Hooks |

Du brauchst nicht alle. Für eine kleine Korrektur reichen ein Diff und ein Testlauf. Bei einer langen Aufgabe lassen dich ein Plan, kurze Notizen und Testkarten früh stoppen, wenn etwas schiefläuft.

## Fragen

### Funktioniert das auch mit anderen Agenten als Claude Code?

git und Test-Watcher funktionieren mit jedem Agenten. `zoshyt` funktioniert neben jedem Terminal-Agenten, der Shell-Befehle ausführen kann. Plan-Modus, Transkript-Betrachter und Hooks, wie hier beschrieben, sind Funktionen von Claude Code.

### Kann ich den Agenten stoppen, wenn ich einen Fehler sehe?

Ja. In Claude Code drückst du `Esc`, um ihn zu unterbrechen, und erklärst dann, was falsch ist. Frühes Korrigieren ist billiger als ein langer Irrweg.

### Sollte ich jede Zeile lesen, die er schreibt?

Lies den Diff vor dem Commit oder Merge. Notizen und Karten helfen dir zu entscheiden, wo du hinsiehst. Sie ersetzen das Lesen nicht.
