---
title: "Diagramas Mermaid en la terminal: cómo verlos"
description: "Ver diagramas Mermaid sin navegador: texto con mermaid-ascii, PNG con mermaid-cli o un panel que se actualiza."
h1: "Diagramas Mermaid en la terminal"
updated: 2026-12-27
---

Para ver un diagrama Mermaid en la terminal, elige una de tres formas. Conviértelo en caracteres de texto con mermaid-ascii, genera un PNG con mermaid-cli y muéstralo, o deja abierto un panel `zoshyt watch` que dibuje cada diagrama nuevo. El texto no necesita gráficos; las imágenes necesitan una terminal que las admita.

## Un diagrama de ejemplo

Guarda esto como `flow.mmd`:

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![Un diagrama de flujo de izquierda a derecha: Order lleva a la pregunta Milk left?. Yes lleva a Make drink, no lleva a Buy milk y luego a Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "El ejemplo tal como lo dibuja Zoshyt, con los colores de una terminal oscura.")

## Forma 1: dibujarlo con caracteres

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) dibuja los diagramas con caracteres de cajas.

```sh
mermaid-ascii --file flow.mmd
```

No necesita soporte de imágenes, así que también funciona por SSH. No cubre todos los tipos de diagrama Mermaid, así que mira en su README el tuyo.

## Forma 2: generar un PNG y mostrarlo

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) es la herramienta de línea de comandos del proyecto Mermaid. Escribe archivos SVG, PNG o PDF.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

Después muestra el PNG con un visor como [timg](https://github.com/hzeller/timg) o [chafa](https://github.com/hpjansson/chafa):

```sh
timg flow.png
```

Así obtienes un archivo de imagen que también puedes poner en un documento o en un pull request. El coste son dos comandos después de cada cambio.

## Forma 3: un panel que dibuja los diagramas cuando cambian

[Zoshyt](/docs/install/) vigila tu proyecto. Dibuja los archivos `.mmd` y `.mermaid`, y los bloques de código `mermaid` de los archivos Markdown, cuando se crean o cambian mientras el panel está abierto.

```sh
zoshyt watch
```

Déjalo abierto junto a tu editor o agente. También puedes enviar un diagrama en una nota:

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![Una nota en el panel de Zoshyt con dos cajas, Order y Make drink, unidas por una flecha.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "La nota de este comando: el panel muestra el diagrama, no su código.")

Pulsa `z` para ver el texto con su diagrama en todo el panel. Un diagrama roto se queda como código, con una línea que dice por qué.

Los tipos comprobados son diagrama de flujo, de secuencia, de clases, de estados, ER, Gantt y mapa mental. Necesitas una terminal con el protocolo de Kitty graphics, como Ghostty, kitty o WezTerm. Sin imágenes, los diagramas se quedan como código, y `z` o un clic abre el dibujo en Vista Previa, o en Linux en tu visor de imágenes. En Linux necesitas además una fuente común como DejaVu Sans; allí las imágenes se comprobaron en kitty. No hay versión para Windows.

## Qué tamaño de diagrama funciona

Un panel de terminal es pequeño, así que haz diagramas pequeños. Un diagrama de flujo con pocas cajas se lee bien. Una secuencia ancha con muchos participantes puede encogerse hasta que las etiquetas cuesten de leer. Divide un diseño grande en dos o tres diagramas, uno por pregunta. Prueba `flowchart TD` para una disposición de arriba abajo cuando tu panel sea estrecho. Las etiquetas cortas también ayudan, porque el texto largo ensancha cada caja y reduce toda la imagen.

![El diagrama de flujo de ejemplo de arriba abajo en un panel estrecho, con etiquetas fáciles de leer.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "El mismo ejemplo con `flowchart TD`, en un panel de solo 26 caracteres de ancho.")

## Cuándo es mejor un navegador

A veces la terminal no es el sitio adecuado. GitHub [dibuja los bloques Mermaid](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) en archivos Markdown, issues y pull requests. Para un diagrama que compartes con un equipo, basta con un push. El [sitio web de Mermaid](https://mermaid.js.org) documenta la sintaxis.

## Compara las formas

| Forma | Necesita soporte de imágenes | Se actualiza sola | Salida |
|---|---|---|---|
| mermaid-ascii | no | no | texto |
| mermaid-cli y un visor | para una imagen nítida | no | SVG, PNG, PDF |
| zoshyt watch | sí | sí | imagen en el panel |
| GitHub | no, usa un navegador | al hacer push | página web |

## Diagramas de un agente de código

Los agentes como Claude Code suelen explicar un diseño con un bloque Mermaid. Para verlo dibujado, pide al agente que lo guarde como archivo `.mmd`, o que lo publique con `zoshyt post`. El [texto para tu agente](/docs/tell-your-agent/) pide diagramas en las notas cuando una imagen explica mejor que las palabras.

## Preguntas

### ¿Puedo ver Mermaid sin instalar Node?

Sí. mermaid-ascii se distribuye como binario, y Zoshyt se instala con Homebrew o uv. mermaid-cli se instala con npm.

### ¿Por qué mi diagrama se queda como código en Zoshyt?

Está roto o es demasiado grande, tu terminal no puede mostrar imágenes, o un sistema Linux no tiene una fuente común. En una terminal sin imágenes no hay ningún mensaje. En los demás casos, una línea dice por qué.

### ¿Funcionan los colores personalizados?

Zoshyt dibuja con los colores de tu terminal. Se respetan el tema o los colores que defina el propio diagrama.
