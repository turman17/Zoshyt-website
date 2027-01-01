---
title: "Analyse de données avec Claude Code : un exemple"
description: "Analysez des données avec Claude Code dans un notebook en direct : un petit exemple avec tableau, corrélation et graphique."
h1: "Analyse de données avec Claude Code"
updated: 2027-01-02
---

Pour analyser des données avec Claude Code, donnez à l'agent un notebook partagé. Il ajoute des cellules, les exécute et garde les variables, pendant que vous vérifiez les tableaux et les graphiques à mesure qu'ils apparaissent. Cet exemple utilise des ventes inventées et Zoshyt, mais les mêmes habitudes valent avec n'importe quel outil de notebook.

## Pourquoi un notebook

Un script repart du début à chaque fois, et son graphique est un fichier qu'il faut ouvrir. Un notebook garde en mémoire les données chargées et place chaque résultat sous le code qui l'a produit. Vous pouvez vérifier une étape avant que la suivante ne s'appuie dessus.

## Préparation

Il vous faut macOS ou Linux, un terminal avec le protocole Kitty graphics et [Zoshyt](/docs/install/).

Partez d’un dossier neuf et vide :

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Lancez la dernière commande dans un volet à côté de Claude Code, dans le même dossier. Ajoutez ensuite le [texte pour le notebook](/docs/tell-your-agent/) aux instructions de votre projet, avec `shop.ipynb` comme nom de fichier.

## L'exemple

Les données sont inventées : une semaine de températures et de ventes de boissons glacées dans un café imaginaire. Vous pourriez demander : « Crée ces données et dis-moi si les boissons glacées suivent la température. »

### Cellule 1 : les données

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales
EOF
```

La commande affiche le numéro de la cellule et le tableau. Dans le volet, vous voyez le même tableau.

### Cellule 2 : un nombre

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

La corrélation est de 0.998, parce que les données ont été inventées pour paraître nettes. Les ventes réelles sont plus bruitées.

![Deux cellules de notebook dans le volet Zoshyt : un tableau avec sept jours, les températures et les ventes de boissons glacées, et le nombre 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Les cellules 1 et 2 dans le volet. Après `c`, les textes de `--about` remplacent le code.")

### Cellule 3 : un graphique

```sh
zoshyt add shop.ipynb --run --about "Fits a straight line and plots it with the sales." <<'EOF'
import numpy as np
import matplotlib.pyplot as plt

slope, start = np.polyfit(sales["temperature"], sales["iced"], 1)
fig, ax = plt.subplots()
ax.scatter(sales["temperature"], sales["iced"])
ax.plot(sales["temperature"], start + slope * sales["temperature"])
ax.set_xlabel("temperature, °C")
ax.set_ylabel("iced drinks")
plt.show()
print(f"{slope:.1f} more iced drinks per degree")
EOF
```

Cela a affiché `8.8 more iced drinks per degree`, et le graphique apparaît dans le volet. Appuyez sur `z` pour le voir en grand. L'agent peut aussi ouvrir l'image :

![Une cellule de notebook avec un nuage de points des boissons glacées en fonction de la température. Une droite passe près des sept points, de 34 boissons à 12 °C à 160 à 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "La cellule 3 dans le volet : les sept jours, la droite ajustée et le résultat affiché.")

```sh
zoshyt show shop.ipynb 3
```

La commande affiche le code, la sortie et le chemin d'un fichier PNG. Claude peut alors regarder le graphique au lieu de deviner ce qu'il montre.

## Vérifier le travail

- Lisez le code derrière un nombre surprenant. Appuyez sur `c` pour des explications en mots simples, mais vérifiez le code, car elles peuvent être fausses.
- Sélectionnez une cellule et dites « pourquoi cette ligne ? ». L'agent exécute `zoshyt show shop.ipynb --selected` pour la lire. Si vous avez ouvert un graphique avec `z`, la sortie marque ce graphique.
- Comparez deux versions d'un graphique : ouvrez la première avec `z`, épinglez-la avec `p`, exécutez la cellule modifiée, puis alternez entre les deux avec `space`.
- Corrigez une cellule avec `zoshyt edit`, puis relancez-la avec `zoshyt run shop.ipynb 3`.
- Avant de vous fier à un résultat, exécutez `zoshyt run shop.ipynb --all`. Cela démarre un kernel neuf, et les variables restantes ne peuvent plus aider. Si une cellule échoue, les résultats qui la suivent sont marqués `Earlier output`.

Sept jours d'un seul café prouvent peu. Une corrélation ne montre pas non plus que la chaleur cause les ventes. Demandez à l'agent ce qui pourrait l'expliquer autrement.

## Confidentialité

Le notebook s'exécute sur votre ordinateur. Claude Code est lui-même un service d'IA : ce que l'agent lit, sorties des cellules comprises, part chez le fournisseur que vous utilisez. Les explications, que `c` active, envoient le code des cellules, jamais les sorties, et seulement après que vous avez appuyé sur `y` pour l'autoriser. Lancez avec `--no-ai` pour les désactiver. Ne donnez pas à un agent des données que vous n'avez pas le droit de partager.

## Autres façons de faire

Claude Code peut aussi écrire des scripts et enregistrer les graphiques dans des fichiers ; voyez alors [les images dans Claude Code](/guides/images-in-claude-code/). Si vous écrivez surtout les cellules à la main, [euporie ou netbook](/guides/jupyter-in-the-terminal/) conviennent peut-être mieux. JupyterLab dans le navigateur est le bon outil pour les widgets interactifs.

## Questions

### Claude peut-il lire mon fichier CSV ?

Il peut lire les fichiers de votre projet avec ses outils, et le code d'une cellule peut les charger avec pandas. Dans les deux cas, le contenu peut être envoyé au fournisseur du modèle.

### Le notebook fonctionne-t-il ensuite dans Jupyter ?

Oui, c'est un `.ipynb` standard. Ne le gardez pas ouvert à la fois dans JupyterLab et dans Zoshyt, car l'un peut écraser l'autre.

### Faut-il un abonnement Claude pour Zoshyt ?

Non. Seules les explications ont besoin de la commande `claude`. Le notebook et le volet de surveillance fonctionnent sans elle.
