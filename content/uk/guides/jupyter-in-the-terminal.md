---
title: "Jupyter у терміналі: інструменти для .ipynb"
description: "Порівняйте euporie, netbook, Zoshyt та інші способи запускати, редагувати й читати блокноти Jupyter у терміналі."
h1: "Блокноти Jupyter у терміналі"
updated: 2026-12-26
---

Jupyter можна запускати в терміналі без браузера. Для ручного редагування блокнотів є euporie і netbook. Zoshyt підійде, коли агент пише й виконує клітинки, а ви спостерігаєте. Щоб перетворити блокнот на скрипт або Markdown, скористайтеся nbconvert. Для графіків потрібен термінал із підтримкою зображень.

## Коротке порівняння

| Інструмент | Для чого підходить | Редагування в програмі |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | Повноцінне робоче середовище Jupyter у терміналі | Так |
| [netbook](https://github.com/lyovushka/netbook) | Робота як у класичному блокноті | Так |
| [Zoshyt](https://github.com/turman17/zoshyt) | Спільне ядро з агентом для програмування | Ні |
| [nbtui](https://github.com/chentoast/nbtui) | Читання збережених блокнотів. Архівовано, остання зміна у 2021 році | Ні |
| [nbconvert](https://github.com/jupyter/nbconvert) | Перетворення блокнота в інший формат | Ні |

## euporie

euporie позиціонує себе як інтерактивне обчислювальне середовище Jupyter у терміналі. Має програму для блокнотів, консоль, засіб попереднього перегляду й центр керування. У [README](https://github.com/joouha/euporie) його пропонують для серверів із доступом через SSH і контейнерів.

Виберіть його, якщо самі пишете й редагуєте клітинки та хочете мати додаткові засоби, наприклад консоль.

## netbook

netbook прагне відтворити роботу класичного Jupyter Notebook. У [README](https://github.com/lyovushka/netbook) наведено підтримку зображень у kitty, iTerm2, WezTerm, Ghostty та інших терміналах. Там є й спосіб спробувати його без встановлення.

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

Виберіть його, якщо знаєте клавіші класичного блокнота й хочете користуватися ними в терміналі.

## Zoshyt

У Zoshyt інше призначення. Ви тримаєте його відкритим у панелі, а агент змінює блокнот командами оболонки.

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![A notebook cell in the Zoshyt pane: Python code that makes a table with pandas, and the table with seven rows below it.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "A cell and its output in the pane, from the data analysis example.")

Ви й агент користуєтеся спільним ядром Python. Клітинку можна виконати клавішею `r`, але редагувати клітинки всередині панелі не можна. Програма працює на macOS і Linux та підтримує лише ядра Python. Графіки відображаються в терміналах із протоколом Kitty graphics. Віджети й вивід HTML або LaTeX не підтримуються.

![The agent and the Zoshyt pane both point to one kernel, and the kernel points to the file notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "The agent and you use the same kernel, so you see the same variables. Outputs are saved in the notebook file.")

Виберіть Zoshyt, якщо хочете бачити, що агент робить у блокноті. Усі клавіші наведено в документації [блокнота із запущеним ядром](/docs/notebook/).

## Перегляд блокнота без редагування

Щоб швидко переглянути вміст, окрема програма може не знадобитися. [nbconvert](https://github.com/jupyter/nbconvert) перетворює блокнот на Markdown або скрипт.

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

nbtui є програмою перегляду, яка показує графіки в kitty. Її репозиторій архівовано, остання зміна була у 2021 році, тож оновлень із виправленнями не очікується.

## Jupyter через SSH

Якщо код на сервері, термінальний інструмент дозволяє обійтися без перенаправлення портів, потрібного для браузера. Встановіть інструмент на сервері поруч із середовищем Python. Зображення передаються як термінальна графіка. Її має підтримувати ваш локальний термінал.

![A server holds the notebook and the kernel. Data goes over SSH to a terminal, which shows a plot.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "The notebook and its kernel stay on the server. Your own terminal draws the plot.")

У tmux підтримка зображень залежить від інструмента й налаштувань tmux. У README netbook зазначено, що tmux працює після налаштування.

## Git і файли блокнотів

Роботу в терміналі часто поєднують із git. Файл `.ipynb` має формат JSON і може містити вивід, зокрема графіки, тому diff може бути довгим. Переглядайте, що додаєте до коміту. Для зручного перегляду перетворіть блокнот на скрипт через nbconvert і порівняйте скрипти. Перед надсиланням змін перевірте вивід на ключі та приватні дані, бо вони зберігаються у файлі.

## Що врахувати перед вибором

- Редагуєте клітинки вручну? Виберіть euporie або netbook.
- Редагуванням займається агент? Виберіть Zoshyt.
- Потрібні R чи Julia? Zoshyt підтримує лише Python, тож скористайтеся іншим інструментом.
- Потрібні інтерактивні віджети? Користуйтеся JupyterLab у браузері.

JupyterLab не враховує блокування файлів у Zoshyt. Якщо відкрити той самий блокнот в обох програмах, одна може перезаписати зміни іншої.

## Запитання

### Чи можна використати наявний файл .ipynb?

Так. Ці інструменти читають стандартні файли блокнотів. Zoshyt зберігає файл як звичайний `.ipynb`, тож пізніше його можна відкрити в Jupyter.

### Чи працюють графіки в кожному терміналі?

Потрібен термінал із підтримкою зображень. Для Zoshyt це протокол Kitty graphics. Без нього графік замінюється однорядковою заглушкою. Дивіться [термінали з підтримкою зображень](/articles/terminals-that-show-images/).

### Чи потрібно встановлювати Jupyter?

Для роботи Zoshyt достатньо `ipykernel` у вашому проєкті. Вебзастосунок JupyterLab не обовʼязковий.

```sh
uv add --dev ipykernel
```
