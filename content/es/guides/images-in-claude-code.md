---
title: "Cómo ver imágenes en la terminal con Claude Code"
description: "Claude Code muestra miniaturas en algunas terminales. En las demás, abre los gráficos en un panel lateral o con un visor."
h1: "Ver imágenes en Claude Code"
updated: 2026-12-27
---

Para ver imágenes en Claude Code, comprueba primero tu terminal. Las versiones recientes muestran miniaturas en el modo de pantalla completa en Ghostty, kitty e iTerm2. En otros casos, o para tener a la vista cada gráfico nuevo, usa un segundo panel con `zoshyt watch`, o imprime el archivo con un visor de imágenes de terminal.

## Qué hace Claude Code por sí solo

El [changelog de Claude Code](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) dice:

- la versión 2.1.353 añadió miniaturas de imágenes a la transcripción en pantalla completa en Ghostty y kitty, y puedes hacer clic en una para ampliarla
- la versión 2.1.354 las añadió en iTerm2 3.7.9 y posteriores, pero no en tmux
- ninguna funciona con proveedores de terceros

Ejecuta `/tui fullscreen` en el prompt para pasar al renderizado en pantalla completa. `CLAUDE_CODE_IMAGE_THUMBNAILS=0` desactiva las miniaturas en Ghostty y kitty ([variables de entorno](https://code.claude.com/docs/en/env-vars)).

Si eso cubre tu caso, no necesitas nada más. Puede que no si tu terminal no está en la lista, si usas tmux con iTerm2, o si quieres que las imágenes que escribe un script permanezcan en pantalla junto a la conversación.

![Tres ventanas de terminal: un gráfico pequeño dentro del chat, un gráfico impreso debajo del comando de un visor y un panel lateral con dos gráficos junto al chat.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Tres lugares para una imagen: dentro del chat, debajo del comando de un visor o en un panel junto al agente.")

## Opción 1: un comando visor

Un visor de imágenes de terminal imprime una imagen en el prompt de tu shell. Ejecútalo en otro panel, no dentro del chat del agente.

| Herramienta | Qué dice su documentación |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | muestra imágenes en kitty; puede pasarlas a través de tmux |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | muestra imágenes en WezTerm, también en iTerm2 |
| [`chafa`](https://github.com/hpjansson/chafa) | usa gráficos de terminal o arte con caracteres |
| [`timg`](https://github.com/hzeller/timg) | usa gráficos Sixel, Kitty o iTerm2; si no, bloques de caracteres |
| [`viu`](https://github.com/atanunq/viu) | usa Sixel, iTerm2 o Kitty; si no, caracteres de bloque |

```sh
wezterm imgcat plot.png
timg plot.png
```

Es la mejor opción para un vistazo rápido, o por SSH cuando no quieres otro programa vigilando tu proyecto.

## Opción 2: un panel que muestra solo las imágenes nuevas

[Zoshyt](/docs/install/) es un panel junto a tu agente. Muestra las imágenes que se crean o cambian en tu proyecto mientras está abierto: PNG, JPEG, GIF, WebP y SVG.

```sh
brew trust turman17/tap        # una vez
brew install turman17/tap/zoshyt
zoshyt watch                   # en tu proyecto, en un segundo panel
```

Pide a Claude que haga un gráfico y lo guarde como archivo. Aparece en el panel, con lo más reciente abajo. Pulsa `z` para abrirlo en todo el panel.

![Una tarjeta llamada plot.png en el panel de Zoshyt, con un gráfico de líneas que sube de 2 a 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "El gráfico del ejemplo de Python de más abajo, en el panel un momento después de que el script lo guardara.")

Algunas carpetas, como `build/`, suelen estar ignoradas por git, y Zoshyt no muestra sus archivos por sí solo. Publica un archivo así:

```sh
zoshyt post build/plot.png
```

Zoshyt dibuja imágenes en terminales con el protocolo de Kitty graphics, como Ghostty, kitty o WezTerm. En otras, `z` o un clic abre la imagen en Vista Previa, o en Linux en tu visor de imágenes. Funciona en macOS y Linux, no en Windows. En Linux las imágenes se comprobaron en kitty. Consulta [vigilar un proyecto](/docs/watch/).

## Opción 3: abrir el archivo fuera de la terminal

El visor de imágenes de tu sistema siempre funciona. En macOS:

```sh
open plot.png
```

En la mayoría de los escritorios Linux, usa `xdg-open plot.png`. Está bien para unas pocas imágenes. Se vuelve cansado cuando el agente guarda un gráfico nuevo cada pocos minutos.

## Gráficos desde Python

En un flujo de trabajo en terminal, es fácil no ver una ventana de gráfico, y un servidor no tiene pantalla donde mostrarla. Guarda la figura en un archivo y dile a Claude que haga lo mismo:

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

Para trabajo con datos, un [notebook en vivo en la terminal](/guides/jupyter-in-the-terminal/) muestra los gráficos debajo de la celda que los generó.

## Cuál elegir

| Quieres | Elige |
|---|---|
| imágenes que formen parte del chat, en una terminal compatible | las miniaturas de Claude Code |
| un vistazo a un archivo | un comando visor |
| cada gráfico y diagrama nuevo a la vista | un panel de vigilancia |
| una imagen a tamaño completo, sin configurar nada | el visor de tu sistema |

## Preguntas

### ¿Por qué veo solo un nombre de archivo o un marcador?

Puede que tu terminal o tu modo no dibujen imágenes. Repasa la lista de arriba, prueba el renderizado en pantalla completa y prueba un comando visor en una shell normal.

### ¿Funciona dentro de tmux?

Depende de la herramienta. Las miniaturas de Claude Code para iTerm2 están desactivadas en tmux. La documentación de kitty dice que su protocolo de imágenes puede no funcionar dentro de un multiplexor si este no lo admite.

### ¿Claude también puede ver las imágenes?

Claude lee los archivos de imagen con sus propias herramientas. Un visor o un panel de Zoshyt solo cambian lo que ves tú.
