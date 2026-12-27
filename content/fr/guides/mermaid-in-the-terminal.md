---
title: "Diagrammes Mermaid dans le terminal : les afficher"
description: "Voir des diagrammes Mermaid sans navigateur : texte avec mermaid-ascii, PNG avec mermaid-cli ou un volet en direct."
h1: "Les diagrammes Mermaid dans le terminal"
updated: 2026-12-27
---

Pour voir un diagramme Mermaid dans le terminal, choisissez l'une de trois méthodes. Transformez-le en caractères avec mermaid-ascii, générez un PNG avec mermaid-cli et affichez-le, ou gardez ouvert un volet `zoshyt watch` qui dessine chaque nouveau diagramme. Le texte ne demande aucun graphisme ; les images demandent un terminal qui les affiche.

## Un diagramme d'exemple

Enregistrez ceci sous `flow.mmd` :

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![Un organigramme de gauche à droite : Order mène à la question Milk left?. Yes mène à Make drink, no mène à Buy milk puis à Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "L’exemple tel que Zoshyt le dessine, aux couleurs d’un terminal sombre.")

## Méthode 1 : le dessiner avec des caractères

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) rend les diagrammes avec des caractères de tracé.

```sh
mermaid-ascii --file flow.mmd
```

Aucune prise en charge des images n'est nécessaire, cela marche donc aussi via SSH. Il ne couvre pas tous les types de diagrammes Mermaid, vérifiez le vôtre dans son README.

## Méthode 2 : générer un PNG et l'afficher

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) est l'outil en ligne de commande du projet Mermaid. Il écrit des fichiers SVG, PNG ou PDF.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

Affichez ensuite le PNG avec une visionneuse comme [timg](https://github.com/hzeller/timg) ou [chafa](https://github.com/hpjansson/chafa) :

```sh
timg flow.png
```

Vous obtenez un fichier image que vous pouvez aussi mettre dans un document ou une pull request. Le prix : deux commandes après chaque changement.

## Méthode 3 : un volet qui dessine les diagrammes quand ils changent

[Zoshyt](/docs/install/) surveille votre projet. Il dessine les fichiers `.mmd` et `.mermaid`, ainsi que les blocs de code `mermaid` des fichiers Markdown, quand ils sont créés ou modifiés pendant que le volet est ouvert.

```sh
zoshyt watch
```

Laissez-le ouvert à côté de votre éditeur ou de votre agent. Vous pouvez aussi envoyer un diagramme dans une note :

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![Une note dans le volet Zoshyt avec deux boîtes, Order et Make drink, reliées par une flèche.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "La note issue de cette commande : le volet affiche le diagramme, pas son code.")

Appuyez sur `z` pour voir le texte et son diagramme sur tout le volet. Un diagramme cassé reste du code, avec une ligne qui dit pourquoi.

Les types vérifiés sont organigramme, séquence, classes, états, ER, Gantt et carte mentale. Il faut un terminal avec le protocole Kitty graphics, comme Ghostty, kitty ou WezTerm. Sans images, les diagrammes restent du code, et `z` ou un clic ouvre le dessin dans Aperçu, ou sous Linux dans votre visionneuse d'images. Sous Linux, il faut aussi une police courante comme DejaVu Sans ; les images y ont été vérifiées dans kitty. Il n'y a pas de version Windows.

## Quelle taille de diagramme fonctionne

Un volet de terminal est petit, faites donc de petits diagrammes. Un organigramme de quelques boîtes se lit bien. Une large séquence avec beaucoup de participants peut rétrécir jusqu'à rendre les libellés difficiles à lire. Divisez une grande conception en deux ou trois diagrammes, un par question. Essayez `flowchart TD` pour une disposition de haut en bas quand votre volet est étroit. Des libellés courts aident aussi, car un long texte élargit chaque boîte et rapetisse toute l'image.

![L’organigramme d’exemple de haut en bas dans un volet étroit, avec des étiquettes faciles à lire.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "Le même exemple avec `flowchart TD`, dans un volet de seulement 26 caractères de large.")

## Quand un navigateur est préférable

Parfois le terminal n'est pas le bon endroit. GitHub [dessine les blocs Mermaid](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) dans les fichiers Markdown, les issues et les pull requests. Pour un diagramme à partager avec une équipe, un push suffit. Le [site de Mermaid](https://mermaid.js.org) documente la syntaxe.

## Comparer les méthodes

| Méthode | Demande l'affichage d'images | Se met à jour seul | Sortie |
|---|---|---|---|
| mermaid-ascii | non | non | texte |
| mermaid-cli et une visionneuse | pour une image nette | non | SVG, PNG, PDF |
| zoshyt watch | oui | oui | image dans le volet |
| GitHub | non, utilise un navigateur | au push | page web |

## Les diagrammes d'un agent de code

Les agents comme Claude Code expliquent souvent une conception avec un bloc Mermaid. Pour le voir dessiné, demandez à l'agent de l'enregistrer en fichier `.mmd`, ou de le publier avec `zoshyt post`. Le [texte pour votre agent](/docs/tell-your-agent/) demande des diagrammes dans les notes quand une image explique mieux que des mots.

## Questions

### Puis-je voir du Mermaid sans installer Node ?

Oui. mermaid-ascii est distribué sous forme de binaire, et Zoshyt s'installe avec Homebrew ou uv. mermaid-cli s'installe avec npm.

### Pourquoi mon diagramme reste-t-il du code dans Zoshyt ?

Il est cassé ou trop grand, votre terminal ne peut pas afficher d'images, ou un système Linux n'a pas de police courante. Dans un terminal sans images, il n'y a pas de message. Dans les autres cas, une ligne dit pourquoi.

### Les couleurs personnalisées fonctionnent-elles ?

Zoshyt dessine avec les couleurs de votre terminal. Un thème ou des couleurs définis par le diagramme lui-même sont conservés.
