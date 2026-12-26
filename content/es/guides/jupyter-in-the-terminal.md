---
title: "Jupyter en la terminal: herramientas para .ipynb"
description: "Ejecuta notebooks de Jupyter en una terminal con euporie, netbook o Zoshyt, o solo léelos. Cómo elegir."
h1: "Notebooks de Jupyter en la terminal"
updated: 2026-12-26
---

Puedes usar Jupyter en la terminal sin navegador. Usa euporie o netbook para editar notebooks a mano. Usa Zoshyt cuando un agente de código escribe y ejecuta celdas mientras tú miras. Usa nbconvert para convertir un notebook en un script o en Markdown. Los gráficos necesitan una terminal que pueda dibujar imágenes.

## La comparación rápida

| Herramienta | Ideal para | Editar en la aplicación |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | un espacio de trabajo completo en terminal para Jupyter | sí |
| [netbook](https://github.com/lyovushka/netbook) | la sensación de un notebook clásico | sí |
| [Zoshyt](https://github.com/turman17/zoshyt) | compartir un kernel con un agente de código | no |
| [nbtui](https://github.com/chentoast/nbtui) | leer notebooks guardados; archivado, último cambio en 2021 | no |
| [nbconvert](https://github.com/jupyter/nbconvert) | convertir un notebook | no |

## euporie

euporie se describe como un entorno de computación interactiva para Jupyter basado en terminal. Tiene una aplicación de notebook, una consola, una herramienta de vista previa y un hub. Su [README](https://github.com/joouha/euporie) lo propone para servidores SSH y contenedores.

Elígelo si escribes y editas las celdas tú mismo y quieres más que una vista de notebook, por ejemplo una consola.

## netbook

netbook quiere funcionar como el Jupyter Notebook clásico. Su [README](https://github.com/lyovushka/netbook) indica soporte de imágenes en kitty, iTerm2, WezTerm, Ghostty y otras. También ofrece una forma de probarlo sin instalar:

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

Elígelo si conoces las teclas del notebook clásico y quieres lo mismo en una terminal.

## Zoshyt

Zoshyt está pensado para otra tarea. Lo dejas abierto en un panel, y tu agente cambia el notebook con comandos de shell:

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![A notebook cell in the Zoshyt pane: Python code that makes a table with pandas, and the table with seven rows below it.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "A cell and its output in the pane, from the data analysis example.")

Tú y el agente compartís un kernel de Python. Puedes ejecutar una celda con `r`, pero no puedes editar celdas dentro del panel. Solo ejecuta kernels de Python, en macOS y Linux. Dibuja gráficos en terminales con el protocolo de Kitty graphics. No tiene widgets ni salida HTML o LaTeX.

![The agent and the Zoshyt pane both point to one kernel, and the kernel points to the file notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "The agent and you use the same kernel, so you see the same variables. Outputs are saved in the notebook file.")

Elígelo si quieres ver lo que hace un agente en un notebook. En [el notebook en vivo](/docs/notebook/) están todas las teclas.

## Solo leer un notebook

Para una mirada rápida, quizá no necesites ninguna aplicación. [nbconvert](https://github.com/jupyter/nbconvert) convierte un notebook en Markdown o en un script:

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui es un visor que dibuja gráficos en kitty. Su repositorio está archivado y su último cambio fue en 2021, así que no esperes correcciones.

## Jupyter por SSH

Si tu código está en un servidor, una herramienta de terminal te ahorra el reenvío de puertos que necesita un navegador. Instala la herramienta en el servidor, junto a tu entorno de Python. Las imágenes viajan como gráficos de terminal, así que es tu terminal local la que debe admitirlos.

![A server holds the notebook and the kernel. Data goes over SSH to a terminal, which shows a plot.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "The notebook and its kernel stay on the server. Your own terminal draws the plot.")

Dentro de tmux, el soporte de imágenes depende de la herramienta y de tu configuración de tmux. El README de netbook indica que tmux funciona con configuración.

## Git y los archivos de notebook

Un flujo de trabajo en terminal suele ir con git. Un archivo `.ipynb` es JSON y puede contener salidas como gráficos, así que sus diffs se hacen largos. Mira lo que incluyes en el commit. Si quieres una versión legible para revisión, convierte el notebook en un script con nbconvert y compara eso. Revisa que las salidas no contengan claves ni datos privados antes de hacer push, porque se guardan en el archivo.

## Antes de elegir

- ¿Necesitas editar celdas a mano? Elige euporie o netbook.
- ¿Edita un agente? Elige Zoshyt.
- ¿Necesitas R o Julia? Zoshyt solo ejecuta Python, así que usa otra herramienta.
- ¿Necesitas widgets interactivos? Quédate en JupyterLab en el navegador.

Una advertencia sobre archivos compartidos: JupyterLab no conoce el bloqueo de archivos de Zoshyt. Con el mismo notebook abierto en ambos, cualquiera puede sobrescribir los cambios del otro.

## Preguntas

### ¿Puedo usar un archivo .ipynb existente?

Sí. Estas herramientas leen archivos de notebook estándar. Zoshyt mantiene el archivo como un `.ipynb` normal, así que puedes abrirlo después en Jupyter.

### ¿Funcionan los gráficos en cualquier terminal?

No. Necesitas una terminal que dibuje imágenes. Para Zoshyt eso significa el protocolo de Kitty graphics. Sin él, un gráfico es un marcador de una línea. Mira [qué terminales muestran imágenes](/articles/terminals-that-show-images/).

### ¿Sigo necesitando Jupyter instalado?

Para Zoshyt necesitas `ipykernel` en tu proyecto, no la aplicación web JupyterLab:

```sh
uv add --dev ipykernel
```
