---
title: "zoshyt open : un notebook Jupyter dans le terminal"
description: "Ouvrez un .ipynb dans votre terminal. Vous et votre agent partagez un kernel Python, avec graphiques, touches et commandes."
h1: "Le notebook en direct"
updated: 2026-12-27
---

`zoshyt open notes.ipynb` affiche un notebook Jupyter en direct dans votre terminal. Votre agent de code ajoute et exécute des cellules avec des commandes shell, et vous les voyez apparaître. Vous partagez un même kernel Python, donc les variables sont conservées d'une cellule à l'autre. Le fichier reste un `.ipynb` standard.

```sh
zoshyt open notes.ipynb    # le fichier n'a pas besoin d'exister
```

## Avant de commencer

Ajoutez `ipykernel` à l'environnement de votre projet :

```sh
uv add --dev ipykernel
```

Les cellules s'exécutent dans le `.venv` le plus proche, au niveau du notebook ou au-dessus. Sans lui, Zoshyt utilise le kernel Jupyter indiqué dans le notebook. Seuls les kernels Python fonctionnent. Les graphiques demandent un terminal avec le protocole Kitty graphics. Dans les autres terminaux, comme le Terminal de macOS, un graphique tient sur une ligne, et `z` ou un clic l'ouvre dans Aperçu, ou sous Linux dans votre visionneuse d'images. Voir [l'installation](/docs/install/).

## Ajouter et exécuter des cellules

Les cellules sont numérotées à partir de 1. Le code est lu sur stdin.

```sh
zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
print("hello")
EOF
```

| Commande | Action |
|---|---|
| `zoshyt add FILE [--run] [--about TEXT]` | ajoute une cellule de code et affiche son numéro |
| `zoshyt add FILE --markdown` | ajoute une cellule de texte |
| `zoshyt edit FILE N [--about TEXT]` | remplace le code d'une cellule et efface sa sortie |
| `zoshyt run FILE N` | exécute une cellule, enregistre sa sortie et affiche le texte |
| `zoshyt run FILE --all` | exécute toutes les cellules sur un kernel neuf, jusqu'au premier échec |
| `zoshyt show FILE [N]` | affiche code et sortie, et enregistre les graphiques en PNG |
| `zoshyt show FILE --selected` | la même chose pour la cellule sélectionnée dans votre volet |
| `zoshyt stop FILE` | arrête le kernel |

Une cellule en échec fait sortir la commande avec le statut 1, une cellule interrompue avec 130.

## Touches

| Touche | Action |
|---|---|
| `↓` / `↑` | cellule suivante ou précédente ; une cellule plus haute que le volet est d'abord parcourue |
| `j` / `k` | cellule suivante ou précédente, toujours immédiatement |
| `PgUp` `PgDn` | faire défiler |
| `g` / `G` | début ou fin |
| `r` | exécuter la cellule sélectionnée |
| `e` | modifier la cellule sélectionnée dans votre propre éditeur |
| `i` | annuler la première exécution mise en file avec `r` ; si la file est vide, interrompre la cellule en cours |
| `enter` | afficher l'explication de la cellule sélectionnée, ou de nouveau son code |
| `c` | afficher les explications à la place de tout le code, et revenir |
| `z` | ouvrir un graphique, un diagramme, un long tableau ou un long texte sur tout le volet |
| `q` ou `Ctrl+C` | quitter ; le kernel reste |

La page montre les 20 premières lignes d'un tableau. Un long texte montre ses 10 premières et 10 dernières lignes. Les tracebacks sont toujours complets.

Un signe tourne à côté d'une cellule que vous exécutez avec `r`. `*` se trouve à côté des cellules en attente, et `✓` ou `✗` montre comment la dernière s'est terminée.

## Modifier une cellule à la main

Appuyez sur `e` pour ouvrir la cellule sélectionnée dans votre propre éditeur de terminal. Zoshyt utilise `$VISUAL`, puis `$EDITOR`, puis nano ou vi. Enregistrez et fermez : la cellule contient votre texte et plus d'ancienne sortie. Appuyez sur `r` pour l'exécuter.

Votre agent peut continuer pendant que l'éditeur est ouvert. Si la même cellule a changé entre-temps, la nouvelle version reste, votre texte est conservé dans un fichier et la ligne d'état indique où.

Un éditeur qui a sa propre fenêtre doit attendre que vous fermiez le fichier, par exemple `EDITOR="code --wait"`. Sinon votre modification n'est pas enregistrée dans le notebook.

## Des explications en mots simples

Appuyez sur `c` pour lire en quelques phrases ce que fait chaque cellule. Une IA les écrit, et des détails comme les nombres peuvent être faux : vérifiez le code avant de vous y fier.

Demander des explications nécessite la commande `claude`, installée et connectée. Elle utilise Haiku, ou le fournisseur que vous avez configuré pour `claude`. Appuyer sur `c` envoie à Anthropic ou à ce fournisseur le code des cellules sans explication. Le code d'une cellule nouvelle ou modifiée est aussi envoyé tant que le code reste masqué. Le code part tel quel, y compris les clés qu'il contient, jusqu'aux 8 000 premiers caractères d'une cellule. Les sorties ne sont jamais envoyées. `zoshyt open FILE --no-ai` désactive cela.

## Limites

- JupyterLab ne connaît pas le verrou de fichier de Zoshyt. Si le même notebook est ouvert dans les deux, l'un peut écraser les modifications de l'autre.
- Vous ne pouvez pas taper dans le volet lui-même, et il n'y a ni widgets ni sortie HTML ou LaTeX.
- Une exécution à la fois. Une cellule lancée pendant une autre exécution attend.
- Le kernel vit jusqu'à `zoshyt stop`, ou jusqu'à ce que son code le termine.

Pour comparer avec d'autres outils, voyez [Jupyter dans le terminal](/guides/jupyter-in-the-terminal/).
