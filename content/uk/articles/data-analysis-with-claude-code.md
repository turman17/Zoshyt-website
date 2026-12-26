---
title: "Аналіз даних із Claude Code на прикладі"
description: "Проаналізуйте дані з Claude Code у спільному блокноті на простому прикладі з таблицею, кореляцією й графіком."
h1: "Аналіз даних із Claude Code"
updated: 2026-12-26
---

Для аналізу даних із Claude Code дайте агенту спільний блокнот. Він додає й виконує клітинки, ядро зберігає змінні, а ви переглядаєте таблиці й графіки, щойно ті зʼявляються. У цьому прикладі використано вигадані дані продажів і Zoshyt. Такий спосіб роботи підійде для будь-якого інструмента з блокнотами.

## Навіщо потрібен блокнот

Скрипт щоразу запускається спочатку, а графік зберігається у файлі, який треба відкрити. Блокнот тримає завантажені дані в памʼяті й показує кожен результат під відповідним кодом. Ви можете перевірити крок, перш ніж рухатися далі.

## Підготовка

Потрібні macOS або Linux, термінал із протоколом Kitty graphics і [Zoshyt](/docs/install/).

```sh
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Другу команду виконайте в панелі поруч із Claude Code. Додайте до інструкцій проєкту [текст для блокнота](/docs/tell-your-agent/), указавши імʼя файлу `shop.ipynb`.

## Приклад

Дані вигадані. Це тиждень вимірювань температури й продажів холодних напоїв у вигаданій кавʼярні. Можете попросити «Створи ці дані й скажи, чи залежать продажі холодних напоїв від температури».

### Клітинка 1. Дані

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales.to_csv("sales.csv", index=False)
sales
EOF
```

Команда друкує номер клітинки й таблицю. У панелі ви бачите ту саму таблицю.

### Клітинка 2. Одне число

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

Кореляція дорівнює 0,998, бо дані навмисно підібрано так, щоб залежність була чіткою. У реальних продажах більше випадкових коливань.

![Two notebook cells in the Zoshyt pane: a table with seven days, temperatures and iced drink sales, and the number 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "Cells 1 and 2 in the pane. After `c`, the `--about` texts stand in place of the code.")

### Клітинка 3. Графік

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

Команда надрукувала `8.8 more iced drinks per degree`, а графік зʼявився в панелі. Натисніть `z`, щоб збільшити його. Агент теж може відкрити зображення.

![A notebook cell with a scatter plot of iced drinks against temperature. A straight line runs close to all seven points, from 34 drinks at 12 °C to 160 at 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "Cell 3 in the pane: the seven days, the fitted line and the printed result.")

```sh
zoshyt show shop.ipynb 3
```

Команда друкує вихідний код, вивід і шлях до файлу PNG. Claude може переглянути сам графік і перевірити, що на ньому зображено.

## Перевірте результати

- Прочитайте код, який дав несподіване число. Натисніть `c`, щоб побачити пояснення простими словами, але перевіряйте їх за кодом, бо в поясненнях бувають помилки.
- Виберіть клітинку й запитайте «Навіщо цей рядок?». Для читання агент виконає `zoshyt show shop.ipynb --selected`.
- Виправте клітинку командою `zoshyt edit` і виконайте її знову командою `zoshyt run shop.ipynb 3`.
- Перш ніж довіряти результату, виконайте `zoshyt run shop.ipynb --all`. Команда запускає нове ядро, тож змінні з попередніх виконань не вплинуть на результат.

Дані однієї кавʼярні за сім днів мало що доводять. Кореляція також не доводить, що тепло є причиною зростання продажів. Запитайте агента про інші можливі пояснення.

## Конфіденційність

Блокнот працює на вашому компʼютері. Claude Code є сервісом ШІ, тому прочитане агентом, зокрема вивід клітинок, надходить до вашого постачальника. Пояснення через `c` надсилають лише код. Щоб вимкнути їх, запустіть блокнот із прапорцем `--no-ai`. Передавайте агенту лише ті дані, якими вам дозволено ділитися.

## Інші способи

Claude Code також може писати скрипти й зберігати графіки у файлах. Тоді дивіться [зображення в Claude Code](/guides/images-in-claude-code/). Якщо редагуєте клітинки вручну, вам можуть краще підійти [euporie або netbook](/guides/jupyter-in-the-terminal/). Для інтерактивних віджетів підійде JupyterLab у браузері.

## Запитання

### Чи може Claude прочитати мій файл CSV?

Claude може читати файли проєкту своїми інструментами, а код клітинки може завантажувати їх через pandas. В обох випадках вміст може надійти постачальнику моделі.

### Чи можна потім відкрити блокнот у Jupyter?

Так, це стандартний `.ipynb`. Відкривайте його лише в одній програмі за раз, бо JupyterLab і Zoshyt можуть перезаписати зміни одне одного.

### Чи потрібна Zoshyt підписка на Claude?

Команда `claude` потрібна лише для пояснень. Блокнот і панель спостереження працюють без неї.
