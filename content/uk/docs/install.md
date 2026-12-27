---
title: "Як встановити Zoshyt на macOS і Linux"
description: "Встановіть Zoshyt через Homebrew або uv, відкрийте панель поруч з агентом та оновлюйте чи видаляйте програму однією командою."
h1: "Встановлення Zoshyt"
updated: 2026-12-27
---

Встановіть Zoshyt на macOS або Linux через Homebrew чи uv. Потім запустіть `zoshyt watch` у теці свого проєкту, у панелі поруч з агентом. Для графіків потрібен термінал із протоколом Kitty graphics, а для запуску блокнотів додайте до проєкту `ipykernel`.

## Що потрібно

- macOS або Linux. Версії для Windows немає. У Linux програму перевірили на Debian 12, а зображення в терміналі kitty. Будемо вдячні за повідомлення про результати.
- Для графіків потрібен термінал із [протоколом Kitty graphics](https://sw.kovidgoyal.net/kitty/graphics-protocol/), наприклад Ghostty, kitty чи WezTerm. В інших терміналах, наприклад у Терміналі macOS, замість графіка буде один рядок, а клавіша `z` або клік відкриє графік у Перегляді чи, на Linux, у вашому переглядачі зображень. Через SSH є тільки цей рядок.
- Для блокнотів потрібен Python із `ipykernel` у вашому проєкті.

## Встановлення через Homebrew

```sh
brew trust turman17/tap        # один раз, нові версії Homebrew запитують дозвіл на сторонні репозиторії
brew install turman17/tap/zoshyt
```

[Homebrew](https://brew.sh) працює на macOS і Linux.

## Встановлення через uv

[uv](https://docs.astral.sh/uv/) також встановить Python, якщо у вас його немає.

```sh
uv tool install zoshyt
```

Щоб спробувати без встановлення, виконайте `uvx zoshyt watch` у своєму проєкті. Агент зможе користуватися Zoshyt лише після встановлення.

Якщо ви клонували репозиторій, виконайте в ньому `uv tool install .`.

## Додайте ядро блокнота

Клітинки виконуються в найближчому середовищі `.venv` у теці блокнота або вище. Додайте до нього `ipykernel` однією з цих команд.

```sh
uv add --dev ipykernel
# або
uv pip install ipykernel
```

Якщо `.venv` немає, Zoshyt використовує ядро Jupyter, указане в блокноті. Якщо ви користуєтеся лише `zoshyt watch`, пропустіть цей крок.

## Відкрийте першу панель

Розділіть термінал. У новій панелі перейдіть до свого проєкту й виконайте одну з команд.

```sh
zoshyt watch               # що агент створює в цьому проєкті
zoshyt open notes.ipynb    # або блокнот, файл може ще не існувати
```

Щоб спробувати без агента, виконайте ці команди в іншій панелі.

```sh
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
echo 'print("hello")' | zoshyt add notes.ipynb --run
```

Потім [розкажіть агенту](/docs/tell-your-agent/) про панель. Достатньо одного разу на проєкт.

## Використання в Herdr

[Herdr](https://herdr.dev) може відкрити панель за вас. Після встановлення Zoshyt додайте плагін.

```sh
herdr plugin install turman17/zoshyt
```

Призначте комбінацію клавіш у конфігурації Herdr.

```toml
[[keys.command]]
key = "prefix+y"
type = "plugin_action"
command = "turman17.zoshyt.watch"
description = "zoshyt: watch this project"
```

Комбінація відкриває `zoshyt watch` праворуч від активної панелі, у тій самій теці. Щоб закрити панель, натисніть `q`.

## Оновлення й видалення

| | Homebrew | uv |
|---|---|---|
| Оновити | `brew upgrade zoshyt` | `uv tool upgrade zoshyt` |
| Видалити | `brew uninstall zoshyt` | `uv tool uninstall zoshyt` |

Під час відкриття панель у фоновому режимі запитує в GitHub номер найновішого випуску. Якщо ваша версія старіша, зʼявляється повідомлення в один рядок. Запит не містить даних про вас чи ваш проєкт, але GitHub бачить вашу IP-адресу, як і в будь-якому запиті. Щоб вимкнути перевірку, задайте `ZOSHYT_NO_UPDATE_CHECK=1`.

## Наступні кроки

- [Спостереження за проєктом](/docs/watch/)
- [Робота з блокнотом із запущеним ядром](/docs/notebook/)
