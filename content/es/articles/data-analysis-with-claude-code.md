---
title: "Análisis de datos con Claude Code: un ejemplo práctico"
description: "Analiza datos con Claude Code en un notebook en vivo: un pequeño ejemplo con una tabla, una correlación y un gráfico."
h1: "Análisis de datos con Claude Code"
updated: 2026-12-26
---

Para analizar datos con Claude Code, dale al agente un notebook compartido. Él añade celdas, las ejecuta y conserva las variables, mientras tú revisas las tablas y los gráficos según aparecen. Este ejemplo usa datos de ventas inventados y Zoshyt, pero los mismos hábitos sirven con cualquier herramienta de notebooks.

## Por qué un notebook

Un script se ejecuta desde el principio cada vez, y su gráfico es un archivo que tienes que abrir. Un notebook mantiene en memoria los datos cargados y pone cada resultado debajo del código que lo generó. Puedes comprobar un paso antes de que el siguiente se apoye en él.

## Preparación

Necesitas macOS o Linux, una terminal con el protocolo de Kitty graphics y [Zoshyt](/docs/install/).

```sh
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Ejecuta el segundo comando en un panel junto a Claude Code. Después añade el [texto del notebook](/docs/tell-your-agent/) a las instrucciones de tu proyecto, con `shop.ipynb` como nombre de archivo.

## El ejemplo

Los datos son inventados: una semana de temperaturas y ventas de bebidas frías en una cafetería imaginaria. Podrías pedir: «Crea estos datos y dime si las bebidas frías siguen a la temperatura».

### Celda 1: los datos

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales.to_csv("sales.csv", index=False)
sales
EOF
```

El comando imprime el número de la celda y la tabla. En el panel ves la misma tabla.

### Celda 2: un número

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

La correlación es 0.998, porque los datos se inventaron para que quedaran ordenados. Las ventas reales tienen más ruido.

![Two notebook cells in the Zoshyt pane: a table with seven days, temperatures and iced drink sales, and the number 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Cells 1 and 2 in the pane. After `c`, the `--about` texts stand in place of the code.")

### Celda 3: un gráfico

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

Esto imprimió `8.8 more iced drinks per degree`, y el gráfico aparece en el panel. Pulsa `z` para verlo en grande. El agente también puede abrir la imagen:

![A notebook cell with a scatter plot of iced drinks against temperature. A straight line runs close to all seven points, from 34 drinks at 12 °C to 160 at 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "Cell 3 in the pane: the seven days, the fitted line and the printed result.")

```sh
zoshyt show shop.ipynb 3
```

Imprime el código, la salida y la ruta de un archivo PNG. Claude puede así mirar el gráfico en lugar de adivinar qué muestra.

## Revisa el trabajo

- Lee el código que hay detrás de un número sorprendente. Pulsa `c` para ver explicaciones en palabras sencillas, pero revisa el código, porque pueden estar mal.
- Selecciona una celda y di «¿por qué esta línea?». El agente ejecuta `zoshyt show shop.ipynb --selected` para leerla.
- Corrige una celda con `zoshyt edit` y vuelve a ejecutarla con `zoshyt run shop.ipynb 3`.
- Antes de fiarte de un resultado, ejecuta `zoshyt run shop.ipynb --all`. Arranca un kernel nuevo, así que las variables sobrantes no pueden ayudar.

Siete días de una sola cafetería demuestran poco. Además, una correlación no demuestra que el calor cause las ventas. Pregunta al agente qué otra cosa podría explicarlo.

## Privacidad

El notebook se ejecuta en tu ordenador. Claude Code es un servicio de IA, así que lo que lee el agente, incluida la salida de las celdas, va al proveedor que uses. Las explicaciones con `c` envían solo código, nunca salidas. Arranca con `--no-ai` para desactivarlas. No des a un agente datos que no puedas compartir.

## Otras formas

Claude Code también puede escribir scripts y guardar los gráficos como archivos; en ese caso, consulta [imágenes en Claude Code](/guides/images-in-claude-code/). Si editas las celdas a mano, [euporie o netbook](/guides/jupyter-in-the-terminal/) pueden encajar mejor. JupyterLab en el navegador es la herramienta adecuada para widgets interactivos.

## Preguntas

### ¿Puede Claude leer mi archivo CSV?

Puede leer archivos de tu proyecto con sus herramientas, y el código de una celda puede cargarlos con pandas. En ambos casos el contenido puede enviarse al proveedor del modelo.

### ¿Funciona después el notebook en Jupyter?

Sí, es un `.ipynb` estándar. No lo tengas abierto en JupyterLab y en Zoshyt a la vez, porque cualquiera de los dos puede sobrescribir al otro.

### ¿Zoshyt necesita una suscripción a Claude?

No. Solo las explicaciones necesitan el comando `claude`. El notebook y el panel de vigilancia funcionan sin él.
