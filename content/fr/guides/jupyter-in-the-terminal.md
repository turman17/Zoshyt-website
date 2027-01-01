---
title: "Jupyter dans le terminal : outils pour les .ipynb"
description: "Exécutez des notebooks Jupyter dans un terminal avec euporie, netbook ou Zoshyt, ou lisez-les simplement. Comment choisir."
h1: "Les notebooks Jupyter dans le terminal"
updated: 2027-01-02
---

On peut utiliser Jupyter dans le terminal, sans navigateur. Utilisez euporie ou netbook pour modifier des notebooks à la main. Utilisez Zoshyt quand un agent de code écrit et exécute des cellules pendant que vous regardez. Utilisez nbconvert pour transformer un notebook en script ou en Markdown. Les graphiques demandent un terminal capable de dessiner des images.

## La comparaison rapide

| Outil | Idéal pour | Édition dans l'application |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | un espace de travail Jupyter complet dans le terminal | oui |
| [netbook](https://github.com/lyovushka/netbook) | retrouver le notebook classique | oui |
| [Zoshyt](https://github.com/turman17/zoshyt) | partager un kernel avec un agent de code | non |
| [nbtui](https://github.com/chentoast/nbtui) | lire des notebooks enregistrés ; archivé, modifié en 2021 pour la dernière fois | non |
| [nbconvert](https://github.com/jupyter/nbconvert) | convertir un notebook | non |

## euporie

euporie se présente comme un environnement de calcul interactif pour Jupyter, dans le terminal. Il a une application de notebook, une console, un outil d'aperçu et un hub. Son [README](https://github.com/joouha/euporie) le recommande pour les serveurs SSH et les conteneurs.

Choisissez-le si vous écrivez et modifiez les cellules vous-même et voulez plus qu'une vue notebook, par exemple une console.

## netbook

netbook cherche à fonctionner comme le Jupyter Notebook classique. Son [README](https://github.com/lyovushka/netbook) annonce la prise en charge des images dans kitty, iTerm2, WezTerm, Ghostty et d'autres. Il indique aussi comment l'essayer sans installation :

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

Choisissez-le si vous connaissez les touches du notebook classique et voulez la même chose dans un terminal.

## Zoshyt

Zoshyt est conçu pour un autre usage. Vous le gardez ouvert dans un volet, et votre agent modifie le notebook avec des commandes shell :

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![Une cellule de notebook dans le volet Zoshyt : du code Python qui crée un tableau avec pandas et, en dessous, le tableau de sept lignes.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "Une cellule et sa sortie dans le volet, tirées de l’exemple d’analyse de données.")

Vous et l'agent partagez un kernel Python. Vous pouvez exécuter une cellule avec `r`, `e` l'ouvre dans votre propre éditeur, et `b` ajoute une cellule de code en dessous. Vous ne pouvez pas taper dans le volet lui-même, ni y supprimer ou déplacer des cellules. Il n'exécute que des kernels Python, sous macOS et Linux. Il dessine les graphiques dans les terminaux avec le protocole Kitty graphics. Il n'a ni widgets, ni sortie HTML ou LaTeX.

![L’agent et le volet Zoshyt pointent vers un même kernel, et le kernel pointe vers le fichier notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "L’agent et vous utilisez le même kernel, vous voyez donc les mêmes variables. Les sorties sont enregistrées dans le fichier du notebook.")

Choisissez-le si vous voulez voir ce qu'un agent fait dans un notebook. Toutes les touches sont dans [le notebook en direct](/docs/notebook/).

## Seulement lire un notebook

Pour un coup d'œil rapide, vous n'avez peut-être besoin d'aucune application. [nbconvert](https://github.com/jupyter/nbconvert) transforme un notebook en Markdown ou en script :

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui est une visionneuse qui dessine les graphiques dans kitty. Son dépôt est archivé et sa dernière modification date de 2021, n'attendez donc pas de corrections.

## Jupyter via SSH

Si votre code est sur un serveur, un outil en terminal vous évite la redirection de port qu'exige un navigateur. Installez l'outil sur le serveur, à côté de votre environnement Python. Les images voyagent sous forme de graphismes de terminal, c'est donc votre terminal local qui doit les prendre en charge.

![Un serveur héberge le notebook et le kernel. Les données passent par SSH jusqu’à un terminal, qui affiche un graphique.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "Le notebook et son kernel restent sur le serveur. C’est votre propre terminal qui dessine le graphique.")

Dans tmux, l'affichage des images dépend de l'outil et de vos réglages tmux. Le README de netbook indique que tmux fonctionne avec une configuration.

## Git et les fichiers notebook

Le travail en terminal va souvent avec git. Un fichier `.ipynb` est du JSON et peut contenir des sorties comme des graphiques, si bien que ses diffs deviennent longs. Regardez ce que vous mettez dans le commit. Si vous voulez une version lisible pour la relecture, convertissez le notebook en script avec nbconvert et comparez cela. Vérifiez avant de pousser que les sorties ne contiennent ni clés ni données privées, car elles sont enregistrées dans le fichier.

## Avant de choisir

- Écrivez-vous surtout les cellules à la main ? Choisissez euporie ou netbook.
- Un agent fait-il l'essentiel de l'écriture ? Choisissez Zoshyt.
- Avez-vous besoin de R ou Julia ? Zoshyt n'exécute que Python, prenez un autre outil.
- Avez-vous besoin de widgets interactifs ? Restez dans JupyterLab, dans le navigateur.

Un avertissement sur les fichiers partagés : JupyterLab ne connaît pas le verrou de fichier de Zoshyt. Avec le même notebook ouvert dans les deux, chacun peut écraser les modifications de l'autre.

## Questions

### Puis-je utiliser un fichier .ipynb existant ?

Oui. Ces outils lisent des fichiers notebook standard. Zoshyt conserve le fichier en `.ipynb` normal, vous pourrez l'ouvrir plus tard dans Jupyter.

### Les graphiques fonctionnent-ils dans tous les terminaux ?

Non. Il faut un terminal qui dessine des images. Pour Zoshyt, cela veut dire le protocole Kitty graphics. Sans lui, un graphique tient sur une ligne, et `z` ou un clic l'ouvre dans Aperçu, ou sous Linux dans votre visionneuse d'images. Voir [quels terminaux affichent des images](/articles/terminals-that-show-images/).

### Faut-il quand même installer Jupyter ?

Pour Zoshyt, il faut `ipykernel` dans votre projet, pas l'application web JupyterLab :

```sh
uv add --dev ipykernel
```
