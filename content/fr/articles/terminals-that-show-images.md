---
title: "Terminaux affichant des images : Kitty, Sixel, iTerm2"
description: "Quels terminaux dessinent des images, et avec quel protocole : Kitty graphics, Sixel ou les images en ligne d'iTerm2."
h1: "Les terminaux capables d'afficher des images"
updated: 2026-12-27
---

Les terminaux affichent des images par trois protocoles principaux : Kitty graphics, Sixel et les images en ligne d'iTerm2. Ghostty et kitty utilisent le protocole Kitty, iTerm2 et WezTerm en prennent en charge plusieurs, et Windows Terminal prend en charge Sixel. Un programme doit parler un protocole que votre terminal comprend.

## Les trois protocoles

**Kitty graphics** vient du terminal kitty. Un programme envoie des pixels avec des codes d'échappement spéciaux. La [page du protocole](https://sw.kovidgoyal.net/kitty/graphics-protocol/) cite aussi d'autres terminaux qui l'implémentent.

**Sixel** est un format plus ancien qui code une image sous forme de caractères. Des outils comme [chafa](https://github.com/hpjansson/chafa) peuvent produire des graphismes de terminal, dont ce type.

**Les images en ligne d'iTerm2** sont le [code d'échappement](https://iterm2.com/documentation-images.html) propre à iTerm2. Son script `imgcat` affiche des images.

Les protocoles ne sont pas interchangeables. Un outil qui n'écrit que du Kitty graphics ne dessine rien d'utile dans un terminal qui ne connaît que Sixel.

![Un programme envoie du Kitty graphics à un terminal qui comprend Kitty, et un graphique apparaît. Un autre envoie du Sixel au même type de terminal, et aucune image ne s’affiche.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "L’image n’apparaît que si le programme et le terminal utilisent le même protocole.")

## Quel terminal prend en charge quoi

| Terminal | Kitty graphics | Sixel | Images iTerm2 |
|---|---|---|---|
| kitty | oui | non | |
| Ghostty | oui | non | |
| WezTerm | oui | oui, expérimental | oui |
| iTerm2 | oui | oui | oui |
| Konsole | oui | oui | |
| Warp | oui | non | oui |
| foot | | oui | |
| Windows Terminal (1.22 et plus) | | oui | |
| xterm | | oui | |
| Terminal de VS Code | | oui, avec un réglage | |

Une cellule vide signifie que nous ne l'avons pas confirmé, pas que c'est absent.

Sources : la prise en charge de Kitty graphics vient de la [page du protocole de kitty](https://sw.kovidgoyal.net/kitty/graphics-protocol/). L'état de Sixel vient de [Are We Sixel Yet?](https://www.arewesixelyet.com/). La [liste des fonctions](https://wezterm.org/features.html) de WezTerm cite les trois protocoles. La prise en charge de Sixel par Windows Terminal a été [annoncée avec la version 1.22](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

Pour VS Code, Are We Sixel Yet? indique qu'il faut activer `terminal.integrated.enableImages`. Le site signale aussi que Terminal.app d'Apple et GNOME Terminal ne gèrent pas Sixel.

## Vérifier votre terminal

Le test le plus rapide consiste à essayer une visionneuse sur n'importe quel fichier PNG.

```sh
kitten icat photo.png        # dans kitty
wezterm imgcat photo.png     # dans WezTerm
timg photo.png               # choisit seul la méthode
viu photo.png                # choisit seul la méthode
```

[timg](https://github.com/hzeller/timg) et [viu](https://github.com/atanunq/viu) se rabattent sur des caractères en blocs quand aucun protocole n'est disponible. Une image grossière, en blocs, signifie donc que l'outil n'en a pas trouvé.

## Multiplexeurs et SSH

Via SSH, les images voyagent sous forme de codes d'échappement, c'est donc votre terminal local qui les dessine. La machine distante n'a besoin que du programme qui les écrit.

tmux se place entre le programme et le terminal. La documentation de kitty prévient que le protocole peut ne pas fonctionner dans tmux ou screen si le multiplexeur ne le prend pas en charge, et `kitten icat` a un mode passthrough. D'après Are We Sixel Yet?, tmux gère Sixel s'il est compilé avec `--enable-sixel`. Zellij gère Sixel depuis la version 0.31.0, selon la même source.

![Deux rangées, chacune avec un programme, tmux et un terminal. Dans la première, tmux transmet l’image et un graphique apparaît. Dans la seconde non, et le terminal reste vide.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux doit transmettre l’image. S’il ne le fait pas, votre terminal ne la reçoit jamais.")

Si les images disparaissent dans un multiplexeur, testez une fois en dehors.

## Ce que cela signifie pour les agents de code

Claude Code a ajouté des vignettes d'images en mode plein écran dans Ghostty, kitty et iTerm2, d'après son [changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md). Les limites sont détaillées dans [voir des images dans Claude Code](/guides/images-in-claude-code/).

[Zoshyt](/docs/install/), un volet latéral pour les agents, a besoin du protocole Kitty graphics pour dessiner les graphiques. Nous citons pour lui Ghostty, kitty et WezTerm. D'autres terminaux de la colonne Kitty peuvent fonctionner, mais nous ne l'avons pas confirmé. Sans le protocole, un graphique tient sur une ligne, et `z` ou un clic l'ouvre dans Aperçu sous macOS, ou dans votre visionneuse d'images sous Linux. Zoshyt fonctionne sous macOS et Linux ; sous Linux, les images ont été vérifiées dans kitty.

## Comment choisir un terminal

- Vous voulez le protocole Kitty : kitty, Ghostty, WezTerm, iTerm2, Konsole ou Warp.
- Il vous faut Sixel pour d'anciens outils : WezTerm, iTerm2, Konsole, foot, xterm ou Windows Terminal.
- Vous travaillez surtout en SSH dans tmux : testez votre configuration exacte avant de compter dessus.

Les images ne sont qu'une raison parmi d'autres de choisir un terminal. Si le vôtre vous plaît, une visionneuse avec repli en texte peut suffire.

## Questions

### Pourquoi mon terminal affiche-t-il des caractères étranges au lieu d'une image ?

Le programme a peut-être envoyé un protocole que votre terminal ne comprend pas. Utilisez une visionneuse qui se rabat sur des caractères en blocs, ou un terminal du tableau.

### Sixel ou Kitty, lequel est le meilleur ?

Cela dépend de vos outils. Regardez quel protocole le programme écrit, puis choisissez un terminal qui le lit. WezTerm, iTerm2 et Konsole lisent les deux.

### Les images fonctionnent-elles dans le terminal de VS Code ?

Sixel oui, après avoir activé le réglage cité plus haut. Un outil qui a besoin du protocole Kitty peut ne rien dessiner là.
