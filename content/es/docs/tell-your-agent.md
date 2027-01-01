---
title: "Explica Zoshyt a tu agente: texto para AGENTS.md"
description: "Instala el plugin de Claude Code o copia un texto en AGENTS.md para que tu agente publique notas y pruebas en Zoshyt."
h1: "Explícaselo a tu agente"
updated: 2027-01-02
---

En Claude Code, instala el plugin de Zoshyt. Para cualquier otro agente, pega un texto corto en tu proyecto, una sola vez.

## Claude Code: instala el plugin

El plugin enseña a Claude los comandos de Zoshyt, así que no hay nada que pegar. Ejecuta esto una sola vez:

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

Después escribe `/zoshyt:watch` la primera vez en un proyecto. Claude publica una primera nota y, a partir de ahí, conoce el panel cada vez que empieza una sesión en ese proyecto. Para un notebook, escribe `/zoshyt:notebook`. El plugin es [texto y un pequeño script](https://github.com/turman17/zoshyt/tree/main/claude-plugin).

## Otros agentes: pega un texto

Pega un texto corto en el `AGENTS.md` o `CLAUDE.md` de tu proyecto, una sola vez. Indica a tu agente de código qué comandos de Zoshyt usar, para que las notas, los resultados de pruebas y las celdas del notebook aparezcan en tu panel. Las imágenes y los archivos Markdown que git no ignora aparecen sin él.

Qué archivo usar:

- **Codex** lee [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- **Claude Code** lee `CLAUDE.md`, así que ese es el sitio seguro. Las versiones recientes también leen `AGENTS.md`, pero solo si no hay `CLAUDE.md` ni `CLAUDE.local.md` en esta carpeta o en una superior. Para tener un solo texto para varios agentes, escríbelo en `AGENTS.md` y pon la línea `@AGENTS.md` en `CLAUDE.md` ([documentación de Claude Code](https://code.claude.com/docs/en/memory#agents-md)).
- **Otro agente**: usa el archivo que lea. El texto es Markdown normal.

Usa la parte que necesites: la primera para `zoshyt watch`, la segunda para un notebook.

## Para el panel de vigilancia

Los bloques de texto siguientes están en inglés porque los leen los agentes.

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

## Para el notebook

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

## Comprueba que funciona

Reinicia tu agente para que lea las instrucciones nuevas. Después pídele que publique una nota diciendo qué va a hacer a continuación. La nota debería aparecer en tu panel. Si no aparece, comprueba esto:

- El panel ejecuta `zoshyt watch` en la misma carpeta del proyecto.
- El agente tiene permiso para ejecutar comandos de shell.
- El texto está en el archivo de instrucciones que lee tu agente. Con varios paneles abiertos, `--selected` usa aquel donde moviste la selección por última vez.

## Por qué el texto pide estas cosas

`--about` guarda una explicación sencilla con cada celda. Así puedes pulsar `c` y leer qué hace el código sin una petición aparte a la IA. `zoshyt test` conserva la salida y el código de salida del comando, así que tu agente lee el mismo resultado que antes. `--selected` te permite señalar algo en pantalla en lugar de describirlo. `--if-id` evita que el agente modifique la celda equivocada después de que añadas una con `b`.

¿Pegaste el texto del notebook antes de la versión 0.2.0? Sustitúyelo por el de arriba, porque el texto anterior no usa los id. Los comandos anteriores siguen funcionando.

Cambia la redacción para adaptarla a tu proyecto. Por ejemplo, nombra tu propio comando de pruebas, o quita la regla de las fórmulas si nunca la necesitas. Las instrucciones son una guía para el agente, no un candado, así que a veces puede olvidar una regla. Recuérdasela si falta una nota o una tarjeta de pruebas.

Relacionado: [vigilar un proyecto](/docs/watch/) y [el notebook en vivo](/docs/notebook/).
