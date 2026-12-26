---
title: "Voir les résultats de tests à côté de votre agent"
description: "Gardez les tests en échec sous les yeux pendant que l'agent travaille : surveillance des fichiers, mode watch ou carte de résultat."
h1: "Les résultats de tests à côté de votre agent"
updated: 2026-12-26
---

Pour garder les résultats de tests à côté de votre agent de code, lancez-les dans un second volet. Le mode watch de l'outil de test ou un outil de surveillance de fichiers relance les tests quand les fichiers changent. `zoshyt test`, lui, affiche chaque exécution de votre agent sous forme de carte : vous voyez quels tests ont échoué et pourquoi sans remonter dans la conversation.

## Le problème

Un agent exécute les tests dans sa propre sortie. Le résultat défile pendant qu'il continue à travailler. Un échec d'il y a un moment est bien plus haut, et vous pouvez ne pas remarquer qu'aucune exécution n'a suivi.

![Deux fenêtres de terminal. Dans la première, une ligne avec une croix rouge est remontée hors de vue. Dans la seconde, une carte avec la croix rouge reste visible.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "Dans la sortie de l’agent, un échec défile hors de vue. Une carte dans un second volet reste.")

Il y a deux approches. Lancer vous-même les tests à chaque changement, ou surveiller les exécutions de l'agent.

## Relancer les tests à chaque changement

Beaucoup de lanceurs de tests ont un mode watch :

```sh
vitest          # surveille dans un terminal de développement
jest --watch    # relance les tests des fichiers modifiés
```

Voyez la documentation en ligne de commande de [Vitest](https://vitest.dev/guide/cli.html) et de [Jest](https://jestjs.io/docs/cli).

Pour Python, [pytest-watcher](https://github.com/olzhasar/pytest-watcher) relance pytest quand le code change :

```sh
ptw .
```

Pour tout langage, [watchexec](https://github.com/watchexec/watchexec) surveille les fichiers et lance une commande :

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/) fait un travail similaire avec une liste de fichiers sur stdin :

```sh
ls *.py | entr pytest -q
```

Cela fonctionne sans rien changer à votre agent. Le prix : les tests peuvent tourner au milieu d'une modification, et ils tournent deux fois si l'agent les lance aussi.

## Afficher les exécutions de votre agent

`zoshyt test` enveloppe une commande. La commande s'exécute comme d'habitude, avec la même sortie et le même code de sortie, et le résultat devient une carte dans le volet `zoshyt watch`.

```sh
zoshyt watch                # dans un second volet
zoshyt test pytest -q       # ce que l'agent exécute
```

La carte indique `✓ passed` quand le code de sortie est 0 et `✗ failed` sinon. Cela marche donc pour les tests, les linters et les builds. Après `Ctrl+C`, elle indique `interrupted`. L'exécution suivante de la même commande dans le même dossier remplace la carte, au bas du fil.

Pour pytest, cargo test, go test, vitest et jest, en cas d'échec, la carte indique jusqu'à 10 noms de tests ayant échoué et affiche jusqu'à 60 lignes sur le premier échec. Elle compte aussi les tests, sauf si la sortie laisse un doute. `go test` ne dit combien ont réussi qu'avec `-v`. Pour les autres commandes, la carte montre jusqu'à 60 lignes.

![Une carte de test qui indique failed, 2 of 4 tests, avec les noms des deux tests et l’assert en échec. En dessous, la carte après l’exécution suivante : passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "La carte de `pytest -q` avec deux tests en échec, et la carte qui l’a remplacée après la correction.")

Appuyez sur `z` pour ouvrir toute la sortie. Si une sortie dépasse 1 Mo, seuls le début et la fin sont conservés, et la carte n'a pas de décompte.

## Faire en sorte que l'agent l'utilise

Ajoutez une règle dans `AGENTS.md` ou `CLAUDE.md` :

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

Pour une ligne avec `&&` ou un pipe :

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

Le [texte complet pour votre agent](/docs/tell-your-agent/) permet aussi de désigner une carte et de dire « cet échec ».

Un agent peut oublier une règle. Si aucune carte n'apparaît, rappelez-la-lui.

## Ce qu'il faut savoir

- Les sorties sont enregistrées telles quelles dans `.zoshyt/`, avec les mots de passe ou les clés que la commande affiche. Elles restent sur votre ordinateur, et git ignore le dossier. Si git pouvait les voir, parce que le fichier ignore du dossier a été modifié ou que le fil est déjà suivi par git, `zoshyt test` n'enregistre aucune carte et affiche un avertissement.
- Une sortie occupe jusqu'à environ 1 Mo, toutes ensemble jusqu'à 50 Mo.
- Certains outils omettent les couleurs quand vous lancez `zoshyt test` à la main, parce que leur sortie passe par Zoshyt.
- Zoshyt fonctionne sous macOS et Linux, pas Windows.

## Que choisir

| Vous voulez | Utilisez |
|---|---|
| des tests après chaque enregistrement | le mode watch de votre lanceur |
| n'importe quelle commande quand des fichiers changent | watchexec ou entr |
| le résultat de ce que l'agent a exécuté | `zoshyt test` |
| un rapport qu'un autre outil peut lire | le rapport de votre lanceur, comme le [JUnit XML de pytest](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

Une carte ne garde que la dernière exécution d'une commande. Pour comparer plusieurs exécutions, enregistrez des rapports. Vous pouvez combiner ces méthodes : la surveillance des fichiers pour vos propres modifications, des cartes pour l'agent.

## Questions

### zoshyt test change-t-il la façon dont mes tests s'exécutent ?

La sortie et le code de sortie restent les mêmes. Il enregistre le résultat. Il prend une commande, pas une ligne destinée au shell.

### Faut-il que le volet soit ouvert ?

Non. `zoshyt test` fonctionne avec le volet fermé, et la carte est là quand vous l'ouvrez. S'il manque une carte, cherchez un avertissement dans la sortie de la commande.

### Est-ce que cela envoie mon code quelque part ?

Les cartes de test n'utilisent pas d'IA et ne sont envoyées nulle part. Le volet demande à GitHub le numéro de la dernière version, ce que vous pouvez désactiver avec `ZOSHYT_NO_UPDATE_CHECK=1`.
