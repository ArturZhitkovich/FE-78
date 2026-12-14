# react-blog

Учебный блог (SPA): лента постов с поиском, сортировкой и пагинацией, страница поста, создание и редактирование поста с картинкой, регистрация с активацией по письму, вход по JWT, светлая и тёмная тема.
Бэкенд — внешний Django REST API (simplejwt + djoser): `https://studapi.teachmeskills.by`, Swagger-схема: `/api/schema/?format=json`.

## Стек

| Область | Что используется |
|---|---|
| Язык | TypeScript ~7.0 (strict-флаги в `tsconfig.app.json`, `verbatimModuleSyntax`, `erasableSyntaxOnly`) |
| UI-библиотека | React 19 (`StrictMode`), только функциональные компоненты и хуки |
| Сборка | Vite 8 + `@vitejs/plugin-react`, алиас `@` → `src/` |
| Компоненты | MUI 9 (`@mui/material`, `@mui/icons-material`) на Emotion |
| Стили | SCSS Modules (`Имя.module.scss`, компилятор `sass-embedded`) + `sx` у MUI |
| Тема | `src/theme/theme.ts`: `cssVariables` + `colorSchemes` light/dark, переключение через `useColorScheme` |
| Состояние | Redux Toolkit 2 (`src/store`), типизированные `useAppDispatch` / `useAppSelector` |
| Запросы | RTK Query; эндпоинты сгенерированы `@rtk-query/codegen-openapi` из Swagger |
| Авторизация | JWT (access + refresh) в `localStorage`, `AuthContext`, автообновление токена через `async-mutex` |
| Роутинг | React Router 8, импорт только из `react-router` (не `react-router-dom`) |
| Формы | Formik + Yup; поля MUI через `FormikTextField` |
| Загрузка картинок | `react-images-uploading` (обёртка `src/components/ImageUpload`) |
| Query string | `query-string` через `buildQs` (`src/shared/build-qs.ts`) |
| Unit-тесты | Vitest 5 (jsdom) + Testing Library + `user-event` + MSW 3 |
| E2E | Playwright (`tests/`), CI — GitHub Actions (`.github/workflows/playwright.yml`) |
| Линтер | ESLint 10 flat config: `typescript-eslint`, `react-hooks`, `react-refresh` |
| Деплой | Docker (multi-stage: dev / build / prod на nginx), `docker-compose.yml` |
| Node | 22 (как в `Dockerfile`) |

## Команды

```bash
npm run dev            # dev-сервер на http://localhost:5173 (strictPort)
npm run build          # tsc -b + vite build — проверка типов и сборка
npx vitest run         # unit-тесты один раз (npm test запускает watch-режим)
npx playwright test    # E2E, сам поднимет dev-сервер
npm run lint           # ESLint (сейчас падает, см. «Известные проблемы»)
npm run preview        # просмотр сборки на :4173
npm run api:generate   # перегенерировать src/store/api/blogApi.generated.ts из Swagger

docker compose up                              # разработка в контейнере (HMR, polling)
docker compose --profile prod up --build prod  # прод-сборка на nginx, http://localhost:8080
```

## Структура

```
src/
  main.tsx              # провайдеры: Redux → BrowserRouter → AuthProvider → ThemeProvider; глобальный CardModal
  App.tsx               # все маршруты; Layout + ProtectedRoute
  paths.ts              # PATHS — единственный источник адресов страниц
  pages/                # страницы (по папке на страницу)
  components/           # переиспользуемые компоненты
  store/
    store.ts            # setupStore() — фабрика store (для тестов), store — экземпляр приложения
    hooks.ts            # useAppDispatch, useAppSelector
    *Slice.ts           # локальное состояние: selectedPost (модалка), fetchedPosts (лайки/дизлайки)
    api/baseApi.ts      # createApi с baseQueryWithReauth (refresh токена под mutex)
    api/blogApi.generated.ts  # СГЕНЕРИРОВАН — руками не править
    api/postsApi.ts     # ручные эндпоинты через injectEndpoints (FormData)
  context/AuthContext.tsx  # isAuth, login, logout; useAuth()
  shared/               # tokens, jwt, buildQs, rotateImage, FormikFields
  hooks/                # useDebounce (useBebounce.ts), useCounter
  theme/theme.ts        # тема MUI
  types/post.ts         # Post = PostRead из сгенерированного API
  test/                 # setup.ts, server.ts (MSW), render.tsx (renderWithProviders)
tests/                  # Playwright E2E
```

## Требования к коду

### Компоненты и стили
- Только функциональные компоненты и хуки, именованные экспорты (`export const Имя = ...`).
- Новый компонент — папка `src/components/Имя/` с `Имя.tsx` и `Имя.module.scss`. Страница — `src/pages/ИмяPage/ИмяPage.tsx`. В старом коде встречается `index.tsx`: его не переименовывать без задачи.
- Готовые компоненты MUI важнее самописных. Раскладка — `Box`/`Stack`/`Container` с `sx` или SCSS Module.
- Без Tailwind, без inline-`style`, без новых CSS-in-JS решений.
- Цвета, тени, отступы — из темы MUI: в `sx` через ключи темы (`primary.main`, `text.secondary`, `divider`), в SCSS через CSS-переменные (`var(--mui-palette-primary-main)`, `rgba(var(--mui-palette-primary-mainChannel) / 0.12)`, `var(--mui-shadows-4)`). Хардкод hex-цветов не добавлять. Обе темы (светлая и тёмная) должны выглядеть корректно.
- Брейкпоинты — стандартные MUI (`sm` 600, `md` 900, `lg` 1200, `xl` 1536). В SCSS — `@media (max-width: 899.98px)` и т. п., в `sx` — объектный синтаксис `{ xs: ..., md: ... }`.
- Анимации уважают `prefers-reduced-motion`.
- Тексты интерфейса — на русском.

