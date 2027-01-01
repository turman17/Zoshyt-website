---
title: "Інструкції Zoshyt для агента в AGENTS.md"
description: "Встановіть плагін для Claude Code або скопіюйте текст до AGENTS.md, щоб агент показував у Zoshyt нотатки й тести."
h1: "Розкажіть агенту про Zoshyt"
updated: 2027-01-02
---

У Claude Code встановіть плагін Zoshyt. Для будь-якого іншого агента один раз вставте короткий текст у свій проєкт.

## Claude Code: встановіть плагін

Плагін сам пояснює Claude команди Zoshyt, тож нічого вставляти не потрібно. Виконайте один раз:

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

Потім уперше в кожному проєкті введіть `/zoshyt:watch`. Claude опублікує першу нотатку і відтоді знатиме про панель на початку кожного сеансу в цьому проєкті. Для блокнота введіть `/zoshyt:notebook`. Плагін складається з [тексту й одного невеликого скрипта](https://github.com/turman17/zoshyt/tree/main/claude-plugin).

## Інші агенти: вставте текст

Один раз вставте короткий текст у `AGENTS.md` або `CLAUDE.md` свого проєкту. Він підкаже агенту команди Zoshyt, щоб нотатки, результати тестів і клітинки блокнота зʼявлялися у вашій панелі. Зображення й файли Markdown, які git не ігнорує, зʼявляються й без цих інструкцій.

Виберіть файл за своїм агентом.

- **Codex** читає [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- **Claude Code** читає `CLAUDE.md`, тож у цьому файлі можна надійно зберігати інструкції. Нові версії також читають `AGENTS.md`, але лише якщо в поточній теці та в усіх батьківських теках немає ні `CLAUDE.md`, ні `CLAUDE.local.md`. Щоб використовувати один текст для кількох агентів, запишіть його в `AGENTS.md` і додайте рядок `@AGENTS.md` до `CLAUDE.md` ([документація Claude Code](https://code.claude.com/docs/en/memory#agents-md)).
- Для **іншого агента** використовуйте файл, який він читає. Текст написано звичайним Markdown.

Використайте потрібну частину. Перша для `zoshyt watch`, друга для блокнота.

## Для панелі спостереження

Блоки інструкцій нижче залишено англійською, оскільки їх читають агенти.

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

## Для блокнота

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

## Перевірте, чи все працює

Перезапустіть агента, щоб він прочитав нові інструкції. Попросіть його надіслати в панель нотатку про наступний крок. Вона має зʼявитися у вашій панелі. Якщо її немає, перевірте наведені нижче умови.

- У панелі запущено `zoshyt watch` у тій самій теці проєкту.
- Агент має дозвіл виконувати команди оболонки.
- Текст є у файлі інструкцій, який читає агент. Якщо відкрито кілька панелей, `--selected` використовує ту, у якій ви востаннє змінювали виділення.

## Навіщо ці інструкції

Прапорець `--about` зберігає просте пояснення для кожної клітинки. Натисніть `c`, щоб прочитати, що робить код, без окремого запиту до ШІ. Команда `zoshyt test` зберігає вивід і код завершення команди, тож агент читає той самий результат, що й раніше. Прапорець `--selected` дає змогу вказати на потрібне на екрані без опису. Прапорець `--if-id` не дає агенту змінити не ту клітинку після того, як ви додали нову клавішею `b`.

Ви вставили текст для блокнота до версії 0.2.0? Замініть його наведеним вище, бо старіший текст не використовує id. Старі команди й далі працюють.

Пристосуйте текст до свого проєкту. Наприклад, укажіть власну команду тестування або вилучіть правило про формули, якщо вони вам ніколи не потрібні. Агент може іноді забути правило, бо інструкції лише скеровують його. Нагадайте про них, якщо немає нотатки або картки тесту.

Дивіться також [спостереження за проєктом](/docs/watch/) і [блокнот із запущеним ядром](/docs/notebook/).
