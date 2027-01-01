---
title: "Datenanalyse mit Claude Code: ein Beispiel"
description: "Daten mit Claude Code in einem Live-Notebook analysieren: ein kleines Beispiel mit Tabelle, Korrelation und Plot."
h1: "Datenanalyse mit Claude Code"
updated: 2027-01-02
---

Für Datenanalyse mit Claude Code gib dem Agenten ein gemeinsames Notebook. Er fügt Zellen hinzu, führt sie aus und behält die Variablen, während du Tabellen und Plots prüfst, sobald sie erscheinen. Das Beispiel nutzt erfundene Verkaufsdaten und Zoshyt, aber dieselben Gewohnheiten funktionieren mit jedem Notebook-Werkzeug.

## Warum ein Notebook

Ein Skript läuft jedes Mal von vorn, und sein Plot ist eine Datei, die du öffnen musst. Ein Notebook hält die geladenen Daten im Speicher und stellt jedes Ergebnis unter den Code, der es erzeugt hat. So kannst du einen Schritt prüfen, bevor der nächste darauf aufbaut.

## Einrichten

Du brauchst macOS oder Linux, ein Terminal mit dem Protokoll Kitty graphics und [Zoshyt](/docs/install/).

Beginne in einem neuen, leeren Ordner:

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Führe den letzten Befehl in einem Pane neben Claude Code aus, im selben Ordner. Füge dann den [Notebook-Text](/docs/tell-your-agent/) in die Anweisungen deines Projekts ein, mit `shop.ipynb` als Dateinamen.

## Das Beispiel

Die Daten sind erfunden: eine Woche Temperaturen und Verkäufe von Eisgetränken in einem ausgedachten Café. Du könntest fragen: „Erzeuge diese Daten und sag mir, ob die Eisgetränke der Temperatur folgen.“

### Zelle 1: die Daten

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales
EOF
```

Der Befehl gibt die Zellennummer und die Tabelle aus. Im Pane siehst du dieselbe Tabelle.

### Zelle 2: eine Zahl

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

Die Korrelation ist 0.998, weil die Daten so erfunden wurden, dass sie sauber aussehen. Echte Verkäufe rauschen mehr.

![Zwei Notebook-Zellen im Zoshyt-Pane: eine Tabelle mit sieben Tagen, Temperaturen und Verkäufen von Eisgetränken, und die Zahl 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Die Zellen 1 und 2 im Pane. Nach `c` stehen die Texte aus `--about` anstelle des Codes.")

### Zelle 3: ein Plot

```sh
zoshyt add shop.ipynb --run --about "Fits a straight line and plots it with the sales." <<'EOF'
import numpy as np
import matplotlib.pyplot as plt

slope, start = np.polyfit(sales["temperature"], sales["iced"], 1)
fig, ax = plt.subplots()
ax.scatter(sales["temperature"], sales["iced"])
ax.plot(sales["temperature"], start + slope * sales["temperature"])
ax.set_xlabel("temperature, °C")
ax.set_ylabel("iced drinks")
plt.show()
print(f"{slope:.1f} more iced drinks per degree")
EOF
```

Das gab `8.8 more iced drinks per degree` aus, und der Plot erscheint im Pane. Drücke `z`, um ihn groß zu sehen. Der Agent kann das Bild auch öffnen:

![Eine Notebook-Zelle mit einem Streudiagramm der Eisgetränke über der Temperatur. Eine Gerade verläuft nah an allen sieben Punkten, von 34 Getränken bei 12 °C bis 160 bei 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "Zelle 3 im Pane: die sieben Tage, die angepasste Gerade und das ausgegebene Ergebnis.")

```sh
zoshyt show shop.ipynb 3
```

Der Befehl gibt Quelltext, Ausgabe und den Pfad einer PNG-Datei aus. Claude kann sich den Plot dann ansehen, statt zu raten, was er zeigt.

## Die Arbeit prüfen

- Lies den Code hinter einer überraschenden Zahl. Drücke `c` für Erklärungen in einfachen Worten, aber prüfe den Code, denn sie können falsch sein.
- Wähle eine Zelle aus und sag „Warum diese Zeile?“. Der Agent führt `zoshyt show shop.ipynb --selected` aus, um sie zu lesen. Hast du einen Plot mit `z` geöffnet, ist dieser Plot in der Ausgabe markiert.
- Vergleiche zwei Versionen eines Plots: Öffne die erste mit `z`, hefte sie mit `p` an, führe die geänderte Zelle aus und wechsle mit `space` zwischen beiden.
- Korrigiere eine Zelle mit `zoshyt edit` und führe sie mit `zoshyt run shop.ipynb 3` erneut aus.
- Bevor du einem Ergebnis traust, führe `zoshyt run shop.ipynb --all` aus. Das startet einen frischen Kernel, sodass übrig gebliebene Variablen nicht helfen können. Schlägt eine Zelle fehl, werden die Ergebnisse danach mit `Earlier output` markiert.

Sieben Tage eines Cafés beweisen wenig. Eine Korrelation zeigt auch nicht, dass Wärme die Verkäufe verursacht. Frag den Agenten, was es sonst erklären könnte.

## Datenschutz

Das Notebook läuft auf deinem Computer. Claude Code selbst ist ein KI-Dienst, also geht alles, was der Agent liest, auch Zellenausgaben, an den Anbieter, den du nutzt. Die Erklärungen, die du mit `c` einschaltest, senden den Code der Zellen, nie Ausgaben, und erst, nachdem du es mit `y` erlaubt hast. Starte mit `--no-ai`, um sie abzuschalten. Gib einem Agenten keine Daten, die du nicht weitergeben darfst.

## Andere Wege

Claude Code kann auch Skripte schreiben und Plots als Dateien speichern; dann siehe [Bilder in Claude Code](/guides/images-in-claude-code/). Wenn du Zellen überwiegend von Hand schreibst, passen [euporie oder netbook](/guides/jupyter-in-the-terminal/) vielleicht besser. JupyterLab im Browser ist das richtige Werkzeug für interaktive Widgets.

## Fragen

### Kann Claude meine CSV-Datei lesen?

Claude kann Dateien in deinem Projekt mit seinen Werkzeugen lesen, und Code in einer Zelle kann sie mit pandas laden. In beiden Fällen kann der Inhalt an den Modellanbieter gehen.

### Funktioniert das Notebook später in Jupyter?

Ja, es ist ein normales `.ipynb`. Halte es nicht gleichzeitig in JupyterLab und Zoshyt offen, denn jedes kann die Änderungen des anderen überschreiben.

### Braucht Zoshyt ein Claude-Abo?

Nein. Nur die Erklärungen brauchen den Befehl `claude`. Notebook und Watch-Pane funktionieren ohne ihn.
