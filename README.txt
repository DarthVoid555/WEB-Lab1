# To-Do App

**Автор:** ФИО, группа  
**Node.js:** v20.x

## Описание
Учебное приложение To-Do на Vue 3 + Vite + Pinia + Vue Router с TypeScript,
учётными записями и сохранением в localStorage.

## Установка и запуск
\`\`\`bash
npm ci
npm run dev        # dev-сервер
npm run preview    # превью собранной версии
\`\`\`

## Проверки
\`\`\`bash
npm run type-check   # vue-tsc + tsc (проверка типов, не собирает)
npm run lint         # ESLint
npm run lint:fix     # автоисправление ESLint
npm run format       # форматирование Prettier
npm run format:check # проверка форматирования
npm run check        # type-check + lint + format:check
npm run build        # check + vite build
\`\`\`

**Чем отличается `type-check` от сборки Vite?**  
Vite при сборке только транспилирует TypeScript в JavaScript (через esbuild),
не проверяя типы. `vue-tsc` и `tsc` выполняют полную проверку типов, включая
шаблоны Vue, и останавливают сборку при ошибках.

## Опубликованная версия
<ссылка на GitHub Pages / Netlify / Vercel>

## Сценарий проверки
1. Открыть `/register`, создать пользователя `test`, пароль `123`.
2. Добавить 2 задачи, отметить одну выполненной.
3. Выйти, зайти снова — задачи сохранены.
4. Перейти по прямой ссылке `/todo` без авторизации — редирект на `/login`.