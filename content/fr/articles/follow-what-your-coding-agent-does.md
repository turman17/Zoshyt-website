---
title: "Comment suivre ce que fait votre agent de code"
description: "Suivez un agent de code avec sa transcription, git diff, le mode plan, les hooks et un volet pour notes et tests."
h1: "Suivez ce que fait votre agent de code"
updated: 2026-12-26
---

Pour suivre ce que fait un agent de code, surveillez trois choses : ce qu'il prévoit, ce qu'il modifie et si les vérifications passent. Le mode plan et la transcription couvrent la première, git la deuxième, les résultats de tests la troisième. Un volet latéral peut montrer les notes, les diagrammes et les résultats à mesure qu'ils arrivent.

## Avant de commencer : demandez un plan

Claude Code a un mode plan. Appuyez sur `Shift+Tab` pour parcourir les [modes de permission](https://code.claude.com/docs/en/permission-modes) jusqu'à l'atteindre. Vous lisez alors l'approche avant que des fichiers changent. Avec d'autres agents, demander « liste d'abord les étapes » est un moyen simple d'obtenir la même chose.

Convenez aussi des endroits où il doit s'arrêter et demander. Si un agent change la façon dont un import traite les lignes invalides, vous voulez en décider avant que le code existe, pas le découvrir dans le diff.

![Une ligne en trois parties. Avant le travail : plan. Pendant : transcript et notes. Après : diff et tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "Que regarder avant, pendant et après le travail.")

## Pendant qu'il travaille : la transcription

Dans Claude Code, `Ctrl+O` ouvre la [visionneuse de transcription](https://code.claude.com/docs/en/interactive-mode), avec le détail de l'usage des outils. Utilisez-la pour savoir exactement quelle commande a été exécutée.

Elle est complète mais longue. Elle est bonne pour vérifier une étape, moins pour avoir une vue d'ensemble.

## Ce qui a changé : git

Git montre ce qui est sur le disque, quoi que dise l'agent.

```sh
git status --short
git diff --stat
git diff
```

Les nouveaux fichiers n'apparaissent pas dans `git diff` tant que vous ne les ajoutez pas, lisez donc aussi la liste d'état. Faites un commit avant une grosse tâche, pour que le diff ne contienne que le nouveau travail. Pour travailler en parallèle, Claude Code peut utiliser un [git worktree](https://code.claude.com/docs/en/common-workflows) distinct par session, pour que les modifications ne se heurtent pas.

## Être prévenu quand il a besoin de vous

Les [hooks](https://code.claude.com/docs/en/hooks-guide) de Claude Code exécutent vos propres commandes lors d'événements, comme une notification quand il attend une réponse. Les hooks peuvent aussi lancer une commande après chaque modification de fichier. C'est utile quand vous travaillez dans une autre fenêtre.

## Un volet latéral pour les notes, diagrammes et tests

[zoshyt watch](/docs/watch/) est un volet à côté de l'agent qui rassemble ce qu'il produit :

```sh
zoshyt watch
```

Les nouvelles images, les fichiers Markdown et les diagrammes Mermaid apparaissent tout seuls. L'agent peut aussi envoyer une courte note sur ce qu'il essaie et pourquoi :

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

Et il peut transformer les exécutions de tests en cartes :

```sh
zoshyt test pytest -q
```

Une carte affiche `✓ passed` ou `✗ failed`. Une nouvelle exécution de la même commande la remplace. Donnez à votre agent le [texte d'instructions](/docs/tell-your-agent/) pour qu'il publie des notes et enveloppe les tests.

![Le volet Zoshyt avec une note, Trying a smaller step: the loss jumps, et une carte de test qui indique passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "Une note et une carte de test issues des deux commandes ci-dessus.")

Sachez ce qu'il ne fait pas. Il montre ce que l'agent publie et enregistre, pas chaque action. Ce n'est ni une visionneuse de diff ni un journal. Les notes sont écrites par l'agent, vérifiez donc les affirmations importantes avec git et les tests. Il fonctionne sous macOS et Linux, pas Windows. Les images demandent le protocole Kitty graphics, et sous Linux leur affichage dans un terminal n'a pas encore été vérifié.

## Des diagrammes pour la conception

Le diagramme d'un flux se vérifie parfois plus vite que trois paragraphes. Demandez un bloc Mermaid. GitHub les dessine dans le Markdown, et le [guide Mermaid](/guides/mermaid-in-the-terminal/) montre comment les voir dans un terminal.

## Ce qu'il faut repérer

Surveiller n'aide que si vous savez ce qui doit vous inquiéter. Arrêtez-le et demandez quand vous voyez l'un de ces signes :

- un test modifié ou ignoré pour qu'il passe
- des changements dans des fichiers dont la tâche n'a pas besoin
- une nouvelle dépendance que personne n'a demandée
- la même commande qui échoue plusieurs fois avec de petits changements
- une réussite annoncée sans aucun test exécuté après la dernière modification

La liste est courte exprès. Chaque point se vérifie facilement avec `git diff` ou une carte de test.

## En résumé

| Question | Outil |
|---|---|
| Que va-t-il faire ? | mode plan |
| Qu'a-t-il exécuté à l'instant ? | transcription |
| Qu'est-ce qui a changé ? | `git status`, `git diff` |
| Est-ce que ça marche encore ? | tests, en mode watch ou dans une carte |
| Pourquoi ce choix ? | notes et diagrammes |
| M'attend-il ? | hooks |

Vous n'avez pas besoin de tout. Pour une petite correction, un diff et une exécution des tests suffisent. Pour une longue tâche, un plan, de courtes notes et des cartes de test vous permettent de l'arrêter tôt quand il dérape.

## Questions

### Cela fonctionne-t-il avec d'autres agents que Claude Code ?

git et les outils de surveillance des tests fonctionnent avec n'importe quel agent. `zoshyt` fonctionne à côté de tout agent de terminal capable d'exécuter des commandes shell. Le mode plan, la visionneuse de transcription et les hooks, tels que décrits ici, sont des fonctions de Claude Code.

### Puis-je arrêter l'agent quand je vois une erreur ?

Oui. Dans Claude Code, appuyez sur `Esc` pour l'interrompre, puis expliquez ce qui ne va pas. Corriger tôt coûte moins qu'un long chemin erroné.

### Dois-je lire chaque ligne qu'il écrit ?

Lisez le diff avant de faire un commit ou un merge. Les notes et les cartes vous aident à décider où regarder. Elles ne remplacent pas la lecture.
