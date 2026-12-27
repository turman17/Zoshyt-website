---
title: "zoshyt open: un notebook de Jupyter en la terminal"
description: "Abre un .ipynb en la terminal. Tú y tu agente de código compartís un kernel de Python, con gráficos, teclas y comandos."
h1: "El notebook en vivo"
updated: 2026-12-27
---

`zoshyt open notes.ipynb` muestra un notebook de Jupyter en vivo en tu terminal. Tu agente de código añade y ejecuta celdas con comandos de shell, y tú las ves aparecer. Los dos compartís un kernel de Python, así que las variables se conservan entre celdas. El archivo sigue siendo un `.ipynb` estándar.

```sh
zoshyt open notes.ipynb    # el archivo aún no tiene que existir
```

## Antes de empezar

Añade `ipykernel` al entorno de tu proyecto:

```sh
uv add --dev ipykernel
```

Las celdas se ejecutan en el `.venv` más cercano, en la carpeta del notebook o por encima. Si no hay ninguno, Zoshyt usa el kernel de Jupyter indicado en el notebook. Solo funcionan los kernels de Python. Los gráficos necesitan una terminal con el protocolo de Kitty graphics. En otras terminales, como la Terminal de macOS, un gráfico es una sola línea, y `z` o un clic lo abre en Vista Previa, o en Linux en tu visor de imágenes. Consulta la [instalación](/docs/install/).

## Añadir y ejecutar celdas

Las celdas se numeran desde 1. El código se lee de stdin.

```sh
zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
print("hello")
EOF
```

| Comando | Acción |
|---|---|
| `zoshyt add FILE [--run] [--about TEXT]` | añade una celda de código e imprime su número |
| `zoshyt add FILE --markdown` | añade una celda de texto |
| `zoshyt edit FILE N [--about TEXT]` | sustituye el código de una celda y borra su salida |
| `zoshyt run FILE N` | ejecuta una celda, guarda su salida e imprime el texto |
| `zoshyt run FILE --all` | ejecuta todas las celdas en un kernel nuevo, hasta el primer fallo |
| `zoshyt show FILE [N]` | imprime el código y la salida, y guarda los gráficos como archivos PNG |
| `zoshyt show FILE --selected` | lo mismo para la celda seleccionada en tu panel |
| `zoshyt stop FILE` | termina el kernel |

Una celda que falla hace que el comando termine con estado 1; una interrumpida, con 130.

## Teclas

| Tecla | Acción |
|---|---|
| `↓` / `↑` | celda siguiente o anterior; una celda más alta que el panel se recorre primero |
| `j` / `k` | celda siguiente o anterior, siempre al instante |
| `PgUp` `PgDn` | desplazar |
| `g` / `G` | principio o final |
| `r` | ejecutar la celda seleccionada |
| `e` | editar la celda seleccionada en tu propio editor |
| `i` | cancelar la primera ejecución puesta en cola con `r`; si la cola está vacía, interrumpir la celda en ejecución |
| `enter` | mostrar la explicación de la celda seleccionada, o de nuevo su código |
| `c` | mostrar explicaciones en lugar de todo el código, y volver |
| `z` | abrir un gráfico, diagrama, tabla larga o texto largo en todo el panel |
| `q` o `Ctrl+C` | salir; el kernel sigue activo |

La página muestra las primeras 20 filas de una tabla. Un texto largo muestra sus 10 primeras y 10 últimas líneas. Los tracebacks siempre aparecen completos.

Junto a una celda que ejecutas con `r` gira una marca. `*` aparece junto a las celdas que esperan, y `✓` o `✗` muestra cómo terminó la última.

## Editar una celda a mano

Pulsa `e` para abrir la celda seleccionada en tu propio editor de terminal. Zoshyt usa `$VISUAL`, luego `$EDITOR`, luego nano o vi. Guarda y cierra, y la celda tiene tu texto y ninguna salida antigua. Pulsa `r` para ejecutarla.

Tu agente puede seguir trabajando mientras el editor está abierto. Si la misma celda cambió entretanto, se queda la versión nueva, tu texto se guarda en un archivo y la línea de estado dice dónde.

Un editor con ventana propia debe esperar hasta que cierres el archivo, por ejemplo `EDITOR="code --wait"`. Si no, tu cambio no se guarda en el notebook.

## Explicaciones en palabras sencillas

Pulsa `c` para leer en pocas frases qué hace cada celda. Las escribe una IA, y detalles como las cantidades pueden estar mal, así que revisa el código antes de fiarte de una.

Para pedir explicaciones hace falta el comando `claude`, instalado y con la sesión iniciada. Usa Haiku, o el proveedor que hayas configurado para `claude`. Al pulsar `c` se envía a Anthropic o a ese proveedor el código de las celdas sin explicación. También se envía el código de las celdas nuevas o modificadas mientras el código siga oculto. El código se envía tal cual, incluidas las claves escritas en él, hasta los primeros 8.000 caracteres de cada celda. Las salidas nunca se envían. `zoshyt open FILE --no-ai` lo desactiva.

## Límites

- JupyterLab no conoce el bloqueo de archivos de Zoshyt. Si el mismo notebook está abierto en ambos, uno puede sobrescribir los cambios del otro.
- No puedes escribir en el propio panel, y no hay widgets ni salida HTML o LaTeX.
- Una ejecución a la vez. Una celda lanzada durante otra ejecución espera.
- El kernel vive hasta `zoshyt stop`, o hasta que su propio código lo termine.

Para comparar con otras herramientas, mira [Jupyter en la terminal](/guides/jupyter-in-the-terminal/).
