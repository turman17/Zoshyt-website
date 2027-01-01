---
title: "zoshyt watch : le travail de votre agent en direct"
description: "zoshyt watch affiche dans un volet du terminal les nouvelles images, diagrammes, notes Markdown et résultats de tests."
h1: "Surveiller un projet"
updated: 2027-01-02
---

`zoshyt watch` est un volet de terminal qui montre ce que votre agent de code crée dans un projet. Images, diagrammes, documents, courtes notes et résultats de tests y apparaissent, les plus récents en bas. Vous le laissez ouvert à côté de l'agent, sans ouvrir les fichiers un par un.

```sh
zoshyt watch             # le dossier courant
zoshyt watch ~/my-app    # un autre dossier
```

## Ce qui apparaît tout seul

Les images (PNG, JPEG, GIF, WebP, SVG), les fichiers Markdown et les fichiers Mermaid (`.mmd`, `.mermaid`) apparaissent quand ils sont créés ou modifiés pendant que le volet est ouvert. Pas ceux-ci :

- les fichiers et dossiers ignorés par git, et les fichiers cachés
- les fichiers des sous-modules et des autres dépôts à l'intérieur du projet
- plus de 10 fichiers à la fois, par exemple après un changement de branche. Ils forment une seule ligne, par exemple `34 files changed`.

## Publier un fichier ou une note

`zoshyt post` affiche n'importe quelle image, diagramme ou fichier Markdown, même ignoré par git. Cela fonctionne aussi avec le volet fermé.

```sh
zoshyt post build/plot.png
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
```

Les fichiers extérieurs au projet ne sont affichés que si vous les avez publiés sur cet ordinateur.

Une formule seule sur une ligne, entre `$$` ou `$`, est dessinée. Dans une phrase, elle devient un texte lisible comme `x²`, ou reste telle quelle.

## Diagrammes

Un bloc de code `mermaid` dans une note ou un fichier Markdown est dessiné comme une image aux couleurs de votre terminal. Ces types sont vérifiés : organigramme, séquence, classes, états, ER, Gantt et carte mentale. D'autres peuvent fonctionner.

Un diagramme cassé ou trop grand reste du code, avec une ligne qui dit pourquoi. Sous Linux, les diagrammes restent aussi du code sans une police courante comme DejaVu Sans, Liberation Sans ou Noto Sans. Dans un terminal sans images, tous les diagrammes restent du code.

## Résultats de tests

Placez `zoshyt test` devant une commande, et son résultat devient une carte :

```sh
zoshyt test pytest -q
```

La commande s'exécute comme d'habitude, avec la même sortie et le même code de sortie. La carte indique `✓ passed` ou `✗ failed`, ou `interrupted` après `Ctrl+C`. L'exécution suivante de la même commande dans le même dossier remplace la carte.

Pour `&&` ou un pipe, enveloppez la ligne :

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

Plus de détails dans le guide sur les [résultats de tests à côté de votre agent](/guides/test-results-beside-your-agent/).

## Touches et souris

| Touche | Action |
|---|---|
| `↓` / `↑` | carte suivante ou précédente ; une carte plus haute que le volet est d'abord parcourue |
| `j` / `k` | carte suivante ou précédente, toujours immédiatement |
| `PgUp` `PgDn` | faire défiler |
| `g` / `G` | début ou fin |
| `z` | ouvrir une image, un tableau ou un long texte sur tout le volet |
| `p` | dans une image agrandie : l'épingler, pour la comparer à une autre |
| `space` | dans une image agrandie : alterner entre l'image épinglée et l'actuelle |
| `q` ou `Ctrl+C` | quitter |

Un clic sélectionne une carte et la molette fait défiler. Comme le volet utilise la souris, sélectionner du texte demande la touche de contournement de votre terminal, souvent `Shift`.

## Interroger l'agent sur une carte

Sélectionnez une carte, puis dites à votre agent « cette note » ou « cet échec ». L'agent peut exécuter cette commande pour la lire :

```sh
zoshyt show --selected .
```

Ajoutez cette règle aux instructions de votre projet, voir [prévenez votre agent](/docs/tell-your-agent/).

## Ce qui est conservé et ce qui est envoyé

Les 200 dernières cartes sont conservées dans `.zoshyt/` dans le projet. Git ignore ce dossier sans modification de votre `.gitignore`. La surveillance n'utilise pas d'IA. Son seul usage du réseau est de chercher une nouvelle version, que vous pouvez désactiver avec `ZOSHYT_NO_UPDATE_CHECK=1`.

La sortie des tests est enregistrée telle quelle, y compris les mots de passe ou les clés que la commande affiche. Une sortie occupe jusqu'à environ 1 Mo, et toutes ensemble jusqu'à 50 Mo.
