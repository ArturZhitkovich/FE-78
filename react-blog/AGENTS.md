# react-blog

## Стек
- React 19 + TypeScript, Vite 8
- UI — MUI 9, стили — SCSS Modules (`Имя.module.scss`). Без Tailwind и inline-стилей
- Состояние — Redux Toolkit, запросы — RTK Query (`src/store/api`)
- Роутинг — React Router 8, импорт только из `react-router` (не `react-router-dom`)
- Формы — Formik + Yup
- Тесты — Vitest + Testing Library + MSW, E2E — Playwright

## Правила
- Только функциональные компоненты и хуки
- Компонент — папка `src/components/Имя/` с `Имя.tsx` и `Имя.module.scss`
- Адреса страниц — только через `PATHS` из `src/paths.ts`
- Цвета — из темы MUI: в `sx` через `theme`, в SCSS через `var(--mui-palette-…)`
- Адрес API — из `import.meta.env.VITE_API_URL`
- Новые зависимости не добавлять без согласования

## Команды
- `npm run dev` — запуск
- `npm run build` — проверка типов и сборка
- `npm test` — тесты
- `npm run lint` — линтер

## Перед тем как закончить
- `npm run build` и `npm test` проходят без ошибок
