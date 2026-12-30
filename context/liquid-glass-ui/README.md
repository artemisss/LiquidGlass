# Liquid Glass UI — локальный контекст

Снимок от 30 декабря 2026 года. Источник документации — [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs/), текущая опубликованная версия по changelog — v4.0.7. Исходники взяты из [GitHub](https://github.com/bilalgursen/liquid-glass/tree/64e81488d06060c6e5d3a4625a25d8fcf31afc0b) на коммите `64e81488d06060c6e5d3a4625a25d8fcf31afc0b`. Лицензия [MIT](LICENSE).

## Что читать и использовать

| Файл | Назначение |
| --- | --- |
| [llms.txt](llms.txt) | Официальный индекс и правила для AI |
| [llms-full.txt](llms-full.txt) | Полная англоязычная документация, 4 вводных раздела и 22 раздела компонентов с API и примерами |
| [changelog.md](changelog.md) | История изменений |
| [skill/SKILL.md](skill/SKILL.md) | Официальное руководство для агентов |
| [skill/references/layout.md](skill/references/layout.md) | Правила компоновки экранов |
| [skill/references/components.md](skill/references/components.md) | Примеры компонентов |
| [source/components/liquid-glass](source/components/liquid-glass) | Полное дерево исходников библиотеки, включая движок, шейдеры и controls |
| [source/package.json](source/package.json) | Зависимости исходного проекта |
| [source/styles.css](source/styles.css) | Стили сайта upstream для справки |

## Применение

Для React используйте оригинальные файлы библиотеки и документированные параметры. Требуются React 19, Tailwind CSS v4 и алиас `@/`. Установка полного набора в подходящий React-проект:

```sh
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json
```

Проверяйте зависимости по странице конкретного компонента и текущему registry. Локальная копия исходников и skill предназначена для чтения и выбора компонентов. Интеграция, установка зависимостей и сборка выполняются в целевом приложении.

В репозитории upstream также присутствуют `glass-carousel.tsx` и `glass-counter.tsx`. Они сохранены вместе с остальными исходниками. Публичный индекс содержит 22 документированных позиции; состав файлов исходников шире.

При обновлении контекста заново скачайте `llms.txt`, `llms-full.txt`, `changelog.md`, проверьте соответствие заголовков полному индексу и обновите исходники и skill из одного зафиксированного коммита. Сохраняйте лицензию и ссылку на коммит.
