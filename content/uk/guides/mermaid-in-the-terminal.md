---
title: "Як переглядати діаграми Mermaid у терміналі"
description: "Три способи переглянути Mermaid без браузера: текст у mermaid-ascii, PNG із mermaid-cli або панель спостереження."
h1: "Діаграми Mermaid у терміналі"
updated: 2026-12-26
---

Виберіть один із трьох способів перегляду діаграм Mermaid у терміналі. Перетворіть діаграму на текстові символи через mermaid-ascii, створіть і відкрийте PNG через mermaid-cli або тримайте відкритою панель `zoshyt watch`, яка малює нові діаграми. Для тексту підтримка зображень не потрібна, а для графіки потрібен відповідний термінал.

## Приклад діаграми

Збережіть приклад у файлі `flow.mmd`.

```mermaid
flowchart LR
    A[Order] --> B{Milk left?}
    B -->|yes| C[Make drink]
    B -->|no| D[Buy milk]
    D --> C
```

![A flowchart from left to right: Order leads to the question Milk left?. Yes leads to Make drink, no leads to Buy milk and then to Make drink.](/images/mermaid-in-the-terminal/mermaid-flowchart-drawn-in-the-terminal.webp "The sample as Zoshyt draws it, in the colors of a dark terminal.")

## Спосіб 1. Діаграма із символів

[mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) малює діаграми символами псевдографіки.

```sh
mermaid-ascii --file flow.mmd
```

Підтримка зображень не потрібна, тож спосіб працює і через SSH. Інструмент підтримує не всі типи діаграм Mermaid. Перевірте в README, чи є потрібний.

## Спосіб 2. Згенеруйте PNG і перегляньте його

[mermaid-cli](https://github.com/mermaid-js/mermaid-cli) є інструментом командного рядка проєкту Mermaid. Він генерує файли SVG, PNG або PDF.

```sh
npm install -g @mermaid-js/mermaid-cli
mmdc -i flow.mmd -o flow.png -t dark -b transparent
```

Потім перегляньте PNG, наприклад через [timg](https://github.com/hzeller/timg) або [chafa](https://github.com/hpjansson/chafa).

```sh
timg flow.png
```

Отримаєте файл зображення, який також можна вставити в документ або pull request. Після кожної зміни треба виконувати дві команди.

## Спосіб 3. Панель, яка показує діаграми в міру змін

[Zoshyt](/docs/install/) стежить за проєктом. Поки панель відкрита, він відображає діаграми зі створених або змінених файлів `.mmd`, `.mermaid` і блоків коду `mermaid` у файлах Markdown.

```sh
zoshyt watch
```

Тримайте панель відкритою поруч із редактором або агентом. Ви також можете надіслати діаграму в нотатці.

````sh
zoshyt post <<'EOF'
```mermaid
flowchart LR
    A[Order] --> B[Make drink]
```
EOF
````

![A note in the Zoshyt pane with two boxes, Order and Make drink, joined by an arrow.](/images/mermaid-in-the-terminal/mermaid-diagram-in-a-zoshyt-note.webp "The note from this command: the pane shows the diagram, not its code.")

Натисніть `z`, щоб розгорнути текст із діаграмою на всю панель. Некоректна діаграма залишається кодом із рядком про причину.

Перевірено блок-схеми, діаграми послідовностей, класів і станів, ER-діаграми, діаграми Ганта й мапи думок. Потрібен термінал із протоколом Kitty graphics, наприклад Ghostty, kitty чи WezTerm. Без підтримки зображень діаграми залишаються кодом. У Linux також потрібен поширений шрифт, наприклад DejaVu Sans. Зображення в терміналі Linux ще не перевіряли. Версії для Windows немає.

## Який розмір діаграми підходить

Панель термінала невелика, тому й діаграми краще робити невеликими. Блок-схему з кількома блоками легко читати. Широка діаграма послідовності з багатьма учасниками може зменшитися так, що підписи важко розібрати. Розбийте великий задум на дві-три діаграми за окремими питаннями. Вузькій панелі пасує `flowchart TD`, який розташовує блоки згори вниз. Короткі підписи теж допомагають, бо довгий текст розширює кожен блок і зменшує всю діаграму.

![The sample flowchart from top to bottom in a narrow pane, with labels that are easy to read.](/images/mermaid-in-the-terminal/mermaid-flowchart-top-to-bottom-in-a-narrow-pane.webp "The same sample with `flowchart TD`, in a pane only 26 characters wide.")

## Коли краще скористатися браузером

Іноді зручніше вийти за межі термінала. GitHub [відображає блоки Mermaid](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) у файлах Markdown, задачах і pull request. Щоб поділитися діаграмою з командою, достатньо надіслати зміни. Синтаксис описано на [сайті Mermaid](https://mermaid.js.org).

## Порівняння способів

| Спосіб | Потрібна підтримка зображень | Автоматичне оновлення | Результат |
|---|---|---|---|
| mermaid-ascii | Ні | Ні | Текст |
| mermaid-cli і програма перегляду | Для чіткого зображення | Ні | SVG, PNG, PDF |
| zoshyt watch | Так | Так | Зображення в панелі |
| GitHub | Ні, використовує браузер | Після надсилання змін | Вебсторінка |

## Діаграми від агента

Агенти на зразок Claude Code часто пояснюють задум блоком Mermaid. Щоб побачити зображення, попросіть агента зберегти його у файлі `.mmd` або показати через `zoshyt post`. У [тексті для агента](/docs/tell-your-agent/) запропоновано додавати в нотатки діаграми, коли зображення пояснює краще за слова.

## Запитання

### Чи можна переглядати Mermaid без Node?

Так. mermaid-ascii постачається як виконуваний файл, а Zoshyt встановлюється через Homebrew або uv. mermaid-cli встановлюється через npm.

### Чому діаграма в Zoshyt залишається кодом?

Діаграма може бути некоректною або завеликою, термінал може не підтримувати зображення, а в Linux може бракувати поширеного шрифту. Якщо термінал не підтримує зображення, повідомлення немає. В інших випадках причина зʼявляється в окремому рядку.

### Чи підтримуються власні кольори?

Zoshyt використовує кольори термінала. Тема чи кольори, задані в самій діаграмі, зберігаються.
