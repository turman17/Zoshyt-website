---
title: "Comment voir des images dans le terminal de Claude Code"
description: "Claude Code affiche des vignettes dans certains terminaux. Ailleurs, ouvrez vos graphiques dans un volet ou une visionneuse."
h1: "Voir des images dans Claude Code"
updated: 2026-12-27
---

Pour voir des images dans Claude Code, vérifiez d'abord votre terminal. Les versions récentes affichent des vignettes en mode plein écran dans Ghostty, kitty et iTerm2. Ailleurs, ou pour garder chaque nouveau graphique sous les yeux, utilisez un second volet avec `zoshyt watch`, ou affichez le fichier avec une visionneuse d'images pour terminal.

## Ce que Claude Code fait tout seul

Le [changelog de Claude Code](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) indique :

- la version 2.1.353 a ajouté des vignettes d'images à la transcription en plein écran dans Ghostty et kitty, et un clic les agrandit
- la version 2.1.354 les a ajoutées dans iTerm2 3.7.9 et plus, mais pas dans tmux
- aucune ne fonctionne avec des fournisseurs tiers

Lancez `/tui fullscreen` à l'invite pour passer au rendu plein écran. `CLAUDE_CODE_IMAGE_THUMBNAILS=0` désactive les vignettes dans Ghostty et kitty ([variables d'environnement](https://code.claude.com/docs/en/env-vars)).

Si cela couvre votre cas, vous n'avez besoin de rien d'autre. Ce n'est peut-être pas le cas si votre terminal n'est pas dans la liste, si vous utilisez tmux avec iTerm2, ou si vous voulez que les images écrites par un script restent à l'écran à côté de la conversation.

![Trois fenêtres de terminal : un petit graphique dans la conversation, un graphique affiché sous la commande d’une visionneuse et un volet latéral avec deux graphiques à côté de la conversation.](/images/images-in-claude-code/three-ways-to-see-images-in-claude-code.svg "Trois endroits pour une image : dans la conversation, sous la commande d’une visionneuse ou dans un volet à côté de l’agent.")

## Option 1 : une commande de visionnage

Une visionneuse d'images pour terminal affiche une image à l'invite de votre shell. Lancez-la dans un autre volet, pas dans la conversation de l'agent.

| Outil | Ce que dit sa documentation |
|---|---|
| [`kitten icat`](https://sw.kovidgoyal.net/kitty/kittens/icat/) | affiche des images dans kitty ; peut les faire passer à travers tmux |
| [`wezterm imgcat`](https://wezterm.org/imgcat.html) | affiche des images dans WezTerm, aussi dans iTerm2 |
| [`chafa`](https://github.com/hpjansson/chafa) | utilise les graphismes du terminal ou des dessins en caractères |
| [`timg`](https://github.com/hzeller/timg) | utilise Sixel, Kitty ou iTerm2, sinon des blocs de caractères |
| [`viu`](https://github.com/atanunq/viu) | utilise Sixel, iTerm2 ou Kitty, sinon des caractères en blocs |

```sh
wezterm imgcat plot.png
timg plot.png
```

C'est le meilleur choix pour un coup d'œil rapide, ou via SSH quand vous ne voulez pas d'un programme de plus qui surveille votre projet.

## Option 2 : un volet qui affiche les nouvelles images tout seul

[Zoshyt](/docs/install/) est un volet à côté de votre agent. Il affiche les images créées ou modifiées dans votre projet tant qu'il est ouvert : PNG, JPEG, GIF, WebP et SVG.

```sh
brew trust turman17/tap        # une fois
brew install turman17/tap/zoshyt
zoshyt watch                   # dans votre projet, dans un second volet
```

Demandez à Claude de tracer un graphique et de l'enregistrer dans un fichier. Il apparaît dans le volet, les plus récents en bas. Appuyez sur `z` pour l'ouvrir sur tout le volet.

![Une carte nommée plot.png dans le volet Zoshyt, avec un graphique en courbe qui monte de 2 à 9.](/images/images-in-claude-code/new-plot-in-zoshyt-watch-pane.webp "Le graphique de l’exemple Python ci-dessous, dans le volet un instant après son enregistrement par le script.")

Certains dossiers, comme `build/`, sont souvent ignorés par git, et Zoshyt n'affiche pas leurs fichiers de lui-même. Publiez un tel fichier :

```sh
zoshyt post build/plot.png
```

Zoshyt dessine les images dans les terminaux avec le protocole Kitty graphics, comme Ghostty, kitty ou WezTerm. Dans les autres, `z` ou un clic ouvre l'image dans Aperçu, ou sous Linux dans votre visionneuse d'images. Il fonctionne sous macOS et Linux, pas Windows. Sous Linux, les images ont été vérifiées dans kitty. Voir [surveiller un projet](/docs/watch/).

## Option 3 : ouvrir le fichier hors du terminal

La visionneuse d'images de votre système fonctionne toujours. Sous macOS :

```sh
open plot.png
```

Sur la plupart des bureaux Linux, utilisez `xdg-open plot.png`. C'est bien pour quelques images. Cela devient lassant quand l'agent enregistre un nouveau graphique toutes les quelques minutes.

## Les graphiques depuis Python

Quand on travaille dans le terminal, une fenêtre de graphique passe facilement inaperçue, et un serveur n'a pas d'écran pour l'afficher. Enregistrez plutôt la figure dans un fichier, et demandez à Claude de faire de même :

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [2, 4, 9])
plt.savefig("plot.png", dpi=150)
```

Pour le travail sur des données, un [notebook en direct dans le terminal](/guides/jupyter-in-the-terminal/) affiche les graphiques sous la cellule qui les a produits.

## Lequel choisir

| Vous voulez | Choisissez |
|---|---|
| des images dans la conversation, dans un terminal pris en charge | les vignettes de Claude Code |
| un coup d'œil à un fichier | une commande de visionnage |
| chaque nouveau graphique et diagramme sous les yeux | un volet de surveillance |
| une image en taille réelle, sans configuration | la visionneuse du système |

## Questions

### Pourquoi est-ce que je ne vois qu'un nom de fichier ou un repère ?

Votre terminal ou votre mode ne dessine peut-être pas d'images. Vérifiez la liste ci-dessus, essayez le rendu plein écran et une commande de visionnage dans un shell ordinaire.

### Cela fonctionne-t-il dans tmux ?

Cela dépend de l'outil. Les vignettes iTerm2 de Claude Code sont désactivées dans tmux. La documentation de kitty indique que son protocole d'images peut ne pas fonctionner dans un multiplexeur qui ne le prend pas en charge.

### Claude voit-il aussi les images ?

Claude lit les fichiers image avec ses propres outils. Une visionneuse ou un volet Zoshyt ne change que ce que vous voyez.
