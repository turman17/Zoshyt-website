---
title: "Análisis de datos con Claude Code: un ejemplo práctico"
description: "Analiza datos con Claude Code en un notebook en vivo: un pequeño ejemplo con una tabla, una correlación y un gráfico."
h1: "Análisis de datos con Claude Code"
updated: 2027-01-02
---

Para analizar datos con Claude Code, dale al agente un notebook compartido. Él añade celdas, las ejecuta y conserva las variables, mientras tú revisas las tablas y los gráficos según aparecen. Este ejemplo usa datos de ventas inventados y Zoshyt, pero los mismos hábitos sirven con cualquier herramienta de notebooks.

## Por qué un notebook

Un script se ejecuta desde el principio cada vez, y su gráfico es un archivo que tienes que abrir. Un notebook mantiene en memoria los datos cargados y pone cada resultado debajo del código que lo generó. Puedes comprobar un paso antes de que el siguiente se apoye en él.

## Preparación

Necesitas macOS o Linux, una terminal con el protocolo de Kitty graphics y [Zoshyt](/docs/install/).

Empieza en una carpeta nueva y vacía:

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Ejecuta el último comando en un panel junto a Claude Code, en la misma carpeta. Después añade el [texto del notebook](/docs/tell-your-agent/) a las instrucciones de tu proyecto, con `shop.ipynb` como nombre de archivo.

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

![Dos celdas de notebook en el panel de Zoshyt: una tabla con siete días, temperaturas y ventas de bebidas frías, y el número 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Las celdas 1 y 2 en el panel. Tras pulsar `c`, los textos de `--about` ocupan el lugar del código.")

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

![Una celda de notebook con un gráfico de dispersión de las bebidas frías frente a la temperatura. Una línea recta pasa cerca de los siete puntos, de 34 bebidas a 12 °C a 160 a 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "La celda 3 en el panel: los siete días, la línea ajustada y el resultado impreso.")

```sh
zoshyt show shop.ipynb 3
```

Imprime el código, la salida y la ruta de un archivo PNG. Claude puede así mirar el gráfico en lugar de adivinar qué muestra.

## Revisa el trabajo

- Lee el código que hay detrás de un número sorprendente. Pulsa `c` para ver explicaciones en palabras sencillas, pero revisa el código, porque pueden estar mal.
- Selecciona una celda y di «¿por qué esta línea?». El agente ejecuta `zoshyt show shop.ipynb --selected` para leerla. Si abriste un gráfico con `z`, la salida marca ese gráfico.
- Compara dos versiones de un gráfico: abre la primera con `z`, fíjala con `p`, ejecuta la celda modificada y alterna entre ellas con `space`.
- Corrige una celda con `zoshyt edit` y vuelve a ejecutarla con `zoshyt run shop.ipynb 3`.
- Antes de fiarte de un resultado, ejecuta `zoshyt run shop.ipynb --all`. Arranca un kernel nuevo, así que las variables sobrantes no pueden ayudar. Si una celda falla, los resultados posteriores se marcan con `Earlier output`.

Siete días de una sola cafetería demuestran poco. Además, una correlación no demuestra que el calor cause las ventas. Pregunta al agente qué otra cosa podría explicarlo.

## Privacidad

El notebook se ejecuta en tu ordenador. Claude Code es un servicio de IA, así que lo que lee el agente, incluida la salida de las celdas, va al proveedor que uses. Las explicaciones, que se activan con `c`, envían el código de las celdas, nunca las salidas, y solo después de que pulses `y` para permitirlo. Arranca con `--no-ai` para desactivarlas. No des a un agente datos que no puedas compartir.

## Otras formas

Claude Code también puede escribir scripts y guardar los gráficos como archivos; en ese caso, consulta [imágenes en Claude Code](/guides/images-in-claude-code/). Si escribes las celdas sobre todo a mano, [euporie o netbook](/guides/jupyter-in-the-terminal/) pueden encajar mejor. JupyterLab en el navegador es la herramienta adecuada para widgets interactivos.

## Preguntas

### ¿Puede Claude leer mi archivo CSV?

Puede leer archivos de tu proyecto con sus herramientas, y el código de una celda puede cargarlos con pandas. En ambos casos el contenido puede enviarse al proveedor del modelo.

### ¿Funciona después el notebook en Jupyter?

Sí, es un `.ipynb` estándar. No lo tengas abierto en JupyterLab y en Zoshyt a la vez, porque cualquiera de los dos puede sobrescribir al otro.

### ¿Zoshyt necesita una suscripción a Claude?

No. Solo las explicaciones necesitan el comando `claude`. El notebook y el panel de vigilancia funcionan sin él.
