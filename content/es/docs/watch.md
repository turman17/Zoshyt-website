---
title: "zoshyt watch: lo que hace tu agente, en vivo"
description: "zoshyt watch muestra imágenes nuevas, diagramas, notas Markdown y resultados de pruebas en un panel de la terminal."
h1: "Vigilar un proyecto"
updated: 2027-01-02
---

`zoshyt watch` es un panel de terminal que muestra lo que tu agente de código crea en un proyecto. Ahí aparecen imágenes, diagramas, documentos, notas cortas y resultados de pruebas, con lo más reciente abajo. Lo dejas abierto junto al agente y no necesitas abrir los archivos uno a uno.

```sh
zoshyt watch             # la carpeta actual
zoshyt watch ~/my-app    # otra carpeta
```

## Qué aparece solo

Las imágenes (PNG, JPEG, GIF, WebP, SVG), los archivos Markdown y los archivos Mermaid (`.mmd`, `.mermaid`) aparecen cuando se crean o cambian mientras el panel está abierto. Estos no:

- archivos y carpetas que git ignora, y los ocultos
- archivos de submódulos y de otros repositorios dentro del proyecto
- más de 10 archivos a la vez, como tras cambiar de rama. Forman una sola línea, por ejemplo `34 files changed`.

## Publicar un archivo o una nota

`zoshyt post` muestra cualquier imagen, diagrama o archivo Markdown, también uno que git ignore. Funciona también con el panel cerrado.

```sh
zoshyt post build/plot.png
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
```

Los archivos de fuera del proyecto solo se muestran si los publicaste en este ordenador.

Una fórmula sola en una línea, entre `$$` o `$`, se dibuja. Dentro de una frase se convierte en texto legible como `x²`, o se queda tal como está escrita.

## Diagramas

Un bloque de código `mermaid` en una nota o en un archivo Markdown se dibuja como imagen con los colores de tu terminal. Estos tipos están comprobados: diagrama de flujo, de secuencia, de clases, de estados, ER, Gantt y mapa mental. Otros pueden funcionar.

Un diagrama roto o demasiado grande se queda como código, con una línea que dice por qué. En Linux, los diagramas también se quedan como código si no hay una fuente común como DejaVu Sans, Liberation Sans o Noto Sans. En una terminal sin imágenes, todos los diagramas se quedan como código.

## Resultados de pruebas

Pon `zoshyt test` delante de un comando y su resultado se convierte en una tarjeta:

```sh
zoshyt test pytest -q
```

El comando se ejecuta como siempre, con la misma salida y el mismo código de salida. La tarjeta dice `✓ passed` o `✗ failed`, o `interrupted` tras `Ctrl+C`. La siguiente ejecución del mismo comando en la misma carpeta sustituye la tarjeta.

Para `&&` o una tubería, envuelve la línea:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

Hay más en la guía sobre [resultados de pruebas junto a tu agente](/guides/test-results-beside-your-agent/).

## Teclas y ratón

| Tecla | Acción |
|---|---|
| `↓` / `↑` | tarjeta siguiente o anterior; una tarjeta más alta que el panel se recorre primero |
| `j` / `k` | tarjeta siguiente o anterior, siempre al instante |
| `PgUp` `PgDn` | desplazar |
| `g` / `G` | principio o final |
| `z` | abrir una imagen, tabla o texto largo en todo el panel |
| `p` | en una imagen ampliada: fijarla, para compararla con otra |
| `space` | en una imagen ampliada: alternar entre la imagen fijada y la actual |
| `q` o `Ctrl+C` | salir |

Un clic selecciona una tarjeta y la rueda desplaza. Como el panel usa el ratón, para seleccionar texto necesitas la tecla de omisión de tu terminal, a menudo `Shift`.

## Preguntar al agente sobre una tarjeta

Selecciona una tarjeta y di a tu agente «esta nota» o «este fallo». El agente puede ejecutar este comando para leerla:

```sh
zoshyt show --selected .
```

Añade esa regla a las instrucciones de tu proyecto; consulta [explícaselo a tu agente](/docs/tell-your-agent/).

## Qué se guarda y qué se envía

Las últimas 200 tarjetas se guardan en `.zoshyt/` dentro del proyecto. Git ignora esa carpeta sin cambiar tu `.gitignore`. La vigilancia no usa IA. Su único uso de la red es buscar una versión nueva, y puedes desactivarlo con `ZOSHYT_NO_UPDATE_CHECK=1`.

La salida de las pruebas se guarda tal cual, incluidas las contraseñas o claves que imprima el comando. Una salida ocupa hasta cerca de 1 MB y todas juntas hasta 50 MB.
