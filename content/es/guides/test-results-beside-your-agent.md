---
title: "Resultados de pruebas junto a tu agente de código"
description: "Ten a la vista las pruebas que fallan mientras trabaja un agente, con monitores de archivos, el modo watch o una tarjeta."
h1: "Resultados de pruebas junto a tu agente"
updated: 2026-12-26
---

Para tener los resultados de las pruebas junto a tu agente de código, ejecútalas en un segundo panel. El modo watch de la herramienta de pruebas o un monitor de archivos vuelve a ejecutar las pruebas cuando cambian los archivos. `zoshyt test`, en cambio, muestra cada ejecución de tu agente como una tarjeta, así ves qué pruebas fallaron y por qué sin retroceder por el chat.

## El problema

Un agente ejecuta las pruebas en su propia salida. El resultado se va hacia arriba mientras sigue trabajando. Un fallo de hace un rato queda muchas líneas atrás, y puede que no notes que nunca hubo una ejecución posterior.

![Dos ventanas de terminal. En la primera, una línea con una cruz roja ha subido hasta salir de la vista. En la segunda, una tarjeta con la cruz roja sigue a la vista.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "En la salida del agente, un fallo se pierde de vista al desplazarse. Una tarjeta en un segundo panel permanece.")

Hay dos enfoques. Ejecutar tú las pruebas en cada cambio, o vigilar las ejecuciones que hace el agente.

## Volver a ejecutar las pruebas en cada cambio

Muchos ejecutores de pruebas tienen un modo watch:

```sh
vitest          # observa en una terminal de desarrollo
jest --watch    # vuelve a ejecutar las pruebas de los archivos modificados
```

Consulta la documentación de la línea de comandos de [Vitest](https://vitest.dev/guide/cli.html) y [Jest](https://jestjs.io/docs/cli).

Para Python, [pytest-watcher](https://github.com/olzhasar/pytest-watcher) vuelve a ejecutar pytest cuando cambia el código:

```sh
ptw .
```

Para cualquier lenguaje, [watchexec](https://github.com/watchexec/watchexec) vigila los archivos y ejecuta un comando:

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/) hace algo parecido con una lista de archivos por stdin:

```sh
ls *.py | entr pytest -q
```

Funciona sin ningún cambio en tu agente. El coste: las pruebas pueden ejecutarse a mitad de una edición, y se ejecutan dos veces si el agente también las lanza.

## Mostrar las ejecuciones de tu agente

`zoshyt test` envuelve un comando. El comando se ejecuta como siempre, con la misma salida y el mismo código de salida, y el resultado se convierte en una tarjeta en el panel `zoshyt watch`.

```sh
zoshyt watch                # en un segundo panel
zoshyt test pytest -q       # lo que ejecuta el agente
```

La tarjeta dice `✓ passed` cuando el código de salida es 0 y `✗ failed` cuando no. Así que sirve para pruebas, linters y compilaciones. Tras `Ctrl+C` dice `interrupted`. La siguiente ejecución del mismo comando en la misma carpeta sustituye la tarjeta, al final del feed.

Para pytest, cargo test, go test, vitest y jest, la tarjeta de una ejecución fallida muestra los nombres de hasta 10 pruebas fallidas y hasta 60 líneas sobre el primer fallo. También cuenta las pruebas, salvo que la salida deje dudas. `go test` dice cuántas pasaron solo con `-v`. Para otros comandos, la tarjeta muestra hasta 60 líneas.

![Una tarjeta de pruebas que dice failed, 2 of 4 tests, con los nombres de ambas pruebas y el assert fallido. Debajo, la tarjeta tras la siguiente ejecución: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "La tarjeta de `pytest -q` con dos pruebas fallidas y la tarjeta que la sustituyó tras el arreglo.")

Pulsa `z` para abrir toda la salida. Si una salida supera 1 MB, solo se conservan su principio y su final, y la tarjeta no tiene recuentos.

## Haz que el agente lo use

Añade una regla a `AGENTS.md` o `CLAUDE.md`:

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

Para una línea con `&&` o una tubería:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

El [texto completo para tu agente](/docs/tell-your-agent/) también te permite señalar una tarjeta y decir «este fallo».

Un agente puede olvidar una regla. Si no aparece ninguna tarjeta, recuérdasela.

## Cosas que conviene saber

- Las salidas se guardan tal cual en `.zoshyt/`, con las contraseñas o claves que imprima el comando. Se quedan en tu ordenador, y git ignora la carpeta. Si git pudiera verlas, porque se cambió su archivo ignore o el feed ya está bajo seguimiento, `zoshyt test` no guarda ninguna tarjeta y muestra un aviso.
- Una salida ocupa hasta cerca de 1 MB, todas juntas hasta 50 MB.
- Algunas herramientas omiten los colores cuando ejecutas `zoshyt test` a mano, porque su salida pasa por Zoshyt.
- Zoshyt funciona en macOS y Linux, no en Windows.

## Cuál elegir

| Quieres | Usa |
|---|---|
| pruebas después de cada guardado | el modo watch de tu ejecutor |
| cualquier comando al cambiar archivos | watchexec o entr |
| el resultado de lo que ejecutó el agente | `zoshyt test` |
| un informe que otra herramienta pueda leer | el informe de tu ejecutor, como [JUnit XML de pytest](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

Una tarjeta guarda solo la última ejecución de un comando. Para comparar varias ejecuciones, guarda informes. Puedes combinar estas formas: un monitor de archivos para tu propia edición, tarjetas para el agente.

## Preguntas

### ¿zoshyt test cambia cómo se ejecutan mis pruebas?

La salida y el código de salida no cambian. Registra el resultado. Admite un comando, no una línea para la shell.

### ¿Necesito tener el panel abierto?

No. `zoshyt test` funciona con el panel cerrado, y la tarjeta está ahí cuando lo abres. Si falta una tarjeta, busca un aviso en la salida del comando.

### ¿Esto envía mi código a algún sitio?

Las tarjetas de pruebas no usan IA y no se envían a ningún sitio. El panel pregunta a GitHub cuál es el número de la versión más reciente, algo que puedes desactivar con `ZOSHYT_NO_UPDATE_CHECK=1`.
