---
title: "Installer Zoshyt sur macOS ou Linux (Homebrew ou uv)"
description: "Installez Zoshyt avec Homebrew ou uv, ouvrez un volet à côté de votre agent, puis mettez à jour ou supprimez-le."
h1: "Installer Zoshyt"
updated: 2026-12-27
---

Installez Zoshyt sur macOS ou Linux avec Homebrew ou uv. Lancez ensuite `zoshyt watch` dans votre projet, dans un volet à côté de votre agent. Il faut un terminal avec le protocole Kitty graphics pour voir les graphiques, et `ipykernel` dans votre projet si vous voulez exécuter des notebooks.

## Ce qu'il vous faut

- macOS ou Linux. Il n'y a pas de version Windows. Sous Linux, il a été vérifié sur Debian 12, avec les images dans kitty. Les retours sont bienvenus.
- Un terminal avec le [protocole Kitty graphics](https://sw.kovidgoyal.net/kitty/graphics-protocol/) pour voir les graphiques, comme Ghostty, kitty ou WezTerm. Dans les autres terminaux, comme le Terminal de macOS, un graphique tient sur une ligne, et `z` ou un clic l'ouvre dans Aperçu, ou sous Linux dans votre visionneuse d'images. Via SSH, il n'y a que la ligne.
- Pour les notebooks, Python avec `ipykernel` dans votre projet.

## Installer avec Homebrew

```sh
brew trust turman17/tap        # une fois ; les versions récentes de Homebrew demandent avant un tap tiers
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) fonctionne sur macOS et Linux.

## Installer avec uv

[uv](https://docs.astral.sh/uv/) télécharge aussi Python si vous n'en avez pas.

```sh
uv tool install zoshyt
```

Pour l'essayer sans rien installer, lancez `uvx zoshyt watch` dans votre projet. Votre agent ne pourra l'utiliser qu'une fois Zoshyt installé.

Depuis un clone du dépôt, exécutez plutôt `uv tool install .`.

## Ajouter le kernel du notebook

Les cellules s'exécutent dans le `.venv` le plus proche, au niveau du notebook ou au-dessus. Ajoutez-y `ipykernel` avec l'une de ces commandes :

```sh
uv add --dev ipykernel
# ou
uv pip install ipykernel
```

Sans `.venv`, Zoshyt utilise le kernel Jupyter indiqué dans le notebook. Vous pouvez sauter cette étape si vous n'utilisez que `zoshyt watch`.

## Ouvrir votre premier volet

Divisez votre terminal. Dans le nouveau volet, allez dans votre projet et lancez l'une de ces commandes :

```sh
zoshyt watch               # ce que l'agent crée dans ce projet
zoshyt open notes.ipynb    # ou un notebook ; le fichier n'a pas besoin d'exister
```

Pour essayer sans agent, exécutez ceci dans un autre volet :

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

Puis [parlez du volet à votre agent](/docs/tell-your-agent/), une fois par projet.

## L'utiliser dans Herdr

[Herdr](https://herdr.dev) peut ouvrir le volet pour vous. Une fois Zoshyt installé, ajoutez le plugin :

```sh
herdr plugin install turman17/zoshyt
```

Associez une touche dans la configuration de Herdr :

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

La touche ouvre `zoshyt watch` à droite du volet actif, dans le dossier de ce volet. Appuyez sur `q` pour le fermer.

## Mettre à jour et supprimer

| | Homebrew | uv |
|---|---|---|
| Mettre à jour | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Supprimer | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

À l'ouverture d'un volet, il demande en arrière-plan à GitHub le numéro de la dernière version. Si la vôtre est plus ancienne, il affiche une ligne. La requête ne dit rien de vous ni de votre projet, mais GitHub voit votre adresse IP, comme pour toute requête. Pour le désactiver, définissez `ZOSHYT_NO_UPDATE_CHECK=1`.

## Étapes suivantes

- [Surveiller un projet](/docs/watch/)
- [Utiliser le notebook en direct](/docs/notebook/)
