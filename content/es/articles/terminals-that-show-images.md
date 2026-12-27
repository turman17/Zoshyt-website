---
title: "Terminales con imágenes: Kitty, Sixel, iTerm2"
description: "Qué terminales dibujan imágenes y con qué protocolo: Kitty graphics, Sixel o las imágenes en línea de iTerm2."
h1: "Terminales que pueden mostrar imágenes"
updated: 2026-12-27
---

Las terminales muestran imágenes mediante tres protocolos principales: Kitty graphics, Sixel y las imágenes en línea de iTerm2. Ghostty y kitty usan el protocolo de Kitty, iTerm2 y WezTerm admiten varios, y Windows Terminal admite Sixel. Un programa debe hablar un protocolo que tu terminal entienda.

## Los tres protocolos

**Kitty graphics** viene de la terminal kitty. Un programa envía píxeles con códigos de escape especiales. La [página del protocolo](https://sw.kovidgoyal.net/kitty/graphics-protocol/) también enumera otras terminales que lo implementan.

**Sixel** es un formato más antiguo que codifica una imagen como caracteres de texto. Herramientas como [chafa](https://github.com/hpjansson/chafa) pueden producir gráficos de terminal, incluidos los de este tipo.

**Las imágenes en línea de iTerm2** son el [código de escape](https://iterm2.com/documentation-images.html) propio de iTerm2. Su script `imgcat` muestra imágenes.

Los protocolos no son intercambiables. Una herramienta que solo escribe Kitty graphics no dibuja nada útil en una terminal que solo conoce Sixel.

![Un programa envía Kitty graphics a una terminal que entiende Kitty, y aparece un gráfico. Otro envía Sixel a una terminal del mismo tipo, y no hay imagen.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "La imagen aparece solo si el programa y la terminal usan el mismo protocolo.")

## Qué terminal tiene cuál

| Terminal | Kitty graphics | Sixel | Imágenes de iTerm2 |
|---|---|---|---|
| kitty | sí | no | |
| Ghostty | sí | no | |
| WezTerm | sí | sí, experimental | sí |
| iTerm2 | sí | sí | sí |
| Konsole | sí | sí | |
| Warp | sí | no | sí |
| foot | | sí | |
| Windows Terminal (1.22 y posteriores) | | sí | |
| xterm | | sí | |
| Terminal de VS Code | | sí, con un ajuste | |

Una celda vacía significa que no lo hemos confirmado, no que falte.

Fuentes: la compatibilidad con Kitty graphics viene de la [página del protocolo de kitty](https://sw.kovidgoyal.net/kitty/graphics-protocol/). El estado de Sixel viene de [Are We Sixel Yet?](https://www.arewesixelyet.com/). La [lista de funciones](https://wezterm.org/features.html) de WezTerm nombra los tres protocolos. La compatibilidad de Windows Terminal con Sixel se [anunció con la versión 1.22](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

Para VS Code, Are We Sixel Yet? dice que debes activar `terminal.integrated.enableImages`. También indica que Terminal.app de Apple y GNOME Terminal no admiten Sixel.

## Comprueba tu terminal

La prueba más rápida es abrir un visor sobre cualquier archivo PNG.

```sh
kitten icat photo.png        # en kitty
wezterm imgcat photo.png     # en WezTerm
timg photo.png               # elige el método solo
viu photo.png                # elige el método solo
```

[timg](https://github.com/hzeller/timg) y [viu](https://github.com/atanunq/viu) recurren a caracteres de bloque cuando no hay ningún protocolo disponible. Así que una imagen tosca y a bloques significa que la herramienta no encontró ninguno.

## Multiplexores y SSH

Por SSH, las imágenes viajan como códigos de escape, así que las dibuja tu terminal local. La máquina remota solo necesita el programa que las escribe.

tmux se sitúa entre el programa y la terminal. La documentación de kitty advierte que el protocolo puede no funcionar dentro de tmux o screen si el multiplexor no lo admite, y `kitten icat` tiene un modo de paso directo. Según Are We Sixel Yet?, tmux admite Sixel si se compila con `--enable-sixel`. Zellij admite Sixel desde la versión 0.31.0, según la misma fuente.

![Dos filas, cada una con un programa, tmux y una terminal. En la primera, tmux deja pasar la imagen y aparece un gráfico. En la segunda no, y la terminal queda vacía.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux tiene que dejar pasar la imagen. Si no lo hace, tu terminal nunca la recibe.")

Si las imágenes desaparecen dentro de un multiplexor, prueba una vez fuera de él.

## Qué significa esto para los agentes de código

Claude Code añadió miniaturas de imágenes en el modo de pantalla completa en Ghostty, kitty e iTerm2, según su [changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md). Los límites están en [ver imágenes en Claude Code](/guides/images-in-claude-code/).

[Zoshyt](/docs/install/), un panel lateral para agentes, necesita el protocolo de Kitty graphics para dibujar gráficos. Para él nombramos Ghostty, kitty y WezTerm. Otras terminales de la columna de Kitty pueden funcionar, pero no lo hemos confirmado. Sin el protocolo, un gráfico es una sola línea, y `z` o un clic lo abre en Vista Previa en macOS, o en tu visor de imágenes en Linux. Zoshyt funciona en macOS y Linux; en Linux las imágenes se comprobaron en kitty.

## Cómo elegir una terminal

- Quieres el protocolo de Kitty: kitty, Ghostty, WezTerm, iTerm2, Konsole o Warp.
- Necesitas Sixel para herramientas antiguas: WezTerm, iTerm2, Konsole, foot, xterm o Windows Terminal.
- Trabajas sobre todo por SSH en tmux: prueba tu configuración exacta antes de depender de ella.

Las imágenes son una razón entre muchas para elegir terminal. Si te gusta la que tienes, puede bastar un visor con alternativa en texto.

## Preguntas

### ¿Por qué mi terminal muestra caracteres raros en lugar de una imagen?

Puede que el programa haya enviado un protocolo que tu terminal no entiende. Usa un visor que recurra a caracteres de bloque, o una terminal de la tabla.

### ¿Es mejor Sixel o Kitty?

Depende de tus herramientas. Mira qué protocolo escribe el programa y elige una terminal que lo lea. WezTerm, iTerm2 y Konsole leen los dos.

### ¿Pueden funcionar las imágenes en la terminal de VS Code?

Sixel sí, después de activar el ajuste citado arriba. Una herramienta que necesite el protocolo de Kitty puede no dibujar ahí.
