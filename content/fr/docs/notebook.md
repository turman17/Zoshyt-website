---
title: "zoshyt open : un notebook Jupyter dans le terminal"
description: "Ouvrez un .ipynb dans votre terminal. Vous et votre agent partagez un kernel Python, avec graphiques, touches et commandes."
h1: "Le notebook en direct"
updated: 2027-01-02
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
| `zoshyt edit FILE N [--about TEXT] [--if-id=ID]` | remplace le code d'une cellule et efface sa sortie |
| `zoshyt run FILE N [--if-id=ID]` | exécute une cellule, enregistre sa sortie et affiche le texte |
| `zoshyt run FILE --all` | exécute toutes les cellules sur un kernel neuf, jusqu'au premier échec |
| `zoshyt show FILE [N]` | affiche code et sortie, et enregistre les graphiques en PNG |
| `zoshyt show FILE --selected` | la même chose pour la cellule sélectionnée dans votre volet ; un graphique que vous y avez agrandi est marqué `[selected plot: PATH]` |
| `zoshyt show FILE … --with-id` | affiche aussi l'id de chaque cellule |
| `zoshyt stop FILE` | arrête le kernel |

Une cellule en échec fait sortir la commande avec le statut 1, une cellule interrompue avec 130.

Les numéros changent quand une cellule est ajoutée ou retirée au-dessus, mais les id restent. Avec `--if-id=ID`, `edit` et `run` ne font rien si la cellule N n'a pas cet id, et l'erreur nomme la cellule qui l'a.

Si `run --all` s'arrête sur une cellule en échec, les cellules suivantes gardent leurs anciens résultats. Une ligne au-dessus de chacune le dit : `Earlier output · run stopped at cell 2`. Elle disparaît quand la cellule est relancée ou que son code est modifié.

## Touches

| Touche | Action |
|---|---|
| `↓` / `↑` | cellule suivante ou précédente ; une cellule plus haute que le volet est d'abord parcourue |
| `j` / `k` | cellule suivante ou précédente, toujours immédiatement |
| `PgUp` `PgDn` | faire défiler |
| `g` / `G` | début ou fin |
| `r` | exécuter la cellule sélectionnée |
| `e` | modifier la cellule sélectionnée dans votre propre éditeur |
| `b` | ajouter une cellule de code sous la cellule sélectionnée, dans votre propre éditeur |
| `i` | annuler la première exécution mise en file avec `r` ; si la file est vide, interrompre la cellule en cours |
| `enter` | afficher l'explication de la cellule sélectionnée, ou de nouveau son code |
| `c` | afficher les explications à la place de tout le code, et revenir |
| `z` | ouvrir un graphique, un diagramme, un long tableau ou un long texte sur tout le volet |
| `p` | dans un graphique agrandi : l'épingler, pour le comparer à un autre |
| `space` | dans un graphique agrandi : alterner entre le graphique épinglé et l'actuel |
| `q` ou `Ctrl+C` | quitter ; le kernel reste |

La page montre les 20 premières lignes d'un tableau. Un long texte montre ses 10 premières et 10 dernières lignes. Les tracebacks sont toujours complets.

Un signe tourne à côté d'une cellule que vous exécutez avec `r`. `*` se trouve à côté des cellules en attente, et `✓` ou `✗` montre comment la dernière s'est terminée.

## Comparer deux graphiques

Ouvrez un graphique avec `z` et appuyez sur `p` pour l'épingler. Relancez ensuite la cellule, ou fermez le graphique et ouvrez-en un autre. `space` alterne entre les deux, et la ligne d'état commence par `pinned` ou `current`. Le graphique reste épinglé jusqu'à ce que vous en épingliez un autre ou quittiez le volet.

La ligne d'état indique aussi quel graphique vous avez ouvert, par exemple `plot 2 of 3`. Votre agent peut trouver le même avec `zoshyt show FILE --selected`. Tant que le graphique épinglé est affiché, aucun graphique n'est marqué pour l'agent.

## Modifier une cellule à la main

Appuyez sur `e` pour ouvrir la cellule sélectionnée dans votre propre éditeur de terminal. Zoshyt utilise `$VISUAL`, puis `$EDITOR`, puis nano ou vi. Enregistrez et fermez : la cellule contient votre texte et plus d'ancienne sortie. Appuyez sur `r` pour l'exécuter.

Votre agent peut continuer pendant que l'éditeur est ouvert. Si la même cellule a changé entre-temps, la nouvelle version reste, votre texte est conservé dans un fichier et la ligne d'état indique où.

Un éditeur qui a sa propre fenêtre doit attendre que vous fermiez le fichier, par exemple `EDITOR="code --wait"`. Sinon votre modification n'est pas enregistrée dans le notebook.

Pour coller du code, appuyez sur `e` et collez-le dans l'éditeur. Le volet lui-même ignore le collage.

## Ajouter une cellule à la main

Appuyez sur `b`, écrivez du code dans l'éditeur, puis enregistrez et fermez. Une nouvelle cellule de code apparaît directement sous la cellule sélectionnée. Rien ne s'exécute tant que vous n'appuyez pas sur `r`. Si vous fermez le fichier vide, rien n'est ajouté.

Les cellules du dessous reçoivent de nouveaux numéros. Un agent qui utilise `--if-id` obtient alors une erreur au lieu de modifier ou d'exécuter la mauvaise cellule.

## Des explications en mots simples

Appuyez sur `c` pour lire en quelques phrases ce que fait chaque cellule. Une IA les écrit, et des détails comme les nombres peuvent être faux : vérifiez le code avant de vous y fier.

Demander des explications nécessite la commande `claude`, installée et connectée. Elle utilise Haiku, ou le fournisseur que vous avez configuré pour `claude`. Quand le volet a besoin d'une explication pour la première fois, il demande s'il peut envoyer du code à Anthropic ou à ce fournisseur. Appuyez sur `y` pour l'autoriser ou sur `n` pour refuser. La réponse vaut jusqu'à la fermeture du volet. Si vous l'autorisez, le code des cellules sans explication est envoyé, tout comme celui d'une cellule nouvelle ou modifiée tant que son code reste masqué. Le code part tel quel, y compris les clés qu'il contient, jusqu'aux 8 000 premiers caractères d'une cellule. Les sorties ne sont jamais envoyées. `zoshyt open FILE --no-ai` désactive les requêtes et la question.

## Limites

- JupyterLab ne connaît pas le verrou de fichier de Zoshyt. Si le même notebook est ouvert dans les deux, l'un peut écraser les modifications de l'autre.
- Vous ne pouvez pas taper dans le volet lui-même. Il ne peut pas ajouter de cellules de texte, ni supprimer ou déplacer des cellules.
- Il n'y a ni widgets ni sortie HTML ou LaTeX.
- Une exécution à la fois. Une cellule lancée pendant une autre exécution attend.
- Le kernel vit jusqu'à `zoshyt stop`, ou jusqu'à ce que son code le termine.

Pour comparer avec d'autres outils, voyez [Jupyter dans le terminal](/guides/jupyter-in-the-terminal/).
