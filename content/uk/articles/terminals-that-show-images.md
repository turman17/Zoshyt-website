---
title: "Термінали з підтримкою зображень: Kitty, Sixel, iTerm2"
description: "Які термінали показують зображення та які протоколи вони підтримують: Kitty graphics, Sixel чи вбудовані зображення iTerm2."
h1: "Термінали з підтримкою зображень"
updated: 2026-12-26
---

Термінали показують зображення через три основні протоколи: Kitty graphics, Sixel і вбудовані зображення iTerm2. Ghostty і kitty використовують протокол Kitty, iTerm2 і WezTerm підтримують кілька протоколів, а Windows Terminal підтримує Sixel. Програма має використовувати протокол, який розуміє ваш термінал.

## Три протоколи

**Kitty graphics** походить із термінала kitty. Програма надсилає пікселі спеціальними керівними послідовностями. На [сторінці протоколу](https://sw.kovidgoyal.net/kitty/graphics-protocol/) перелічено й інші термінали, що його підтримують.

**Sixel** є давнішим форматом, який кодує зображення текстовими символами. Інструменти на зразок [chafa](https://github.com/hpjansson/chafa) можуть створювати термінальну графіку, зокрема в цьому форматі.

**Вбудовані зображення iTerm2** використовують власну [керівну послідовність](https://iterm2.com/documentation-images.html) iTerm2. Для показу зображень є скрипт `imgcat`.

Протоколи не взаємозамінні. Інструмент, який виводить лише Kitty graphics, не зможе показати зображення в терміналі, що розуміє лише Sixel.

![A program sends Kitty graphics to a terminal that knows Kitty, and a plot appears. Another sends Sixel to the same kind of terminal, and there is no picture.](/images/terminals-that-show-images/terminal-graphics-protocol-must-match.svg "The picture appears only if the program and the terminal use the same protocol.")

## Які протоколи підтримують термінали

| Термінал | Kitty graphics | Sixel | Зображення iTerm2 |
|---|---|---|---|
| kitty | так | ні | |
| Ghostty | так | ні | |
| WezTerm | так | так, експериментально | так |
| iTerm2 | так | так | так |
| Konsole | так | так | |
| Warp | так | ні | так |
| foot | | так | |
| Windows Terminal (версія 1.22 і новіші) | | так | |
| xterm | | так | |
| Термінал VS Code | | так, після налаштування | |

Порожня клітинка означає, що підтримку не підтверджено.

Підтримку Kitty graphics наведено зі [сторінки протоколу kitty](https://sw.kovidgoyal.net/kitty/graphics-protocol/), а стан підтримки Sixel узято з [Are We Sixel Yet?](https://www.arewesixelyet.com/). У [переліку можливостей WezTerm](https://wezterm.org/features.html) є всі три протоколи. Підтримку Sixel у Windows Terminal [оголосили з виходом версії 1.22](https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-22-release/).

За даними Are We Sixel Yet?, для VS Code потрібно ввімкнути `terminal.integrated.enableImages`. Там же вказано, що Terminal.app від Apple і GNOME Terminal не підтримують Sixel.

## Перевірте свій термінал

Найшвидша перевірка: відкрийте будь-який файл PNG у програмі перегляду.

```sh
kitten icat photo.png        # у kitty
wezterm imgcat photo.png     # у WezTerm
timg photo.png               # сам вибирає спосіб
viu photo.png                # сам вибирає спосіб
```

[timg](https://github.com/hzeller/timg) і [viu](https://github.com/atanunq/viu) використовують блокові символи, якщо не знаходять доступного протоколу. Грубе зображення з блоків означає, що інструмент не знайшов такого протоколу.

## Мультиплексори й SSH

Через SSH зображення передаються керівними послідовностями, тож малює їх ваш локальний термінал. На віддаленій машині достатньо програми, яка надсилає ці послідовності.

tmux працює між програмою й терміналом. Документація kitty попереджає, що протокол може не працювати в tmux або screen, якщо мультиплексор його не підтримує. У `kitten icat` є режим наскрізного передавання. За даними Are We Sixel Yet?, tmux підтримує Sixel, якщо його зібрано з `--enable-sixel`. За тим самим джерелом, Zellij підтримує Sixel із випуску 0.31.0.

![Two rows, each with a program, tmux and a terminal. In the first, tmux passes the picture on and a plot appears. In the second it does not, and the terminal stays empty.](/images/terminals-that-show-images/terminal-images-through-tmux.svg "tmux has to pass the picture on. If it does not, your terminal never gets it.")

Якщо в мультиплексорі зображення зникають, перевірте показ поза ним.

## Що це означає для агентів

За [журналом змін](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) Claude Code додав мініатюри в повноекранному режимі в Ghostty, kitty та iTerm2. Обмеження наведено в посібнику [про зображення в Claude Code](/guides/images-in-claude-code/).

[Zoshyt](/docs/install/) є панеллю поруч з агентом і потребує протоколу Kitty graphics для показу графіків. Для нього вказано Ghostty, kitty й WezTerm. Інші термінали зі стовпця Kitty теж можуть працювати, але їх не перевіряли. Без цього протоколу графік замінюється однорядковою заглушкою. Zoshyt працює на macOS і Linux. У Linux зображення ще не перевіряли в терміналі.

## Як вибрати термінал

- Для протоколу Kitty підійдуть kitty, Ghostty, WezTerm, iTerm2, Konsole або Warp.
- Для старих інструментів із Sixel підійдуть WezTerm, iTerm2, Konsole, foot, xterm або Windows Terminal.
- Якщо переважно працюєте через SSH у tmux, перевірте саме своє налаштування, перш ніж покладатися на нього.

Підтримка зображень є лише одним із критеріїв вибору термінала. Якщо вас влаштовує поточний, може вистачити програми перегляду з резервним текстовим режимом.

## Запитання

### Чому термінал показує дивні символи замість зображення?

Можливо, програма використала протокол, якого ваш термінал не розуміє. Скористайтеся програмою перегляду, яка за потреби показує блокові символи, або виберіть термінал із таблиці.

### Що краще, Sixel чи Kitty?

Це залежить від ваших інструментів. Перевірте, який протокол використовує програма, і виберіть термінал, що його розуміє. WezTerm, iTerm2 і Konsole підтримують обидва.

### Чи можна показувати зображення в терміналі VS Code?

Sixel запрацює після ввімкнення згаданого налаштування. Інструменту, який потребує протоколу Kitty, може не вдатися намалювати зображення.