### Роутинг
- Адреса — только через `PATHS` из `src/paths.ts` (и в `<Route path>`, и в `Link`/`navigate`). Новый маршрут: добавить функцию в `PATHS`, затем `<Route>` в `App.tsx`.
- Страницы для залогиненных — внутри `<Route element={<ProtectedRoute isAllowed={isAuth} />}>`. `ProtectedRoute` кладёт исходный адрес в `state.from`, `LoginPage` возвращает туда после входа.
- Состояние фильтров списка (поиск, сортировка, страница) хранится в URL через `useSearchParams` с `{ replace: true }`.

### Данные и API
- Адрес API — только `import.meta.env.VITE_API_URL` (тип описан в `src/vite-env.d.ts`). Значение — в `.env`, локальные переопределения — в `.env.local` (не в git). Секреты в `VITE_*` не класть: они попадают в бандл.
- Все запросы — через RTK Query на `baseApi`. Голый `fetch`/axios не использовать (`src/api/useGetPosts.ts` — устаревший пример, не повторять).
- `blogApi.generated.ts` не редактировать руками: изменения — через `openapi-config.ts` и `npm run api:generate`. Сгенерированные хуки: `useBlogPostsListQuery`, `useBlogPostsRetrieveQuery`, `useBlogPostsDestroyMutation`, `useAuthJwtCreateCreateMutation`, `useAuthUsersMeRetrieveQuery`, `useBlogGroupsListQuery` и др.
- То, что генератор не умеет (например, отправка `FormData` с файлом), — через `baseApi.injectEndpoints` в отдельном файле `src/store/api/*Api.ts` с `invalidatesTags` по тегам `'blog'` / `'auth'`.
- Типы сущностей берутся из сгенерированного API (`Post` = `PostRead`), свои дубликаты не заводить.
- Redux-слайсы — только для клиентского состояния. Серверные данные в слайсы не копировать.
- В компонентах — `useAppDispatch` / `useAppSelector`, не голые `useDispatch` / `useSelector`.

### Авторизация
- Доступ к токенам — только через `tokens` из `src/shared/tokens.ts`: он рассылает событие `auth-change`, на которое подписан `AuthProvider`.
- В компонентах — `useAuth()` (`isAuth`, `login`, `logout`). Кэш RTK Query при смене пользователя сбрасывает `AuthProvider`, вручную не чистить.
- Логику `baseQueryWithReauth` (mutex, проактивный refresh, повтор после 401, без reauth для `/auth/jwt/*`) не упрощать: каждая ветка закрывает баг из `BUGS.md` (T1–T7).

### Формы
- Formik + Yup-схема (`validationSchema`) или функция `validate`. Поля — `FormikTextField` из `src/shared/FormikFields` внутри `FormikProvider`.
- Ошибку поля показывать только после `touched`. Ошибки сервера 400 (`{ поле: ['...'] }`) раскладывать по полям через `setErrors`.
- Файл отправлять через `FormData`.

### TypeScript
- Без `any` в новом коде (исключение — существующий `buildQs`). Типы импортировать через `import type` / `type` в фигурных скобках (`verbatimModuleSyntax`).
- Без `enum` и параметров-свойств конструктора (`erasableSyntaxOnly`). Неиспользуемые переменные и параметры — ошибка сборки.

### Зависимости
- Новые npm-пакеты не добавлять без согласования с пользователем.

## Тесты
- Unit-тесты лежат рядом с кодом: `src/**/*.test.{ts,tsx}`. Названия `describe`/`it` — на русском.
- Компоненты, которым нужны store, роутер и авторизация, рендерить через `renderWithProviders(ui, { route })` из `src/test/render.tsx`: в каждом тесте свой store.
- Сеть — только через MSW. Общие обработчики — в `src/test/server.ts`, частные — `server.use(...)` внутри теста. Необработанный запрос роняет тест (`onUnhandledFrame: 'error'`). `localStorage` чистится после каждого теста.
- Поиск элементов — по роли и подписи (`getByRole`, `getByLabelText`), асинхронное — через `findBy*`. Действия — через `userEvent.setup()`.
- E2E (Playwright) подменяют ответы API через `page.route(...)`, а не ходят в настоящий бэкенд за данными с побочными эффектами.

## Перед тем как закончить
1. `npm run build` проходит без ошибок (предупреждение о чанке > 500 kB — известное, не ошибка).
2. `npx vitest run` — все тесты зелёные.
3. Если менялась навигация или авторизация — `npx playwright test`.
4. Новая логика (хуки, утилиты, формы, защищённые маршруты) покрыта unit-тестом.

## Известные проблемы
Полный список с пояснениями — в `BUGS.md`.
- `npm run lint` падает: `typescript-eslint@8.14` несовместим с TypeScript 7 (N1). Пока не обновлены зависимости, проверку делать через `npm run build`.
- `src/api/useGetPosts.ts` — мёртвый код (N2).
- Токены лежат в `localStorage` (N3) — осознанное упрощение для учебного проекта.
- В `CardFooter` кнопка «saved» без обработчика (N4).
- В `LoginPage` поля заполнены тестовыми данными для разработки. Новые реальные логины и пароли в код не добавлять.
- `README.md` — шаблон Vite, к проекту не относится.
