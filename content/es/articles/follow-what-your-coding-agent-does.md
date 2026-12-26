---
title: "Cómo seguir lo que hace tu agente de código"
description: "Sigue a un agente de código con su transcripción, git diff, modo plan, hooks y un panel lateral para notas y pruebas."
h1: "Sigue lo que hace tu agente de código"
updated: 2026-12-26
---

Para seguir lo que hace un agente de código, observa tres cosas: qué planea, qué cambia y si las comprobaciones pasan. El modo plan y la transcripción cubren la primera, git cubre la segunda y los resultados de las pruebas cubren la tercera. Un panel lateral puede mostrar notas, diagramas y resultados a medida que llegan.

## Antes de empezar: pide un plan

Claude Code tiene un modo plan. Pulsa `Shift+Tab` para recorrer los [modos de permisos](https://code.claude.com/docs/en/permission-modes) hasta llegar a él. Así puedes leer el enfoque antes de que cambie ningún archivo. Con otros agentes, pedir «primero enumera los pasos» es una forma sencilla de conseguir lo mismo.

Acordad también dónde debe parar y preguntar. Si un agente va a cambiar cómo una importación trata las filas erróneas, quieres decidirlo antes de que exista el código, no descubrirlo en el diff.

![Una línea en tres partes. Antes del trabajo: plan. Durante el trabajo: transcript y notes. Después: diff y tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "Qué mirar antes, durante y después del trabajo.")

## Mientras trabaja: la transcripción

En Claude Code, `Ctrl+O` abre el [visor de la transcripción](https://code.claude.com/docs/en/interactive-mode), con el uso detallado de las herramientas. Úsalo cuando quieras saber exactamente qué comando se ejecutó.

Es completa pero larga. Sirve para comprobar un paso, menos para tener una visión general.

## Qué cambió: git

Git muestra lo que hay en el disco, diga lo que diga el agente.

```sh
git status --short
git diff --stat
git diff
```

Los archivos nuevos no aparecen en `git diff` hasta que los añades, así que lee también la lista de estado. Haz commit antes de una tarea grande, para que el diff contenga solo el trabajo nuevo. Para trabajo en paralelo, Claude Code puede usar un [git worktree](https://code.claude.com/docs/en/common-workflows) separado por sesión, así las ediciones no chocan.

## Que te avise cuando te necesite

Los [hooks](https://code.claude.com/docs/en/hooks-guide) de Claude Code ejecutan tus propios comandos ante ciertos eventos, como una notificación cuando espera tu respuesta. Los hooks también pueden ejecutar un comando después de cada edición de archivo. Esto ayuda cuando trabajas en otra ventana.

## Un panel lateral para notas, diagramas y pruebas

[zoshyt watch](/docs/watch/) es un panel junto al agente que reúne lo que este crea:

```sh
zoshyt watch
```

Las imágenes nuevas, los archivos Markdown y los diagramas Mermaid aparecen solos. El agente también puede enviar una nota corta sobre qué intenta y por qué:

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

Y puede convertir las ejecuciones de pruebas en tarjetas:

```sh
zoshyt test pytest -q
```

Una tarjeta muestra `✓ passed` o `✗ failed`. Una nueva ejecución del mismo comando la sustituye. Dale a tu agente el [texto de instrucciones](/docs/tell-your-agent/) para que publique notas y envuelva las pruebas.

![El panel de Zoshyt con una nota, Trying a smaller step: the loss jumps, y una tarjeta de pruebas que dice passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "Una nota y una tarjeta de pruebas de los dos comandos anteriores.")

Conoce lo que no hace. Muestra lo que el agente publica y guarda, no cada acción. No es un visor de diffs ni un registro. Las notas las escribe el agente, así que contrasta las afirmaciones importantes con git y las pruebas. Funciona en macOS y Linux, no en Windows. Las imágenes necesitan el protocolo de Kitty graphics, y en Linux todavía no hemos comprobado cómo se ven en una terminal.

## Diagramas para el diseño

Un diagrama de un flujo puede revisarse más rápido que tres párrafos. Pide un bloque Mermaid. GitHub los dibuja en Markdown, y la [guía de Mermaid](/guides/mermaid-in-the-terminal/) explica cómo verlos en una terminal.

## Qué buscar

Vigilar ayuda solo si sabes qué debe preocuparte. Para y pregunta cuando veas una de estas cosas:

- una prueba editada u omitida para que pase
- cambios en archivos que la tarea no necesita
- una dependencia nueva que nadie pidió
- el mismo comando fallando varias veces con pequeños cambios
- una afirmación de éxito sin ninguna ejecución de pruebas tras la última edición

La lista es corta a propósito. Cada punto es fácil de comprobar con `git diff` o una tarjeta de pruebas.

## Todo junto

| Pregunta | Herramienta |
|---|---|
| ¿Qué va a hacer? | modo plan |
| ¿Qué acaba de ejecutar? | transcripción |
| ¿Qué cambió? | `git status`, `git diff` |
| ¿Sigue funcionando? | pruebas, en modo watch o en una tarjeta |
| ¿Por qué eligió esto? | notas y diagramas |
| ¿Me está esperando? | hooks |

No necesitas todas. Para un arreglo pequeño bastan un diff y una ejecución de pruebas. En una tarea larga, un plan, notas cortas y tarjetas de pruebas te permiten pararlo pronto cuando se tuerce.

## Preguntas

### ¿Funciona con otros agentes además de Claude Code?

git y los monitores de pruebas funcionan con cualquier agente. `zoshyt` funciona junto a cualquier agente de terminal que pueda ejecutar comandos de shell. El modo plan, el visor de la transcripción y los hooks, tal como se describen aquí, son funciones de Claude Code.

### ¿Puedo parar al agente cuando veo un error?

Sí. En Claude Code, pulsa `Esc` para interrumpirlo y explica qué está mal. Corregir pronto cuesta menos que un largo camino equivocado.

### ¿Debo leer cada línea que escribe?

Lee el diff antes de hacer commit o merge. Las notas y las tarjetas te ayudan a decidir dónde mirar. No sustituyen la lectura.
