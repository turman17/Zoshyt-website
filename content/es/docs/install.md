---
title: "Instalar Zoshyt en macOS o Linux (Homebrew o uv)"
description: "Instala Zoshyt con Homebrew o uv, abre un panel junto a tu agente de código y actualízalo o elimínalo con un comando."
h1: "Instalar Zoshyt"
updated: 2026-12-27
---

Instala Zoshyt en macOS o Linux con Homebrew o uv. Después ejecuta `zoshyt watch` en tu proyecto, en un panel junto a tu agente. Necesitas una terminal con el protocolo de Kitty graphics para ver gráficos, e `ipykernel` en tu proyecto si quieres ejecutar notebooks.

## Qué necesitas

- macOS o Linux. No hay versión para Windows. En Linux se comprobó en Debian 12, con las imágenes en kitty. Los informes son bienvenidos.
- Una terminal con el [protocolo de Kitty graphics](https://sw.kovidgoyal.net/kitty/graphics-protocol/) para ver gráficos, como Ghostty, kitty o WezTerm. En otras terminales, como la Terminal de macOS, un gráfico es una sola línea, y `z` o un clic lo abre en Vista Previa, o en Linux en tu visor de imágenes. Por SSH solo está la línea.
- Para los notebooks, Python con `ipykernel` en tu proyecto.

## Instalar con Homebrew

```sh
brew trust turman17/tap        # una vez; las versiones recientes de Homebrew preguntan antes de usar un tap de terceros
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) funciona en macOS y Linux.

## Instalar con uv

[uv](https://docs.astral.sh/uv/) también descarga Python si no lo tienes.

```sh
uv tool install zoshyt
```

Para probarlo sin instalar nada, ejecuta `uvx zoshyt watch` en tu proyecto. Tu agente solo podrá usarlo cuando esté instalado.

Desde un clon del repositorio, ejecuta `uv tool install .` en su lugar.

## Añadir el kernel del notebook

Las celdas se ejecutan en el `.venv` más cercano, en la carpeta del notebook o por encima. Añade `ipykernel` a ese entorno con uno de estos comandos:

```sh
uv add --dev ipykernel
# o
uv pip install ipykernel
```

Sin un `.venv`, Zoshyt usa el kernel de Jupyter indicado en el notebook. Puedes saltarte este paso si solo usas `zoshyt watch`.

## Abre tu primer panel

Divide tu terminal. En el panel nuevo, ve a tu proyecto y ejecuta uno de estos:

```sh
zoshyt watch               # lo que el agente crea en este proyecto
zoshyt open notes.ipynb    # o un notebook; el archivo aún no tiene que existir
```

Para probarlo sin agente, ejecuta esto en otro panel:

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

Después [habla a tu agente](/docs/tell-your-agent/) del panel, una vez por proyecto.

## Usarlo en Herdr

[Herdr](https://herdr.dev) puede abrir el panel por ti. Con Zoshyt instalado, añade el plugin:

```sh
herdr plugin install turman17/zoshyt
```

Asigna una tecla en la configuración de Herdr:

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

La tecla abre `zoshyt watch` a la derecha del panel activo, en la carpeta de ese panel. Pulsa `q` para cerrarlo.

## Actualizar y eliminar

| | Homebrew | uv |
|---|---|---|
| Actualizar | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Eliminar | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

Cuando se abre un panel, pregunta en segundo plano a GitHub cuál es el número de la última versión. Si la tuya es más antigua, muestra una línea. La petición no dice nada sobre ti ni sobre tu proyecto, pero GitHub ve tu dirección IP, como en cualquier petición. Para desactivarlo, define `ZOSHYT_NO_UPDATE_CHECK=1`.

## Siguientes pasos

- [Vigilar un proyecto](/docs/watch/)
- [Usar el notebook en vivo](/docs/notebook/)
