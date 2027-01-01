---
title: "Présentez Zoshyt à votre agent : texte pour AGENTS.md"
description: "Installez le plugin Claude Code ou copiez un texte dans AGENTS.md pour que votre agent envoie notes et tests à Zoshyt."
h1: "Prévenez votre agent"
updated: 2027-01-02
---

Dans Claude Code, installez le plugin Zoshyt. Pour tout autre agent, collez une seule fois un court texte dans votre projet.

## Claude Code : installer le plugin

Le plugin apprend à Claude les commandes de Zoshyt, vous n'avez donc rien à coller. Exécutez ceci une seule fois :

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

Tapez ensuite `/zoshyt:watch` la première fois dans un projet. Claude publie une première note et, dès lors, il connaît le volet à chaque début de session dans ce projet. Pour un notebook, tapez `/zoshyt:notebook`. Le plugin se compose de [texte et d'un petit script](https://github.com/turman17/zoshyt/tree/main/claude-plugin).

## Autres agents : coller un texte

Collez une seule fois un court texte dans le `AGENTS.md` ou le `CLAUDE.md` de votre projet. Il indique à votre agent de code quelles commandes Zoshyt utiliser, pour que les notes, les résultats de tests et les cellules de notebook apparaissent dans votre volet. Les images et les fichiers Markdown que git n'ignore pas apparaissent sans lui.

Quel fichier utiliser :

- **Codex** lit [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- **Claude Code** lit `CLAUDE.md`, c'est donc l'emplacement sûr. Les versions récentes lisent aussi `AGENTS.md`, mais seulement s'il n'y a ni `CLAUDE.md` ni `CLAUDE.local.md` dans ce dossier ou au-dessus. Pour garder un seul texte pour plusieurs agents, écrivez-le dans `AGENTS.md` et mettez la ligne `@AGENTS.md` dans `CLAUDE.md` ([documentation de Claude Code](https://code.claude.com/docs/en/memory#agents-md)).
- **Un autre agent** : utilisez le fichier qu'il lit. Le texte est du Markdown simple.

Prenez la partie dont vous avez besoin : la première pour `zoshyt watch`, la seconde pour un notebook.

## Pour le volet de surveillance

Les blocs de texte ci-dessous restent en anglais, car ce sont les agents qui les lisent.

````markdown
## Watch pane
I watch this project in a zoshyt pane. New images, Markdown files and Mermaid files
(`.mmd`) appear there by themselves.
- Post a short note when you try something, and when you decide: what, why, and the result. Put a
  formula where it helps, between `$$` on lines of its own:
  ```sh
  zoshyt post <<'EOF'
  Trying ridge regression, because the features are correlated:

  $$\hat\beta = (X^T X + \lambda I)^{-1} X^T y$$
  EOF
  ```
- Where a picture explains better than words, such as a flow, a design or a plan, put a `mermaid`
  code block in the note.
- Show an image, a diagram or a Markdown file that git ignores: `zoshyt post build/plot.png`.
- Put `zoshyt test` in front of commands that run tests, a linter or a build, such as
  `zoshyt test pytest -q`. It passes on the output and the exit code, and I see the result. With
  `&&`, a pipe or a variable in front (`CI=1 …`): `zoshyt test bash -c '…'`.
- When I say "this image", "this card", "this note" or "this failure", run
  `zoshyt show --selected .` first: it prints the text of the note, the path of the file to open, or
  the result of the run with its failures and the path of the whole output.
````

## Pour le notebook

````markdown
## Notebook
I watch `notes.ipynb` in a zoshyt pane. Use these commands and do not edit the file directly.
- Add and run a cell (prints its number, then its output):
  ```sh
  zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
  print("hello")
  EOF
  ```
- Add text: `zoshyt add notes.ipynb --markdown`, with the text on stdin. Where a picture explains
  better, such as a flow or a design, put a `mermaid` code block in it.
- Fix cell 3: numbers shift when I add a cell, so get its id with
  `zoshyt show notes.ipynb 3 --with-id` and check that it is the cell you mean. Then
  `zoshyt edit notes.ipynb 3 --if-id=ID` with the new source on stdin, and
  `zoshyt run notes.ipynb 3 --if-id=ID`. An error that the cell does not have the id means that
  nothing was changed or run: it names the number to use now. Editing keeps the id. Leave
  `--if-id` out only for a cell with `no saved id`.
- Whenever you add or edit a code cell, pass `--about` with 1-3 plain sentences, without code, that
  say what it does.
- See cell 3 with its plots: `zoshyt show notes.ipynb 3` prints the paths of PNG files; open them.
- When I say "this cell", "this chart" or "this table", I mean the cell selected in my pane. Run
  `zoshyt show notes.ipynb --selected` first: it prints that cell with its number and plots. If I
  opened one plot over the pane, its line starts with `[selected plot:`, and I mean that one.
- Variables persist between cells. `zoshyt run notes.ipynb --all` starts afresh.
````

## Vérifier que cela fonctionne

Redémarrez votre agent pour qu'il lise les nouvelles instructions. Demandez-lui ensuite de publier une note disant ce qu'il va faire. La note doit apparaître dans votre volet. Sinon, vérifiez ceci :

- Le volet exécute `zoshyt watch` dans le même dossier de projet.
- L'agent a le droit d'exécuter des commandes shell.
- Le texte est dans le fichier d'instructions que lit votre agent. Avec plusieurs volets ouverts, `--selected` utilise celui où vous avez déplacé la sélection en dernier.

## Pourquoi le texte demande ces choses

`--about` enregistre une explication simple avec chaque cellule. Vous pouvez alors appuyer sur `c` et lire ce que fait le code sans requête séparée à une IA. `zoshyt test` conserve la sortie et le code de sortie de la commande, donc votre agent lit le même résultat qu'avant. `--selected` permet de désigner quelque chose à l'écran au lieu de le décrire. `--if-id` empêche l'agent de modifier la mauvaise cellule après que vous en avez ajouté une avec `b`.

Vous avez collé le texte pour le notebook avant la version 0.2.0 ? Remplacez-le par celui ci-dessus, car l'ancien texte n'utilise pas les id. Les anciennes commandes fonctionnent toujours.

Adaptez la formulation à votre projet. Par exemple, nommez votre propre commande de test, ou retirez la règle sur les formules si vous n'en avez jamais besoin. Les instructions guident l'agent sans le contraindre, il peut donc parfois oublier une règle. Rappelez-la-lui s'il manque une note ou une carte de test.

Voir aussi : [surveiller un projet](/docs/watch/) et [le notebook en direct](/docs/notebook/).
