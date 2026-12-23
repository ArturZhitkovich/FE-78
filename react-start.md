# Первый проект на React

**Стек:** React + TypeScript + Vite + SCSS Modules + Material UI (светлая и тёмная тема)

---

# Памятка: как забрать новые материалы из `main`

Преподаватель добавляет новые файлы в ветку `main`. Вы работаете в своей ветке, например `Ivan-Ivanov-main`. Чтобы получить новые файлы к себе, нужно влить `main` в свою ветку.

**Один раз** (если своей ветки ещё нет):

```bash
git clone https://github.com/ArturZhitkovich/FE-78.git
cd FE-78
git checkout -b Ivan-Ivanov-main
git push -u origin Ivan-Ivanov-main
```

**Каждый раз, когда вышли новые материалы:**

```bash
# 1. Сохраняем свою работу
git add .
git commit -m "моя работа"

# 2. Обновляем main
git checkout main
git pull origin main

# 3. Возвращаемся в свою ветку и вливаем в неё main
git checkout Ivan-Ivanov-main
git merge main

# 4. Отправляем на GitHub
git push
```

> Проверить, в какой вы ветке: `git branch` (текущая отмечена `*`).

> Если git написал `CONFLICT` — вы и преподаватель поменяли один и тот же файл. Откройте файл в VS Code, выберите нужный вариант (Accept Current / Incoming / Both), затем `git add .` и `git commit`.

> В ветке `main` ничего не меняйте и не коммитьте — она только для получения обновлений.

---

# Глава 1. Создаём проект

## 0. Что должно быть установлено

- **Node.js** версии 20.19+ или 22+ — проверить: `node -v`
- **VS Code** (желательно)

---

## 1. Создаём проект

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

Откройте адрес из терминала (обычно http://localhost:5173) — должна появиться стартовая страница Vite.

> `my-app` — название папки проекта, можно заменить на своё.

---

## 2. Ставим библиотеки

```bash
# Material UI + его движок стилей + иконки
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material

# Поддержка SCSS (только для разработки)
npm install -D sass-embedded
```

Больше ничего настраивать не нужно — Vite сам понимает `.scss` и `.module.scss`.

---

## Про Material UI: зачем и как

**Material UI (MUI)** — библиотека готовых React-компонентов в стиле Material Design от Google. Документация: https://mui.com/material-ui/all-components/

### Зачем мы его используем

- **Не верстаем с нуля.** Кнопки, поля ввода, карточки, модальные окна, таблицы, меню уже готовы и хорошо выглядят.
- **Единый стиль.** Все компоненты сочетаются друг с другом: одинаковые отступы, шрифты, скругления.
- **Темы.** Цвета задаются в одном месте (`theme.ts`), и тёмная тема работает для всех компонентов сразу.
- **Доступность.** Работа с клавиатуры, фокус и `aria`-атрибуты уже настроены.
- **Популярность.** Огромное сообщество, подробная документация с примерами, часто встречается в реальных проектах.

### Как использовать

**1. Импортируем компонент** из `@mui/material` и используем как обычный React-компонент.

**2. Настраиваем через props.** У большинства компонентов есть `variant`, `color`, `size`, `disabled`:

```tsx
import { Button, Stack } from '@mui/material';

<Stack direction="row" spacing={2}>
  <Button variant="text">Text</Button>
  <Button variant="outlined">Outlined</Button>
  <Button variant="contained">Contained</Button>
  <Button variant="contained" color="error" size="small">Удалить</Button>
</Stack>
```

**3. Быстрые стили через `sx`.** Это проп со стилями, который понимает значения из темы. Число в отступах умножается на 8px:

```tsx
import { Box } from '@mui/material';

<Box
  sx={{
    p: 2,                       // padding: 16px (2 × 8px)
    mt: 1,                      // margin-top: 8px
    bgcolor: 'primary.main',    // цвет из темы
    color: 'primary.contrastText',
    borderRadius: 1,
    '&:hover': { opacity: 0.8 },
  }}
>
  Блок со стилями через sx
</Box>
```

**4. Собираем вместе.** Пример маленькой формы:

```tsx
import { useState } from 'react';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export const MuiDemo = () => {
  const [name, setName] = useState('');

  return (
    <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>
        Привет, {name || 'гость'}!
      </Typography>

      <Stack direction="row" spacing={2}>
        <TextField
          label="Ваше имя"
          size="small"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          disabled={!name}
          onClick={() => alert(`Отправлено: ${name}`)}
        >
          Отправить
        </Button>
      </Stack>
    </Box>
  );
};
```

### Самые нужные компоненты

| Компонент                 | Для чего                                           |
| ------------------------- | -------------------------------------------------- |
| `Box`                     | универсальный контейнер (как `div`, но с `sx`)     |
| `Stack`                   | элементы в ряд или столбик с отступом `spacing`    |
| `Grid`                    | сетка и адаптивная раскладка                       |
| `Container`               | ограничивает ширину контента и ставит его по центру |
| `AppBar`, `Toolbar`       | шапка сайта                                        |
| `Typography`              | текст: заголовки `h1`–`h6`, `body1`, `caption`     |
| `Button`, `IconButton`    | кнопки                                             |
| `TextField`               | поле ввода                                         |
| `Card`, `Paper`           | карточки и «листы» с фоном                         |
| `Dialog`                  | модальное окно                                     |
| `Snackbar`, `Alert`       | уведомления                                        |

Иконки берём из `@mui/icons-material`, поиск по названию: https://mui.com/material-ui/material-icons/

### `sx` или SCSS-модуль?

- **`sx`** — подправить один MUI-компонент: отступ, цвет, ширину.
- **`*.module.scss`** — своя вёрстка и большие блоки стилей, которые не связаны с MUI.

### Как читать документацию

Откройте страницу компонента на mui.com: сверху живые примеры (у каждого есть кнопка «Show code»), внизу ссылка **API** со списком всех props.

---

## 3. Чистим шаблон

Удалите файлы `src/App.css` и `src/index.css` и уберите их импорты из `main.tsx` и `App.tsx`.

Итоговая структура:

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── ThemeToggle.tsx
│   └── Layout/
│       └── Layout.tsx
├── styles/
│   └── _variables.scss
├── theme/
│   └── theme.ts
├── App.tsx
├── App.module.scss
└── main.tsx
```

---

## 4. Создаём тему (светлая + тёмная)

`src/theme/theme.ts`

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  // MUI создаст CSS-переменные (--mui-palette-...), их можно использовать в SCSS
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#1976d2' },
        background: { default: '#f5f5f5', paper: '#ffffff' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#90caf9' },
        background: { default: '#121212', paper: '#1e1e1e' },
      },
    },
  },
  // Контрольные точки экрана. Оставляем стандартные значения MUI:
  // xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536.
  // Если понадобится другая ширина (например, xl: 1440), задаём её здесь:
  // breakpoints: {
  //   values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1440 },
  // },
  components: {
    // Любой <Container> по умолчанию будет шириной до xl (1536px)
    MuiContainer: {
      defaultProps: { maxWidth: 'xl' },
    },
  },
});
```

- `colorSchemes` — цвета для светлой и тёмной темы.
- `components.MuiContainer` — настройки по умолчанию для компонента `Container`. Теперь любой `<Container>` в проекте ограничен шириной `xl` (1536px) и стоит по центру.
- `breakpoints` — ширины экрана, на которых меняется раскладка. Мы оставляем стандартные значения MUI. Если дизайн требует другую ширину, например 1440px, раскомментируйте блок `breakpoints` и поменяйте `xl` — ширина изменится для всего сайта.

> Учтите: `xl` — это ещё и контрольная точка для адаптивности. Если её поменять, `Grid` и `theme.breakpoints.up('xl')` тоже начнут срабатывать на новой ширине.

---

## 5. Подключаем тему

`src/main.tsx`

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme/theme';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme} defaultMode="system">
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
```

- `ThemeProvider` — раздаёт тему всем компонентам.
- `CssBaseline` — сбрасывает стили браузера и красит фон под текущую тему.
- `defaultMode="system"` — по умолчанию берётся тема из настроек ОС.

Выбор пользователя MUI **сам сохраняет в localStorage** — после перезагрузки тема останется.

---

## 6. Кнопка переключения темы

`src/components/Header/ThemeToggle.tsx`

```tsx
import { IconButton, Tooltip } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

export const ThemeToggle = () => {
  const { mode, systemMode, setMode } = useColorScheme();

  if (!mode) return null; // тема ещё не определилась

  const current = mode === 'system' ? systemMode : mode;
  const isDark = current === 'dark';

  return (
    <Tooltip title={isDark ? 'Светлая тема' : 'Тёмная тема'}>
      <IconButton color="inherit" onClick={() => setMode(isDark ? 'light' : 'dark')}>
        {isDark ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
};
```

---

## 7. Шапка и Layout на компонентах MUI

Используем готовые компоненты MUI:

- `AppBar` — шапка, фон на всю ширину экрана;
- `Toolbar` — строка внутри шапки;
- `Container` — ограничивает ширину (у нас до `xl`, 1536px) и ставит контент по центру;
- `Box` с `component="main"` — тег `<main>` с отступами через `sx`.

`src/components/Header/Header.tsx`

```tsx
import { AppBar, Container, Toolbar, Typography } from '@mui/material';
import { ThemeToggle } from './ThemeToggle';

export const Header = () => {
  return (
    // фон шапки — на всю ширину экрана
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider' }}
    >
      {/* а содержимое — внутри контейнера */}
      <Container>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" component="h1" color="primary">
            Мой первый проект
          </Typography>
          <ThemeToggle />
        </Toolbar>
      </Container>
    </AppBar>
  );
};
```

`disableGutters` убирает у `Toolbar` собственные отступы — их уже даёт `Container`, поэтому шапка ровно по краям с контентом.

**Layout** — общий каркас для всех страниц: шапка сверху, под ней контент в контейнере. Новую страницу просто оборачиваем в `<Layout>`.

`src/components/Layout/Layout.tsx`

```tsx
import type { ReactNode } from 'react';
import { Box, Container } from '@mui/material';
import { Header } from '../Header/Header';

type LayoutProps = {
  children: ReactNode;
};

export const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header />
      <Box component="main" sx={{ py: 4 }}>
        <Container>{children}</Container>
      </Box>
    </>
  );
};
```

`children` — это всё, что положили между тегами: `<Layout>вот это</Layout>`.

---

## 8. SCSS Modules

**Правило:** файл называется `Имя.module.scss`. Классы из него доступны только в том компоненте, куда импортированы, — конфликтов имён не будет.

MUI отвечает за готовые компоненты, а SCSS-модули — за нашу собственную вёрстку.

### Общие переменные для всего проекта

Отступы, скругления и другие общие значения храним в одном файле. Поменяли там — поменялось во всём проекте.

`src/styles/_variables.scss`

```scss
// Общие переменные проекта — меняем здесь, и они меняются везде.
// Подключаем в нужный файл: @use '<путь до src>/styles/variables' as *;

// Отступы
$gap-small: 8px;
$gap: 16px;
$gap-large: 32px;

// Скругления
$radius: 8px;
```

Подключаем этот файл в начале любого `.scss`, где нужны переменные, строкой `@use`. Путь — относительный, как у обычного импорта:

| Где лежит ваш `.scss`                         | Что пишем в первой строке                    |
| --------------------------------------------- | -------------------------------------------- |
| `src/App.module.scss`                         | `@use './styles/variables' as *;`            |
| `src/components/Header/Header.module.scss`    | `@use '../../styles/variables' as *;`        |

`as *` значит «использовать переменные напрямую»: пишем `$gap`, а не `variables.$gap`. Подчёркивание и `.scss` в пути не пишем.

### Используем в компоненте

`src/App.module.scss`

```scss
// Подключаем общие переменные проекта
@use './styles/variables' as *;

.content {
  display: flex;
  flex-direction: column;
  align-items: flex-start; // кнопка не растягивается на всю ширину
  gap: $gap;
}

.hint {
  margin: 0;
  padding-left: $gap-small;
  // цвета берём из темы MUI — они сами меняются при переключении
  color: var(--mui-palette-text-secondary);
  border-left: 3px solid var(--mui-palette-primary-main);
}
```

---

## 9. Собираем страницу

`src/App.tsx`

```tsx
import { useState } from 'react';
import { Button, Card, CardContent, Typography } from '@mui/material';
import { Layout } from './components/Layout/Layout';
import styles from './App.module.scss';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Layout>
      <div className={styles.content}>
        <p className={styles.hint}>
          Переключите тему в шапке — цвета этого текста тоже поменяются.
        </p>
        <Card>
          <CardContent>
            <Typography variant="h5">Счётчик: {count}</Typography>
          </CardContent>
        </Card>
        <Button variant="contained" onClick={() => setCount(count + 1)}>
          Нажми меня
        </Button>
      </div>
    </Layout>
  );
}

export default App;
```

Запустите `npm run dev`, нажмите на иконку луны/солнца — вся страница (и компоненты MUI, и ваши SCSS-стили) поменяет тему. Растяните окно шире 1536px — контент останется по центру.

---

## 10. Полезные команды

| Команда           | Что делает                              |
| ----------------- | --------------------------------------- |
| `npm run dev`     | запуск в режиме разработки              |
| `npm run build`   | проверка типов + сборка в папку `dist`  |
| `npm run preview` | просмотр собранной версии               |

---

## Шпаргалка: где что писать

| Задача                                   | Инструмент                                          |
| ---------------------------------------- | --------------------------------------------------- |
| Готовые кнопки, карточки, поля, модалки  | компоненты MUI (`Button`, `Card`, `TextField`...)   |
| Подправить стиль одного MUI-компонента   | проп `sx`                                           |
| Свою вёрстку и раскладку                 | `*.module.scss` + `className={styles.xxx}`          |
| Общие отступы и переменные SCSS          | `src/styles/_variables.scss` + `@use`              |
| Ограничить ширину страницы               | `<Container>` из MUI (ширина `xl` в `theme.ts`)    |
| Цвета, которые зависят от темы           | `var(--mui-palette-...)` в SCSS                     |
| Поменять цвета темы                      | `src/theme/theme.ts`                                |

## Частые ошибки

- **Импортировали `App.scss` вместо `App.module.scss`** — стили станут глобальными, `styles.content` будет `undefined`.
- **Писали `class` вместо `className`** — в JSX только `className`.
- **Цвет в SCSS захардкожен (`#fff`)** — в тёмной теме он не поменяется. Используйте переменные `--mui-palette-*`.
- **Компонент назван с маленькой буквы** — React-компоненты всегда с большой: `Header`, а не `header`.

---
---

# Глава 2. Компоненты и хуки

## 2.1. Что такое компонент

**Компонент** — это функция, которая возвращает разметку (JSX). Из компонентов, как из кубиков, собирается всё приложение: `App` → `Layout` → `Header` → `ThemeToggle`.

```tsx
export const Hello = () => {
  return <h2>Привет!</h2>;
};

// используем как тег
<Hello />
```

Правила:

- имя всегда **с большой буквы**: `Hello`, а не `hello`;
- возвращает **один** корневой элемент. Если нужно несколько — оборачиваем в `<>...</>` (фрагмент);
- один компонент — один файл с тем же именем: `Hello.tsx`.

> Раньше писали **классовые** компоненты (`class Hello extends React.Component`). Сейчас пишем только **функциональные** — классовые встретите разве что в старых проектах.

---

## 2.2. Props — входные данные компонента

Props — это «атрибуты» компонента. Через них родитель передаёт данные внутрь. Тип props описываем через `type`:

```tsx
type ProductCardProps = {
  title: string;
  price: number;
};

export const ProductCard = ({ title, price }: ProductCardProps) => {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price} ₽</p>
    </div>
  );
};

// использование
<ProductCard title="Наушники" price={4990} />
```

- `step?: number` — знак `?` делает проп **необязательным**, значение по умолчанию задаём прямо в параметрах: `({ step = 1 })`.
- `children` — особый проп: всё, что положили **между тегами** (мы уже использовали его в `Layout`).
- Props **только для чтения** — внутри компонента их не меняем.

---

## 2.3. Какие бывают компоненты

| Вид                | Что делает                                                        | Примеры                                  | Где лежит            |
| ------------------ | ----------------------------------------------------------------- | ---------------------------------------- | -------------------- |
| **UI-компоненты**  | Только показывают то, что пришло в props. Без запросов и сложной логики. Легко переиспользовать. | `ProductCard`, `Avatar`, `PriceTag`      | `src/components/`    |
| **Блоки (виджеты)**| Крупный кусок экрана со своей логикой и состоянием.               | `Counter`, `LoginForm`, `ProductList`    | `src/components/`    |
| **Layout**         | Каркас: шапка, подвал, контейнер. Внутрь кладём страницу через `children`. | `Layout`, `Header`                       | `src/components/`    |
| **Страницы**       | Целый экран. Собирают блоки вместе, отвечают за конкретный адрес. | `HomePage`, `ProfilePage`                | `src/pages/`         |

Плюс готовые компоненты библиотек — у нас это MUI (`Button`, `Card`, `TextField`). Свои компоненты часто собираются **из них**.

---

## 2.4. Хуки

**Хук** — функция, которая начинается с `use` и даёт компоненту дополнительные возможности: память, реакцию на изменения, доступ к DOM.

### Основные хуки

| Хук           | Для чего                                                                 | Когда нужен                                      |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------ |
| `useState`    | Хранит данные, при изменении которых компонент **перерисовывается**      | счётчик, открыто/закрыто, текст в поле           |
| `useEffect`   | Выполняет код **после отрисовки**: запросы, таймеры, подписки            | загрузить данные, поменять `document.title`      |
| `useRef`      | Ссылка на DOM-элемент или значение, которое **не вызывает** перерисовку  | поставить фокус в поле, хранить id таймера       |
| `useContext`  | Достаёт общие данные без передачи props через все уровни                 | тема, текущий пользователь, язык                 |
| `useMemo`     | Запоминает **результат** тяжёлого вычисления                             | фильтрация/сортировка большого списка            |
| `useCallback` | Запоминает **функцию** между перерисовками                               | передаём функцию в оптимизированный компонент    |
| `useReducer`  | Как `useState`, но для сложного состояния с разными действиями           | корзина, многошаговая форма                      |
| `useId`       | Уникальный id                                                            | связать `<label>` и `<input>`                    |

Хуки из MUI, которые пригодятся: `useColorScheme` (тема — уже используем), `useTheme` (достать значения темы), `useMediaQuery` (проверить ширину экрана).

> Для начала хватит **трёх**: `useState`, `useEffect`, `useRef`. `useMemo` и `useCallback` — оптимизация, без них всё работает.

### `useState` — память компонента

```tsx
const [isOpen, setIsOpen] = useState(false);
//     ↑ значение  ↑ функция для изменения   ↑ начальное значение

<button onClick={() => setIsOpen(!isOpen)}>
  {isOpen ? 'Скрыть' : 'Показать'}
</button>
```

Меняем значение **только** через `setIsOpen`. Если новое значение зависит от старого — передаём функцию: `setCount((prev) => prev + 1)`.

### `useEffect` — действие после отрисовки

```tsx
// выполняется после отрисовки и каждый раз, когда меняется count
useEffect(() => {
  document.title = `Счётчик: ${count}`;
}, [count]);
```

Второй аргумент — **массив зависимостей**:

| Массив        | Когда выполнится                          |
| ------------- | ----------------------------------------- |
| `[count]`     | при появлении и при каждом изменении `count` |
| `[]`          | один раз, когда компонент появился        |
| не передан    | после **каждой** отрисовки (обычно ошибка) |

Если запустили таймер или подписку — возвращаем **функцию очистки**:

```tsx
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);

  // функция очистки — когда компонент исчезает
  return () => clearInterval(id);
}, []);
```

### `useRef` — доступ к элементу

```tsx
const inputRef = useRef<HTMLInputElement>(null);

<TextField inputRef={inputRef} label="Поиск" />
<Button onClick={() => inputRef.current?.focus()}>Перейти к поиску</Button>
```

### Правила хуков

1. Вызываем **только внутри компонента** или своего хука.
2. Только **на верхнем уровне** — не внутри `if`, циклов и обычных функций.
3. Имя своего хука всегда начинается с **`use`**.

### Свои хуки

Если логика повторяется или мешает читать разметку — выносим её в свой хук в папку `src/hooks/`:

`src/hooks/useCounter.ts`

```ts
import { useState } from 'react';

// Свой хук: логика счётчика отдельно от разметки
export const useCounter = (initialValue = 0, step = 1) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => prev + step);
  const reset = () => setCount(initialValue);

  return { count, increment, reset };
};
```

---

## 2.5. Как понять, что пора создавать компонент

Выносите кусок разметки в отдельный компонент, если ответ «да» хотя бы на один вопрос:

- **Повторяется?** Один и тот же блок встречается 2 раза и больше (карточки товаров, пункты меню).
- **Можно назвать?** У куска есть понятное имя: «шапка», «форма входа», «карточка товара».
- **Своя логика?** У куска есть своё состояние или обработчики (открыть/закрыть, ввод текста).
- **Файл разросся?** Компонент длиннее ~100–150 строк, и в нём трудно ориентироваться.

**Не нужно** создавать компонент ради одного `<div>` или одной строки текста — слишком мелкое дробление тоже мешает читать код.

### Пример: выносим счётчик

Раньше счётчик был прямо в `App.tsx`. Если нужно два счётчика — пришлось бы копировать код. Выносим в компонент:

`src/components/Counter/Counter.module.scss`

```scss
@use '../../styles/variables' as *;

.counter {
  display: flex;
  align-items: center;
  gap: $gap;
}
```

`src/components/Counter/Counter.tsx`

```tsx
import { Button, Typography } from '@mui/material';
import { useCounter } from '../../hooks/useCounter';
import styles from './Counter.module.scss';

type CounterProps = {
  title: string;
  step?: number; // ? — необязательный проп
};

export const Counter = ({ title, step = 1 }: CounterProps) => {
  const { count, increment, reset } = useCounter(0, step);

  return (
    <div className={styles.counter}>
      <Typography variant="h6">
        {title}: {count}
      </Typography>
      <Button variant="contained" onClick={increment}>
        +{step}
      </Button>
      <Button onClick={reset}>Сбросить</Button>
    </div>
  );
};
```

Создаём страницу и используем счётчик дважды с разными props:

`src/pages/HomePage/HomePage.tsx`

```tsx
import { Stack, Typography } from '@mui/material';
import { Counter } from '../../components/Counter/Counter';

export const HomePage = () => {
  return (
    <Stack spacing={3}>
      <Typography variant="h4">Главная</Typography>
      <Counter title="Яблоки" />
      <Counter title="Груши" step={5} />
    </Stack>
  );
};
```

`App.tsx` становится совсем коротким — только каркас и страница:

`src/App.tsx`

```tsx
import { Layout } from './components/Layout/Layout';
import { HomePage } from './pages/HomePage/HomePage';

function App() {
  return (
    <Layout>
      <HomePage />
    </Layout>
  );
}

export default App;
```

---

## 2.6. Где что лежит

```
src/
├── api/          # запросы к серверу
├── assets/       # картинки, иконки, шрифты
├── components/   # общие компоненты: UI, блоки, Layout
│   ├── Counter/
│   │   ├── Counter.tsx
│   │   └── Counter.module.scss
│   ├── Header/
│   └── Layout/
├── hooks/        # свои хуки: useCounter.ts
├── pages/        # страницы
│   └── HomePage/
│       └── HomePage.tsx
├── styles/       # общие SCSS-переменные
├── theme/        # тема MUI
├── types/        # общие типы TypeScript
├── utils/        # вспомогательные функции: formatPrice.ts
├── App.tsx
└── main.tsx
```

Папки создаём **по мере надобности** — пустые `api/` или `types/` заводить заранее не нужно.

### Правила именования

| Что                  | Как называем                     | Пример                               |
| -------------------- | -------------------------------- | ------------------------------------ |
| Компонент            | `PascalCase`, папка = имя файла  | `ProductCard/ProductCard.tsx`        |
| Стили компонента     | рядом, то же имя + `.module.scss`| `ProductCard/ProductCard.module.scss`|
| Страница             | `PascalCase` + слово `Page`      | `pages/HomePage/HomePage.tsx`        |
| Хук                  | `camelCase`, начинается с `use`  | `hooks/useCounter.ts`                |
| Утилита              | `camelCase`                      | `utils/formatPrice.ts`               |

- Одна папка — один компонент, всё, что к нему относится, лежит рядом.
- Компонент нужен только на одной странице? Можно положить его в папку этой страницы: `pages/HomePage/components/`.

### Шаблон нового компонента

```
src/components/ProductCard/
├── ProductCard.tsx
└── ProductCard.module.scss
```

`src/components/ProductCard/ProductCard.tsx`

```tsx
import styles from './Template.module.scss';

type ProductCardProps = {
  title: string;
  price: number;
};

export const ProductCard = ({ title, price }: ProductCardProps) => {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p>{price} ₽</p>
    </div>
  );
};
```

---

## 2.7. Частые ошибки с компонентами и хуками

- **Меняем состояние напрямую** (`count++` или `items.push(...)`) — React не узнает об изменении и не перерисует. Всегда через `setCount(...)`, для массивов — новый массив: `setItems([...items, newItem])`.
- **`useEffect` без массива зависимостей и с `setState` внутри** — бесконечная перерисовка.
- **Хук внутри `if`** — React путает хуки между отрисовками. Хуки — всегда сверху компонента.
- **Читаем состояние сразу после `setState`** — новое значение появится только при следующей отрисовке.
- **Забыли `key` в списке** — при выводе массива через `map` каждому элементу нужен уникальный `key`: `items.map((item) => <ProductCard key={item.id} ... />)`.
- **Меняем props внутри компонента** — props только для чтения. Нужно менять — заводим `useState` или просим родителя.

---
---

# Глава 3. Жизненный цикл компонента

## 3.1. Три этапа жизни

У каждого компонента есть «жизнь»: он появляется на странице, обновляется и исчезает.

| Этап                               | Что происходит                                       | Пример                                    |
| ---------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| **Монтирование** (mount)           | Компонент **впервые** появился на странице           | открыли страницу, показали модалку        |
| **Обновление** (update)            | Компонент **перерисовался** с новыми данными         | нажали «+1», ввели текст в поле           |
| **Размонтирование** (unmount)      | Компонент **убрали** со страницы                     | закрыли модалку, перешли на другую страницу |

```
Монтирование  →  Обновление  →  Обновление  →  ...  →  Размонтирование
   (1 раз)         (сколько угодно раз)                     (1 раз)
```

---

## 3.2. Когда компонент перерисовывается

Компонент обновляется (React заново вызывает функцию компонента), если:

1. Изменилось его **состояние** — вызвали `setState`.
2. Изменились его **props** — родитель передал новые данные.
3. Перерисовался **родитель** — дети перерисовываются вместе с ним.
4. Изменился **контекст**, который компонент читает через `useContext`.

> Перерисовка — это не «перезагрузка страницы». React вызывает функцию, сравнивает новый результат со старым и меняет в браузере **только то, что изменилось**.

Что происходит при каждой отрисовке, по порядку:

1. **Render** — React вызывает функцию компонента и получает JSX.
2. **Commit** — React обновляет DOM (то, что видно на странице).
3. **Effects** — запускаются `useEffect`, у которых изменились зависимости.

---

## 3.3. Жизненный цикл через `useEffect`

В функциональных компонентах всеми этапами управляет `useEffect`:

| Этап                 | Как поймать                                     |
| -------------------- | ----------------------------------------------- |
| Монтирование         | `useEffect(() => { ... }, [])`                  |
| Обновление           | `useEffect(() => { ... }, [value])`             |
| Размонтирование      | `return () => { ... }` внутри `useEffect`       |

Посмотрите, в каком порядке появляются сообщения в консоли браузера (F12 → Console):

`LifecycleDemo.tsx`

```tsx
import { useEffect, useState } from 'react';

export const LifecycleDemo = ({ name }: { name: string }) => {
  const [count, setCount] = useState(0);

  // 1. Рендер: тело функции выполняется при КАЖДОЙ отрисовке
  console.log('render', { name, count });

  // 2. Монтирование и размонтирование
  useEffect(() => {
    console.log('mount: компонент появился на странице');

    return () => {
      console.log('unmount: компонент убрали со страницы');
    };
  }, []);

  // 3. Обновление: срабатывает, когда изменился count
  useEffect(() => {
    console.log('update: count стал', count);
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>{name}: {count}</button>;
};
```

Чтобы увидеть размонтирование, компонент нужно убрать со страницы:

`ShowHide.tsx`

```tsx
import { useState } from 'react';
import { LifecycleDemo } from './LifecycleDemo';

export const ShowHide = () => {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Убрать' : 'Показать'}
      </button>

      {/* visible = false → LifecycleDemo размонтируется */}
      {visible && <LifecycleDemo name="Счётчик" />}
    </>
  );
};

type User = {
  id: number;
  name: string;
};
```

> **Почему в консоли всё по два раза?** В режиме разработки `<StrictMode>` специально монтирует компонент, сразу размонтирует и монтирует снова — чтобы найти эффекты без функции очистки. В собранном проекте (`npm run build`) такого нет. Это нормально, ничего не сломалось.

---

## 3.4. Практика: загрузка данных

Самая частая задача для `useEffect` — загрузить данные с сервера, когда компонент появился, и перезагрузить, когда изменился параметр:

`UserCard.tsx`

```tsx
import { useEffect, useState } from 'react';

type User = {
  id: number;
  name: string;
};

export const UserCard = ({ userId }: { userId: number }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: User) => setUser(data))
      .catch(() => {}) // запрос отменён или ошибка сети
      .finally(() => setIsLoading(false));

    // userId поменялся или компонент исчез → отменяем старый запрос
    return () => controller.abort();
  }, [userId]);

  if (isLoading) return <p>Загрузка...</p>;
  if (!user) return <p>Пользователь не найден</p>;

  return <h3>{user.name}</h3>;
};
```

- **Монтирование** — запрос уходит первый раз.
- **Обновление** — поменялся `userId` → старый запрос отменяется, уходит новый.
- **Размонтирование** — ушли со страницы → запрос отменяется, `setUser` не вызовется у исчезнувшего компонента.

### Почему `useEffect(..., [])` срабатывает 2 раза при разработке

Откройте вкладку **Network** (F12) — при запуске через `npm run dev` вы увидите **два** запроса к `/users/1`, а первый будет помечен как **canceled**. Это не ошибка.

**Кто это делает.** `<StrictMode>` в `main.tsx`. Только в режиме разработки он для каждого компонента делает так:

```
mount → эффект запустился (запрос №1)
unmount → функция очистки (запрос №1 отменён)
mount → эффект запустился снова (запрос №2) ✓
```

**Зачем.** React проверяет, что у эффекта правильная функция очистки. Если очистки нет, ошибка вылезет сразу при разработке, а не у пользователей:

| Эффект                         | Без очистки при двойном запуске               | С очисткой                     |
| ------------------------------ | --------------------------------------------- | ------------------------------ |
| `setInterval`                  | два таймера, счётчик идёт ×2                  | работает один таймер           |
| `addEventListener`             | обработчик срабатывает два раза               | один обработчик                |
| `fetch`                        | два запроса, ответы могут прийти не по порядку | первый отменён, данные от второго |

**Когда так не будет.** В собранном проекте (`npm run build` и `npm run preview`) эффект срабатывает **один раз**.

**Что делать.** Ничего не отключать — просто всегда писать функцию очистки. Если с очисткой всё работает правильно при двойном запуске, значит, эффект написан верно.

> Не убирайте `<StrictMode>` и не ставьте «защиту» через `useRef`, чтобы эффект срабатывал один раз, — так вы прячете проблему, а не решаете её.

---

## 3.5. Для справки: классовые компоненты

В старом коде вы встретите методы жизненного цикла. Вот чему они соответствуют:

| Классовый компонент      | Функциональный компонент                  |
| ------------------------ | ----------------------------------------- |
| `componentDidMount`      | `useEffect(() => {...}, [])`              |
| `componentDidUpdate`     | `useEffect(() => {...}, [value])`         |
| `componentWillUnmount`   | `return () => {...}` внутри `useEffect`   |
| `render()`               | тело функции компонента                   |

---

## 3.6. Частые ошибки

- **Нет функции очистки** у таймера или подписки — после ухода со страницы они продолжают работать и тратят память.
- **Забыли зависимость** — эффект использует `userId`, но в массиве его нет: при смене `userId` данные не перезагрузятся.
- **Объект или массив в зависимостях**, который создаётся заново при каждой отрисовке, — эффект будет срабатывать каждый раз.
- **Считаем данные в `useEffect`**, хотя их можно посчитать прямо при отрисовке. Если значение вычисляется из props или state — `useEffect` не нужен: `const fullName = firstName + ' ' + lastName;`

---
---

# Глава 4. Навигация по сайту

## 4.1. Зачем нужен роутер

Наше приложение — **SPA** (Single Page Application): в браузер загружается одна HTML-страница, а всё остальное рисует React. Чтобы у сайта были разные страницы со своими адресами (`/`, `/posts`, `/about`), нужен **роутер**. Он:

- смотрит на адрес в браузере и показывает нужную страницу;
- переключает страницы **без перезагрузки** — быстро, состояние не теряется;
- поддерживает кнопки «Назад» и «Вперёд» браузера.

Используем самую популярную библиотеку — **React Router**.

```bash
npm install react-router
```

---

## 4.2. Подключаем роутер

Оборачиваем приложение в `BrowserRouter`:

`src/main.tsx`

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme/theme';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme} defaultMode="system">
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
```

---

## 4.3. Описываем страницы

Каждая страница — компонент в папке `src/pages/`. Маршруты описываем в `App.tsx`:

`src/App.tsx`

```tsx
import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout/Layout';
import { HomePage } from './pages/HomePage/HomePage';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { PostsPage } from './pages/PostsPage/PostsPage';
import { PostPage } from './pages/PostPage/PostPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';

function App() {
  return (
    <Routes>
      {/* Layout — общий каркас, страницы появляются на месте <Outlet /> */}
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="posts" element={<PostsPage />} />
        <Route path="posts/:id" element={<PostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
```

| Маршрут                              | Адрес               | Что покажет                     |
| ------------------------------------ | ------------------- | ------------------------------- |
| `index`                              | `/`                 | главная страница                |
| `path="about"`                       | `/about`            | страница «О проекте»            |
| `path="posts"`                       | `/posts`            | список постов                   |
| `path="posts/:id"`                   | `/posts/1`, `/posts/2` | один пост, `:id` — параметр |
| `path="*"`                           | любой другой адрес  | страница 404                    |

---

## 4.4. Общий каркас: `Outlet`

`Layout` теперь получает страницу не через `children`, а через **`<Outlet />`** — место, куда роутер подставит текущую страницу. Шапка остаётся на месте, меняется только контент:

`src/components/Layout/Layout.tsx`

```tsx
import { Outlet } from 'react-router';
import { Box, Container } from '@mui/material';
import { Header } from '../Header/Header';

export const Layout = () => {
  return (
    <>
      <Header />
      <Box component="main" sx={{ py: 4 }}>
        <Container>
          {/* сюда подставляется текущая страница */}
          <Outlet />
        </Container>
      </Box>
    </>
  );
};
```

---

## 4.5. Ссылки и меню

Для переходов **не используем** `<a href>` — он перезагружает всю страницу. Вместо него:

- **`Link`** — обычная ссылка: `<Link to="/about">О проекте</Link>`;
- **`NavLink`** — ссылка для меню: сама добавляет класс `active`, когда мы на этой странице.

С MUI удобно передать ссылку в проп `component` — получится кнопка MUI, которая работает как ссылка:

`src/components/Header/Header.tsx`

```tsx
import { NavLink } from 'react-router';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/posts', label: 'Посты' },
  { to: '/about', label: 'О проекте' },
];

export const Header = () => {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider' }}
    >
      <Container>
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Typography variant="h6" component="h1" color="primary">
            Мой первый проект
          </Typography>

          <Box component="nav" sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
            {links.map((link) => (
              <Button
                key={link.to}
                component={NavLink}
                to={link.to}
                color="inherit"
                // NavLink сам добавляет класс .active текущей ссылке
                sx={{ '&.active': { color: 'primary.main' } }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          <ThemeToggle />
        </Toolbar>
      </Container>
    </AppBar>
  );
};
```

Список, где каждый пункт ведёт на свою страницу:

`src/data/posts.ts`

```ts
export type Post = {
  id: number;
  title: string;
  text: string;
};

export const posts: Post[] = [
  { id: 1, title: 'Первый пост', text: 'Учим React и TypeScript.' },
  { id: 2, title: 'Второй пост', text: 'Подключили Material UI и тёмную тему.' },
  { id: 3, title: 'Третий пост', text: 'Разобрались с навигацией.' },
];
```

`src/pages/PostsPage/PostsPage.tsx`

```tsx
import { Link } from 'react-router';
import { List, ListItemButton, ListItemText, Typography } from '@mui/material';
import { posts } from '../../data/posts';

export const PostsPage = () => {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Посты
      </Typography>
      <List>
        {posts.map((post) => (
          <ListItemButton key={post.id} component={Link} to={`/posts/${post.id}`}>
            <ListItemText primary={post.title} />
          </ListItemButton>
        ))}
      </List>
    </>
  );
};
```

---

## 4.6. Параметры адреса и переход из кода

- **`useParams`** — достаёт параметры из адреса: для `/posts/2` получим `{ id: '2' }`.
- **`useNavigate`** — переход из кода: после отправки формы, кнопка «Назад».

`src/pages/PostPage/PostPage.tsx`

```tsx
import { useNavigate, useParams } from 'react-router';
import { Button, Typography } from '@mui/material';
import { posts } from '../../data/posts';

export const PostPage = () => {
  const { id } = useParams(); // id из адреса /posts/:id — всегда строка
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <Typography>Пост не найден</Typography>;
  }

  return (
    <>
      <Button onClick={() => navigate(-1)}>← Назад</Button>
      <Typography variant="h4" gutterBottom>
        {post.title}
      </Typography>
      <Typography>{post.text}</Typography>
    </>
  );
};
```

Переход после действия пользователя:

`LoginForm.tsx`

```tsx
import { useNavigate } from 'react-router';
import { Button } from '@mui/material';

export const LoginForm = () => {
  const navigate = useNavigate();

  const handleSubmit = () => {
    // ...проверили логин и пароль
    navigate('/profile'); // переходим на другую страницу из кода
  };

  return <Button onClick={handleSubmit}>Войти</Button>;
};
```

`navigate(-1)` — назад, как кнопка браузера. `navigate('/path')` — на указанную страницу.

---

## 4.7. Страница 404

Маршрут `path="*"` срабатывает, если ни один другой не подошёл:

`src/pages/NotFoundPage/NotFoundPage.tsx`

```tsx
import { Link } from 'react-router';
import { Button, Typography } from '@mui/material';

export const NotFoundPage = () => {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        404 — страница не найдена
      </Typography>
      <Button component={Link} to="/" variant="contained">
        На главную
      </Button>
    </>
  );
};
```

---

## 4.8. Итоговая структура

```
src/
├── components/
│   ├── Header/
│   └── Layout/
├── data/
│   └── posts.ts
├── pages/
│   ├── HomePage/
│   ├── AboutPage/
│   ├── PostsPage/
│   ├── PostPage/
│   └── NotFoundPage/
├── App.tsx        # маршруты
└── main.tsx       # BrowserRouter
```

Новая страница = **3 шага**:

1. Создать компонент в `src/pages/НазваниеPage/НазваниеPage.tsx`.
2. Добавить `<Route path="..." element={<НазваниеPage />} />` в `App.tsx`.
3. Добавить ссылку в меню (`links` в `Header.tsx`).

---

## 4.9. Частые ошибки

- **`<a href="/about">` вместо `<Link to="/about">`** — страница полностью перезагружается, состояние теряется.
- **Забыли `<Outlet />` в `Layout`** — шапка есть, а страницы не появляются.
- **`useNavigate` или `Link` вне `BrowserRouter`** — ошибка в консоли. `BrowserRouter` должен оборачивать всё приложение.
- **Сравниваем `id` из `useParams` с числом** — параметр всегда строка: `Number(id)`.
- **Сайт на хостинге показывает 404 при обновлении `/posts`** — сервер не знает про маршруты React. На хостинге нужно настроить, чтобы все адреса отдавали `index.html`. В `npm run dev` всё работает само.

---

# Глава 5. Redux: общее состояние приложения

## 5.1. Зачем нужен Redux

Пока данные нужны одному компоненту, хватает `useState`. Проблемы начинаются, когда одни и те же данные нужны **разным частям приложения**.

Пример из нашего блога: пользователь выбрал пост в списке. Этот выбор хотим видеть:

- в списке постов — подсветить выбранный;
- в шапке сайта — «Выбран: Первый пост»;
- в отдельной карточке под списком.

С `useState` здесь две проблемы:

1. **Prop drilling («проброс пропсов»)** — `Header` и `PostsPage` не родственники. Чтобы они видели одно значение, `useState` придётся поднять в `App` и передавать вниз через несколько компонентов, которым эти данные вообще не нужны.
2. **Состояние пропадает** — `useState` живёт, пока живёт компонент. Ушли со страницы `/posts` на `/about` — `PostsPage` размонтировался, выбор потерян.

**Redux** — это одно общее хранилище (**store**) для всего приложения. Оно живёт вне компонентов, поэтому:

- любой компонент может **прочитать** данные из store напрямую, без пропсов;
- любой компонент может **изменить** данные, и все, кто их читает, перерисуются;
- данные **не теряются** при переходе между страницами.

Используем **Redux Toolkit** (RTK) — официальный современный способ писать на Redux. Старый «чистый» Redux с `switch` и `ACTION_TYPES` в новых проектах не пишут.

| Инструмент   | Когда использовать                                                          |
| ------------ | --------------------------------------------------------------------------- |
| `useState`   | данные нужны одному компоненту (и, может, его детям): открыто ли меню, текст в поле |
| `useContext` | редко меняющиеся данные для всего дерева: тема, язык, «залогинен ли»        |
| **Redux**    | данные нужны многим компонентам в разных местах и часто меняются: выбранный пост, корзина, фильтры, пользователь |

> **Не всё подряд в Redux.** Открыта ли модалка, что введено в поле — это локальное состояние, ему место в `useState`.

---

## 5.2. Главные понятия

| Понятие      | Что это                                                             | Пример                                    |
| ------------ | ------------------------------------------------------------------- | ----------------------------------------- |
| **store**    | хранилище: один большой объект со всем состоянием приложения        | `{ selectedPost: { post: null } }`        |
| **slice**    | «кусок» store про одну тему + функции, которые его меняют           | `selectedPostSlice`                       |
| **action**   | объект-событие «что случилось»: `type` + данные `payload`           | `{ type: 'selectedPost/selectPost', payload: post }` |
| **reducer**  | функция, которая по action меняет state                             | `selectPost: (state, action) => { ... }`  |
| **dispatch** | «отправить» action в store                                          | `dispatch(selectPost(post))`              |
| **selector** | функция, которая достаёт нужное из store                            | `(state) => state.selectedPost.post`      |

### Как ходят данные

1. **Клик** — пользователь нажал на пост.
2. **dispatch** — компонент вызывает `dispatch(selectPost(post))`.
3. **reducer** — Redux находит нужный reducer, тот записывает пост в state.
4. **store** — в store лежит новый state.
5. **useSelector** — все компоненты, которые читают выбранный пост, перерисовываются.

Данные всегда идут **по кругу в одну сторону**. Компонент не меняет store напрямую — только отправляет action.

---

## 5.3. Устанавливаем

```bash
npm install @reduxjs/toolkit react-redux
```

- `@reduxjs/toolkit` — сам Redux и удобные функции: `createSlice`, `configureStore`;
- `react-redux` — связь с React: `Provider`, `useSelector`, `useDispatch`.

Всё, что связано с Redux, кладём в папку `src/store/`.

---

## 5.4. Создаём slice

Slice описывает один кусок состояния: как он выглядит, с чего начинается и как меняется.

`src/store/selectedPostSlice.ts`

```ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Post } from '../data/posts';
import type { RootState } from './store';

// 1. Как выглядит этот кусок состояния
type SelectedPostState = {
  post: Post | null;
};

// 2. Значение при старте приложения: ничего не выбрано
const initialState: SelectedPostState = {
  post: null,
};

// 3. Слайс = состояние + функции, которые его меняют
export const selectedPostSlice = createSlice({
  name: 'selectedPost',
  initialState,
  reducers: {
    // action.payload — то, что передали при вызове: selectPost(post)
    selectPost: (state, action: PayloadAction<Post>) => {
      state.post = action.payload;
    },
    clearSelectedPost: (state) => {
      state.post = null;
    },
  },
});

// 4. Action creators — их вызываем в компонентах через dispatch
export const { selectPost, clearSelectedPost } = selectedPostSlice.actions;

// 5. Селектор — функция, которая достаёт нужное из store
export const selectSelectedPost = (state: RootState) => state.selectedPost.post;

// 6. Reducer — подключаем в store
export default selectedPostSlice.reducer;
```

- `name` — префикс для action: `selectPost` превратится в `{ type: 'selectedPost/selectPost' }`.
- `reducers` — по одной функции на каждое действие. `createSlice` сам создаёт из них **action creators**: `selectPost(post)` вернёт готовый объект `{ type, payload }`.
- `PayloadAction<Post>` — говорим TypeScript, что в `payload` лежит пост.

> **Почему можно писать `state.post = ...`?** В React state менять напрямую нельзя. Redux Toolkit внутри использует библиотеку **Immer**: мы пишем как будто меняем объект, а Immer сам создаёт новую копию. Так можно **только внутри `createSlice`**.

---

## 5.5. Создаём store

`src/store/store.ts`

```ts
import { configureStore } from '@reduxjs/toolkit';
import selectedPostReducer from './selectedPostSlice';

export const store = configureStore({
  reducer: {
    // ключ selectedPost — так этот кусок будет называться в state
    selectedPost: selectedPostReducer,
  },
});

// Типы для TypeScript: TS сам выводит их из store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

Store собирается из слайсов. Появится новый слайс (например, корзина) — добавим строку `cart: cartReducer`, и в state появится `state.cart`.

---

## 5.6. Хуки с типами

Обычные `useSelector` и `useDispatch` не знают, как устроен наш store. Делаем их версии с типами один раз и дальше используем только их:

`src/store/hooks.ts`

```ts
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// Те же useDispatch и useSelector, но уже знают типы нашего store
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

Теперь VS Code подсказывает поля state: пишем `state.` — видим `selectedPost`.

---

## 5.7. Подключаем store

Оборачиваем приложение в `Provider` — как `BrowserRouter` и `ThemeProvider`. Теперь store доступен в любом компоненте:

`src/main.tsx`

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme/theme';
import { store } from './store/store';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider theme={theme} defaultMode="system">
          <CssBaseline />
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
```

---

## 5.8. Практика: храним выбранный пост

Задача: клик по посту в списке **выбирает** его. Выбранный пост:

- подсвечивается в списке;
- показывается в карточке под списком;
- виден в шапке на любой странице;
- не теряется при переходе на другую страницу.

### Список постов: записываем в store

`src/pages/PostsPage/PostsPage.tsx`

```tsx
import { Link } from 'react-router';
import {
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { posts } from '../../data/posts';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectPost, selectSelectedPost } from '../../store/selectedPostSlice';
import { SelectedPost } from '../../components/SelectedPost/SelectedPost';

export const PostsPage = () => {
  const dispatch = useAppDispatch();
  // читаем из store: какой пост сейчас выбран
  const selectedPost = useAppSelector(selectSelectedPost);

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Посты
      </Typography>

      <List>
        {posts.map((post) => (
          <ListItem
            key={post.id}
            disablePadding
            secondaryAction={
              <Button component={Link} to={`/posts/${post.id}`} size="small">
                Читать
              </Button>
            }
          >
            <ListItemButton
              // подсвечиваем выбранный пост
              selected={selectedPost?.id === post.id}
              // кладём пост в store
              onClick={() => dispatch(selectPost(post))}
            >
              <ListItemText primary={post.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <SelectedPost />
    </>
  );
};
```

- `useAppDispatch()` — получаем функцию `dispatch`.
- `dispatch(selectPost(post))` — отправляем action «выбрали этот пост».
- `useAppSelector(selectSelectedPost)` — читаем выбранный пост. Когда он изменится, компонент перерисуется сам.

### Карточка выбранного поста: читаем из store

Обратите внимание: `SelectedPost` **не получает пропсов**. Он сам берёт пост из store.

`src/components/SelectedPost/SelectedPost.tsx`

```tsx
import { Button, Paper, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearSelectedPost, selectSelectedPost } from '../../store/selectedPostSlice';

export const SelectedPost = () => {
  const dispatch = useAppDispatch();
  const post = useAppSelector(selectSelectedPost);

  if (!post) {
    return <Typography color="text.secondary">Выберите пост из списка</Typography>;
  }

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="overline">Выбранный пост</Typography>
      <Typography variant="h5" gutterBottom>
        {post.title}
      </Typography>
      <Typography sx={{ mb: 2 }}>{post.text}</Typography>
      <Button onClick={() => dispatch(clearSelectedPost())}>Сбросить выбор</Button>
    </Paper>
  );
};
```

### Шапка: тот же пост в другом конце приложения

`Header` и `PostsPage` никак не связаны пропсами, но видят одни и те же данные:

`src/components/Header/SelectedPostChip.tsx`

```tsx
import { Chip } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearSelectedPost, selectSelectedPost } from '../../store/selectedPostSlice';

export const SelectedPostChip = () => {
  const dispatch = useAppDispatch();
  const post = useAppSelector(selectSelectedPost);

  if (!post) return null;

  return (
    <Chip
      label={`Выбран: ${post.title}`}
      color="primary"
      variant="outlined"
      // крестик на чипе сбрасывает выбор
      onDelete={() => dispatch(clearSelectedPost())}
    />
  );
};
```

В `Header.tsx` добавляем чип рядом с кнопкой темы:

```tsx
import { SelectedPostChip } from './SelectedPostChip';

// ...внутри <Toolbar>, перед <ThemeToggle />
<SelectedPostChip />
<ThemeToggle />
```

### Страница поста: тоже запоминаем выбор

Если пост открыли по ссылке `/posts/2`, тоже кладём его в store:

`src/pages/PostPage/PostPage.tsx`

```tsx
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Typography } from '@mui/material';
import { posts } from '../../data/posts';
import { useAppDispatch } from '../../store/hooks';
import { selectPost } from '../../store/selectedPostSlice';

export const PostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const post = posts.find((p) => p.id === Number(id));

  // открыли пост по ссылке — тоже запоминаем его как выбранный
  useEffect(() => {
    if (post) {
      dispatch(selectPost(post));
    }
  }, [post, dispatch]);

  if (!post) {
    return <Typography>Пост не найден</Typography>;
  }

  return (
    <>
      <Button onClick={() => navigate(-1)}>← Назад</Button>
      <Typography variant="h4" gutterBottom>
        {post.title}
      </Typography>
      <Typography>{post.text}</Typography>
    </>
  );
};
```

`dispatch` вызываем в `useEffect`, а не прямо в теле компонента: менять store во время отрисовки нельзя.

---

## 5.9. Проверяем

1. `npm run dev`, открываем `/posts`.
2. Кликаем по посту — он подсвечивается, внизу появляется карточка, в шапке — чип «Выбран: …».
3. Переходим на «О проекте» — чип в шапке **остался**.
4. Возвращаемся на «Посты» — пост **всё ещё выбран**. С `useState` выбор бы потерялся.
5. Нажимаем крестик на чипе — выбор сбросился везде сразу.

> **Redux DevTools.** Поставьте расширение **Redux DevTools** для Chrome или Firefox. `configureStore` подключает его сам. Во вкладке Redux видно каждый action, его `payload` и state до и после. Это главный инструмент отладки.

> **После перезагрузки страницы (F5) store пустой.** Store живёт в памяти вкладки. Чтобы данные переживали перезагрузку, их сохраняют в `localStorage` — это отдельная тема.

---

## 5.10. Итоговая структура

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.tsx
│   │   ├── SelectedPostChip.tsx   # читает store
│   │   └── ThemeToggle.tsx
│   ├── Layout/
│   └── SelectedPost/
│       └── SelectedPost.tsx       # читает store
├── data/
│   └── posts.ts
├── pages/
├── store/
│   ├── hooks.ts                   # useAppDispatch, useAppSelector
│   ├── selectedPostSlice.ts       # state + reducers + actions + селектор
│   └── store.ts                   # configureStore + типы
├── App.tsx
└── main.tsx                       # <Provider store={store}>
```

Новые данные в Redux = **4 шага**:

1. Создать слайс `src/store/имяSlice.ts` через `createSlice`.
2. Добавить его reducer в `configureStore` в `store.ts`.
3. Читать в компоненте: `useAppSelector(селектор)`.
4. Менять: `dispatch(action(данные))`.

---

## 5.11. Частые ошибки

- **Забыли `<Provider store={store}>`** — ошибка `could not find react-redux context value`. `Provider` должен оборачивать всё приложение.
- **Меняем state вне reducer**: `selectedPost.title = 'x'` в компоненте — так нельзя. Менять данные можно только через `dispatch`.
- **Забыли `dispatch`**: просто `selectPost(post)` — ничего не произойдёт. Функция только создаёт action, отправляет его `dispatch`.
- **Забыли добавить reducer в `store.ts`** — `state.selectedPost` будет `undefined`.
- **В reducer и меняем state, и делаем `return`** — выбирайте одно: либо `state.post = ...`, либо `return { ...новый state }`.
- **Кладём в Redux всё подряд** — открыта ли модалка, что введено в поле — это `useState`. В Redux только то, что нужно нескольким частям приложения.
- **Используем `useSelector` / `useDispatch` без типов** — TypeScript не подскажет поля. Берите `useAppSelector` / `useAppDispatch` из `store/hooks.ts`.

---

# Глава 6. RTK Query: запросы к серверу

## 6.1. Зачем нужен RTK Query

Посмотрите, как сейчас грузятся посты в нашем блоге. В `HomePage`, `PostsPage` и `PostPage` повторяется одно и то же:

```tsx
const [isLoading, setIsLoading] = useState<boolean>(true);
const [posts, setPosts] = useState<Post[]>([]);

useEffect(() => {
  getPosts()
    .then((fetched) => {
      setPosts(fetched);
      dispatch(loadedPosts(fetched)); // и ещё копия в Redux
    })
    .catch(() => console.error('error'))
    .finally(() => setIsLoading(false));
}, []);
```

Что здесь плохо:

1. **Один и тот же код в трёх местах.** `useState` для данных, `useState` для загрузки, `useEffect`, `then / catch / finally`. Нужна ошибка — пишем ещё один `useState`.
2. **Нет кэша.** Ушли с главной на «О проекте» и вернулись — посты грузятся заново, снова скелетон.
3. **Данные дублируются.** Посты лежат и в `useState` страницы, и в `postsSlice`. Легко получить две разные версии.
4. **После изменения данных список устаревает.** Создали или удалили пост — список сам не узнает, его надо перезапросить руками.

**RTK Query** — часть Redux Toolkit для работы с сервером. Мы один раз описываем запросы, а он сам:

- делает запрос и отдаёт `data`, `isLoading`, `isError`;
- **кэширует** ответ: вернулись на страницу — данные показываются сразу;
- **не делает лишних запросов**: если два компонента просят одно и то же, запрос уйдёт один;
- **перезапрашивает** список после создания или удаления поста;
- кладёт всё в Redux store, так что в Redux DevTools видно каждый запрос.

Было и станет:

```tsx
// было: ~15 строк в каждой странице
const [isLoading, setIsLoading] = useState(true);
const [posts, setPosts] = useState<Post[]>([]);
useEffect(() => { /* ... */ }, []);

// стало: одна строка
const { data, isLoading, isError } = useGetPostsQuery({ limit: 11 });
```

| Что храним               | Где                         | Пример                                     |
| ------------------------ | --------------------------- | ------------------------------------------ |
| Данные с сервера         | **RTK Query**               | список постов, один пост, профиль          |
| Общее состояние клиента  | обычный slice (`createSlice`) | выбранный пост, лайки, корзина            |
| Локальное состояние      | `useState`                  | текст в поле поиска, открыта ли модалка    |

> RTK Query ставить отдельно не нужно — он уже внутри `@reduxjs/toolkit`.

---

## 6.2. Наш сервер и Swagger

Бэкенд блога: `https://studapi.teachmeskills.by`

Документация: **[Swagger](https://studapi.teachmeskills.by/api/schema/swagger-ui/)**. Это страница, где описаны все адреса API: какие параметры принимают и что возвращают. Каждый запрос там можно выполнить кнопкой **Try it out**.

Нам нужны:

| Метод    | Адрес                     | Что делает                         | Нужен токен |
| -------- | ------------------------- | ---------------------------------- | ----------- |
| `GET`    | `/blog/posts/`            | список постов                      | нет         |
| `GET`    | `/blog/posts/{id}/`       | один пост                          | нет         |
| `POST`   | `/blog/posts/`            | создать пост (с картинкой)         | да          |
| `DELETE` | `/blog/posts/{id}/`       | удалить пост                       | да          |
| `GET`    | `/blog/posts/my_posts/`   | мои посты                          | да          |
| `POST`   | `/auth/jwt/create/`       | логин: email + пароль → токены     | нет         |

Список постов приходит не массивом, а объектом **с пагинацией**:

```json
{
  "count": 1418,
  "next": "http://studapi.teachmeskills.by/blog/posts/?limit=2&offset=2",
  "previous": null,
  "results": [
    { "id": 1, "image": "https://...", "text": "...", "date": "2021-10-06",
      "lesson_num": 123, "title": "...", "description": "...", "author": 7 }
  ]
}
```

Параметры списка: `limit` (сколько постов), `offset` (сколько пропустить), `search` (поиск), `ordering` (сортировка, например `-date`).

> Лайков и дизлайков на сервере **нет**. Они останутся у нас в обычном slice (см. 6.8).

---

## 6.3. Главные понятия

| Понятие           | Что это                                                                  |
| ----------------- | ------------------------------------------------------------------------ |
| `createApi`       | создаёт «API-слой»: базовый адрес + список запросов                      |
| `fetchBaseQuery`  | обёртка над `fetch`: подставляет `baseUrl`, заголовки, разбирает JSON    |
| **endpoint**      | один запрос к серверу: «получить посты», «удалить пост»                  |
| **query**         | запрос на **чтение** (`GET`). Хук `useXxxQuery` запускается сам          |
| **mutation**      | запрос на **изменение** (`POST`, `PUT`, `PATCH`, `DELETE`). Хук `useXxxMutation` даёт функцию, которую вызываем по клику |
| **tag**           | ярлык в кэше. Query говорит «я даю `Post`» (`providesTags`), mutation — «я испортил `Post`» (`invalidatesTags`). Все query с этим тегом перезапросятся |
| `injectEndpoints` | добавить эндпоинты в уже созданный API из другого файла                  |

---

## 6.4. Базовый API

Один `createApi` на весь проект. В нём только общее: адрес сервера и заголовки. Сами запросы добавим в отдельных файлах — так делает и автогенерация (6.9).

`src/store/api/baseApi.ts`

```ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  // ключ, под которым кэш RTK Query лежит в store: state.api
  reducerPath: 'api',

  // как делать запросы: обёртка над fetch с общим адресом сервера
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://studapi.teachmeskills.by',
    // перед каждым запросом: если есть токен, добавляем заголовок
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('access');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),

  // «ярлыки» для кэша: по ним RTK Query понимает, что пора перезапросить
  tagTypes: ['Post'],

  // эндпоинты добавим в отдельных файлах через injectEndpoints
  endpoints: () => ({}),
});
```

> Импорт именно из `@reduxjs/toolkit/query/react` — только эта версия создаёт React-хуки.

---

## 6.5. Подключаем к store

У RTK Query свой reducer (там лежит кэш) и свой middleware (он отправляет запросы). Добавляем оба:

`src/store/store.ts`

```ts
import { configureStore } from '@reduxjs/toolkit';
import { createLogger } from 'redux-logger';
import selectedPostReducer from './selectedPostSlice';
import postsReducer from './postsSlice';
import { baseApi } from './api/baseApi';

const logger = createLogger();

export const store = configureStore({
  reducer: {
    selectedPost: selectedPostReducer,
    fetchedPosts: postsReducer,
    // кэш запросов: state.api
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    // middleware RTK Query: отправляет запросы, чистит старый кэш
    getDefaultMiddleware().concat(baseApi.middleware, logger),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

`main.tsx` не меняется: `<Provider store={store}>` уже есть.

---

## 6.6. Пишем API руками

Сначала обновим тип поста под сервер. `likes` и `dislikes` убираем — их сервер не присылает:

`src/types/post.ts`

```ts
// Пост — ровно то, что присылает сервер (схема Post в Swagger)
export interface Post {
  id: number;
  image: string;
  text: string;
  date?: string; // "2026-11-09"
  lesson_num: number;
  title: string;
  description: string;
  author: number;
}

// Ответ сервера со списком: посты + данные для пагинации
export interface PostsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Post[];
}

// Что можно передать в GET /blog/posts/
export interface GetPostsParams {
  limit?: number;
  offset?: number;
  search?: string;
  ordering?: string;
}
```

Теперь сами запросы. Каждый эндпоинт — это `build.query` или `build.mutation` с двумя типами: **что приходит** и **что передаём**.

`src/store/api/postsApi.ts`

```ts
import { baseApi } from './baseApi';
import type { GetPostsParams, Post, PostsResponse } from '../../types/post';

export const postsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // GET /blog/posts/?limit=..&offset=..&search=..
    // build.query<ЧтоПриходит, ЧтоПередаём>
    getPosts: build.query<PostsResponse, GetPostsParams>({
      query: (params) => ({ url: '/blog/posts/', params }),
      providesTags: ['Post'],
    }),

    // GET /blog/posts/5/
    getPostById: build.query<Post, number>({
      query: (id) => `/blog/posts/${id}/`,
      providesTags: (_result, _error, id) => [{ type: 'Post', id }],
    }),

    // POST /blog/posts/ — картинку отправляем файлом, поэтому FormData
    createPost: build.mutation<Post, FormData>({
      query: (formData) => ({ url: '/blog/posts/', method: 'POST', body: formData }),
      invalidatesTags: ['Post'],
    }),

    // DELETE /blog/posts/5/
    deletePost: build.mutation<void, number>({
      query: (id) => ({ url: `/blog/posts/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Post'],
    }),
  }),
});

// Хуки RTK Query создал сам: use + ИмяЭндпоинта + Query/Mutation
export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useDeletePostMutation,
} = postsApi;
```

- `query` возвращает либо строку-адрес, либо объект `{ url, method, body, params }`.
- `params` превращается в query string: `{ limit: 11, search: 'react' }` → `?limit=11&search=react`.
- `providesTags: ['Post']` — «этот ответ про посты». `invalidatesTags: ['Post']` — «посты изменились, перезапросите всё, что их даёт».
- Имя хука собирается из имени эндпоинта: `getPosts` → `useGetPostsQuery`, `deletePost` → `useDeletePostMutation`.

---

## 6.7. Используем в компонентах

### Главная: список постов

`src/pages/HomePage/HomePage.tsx`

```tsx
import { Alert, Box, Skeleton } from '@mui/material';
import { Card } from '../../components/Card/Card';
import { useGetPostsQuery } from '../../store/api/postsApi';

export const HomePage = () => {
  // один хук вместо useState + useEffect + then/catch/finally
  const { data, isLoading, isError } = useGetPostsQuery({ limit: 11 });

  if (isLoading) {
    return <Skeleton height={300} width={600} />;
  }

  if (isError || !data) {
    return <Alert severity="error">Не удалось загрузить посты</Alert>;
  }

  const posts = data.results;
  const firstPost = posts[0] ?? null;
  const mediumPosts = posts.slice(1, 5);
  const smallPosts = posts.slice(5);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {firstPost && <Card postData={firstPost} />}
      {mediumPosts.map((post) => <Card key={post.id} postData={post} variant="medium" />)}
      {smallPosts.map((post) => <Card key={post.id} postData={post} variant="small" />)}
    </Box>
  );
};
```

Что возвращает query-хук:

| Поле         | Что значит                                                                  |
| ------------ | --------------------------------------------------------------------------- |
| `data`       | ответ сервера (пока не пришёл — `undefined`)                                |
| `isLoading`  | **первая** загрузка, данных ещё нет — показываем скелетон                   |
| `isFetching` | идёт **любой** запрос, в том числе повторный (данные уже есть, но обновляются) |
| `isError`    | запрос упал                                                                 |
| `error`      | сама ошибка: `{ status: 404, data: ... }`                                   |
| `refetch`    | функция «запросить заново»                                                  |

### Страница постов: поиск

Аргумент хука изменился — RTK Query сам делает новый запрос. `useEffect` с зависимостями писать не нужно:

`src/pages/PostsPage/PostsPage.tsx`

```tsx
import { useState } from 'react';
import { Alert, Box, Skeleton, TextField } from '@mui/material';
import { Card } from '../../components/Card/Card';
import { useGetPostsQuery } from '../../store/api/postsApi';

export const PostsPage = () => {
  const [search, setSearch] = useState('');

  // поменялся search — RTK Query сам сделает новый запрос
  const { data, isFetching, isError } = useGetPostsQuery({ limit: 20, search });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="Поиск"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {isError && <Alert severity="error">Не удалось загрузить посты</Alert>}
      {isFetching && <Skeleton height={300} width={600} />}

      {data?.results.map((post) => (
        <Card key={post.id} postData={post} variant="search" />
      ))}
    </Box>
  );
};
```

> Каждый новый `search` — отдельная запись в кэше. Напечатали «react», стёрли, напечатали снова — второй раз ответ возьмётся из кэша.

### Страница поста

`src/pages/PostPage/PostPage.tsx`

```tsx
import { useParams } from 'react-router';
import { Alert, Box, Skeleton } from '@mui/material';
import { Card } from '../../components/Card/Card';
import { useGetPostByIdQuery } from '../../store/api/postsApi';

export const PostPage = () => {
  const { id } = useParams();

  const { data: post, isLoading, isError } = useGetPostByIdQuery(Number(id));

  if (isLoading) return <Skeleton height={300} width={600} />;
  if (isError || !post) return <Alert severity="error">Пост не найден</Alert>;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Card postData={post} variant="search" />
    </Box>
  );
};
```

### Mutation: удаляем пост

Mutation **не запускается сама**. Хук возвращает массив: функцию-запуск и состояние запроса.

`src/components/DeletePostButton/DeletePostButton.tsx`

```tsx
import { Button } from '@mui/material';
import { useDeletePostMutation } from '../../store/api/postsApi';

export const DeletePostButton = ({ id }: { id: number }) => {
  // [функция-запуск, { состояние запроса }]
  const [deletePost, { isLoading }] = useDeletePostMutation();

  const handleDelete = async () => {
    try {
      await deletePost(id).unwrap();
      // список постов обновится сам: deletePost сбросил тег 'Post'
    } catch {
      alert('Не получилось удалить пост');
    }
  };

  return (
    <Button color="error" onClick={handleDelete} disabled={isLoading}>
      Удалить
    </Button>
  );
};
```

- `.unwrap()` — превращает результат в обычный Promise: успех → данные, ошибка → `catch`. Без `unwrap` ошибка не попадёт в `catch`.
- После удаления `invalidatesTags: ['Post']` помечает кэш постов устаревшим, и `useGetPostsQuery` на главной перезапросится сам.

> Создавать и удалять посты можно только с токеном (см. 6.10). Без него сервер ответит `401`.

Создание поста — так же, только данные собираем в `FormData` (в посте есть файл-картинка):

```tsx
const [createPost, { isLoading }] = useCreatePostMutation();

const handleSubmit = async (image: File) => {
  const formData = new FormData();
  formData.append('title', 'Мой пост');
  formData.append('text', '...');        // минимум 200 символов
  formData.append('description', '...'); // минимум 50 символов
  formData.append('lesson_num', '6');
  formData.append('image', image);

  await createPost(formData).unwrap();
};
```

---

## 6.8. Лайки остаются в slice

Лайков на сервере нет, поэтому это **клиентское** состояние — ему место в обычном slice. А вот сами посты из `postsSlice` убираем: теперь их хранит RTK Query, и `loadedPosts` больше не нужен.

Храним лайки по `id` поста. Названия action и селекторов оставляем прежними — `CardFooter` менять не придётся:

`src/store/postsSlice.ts`

```ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from './store';

type Reactions = { likes: number; dislikes: number };

type PostsState = {
  // лайки по id поста: { 12: { likes: 3, dislikes: 0 } }
  reactions: Record<number, Reactions>;
};

const initialState: PostsState = {
  reactions: {},
};

export const postsSlice = createSlice({
  name: 'fetchedPosts',
  initialState,
  reducers: {
    likePostById: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.reactions[id] ??= { likes: 0, dislikes: 0 };
      state.reactions[id].likes += 1;
    },
    dislikePostById: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.reactions[id] ??= { likes: 0, dislikes: 0 };
      state.reactions[id].dislikes += 1;
    },
  },
});

export const { likePostById, dislikePostById } = postsSlice.actions;

export const selectCountLikesOfPost = (id: number) => (state: RootState) =>
  state.fetchedPosts.reactions[id]?.likes ?? 0;

export const selectCountDisLikesOfPost = (id: number) => (state: RootState) =>
  state.fetchedPosts.reactions[id]?.dislikes ?? 0;

export default postsSlice.reducer;
```

Папку `src/mocks/` можно удалить — данные теперь приходят с сервера.

> **Правило:** данные с сервера не копируем в свой slice через `dispatch(loadedPosts(...))`. Источник правды один — кэш RTK Query. Нужны посты в другом компоненте — просто вызываем там тот же хук: запрос не повторится, данные возьмутся из кэша.

---

## 6.9. Автогенерация API из Swagger

Писать эндпоинты и типы руками долго, и легко ошибиться: опечатка в адресе, забыли поле в типе, на сервере поменяли ответ. Swagger уже **знает** все адреса и типы — пусть код по нему напишет генератор.

Swagger-страница строится по файлу-схеме (**OpenAPI**). Её JSON лежит тут: `https://studapi.teachmeskills.by/api/schema/?format=json`. Генератор `@rtk-query/codegen-openapi` читает схему и создаёт файл с эндпоинтами, типами и хуками.

### Устанавливаем

```bash
npm install -D @rtk-query/codegen-openapi esbuild-runner
```

- `@rtk-query/codegen-openapi` — сам генератор;
- `esbuild-runner` — нужен, чтобы генератор смог прочитать конфиг на TypeScript (`.ts`). Без него будет ошибка `neither esbuild-runner nor ts-node are installed`.

### Конфиг

В корне проекта (рядом с `package.json`):

`openapi-config.ts`

```ts
import type { ConfigFile } from '@rtk-query/codegen-openapi';

const config: ConfigFile = {
  // откуда брать описание API (тот же JSON, по которому строится Swagger)
  schemaFile: 'https://studapi.teachmeskills.by/api/schema/?format=json',

  // наш пустой createApi, в который будут добавлены эндпоинты
  apiFile: './src/store/api/baseApi.ts',
  apiImport: 'baseApi',

  // куда положить результат
  outputFile: './src/store/api/blogApi.generated.ts',
  exportName: 'blogApi',

  // сгенерировать хуки useXxxQuery / useXxxMutation
  hooks: true,
  // проставить providesTags / invalidatesTags по разделам Swagger
  tag: true,

  // берём только нужное: посты, группы и логин
  filterEndpoints: [/^blog/, /^authJwt/],
};

export default config;
```

### Скрипт в `package.json`

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "api:generate": "rtk-query-codegen-openapi openapi-config.ts"
}
```

Запускаем:

```bash
npm run api:generate
```

В терминале: `Generating ./src/store/api/blogApi.generated.ts` → `Done`.

### Что получилось

Имена берутся из `operationId` в схеме (их видно в Swagger, если раскрыть запрос):

| Запрос                     | `operationId`             | Хук                                 |
| -------------------------- | ------------------------- | ----------------------------------- |
| `GET /blog/posts/`         | `blog_posts_list`         | `useBlogPostsListQuery`             |
| `GET /blog/posts/{id}/`    | `blog_posts_retrieve`     | `useBlogPostsRetrieveQuery`         |
| `POST /blog/posts/`        | `blog_posts_create`       | `useBlogPostsCreateMutation`        |
| `PATCH /blog/posts/{id}/`  | `blog_posts_partial_update` | `useBlogPostsPartialUpdateMutation` |
| `DELETE /blog/posts/{id}/` | `blog_posts_destroy`      | `useBlogPostsDestroyMutation`       |
| `GET /blog/posts/my_posts/` | `blog_posts_my_posts_list` | `useBlogPostsMyPostsListQuery`    |
| `POST /auth/jwt/create/`   | `auth_jwt_create_create`  | `useAuthJwtCreateCreateMutation`    |

Кусочек сгенерированного файла — это тот же `injectEndpoints`, что мы писали руками:

```ts
import { baseApi as api } from './baseApi';
export const addTagTypes = ['auth', 'blog'] as const;
const injectedRtkApi = api
  .enhanceEndpoints({ addTagTypes })
  .injectEndpoints({
    endpoints: (build) => ({
      blogPostsList: build.query<BlogPostsListApiResponse, BlogPostsListApiArg>({
        query: (queryArg) => ({
          url: `/blog/posts/`,
          params: {
            author__course_group: queryArg.authorCourseGroup,
            limit: queryArg.limit,
            offset: queryArg.offset,
            ordering: queryArg.ordering,
            search: queryArg.search,
          },
        }),
        providesTags: ['blog'],
      }),
      // ...
    }),
  });

export type PostRead = {
  id: number;
  image: string;
  text: string;
  date?: string;
  lesson_num: number;
  title: string;
  description: string;
  author: number;
};
// ...
export const { useBlogPostsListQuery, useBlogPostsRetrieveQuery /* ... */ } = injectedRtkApi;
```

> Типы с суффиксом `Read` — то, что сервер **присылает** (есть `id`). Без суффикса — то, что мы **отправляем** (`id` нет, его выдаёт сервер).

### Переходим на сгенерированный код

**1. Типы.** Свои интерфейсы больше не пишем — берём сгенерированные. Остальные файлы проекта продолжают импортировать `Post` отсюда и ничего не замечают:

`src/types/post.ts`

```ts
// Типы теперь берём из сгенерированного файла — они всегда совпадают с сервером
export type {
  PostRead as Post,
  PaginatedPostListRead as PostsResponse,
} from '../store/api/blogApi.generated';
```

**2. Теги.** Генератор с `tag: true` использует теги по разделам Swagger: `'blog'` и `'auth'`. В `baseApi.ts` меняем `tagTypes`:

```ts
// теги 'blog' и 'auth' генератор добавит сам; 'blog' объявляем для своего createPost
tagTypes: ['blog'],
```

**3. Хуки.** Меняем импорты в страницах. Главное отличие: у сгенерированных хуков аргумент **всегда объект**.

`src/pages/HomePage/HomePage.tsx`

```tsx
import { useBlogPostsListQuery } from '../../store/api/blogApi.generated';

// ...
const { data, isLoading, isError } = useBlogPostsListQuery({ limit: 11 });

// в схеме results необязательный, поэтому ?? []
const posts = data?.results ?? [];
```

`src/pages/PostPage/PostPage.tsx`

```tsx
import { useBlogPostsRetrieveQuery } from '../../store/api/blogApi.generated';

// ...
// было: useGetPostByIdQuery(Number(id))
const { data: post, isLoading, isError } = useBlogPostsRetrieveQuery({ id: Number(id) });
```

Удаление: `useBlogPostsDestroyMutation()` и вызов `deletePost({ id }).unwrap()`.

**4. Что генератор не умеет.** Создание поста отправляет **файл** (`multipart/form-data`). Сгенерированный `useBlogPostsCreateMutation` отправит объект как JSON, и картинка потеряется. Такой эндпоинт оставляем рукописным — ручной и сгенерированный код спокойно живут вместе в одном `baseApi`:

`src/store/api/postsApi.ts`

```ts
import { baseApi } from './baseApi';
import type { Post } from '../../types/post';

// Только то, что генератор не умеет: отправка файла через FormData
export const postsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createPost: build.mutation<Post, FormData>({
      query: (formData) => ({ url: '/blog/posts/', method: 'POST', body: formData }),
      invalidatesTags: ['blog'],
    }),
  }),
});

export const { useCreatePostMutation } = postsApi;
```

### Правила работы с генерацией

- **`*.generated.ts` руками не правим.** Следующий `npm run api:generate` перезапишет все правки. Нужно что-то поменять — делаем это в своём файле через `injectEndpoints` или `enhanceEndpoints`.
- **Бэкенд поменялся — запускаем `npm run api:generate`.** Если поле переименовали, TypeScript сразу покажет все места, где оно используется.
- **Сгенерированный файл коммитим** в git — чтобы проект собирался без доступа к Swagger.

---

## 6.10. Логин и токен

Создавать, менять и удалять посты можно только авторизованным. Сервер использует **JWT**: отправляем email и пароль, получаем два токена:

- `access` — пропуск, живёт недолго. Его отправляем в каждом запросе в заголовке `Authorization: Bearer <access>`;
- `refresh` — чтобы получить новый `access`, когда старый истечёт.

Заголовок уже подставляет `prepareHeaders` в `baseApi.ts` (6.4) — осталось сохранить токен после логина:

`src/pages/LoginPage/LoginPage.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Alert, Box, Button, TextField } from '@mui/material';
import { useAuthJwtCreateCreateMutation } from '../../store/api/blogApi.generated';
import { useAuth } from '../../context/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const [createToken, { isLoading, isError }] = useAuthJwtCreateCreateMutation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      // POST /auth/jwt/create/ → { access, refresh }
      const tokens = await createToken({
        tokenObtainPairRequest: { email, password },
      }).unwrap();

      localStorage.setItem('access', tokens.access);
      localStorage.setItem('refresh', tokens.refresh);
      login();
      navigate('/posts');
    } catch {
      // ошибку покажет isError
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2, maxWidth: 360 }}>
      <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {isError && <Alert severity="error">Неверный email или пароль</Alert>}
      <Button type="submit" variant="contained" disabled={isLoading}>
        Войти
      </Button>
    </Box>
  );
};
```

Добавьте маршрут в `App.tsx`, например `<Route path="/login" element={<LoginPage />} />`.

> Аккаунт создаётся через `POST /auth/users/` и подтверждается письмом. `access`-токен живёт ограниченное время: когда сервер начнёт отвечать `401`, нужно получить новый через `/auth/jwt/refresh/` или просто войти заново. Автоматическое обновление токена — отдельная тема.

---

## 6.11. Проверяем

1. `npm run dev`, открываем главную. Во вкладке **Network** (F12) — запрос `posts/?limit=11`, на странице — посты с сервера.
2. Переходим на «О проекте» и обратно — **нового запроса нет**, посты появляются сразу: сработал кэш.
3. В **Redux DevTools** видно ветку `api` в state и actions вида `api/executeQuery/pending` → `api/executeQuery/fulfilled`.
4. На `/posts` печатаем в поиск — на каждое изменение уходит запрос с `?search=...`.
5. Ставим лайк — счётчик растёт, на сервер ничего не уходит (лайки в `postsSlice`).
6. Логинимся, удаляем свой пост — список перезапрашивается сам.

> **Кэш живёт 60 секунд** после того, как последний компонент перестал использовать данные. Потом запись удаляется, и следующий заход сделает запрос заново. Время меняется опцией `keepUnusedDataFor` в `createApi`.

---

## 6.12. Итоговая структура

```
react-blog/
├── openapi-config.ts              # настройки генератора
├── package.json                   # "api:generate": "rtk-query-codegen-openapi openapi-config.ts"
└── src/
    ├── pages/
    │   ├── HomePage/              # useBlogPostsListQuery
    │   ├── PostsPage/             # useBlogPostsListQuery + поиск
    │   ├── PostPage/              # useBlogPostsRetrieveQuery
    │   └── LoginPage/             # useAuthJwtCreateCreateMutation
    ├── store/
    │   ├── api/
    │   │   ├── baseApi.ts             # createApi: baseUrl, токен, tagTypes
    │   │   ├── blogApi.generated.ts   # сгенерирован, руками не трогаем
    │   │   └── postsApi.ts            # свои эндпоинты (createPost с FormData)
    │   ├── hooks.ts
    │   ├── postsSlice.ts          # только лайки
    │   ├── selectedPostSlice.ts
    │   └── store.ts               # + baseApi.reducer и baseApi.middleware
    └── types/
        └── post.ts                # реэкспорт PostRead as Post
```

Новый запрос к серверу:

1. Есть в Swagger → `npm run api:generate`, берём готовый хук из `blogApi.generated.ts`.
2. Нет или генератор не справился → пишем руками через `baseApi.injectEndpoints`.
3. Чтение — `useXxxQuery(аргументы)`, изменение — `const [mutate] = useXxxMutation()` и `mutate(...).unwrap()`.
4. Mutation должна сбрасывать (`invalidatesTags`) теги, которые дают (`providesTags`) нужные query.

---

## 6.13. Частые ошибки

- **Забыли `baseApi.middleware` в store** — в консоли предупреждение `Middleware for RTK-Query API at reducerPath "api" has not been added to the store`, запросы не работают как надо.
- **Забыли `[baseApi.reducerPath]: baseApi.reducer`** — в консоли ошибка `No data found at state.api. Did you forget to add the reducer to the store?`, данных нет.
- **Импорт из `@reduxjs/toolkit/query`** вместо `@reduxjs/toolkit/query/react` — хуков `useXxxQuery` не будет.
- **Вызываем хук в обработчике клика или в условии** — это хук, правила те же: только на верхнем уровне компонента. Для действий по клику — mutation.
- **Ждём, что mutation запустится сама** — нет, нужно вызвать функцию из массива: `const [deletePost] = useDeletePostMutation()` → `deletePost(id)`.
- **`try / catch` без `.unwrap()`** — ошибка не попадёт в `catch`, `await` вернёт `{ error }`.
- **Список не обновился после создания или удаления** — mutation не сбрасывает тот тег, который даёт query. Проверьте `providesTags` и `invalidatesTags`.
- **Копируем ответ в свой slice** через `dispatch(loadedPosts(data))` — два источника правды. Данные с сервера берём только из хука.
- **Правим `blogApi.generated.ts` руками** — правки пропадут после следующей генерации.
- **Аргумент сгенерированного хука не объектом**: `useBlogPostsRetrieveQuery(5)` — нужно `useBlogPostsRetrieveQuery({ id: 5 })`.
- **`401 Unauthorized`** — нет токена или он истёк. Проверьте `localStorage.getItem('access')` и заголовок `Authorization` во вкладке Network.
- **Забыли слеш в конце адреса**: `/blog/posts` вместо `/blog/posts/` — сервер ответит редиректом `301`. `GET` переживёт это лишним запросом, а `POST` и `DELETE` сломаются.

---

# Глава 7. HTTP и работа с API

## 7.1. HTTP-запрос: повторение

Каждый раз, когда фронтенд что-то просит у сервера, уходит **HTTP-запрос**. В ответ приходит **HTTP-ответ**. Посмотрим на настоящий запрос к нашему серверу.

*Запрос*

```none
GET /blog/posts/?limit=2&search=react HTTP/1.1    ← метод, путь, параметры
Host: studapi.teachmeskills.by                    ← заголовки
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
                                                  ← пустая строка
                                                  ← тело (у GET его нет)
```

*Ответ*

```none
HTTP/1.1 200 OK                                   ← код ответа
Content-Type: application/json                    ← заголовки
Allow: GET, POST, HEAD, OPTIONS

{"count":17,"next":"...","previous":null,"results":[...]}   ← тело
```

Из чего состоит запрос:

| Часть         | Что это                                  | Пример                                    |
| ------------- | ---------------------------------------- | ----------------------------------------- |
| **Метод**     | что хотим сделать                        | `GET`, `POST`, `DELETE`                   |
| **URL**       | куда стучимся                            | `https://studapi.teachmeskills.by/blog/posts/` |
| **Параметры** | уточнения после `?`, через `&`           | `?limit=2&search=react`                   |
| **Заголовки** | служебная информация о запросе           | `Authorization: Bearer ...`               |
| **Тело**      | данные, которые отправляем               | JSON или `FormData` с картинкой           |

Разберём адрес по частям:

```none
https://studapi.teachmeskills.by/blog/posts/?limit=2&search=react
└─┬──┘  └──────────┬──────────┘└────┬─────┘ └────────┬─────────┘
протокол         домен             путь       query-параметры
```

### Методы

| Метод    | Что делает                    | Тело  | В нашем API                                |
| -------- | ----------------------------- | ----- | ------------------------------------------ |
| `GET`    | получить данные               | нет   | `GET /blog/posts/` — список постов         |
| `POST`   | создать                       | есть  | `POST /blog/posts/` — создать пост         |
| `PUT`    | заменить **целиком**          | есть  | `PUT /blog/posts/{id}/` — все поля поста   |
| `PATCH`  | изменить **часть**            | есть  | `PATCH /blog/posts/{id}/` — только title   |
| `DELETE` | удалить                       | нет   | `DELETE /blog/posts/{id}/` — удалить пост  |

`PUT` и `PATCH` часто путают. `PUT` — «вот новый пост целиком» (забыли поле — сервер ответит ошибкой). `PATCH` — «поменяй только это»:

*PATCH: меняем только заголовок*

```ts
const formData = new FormData();
formData.append('title', 'Новый заголовок');

await fetch('https://studapi.teachmeskills.by/blog/posts/1862/', {
  method: 'PATCH',
  headers: { Authorization: `Bearer ${localStorage.getItem('access')}` },
  body: formData,
});
```

> Почему `FormData`, а не JSON? Посмотрите в Swagger блок **Request body** у `PATCH /blog/posts/{id}/`: сервер принимает `multipart/form-data`. Формат тела всегда смотрим в документации.

### Заголовки

| Заголовок        | Где      | Зачем                                                         |
| ---------------- | -------- | ------------------------------------------------------------- |
| `Content-Type`   | запрос   | в каком формате тело: `application/json`, `multipart/form-data` |
| `Accept`         | запрос   | в каком формате хотим ответ                                   |
| `Authorization`  | запрос   | кто мы: `Bearer <access-токен>`                               |
| `Content-Type`   | ответ    | в каком формате пришёл ответ                                  |
| `Allow`          | ответ    | какие методы можно для этого адреса                           |

Запрос со всеми частями на `fetch`:

*fetch: логин*

```ts
const response = await fetch('https://studapi.teachmeskills.by/auth/jwt/create/', {
  method: 'POST',                                     // метод
  headers: { 'Content-Type': 'application/json' },   // заголовки
  body: JSON.stringify({ email, password }),          // тело
});

const tokens = await response.json(); // { access, refresh }
```

> **Важно:** для `FormData` заголовок `Content-Type` **не ставим**. Браузер сам напишет `multipart/form-data; boundary=...`. Если указать руками — пропадёт `boundary`, и сервер не разберёт файл.

> Все запросы видно в браузере: **F12 → Network**. Кликаем по запросу: **Headers** — метод, адрес, заголовки; **Payload** — тело и параметры; **Response** — что ответил сервер.

---

## 7.2. Коды ответа HTTP

Первая строка ответа — **код** (статус). По первой цифре сразу понятно, что произошло:

| Группа | Смысл                  | Кто виноват       |
| ------ | ---------------------- | ----------------- |
| `1xx`  | информационные         | — (не встречаем)  |
| `2xx`  | успех                  | все молодцы       |
| `3xx`  | перенаправление        | адрес поменялся   |
| `4xx`  | ошибка **клиента**     | мы: не тот запрос |
| `5xx`  | ошибка **сервера**     | бэкенд            |

Коды, которые можно получить от нашего сервера (проверьте сами в Swagger или Postman):

| Код   | Название              | Когда                                   | Пример                                                   |
| ----- | --------------------- | --------------------------------------- | -------------------------------------------------------- |
| `200` | OK                    | всё получилось, есть тело               | `GET /blog/posts/`                                       |
| `201` | Created               | создали запись                          | частый ответ на `POST` в других API                      |
| `204` | No Content            | получилось, тела нет                    | `DELETE /blog/posts/{id}/`, у нас и `POST /blog/posts/`  |
| `301` | Moved Permanently     | адрес переехал                          | `GET /blog/posts` — без слеша в конце                    |
| `400` | Bad Request           | неправильные данные                     | `POST /auth/jwt/create/` с пустым телом                  |
| `401` | Unauthorized          | не знаем, кто вы                        | неверный пароль или истёк токен                          |
| `403` | Forbidden             | знаем, кто вы, но нельзя                | например, изменить чужой пост                            |
| `404` | Not Found             | такого нет                              | `GET /blog/posts/999999/`                                |
| `500` | Internal Server Error | сервер сломался                         | не наша вина, но показать ошибку надо                    |

Тело ошибки тоже полезно — сервер объясняет, что не так:

*Ответы с ошибками*

```json
// 404  GET /blog/posts/999999/
{ "detail": "Not found." }

// 400  POST /auth/jwt/create/  с телом {}
{ "email": ["This field is required."], "password": ["This field is required."] }

// 401  POST /auth/jwt/create/  с неверным паролем
{ "detail": "No active account found with the given credentials" }
```

> **Важно:** `fetch` **не считает ошибкой** ответы `4xx` и `5xx`. Промис отклоняется только если сети нет совсем. Код надо проверять самим:

*fetch: проверяем код*

```ts
const response = await fetch('https://studapi.teachmeskills.by/blog/posts/999999/');

console.log(response.status); // 404
console.log(response.ok);     // false — но catch НЕ сработает

if (!response.ok) {
  throw new Error(`Ошибка ${response.status}`);
}
const post = await response.json();
```

Как реагировать в интерфейсе:

| Код         | Что показываем                                    |
| ----------- | ------------------------------------------------- |
| `400`       | ошибки под полями формы (из тела ответа)          |
| `401`       | отправляем на страницу логина                     |
| `403`       | «Нет прав», прячем кнопку                         |
| `404`       | «Пост не найден»                                  |
| `5xx`, сеть | «Что-то пошло не так, попробуйте позже»           |

---

## 7.3. fetch: свой помощник для запросов

`fetch` встроен в браузер — ничего ставить не нужно. Но если писать его «голым» в каждом компоненте, одно и то же повторяется снова и снова. Поэтому один раз пишем небольшой помощник `request` и дальше пользуемся только им:

| Задача                       | «Голый» `fetch`                          | Наш `request`                            |
| ---------------------------- | ---------------------------------------- | ---------------------------------------- |
| Адрес сервера                | целиком в каждом запросе                 | один раз в `BASE_URL`                    |
| Query-параметры              | собираем строку руками                   | `{ params: { limit: 10 } }`              |
| Отправить JSON               | `JSON.stringify` + заголовок             | просто объект: `{ body: data }`          |
| Токен                        | заголовок в каждом запросе               | подставляется сам                        |
| Ошибка на `4xx` / `5xx`      | нет, проверяем `response.ok`             | **да**, попадаем в `catch`               |
| Разобрать JSON               | `await response.json()`                  | сразу возвращает данные                  |

### Первый запрос

*GET с параметрами*

```ts
// URLSearchParams собирает ?limit=2&search=react и сам кодирует кириллицу
const params = new URLSearchParams({ limit: '2', search: 'react' });

const response = await fetch(`https://studapi.teachmeskills.by/blog/posts/?${params}`);

response.status;                      // 200
response.headers.get('Content-Type'); // 'application/json'
const data = await response.json();   // { count: 17, next: '...', previous: null, results: [...] }
```

*POST с JSON*

```ts
const response = await fetch('https://studapi.teachmeskills.by/auth/jwt/create/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' }, // говорим серверу, что в теле JSON
  body: JSON.stringify({ email, password }),       // объект → строка
});
```

> `URLSearchParams` принимает только строки, поэтому `limit: '2'`, а не `2`. И `undefined` он превратит в строку `'undefined'` — пустые параметры нужно выкидывать самим. Это сделает наш помощник.

### Помощник request

`src/api/http.ts`

```ts
const BASE_URL = 'https://studapi.teachmeskills.by';

// Ошибка с кодом ответа и телом — чтобы в catch понимать, что случилось
export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, data: unknown) {
    super(`Ошибка ${status}`);
    this.status = status;
    this.data = data;
  }
}

type Params = Record<string, string | number | boolean | null | undefined>;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  params?: Params;      // → ?limit=10&search=react
  body?: unknown;       // объект → JSON, FormData → как есть
  signal?: AbortSignal; // чтобы отменить запрос
}

// тело ответа: у 204 его нет, а 500 может прийти HTML-страницей
const parseBody = (text: string) => {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

export const request = async <T>(
  url: string,
  { method = 'GET', params, body, signal }: RequestOptions = {},
): Promise<T> => {
  // 1. Query-параметры: пустые выкидываем, остальное кодирует URLSearchParams
  const query = new URLSearchParams();
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();

  // 2. Заголовки: токен, если он есть
  const headers = new Headers();
  const token = localStorage.getItem('access');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  // 3. Тело: FormData — как есть (Content-Type браузер поставит сам), объект — в JSON
  let payload: BodyInit | undefined;
  if (body instanceof FormData) {
    payload = body;
  } else if (body !== undefined) {
    headers.set('Content-Type', 'application/json');
    payload = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${url}${qs ? `?${qs}` : ''}`, {
    method,
    headers,
    body: payload,
    signal,
  });

  const data = parseBody(await response.text());

  // 4. 4xx / 5xx — fetch сам не бросает ошибку, бросаем мы
  if (!response.ok) throw new ApiError(response.status, data);

  return data as T;
};
```

Что здесь важно:

1. **Один `BASE_URL`.** Поменялся сервер — меняем одну строку.
2. **Пустые параметры выкидываем**: `{ search: undefined }` не превратится в `?search=undefined`.
3. **`FormData` не трогаем.** Для картинок отправляем `FormData`, и заголовок `Content-Type` не ставим: браузер сам допишет `boundary` (7.1).
4. **`response.text()`, а не `response.json()`.** У `204` тела нет, и `json()` упал бы. А `500` может прийти HTML-страницей. Читаем текст и пробуем разобрать.
5. **`ApiError`** — своя ошибка с `status` и `data`. Теперь `4xx` и `5xx` попадают в `catch`, как и должны.
6. **`<T>`** — тип ответа подсказываем при вызове: `request<Post>('/blog/posts/1/')`.

### Все запросы к постам в одном месте

`src/api/posts.ts`

```ts
import { request } from './http';
import type { Post } from '../types/post';

// ответ любого списка с пагинацией
export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// что можно передать в GET /blog/posts/
export interface PostsParams {
  limit?: number;
  offset?: number;
  search?: string;
  ordering?: string;
  author__course_group?: number;
}

export const postsService = {
  getList: (params: PostsParams, signal?: AbortSignal) =>
    request<Paginated<Post>>('/blog/posts/', { params: { ...params }, signal }),

  getById: (id: number) => request<Post>(`/blog/posts/${id}/`),

  create: (formData: FormData) => request('/blog/posts/', { method: 'POST', body: formData }),

  update: (id: number, formData: FormData) =>
    request<Post>(`/blog/posts/${id}/`, { method: 'PATCH', body: formData }),

  remove: (id: number) => request(`/blog/posts/${id}/`, { method: 'DELETE' }),
};
```

Компоненты больше не знают ни адреса сервера, ни как устроен `fetch`: они просто вызывают `postsService.getList(...)`.

### Обработка ошибок

```ts
import { ApiError } from './http';

try {
  const post = await postsService.getById(999999);
} catch (error) {
  if (error instanceof ApiError) {
    error.status; // 404
    error.data;   // { detail: 'Not found.' }
  } else if (error instanceof DOMException && error.name === 'AbortError') {
    // запрос отменили сами через AbortController — это не ошибка
  } else {
    // TypeError: Failed to fetch — сервер не ответил (нет сети, CORS)
  }
}
```

| Что пришло в `catch`        | Что случилось                         |
| --------------------------- | ------------------------------------- |
| `ApiError`                  | сервер ответил `4xx` / `5xx`          |
| `DOMException` `AbortError` | мы сами отменили запрос               |
| `TypeError`                 | ответа нет: сеть, CORS, сервер лежит  |

---

## 7.4. Инструменты: Swagger и Postman

Прежде чем писать код, запрос надо **попробовать руками**: какие параметры, что приходит в ответ, какие ошибки. Для этого два инструмента.

### Swagger

Открываем [Swagger нашего API](https://studapi.teachmeskills.by/api/schema/swagger-ui/#/blog/blog_posts_retrieve) — ссылка ведёт сразу на `GET /blog/posts/{id}/`.

1. Раскрываем блок **GET /blog/posts/{id}/**.
2. Жмём **Try it out**, в поле `id` пишем `1862`.
3. Жмём **Execute**.
4. Смотрим ниже:
   - **Curl** — тот же запрос командой для терминала;
   - **Request URL** — точный адрес, который ушёл на сервер;
   - **Server response** — код (`200`), тело и заголовки ответа.
5. Пробуем `id` = `999999` — видим `404` и `{ "detail": "Not found." }`.

Что ещё есть в Swagger:

- **Parameters** — какие query-параметры принимает адрес. У `GET /blog/posts/` это `limit`, `offset`, `search`, `ordering`, `author__course_group`.
- **Request body** — что и в каком формате отправлять (для `POST`, `PATCH`).
- **Responses** — какие коды и тела возможны.
- **Schemas** (внизу страницы) — все типы: какие поля у `Post`, какие обязательные, ограничения (`title` — до 250 символов, `text` — от 200).
- Кнопка **Authorize** (замок справа вверху) — вставляем `access`-токен без слова `Bearer`, и все запросы пойдут с авторизацией.

### Postman

[Postman](https://www.postman.com/downloads/) — программа для отправки запросов. В отличие от Swagger, запросы в ней **сохраняются**, их можно собрать в коллекцию и передать коллеге.

**Запрос на список постов:**

1. **New → HTTP**, метод `GET`, адрес `https://studapi.teachmeskills.by/blog/posts/`.
2. Вкладка **Params**: `limit` = `5`, `search` = `react`, `ordering` = `-date`. Postman сам допишет их в адрес.
3. **Send**. Внизу — тело ответа, код `200 OK`, время и размер, вкладка **Headers**.

**Логин и токен:**

1. `POST https://studapi.teachmeskills.by/auth/jwt/create/`
2. **Body → raw → JSON**:

```json
{ "email": "you@mail.com", "password": "your-password" }
```

3. **Send** — в ответе `access` и `refresh`.
4. Чтобы не копировать токен руками, во вкладке **Scripts → Post-response** пишем:

```js
pm.environment.set('access', pm.response.json().access);
```

5. В других запросах: вкладка **Authorization → Bearer Token**, значение `{{access}}`.

**Переменные окружения.** Создаём **Environment** с переменной `baseUrl` = `https://studapi.teachmeskills.by` и пишем адреса как `{{baseUrl}}/blog/posts/`. Поменялся сервер — меняем одну переменную.

**Импорт всего API.** **Import** → вставляем `https://studapi.teachmeskills.by/api/schema/?format=json` → Postman сам создаст коллекцию со всеми запросами из Swagger.

| Инструмент | Когда удобен                                                              |
| ---------- | ------------------------------------------------------------------------- |
| Swagger    | быстро посмотреть документацию и попробовать запрос, ничего не ставя       |
| Postman    | сохранить запросы, переменные, токен; повторять одно и то же много раз    |
| Network    | посмотреть, что **на самом деле** отправляет наш фронтенд                 |

---

## 7.5. Получаем данные с API

Соберём хук, который грузит посты через наш `postsService`. Он показывает всё, что нужно при загрузке данных: состояние загрузки, ошибку и отмену старого запроса.

`src/hooks/usePosts.ts`

```ts
import { useEffect, useState } from 'react';
import { postsService, type Paginated, type PostsParams } from '../api/posts';
import { ApiError } from '../api/http';
import type { Post } from '../types/post';

export const usePosts = (params: PostsParams) => {
  const [data, setData] = useState<Paginated<Post> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // объект params новый на каждой отрисовке — в зависимости кладём примитивы
  const { limit, offset, search, ordering, author__course_group } = params;

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    postsService
      .getList({ limit, offset, search, ordering, author__course_group }, controller.signal)
      .then(setData)
      .catch((err) => {
        if (controller.signal.aborted) return; // запрос отменили сами — это не ошибка
        setError(err instanceof ApiError ? `Ошибка ${err.status}` : 'Нет соединения с сервером');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    // параметры поменялись или ушли со страницы — отменяем старый запрос
    return () => controller.abort();
  }, [limit, offset, search, ordering, author__course_group]);

  return { data, isLoading, error };
};
```

Использование:

```tsx
const { data, isLoading, error } = usePosts({ limit: 10, ordering: '-date' });

if (isLoading) return <Skeleton height={300} />;
if (error) return <Alert severity="error">{error}</Alert>;

return data?.results.map((post) => <Card key={post.id} postData={post} />);
```

Зачем `AbortController`: пользователь быстро печатает «r», «re», «rea»… — уходят три запроса. Ответы могут прийти **в любом порядке**, и на экране окажется результат для «re». Отмена старого запроса это исключает.

### А как же RTK Query?

В нашем проекте посты уже грузит RTK Query (глава 6) — он делает всё то же самое: загрузка, ошибки, отмена, плюс кэш. Тот же запрос — одна строка:

```tsx
const { data, isLoading, isError } = useBlogPostsListQuery({ limit: 10, ordering: '-date' });
```

| Когда                                          | Чем грузим                    |
| ---------------------------------------------- | ----------------------------- |
| Проект с Redux Toolkit (наш блог)              | RTK Query                     |
| Проект без Redux, простой запрос               | `request` + `useEffect`       |
| Код не в компоненте (скрипт, утилита)          | `request` / `fetch`           |

> Внутри RTK Query тоже `fetch`: `fetchBaseQuery({ baseUrl, prepareHeaders })` — такая же обёртка, как наш `request`. Общий адрес, токен в заголовке, разбор JSON и ошибки по коду ответа.

---

## 7.6. Поиск, фильтр, сортировка

На сервере **1418 постов**, а к нам приходит страница из 10. Если фильтровать массив на фронтенде, найдём только среди этих 10. Поэтому искать, фильтровать и сортировать просим **сервер** — через query-параметры.

| Операция     | Параметр               | Пример                       | Что вернёт                                    |
| ------------ | ---------------------- | ---------------------------- | --------------------------------------------- |
| Поиск        | `search`               | `?search=react`              | посты, где в заголовке или тексте есть «react» (17 шт.) |
| Фильтр       | `author__course_group` | `?author__course_group=1`    | посты авторов из группы с `id = 1` (8 шт.)    |
| Сортировка   | `ordering`             | `?ordering=-date`            | сначала новые                                 |

Параметры комбинируются:

```none
/blog/posts/?search=react&author__course_group=1&ordering=-date&limit=10&offset=0
```

### Сортировка: `ordering`

Пишем имя поля. Минус впереди — по убыванию.

| Значение        | Порядок                       |
| --------------- | ----------------------------- |
| `date`          | сначала старые                |
| `-date`         | сначала новые                 |
| `title`         | по названию А → Я             |
| `-title`        | по названию Я → А             |
| `lesson_num`    | по номеру урока, по возрастанию |
| `-lesson_num`   | по номеру урока, по убыванию  |

> Неизвестное поле (`?ordering=foo`) сервер **молча игнорирует** и отдаёт посты в обычном порядке. Ошибки не будет — если сортировка «не работает», проверьте имя поля.

### Фильтр по группе: `author__course_group`

Список групп берём с сервера: `GET /blog/groups/` → `{ id, name }`. `id` группы передаём в фильтр.

```json
{ "count": 20, "results": [{ "id": 1, "name": "JS 1" }, { "id": 2, "name": "JS TEST 2" }, ...] }
```

### Один и тот же запрос тремя способами

```ts
// 1. fetch — строку собираем сами, кириллицу кодируем
const search = encodeURIComponent('Основы');
fetch(`https://studapi.teachmeskills.by/blog/posts/?search=${search}&ordering=-date`);

// 2. наш request (7.3) — объектом, кодирует сам
request('/blog/posts/', { params: { search: 'Основы', ordering: '-date' } });

// 3. RTK Query (сгенерированный хук) — имена в camelCase!
useBlogPostsListQuery({ search: 'Основы', ordering: '-date', authorCourseGroup: 1 });
```

> В проекте уже есть помощник `buildQs` (`src/shared/build-qs.ts`): `buildQs('/blog/posts/', { search: 'Основы', limit: 10 })` → `/blog/posts/?search=%D0%9E...&limit=10`. Пустые `null` / `undefined` выкидывает сам.

### Поиск без лишних запросов: debounce

Если отправлять запрос на каждую букву, слово «react» — это 5 запросов. **Debounce** («подождать, пока успокоится»): запрос уходит, только когда пользователь перестал печатать на 500 мс.

`src/hooks/useDebounce.ts`

```ts
import { useEffect, useState } from 'react';

// возвращает value, но только после того, как оно delay мс не менялось
export const useDebounce = <T>(value: T, delay = 500): T => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // value поменялось раньше — старый таймер отменяем
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};
```

```tsx
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 500);

// в поле — search (меняется сразу), в запрос — debouncedSearch
useBlogPostsListQuery({ search: debouncedSearch || undefined });
```

---

## 7.7. Пагинация

Отдать все 1418 постов разом — долго и тяжело. Сервер отдаёт их **страницами**. У нас пагинация через `limit` и `offset`:

- `limit` — сколько постов на странице;
- `offset` — сколько постов пропустить с начала.

| Страница | `limit` | `offset` | Какие посты  |
| -------- | ------- | -------- | ------------ |
| 1        | 10      | 0        | 1–10         |
| 2        | 10      | 10       | 11–20        |
| 3        | 10      | 20       | 21–30        |
| *N*      | 10      | (N − 1) × 10 |          |

В ответе сервер подсказывает, что дальше:

```json
{
  "count": 1418,
  "next": "http://studapi.teachmeskills.by/blog/posts/?limit=10&offset=20",
  "previous": "http://studapi.teachmeskills.by/blog/posts/?limit=10",
  "results": [ ... 10 постов ... ]
}
```

| Поле       | Что это                                        |
| ---------- | ---------------------------------------------- |
| `count`    | сколько **всего** постов (с учётом поиска и фильтра) |
| `next`     | адрес следующей страницы, `null` — это последняя |
| `previous` | адрес предыдущей, `null` — это первая          |
| `results`  | посты текущей страницы                         |

Две формулы, которые нужны всегда:

```ts
const offset = (page - 1) * LIMIT;                  // номер страницы → offset
const pageCount = Math.ceil(count / LIMIT);          // сколько всего страниц: 1418 / 10 → 142
```

Проверьте последнюю страницу: `?limit=2&offset=1416` — придут 2 поста и `"next": null`.

> **Важно:** изменили поиск, фильтр или сортировку — **сбрасываем страницу на первую**. Иначе можно остаться на 50-й странице, когда по новому поиску постов всего 17.

Для страниц в MUI есть готовый компонент:

```tsx
import { Pagination } from '@mui/material';

<Pagination
  count={pageCount}                         // сколько всего страниц
  page={page}                               // текущая (с 1)
  onChange={(_, value) => setPage(value)}   // value — номер новой страницы
/>
```

---

## 7.8. Собираем страницу постов

Соберём всё вместе на `/posts`: поиск, фильтр по группе, сортировка и страницы.

Где хранить фильтры? В `useState` они пропадут при перезагрузке, а ссылку на «вторую страницу поиска react» не отправить другу. Поэтому храним их **в адресе**: `/posts?search=react&group=1&ordering=-date&page=2`. Читаем и пишем через `useSearchParams` из `react-router`.

`src/pages/PostsPage/PostsPage.tsx`

```tsx
import { useSearchParams } from 'react-router';
import {
  Alert, Box, FormControl, InputLabel, MenuItem, Pagination,
  Select, Skeleton, Stack, TextField, Typography,
} from '@mui/material';
import { Card } from '../../components/Card/Card';
import {
  useBlogGroupsListQuery,
  useBlogPostsListQuery,
} from '../../store/api/blogApi.generated';
import { useDebounce } from '../../hooks/useDebounce';

const LIMIT = 10;

const SORT_OPTIONS = [
  { value: '-date', label: 'Сначала новые' },
  { value: 'date', label: 'Сначала старые' },
  { value: 'title', label: 'По названию' },
  { value: '-lesson_num', label: 'По номеру урока' },
];

export const PostsPage = () => {
  // всё состояние фильтров живёт в адресе: /posts?search=react&group=1&ordering=-date&page=2
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const group = searchParams.get('group') ?? '';           // '' — все группы
  const ordering = searchParams.get('ordering') ?? '-date';
  const page = Number(searchParams.get('page') ?? 1);

  // в поле текст меняется сразу, а запрос уходит через 500 мс после последней буквы
  const debouncedSearch = useDebounce(search, 500);

  // меняем часть параметров, остальные оставляем как есть
  const updateParams = (changes: Record<string, string>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => {
          if (value) next.set(key, value);
          else next.delete(key); // пустое значение — убираем из адреса
        });
        return next;
      },
      { replace: true }, // не засоряем историю каждой буквой
    );
  };

  // любой фильтр меняет набор постов → возвращаемся на 1-ю страницу
  const changeFilter = (key: string, value: string) => updateParams({ [key]: value, page: '' });

  const { data, isLoading, isFetching, isError } = useBlogPostsListQuery({
    limit: LIMIT,
    offset: (page - 1) * LIMIT,
    search: debouncedSearch || undefined,
    ordering,
    authorCourseGroup: group ? Number(group) : undefined,
  });

  const { data: groups } = useBlogGroupsListQuery({ limit: 100 });

  const posts = data?.results ?? [];
  const pageCount = Math.ceil((data?.count ?? 0) / LIMIT);

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <TextField
          label="Поиск"
          value={search}
          onChange={(e) => changeFilter('search', e.target.value)}
          fullWidth
        />

        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel id="group-label">Группа</InputLabel>
          <Select
            labelId="group-label"
            label="Группа"
            value={group}
            onChange={(e) => changeFilter('group', e.target.value)}
          >
            <MenuItem value="">Все группы</MenuItem>
            {groups?.results?.map((g) => (
              <MenuItem key={g.id} value={String(g.id)}>{g.name}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="sort-label">Сортировка</InputLabel>
          <Select
            labelId="sort-label"
            label="Сортировка"
            value={ordering}
            onChange={(e) => changeFilter('ordering', e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Typography color="text.secondary">Найдено: {data?.count ?? 0}</Typography>

      {isError && <Alert severity="error">Не удалось загрузить посты</Alert>}

      {isLoading ? (
        <Skeleton height={300} />
      ) : (
        // старые посты видны, пока грузятся новые, — просто делаем их бледнее
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, opacity: isFetching ? 0.5 : 1 }}>
          {posts.map((post) => (
            <Card key={post.id} postData={post} variant="search" />
          ))}
          {!isFetching && posts.length === 0 && <Typography>Ничего не найдено</Typography>}
        </Box>
      )}

      {pageCount > 1 && (
        <Pagination
          count={pageCount}
          page={page}
          onChange={(_, value) => {
            updateParams({ page: value === 1 ? '' : String(value) });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </Stack>
  );
};
```

Что здесь важно:

1. **Фильтры в URL.** Перезагрузили страницу или отправили ссылку — фильтры и страница на месте. Кнопка «Назад» браузера тоже работает.
2. **`changeFilter` сбрасывает `page`.** Поменяли поиск — снова первая страница.
3. **`isLoading` vs `isFetching`.** `isLoading` — только самая первая загрузка (показываем скелетон). `isFetching` — любой запрос, в том числе при смене страницы. Пока он идёт, в `data` лежат **старые** посты — показываем их бледными, а не пустой экран.
4. **Кэш.** Вернулись на страницу 1 после страницы 2 — RTK Query отдаст её из кэша без запроса.
5. **Имена параметров.** В URL сайта — короткие `group`, `page`; в запросе к серверу — `authorCourseGroup`, `offset`. Это разные вещи: адрес нашего сайта мы придумываем сами.

---

## 7.9. Проверяем

1. Открываем `/posts`. В **Network** — запрос `posts/?limit=10&offset=0&ordering=-date`, внизу пагинация на 142 страницы.
2. Печатаем в поиск «react» — запрос уходит **один**, через полсекунды после последней буквы. «Найдено: 17», страниц — 2.
3. Выбираем группу — в запросе появился `author__course_group=...`, адрес сайта стал `/posts?search=react&group=1`.
4. Переключаем сортировку — порядок постов меняется, в запросе `ordering=...`.
5. Жмём страницу 3 — в запросе `offset=20`. Возвращаемся на 1 — запроса нет, сработал кэш.
6. Перезагружаем страницу (F5) — фильтры и номер страницы остались.
7. Тот же запрос повторяем в Swagger и Postman — ответы совпадают.

---

## 7.10. Практика: активация аккаунта

После регистрации (`POST /auth/users/`) аккаунт **не активен**: войти нельзя. Сервер отправляет на почту ссылку вида:

```none
http://studapi.teachmeskills.by//activate/Ng/atj1td-0c06a11c61dc8b14966eb7abb176cb9e
                                 └──┬───┘ └┬┘ └──────────────┬──────────────────┘
                                  путь    uid               token
```

Сама по себе ссылка ничего не делает. Нам нужна страница по этому адресу, которая возьмёт `uid` и `token` из URL и отправит их на сервер — [POST /auth/users/activation/](https://studapi.teachmeskills.by/api/schema/swagger-ui/#/auth/auth_users_activation_create).

| Ответ | Что значит                                   | Что показываем                         |
| ----- | -------------------------------------------- | -------------------------------------- |
| `204` | аккаунт активирован                          | «Аккаунт активирован!»                 |
| `400` | неверный `uid` или `token`                   | «Ссылка недействительна»               |
| `403` | ссылка уже использована, аккаунт активен     | «Аккаунт уже активирован»              |
| `5xx`, сеть | сервер недоступен                      | «Попробуйте позже»                     |

План:

1. Получить хук запроса из Swagger через генератор.
2. Добавить роут `/activate/:uid/:token`.
3. На странице в `useEffect` отправить запрос и показать результат.

### Хук запроса из Swagger

Отдельный slice или thunk не нужен: запрос к серверу — работа RTK Query (глава 6). Адрес есть в Swagger, значит хук сгенерируем. Добавляем его в фильтр генератора:

`openapi-config.ts`

```ts
// берём только нужное: посты, группы, логин и активацию
filterEndpoints: [/^blog/, /^authJwt/, /^authUsersActivation/],
```

*Терминал*

```bash
npm run api:generate
```

В `blogApi.generated.ts` появился эндпоинт и хук:

`src/store/api/blogApi.generated.ts`

```ts
authUsersActivationCreate: build.mutation<
  AuthUsersActivationCreateApiResponse,
  AuthUsersActivationCreateApiArg
>({
  query: (queryArg) => ({
    url: `/auth/users/activation/`,
    method: "POST",
    body: queryArg.activationRequest,
  }),
  invalidatesTags: ["auth"],
}),

// ...
export type AuthUsersActivationCreateApiArg = {
  activationRequest: ActivationRequest; // { uid: string; token: string }
};
// ...
export const { /* ... */ useAuthUsersActivationCreateMutation } = injectedRtkApi;
```

Это `POST`, поэтому генератор сделал **mutation**: хук не запускается сам, а возвращает функцию `activate`, которую мы вызываем, когда нужно.

### Роут

`src/paths.ts`

```ts
export const PATHS = {
  // ...
  activate: (uid: string, token: string) => `/activate/${uid}/${token}`,
};
```

`src/App.tsx`

```tsx
import { ActivatePage } from './pages/ActivatePage/ActivatePage';

// внутри <Route element={<Layout />}>, НЕ внутри ProtectedRoute:
// по ссылке из письма приходит ещё не залогиненный пользователь
<Route path={PATHS.activate(':uid', ':token')} element={<ActivatePage />} />
```

В письме адрес с **двойным слешем**: `//activate/...`. Роутер такой путь не узнает и покажет 404. Убираем лишние слеши до запуска приложения:

`src/main.tsx`

```tsx
// В письме ссылка с двойным слешем: //activate/uid/token — роутер такой адрес не узнаёт.
// Убираем лишние слеши в начале до старта приложения.
if (window.location.pathname.startsWith('//')) {
  const { pathname, search, hash } = window.location;
  window.history.replaceState(null, '', pathname.replace(/^\/+/, '/') + search + hash);
}

createRoot(document.getElementById('root')!).render(
  // ...
);
```

### Страница

`src/pages/ActivatePage/ActivatePage.tsx`

```tsx
import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router';
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import { useAuthUsersActivationCreateMutation } from '../../store/api/blogApi.generated';

// текст ошибки по коду ответа сервера
const getErrorMessage = (error: unknown) => {
  const status = (error as { status?: number | string } | undefined)?.status;

  if (status === 403) return 'Аккаунт уже активирован. Можно войти.';
  if (status === 400) return 'Ссылка активации недействительна или повреждена.';
  if (status === 'FETCH_ERROR') return 'Нет соединения с сервером. Попробуйте позже.';
  return 'Не удалось активировать аккаунт. Попробуйте позже.';
};

// /activate/:uid/:token — сюда ведёт ссылка из письма после регистрации
export const ActivatePage = () => {
  const { uid, token } = useParams();

  // POST /auth/users/activation/  { uid, token }
  const [activate, { isUninitialized, isLoading, isSuccess, isError, error }] =
    useAuthUsersActivationCreateMutation();

  // StrictMode в разработке запускает useEffect дважды.
  // Второй запрос с тем же токеном сервер отклонит (403), поэтому шлём только один раз.
  const isSent = useRef(false);

  // при загрузке страницы отправляем uid и token из адреса на бэкенд
  useEffect(() => {
    if (!uid || !token || isSent.current) return;
    isSent.current = true;
    activate({ activationRequest: { uid, token } });
  }, [activate, uid, token]);

  if (!uid || !token) {
    return <Alert severity="error">В ссылке нет данных для активации.</Alert>;
  }

  // 403 — ссылку уже открывали, аккаунт активен: это не страшная ошибка
  const isAlreadyActive = isError && (error as { status?: number }).status === 403;

  return (
    <Box sx={{ display: 'grid', gap: 2, justifyItems: 'start', py: 2 }}>
      <Typography variant="h4">Активация аккаунта</Typography>

      {(isUninitialized || isLoading) && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CircularProgress size={24} />
          <Typography>Активируем аккаунт…</Typography>
        </Box>
      )}

      {isSuccess && <Alert severity="success">Аккаунт активирован! Теперь можно войти.</Alert>}

      {isError && (
        <Alert severity={isAlreadyActive ? 'info' : 'error'}>{getErrorMessage(error)}</Alert>
      )}

      {(isSuccess || isError) && (
        <Button component={Link} to="/" variant="contained">На главную</Button>
      )}
    </Box>
  );
};
```

Что здесь важно:

1. **Флаги mutation** заменяют свой `status`: `isUninitialized` — запрос ещё не отправляли, `isLoading` — идёт, `isSuccess` — `204`, `isError` — любой другой код.
2. **`error.status`** — код ответа сервера (`400`, `403`), а в `error.data` — тело ошибки, например `{ "token": ["Invalid token for given user."] }`. Если сервер вообще не ответил, `status` будет строкой `'FETCH_ERROR'`.
3. **`useRef` от двойного запроса.** В режиме разработки `StrictMode` вызывает `useEffect` дважды (3.4). Query RTK Query сам склеивает одинаковые запросы, а mutation — нет: каждый вызов `activate` — новый `POST`. Второй запрос с тем же токеном сервер отклонит с `403`, и пользователь увидит «Уже активирован» вместо «Активирован!». `ref` переживает повторный запуск эффекта, поэтому запрос уходит один.
4. **`403` показываем как `info`, а не `error`**: аккаунт активен, пользователю можно просто войти.

Поток данных целиком:

```none
/activate/Ng/atj1td-...  →  useParams() → { uid, token }
        ↓ useEffect
activate({ activationRequest: { uid, token } })     isLoading  → спиннер
        ↓
POST /auth/users/activation/
        ↓ 204 → isSuccess                           → «Аккаунт активирован!»
        ↓ 403 → isError, error.status === 403       → «Уже активирован»
        ↓ 400 → isError, error.status === 400       → «Ссылка недействительна»
```

### Проверяем

1. Регистрируемся: в Swagger `POST /auth/users/` с `username`, `email`, `password`, `course_group`.
2. Открываем письмо и меняем в ссылке домен на свой dev-сервер: `http://localhost:5173//activate/<uid>/<token>`.
3. Видим спиннер, затем «Аккаунт активирован!». В **Network** — запрос `activation/` **один**, ответ `204`. В Redux DevTools — `api/executeMutation/pending` → `fulfilled`.
4. Обновляем страницу (F5) — теперь `403` и «Аккаунт уже активирован».
5. Портим токен в адресе — `400` и «Ссылка недействительна».
6. Логинимся этим аккаунтом через `POST /auth/jwt/create/` — получаем токены.

> На почту приходит адрес `studapi.teachmeskills.by`, а не наш сайт: это домен, настроенный на сервере. При разработке подставляем `localhost` руками. У Vite порт по умолчанию `5173`, а не `3000`.

---

## 7.11. Частые ошибки

- **Фильтруем на фронтенде** через `posts.filter(...)` — ищем только среди 10 загруженных постов, а не среди всех 1418. Поиск и фильтр — параметрами запроса.
- **Ждём, что `fetch` упадёт на `404`** — не упадёт. Проверяйте `response.ok`. Наш `request` и RTK Query ошибку дают сами.
- **Не сбросили страницу после смены фильтра** — остались на странице 50, а постов по запросу 17: пустой экран.
- **Перепутали `offset` и номер страницы**: `offset: page` вместо `offset: (page - 1) * LIMIT`.
- **Запрос на каждую букву** — нет debounce. Сервер получает лишнюю нагрузку, ответы приходят вперемешку.
- **В зависимостях `useEffect` объект `params`** — он новый на каждой отрисовке, запросы идут бесконечно. Кладите в зависимости примитивы.
- **Нет отмены запроса** — при быстром вводе на экране остаётся ответ на старый поиск. Используйте `AbortController` (или RTK Query — он делает это сам).
- **`Content-Type: multipart/form-data` руками** для `FormData` — пропадает `boundary`, сервер не видит файл. Не указывайте его: браузер поставит сам.
- **Кириллица в адресе без кодирования** — собирая строку руками, оборачивайте значения в `encodeURIComponent` или используйте `params` / `buildQs`.
- **`ordering` с опечаткой** — сервер молча игнорирует неизвестное поле, ошибки не будет, просто порядок не тот.
- **Сгенерированному хуку передали `author__course_group`** — у него имя `authorCourseGroup`. Имена параметров хука смотрите в `blogApi.generated.ts`.
- **Токен в Swagger со словом `Bearer`** — в окно **Authorize** вставляем только сам токен, `Bearer` Swagger добавит сам.
- **Запрос активации ушёл дважды** — `StrictMode` вызывает `useEffect` два раза, а mutation, в отличие от query, запросы не склеивает. Второй `POST` получает `403`. Защищаемся `useRef` (7.10).
- **Ждём, что mutation запустится сама** — хук `useXxxMutation` только возвращает функцию, её надо вызвать в `useEffect` или обработчике.
- **Страница активации внутри `ProtectedRoute`** — по ссылке из письма приходит незалогиненный пользователь, и его не пустит.

---

# Глава 8. Авторизация: OAuth 2 и JWT

## 8.1. Аутентификация и авторизация

Три слова, которые часто путают:

| Термин              | Вопрос                    | Пример в блоге                                   |
| ------------------- | ------------------------- | ------------------------------------------------ |
| **Идентификация**   | Кто ты? (назовись)        | вводим email                                     |
| **Аутентификация**  | Докажи, что это ты        | вводим пароль, сервер его проверяет              |
| **Авторизация**     | Что тебе можно?           | удалять можно только свои посты                  |

Аналогия с офисом: на проходной называем фамилию (идентификация), показываем паспорт (аутентификация), получаем пропуск, который открывает только свой этаж (авторизация).

На практике «авторизацией» часто называют всё сразу, включая форму входа. В этой главе тоже: «авторизованный пользователь» — тот, кто вошёл.

Сервер сообщает о проблемах двумя кодами (7.2):

| Код   | Что значит                                         | Что делаем на фронтенде                     |
| ----- | -------------------------------------------------- | ------------------------------------------- |
| `401` | «Не знаю, кто ты»: нет токена, он испорчен или истёк | обновляем токен или отправляем на логин   |
| `403` | «Знаю, кто ты, но нельзя»: прав не хватает          | показываем «Нет доступа», на логин не шлём |

> Название `401 Unauthorized` историческое и сбивает с толку: по смыслу это «не аутентифицирован». А «не авторизован» — это как раз `403 Forbidden`.

---

## 8.2. Виды авторизации

HTTP не помнит предыдущих запросов: каждый запрос для сервера — от незнакомца. Поэтому в **каждом** запросе нужно как-то доказать, кто мы. Способы:

| Способ                  | Что уходит в каждом запросе                   | Где встречается                                   |
| ----------------------- | --------------------------------------------- | ------------------------------------------------- |
| **Basic Auth**          | логин и пароль: `Authorization: Basic YWRtaW46MTIz` | внутренние админки, простые API             |
| **Сессия + cookie**     | cookie `sessionid=abc123`, браузер шлёт сам   | классические сайты (Django, PHP, Rails)           |
| **Токен (Bearer)**      | `Authorization: Bearer <токен>`               | SPA и мобильные приложения — **наш сервер**       |
| **API-ключ**            | `X-API-Key: sk_live_...`                      | сервер ↔ сервер: платежи, карты, погода           |
| **OAuth 2 / OpenID Connect** | токен, выданный другим сервисом          | «Войти через Google / GitHub»                     |

### Basic Auth

Логин и пароль склеиваются через двоеточие и кодируются в base64:

```ts
btoa('admin:123'); // 'YWRtaW46MTIz'
// Authorization: Basic YWRtaW46MTIz
```

base64 — это **не шифрование**, `atob('YWRtaW46MTIz')` вернёт пароль обратно. Пароль летит в каждом запросе, «выйти» нельзя. Работает только поверх HTTPS и только для простых случаев.

### Сессия и cookie

```none
1. POST /login { email, password }
2. Сервер создаёт сессию у себя в базе:  abc123 → { userId: 42 }
3. Ответ: Set-Cookie: sessionid=abc123; HttpOnly; Secure
4. Дальше браузер сам добавляет Cookie: sessionid=abc123 к каждому запросу на этот домен
5. Сервер ищет abc123 в базе → это пользователь 42
```

Сервер **хранит состояние** (stateful): знает все активные сессии. Плюс — выйти можно мгновенно: удалили сессию из базы, и всё. Минус — на каждый запрос поход в базу, а cookie неудобны, если фронтенд и API на разных доменах или есть мобильное приложение.

### Токены

```none
1. POST /auth/jwt/create/ { email, password }
2. Сервер ничего не запоминает, а выдаёт подписанный токен: { access, refresh }
3. Фронтенд сохраняет токен сам
4. Каждый запрос: Authorization: Bearer <access>
5. Сервер проверяет подпись токена и читает из него userId — без базы
```

Сервер **не хранит состояние** (stateless): вся информация внутри токена. Подходит для SPA, мобильных приложений и нескольких серверов сразу. Минус — выданный токен нельзя «отозвать» до истечения срока. Поэтому `access`-токен живёт недолго (8.4).

> `Bearer` переводится как «предъявитель»: кто предъявил токен, тот и пользователь. Украли токен — украли доступ. Поэтому токены, как и пароли, никому не показываем и не пишем в `console.log` на проде.

### Сравнение

|                         | Сессия + cookie                      | JWT-токен                                     |
| ----------------------- | ------------------------------------ | --------------------------------------------- |
| Где состояние           | на сервере (база сессий)             | в самом токене                                |
| Кто отправляет          | браузер сам                          | мы руками, в заголовке                        |
| Выход                   | удалили сессию — мгновенно           | ждём, пока истечёт `access`                   |
| Разные домены, мобилки  | неудобно                             | без проблем                                   |
| Главная угроза          | CSRF                                 | XSS (кража токена из `localStorage`)          |

Ни один способ не лучше «вообще». Наш сервер выбрал JWT — с ним и работаем.

---

## 8.3. JWT изнутри

**JWT** (JSON Web Token, читается «джот») — строка из трёх частей через точку:

```none
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk1Njk5MjAwLCJpYXQiOjE3OTU2OTg5MDAsImp0aSI6IjVmMWM5YTdlMmIiLCJ1c2VyX2lkIjo0Mn0.yE1O-wbTjYRaDIIffgQHJ2PP_xd6169qj-Ww73CxOm4
```

Если сократить:

```none
eyJhbGciOiJI...  .  eyJ0b2tlbl90...  .  yE1O-wbTjYRa...
└─────┬──────┘      └──────┬─────┘      └──────┬─────┘
   header              payload            signature
```

| Часть         | Что внутри                                       | Пример после декодирования                        |
| ------------- | ------------------------------------------------ | ------------------------------------------------- |
| **header**    | алгоритм подписи и тип                           | `{ "alg": "HS256", "typ": "JWT" }`                |
| **payload**   | данные — «утверждения» (claims)                  | `{ "user_id": 42, "exp": 1795699200, ... }`       |
| **signature** | подпись header + payload секретным ключом сервера | набор байт, прочитать нельзя                     |

### Payload

Payload нашего сервера:

```json
{
  "token_type": "access",
  "exp": 1795699200,
  "iat": 1795698900,
  "jti": "5f1c9a7e2b",
  "user_id": 42
}
```

| Поле         | Что значит                                                       |
| ------------ | ---------------------------------------------------------------- |
| `exp`        | expiration — когда истекает (секунды с 1 января 1970, не миллисекунды!) |
| `iat`        | issued at — когда выдан                                          |
| `jti`        | JWT id — уникальный номер токена                                 |
| `user_id`    | кто владелец (в стандарте для этого есть поле `sub`)             |
| `token_type` | `access` или `refresh` — так сервер не примет refresh вместо access |

Стандартные поля названы тремя буквами, чтобы токен был короче. Кроме `exp`, `iat` и `jti` бывают `sub` (кто), `iss` (кто выдал), `aud` (для какого сервиса).

Проверьте сами: залогиньтесь в Swagger, скопируйте `access` и вставьте на [jwt.io](https://jwt.io) — увидите header и payload. Или прямо в консоли браузера:

```js
const token = localStorage.getItem('access');
JSON.parse(atob(token.split('.')[1])); // { token_type: 'access', exp: ..., user_id: ... }
new Date(1795699200 * 1000);            // exp → дата: умножаем на 1000
```

### Подпись

```none
signature = HMAC_SHA256( base64url(header) + "." + base64url(payload),  СЕКРЕТ_СЕРВЕРА )
```

Секрет знает только сервер. Когда приходит токен, сервер заново считает подпись и сравнивает:

```none
Пользователь поменял в payload user_id: 42 → 1 (хочет стать админом)
        ↓
Сервер считает подпись от нового payload → она другая
        ↓
Подпись не совпала → 401
```

Главное про JWT:

1. **Payload не зашифрован**, его прочитает кто угодно. Никаких паролей и личных данных внутри.
2. **Подделать нельзя**: без секрета сервера правильную подпись не посчитать.
3. **Фронтенд подпись не проверяет** — секрета у нас нет и быть не должно. Мы только читаем payload, например чтобы узнать `exp`.
4. **Base64url** — это base64, где `+` → `-`, `/` → `_` и без `=` на конце, чтобы токен можно было класть в URL.

> `HS256` — один общий секрет: и подписывает, и проверяет один сервер. `RS256` — пара ключей: подписывают закрытым, проверяют открытым. Так делают Google и другие OAuth-провайдеры: открытый ключ публикуют, и любой сервис может проверить их токен.

---

## 8.4. Access и refresh

Если токен украли, злоумышленник пользуется им, пока тот не истечёт. Значит, токен должен жить недолго. Но если он живёт 5 минут, пользователь будет вводить пароль каждые 5 минут. Решение — **два токена**:

|                  | `access`                                 | `refresh`                                         |
| ---------------- | ---------------------------------------- | ------------------------------------------------- |
| Зачем            | доступ к API                             | получить новый `access`                           |
| Живёт            | минуты                                   | дни                                               |
| Куда отправляем  | в **каждый** запрос, заголовок `Authorization` | **только** на `/auth/jwt/refresh/`          |
| Если украли      | вред ограничен минутами                  | опасно, но его видно реже — шансов украсть меньше |

Точное время жизни смотрите в `exp` своих токенов: `exp - iat` — сколько секунд живёт токен.

Эндпоинты нашего сервера ([Swagger, раздел auth](https://studapi.teachmeskills.by/api/schema/swagger-ui/#/auth)):

| Запрос                    | Тело                    | Ответ                       |
| ------------------------- | ----------------------- | --------------------------- |
| `POST /auth/jwt/create/`  | `{ email, password }`   | `200 { access, refresh }`, `401` — неверные данные |
| `POST /auth/jwt/refresh/` | `{ refresh }`           | `200 { access }`, `401` — refresh истёк            |
| `POST /auth/jwt/verify/`  | `{ token }`             | `200 {}` — токен живой, `401` — нет                |

Полный цикл:

```none
Логин
  POST /auth/jwt/create/ { email, password }   →  { access, refresh }  → сохраняем оба

Обычная работа
  GET /blog/posts/   Authorization: Bearer <access>   → 200

Прошло время, access истёк
  POST /blog/posts/  Authorization: Bearer <старый access>   → 401
        ↓
  POST /auth/jwt/refresh/ { refresh }   → { access }  → сохраняем новый access
        ↓
  повторяем POST /blog/posts/ с новым access   → 201       (пользователь ничего не заметил)

Прошли дни, refresh тоже истёк
  POST /auth/jwt/refresh/   → 401   → удаляем токены, отправляем на логин
```

> Выход из аккаунта на фронтенде — это просто удаление токенов. Сами токены на сервере остаются действительными до `exp`. Поэтому `access` и делают коротким.

---

## 8.5. Где хранить токены

| Где                          | Плюсы                                | Минусы                                                     |
| ---------------------------- | ------------------------------------ | ---------------------------------------------------------- |
| `localStorage`               | просто, переживает перезагрузку и закрытие вкладки | читает любой JS на странице — при XSS токен украдут |
| `sessionStorage`             | то же, но живёт до закрытия вкладки  | те же риски XSS, в новой вкладке надо логиниться заново    |
| Память (переменная, Redux)   | украсть сложнее                      | пропадает при F5                                           |
| Cookie `HttpOnly`            | JS не может прочитать вообще         | ставит только сервер; нужна защита от CSRF (`SameSite`)    |

**XSS** (cross-site scripting) — на страницу попал чужой скрипт: через комментарий без экранирования, заражённую npm-библиотеку, `dangerouslySetInnerHTML`. Этот скрипт делает `localStorage.getItem('access')` и отправляет токен себе.

**CSRF** (cross-site request forgery) — чужой сайт отправляет запрос на наш API, а браузер сам прикладывает наши cookie. С токеном в заголовке этой проблемы нет: чужой сайт не знает токена.

Наш сервер отдаёт токены в теле ответа, поэтому храним их в `localStorage` — для учебного проекта это нормально. В боевых проектах часто делают так: `access` в памяти, `refresh` в `HttpOnly`-cookie, которую ставит сервер.

> React сам экранирует всё, что выводится через `{}`: `<p>{post.text}</p>` скрипт не выполнит. Дыру открывают `dangerouslySetInnerHTML` и вставка ссылок вида `href={userInput}` (там может быть `javascript:...`).

---

## 8.6. Практика: токены в проекте

Сейчас в проекте вход — это флажок `isAuth` в `localStorage`, который переключается кнопкой в шапке. Сервер про него ничего не знает. Сделаем настоящий вход:

1. Помощник, который читает payload и `exp` из токена.
2. Одно место, где хранятся токены.
3. `AuthContext` считает пользователя вошедшим, если есть живой `refresh`.
4. `baseApi` подставляет `access` в запросы, а на `401` сам обновляет его и повторяет запрос.
5. Страница логина и кнопка выхода.

### Читаем токен

`src/shared/jwt.ts`

```ts
// Что лежит в payload токена нашего сервера (simplejwt)
export interface JwtPayload {
  token_type: 'access' | 'refresh';
  exp: number; // когда истекает, секунды с 1970 года
  iat: number; // когда выдан
  jti: string; // уникальный id токена
  user_id: number;
}

// Читаем payload БЕЗ проверки подписи — проверять подпись умеет только сервер
export const decodeJwt = (token: string): JwtPayload | null => {
  try {
    const payload = token.split('.')[1];
    // base64url → base64: другие символы, без "=" в конце
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    // atob даёт байты, TextDecoder собирает из них UTF-8 (на случай кириллицы)
    const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null; // не JWT или испорчен
  }
};

// Истёк ли токен. Запас в 10 секунд — пока запрос летит, токен может «умереть»
export const isTokenExpired = (token: string, marginSec = 10) => {
  const payload = decodeJwt(token);
  if (!payload) return true;
  return payload.exp * 1000 < Date.now() + marginSec * 1000;
};
```

`atob` умеет только латиницу, поэтому для кириллицы в payload байты собираем через `TextDecoder`. Это то же самое, что `JSON.parse(atob(...))` из 8.3, только надёжнее.

### Храним токены

`src/shared/tokens.ts`

```ts
const ACCESS_KEY = 'access';
const REFRESH_KEY = 'refresh';

// Своё событие: «токены поменялись». На него подписан AuthProvider
export const AUTH_CHANGE_EVENT = 'auth-change';

const notify = () => window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));

// Единственное место, которое знает, где лежат токены
export const tokens = {
  getAccess: () => localStorage.getItem(ACCESS_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_KEY),

  // после логина приходят оба токена, после refresh — только access
  save: (access: string, refresh?: string) => {
    localStorage.setItem(ACCESS_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
    notify();
  },

  clear: () => {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    notify();
  },
};
```

Зачем своё событие `auth-change`? Токены будет менять не только React-компонент, но и `baseApi` (обновит `access` или удалит токены, когда `refresh` истечёт). `baseApi` — не компонент, хук `useAuth` там не вызвать. Он просто меняет `localStorage` и кричит «токены поменялись», а `AuthProvider` слушает.

> Событие `storage` браузер присылает только **другим** вкладкам, в своей вкладке оно не срабатывает. Поэтому нужны оба: `auth-change` для своей вкладки, `storage` — для остальных.

### AuthContext

Заменяем флажок на проверку токенов. `toogleAuth` больше не нужен: войти можно только через форму.

`src/context/AuthContext.tsx`

```tsx
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AUTH_CHANGE_EVENT, tokens } from '../shared/tokens';
import { isTokenExpired } from '../shared/jwt';

interface AuthContextType {
  isAuth: boolean;
  login: (access: string, refresh: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Залогинен, если есть живой refresh: access по нему всегда можно обновить
const checkAuth = () => {
  const refresh = tokens.getRefresh();
  return Boolean(refresh) && !isTokenExpired(refresh!);
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuth, setIsAuth] = useState(checkAuth);

  useEffect(() => {
    const controller = new AbortController();
    const sync = () => setIsAuth(checkAuth());

    // токены поменялись в этой вкладке (логин, выход, refresh в baseApi)
    window.addEventListener(AUTH_CHANGE_EVENT, sync, { signal: controller.signal });
    // ...или в другой вкладке: событие storage приходит только в остальные вкладки
    window.addEventListener('storage', sync, { signal: controller.signal });

    return () => controller.abort();
  }, []);

  const login = (access: string, refresh: string) => tokens.save(access, refresh);
  const logout = () => tokens.clear();

  return (
    <AuthContext.Provider value={{ isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }

  return context;
};
```

Почему смотрим на `refresh`, а не на `access`? `access` истекает через минуты, но это не значит, что пользователь вышел: `baseApi` обновит его при следующем запросе. А вот если истёк `refresh` — войти можно только заново.

### Автообновление токена в baseApi

В 6.4 мы передавали в `createApi` готовый `fetchBaseQuery`. Теперь обернём его: своя функция `baseQuery` вызывает обычный запрос и смотрит на ответ.

`src/store/api/baseApi.ts`

```ts
import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { tokens } from '../../shared/tokens';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: 'https://studapi.teachmeskills.by',
  // перед каждым запросом: если есть токен, добавляем заголовок
  prepareHeaders: (headers) => {
    const access = tokens.getAccess();
    if (access) {
      headers.set('Authorization', `Bearer ${access}`);
    }
    return headers;
  },
});

// Один общий запрос обновления на все упавшие запросы
let refreshPromise: Promise<boolean> | null = null;

const refreshAccessToken = async (
  api: Parameters<BaseQueryFn>[1],
  extraOptions: object,
): Promise<boolean> => {
  const refresh = tokens.getRefresh();
  if (!refresh) {
    tokens.clear();
    return false;
  }

  // POST /auth/jwt/refresh/  { refresh } → { access }
  const result = await rawBaseQuery(
    { url: '/auth/jwt/refresh/', method: 'POST', body: { refresh } },
    api,
    extraOptions,
  );

  const data = result.data as { access: string } | undefined;
  if (data?.access) {
    tokens.save(data.access);
    return true;
  }

  // refresh тоже истёк или отозван — выходим из аккаунта
  tokens.clear();
  return false;
};

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const url = typeof args === 'string' ? args : args.url;
  // 401 на логине — это неверный пароль, а не истёкший токен
  const isAuthRequest = url.startsWith('/auth/jwt/');

  if (result.error?.status === 401 && !isAuthRequest) {
    // если обновление уже идёт — ждём его, а не запускаем второе
    refreshPromise ??= refreshAccessToken(api, extraOptions).finally(() => {
      refreshPromise = null;
    });

    await refreshPromise;
    // Повторяем исходный запрос ОДИН раз:
    // - refresh удался — уйдёт уже с новым access;
    // - не удался — токены удалены, запрос уйдёт как от гостя:
    //   публичный (посты, регистрация) пройдёт, закрытый снова получит 401
    result = await rawBaseQuery(args, api, extraOptions);
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  // «ярлыки» для кэша: по ним RTK Query понимает, что пора перезапросить
  tagTypes: ['blog'],
  endpoints: () => ({}),
});
```

Что здесь важно:

1. **`rawBaseQuery`** — обычный `fetchBaseQuery`, как раньше. `baseQueryWithReauth` вызывает его и решает, что делать с `401`.
2. **На `/auth/jwt/...` не обновляем**: `401` от логина означает «неверный пароль», обновлять тут нечего.
3. **Один refresh на всех.** Страница может отправить 3 запроса сразу, и все три получат `401`. Без `refreshPromise` ушло бы 3 запроса на `/auth/jwt/refresh/`. Первый упавший запрос создаёт промис, остальные ждут его же. `??=` — «присвоить, если сейчас `null`».
4. **Повторяем исходный запрос один раз** с теми же `args`. Если refresh удался, `prepareHeaders` подставит уже новый `access`.
5. **Не удался — `tokens.clear()`**: `AuthProvider` услышит событие, `isAuth` станет `false`, `ProtectedRoute` отправит на логин.
6. **Почему повторяем и после неудачи?** Сервер отвечает `401` на **любой** запрос с испорченным или истёкшим токеном в заголовке, даже на публичный: список постов, регистрацию. После `tokens.clear()` повтор уйдёт без заголовка, как от гостя, и публичный запрос пройдёт. Закрытый снова получит `401`, и на этом всё: третьей попытки нет.

Сгенерированные хуки (`blogApi.generated.ts`) ничего не знают про обновление токенов и ничего менять в них не нужно: все запросы идут через `baseQuery`.

### Страница логина

Версия из 6.10, но токены сохраняет `login` из контекста, а после входа возвращаем пользователя туда, куда он шёл. Внизу ссылка на регистрацию — её сделаем в 8.7. Файл называем `index.tsx`, как у `ActivatePage`: тогда импорт короче — `./pages/LoginPage`.

`src/pages/LoginPage/index.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import { useAuthJwtCreateCreateMutation } from '../../store/api/blogApi.generated';
import { useAuth } from '../../context/AuthContext';
import { PATHS } from '../../paths';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuth, login } = useAuth();

  // куда вернуть после входа: ProtectedRoute кладёт адрес в state
  const from = (location.state as { from?: string } | null)?.from ?? '/';

  const [createToken, { isLoading, isError }] = useAuthJwtCreateCreateMutation();

  // уже вошли — на странице логина делать нечего
  if (isAuth) return <Navigate to={from} replace />;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      // POST /auth/jwt/create/ → { access, refresh }
      const { access, refresh } = await createToken({
        tokenObtainPairRequest: { email, password },
      }).unwrap();

      login(access, refresh);
      navigate(from, { replace: true });
    } catch {
      // ошибку покажет isError
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2, maxWidth: 360, py: 2, mx: 'auto' }}>
      <Typography variant="h4">Вход</Typography>
      <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {isError && <Alert severity="error">Неверный email или пароль</Alert>}
      <Button type="submit" variant="contained" disabled={isLoading}>
        Войти
      </Button>
      <Typography variant="body2">
        Нет аккаунта? <Link to={PATHS.register()}>Зарегистрироваться</Link>
      </Typography>
    </Box>
  );
};
```

`src/paths.ts`

```ts
export const PATHS = {
  // ...
  login: () => '/login',
};
```

`src/App.tsx`

```tsx
import { LoginPage } from './pages/LoginPage';

// внутри <Route element={<Layout />}>, НЕ внутри ProtectedRoute
<Route path={PATHS.login()} element={<LoginPage />} />
```

### ProtectedRoute: на логин, а не на 404

`src/components/ProtectedRoute/ProtectedRoute.tsx`

```tsx
import { Navigate, Outlet, useLocation } from 'react-router';
import { PATHS } from '../../paths';

interface ProtectedRouteProps {
  isAllowed: boolean; // Флаг авторизации
  redirectPath?: string; // куда отправить, если нельзя
}

export const ProtectedRoute = ({ isAllowed, redirectPath = PATHS.login() }: ProtectedRouteProps) => {
  const location = useLocation();

  if (!isAllowed) {
    // запоминаем, куда шёл пользователь, — LoginPage вернёт его туда
    return <Navigate to={redirectPath} replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};
```

`state` — данные, которые передаются вместе с переходом, но не видны в адресе. `LoginPage` достаёт оттуда `from` через `useLocation()`. `replace` — заменяем запись в истории, чтобы кнопка «Назад» не возвращала на закрытую страницу и обратно на логин.

### Кнопка входа и выхода

`src/components/Header/IsAuthToggle.tsx`

```tsx
import { IconButton, Tooltip } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { useAppDispatch } from '../../store/hooks';
import { baseApi } from '../../store/api/baseApi';
import { PATHS } from '../../paths';

export const IsAuthToggle = () => {
  const { isAuth, logout } = useAuth();
  const dispatch = useAppDispatch();

  if (!isAuth) {
    return (
      <Tooltip title="Войти">
        <IconButton color="inherit" component={Link} to={PATHS.login()}>
          <LoginIcon />
        </IconButton>
      </Tooltip>
    );
  }

  const handleLogout = () => {
    logout();
    // чистим кэш RTK Query: в нём данные, загруженные от имени прошлого пользователя
    dispatch(baseApi.util.resetApiState());
  };

  return (
    <Tooltip title="Выйти">
      <IconButton color="inherit" onClick={handleLogout}>
        <LogoutIcon />
      </IconButton>
    </Tooltip>
  );
};
```

`resetApiState()` — очистить весь кэш RTK Query. Без этого после выхода и входа другим пользователем на экране на секунду будут данные прошлого.

Поток целиком:

```none
LoginPage: createToken({ email, password })  →  POST /auth/jwt/create/
        ↓ { access, refresh }
login(access, refresh) → tokens.save → событие auth-change → isAuth = true
        ↓
useBlogPostsListQuery → baseQueryWithReauth → prepareHeaders: Bearer <access>
        ↓ 401 (access истёк)
refreshAccessToken → POST /auth/jwt/refresh/ → tokens.save(новый access) → повтор запроса
        ↓ 401 (refresh истёк)
tokens.clear() → auth-change → isAuth = false → ProtectedRoute → /login
```

---

## 8.7. Практика: регистрация

Регистрацию мы уже делали руками в Swagger (7.10). Теперь — страница в приложении. Путь пользователя целиком:

```none
/register  → POST /auth/users/ { username, email, password, course_group }  → 201
        ↓ «Проверьте почту»
письмо → /activate/:uid/:token → POST /auth/users/activation/   → 204   (7.10)
        ↓
/login     → POST /auth/jwt/create/ { email, password }        → { access, refresh }   (8.6)
```

После регистрации пользователь **не залогинен**: аккаунт не активен, `POST /auth/jwt/create/` ответит `401`, пока не открыта ссылка из письма. Поэтому токены здесь не сохраняем, а показываем «Проверьте почту».

| Поле           | Обязательное | Правила сервера                                          |
| -------------- | ------------ | -------------------------------------------------------- |
| `username`     | да           | до 150 символов: латиница, цифры и `@ . + - _`, без пробелов |
| `email`        | да           | правильный email, ещё не занятый                         |
| `password`     | да           | не короче 8 символов, не только цифры, не слишком простой |
| `course_group` | нет          | `id` группы из `GET /blog/groups/` или `null`            |

### Хуки из Swagger

Регистрация, повторное письмо, активация — всё это эндпоинты `/auth/users/...`. Чтобы не перечислять каждый, берём их в генератор одним шаблоном:

`openapi-config.ts`

```ts
// берём только нужное: посты, группы, логин и всё про пользователей
// (/^authUsers/ — регистрация, активация, повторное письмо, me, смена пароля…)
filterEndpoints: [/^blog/, /^authJwt/, /^authUsers/],
```

*Терминал*

```bash
npm run api:generate
```

Появились `useAuthUsersCreateMutation` (регистрация) и `useAuthUsersResendActivationCreateMutation` (письмо ещё раз), а заодно `useAuthUsersMeRetrieveQuery`, `useAuthUsersSetPasswordCreateMutation` и другие — пригодятся для профиля. Шаблон `/^authUsersActivation/` из 7.10 больше не нужен: `/^authUsers/` его уже покрывает.

> Хук для групп `useBlogGroupsListQuery` уже есть: его даёт `/^blog/`. Групп 20, а по умолчанию сервер отдаёт по 10, поэтому просим `limit: 100`.

### Ошибки валидации

На неверные данные сервер отвечает `400` и пишет ошибки **по полям**:

```json
{
  "username": ["Enter a valid username. This value may contain only letters, numbers, and @/./+/-/_ characters."],
  "email": ["user with this email already exists."],
  "password": ["This password is too short. It must contain at least 8 characters."]
}
```

Ключ — имя поля, значение — **массив** строк: у одного поля может быть несколько ошибок. Ошибки, которые не относятся к одному полю, приходят в `non_field_errors`. Показываем каждую под своим полем через `error` и `helperText` у `TextField`.

### Formik

В форме пять полей, и у каждого — значение, ошибка и флаг «пользователь уже трогал поле». На `useState` это пятнадцать состояний или самописный объект с общим `handleChange`. **Formik** — библиотека, которая хранит всё это за нас и запускает проверки.

*Терминал*

```bash
npm install formik
```

Главное, что возвращает `useFormik`:

| Что                                  | Зачем                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------ |
| `formik.values`                      | значения полей: `{ username: '', email: '', ... }`                       |
| `formik.errors`                      | ошибки, **строка** на поле: `{ email: 'Введите email' }`                 |
| `formik.touched`                     | поля, которые пользователь уже трогал: ушёл с поля или нажал «Отправить» |
| `formik.status`                      | любое своё значение — положим туда общую ошибку формы                    |
| `formik.isSubmitting`                | `true`, пока выполняется `async onSubmit`                                |
| `formik.handleChange` / `handleBlur` | обработчики для полей, находят поле по атрибуту `name`                   |
| `formik.getFieldProps('email')`      | `{ name, value, onChange, onBlur }` для поля одной строкой               |
| `formik.handleSubmit`                | для `onSubmit` формы: сам делает `preventDefault` и запускает проверки   |

Что происходит при отправке:

```none
«Зарегистрироваться» → formik.handleSubmit
        ↓ все поля помечаются touched
validate(values) → есть ошибки? → показываем под полями, onSubmit НЕ вызывается
        ↓ ошибок нет
onSubmit(values, helpers) → isSubmitting = true → POST /auth/users/
        ↓ 400
helpers.setErrors({ email: '...' }) → ошибки сервера под полями
```

### Страница

`src/pages/RegisterPage/index.tsx`

```tsx
import { Link, Navigate } from 'react-router';
import { useFormik, type FormikErrors } from 'formik';
import { Alert, Box, Button, MenuItem, TextField, Typography } from '@mui/material';
import {
  useAuthUsersCreateMutation,
  useAuthUsersResendActivationCreateMutation,
  useBlogGroupsListQuery,
} from '../../store/api/blogApi.generated';
import { useAuth } from '../../context/AuthContext';
import { PATHS } from '../../paths';

interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  passwordRepeat: string;
  courseGroup: string; // в селекте значение — строка, серверу отдадим число
}

// Ошибки валидации от сервера: { email: ['...'], password: ['...', '...'] }
type ServerErrors = Partial<Record<string, string[]>>;

const getServerErrors = (error: unknown): ServerErrors | null => {
  const { status, data } = (error ?? {}) as { status?: number; data?: unknown };
  return status === 400 && data && typeof data === 'object' ? (data as ServerErrors) : null;
};

// Проверки до отправки: всё, что можно проверить без сервера
const validate = (values: RegisterFormValues) => {
  const errors: FormikErrors<RegisterFormValues> = {};

  if (!values.username) errors.username = 'Введите имя пользователя';
  else if (!/^[\w.@+-]+$/.test(values.username)) errors.username = 'Только латиница, цифры и @ . + - _';

  if (!values.email) errors.email = 'Введите email';

  if (values.password.length < 8) errors.password = 'Не короче 8 символов';
  else if (/^\d+$/.test(values.password)) errors.password = 'Пароль не может состоять только из цифр';

  if (values.passwordRepeat !== values.password) errors.passwordRepeat = 'Пароли не совпадают';

  return errors;
};

export const RegisterPage = () => {
  const { isAuth } = useAuth();

  // группы для выпадающего списка: их 20, берём все сразу
  const { data: groups } = useBlogGroupsListQuery({ limit: 100 });

  // POST /auth/users/ → 201 { id, username, email, course_group }
  const [register, { isSuccess }] = useAuthUsersCreateMutation();
  // POST /auth/users/resend_activation/ { email } — письмо ещё раз
  const [resend, { isLoading: isResending, isSuccess: isResent }] =
    useAuthUsersResendActivationCreateMutation();

  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      username: '',
      email: '',
      password: '',
      passwordRepeat: '',
      courseGroup: '',
    },
    validate,
    // сюда попадаем, только если validate не нашёл ошибок
    onSubmit: async (values, { setErrors, setStatus }) => {
      setStatus(undefined);
      try {
        await register({
          customUserCreateRequest: {
            username: values.username,
            email: values.email,
            password: values.password,
            course_group: values.courseGroup ? Number(values.courseGroup) : null,
          },
        }).unwrap();
      } catch (error) {
        const serverErrors = getServerErrors(error);

        if (!serverErrors) {
          // 500, нет сети и т. п. — не ошибка конкретного поля
          setStatus('Не удалось зарегистрироваться. Попробуйте позже.');
          return;
        }

        // массивы сервера → строки Formik, имена полей сервера → наши
        setErrors({
          username: serverErrors.username?.join(' '),
          email: serverErrors.email?.join(' '),
          password: serverErrors.password?.join(' '),
          courseGroup: serverErrors.course_group?.join(' '),
        });
        // ошибка не по полю
        setStatus(serverErrors.non_field_errors?.join(' '));
      }
    },
  });

  if (isAuth) return <Navigate to="/" replace />;

  // Успех: аккаунт создан, но не активен — нужна ссылка из письма (7.10)
  if (isSuccess) {
    const { email } = formik.values;

    return (
      <Box sx={{ display: 'grid', gap: 2, maxWidth: 420, py: 2, mx: 'auto', justifyItems: 'start' }}>
        <Typography variant="h4">Проверьте почту</Typography>
        <Alert severity="success">
          Мы отправили письмо на <b>{email}</b>. Перейдите по ссылке из письма, чтобы
          активировать аккаунт, затем войдите.
        </Alert>
        <Button
          onClick={() => resend({ sendEmailResetRequest: { email } })}
          disabled={isResending || isResent}
        >
          {isResent ? 'Письмо отправлено ещё раз' : 'Письмо не пришло? Отправить ещё раз'}
        </Button>
        <Button component={Link} to={PATHS.login()} variant="contained">
          Ко входу
        </Button>
      </Box>
    );
  }

  // ошибку поля показываем, только когда пользователь его уже трогал
  const errorText = (field: keyof RegisterFormValues) =>
    formik.touched[field] ? formik.errors[field] : undefined;

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      noValidate
      sx={{ display: 'grid', gap: 2, maxWidth: 360, py: 2, mx: 'auto' }}
    >
      <Typography variant="h4">Регистрация</Typography>
      <TextField
        label="Имя пользователя"
        {...formik.getFieldProps('username')}
        required
        error={Boolean(errorText('username'))}
        helperText={errorText('username') ?? 'Латиница, цифры и @ . + - _'}
      />
      <TextField
        label="Email"
        type="email"
        {...formik.getFieldProps('email')}
        required
        error={Boolean(errorText('email'))}
        helperText={errorText('email')}
      />
      <TextField
        label="Пароль"
        type="password"
        {...formik.getFieldProps('password')}
        required
        error={Boolean(errorText('password'))}
        helperText={errorText('password') ?? 'Не короче 8 символов, не только цифры'}
      />
      <TextField
        label="Повторите пароль"
        type="password"
        {...formik.getFieldProps('passwordRepeat')}
        required
        error={Boolean(errorText('passwordRepeat'))}
        helperText={errorText('passwordRepeat') ?? ' '}
      />
      <TextField
        select
        label="Группа"
        name="courseGroup"
        value={formik.values.courseGroup}
        onChange={formik.handleChange}
        error={Boolean(errorText('courseGroup'))}
        helperText={errorText('courseGroup')}
      >
        <MenuItem value="">Без группы</MenuItem>
        {groups?.results?.map((group) => (
          <MenuItem key={group.id} value={String(group.id)}>
            {group.name}
          </MenuItem>
        ))}
      </TextField>

      {formik.status && <Alert severity="error">{formik.status}</Alert>}

      <Button type="submit" variant="contained" disabled={formik.isSubmitting}>
        Зарегистрироваться
      </Button>
      <Typography variant="body2">
        Уже есть аккаунт? <Link to={PATHS.login()}>Войти</Link>
      </Typography>
    </Box>
  );
};
```

Что здесь важно:

1. **`useFormik` — тоже хук**, поэтому вызываем его до раннего `return` (`if (isAuth) ...`), как и остальные хуки.
2. **`validate` — проверки на фронтенде.** Всё, что можно проверить без сервера: пустые поля, символы в `username`, длина пароля, совпадение паролей. Пока `validate` возвращает ошибки, `onSubmit` не вызывается и запрос не уходит.
3. **Сервер всё равно главный.** Занятый email или «слишком простой пароль» знает только он. Его ошибки — массивы, а Formik ждёт строку на поле: склеиваем через `.join(' ')` и кладём через `setErrors`. Имена полей у сервера и формы могут отличаться: `course_group` → `courseGroup`. Как только пользователь поменяет любое поле, Formik снова запустит `validate`, и ошибки сервера пропадут — пользователь их уже увидел и исправляет.
4. **`setStatus`** — для ошибки, которая не относится к полю: `non_field_errors`, `500`, нет сети. Выводим `formik.status` в `Alert`.
5. **Ошибку показываем только у тронутого поля** — `formik.touched[field]`. Иначе пользователь откроет страницу, а все поля уже красные. При нажатии «Зарегистрироваться» Formik помечает тронутыми все поля.
6. **`{...formik.getFieldProps('username')}`** — то же, что `name`, `value`, `onChange` и `onBlur` по отдельности. `name` должен совпадать с ключом в `initialValues`, иначе значение запишется не туда. У селекта `onBlur` не передаём: MUI вызывает его на элементе без `name`, и Formik ругается в консоли.
7. **`noValidate`** у формы отключает встроенные подсказки браузера для `required` и `type="email"`, чтобы ошибки показывал только Formik и одинаково во всех браузерах. `required` у полей оставляем ради звёздочки в подписи.
8. **`course_group`** в селекте — строка (`'3'`), а серверу нужно число или `null`: `Number(values.courseGroup)`.
9. **`isSuccess`** — регистрация прошла, вместо формы показываем «Проверьте почту». Если письма нет, кнопка отправляет его повторно: `POST /auth/users/resend_activation/ { email }`.
10. **`helperText=" "`** у повтора пароля — пустая строка-пробел держит место под подсказку, и форма не прыгает, когда появляется ошибка.

`src/paths.ts`

```ts
export const PATHS = {
  // ...
  login: () => '/login',
  register: () => '/register',
};
```

`src/App.tsx`

```tsx
import { RegisterPage } from './pages/RegisterPage';

// рядом с /login, НЕ внутри ProtectedRoute
<Route path={PATHS.register()} element={<RegisterPage />} />
```

> Не регистрируйте десятки тестовых аккаунтов на настоящую почту: проверяйте ошибки валидации (они не создают пользователя), а полный путь пройдите один раз. И не оставляйте в `initialValues` свои email и пароль — они уедут в репозиторий.

---

## 8.8. OAuth 2: «Войти через Google»

### Задача

Хотим, чтобы пользователь вошёл в наш блог через Google. Просить у него пароль от Google нельзя: мы получим доступ ко всему аккаунту, а пользователь должен нам доверять. **OAuth 2** — протокол, по которому Google сам спрашивает пользователя «Разрешить блогу видеть ваш email?» и выдаёт нам токен с **только этим** доступом.

Аналогия — ключ от машины для парковщика: заводит и паркует, но не открывает багажник. Ключ даёт хозяин (пользователь), а не сам парковщик берёт.

### Участники

| Роль                        | Кто это у нас                     |
| --------------------------- | --------------------------------- |
| **Resource Owner**          | пользователь, владелец аккаунта    |
| **Client**                  | наше приложение (блог)             |
| **Authorization Server**    | `accounts.google.com` — спрашивает пароль и выдаёт токены |
| **Resource Server**         | API Google с данными пользователя  |

Перед началом приложение регистрируют у провайдера (Google Cloud Console, GitHub → Settings → Developer settings) и получают `client_id` и разрешённый `redirect_uri` — адрес, куда провайдер вернёт пользователя.

### Authorization Code + PKCE

Главный и рекомендуемый сценарий (grant type) для сайтов и мобильных приложений:

```none
1. Пользователь жмёт «Войти через Google»
        ↓
2. Наш сайт перенаправляет на Google:
   https://accounts.google.com/o/oauth2/v2/auth
     ?response_type=code
     &client_id=my-blog
     &redirect_uri=https://blog.by/oauth/callback
     &scope=openid email profile          ← что просим
     &state=x7Kp2...                      ← случайная строка, защита от подделки
     &code_challenge=E9Melhoa...          ← PKCE
     &code_challenge_method=S256
        ↓
3. Google: вход + экран «Разрешить блогу доступ к email и профилю?» → «Разрешить»
        ↓
4. Google возвращает на наш сайт с одноразовым кодом:
   https://blog.by/oauth/callback?code=4/0AY0e-g7...&state=x7Kp2...
        ↓
5. Проверяем, что state совпал. Меняем code на токены:
   POST https://oauth2.googleapis.com/token { code, code_verifier, client_id, redirect_uri }
        ↓
6. Ответ: { access_token, refresh_token, id_token, expires_in }
```

Зачем такие сложности, почему не отдать токен сразу в шаге 4? Адрес с параметрами остаётся в истории браузера, логах серверов, заголовке `Referer`. Поэтому в адресе только **одноразовый код**, который сам по себе бесполезен.

**PKCE** (Proof Key for Code Exchange, «пикси») — защита на случай, если код всё-таки перехватили:

```none
code_verifier  = случайная строка, храним у себя, никому не показываем
code_challenge = base64url(SHA-256(code_verifier))   → отправляем в шаге 2

В шаге 5 отправляем сам code_verifier. Провайдер считает от него SHA-256
и сравнивает с code_challenge из шага 2. Перехватчик кода verifier не знает.
```

**`state`** — случайная строка, которую мы отправили и должны получить обратно. Если пришёл чужой `state`, это не наш вход: кто-то подсовывает нам свой код (CSRF).

### Код на фронтенде

Наш учебный сервер OAuth не поддерживает, поэтому адреса ниже — для примера. Шаг 2 — отправить пользователя к провайдеру:

`src/shared/oauth.ts`

```ts
// Пример для учебного провайдера. У каждого провайдера свои адреса — смотрите его документацию
const AUTHORIZE_URL = 'https://auth.example.com/oauth/authorize';
const CLIENT_ID = 'my-blog-spa'; // выдают при регистрации приложения у провайдера
const REDIRECT_URI = `${window.location.origin}/oauth/callback`;

// случайная строка в base64url
const randomString = (bytes = 32) =>
  btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(bytes))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

// code_challenge = base64url(SHA-256(code_verifier))
const sha256Base64Url = async (text: string) => {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(hash)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

// Шаг 1: отправляем пользователя на страницу входа провайдера
export const startOAuthLogin = async () => {
  const state = randomString(16); // защита от подделки ответа (CSRF)
  const codeVerifier = randomString(32); // секрет PKCE, остаётся у нас

  // переживут переход на чужой сайт и обратно
  sessionStorage.setItem('oauth_state', state);
  sessionStorage.setItem('oauth_verifier', codeVerifier);

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    scope: 'openid email profile',
    state,
    code_challenge: await sha256Base64Url(codeVerifier),
    code_challenge_method: 'S256',
  });

  window.location.assign(`${AUTHORIZE_URL}?${params}`);
};
```

Шаги 4–6 — страница, куда провайдер возвращает пользователя:

`src/pages/OAuthCallbackPage/OAuthCallbackPage.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Alert, CircularProgress } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

// /oauth/callback?code=...&state=... — сюда провайдер возвращает пользователя
export const OAuthCallbackPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState('');
  const isSent = useRef(false); // code одноразовый, а StrictMode запустит эффект дважды

  useEffect(() => {
    if (isSent.current) return;
    isSent.current = true;

    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const codeVerifier = sessionStorage.getItem('oauth_verifier');

    // state не совпал — ответ не на наш запрос
    if (!code || !codeVerifier || state !== sessionStorage.getItem('oauth_state')) {
      setError('Ссылка входа недействительна');
      return;
    }

    // Шаг 2: меняем code на токены. Обычно через свой бэкенд, он же выдаёт свои JWT
    fetch('/api/auth/oauth/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, code_verifier: codeVerifier }),
    })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<{ access: string; refresh: string }>;
      })
      .then(({ access, refresh }) => {
        login(access, refresh);
        navigate('/', { replace: true });
      })
      .catch(() => setError('Не удалось войти'))
      .finally(() => {
        sessionStorage.removeItem('oauth_state');
        sessionStorage.removeItem('oauth_verifier');
      });
  }, [searchParams, navigate, login]);

  return error ? <Alert severity="error">{error}</Alert> : <CircularProgress />;
};
```

Обычно шаг 5 делает **наш бэкенд**: получает от фронтенда `code`, сам меняет его у Google на токены, узнаёт email пользователя, находит или создаёт его у себя и выдаёт **свои** `access` и `refresh` — такие же, как при обычном логине. Дальше всё работает как в 8.6.

> На практике руками это пишут редко: есть готовые библиотеки — `@react-oauth/google`, `oidc-client-ts`, SDK Auth0, Keycloak, Firebase Auth. Но что происходит внутри, полезно понимать: на собеседованиях спрашивают.

### Другие сценарии (grant types)

| Сценарий                       | Когда                                      | Статус                    |
| ------------------------------ | ------------------------------------------ | ------------------------- |
| **Authorization Code + PKCE**  | сайты, SPA, мобильные приложения           | рекомендуется             |
| **Client Credentials**         | сервер ↔ сервер, без пользователя          | рекомендуется             |
| **Device Code**                | телевизор, консоль: «введите код на телефоне» | рекомендуется          |
| **Refresh Token**              | обновить `access_token`                    | то же, что 8.4            |
| Implicit                       | токен сразу в адресе, для SPA              | **устарел**, не использовать |
| Password                       | приложение само спрашивает логин и пароль  | **устарел**, не использовать |

### OAuth 2, OpenID Connect и JWT

- **OAuth 2** — про **доступ**: «блогу можно читать email». Это протокол, то есть порядок действий.
- **OpenID Connect (OIDC)** — надстройка над OAuth 2 про **вход**: добавляет `scope=openid` и `id_token` с данными пользователя (кто вошёл).
- **JWT** — **формат** токена. `id_token` в OIDC всегда JWT. `access_token` в OAuth может быть JWT, а может быть просто случайной строкой.

То есть «OAuth или JWT?» — неправильный вопрос: OAuth — порядок действий, JWT — формат строки, они часто работают вместе.

---

## 8.9. Проверяем

1. `npm run dev`, открываем `/register`, жмём «Зарегистрироваться» с пустой формой — ошибки под полями, а в **Network** запроса нет: сработал `validate`. Пароли в двух полях разные — «Пароли не совпадают». Вводим уже занятый email — в **Network** ответ `400`, текст сервера под полем Email.
2. Регистрируемся по-настоящему — «Проверьте почту», ответ `201`. Пробуем войти до активации — «Неверный email или пароль» (`401`).
3. Открываем ссылку из письма на `localhost` (7.10), затем входим.
4. Выходим и открываем `/posts` — попадаем на `/login`.
5. Входим. Возвращает на `/posts`. В **Application → Local Storage** — `access` и `refresh`.
6. Во вкладке **Network** у запроса `posts/` есть заголовок `Authorization: Bearer eyJ...`.
7. Копируем `access` на [jwt.io](https://jwt.io) — видим `user_id` и `exp`.
8. Портим `access` в Local Storage (меняем пару символов) и обновляем список. В Network: `posts/` → `401`, `refresh/` → `200`, снова `posts/` → `200`. Пользователь ничего не заметил.
9. Портим и `refresh`, и `access`. Следующий запрос: `401`, `refresh/` → `401`, токены удалены, нас перекинуло на `/login`.
10. Открываем сайт во второй вкладке, жмём «Выйти» в первой — вторая тоже разлогинилась (событие `storage`).
11. Неверный пароль — «Неверный email или пароль», запроса на `refresh/` нет.

---

## 8.10. Итоговая структура

```
openapi-config.ts              # /^authUsers/ — регистрация, повторное письмо, me…
package.json                   # + formik
src/
├── shared/
│   ├── jwt.ts                 # decodeJwt, isTokenExpired
│   ├── tokens.ts              # save / clear / getAccess / getRefresh + событие auth-change
│   └── oauth.ts               # пример: startOAuthLogin (PKCE)
├── context/
│   └── AuthContext.tsx        # isAuth = есть живой refresh; login(access, refresh), logout()
├── store/api/
│   └── baseApi.ts             # Bearer в заголовок + на 401 refresh и повтор
├── components/
│   ├── ProtectedRoute/        # нет входа → /login, state.from
│   └── Header/IsAuthToggle.tsx  # «Войти» / «Выйти» + resetApiState
└── pages/
    ├── LoginPage/             # POST /auth/jwt/create/ → обратно на from
    ├── RegisterPage/          # Formik: validate + ошибки сервера по полям → «Проверьте почту»
    └── OAuthCallbackPage/     # пример: проверка state, code → токены
```

---

## 8.11. Частые ошибки

- **Путаем `401` и `403`** — на `403` отправляем на логин, а пользователь уже вошёл, ему просто нельзя. `401` — кто ты?, `403` — тебе нельзя.
- **Храним в payload JWT секреты** — payload читает кто угодно через `atob`. Подпись защищает от изменения, а не от чтения.
- **Проверяем подпись JWT на фронтенде** — для этого нужен секрет сервера, а в коде фронтенда его увидит любой. Фронтенд только читает `exp` и данные.
- **`exp` сравниваем с `Date.now()` напрямую** — `exp` в секундах, `Date.now()` в миллисекундах. Нужно `exp * 1000`.
- **Отправляем `refresh` в заголовке `Authorization`** — сервер ответит `401`: там ждут `access`. `refresh` уходит только в тело `/auth/jwt/refresh/`.
- **Забыли `Bearer `** или пробел после него: `Authorization: Bearer${token}` — сервер не узнает заголовок.
- **Обновляем токен на `401` от логина** — неверный пароль превращается в лишний запрос на `refresh/` (8.6, пункт 2).
- **Каждый упавший запрос делает свой refresh** — 3 параллельных `401` → 3 запроса на `refresh/`. Один общий промис `refreshPromise`.
- **Бесконечный цикл обновления** — запрос на `refresh/` сам получил `401` и снова пошёл обновлять. Повторяем запрос только один раз, при неудаче — `tokens.clear()`.
- **После неудачного refresh не повторяем запрос** — старый токен в заголовке ломает даже публичные запросы: посты и регистрация отвечают `401`. После `tokens.clear()` повторяем один раз как гость.
- **Сохраняем токены после регистрации** — их там нет: `POST /auth/users/` возвращает только данные пользователя. Входить можно только после активации.
- **Ждём ошибку поля строкой** — сервер присылает массив: `{ "email": ["..."] }`. Выводим через `.join(' ')`.
- **`name` поля не совпадает с ключом в `initialValues`** — Formik запишет значение не туда, поле «не печатается».
- **Показываем `formik.errors` без `touched`** — пользователь открыл страницу, а все поля уже красные.
- **Кладём в `setErrors` массив сервера** — Formik ждёт строку на поле: `.join(' ')`.
- **Ждём, что `onSubmit` вызовется при ошибках `validate`** — не вызовется: пока есть ошибки, запрос не уходит. Так и задумано.
- **`course_group: '3'` строкой** — сервер ждёт число или `null`.
- **`RegisterPage` внутри `ProtectedRoute`** — незалогиненный пользователь не попадёт на регистрацию.
- **Выход без `resetApiState()`** — в кэше RTK Query остались данные прошлого пользователя.
- **Ждём событие `storage` в той же вкладке** — оно приходит только в другие. Для своей вкладки — своё событие.
- **`isAuth` по `access`** — `access` истёк через 5 минут, и пользователя выкинуло, хотя `refresh` живой. Смотрим на `refresh`.
- **`LoginPage` внутри `ProtectedRoute`** — незалогиненного туда не пустит, а залогиненному она не нужна: бесконечный редирект.
- **Токен в `console.log` или в адресе страницы** — попадёт в логи, историю и `Referer`. Токен — как пароль.
- **OAuth без `state`** — злоумышленник может подсунуть свой `code`, и пользователь войдёт в чужой аккаунт.
- **Implicit flow в новом проекте** — устарел. Для SPA — Authorization Code + PKCE.
- **`client_secret` в коде фронтенда** — любой увидит его в DevTools. Секрет живёт только на бэкенде, фронтенду хватает PKCE.

---

# Глава 9. Авторизация. Часть 2

## 9.1. Что делаем в уроке

В главе 8 мы научились входить и сохранять токены. Теперь собираем весь путь пользователя от регистрации до личного кабинета и доводим до ума обновление токена:

```none
/register      POST /auth/users/                       → 201, письмо на почту
      ↓
письмо         ссылка /activate/:uid/:token
      ↓
/activate      POST /auth/users/activation/             → 204
      ↓
/login         POST /auth/jwt/create/                   → { access, refresh }
      ↓
шапка          GET /auth/users/me/                      → { id, username, email } → кэш RTK Query
      ↓
/profile       PATCH /auth/users/me/, POST /auth/users/set_password/
      ↓
access истёк   POST /auth/jwt/refresh/                  → новый access, пользователь ничего не заметил
```

Новые эндпоинты урока ([Swagger, раздел auth](https://studapi.teachmeskills.by/api/schema/swagger-ui/#/auth)). Хуки для них уже сгенерированы в 8.7 шаблоном `/^authUsers/`:

| Запрос                              | Тело                                    | Ответ                          | Хук                                         |
| ----------------------------------- | --------------------------------------- | ------------------------------ | ------------------------------------------- |
| `GET /auth/users/me/`               | —                                       | `200 { id, username, email }`  | `useAuthUsersMeRetrieveQuery`               |
| `PATCH /auth/users/me/`             | `{ username }`                          | `200 { id, username, email }`  | `useAuthUsersMePartialUpdateMutation`       |
| `POST /auth/users/set_password/`    | `{ current_password, new_password }`    | `204`, `400` — ошибки по полям | `useAuthUsersSetPasswordCreateMutation`     |
| `POST /auth/users/resend_activation/` | `{ email }`                           | `204`                          | `useAuthUsersResendActivationCreateMutation` |
| `GET /blog/posts/my_posts/`         | —                                       | `200 { count, results }`       | `useBlogPostsMyPostsListQuery` (домашка)    |

План:

1. Доработать регистрацию и активацию: после активации — сразу на вход, на входе — «письмо не пришло?».
2. После входа загрузить текущего пользователя через RTK Query.
3. Меню пользователя в шапке и страница «Личный кабинет».
4. Упростить обновление токена: один запрос обновляет, остальные ждут — с помощью mutex.

---

## 9.2. Регистрация и активация через email

### Как это устроено на сервере

Наш сервер использует библиотеку **Djoser** (Django). Почту отправляет сервер, фронтенд только показывает формы:

```none
Фронтенд                          Сервер                               Почта
────────                          ──────                               ─────
POST /auth/users/  ───────────→   создаёт пользователя is_active=false
                                  генерирует uid и token
                                  отправляет письмо  ────────────────→  «Активируйте аккаунт:
                   ←───────────   201 { id, username, email }            .../activate/Ng/atj1td-…»
«Проверьте почту»
                                                                         пользователь жмёт ссылку
/activate/Ng/atj1td-…  ←──────────────────────────────────────────────── (меняем домен на localhost, 7.10)
POST /auth/users/activation/ { uid, token }
                   ───────────→   проверяет token, is_active=true
                   ←───────────   204
«Аккаунт активирован» → /login
```

| Что                  | Что значит                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| `uid`                | `id` пользователя в base64: `Ng` → `atob('Ng==')` → `'6'`                  |
| `token`              | одноразовая подпись: перестаёт работать после активации или через несколько дней |
| `is_active=false`    | пока аккаунт не активен, `POST /auth/jwt/create/` отвечает `401`, как на неверный пароль |

Отсюда две проблемы, которые решим:

1. После активации пользователь видит «Аккаунт активирован» и кнопку «На главную». Логичнее сразу вести на вход и показать там, что всё получилось.
2. Пользователь потерял письмо или не открыл его, пытается войти — и видит «Неверный email или пароль». Он уверен, что пароль верный, и не понимает, что делать. Дадим ему отправить письмо ещё раз прямо со страницы входа.

### После активации — на вход

В `ActivatePage` (7.10) меняем кнопку: при успехе ведём на `/login` и передаём в `state` флаг `activated`.

`src/pages/ActivatePage/index.tsx`

```tsx
import { PATHS } from '../../paths';

// ...вместо кнопки «На главную»
{isSuccess || isAlreadyActive ? (
  <Button component={Link} to={PATHS.login()} state={{ activated: true }} variant="contained">
    Войти
  </Button>
) : (
  isError && <Button component={Link} to="/">На главную</Button>
)}
```

`state` мы уже передавали в `ProtectedRoute` (8.6): данные едут вместе с переходом, но не видны в адресе. `LoginPage` прочитает их через `useLocation()`.

### «Письмо не пришло?» — диалог

Отдельный компонент: кнопка-ссылка, по нажатию открывается MUI `Dialog` с полем email.

`src/components/ResendActivationDialog/ResendActivationDialog.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, TextField,
} from '@mui/material';
import { useAuthUsersResendActivationCreateMutation } from '../../store/api/blogApi.generated';

interface ResendActivationDialogProps {
  defaultEmail?: string; // подставим то, что пользователь уже ввёл в форме входа
}

export const ResendActivationDialog = ({ defaultEmail = '' }: ResendActivationDialogProps) => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(defaultEmail);

  // POST /auth/users/resend_activation/ { email } → 204
  const [resend, { isLoading, isSuccess, isError, reset }] =
    useAuthUsersResendActivationCreateMutation();

  const handleOpen = () => {
    setEmail(defaultEmail);
    reset(); // сбрасываем isSuccess / isError от прошлого раза
    setOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await resend({ sendEmailResetRequest: { email } }).unwrap();
    } catch {
      // покажет isError
    }
  };

  return (
    <>
      <Button size="small" onClick={handleOpen} sx={{ justifySelf: 'start', px: 0 }}>
        Не пришло письмо активации?
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <form onSubmit={handleSubmit}>
          <DialogTitle>Отправить письмо ещё раз</DialogTitle>
          <DialogContent sx={{ display: 'grid', gap: 2 }}>
            <DialogContentText>
              Укажите email, на который регистрировались. Ссылка из нового письма активирует аккаунт.
            </DialogContentText>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
            {isSuccess && (
              <Alert severity="success">
                Если такой аккаунт есть и он ещё не активен, письмо уже в пути. Проверьте «Спам».
              </Alert>
            )}
            {isError && <Alert severity="error">Не удалось отправить. Проверьте email.</Alert>}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Закрыть</Button>
            <Button type="submit" variant="contained" disabled={isLoading || isSuccess}>
              Отправить
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};
```

Что здесь важно:

1. **`<form>` внутри `Dialog`** оборачивает и поле, и кнопки — тогда `type="submit"` и Enter в поле работают как в обычной форме.
2. **`reset()`** у mutation сбрасывает её флаги. Без него при втором открытии диалога сразу будет висеть «письмо уже в пути».
3. **Осторожный текст успеха.** Сервер может ответить `204` и на email, которого нет в базе: так никто не узнает, зарегистрирован ли человек на сайте. Поэтому пишем «если такой аккаунт есть».
4. **`autoFocus`** — курсор сразу в поле, MUI сам вернёт фокус на кнопку после закрытия.

### LoginPage: сообщение после активации и подсказка при 401

`src/pages/LoginPage/index.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import { useAuthJwtCreateCreateMutation } from '../../store/api/blogApi.generated';
import { useAuth } from '../../context/AuthContext';
import { ResendActivationDialog } from '../../components/ResendActivationDialog/ResendActivationDialog';
import { PATHS } from '../../paths';

interface LoginLocationState {
  from?: string;       // кладёт ProtectedRoute (8.6)
  activated?: boolean; // кладёт ActivatePage (9.2)
}

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuth, login } = useAuth();

  const state = location.state as LoginLocationState | null;
  const from = state?.from ?? '/';

  const [createToken, { isLoading, isError }] = useAuthJwtCreateCreateMutation();

  if (isAuth) return <Navigate to={from} replace />;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const { access, refresh } = await createToken({
        tokenObtainPairRequest: { email, password },
      }).unwrap();

      login(access, refresh);
      navigate(from, { replace: true });
    } catch {
      // ошибку покажет isError
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2, maxWidth: 360, py: 2, mx: 'auto' }}>
      <Typography variant="h4">Вход</Typography>

      {state?.activated && !isError && (
        <Alert severity="success">Аккаунт активирован. Войдите с email и паролем.</Alert>
      )}

      <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {isError && (
        <Alert severity="error">
          Неверный email или пароль. Если вы только что зарегистрировались — сначала
          активируйте аккаунт по ссылке из письма.
        </Alert>
      )}
      {/* показываем после неудачной попытки: email уже введён, подставим его в диалог */}
      {isError && <ResendActivationDialog defaultEmail={email} />}

      <Button type="submit" variant="contained" disabled={isLoading}>
        Войти
      </Button>
      <Typography variant="body2">
        Нет аккаунта? <Link to={PATHS.register()}>Зарегистрироваться</Link>
      </Typography>
    </Box>
  );
};
```

Сервер отвечает `401` одинаково и на неверный пароль, и на неактивный аккаунт — различить их мы не можем. Поэтому текст ошибки называет обе причины, а кнопка «Не пришло письмо?» появляется только после неудачной попытки, чтобы не мешать тем, у кого всё в порядке.

> `ResendActivationDialog` можно поставить и на экран «Проверьте почту» в `RegisterPage` (8.7) вместо кнопки повторной отправки — передайте туда `defaultEmail={formik.values.email}`.

---

## 9.3. Авторизация: текущий пользователь

### Зачем запрашивать пользователя

В `access`-токене есть только `user_id` (8.3). Для шапки нужны имя и email, для «Моих постов» и проверки «это мой пост?» — `id`. Всё это отдаёт `GET /auth/users/me/` — «кто я по этому токену»:

```json
{ "username": "artur", "id": 6, "email": "artur@example.com" }
```

Свой slice для пользователя не заводим: ответ и так лежит в Redux — в кэше RTK Query (`state.api`). Любой компонент получает его тем же хуком `useAuthUsersMeRetrieveQuery`, а RTK Query отправит один запрос на всех и раздаст ответ из кэша.

### Тег `auth` в baseApi

Сгенерированные эндпоинты `/auth/users/me/` помечены тегом `auth`: `GET` его **даёт** (`providesTags`), `PATCH` — **сбрасывает** (`invalidatesTags`). Чтобы теги работали, тип тега нужно объявить:

`src/store/api/baseApi.ts`

```ts
export const baseApi = createApi({
  // ...
  tagTypes: ['blog', 'auth'],
});
```

Теперь после `PATCH /auth/users/me/` RTK Query сам перезапросит `GET /auth/users/me/`, и новое имя появится везде, где используется пользователь.

### Хук useCurrentUser

Чтобы не повторять в каждом компоненте `skip` и разбор ответа, оборачиваем запрос в свой хук:

`src/hooks/useCurrentUser.ts`

```ts
import { useAuth } from '../context/AuthContext';
import { useAuthUsersMeRetrieveQuery } from '../store/api/blogApi.generated';

// Текущий пользователь из кэша RTK Query: GET /auth/users/me/
export const useCurrentUser = () => {
  const { isAuth } = useAuth();

  // skip: гостю /me/ не нужен — сервер всё равно ответит 401
  const { data: user, isLoading, isError } = useAuthUsersMeRetrieveQuery(undefined, {
    skip: !isAuth,
  });

  return { user, isLoading, isError };
};
```

Что здесь важно:

1. **`skip: !isAuth`** — пока пользователь не вошёл, запрос не отправляется. Как только `login()` сохранит токены, `isAuth` станет `true`, и запрос уйдёт сам.
2. **После выхода `user` сам станет `undefined`.** Когда `skip` снова `true`, хук возвращает пустое состояние без `data`. Это работает и для кнопки «Выйти», и когда `baseApi` удалил токены из-за истёкшего `refresh` (8.6): в обоих случаях `isAuth` становится `false`.
3. **Первый аргумент `undefined`** — у `/me/` нет параметров, но аргумент обязателен, иначе некуда передать второй — настройки.
4. **Хук можно вызывать в нескольких компонентах.** RTK Query отправит один запрос и раздаст ответ всем.
5. **`resetApiState()` при выходе** (8.6) удаляет и пользователя из кэша — следующий вошедший не увидит чужое имя даже на мгновение.

Поток целиком:

```none
LoginPage → login(access, refresh) → isAuth = true
        ↓ skip: false
useAuthUsersMeRetrieveQuery → GET /auth/users/me/  (Bearer access)
        ↓ 200 { id, username, email }
кэш RTK Query: state.api.queries['authUsersMeRetrieve(undefined)']
        ↓
UserMenu, ProfilePage: const { user } = useCurrentUser()
```

### Меню пользователя в шапке

Вместо одной кнопки «Выйти» — аватар с первой буквой имени и меню: «Личный кабинет», «Мои посты», «Выйти».

`src/components/Header/UserMenu.tsx`

```tsx
import { useState } from 'react';
import { Link } from 'react-router';
import {
  Avatar, Box, Divider, IconButton, ListItemIcon, Menu, MenuItem, Skeleton, Tooltip, Typography,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import ArticleIcon from '@mui/icons-material/Article';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../../context/AuthContext';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useAppDispatch } from '../../store/hooks';
import { baseApi } from '../../store/api/baseApi';
import { PATHS } from '../../paths';

export const UserMenu = () => {
  // элемент, к которому «прилипает» меню; null — меню закрыто
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const { logout } = useAuth();
  const { user, isLoading } = useCurrentUser();
  const dispatch = useAppDispatch();

  const close = () => setAnchorEl(null);

  const handleLogout = () => {
    close();
    logout();
    dispatch(baseApi.util.resetApiState()); // кэш прошлого пользователя (8.6)
  };

  if (isLoading) return <Skeleton variant="circular" width={32} height={32} />;

  return (
    <>
      <Tooltip title="Аккаунт">
        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} size="small">
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 16 }}>
            {user?.username.charAt(0).toUpperCase() ?? '?'}
          </Avatar>
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={close}
        // меню открывается под аватаром, прижато к правому краю
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography sx={{ fontWeight: 600 }}>{user?.username}</Typography>
          <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
        </Box>
        <Divider />
        <MenuItem component={Link} to={PATHS.profile()} onClick={close}>
          <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
          Личный кабинет
        </MenuItem>
        <MenuItem component={Link} to={PATHS.myPosts()} onClick={close}>
          <ListItemIcon><ArticleIcon fontSize="small" /></ListItemIcon>
          Мои посты
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
          Выйти
        </MenuItem>
      </Menu>
    </>
  );
};
```

`src/components/Header/IsAuthToggle.tsx`

```tsx
import { IconButton, Tooltip } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { UserMenu } from './UserMenu';
import { PATHS } from '../../paths';

export const IsAuthToggle = () => {
  const { isAuth } = useAuth();

  if (isAuth) return <UserMenu />;

  return (
    <Tooltip title="Войти">
      <IconButton color="inherit" component={Link} to={PATHS.login()}>
        <LoginIcon />
      </IconButton>
    </Tooltip>
  );
};
```

| MUI                      | Зачем                                                                  |
| ------------------------ | ---------------------------------------------------------------------- |
| `Menu` + `anchorEl`      | всплывающее меню. Открыто, пока `anchorEl` не `null`; клик мимо или Esc вызывают `onClose` |
| `MenuItem component={Link}` | пункт меню — настоящая ссылка: работает Ctrl+клик и «открыть в новой вкладке» |
| `ListItemIcon`           | иконка слева с правильным отступом                                     |
| `Avatar`                 | круг с буквой или картинкой (`src`)                                    |
| `Skeleton variant="circular"` | серый круг-заглушка, пока грузится пользователь                    |

`src/paths.ts`

```ts
export const PATHS = {
  // ...
  login: () => '/login',
  register: () => '/register',
  profile: () => '/profile',
  myPosts: () => '/my-posts',
};
```

---

## 9.4. Личный кабинет

Страница `/profile` с двумя вкладками MUI `Tabs`: «Профиль» — данные и смена имени, «Безопасность» — смена пароля. В прошлом уроке мы писали вкладки сами (`components/Tabs`), теперь берём готовые из MUI.

### Ошибки сервера — в общий файл

Разбор ошибок `400` из `RegisterPage` (8.7) понадобится ещё в двух формах. Выносим его:

`src/shared/serverErrors.ts`

```ts
// Ошибки валидации от сервера: { email: ['...'], password: ['...', '...'] }
export type ServerErrors = Partial<Record<string, string[]>>;

export const getServerErrors = (error: unknown): ServerErrors | null => {
  const { status, data } = (error ?? {}) as { status?: number; data?: unknown };
  return status === 400 && data && typeof data === 'object' ? (data as ServerErrors) : null;
};

// Ошибка одного поля строкой — для helperText
export const getFieldError = (error: unknown, field: string) =>
  getServerErrors(error)?.[field]?.join(' ');
```

В `RegisterPage` удаляем свои `ServerErrors` и `getServerErrors` и импортируем отсюда.

### Вкладка «Профиль»

`src/pages/ProfilePage/ProfileInfo.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import {
  Avatar, Box, Button, Card, CardContent, Chip, Snackbar, Stack, TextField, Typography,
} from '@mui/material';
import {
  useAuthUsersMePartialUpdateMutation,
  type UserRead,
} from '../../store/api/blogApi.generated';
import { getFieldError } from '../../shared/serverErrors';

interface ProfileInfoProps {
  user: UserRead;
}

export const ProfileInfo = ({ user }: ProfileInfoProps) => {
  const [username, setUsername] = useState(user.username);

  // PATCH /auth/users/me/ { username } → 200 { id, username, email }
  const [updateMe, { isLoading, isSuccess, error, reset }] = useAuthUsersMePartialUpdateMutation();

  const usernameError = getFieldError(error, 'username');
  const isChanged = username.trim() !== user.username;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await updateMe({ patchedUserRequest: { username: username.trim() } }).unwrap();
      // тег auth сбросился → RTK Query перезапросит /me/ — шапка покажет новое имя
    } catch {
      // ошибку покажет usernameError
    }
  };

  return (
    <Card variant="outlined">
      <CardContent sx={{ display: 'grid', gap: 3 }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Avatar sx={{ width: 64, height: 64, fontSize: 28, bgcolor: 'primary.main' }}>
            {user.username.charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h6">{user.username}</Typography>
            <Typography color="text.secondary">{user.email}</Typography>
            <Chip label={`ID ${user.id}`} size="small" sx={{ mt: 0.5 }} />
          </Box>
        </Stack>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flexWrap: 'wrap' }}
        >
          <TextField
            label="Имя пользователя"
            size="small"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              reset(); // убираем ошибку сервера, пока пользователь исправляет
            }}
            error={Boolean(usernameError)}
            helperText={usernameError ?? 'Латиница, цифры и @ . + - _'}
            sx={{ flex: 1, minWidth: 220 }}
          />
          <Button type="submit" variant="contained" disabled={!isChanged || isLoading}>
            Сохранить
          </Button>
        </Box>
      </CardContent>

      <Snackbar open={isSuccess} autoHideDuration={3000} onClose={reset} message="Имя сохранено" />
    </Card>
  );
};
```

Что здесь важно:

1. **`useState(user.username)`** — начальное значение поля берём из props один раз. Поэтому `ProfileInfo` рендерим, только когда пользователь уже загружен.
2. **Шапка обновится сама.** `PATCH` сбрасывает тег `auth` → RTK Query перезапрашивает `GET /me/` → `UserMenu` и карточка перерисовались с новым именем. Ничего руками не обновляем.
3. **Кнопка неактивна, пока имя не поменялось** — `isChanged`. Лишний запрос с тем же именем не уйдёт.
4. **`Snackbar`** — всплывашка внизу экрана. Открыта, пока `isSuccess`; через 3 секунды вызывает `onClose`, а `reset()` сбрасывает `isSuccess`.
5. **Email здесь не меняем.** Для этого у сервера отдельный путь с подтверждением по почте: `POST /auth/users/set_email/` с текущим паролем.

### Вкладка «Безопасность»: смена пароля

Три поля и правила, как в регистрации, — снова берём Formik (8.7).

`src/pages/ProfilePage/ChangePasswordForm.tsx`

```tsx
import { useFormik, type FormikErrors } from 'formik';
import { Alert, Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';
import { useAuthUsersSetPasswordCreateMutation } from '../../store/api/blogApi.generated';
import { getServerErrors } from '../../shared/serverErrors';

interface PasswordFormValues {
  currentPassword: string;
  newPassword: string;
  newPasswordRepeat: string;
}

const validate = (values: PasswordFormValues) => {
  const errors: FormikErrors<PasswordFormValues> = {};

  if (!values.currentPassword) errors.currentPassword = 'Введите текущий пароль';

  if (values.newPassword.length < 8) errors.newPassword = 'Не короче 8 символов';
  else if (/^\d+$/.test(values.newPassword)) errors.newPassword = 'Пароль не может состоять только из цифр';
  else if (values.newPassword === values.currentPassword) errors.newPassword = 'Новый пароль совпадает со старым';

  if (values.newPasswordRepeat !== values.newPassword) errors.newPasswordRepeat = 'Пароли не совпадают';

  return errors;
};

export const ChangePasswordForm = () => {
  // POST /auth/users/set_password/ { current_password, new_password } → 204
  const [setPassword] = useAuthUsersSetPasswordCreateMutation();

  const formik = useFormik<PasswordFormValues>({
    initialValues: { currentPassword: '', newPassword: '', newPasswordRepeat: '' },
    validate,
    onSubmit: async (values, { setErrors, setStatus, resetForm }) => {
      setStatus(undefined);
      try {
        await setPassword({
          setPasswordRequest: {
            current_password: values.currentPassword,
            new_password: values.newPassword,
          },
        }).unwrap();

        // очищаем поля, а сообщение об успехе кладём в status
        resetForm({ status: { type: 'success', text: 'Пароль изменён' } });
      } catch (error) {
        const serverErrors = getServerErrors(error);

        if (!serverErrors) {
          setStatus({ type: 'error', text: 'Не удалось сменить пароль. Попробуйте позже.' });
          return;
        }

        // { "current_password": ["Invalid password."], "new_password": ["This password is too common."] }
        setErrors({
          currentPassword: serverErrors.current_password?.join(' '),
          newPassword: serverErrors.new_password?.join(' '),
        });
      }
    },
  });

  const errorText = (field: keyof PasswordFormValues) =>
    formik.touched[field] ? formik.errors[field] : undefined;

  const status = formik.status as { type: 'success' | 'error'; text: string } | undefined;

  return (
    <Card variant="outlined">
      <CardContent>
        <Box
          component="form"
          onSubmit={formik.handleSubmit}
          noValidate
          sx={{ display: 'grid', gap: 2, maxWidth: 360 }}
        >
          <Typography variant="h6">Смена пароля</Typography>
          <TextField
            label="Текущий пароль"
            type="password"
            autoComplete="current-password"
            {...formik.getFieldProps('currentPassword')}
            error={Boolean(errorText('currentPassword'))}
            helperText={errorText('currentPassword')}
          />
          <TextField
            label="Новый пароль"
            type="password"
            autoComplete="new-password"
            {...formik.getFieldProps('newPassword')}
            error={Boolean(errorText('newPassword'))}
            helperText={errorText('newPassword') ?? 'Не короче 8 символов, не только цифры'}
          />
          <TextField
            label="Повторите новый пароль"
            type="password"
            autoComplete="new-password"
            {...formik.getFieldProps('newPasswordRepeat')}
            error={Boolean(errorText('newPasswordRepeat'))}
            helperText={errorText('newPasswordRepeat') ?? ' '}
          />

          {status && <Alert severity={status.type}>{status.text}</Alert>}

          <Button type="submit" variant="contained" disabled={formik.isSubmitting}>
            Сменить пароль
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};
```

1. **`resetForm({ status })`** — очищает поля и `touched` и сразу кладёт сообщение об успехе. Если сначала вызвать `setStatus`, а потом `resetForm()`, сообщение сотрётся.
2. **`autoComplete`** подсказывает менеджеру паролей браузера, какое поле какое: `current-password` — подставить сохранённый, `new-password` — предложить сгенерировать.
3. **Неверный текущий пароль — это `400`, а не `401`.** Токен в порядке, просто поле заполнено неправильно, поэтому ошибка приходит по полю `current_password`. Наш `baseApi` на `400` не реагирует, refresh не запускается.
4. **Токены после смены пароля остаются рабочими** до своего `exp`: JWT не хранится на сервере (8.2). Если нужно «выкинуть» все устройства, это делается на бэкенде, например чёрным списком токенов.

### Страница с вкладками

`src/pages/ProfilePage/index.tsx`

```tsx
import { useState } from 'react';
import { Alert, Box, Skeleton, Tab, Tabs, Typography } from '@mui/material';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { ProfileInfo } from './ProfileInfo';
import { ChangePasswordForm } from './ChangePasswordForm';

type ProfileTab = 'info' | 'security';

export const ProfilePage = () => {
  const [tab, setTab] = useState<ProfileTab>('info');
  const { user, isError } = useCurrentUser();

  if (isError) return <Alert severity="error">Не удалось загрузить профиль</Alert>;

  return (
    <Box sx={{ display: 'grid', gap: 2, py: 2, maxWidth: 640 }}>
      <Typography variant="h4">Личный кабинет</Typography>

      {/* value — какая вкладка активна; onChange получает value нажатой вкладки */}
      <Tabs value={tab} onChange={(_, value: ProfileTab) => setTab(value)}>
        <Tab value="info" label="Профиль" />
        <Tab value="security" label="Безопасность" />
      </Tabs>

      {!user ? (
        <Skeleton variant="rounded" height={180} />
      ) : (
        <>
          {/* key: другой пользователь — новый компонент с новым useState */}
          {tab === 'info' && <ProfileInfo key={user.id} user={user} />}
          {tab === 'security' && <ChangePasswordForm />}
        </>
      )}
    </Box>
  );
};
```

`src/App.tsx`

```tsx
import { ProfilePage } from './pages/ProfilePage';

// внутри ProtectedRoute — гостю кабинет не нужен
<Route element={<ProtectedRoute isAllowed={isAuth} />}>
  <Route path={PATHS.posts()} element={<PostsPage />} />
  <Route path={PATHS.post(':id')} element={<PostPage />} />
  <Route path={PATHS.profile()} element={<ProfilePage />} />
</Route>
```

| MUI                   | Зачем                                                                  |
| --------------------- | ---------------------------------------------------------------------- |
| `Tabs` + `Tab value`  | вкладки. Активная — та, чей `value` равен `value` у `Tabs`             |
| `Card variant="outlined"` | карточка с рамкой вместо тени — спокойнее на странице настроек     |
| `Chip`                | маленькая «плашка» для `ID`                                            |
| `Skeleton variant="rounded"` | заглушка на месте карточки, пока грузится пользователь          |

> Хотите, чтобы вкладка переживала F5 и на неё можно было дать ссылку — храните её в адресе: `/profile?tab=security` через `useSearchParams`, как фильтры в 7.8.

---

## 9.5. Рефреш токена, когда access истёк

### Идея в одной схеме

`access` живёт минуты (8.4). Когда он истекает, сервер отвечает `401`. Пользователя на логин не отправляем, а тихо меняем `refresh` на новый `access` и повторяем запрос:

```none
GET /blog/posts/my_posts/   Bearer <старый access>   → 401
        ↓
POST /auth/jwt/refresh/ { refresh }                   → 200 { access }  → сохраняем
        ↓
GET /blog/posts/my_posts/   Bearer <новый access>    → 200 ✓   (пользователь ничего не заметил)

А если и refresh истёк:
POST /auth/jwt/refresh/                               → 401  → удаляем токены → /login
```

Всего три правила:

1. Обновляем только на `401` и только не на логине: `401` от `/auth/jwt/create/` — это неверный пароль.
2. Повторяем исходный запрос **один** раз. Не получилось — не зацикливаемся.
3. Токен обновляет **один** запрос, остальные ждут.

### Проблема: несколько запросов сразу

Страница «Мои посты» отправляет сразу несколько запросов: посты, пользователь `/me/`, группы. `access` истёк — все три получают `401`, и каждый бежит обновлять токен:

```none
без mutex                                   с mutex
─────────                                   ───────
posts  → 401 → refresh/ ─┐                  posts  → 401 → 🔒 refresh/ → 🔓 → повтор ✓
me     → 401 → refresh/  ├─ 3 запроса!      me     → 401 → ждёт 🔒 ........ → повтор ✓
groups → 401 → refresh/ ─┘                  groups → 401 → ждёт 🔒 ........ → повтор ✓
```

Три одинаковых `refresh/` — это лишняя нагрузка. А если сервер выдаёт новый `refresh` при каждом обновлении (ротация), второй запрос придёт со старым, уже недействительным `refresh`, получит `401` и разлогинит пользователя.

### Mutex

**Mutex** (mutual exclusion, «взаимное исключение») — замок, который в каждый момент держит только один. Как ключ от единственной примерочной: кто взял ключ — заходит, остальные ждут у двери, пока ключ не вернут.

*Терминал*

```bash
npm install async-mutex
```

| Метод                    | Что делает                                                       |
| ------------------------ | ---------------------------------------------------------------- |
| `mutex.isLocked()`       | `true`, если замок сейчас кто-то держит                          |
| `await mutex.acquire()`  | взять замок; возвращает функцию `release` — отпустить его        |
| `await mutex.waitForUnlock()` | дождаться, пока замок отпустят, не беря его себе            |

### baseApi с mutex

Это и есть рецепт из документации RTK Query. Заменяем `baseQueryWithReauth` из 8.6 целиком: `refreshPromise` больше не нужен, его роль играет mutex.

`src/store/api/baseApi.ts`

```ts
import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { tokens } from '../../shared/tokens';

// Обычный запрос: подставляет access в заголовок
const rawBaseQuery = fetchBaseQuery({
  baseUrl: 'https://studapi.teachmeskills.by',
  prepareHeaders: (headers) => {
    const access = tokens.getAccess();
    if (access) {
      headers.set('Authorization', `Bearer ${access}`);
    }
    return headers;
  },
});

// Один замок на всё приложение
const mutex = new Mutex();

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  // 1. Если прямо сейчас кто-то обновляет токен — ждём, чтобы не уйти со старым
  await mutex.waitForUnlock();

  // 2. Отправляем запрос
  let result = await rawBaseQuery(args, api, extraOptions);

  // 3. Не 401 — всё хорошо (или ошибка, которую рефреш не исправит)
  if (result.error?.status !== 401) return result;

  // 4. 401 на логине — это неверный пароль, обновлять нечего
  const url = typeof args === 'string' ? args : args.url;
  if (url.startsWith('/auth/jwt/')) return result;

  if (!mutex.isLocked()) {
    // 5а. Мы первые: берём замок и обновляем токен
    const release = await mutex.acquire();
    try {
      const refresh = tokens.getRefresh();
      const refreshResult = refresh
        ? await rawBaseQuery(
            { url: '/auth/jwt/refresh/', method: 'POST', body: { refresh } },
            api,
            extraOptions,
          )
        : null;

      const data = refreshResult?.data as { access: string } | undefined;
      if (data?.access) {
        tokens.save(data.access); // новый access
      } else {
        tokens.clear(); // refresh нет или он истёк → AuthProvider отправит на /login
      }
    } finally {
      release(); // отпускаем замок ВСЕГДА, даже если что-то упало
    }
  } else {
    // 5б. Токен уже обновляет другой запрос — просто ждём
    await mutex.waitForUnlock();
  }

  // 6. Повторяем исходный запрос один раз:
  //    с новым access или, если refresh не удался, как гость (публичное пройдёт)
  result = await rawBaseQuery(args, api, extraOptions);
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['blog', 'auth'],
  endpoints: () => ({}),
});
```

Разбор по шагам:

1. **`waitForUnlock()` в начале.** Запрос мог стартовать, когда обновление уже идёт. Тогда ждём и отправляем его сразу с новым `access`, без лишнего `401`.
2. **Шаги 3–4 — ранний выход.** Всё, что не `401`, и `401` от логина возвращаем как есть. Дальше код работает только с «протухшим» токеном.
3. **5а — первый получивший `401`** берёт замок и меняет `refresh` на новый `access`. Получилось — `tokens.save`. Нет — `tokens.clear()`, и `AuthProvider` услышит событие (8.6).
4. **`try / finally`.** Если забыть `release()` или запрос упадёт с исключением, замок останется закрытым навсегда, и все запросы приложения будут вечно ждать. `finally` выполняется в любом случае.
5. **5б — остальные** видят, что замок занят, и ждут. Сами `refresh/` не отправляют.
6. **Повтор один раз.** Новый `401` после повтора уже не обрабатываем — бесконечного цикла нет.
7. **Запрос на `/auth/jwt/refresh/` идёт через `rawBaseQuery`**, а не через `baseQueryWithReauth` — иначе обновление само полезло бы обновляться.

Те же три запроса по времени:

```none
время →
posts   ──401──🔒 POST refresh/ ──200── 🔓──повтор──200
me      ───401──── waitForUnlock() ......... ──повтор──200
groups  ── waitForUnlock() (шаг 1) ......... ──запрос──200   ← стартовал позже, 401 даже не получил
```

> Можно ещё обновлять токен **заранее**: перед запросом смотреть `exp` через `isTokenExpired(access)` (8.6) и, если истёк, сразу идти на `refresh/`. Так не будет даже одного `401` в Network. Но это оптимизация: схема выше и так работает, а `401` всё равно нужно обрабатывать — токен может быть испорчен или отозван при «живом» `exp`.

### Как проверить

1. **Один запрос.** В Local Storage меняем пару символов в `access` и обновляем «Мои посты». В Network: `my_posts/` → `401`, `refresh/` → `200`, снова `my_posts/` → `200`.
2. **Несколько запросов.** Снова портим `access` и открываем страницу, где уходит несколько запросов сразу (`/posts`: посты + группы). `401` несколько, а `refresh/` — **один**.
3. **Refresh истёк.** Портим и `access`, и `refresh`. `refresh/` → `401`, токены удалены, в шапке «Войти», нас перекинуло на `/login`.

---

## 9.6. Проверяем

1. Регистрируемся, на экране «Проверьте почту» не открываем письмо. На `/login` вводим email и пароль — ошибка с подсказкой про активацию и кнопка «Не пришло письмо активации?».
2. Жмём кнопку — в диалоге уже подставлен email. «Отправить» — в Network `resend_activation/` → `204`, приходит второе письмо.
3. Открываем ссылку из письма на `localhost` — «Аккаунт активирован», кнопка «Войти». На `/login` — зелёное «Аккаунт активирован».
4. Входим. В Network сразу после `create/` уходит `me/` → `200`. В Redux DevTools: `api/executeQuery/fulfilled`, в `state.api.queries` появился `authUsersMeRetrieve(undefined)`.
5. В шапке — аватар с первой буквой имени. Меню: имя, email, «Личный кабинет», «Мои посты», «Выйти».
6. «Личный кабинет»: карточка с именем, email и ID. Меняем имя → «Сохранить» → `PATCH me/` → `200`, сразу за ним `GET me/` → `200`, «Имя сохранено», буква в шапке поменялась без перезагрузки.
7. Вводим имя с пробелом — ошибка сервера `400` под полем.
8. «Безопасность»: неверный текущий пароль → `400`, ошибка под полем, refresh **не** вызывается. Верный → `204`, поля очистились, «Пароль изменён». Выходим и входим с новым паролем.
9. Портим `access` в Local Storage и обновляем «Мои посты»: `my_posts/` → `401`, `refresh/` → `200`, снова `my_posts/` → `200`.
10. Портим `access` и открываем `/posts`, где уходит несколько запросов сразу: `401` несколько, а `refresh/` — один.
11. Портим `refresh` и `access`: `refresh/` → `401`, токены удалены, в шапке снова кнопка «Войти», нас перекинуло на `/login`.

---

## 9.7. Домашнее задание: «Мои посты»

**Задача.** Запросить список своих постов, положить полученные посты в Redux, а после отрендерить на странице «Мои посты».

Требования:

1. Эндпоинт — [`GET /blog/posts/my_posts/`](https://studapi.teachmeskills.by/api/schema/swagger-ui/#/blog/blog_posts_my_posts_list). Работает только с токеном: гостю — `401`.
2. Свой slice `myPosts`: список постов, общее количество (`count`), статус загрузки и ошибка.
3. Страница `/my-posts` внутри `ProtectedRoute`, ссылка — в меню пользователя (уже есть в `UserMenu`).
4. Посты рендерим из Redux через `useAppSelector`, а не из `data` хука.
5. Состояния: загрузка (`Skeleton`), ошибка (`Alert`), пусто («У вас пока нет постов»), список (`Grid` из карточек MUI).
6. Со звёздочкой: пагинация через MUI `Pagination` (параметры `limit` и `offset`, как в 7.7).

Подсказки:

- Хук уже сгенерирован: `useBlogPostsMyPostsListQuery({ limit, offset })`. Ответ такой же, как у списка постов: `{ count, next, previous, results }`.
- Свой запрос в slice писать не нужно: RTK Query сам отправляет запрос и диспатчит экшены. Slice может их «поймать» матчерами (таблица ниже).
- Своих постов может не быть — создайте пару в Swagger: `POST /blog/posts/` с токеном (Authorize).
- Проверьте, что после выхода и входа другим пользователем не мелькают чужие посты.

### Как положить ответ RTK Query в свой slice

У каждого эндпоинта есть **матчеры** — функции, которые узнают его экшены:

| Матчер                                      | Когда срабатывает            | `action.payload`         |
| ------------------------------------------- | ---------------------------- | ------------------------ |
| `blogApi.endpoints.X.matchPending`          | запрос ушёл                  | —                        |
| `blogApi.endpoints.X.matchFulfilled`        | пришёл успешный ответ        | данные ответа            |
| `blogApi.endpoints.X.matchRejected`         | ошибка                       | ошибка сервера           |

Подписываемся на них в `extraReducers` — это reducers для **чужих** экшенов, которые slice не создавал сам:

```ts
extraReducers: (builder) => {
  builder.addMatcher(blogApi.endpoints.blogPostsMyPostsList.matchFulfilled, (state, action) => {
    // action.payload — ответ сервера: { count, next, previous, results }
  });
},
```

### Решение для самопроверки

Сначала попробуйте сами, потом сверяйтесь.

`src/store/myPostsSlice.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';
import { blogApi, type PostRead } from './api/blogApi.generated';
import type { RootState } from './store';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

interface MyPostsState {
  items: PostRead[];
  count: number;
  status: Status;
  error: string | null;
}

const initialState: MyPostsState = {
  items: [],
  count: 0,
  status: 'idle',
  error: null,
};

const { matchPending, matchFulfilled, matchRejected } = blogApi.endpoints.blogPostsMyPostsList;

export const myPostsSlice = createSlice({
  name: 'myPosts',
  initialState,
  reducers: {
    // после выхода — к начальному состоянию
    clearMyPosts: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(matchPending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addMatcher(matchFulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.results ?? [];
        state.count = action.payload.count ?? 0;
      })
      .addMatcher(matchRejected, (state, action) => {
        // запрос отменили (ушли со страницы) — это не ошибка
        if (action.meta.condition) return;
        state.status = 'failed';
        state.error = 'Не удалось загрузить посты';
      });
  },
});

export const { clearMyPosts } = myPostsSlice.actions;

export const selectMyPosts = (state: RootState) => state.myPosts.items;
export const selectMyPostsCount = (state: RootState) => state.myPosts.count;
export const selectMyPostsStatus = (state: RootState) => state.myPosts.status;
export const selectMyPostsError = (state: RootState) => state.myPosts.error;

export default myPostsSlice.reducer;
```

`src/store/store.ts`

```ts
import myPostsReducer from './myPostsSlice';

reducer: {
  // ...
  user: userReducer,
  myPosts: myPostsReducer,
  [baseApi.reducerPath]: baseApi.reducer,
},
```

Карточка поста — на компонентах MUI:

`src/pages/MyPostsPage/MyPostCard.tsx`

```tsx
import { Link } from 'react-router';
import { Card, CardActionArea, CardContent, CardMedia, Chip, Typography } from '@mui/material';
import type { PostRead } from '../../store/api/blogApi.generated';
import { PATHS } from '../../paths';

interface MyPostCardProps {
  post: PostRead;
}

export const MyPostCard = ({ post }: MyPostCardProps) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardActionArea component={Link} to={PATHS.post(String(post.id))} sx={{ height: '100%' }}>
      {post.image && <CardMedia component="img" height="160" image={post.image} alt={post.title} />}
      <CardContent sx={{ display: 'grid', gap: 1 }}>
        <Chip label={`Урок ${post.lesson_num}`} size="small" sx={{ justifySelf: 'start' }} />
        <Typography variant="h6">{post.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {post.description}
        </Typography>
        {post.date && (
          <Typography variant="caption" color="text.secondary">
            {new Date(post.date).toLocaleDateString('ru-RU')}
          </Typography>
        )}
      </CardContent>
    </CardActionArea>
  </Card>
);
```

`src/pages/MyPostsPage/index.tsx`

```tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Alert, Box, Button, Grid, Pagination, Skeleton, Typography } from '@mui/material';
import { useBlogPostsMyPostsListQuery } from '../../store/api/blogApi.generated';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { useAuth } from '../../context/AuthContext';
import {
  clearMyPosts,
  selectMyPosts,
  selectMyPostsCount,
  selectMyPostsError,
  selectMyPostsStatus,
} from '../../store/myPostsSlice';
import { MyPostCard } from './MyPostCard';
import { PATHS } from '../../paths';

const LIMIT = 6;

export const MyPostsPage = () => {
  const [page, setPage] = useState(1);
  const { isAuth } = useAuth();
  const dispatch = useAppDispatch();

  // 1. Запрашиваем. Результат хука не используем — его поймает myPostsSlice
  useBlogPostsMyPostsListQuery(
    { limit: LIMIT, offset: (page - 1) * LIMIT },
    // всегда идём на сервер: иначе из кэша fulfilled не придёт и slice не обновится
    { refetchOnMountOrArgChange: true },
  );

  // 2. Рендерим из Redux
  const posts = useAppSelector(selectMyPosts);
  const count = useAppSelector(selectMyPostsCount);
  const status = useAppSelector(selectMyPostsStatus);
  const error = useAppSelector(selectMyPostsError);

  // вышли из аккаунта — чужие посты в Redux не оставляем
  useEffect(() => {
    if (!isAuth) dispatch(clearMyPosts());
  }, [isAuth, dispatch]);

  const pagesCount = Math.ceil(count / LIMIT);
  const isFirstLoad = status === 'idle' || (status === 'loading' && posts.length === 0);

  return (
    <Box sx={{ display: 'grid', gap: 3, py: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Typography variant="h4">Мои посты</Typography>
        {count > 0 && <Typography color="text.secondary">Всего: {count}</Typography>}
      </Box>

      {status === 'failed' && <Alert severity="error">{error}</Alert>}

      {isFirstLoad && (
        <Grid container spacing={2}>
          {Array.from({ length: LIMIT }, (_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <Skeleton variant="rounded" height={280} />
            </Grid>
          ))}
        </Grid>
      )}

      {status === 'succeeded' && posts.length === 0 && (
        <Box sx={{ display: 'grid', gap: 2, justifyItems: 'start' }}>
          <Typography>У вас пока нет постов.</Typography>
          <Button component={Link} to={PATHS.posts()} variant="outlined">
            Смотреть все посты
          </Button>
        </Box>
      )}

      {posts.length > 0 && (
        // пока грузится следующая страница, старые карточки полупрозрачные
        <Grid container spacing={2} sx={{ opacity: status === 'loading' ? 0.5 : 1 }}>
          {posts.map((post) => (
            <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <MyPostCard post={post} />
            </Grid>
          ))}
        </Grid>
      )}

      {pagesCount > 1 && (
        <Pagination
          count={pagesCount}
          page={page}
          onChange={(_, value) => setPage(value)}
          sx={{ justifySelf: 'center' }}
        />
      )}
    </Box>
  );
};
```

`src/App.tsx`

```tsx
import { MyPostsPage } from './pages/MyPostsPage';

<Route element={<ProtectedRoute isAllowed={isAuth} />}>
  {/* ... */}
  <Route path={PATHS.profile()} element={<ProfilePage />} />
  <Route path={PATHS.myPosts()} element={<MyPostsPage />} />
</Route>
```

Что здесь важно:

1. **Хук только запускает запрос.** Мы не берём из него `data`: ответ ловит `matchFulfilled` в slice, а страница читает Redux селекторами. Так и требует задание.
2. **`action.meta.condition`** — RTK Query отменил запрос сам, потому что такой уже есть в кэше или он не нужен. Это не ошибка, статус не трогаем.
3. **`refetchOnMountOrArgChange: true` обязателен.** Без него: открыли страницу 2, вернулись на 1 — она ещё в кэше, RTK Query на сервер не идёт и `fulfilled` **не диспатчит**. Slice так и держит посты страницы 2. С этой настройкой каждый заход и каждая смена страницы — новый запрос и новый `fulfilled`.
4. **`Grid size={{ xs: 12, sm: 6, md: 4 }}`** — на телефоне одна колонка, на планшете две, на компьютере три.
5. **`clearMyPosts` после выхода.** `resetApiState()` чистит только кэш RTK Query, а наш slice — обычный, его чистим сами. Можно сделать это и в `UserMenu` в `handleLogout`.
6. **Рефреш работает сам.** Запрос идёт через `baseQueryWithReauth`: на `401` токен обновится, и запрос повторится (9.5).

### Вариант через createAsyncThunk

Если хочется запрос внутри Redux, без хука на странице, — `createAsyncThunk`. Чтобы не потерять обновление токена, thunk вызывает эндпоинт RTK Query через `initiate`, а не `fetch` напрямую:

`src/store/myPostsSlice.ts`

```ts
import { createAsyncThunk } from '@reduxjs/toolkit';

// thunk — функция, которую можно dispatch-ить; внутри любой async-код
export const fetchMyPosts = createAsyncThunk(
  'myPosts/fetch',
  async (params: { limit: number; offset: number }, { dispatch, rejectWithValue }) => {
    // subscribe: false — данные нужны один раз, в кэше их не держим
    const request = dispatch(
      blogApi.endpoints.blogPostsMyPostsList.initiate(params, { subscribe: false, forceRefetch: true }),
    );
    try {
      return await request.unwrap(); // через baseQueryWithReauth → refresh сработает
    } catch {
      return rejectWithValue('Не удалось загрузить посты');
    }
  },
);

// в extraReducers вместо матчеров:
builder
  .addCase(fetchMyPosts.pending, (state) => { state.status = 'loading'; })
  .addCase(fetchMyPosts.fulfilled, (state, action) => {
    state.status = 'succeeded';
    state.items = action.payload.results ?? [];
    state.count = action.payload.count ?? 0;
  })
  .addCase(fetchMyPosts.rejected, (state, action) => {
    state.status = 'failed';
    state.error = action.payload as string;
  });
```

На странице: `useEffect(() => { dispatch(fetchMyPosts({ limit: LIMIT, offset })) }, [dispatch, offset])`. Оба варианта засчитываются — главное, что посты лежат в slice и рендерятся из него.

---

## 9.8. Итоговая структура

```
package.json                        # + async-mutex
src/
├── shared/
│   ├── jwt.ts                      # decodeJwt, isTokenExpired (8.6)
│   ├── tokens.ts                   # save(access, refresh?) / clear (8.6)
│   └── serverErrors.ts             # getServerErrors, getFieldError — ошибки 400 по полям
├── hooks/
│   └── useCurrentUser.ts           # useAuthUsersMeRetrieveQuery со skip: !isAuth
├── store/
│   ├── api/baseApi.ts              # 401 → refresh под mutex → повтор; tagTypes: blog, auth
│   ├── myPostsSlice.ts             # домашка: items, count, status, error
│   └── store.ts                    # + myPosts
├── components/
│   ├── ResendActivationDialog/     # Dialog: письмо активации ещё раз
│   └── Header/
│       ├── IsAuthToggle.tsx        # гость — «Войти», вошёл — UserMenu
│       └── UserMenu.tsx            # Avatar + Menu: кабинет, мои посты, выйти
└── pages/
    ├── ActivatePage/               # успех → /login со state.activated
    ├── LoginPage/                  # «Аккаунт активирован», подсказка и диалог при 401
    ├── ProfilePage/
    │   ├── index.tsx               # Tabs: Профиль / Безопасность
    │   ├── ProfileInfo.tsx         # PATCH /auth/users/me/ — смена имени
    │   └── ChangePasswordForm.tsx  # Formik, POST /auth/users/set_password/
    └── MyPostsPage/                # домашка: Grid карточек из Redux + Pagination
```

---

## 9.9. Частые ошибки

- **Ждём от сервера «аккаунт не активирован»** — на вход неактивный аккаунт получает тот же `401`, что и неверный пароль. Текст ошибки называет обе причины, рядом — «Не пришло письмо?».
- **Пишем «Письмо отправлено на этот email»** — сервер может ответить `204` и на несуществующий email. Пишем «если такой аккаунт есть».
- **Не вызываем `reset()` у mutation** — при повторном открытии диалога или формы висит старый `isSuccess` или ошибка.
- **Запрашиваем `/auth/users/me/` без `skip`** — гость получает `401`, а `baseApi` пытается обновить несуществующий токен.
- **Ждём, что `resetApiState()` очистит свои slices** — он чистит только кэш RTK Query. `myPosts` чистим сами.
- **Заводим slice для пользователя** — ответ `/me/` уже в Redux, в кэше RTK Query. Второй экземпляр тех же данных придётся синхронизировать руками: после `PATCH`, после выхода.
- **`useState(user.username)` до загрузки пользователя** — начальное значение запомнится пустым. Рендерим форму, когда `user` уже есть, и даём `key={user.id}`.
- **`setStatus` перед `resetForm()`** — `resetForm` сотрёт сообщение. Передаём его сразу: `resetForm({ status })`.
- **Ловим неверный текущий пароль как `401`** — это `400` по полю `current_password`, токен ни при чём.
- **`MenuItem` с `onClick={() => navigate(...)}`** вместо `component={Link}` — пропадает Ctrl+клик и «открыть в новой вкладке».
- **Каждый запрос обновляет токен сам** — три `401` дают три `refresh/`, а при ротации refresh второй из них разлогинит пользователя. Обновляет один, остальные ждут mutex.
- **`release()` не в `finally`** — если запрос обновления упал с исключением, замок не отпустят, и все запросы приложения повиснут навсегда.
- **Нет `waitForUnlock()` в начале** — запрос, стартовавший во время обновления, уходит со старым токеном и получает лишний `401`.
- **Refresh через `baseQueryWithReauth`** — запрос обновления сам пытается обновляться. Отправляем его через `rawBaseQuery`.
- **Повторяем запрос в цикле** — повтор строго один раз, второй `401` возвращаем как есть.
- **`new Mutex()` внутри функции** — у каждого запроса будет свой замок, и он ничего не защитит. Замок один, на уровне модуля.
- **Не добавили `'auth'` в `tagTypes`** — сгенерированные эндпоинты `/me/` используют этот тег: TypeScript ругается, а после `PATCH /me/` шапка показывает старое имя.
- **Берём посты из `data` хука в домашке** — задание просит рендерить из Redux: `useAppSelector(selectMyPosts)`.
- **Slice из матчеров без `refetchOnMountOrArgChange`** — данные из кэша не дают `fulfilled`, и при возврате на прошлую страницу в slice остаются посты другой страницы.
- **`matchRejected` без проверки `meta.condition`** — отменённый RTK Query запрос превращается в «Не удалось загрузить посты».
- **`/my-posts` вне `ProtectedRoute`** — гость видит пустую страницу и `401` в консоли вместо перехода на вход.

---

# Глава 10. Создание поста: загрузка файлов, валидация, Formik

## 10.1. Что делаем в уроке

До сих пор мы только читали посты. Теперь пользователь создаёт свой: заполняет форму, выбирает картинку, видит её до отправки, может заменить или повернуть, и только потом публикует.

```none
/posts/new     форма: тема, номер урока, описание, текст, картинка
      ↓
validate()     проверки в браузере — ошибки под полями, запрос не уходит
      ↓
FormData       поля + файл → multipart/form-data
      ↓
POST /blog/posts/  ───→  400 { title: ['...'] }  → ошибки сервера под полями
                   ───→  успех                    → страница нового поста
```

Эндпоинт: [`POST /blog/posts/`](https://studapi.teachmeskills.by/api/schema/swagger-ui/#/blog/blog_posts_create). Работает только с токеном. Тело — `multipart/form-data`, все поля обязательные:

| Поле          | Тип          | Ограничение сервера (схема `CreatePostRequest`) |
| ------------- | ------------ | ----------------------------------------------- |
| `title`       | строка       | не длиннее 250 символов                         |
| `lesson_num`  | целое число  | —                                               |
| `description` | строка       | не короче 50 символов                           |
| `text`        | строка       | не короче 200 символов                          |
| `image`       | файл         | обязательно, должна быть картинка               |

> Ограничения смотрим в Swagger: внизу страницы раскрываем **Schemas → CreatePostRequest**. Там `maxLength`, `minLength` и `required` — ровно то, что сервер проверит. Наша клиентская валидация повторяет эти правила.

План:

1. Разобраться, как файл уезжает на сервер.
2. Самостоятельный компонент `ImageUpload` на библиотеке `react-images-uploading`: превью, замена, поворот, удаление, проверки.
3. Страница «Новый пост» на Formik: проверки в браузере, отправка `FormData`, ошибки сервера под полями.
4. Маршрут и пункт меню.

---

## 10.2. Как файл попадает на сервер

В главе 7 мы уже отправляли `FormData`. Вспомним, почему не JSON:

- JSON — это текст. Файл в нём можно передать только строкой base64: он станет на треть больше, и сервер должен уметь его разбирать. Наш сервер не умеет.
- `multipart/form-data` — формат, в котором браузер отправляет обычную HTML-форму с `<input type="file">`. Тело делится на части: каждая — одно поле, файл едет как есть, в байтах.

```none
POST /blog/posts/
Content-Type: multipart/form-data; boundary=----WebKitFormBoundaryAbc

------WebKitFormBoundaryAbc
Content-Disposition: form-data; name="title"

Formik и загрузка файлов
------WebKitFormBoundaryAbc
Content-Disposition: form-data; name="image"; filename="cover.jpg"
Content-Type: image/jpeg

<байты картинки>
------WebKitFormBoundaryAbc--
```

`boundary` — разделитель частей. Его придумывает браузер, поэтому `Content-Type` для `FormData` **руками не ставим** (7.1).

Что за объекты участвуют:

| Объект         | Что это                                                                     |
| -------------- | --------------------------------------------------------------------------- |
| `File`         | файл, который выбрал пользователь: `name`, `size` (байты), `type` (`image/png`) |
| `Blob`         | «кусок байтов» без имени. `File` — это `Blob` с именем. В Swagger поле `image` описано как `Blob` |
| `FormData`     | тело запроса: `formData.append('image', file)`. Числа и строки превращаются в строки |
| `dataURL`      | файл, записанный строкой `data:image/png;base64,...` — годится для `<img src>` |
| `URL.createObjectURL(file)` | короткая временная ссылка `blob:http://localhost...` на файл в памяти. Её нужно освобождать `URL.revokeObjectURL` |

Эндпоинт для `FormData` у нас уже есть — рукописный `createPost` (6.10). Одна правка: генерированный тип `Post` описывает **тело запроса** и не содержит `id`. Ответ сервера — это `PostRead`. А `| null` — потому что Swagger обещает `204` (ответ без тела), и тогда `fetchBaseQuery` вернёт `null`:

`src/store/api/postsApi.ts`

```ts
import { baseApi } from './baseApi';
import type { PostRead } from './blogApi.generated';

// Только то, что генератор не умеет: отправка файла через FormData
export const postsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createPost: build.mutation<PostRead | null, FormData>({
      query: (formData) => ({ url: '/blog/posts/', method: 'POST', body: formData }),
      invalidatesTags: ['blog'],
    }),
  }),
});

export const { useCreatePostMutation } = postsApi;
```

> Проверить, что ушло на сервер: DevTools → Network → запрос `posts/` → вкладка **Payload**. Там видно каждое поле и `image: (binary)`.

---

## 10.3. Валидация: в браузере и на сервере

Проверять нужно в обоих местах, и у каждого своя роль:

| Где          | Зачем                                                           | Что проверяем                                   |
| ------------ | --------------------------------------------------------------- | ----------------------------------------------- |
| В браузере   | быстро и удобно: ошибка сразу под полем, запрос не уходит зря   | обязательность, длина, формат и размер файла, число |
| На сервере   | защита: браузерные проверки легко обойти (DevTools, Postman, curl) | всё то же самое + то, что знает только сервер |

Клиентская валидация — **для удобства**, серверная — **для надёжности**. Поэтому даже с идеальной проверкой в браузере ошибки сервера всё равно показываем: правила могли поменяться, файл мог оказаться битым, а у сервера может быть свой лимит размера запроса.

Ошибка `400` от сервера приходит в знакомом виде (8.7):

```json
{
  "text": ["Ensure this field has at least 200 characters."],
  "image": ["Upload a valid image. The file you uploaded was either not an image or a corrupted image."]
}
```

Для её разбора используем `getServerErrors` из `src/shared/serverErrors.ts` (9.4).

Что показываем пользователю:

| Ситуация                           | Где показываем                                          |
| ---------------------------------- | ------------------------------------------------------- |
| Ошибка `validate` (браузер)        | под полем, когда поле уже трогали (`touched`)           |
| `400` с ошибкой поля               | под тем же полем — `setErrors`                          |
| `400` с `non_field_errors` / `detail` | общий `Alert` над кнопкой — `setStatus`              |
| `413`, `500`, нет сети             | общий `Alert` с понятным текстом                        |
| Подсказка, когда ошибки нет        | `helperText`: счётчик символов, допустимые форматы     |

---

## 10.4. Библиотека react-images-uploading

Можно обойтись обычным `<input type="file">`, но тогда превью, перетаскивание, замену и проверку формата пишем сами. [react-images-uploading](https://github.com/vutoan266/react-images-uploading) делает это и при этом **ничего не рисует сама** — разметка полностью наша. Удобно с MUI.

*Терминал*

```bash
npm install react-images-uploading
```

Библиотека работает через **render prop**: вместо обычных `children` передаём функцию. Библиотека вызывает её и отдаёт всё нужное, а мы возвращаем разметку:

```tsx
<ImageUploading value={images} onChange={setImages}>
  {({ imageList, onImageUpload, dragProps }) => (
    <div>
      <button type="button" onClick={onImageUpload} {...dragProps}>Выбрать</button>
      {imageList.map((image, i) => <img key={i} src={image.dataURL} />)}
    </div>
  )}
</ImageUploading>
```

Внутри она держит скрытый `<input type="file">`, читает файл и отдаёт в `onChange` массив объектов `{ file, dataURL }`: `file` отправим на сервер, `dataURL` покажем в `<img>`.

Пропсы `ImageUploading`:

| Проп                       | Зачем                                                                      |
| -------------------------- | -------------------------------------------------------------------------- |
| `value`                    | массив картинок `{ file, dataURL }[]` — что показываем сейчас             |
| `onChange(list)`           | новый массив после выбора, замены или удаления                             |
| `multiple`                 | несколько картинок. Нам нужна одна — не включаем                           |
| `acceptType`               | разрешённые **расширения**: `['jpg', 'png']` (проверяется по имени файла)  |
| `maxFileSize`              | максимальный размер **в байтах**: `5 * 1024 * 1024` — 5 МБ                 |
| `resolutionType` + `resolutionWidth` + `resolutionHeight` | проверка размеров в пикселях: `'more'` — не меньше, `'less'` — не больше, `'absolute'` — ровно, `'ratio'` — пропорции |
| `onError(errors)`          | вызывается, когда файл не прошёл проверку                                  |

Что получает функция-children:

| Значение                  | Зачем                                                         |
| ------------------------- | ------------------------------------------------------------- |
| `imageList`               | то же, что `value`                                            |
| `onImageUpload()`         | открыть окно выбора файла                                     |
| `onImageUpdate(index)`    | выбрать файл **вместо** картинки с этим индексом — «Заменить» |
| `onImageRemove(index)`    | удалить картинку                                              |
| `isDragging`              | файл тащат над зоной — подсветим её                           |
| `dragProps`               | обработчики drag & drop — раскладываем на элемент-зону        |
| `errors`                  | флаги проверок: `{ acceptType, maxFileSize, resolution, maxNumber }` |

Если файл не прошёл проверку, `onChange` **не вызывается**: в форму плохой файл не попадёт, а в `errors` появится флаг.

---

## 10.5. Компонент ImageUpload

Требования к компоненту:

- **самостоятельный** — ничего не знает о Formik, постах и сервере. Его можно поставить в форму редактирования поста, аватара, чего угодно;
- превью до отправки;
- редактирование до отправки: заменить и повернуть;
- проверки формата, размера и разрешения;
- показывает ошибку, которую передали снаружи (Formik или сервер).

Поэтому интерфейс у него как у обычного поля ввода — `value` + `onChange`, только значение не строка, а `File | null`:

```tsx
<ImageUpload value={file} onChange={setFile} error="Добавьте картинку" />
```

### Поворот картинки: canvas

Библиотека умеет заменить картинку, но не изменить её. Поворот сделаем сами через `<canvas>`: рисуем картинку повёрнутой и сохраняем результат в новый `File`. На сервер уедет уже повёрнутая картинка.

`src/shared/rotateImage.ts`

```ts
import type { ImageType } from 'react-images-uploading';

// Поворачивает картинку на 90° по часовой стрелке.
// Возвращает новый File (его отправим на сервер) и dataURL (его покажем в превью).
export const rotateImage = (file: File): Promise<ImageType> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file); // временная ссылка на файл в памяти
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(url); // картинка загружена — ссылка больше не нужна

      // после поворота ширина и высота меняются местами
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalHeight;
      canvas.height = img.naturalWidth;

      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Canvas не поддерживается'));

      // переносим начало координат в центр, поворачиваем, рисуем картинку вокруг центра
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

      // сохраняем в том же формате и с тем же именем
      canvas.toBlob(
        (blob) => {
          if (!blob) return reject(new Error('Не удалось сохранить картинку'));
          resolve({
            file: new File([blob], file.name, { type: file.type }),
            dataURL: canvas.toDataURL(file.type),
          });
        },
        file.type,
        0.92, // качество для jpeg/webp
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Не удалось прочитать картинку'));
    };

    img.src = url;
  });
```

| Что                              | Зачем                                                                 |
| -------------------------------- | --------------------------------------------------------------------- |
| `new Image()` + `img.src = url`  | загружаем файл как картинку, чтобы узнать размеры и нарисовать        |
| `canvas.width = img.naturalHeight` | после поворота на 90° ширина и высота меняются местами              |
| `translate` → `rotate` → `drawImage` | поворачиваем вокруг центра, а не вокруг левого верхнего угла      |
| `canvas.toBlob(cb, type, quality)` | содержимое canvas → `Blob`. Асинхронно, поэтому оборачиваем в `Promise` |
| `new File([blob], name, { type })` | `Blob` → `File` с прежним именем: сервер увидит `cover.jpg`, а не безымянный файл |
| `canvas.toDataURL(type)`         | та же картинка строкой — для превью                                   |

Так же через canvas делаются обрезка (`drawImage` с координатами области) и уменьшение (canvas меньшего размера). Для полноценного кадрирования мышкой есть готовые библиотеки, например `react-easy-crop`.

### Сам компонент

`src/components/ImageUpload/ImageUpload.tsx`

```tsx
import { useState } from 'react';
import ImageUploading, { type ErrorsType, type ImageType } from 'react-images-uploading';
import { Box, Button, FormHelperText, Stack, Typography } from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import RotateRightIcon from '@mui/icons-material/RotateRight';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import DeleteIcon from '@mui/icons-material/Delete';
import { rotateImage } from '../../shared/rotateImage';

const MB = 1024 * 1024;

interface ImageUploadProps {
  value: File | null;                       // выбранный файл — хранит родитель (форма)
  onChange: (file: File | null) => void;    // новый файл или null, если удалили
  error?: string;                           // ошибка снаружи: валидация формы или сервер
  helperText?: string;                      // подсказка, когда ошибки нет
  maxFileSize?: number;                     // в байтах
  acceptType?: string[];                    // расширения без точки
  minWidth?: number;                        // минимальный размер картинки, px
  minHeight?: number;
  disabled?: boolean;
}

export const ImageUpload = ({
  value,
  onChange,
  error,
  helperText,
  maxFileSize = 5 * MB,
  acceptType = ['jpg', 'jpeg', 'png', 'webp'],
  minWidth,
  minHeight,
  disabled,
}: ImageUploadProps) => {
  // файл + его dataURL для превью. dataURL готовит библиотека, нам остаётся сохранить
  const [image, setImage] = useState<ImageType | null>(null);
  const [isRotating, setIsRotating] = useState(false);
  const [rotateError, setRotateError] = useState<string | null>(null);

  // превью показываем, только если это тот же файл, что в форме.
  // Форма сбросила value (resetForm) — превью исчезнет само
  const imageList = value && image?.file === value ? [image] : [];

  const handleChange = (list: ImageType[]) => {
    const next = list[0] ?? null; // multiple не включаем — картинка одна
    setImage(next);
    setRotateError(null);
    onChange(next?.file ?? null);
  };

  const handleRotate = async () => {
    if (!value) return;
    setIsRotating(true);
    try {
      const rotated = await rotateImage(value);
      setImage(rotated);
      onChange(rotated.file ?? null);
    } catch (e) {
      setRotateError(e instanceof Error ? e.message : 'Не удалось повернуть картинку');
    } finally {
      setIsRotating(false);
    }
  };

  // ошибки библиотеки — объект флагов, переводим в текст
  const getUploadError = (errors: ErrorsType) => {
    if (errors?.acceptType) return `Формат не подходит. Можно: ${acceptType.join(', ')}`;
    if (errors?.maxFileSize) return `Файл больше ${maxFileSize / MB} МБ`;
    if (errors?.resolution) return `Картинка меньше ${minWidth}×${minHeight} px`;
    return null;
  };

  return (
    <ImageUploading
      value={imageList}
      onChange={handleChange}
      acceptType={acceptType}
      maxFileSize={maxFileSize}
      // resolution* проверяются, только если заданы оба размера
      resolutionType="more"
      resolutionWidth={minWidth}
      resolutionHeight={minHeight}
    >
      {({ imageList, onImageUpload, onImageUpdate, onImageRemove, isDragging, dragProps, errors }) => {
        const message = getUploadError(errors) ?? rotateError ?? error;
        const preview = imageList[0];

        return (
          <Box sx={{ display: 'grid', gap: 1 }}>
            {preview ? (
              // есть картинка: превью + действия
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Box
                  {...dragProps} // можно перетащить другой файл прямо на превью
                  sx={{
                    border: 1,
                    borderColor: isDragging ? 'primary.main' : 'divider',
                    borderRadius: 1,
                    p: 1,
                    textAlign: 'center',
                  }}
                >
                  <Box
                    component="img"
                    src={preview.dataURL}
                    alt="Превью"
                    sx={{ maxWidth: '100%', maxHeight: 320, objectFit: 'contain', display: 'block', mx: 'auto' }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {preview.file?.name} · {((preview.file?.size ?? 0) / MB).toFixed(2)} МБ
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                  <Button size="small" startIcon={<SwapHorizIcon />} onClick={() => onImageUpdate(0)} disabled={disabled}>
                    Заменить
                  </Button>
                  <Button size="small" startIcon={<RotateRightIcon />} onClick={handleRotate} disabled={disabled || isRotating}>
                    Повернуть
                  </Button>
                  <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => onImageRemove(0)} disabled={disabled}>
                    Удалить
                  </Button>
                </Stack>
              </Box>
            ) : (
              // картинки нет: зона «нажмите или перетащите»
              <Box
                component="button"
                type="button" // иначе клик отправит форму
                onClick={onImageUpload}
                disabled={disabled}
                {...dragProps}
                sx={{
                  display: 'grid',
                  justifyItems: 'center',
                  gap: 1,
                  p: 4,
                  width: '100%',
                  border: 2,
                  borderStyle: 'dashed',
                  borderColor: message ? 'error.main' : isDragging ? 'primary.main' : 'divider',
                  borderRadius: 1,
                  bgcolor: isDragging ? 'action.hover' : 'transparent',
                  color: 'text.secondary',
                  font: 'inherit',
                  cursor: 'pointer',
                }}
              >
                <AddPhotoAlternateIcon fontSize="large" />
                <Typography>{isDragging ? 'Отпустите файл' : 'Нажмите или перетащите картинку'}</Typography>
                <Typography variant="caption">
                  {acceptType.join(', ')} · до {maxFileSize / MB} МБ
                </Typography>
              </Box>
            )}

            <FormHelperText error={Boolean(message)}>{message ?? helperText}</FormHelperText>
          </Box>
        );
      }}
    </ImageUploading>
  );
};
```

Что здесь важно:

1. **Файл хранит форма, превью — компонент.** Наружу отдаём только `File` — Formik и серверу нужен он. А `dataURL`, который библиотека уже прочитала, держим внутри в `image`, чтобы не читать файл второй раз.
2. **`image?.file === value`** — превью показываем, только если в форме тот же самый файл. Форма сделала `resetForm()` и `value` стал `null` — превью пропадает само, без `useEffect`.
3. **Ошибки из трёх мест — одна строка.** Сначала ошибка библиотеки (файл не принят), потом ошибка поворота, потом ошибка снаружи (`validate` или сервер). Нет ошибок — показываем подсказку `helperText`.
4. **`type="button"`** у зоны выбора. Внутри `<form>` кнопка без `type` — это `submit`: клик по зоне отправил бы форму.
5. **`multiple` не включаем.** Тогда новый файл заменяет старый, даже если перетащить его на превью.
6. **`resolutionType="more"`** — картинка не меньше `minWidth × minHeight`. Если размеры не передали, проверка не работает: библиотека пропускает её, когда `resolutionWidth` пустой.
7. **Значения по умолчанию** (`5 МБ`, `jpg/jpeg/png/webp`) — компонент работает без настроек, но любую можно поменять пропсом.

---

## 10.6. Страница «Новый пост»

### Значения и проверки

Formik знаком по регистрации (8.7). Новое — поле с файлом: в `initialValues` кладём `image: null`, в `validate` проверяем, что файл выбран. Формат и размер файла уже проверил `ImageUpload`: плохой файл в форму просто не попадёт.

```ts
interface AddPostFormValues {
  title: string;
  lessonNum: string; // в поле — строка, серверу отдадим число
  description: string;
  text: string;
  image: File | null;
}
```

> Почему `File | null`, а не `File | undefined` или просто `File`? Formik строит тип ошибок по типу значения: для объекта (`File`) ошибка была бы объектом, и `errors.image = 'Добавьте картинку'` не прошло бы проверку TypeScript. С `| null` ошибка — обычная строка.

### Отправка

```none
«Опубликовать» → validate → ошибок нет → onSubmit
        ↓
toFormData(values) → createPost(formData).unwrap()
        ↓ успех                          ↓ ошибка
navigate на страницу поста        getServerErrors(error)
                                        ↓ 400                    ↓ другое (413, 500, сеть)
                                  setErrors({...}) под полями     setStatus('...') — Alert
```

`src/pages/AddPostPage/index.tsx`

```tsx
import { useNavigate } from 'react-router';
import { useFormik, type FormikErrors } from 'formik';
import { Alert, Box, Button, LinearProgress, TextField, Typography } from '@mui/material';
import { useCreatePostMutation } from '../../store/api/postsApi';
import { ImageUpload } from '../../components/ImageUpload/ImageUpload';
import { getServerErrors } from '../../shared/serverErrors';
import { PATHS } from '../../paths';

interface AddPostFormValues {
  title: string;
  lessonNum: string; // в поле — строка, серверу отдадим число
  description: string;
  text: string;
  image: File | null;
}

// ограничения из Swagger: CreatePostRequest
const TITLE_MAX = 250;
const DESCRIPTION_MIN = 50;
const TEXT_MIN = 200;

const initialValues: AddPostFormValues = {
  title: '',
  lessonNum: '',
  description: '',
  text: '',
  image: null,
};

const validate = (values: AddPostFormValues) => {
  const errors: FormikErrors<AddPostFormValues> = {};
  const title = values.title.trim();
  const lessonNum = Number(values.lessonNum);

  if (!title) errors.title = 'Введите тему';
  else if (title.length > TITLE_MAX) errors.title = `Не длиннее ${TITLE_MAX} символов`;

  if (!values.lessonNum) errors.lessonNum = 'Введите номер урока';
  else if (!Number.isInteger(lessonNum) || lessonNum < 1) errors.lessonNum = 'Целое число больше 0';

  if (values.description.trim().length < DESCRIPTION_MIN)
    errors.description = `Не короче ${DESCRIPTION_MIN} символов`;

  if (values.text.trim().length < TEXT_MIN) errors.text = `Не короче ${TEXT_MIN} символов`;

  if (!values.image) errors.image = 'Добавьте картинку';

  return errors;
};

// Formik-значения → тело multipart/form-data
const toFormData = (values: AddPostFormValues) => {
  const formData = new FormData();
  formData.append('title', values.title.trim());
  formData.append('lesson_num', values.lessonNum);
  formData.append('description', values.description.trim());
  formData.append('text', values.text.trim());
  formData.append('image', values.image!); // validate уже проверил, что файл есть
  return formData;
};

export const AddPostPage = () => {
  const navigate = useNavigate();
  const [createPost] = useCreatePostMutation();

  const formik = useFormik<AddPostFormValues>({
    initialValues,
    validate,
    onSubmit: async (values, { setErrors, setStatus }) => {
      setStatus(undefined);
      try {
        const post = await createPost(toFormData(values)).unwrap();
        // сервер может ответить без тела — тогда ведём в «Мои посты»
        navigate(post?.id ? PATHS.post(String(post.id)) : PATHS.myPosts());
      } catch (error) {
        const serverErrors = getServerErrors(error);

        if (!serverErrors) {
          const { status } = error as { status?: number | string };
          setStatus(
            status === 413
              ? 'Картинка слишком большая для сервера. Выберите файл поменьше.'
              : 'Не удалось опубликовать пост. Попробуйте позже.',
          );
          return;
        }

        // имена полей сервера → наши
        setErrors({
          title: serverErrors.title?.join(' '),
          lessonNum: serverErrors.lesson_num?.join(' '),
          description: serverErrors.description?.join(' '),
          text: serverErrors.text?.join(' '),
          image: serverErrors.image?.join(' '),
        });
        setStatus(serverErrors.non_field_errors?.join(' ') ?? serverErrors.detail);
      }
    },
  });

  const errorText = (field: keyof AddPostFormValues) =>
    formik.touched[field] ? formik.errors[field] : undefined;

  // счётчик в подсказке: видно, сколько ещё набрать
  const counter = (field: 'description' | 'text', min: number) =>
    `${formik.values[field].trim().length} / ${min}+`;

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      noValidate
      sx={{ display: 'grid', gap: 2, maxWidth: 640, py: 2, mx: 'auto' }}
    >
      <Typography variant="h4">Новый пост</Typography>

      <TextField
        label="Тема"
        {...formik.getFieldProps('title')}
        required
        error={Boolean(errorText('title'))}
        helperText={errorText('title') ?? `${formik.values.title.length} / ${TITLE_MAX}`}
      />
      <TextField
        label="Номер урока"
        type="number"
        {...formik.getFieldProps('lessonNum')}
        required
        error={Boolean(errorText('lessonNum'))}
        helperText={errorText('lessonNum')}
        slotProps={{ htmlInput: { min: 1, step: 1 } }}
        sx={{ maxWidth: 200 }}
      />
      <TextField
        label="Краткое описание"
        {...formik.getFieldProps('description')}
        required
        multiline
        minRows={2}
        error={Boolean(errorText('description'))}
        helperText={errorText('description') ?? counter('description', DESCRIPTION_MIN)}
      />
      <TextField
        label="Текст поста"
        {...formik.getFieldProps('text')}
        required
        multiline
        minRows={6}
        error={Boolean(errorText('text'))}
        helperText={errorText('text') ?? counter('text', TEXT_MIN)}
      />

      <ImageUpload
        value={formik.values.image}
        onChange={(file) => {
          formik.setFieldTouched('image', true, false);
          formik.setFieldValue('image', file);
        }}
        error={errorText('image')}
        helperText="Обязательно. Обложка поста"
        minWidth={300}
        minHeight={200}
        disabled={formik.isSubmitting}
      />

      {formik.status && <Alert severity="error">{formik.status}</Alert>}
      {formik.isSubmitting && <LinearProgress />}

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button type="submit" variant="contained" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? 'Публикуем…' : 'Опубликовать'}
        </Button>
        <Button onClick={() => formik.resetForm()} disabled={formik.isSubmitting}>
          Очистить
        </Button>
      </Box>
    </Box>
  );
};
```

Что здесь важно:

1. **`toFormData`** — единственное место, где наши имена полей превращаются в серверные: `lessonNum` → `lesson_num`. Обратное превращение — в `setErrors`.
2. **`values.image!`** — `!` говорит TypeScript «здесь точно не `null`». Это безопасно: `onSubmit` вызывается, только если `validate` не вернул ошибок, а он проверяет картинку.
3. **`.trim()`** и в проверках, и в отправке. Иначе 50 пробелов пройдут как описание.
4. **`setFieldTouched('image', true, false)`** — `ImageUpload` не вызывает `onBlur`, поэтому «трогаем» поле сами при выборе файла. Третий аргумент `false` — не запускать проверку дважды: её запустит `setFieldValue`.
5. **Ошибка сервера исчезает, когда поле правят.** Любое изменение снова запускает `validate`, и он заменяет все ошибки своими. Это и нужно: пользователь исправил поле — старое замечание сервера больше не актуально.
6. **Счётчик в `helperText`** — `120 / 200+` подсказывает, сколько ещё набрать, до того как появится ошибка.
7. **`disabled={formik.isSubmitting}`** у кнопок и `ImageUpload` — пока запрос идёт, второй раз не отправить и картинку не поменять.
8. **`413 Request Entity Too Large`** — запрос больше, чем разрешает веб-сервер перед бэкендом. Тело у такого ответа — HTML-страница, а не JSON с полями, поэтому это общая ошибка, а не ошибка поля `image`.
9. **`slotProps={{ htmlInput: { min: 1 } }}`** — атрибуты для настоящего `<input>` внутри `TextField` (в новых версиях MUI вместо `inputProps`).

### Маршрут и меню

`src/paths.ts`

```ts
export const PATHS = {
  // ...
  profile: () => '/profile',
  myPosts: () => '/my-posts',
  addPost: () => '/posts/new',
};
```

`src/App.tsx`

```tsx
import { AddPostPage } from './pages/AddPostPage';

<Route element={<ProtectedRoute isAllowed={isAuth} />}>
  <Route path={PATHS.posts()} element={<PostsPage />} />
  <Route path={PATHS.addPost()} element={<AddPostPage />} />
  <Route path={PATHS.post(':id')} element={<PostPage />} />
  {/* ... */}
</Route>
```

> `/posts/new` и `/posts/:id` не конфликтуют: React Router сначала выбирает маршрут **без** параметров, порядок строк не важен.

Пункт в меню пользователя (9.3):

`src/components/Header/UserMenu.tsx`

```tsx
import PostAddIcon from '@mui/icons-material/PostAdd';

// ...после «Мои посты»
<MenuItem component={Link} to={PATHS.addPost()} onClick={close}>
  <ListItemIcon><PostAddIcon fontSize="small" /></ListItemIcon>
  Новый пост
</MenuItem>
```

---

## 10.7. Проверяем

1. Гостем открываем `/posts/new` — переход на `/login` (`ProtectedRoute`). Входим — возвращаемся на форму.
2. Сразу жмём «Опубликовать». Ошибки под всеми полями и красная рамка у зоны картинки. В Network запроса **нет**.
3. Печатаем описание — счётчик `12 / 50+`. На 50 символах ошибка уходит.
4. Перетаскиваем `.gif` или `.pdf` — «Формат не подходит». Файл больше 5 МБ — «Файл больше 5 МБ». Картинку 100×100 — «Картинка меньше 300×200 px». В форму ничего не попало.
5. Выбираем нормальную картинку — превью, имя и размер файла. «Повернуть» — картинка повернулась, размер файла изменился. «Заменить» — открылось окно выбора, новая картинка встала на место старой. «Удалить» — снова зона выбора и ошибка «Добавьте картинку».
6. «Очистить» — поля пустые, превью пропало.
7. Заполняем всё правильно → «Опубликовать». Кнопка «Публикуем…», полоска загрузки. В Network `POST posts/`, во вкладке **Payload** — поля и `image: (binary)`, в **Headers** — `Content-Type: multipart/form-data; boundary=...`. После ответа — переход на страницу поста, картинка повёрнута так, как мы оставили.
8. Ошибка сервера: в `validate` временно закомментируем проверку `text` и отправим короткий текст. Сервер ответит `400`, и его текст появится под полем «Текст поста». Начинаем печатать — ошибка сервера сменяется нашей. Проверку возвращаем.
9. Открываем «Мои посты» — новый пост уже в списке: `createPost` сбросил тег `blog`.

---

## 10.8. Итоговая структура

```
package.json                        # + react-images-uploading
src/
├── shared/
│   ├── serverErrors.ts             # getServerErrors — ошибки 400 по полям (9.4)
│   └── rotateImage.ts              # поворот File на 90° через canvas
├── store/api/
│   └── postsApi.ts                 # createPost: FormData → PostRead | null
├── components/
│   ├── ImageUpload/
│   │   └── ImageUpload.tsx         # value: File | null, превью, заменить/повернуть/удалить, проверки
│   └── Header/
│       └── UserMenu.tsx            # + «Новый пост»
├── pages/
│   └── AddPostPage/
│       └── index.tsx               # Formik, validate, toFormData, ошибки сервера
├── paths.ts                        # + addPost: '/posts/new'
└── App.tsx                         # маршрут внутри ProtectedRoute
```

---

## 10.9. Частые ошибки

- **Отправляем пост как JSON** (`useBlogPostsCreateMutation` или `body: values`) — `File` превращается в `{}`, и сервер отвечает `400` с ошибкой поля `image`. Для файлов только `FormData`.
- **Ставим `Content-Type: multipart/form-data` руками** — пропадает `boundary`, сервер не может разделить тело на поля.
- **Кладём в `FormData` `dataURL` вместо `File`** — уезжает строка `data:image/...`, а не файл. На сервер — `image.file`, в `<img>` — `image.dataURL`.
- **Зона выбора — `<button>` без `type="button"`** — клик открывает окно выбора и тут же отправляет форму.
- **`maxFileSize={5}`** — размер в **байтах**: такой лимит не пропустит ни одну картинку. Пишем `5 * 1024 * 1024`.
- **`acceptType={['image/png']}`** — библиотека сравнивает с **расширением** имени файла: `['png']`.
- **`maxNumber={1}` для одной картинки** — когда картинка уже есть, перетаскивание новой даёт ошибку `maxNumber` (1 + 1 > 1). Для одной картинки достаточно не включать `multiple`.
- **`resolutionWidth` без `resolutionHeight`** — проверка размеров молча не работает, нужны оба.
- **Компонент загрузки знает про Formik** (`formik.setFieldValue` внутри) — его уже не переиспользовать. Наружу только `value` / `onChange` / `error`.
- **Тип `image: File` без `| null`** — Formik считает ошибку поля объектом, и TypeScript не даёт записать строку в `errors.image`.
- **Нет `setFieldTouched` для картинки** — ошибка «Добавьте картинку» не появляется после удаления файла, пока не нажмёшь «Опубликовать».
- **Не делаем `.trim()`** — описание из пробелов проходит клиентскую проверку и возвращается `400` с сервера.
- **Показываем только клиентские ошибки** — `400` от сервера молча проглатывается, пользователь не понимает, почему пост не создан.
- **Каждую ошибку сервера кладём в `setStatus`** — пользователь видит общий текст и ищет, какое поле не так. Ошибки полей — под полями, в `status` только общие.
- **Ждём `post.id` всегда** — по Swagger ответ может быть `204` без тела. Проверяем `post?.id` и иначе ведём в «Мои посты».
- **`URL.createObjectURL` без `revokeObjectURL`** — каждая ссылка держит файл в памяти до закрытия вкладки.

---

# Глава 11. Основы тестирования

## 11.1. Зачем нужны тесты

Мы поправили одну функцию — и сломалась страница, которую никто не открывал. Это **регрессия**: старое перестало работать из-за нового кода. Проверять всё руками после каждой правки долго, и что-то обязательно пропустишь.

**Тест** — код, который запускает наш код и проверяет результат. Что дают тесты:

- **Ловят регрессии.** Сломали — тест покраснел сразу, а не через неделю у пользователя.
- **Смелость менять код.** Рефакторинг без тестов — «вроде работает». С тестами — «работает, проверено».
- **Документация.** `it('гостя отправляет на /login')` объясняет поведение лучше комментария.
- **Лучше код.** Функцию, которую трудно протестировать, обычно и использовать неудобно.

> Тесты не доказывают, что ошибок нет. Они доказывают, что **проверенные сценарии** работают.

---

## 11.2. Уровни тестирования

| Уровень | Что проверяет | Пример в нашем проекте | Скорость |
|---|---|---|---|
| **Статический** | Опечатки и типы — без запуска | TypeScript, ESLint | мгновенно |
| **Модульный (unit)** | Одну функцию, хук, reducer отдельно | `buildQs`, `postsSlice` | миллисекунды |
| **Интеграционный** | Несколько частей вместе: компонент + store + роутер + запрос | `LoginPage` + Redux + RTK Query | ~секунда |
| **E2E (end-to-end)** | Всё приложение в настоящем браузере, как пользователь | «вошёл → открыл посты → создал пост» | секунды |

Чем выше уровень, тем тест **ближе к реальности**, но **медленнее и капризнее**. Поэтому:

- unit-тестов много — на логику (расчёты, преобразования, reducers);
- интеграционных — основная масса для React: «пользователь нажал — увидел»;
- E2E — несколько на главные сценарии (вход, оплата, создание поста).

> Ещё есть ручное тестирование, тесты производительности, скриншотные (visual) тесты. Для старта хватает трёх уровней выше.

---

## 11.3. Инструменты: что актуально сейчас

| Задача | Раньше / часто в старых проектах | Сейчас для проекта на Vite |
|---|---|---|
| Запуск тестов + проверки | **Jest**; **Mocha** (запуск) + **Chai** (проверки) | **Vitest** |
| Тесты React-компонентов | Enzyme (устарел) | **React Testing Library** + `user-event` |
| Подмена запросов к серверу | `jest.mock(fetch)` руками | **MSW** (Mock Service Worker) |
| E2E в браузере | **Cypress** | **Playwright** (или Cypress) |

**Почему Vitest, а не Jest.** API почти один в один (`describe`, `it`, `expect`, моки), но Vitest берёт настройки из `vite.config.ts`: TypeScript, JSX, алиасы, SCSS работают без Babel и отдельного конфига. Jest всё ещё встречается во многих проектах — знания переносятся напрямую: `vi.fn()` ↔ `jest.fn()`.

**Mocha + Chai** — исторически важная пара: Mocha запускает тесты, Chai даёт проверки (`expect(x).to.equal(1)`). Сейчас её выбирают редко, но синтаксис узнаваем:

```js
// Mocha + Chai
import { expect } from 'chai';

describe('sum', () => {
  it('складывает', () => {
    expect(sum(1, 2)).to.equal(3);
  });
});

// Jest / Vitest — то же самое
expect(sum(1, 2)).toBe(3);
```

**Cypress или Playwright.** Оба запускают настоящий браузер. Playwright сейчас популярнее в новых проектах: бесплатно гоняет тесты параллельно, в Chromium / Firefox / WebKit, быстрее в CI. Cypress удобнее для первого знакомства: наглядный интерфейс с «машиной времени» по шагам. Ниже — пример на обоих.

---

## 11.4. Устанавливаем

```bash
npm i -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom msw
```

| Пакет | Зачем |
|---|---|
| `vitest` | запускает тесты, даёт `describe` / `it` / `expect` / `vi` |
| `jsdom` | «браузер» внутри Node: `document`, `window`, `localStorage` |
| `@testing-library/react` | `render`, `screen`, `renderHook` |
| `@testing-library/user-event` | действия как у пользователя: клик, ввод текста |
| `@testing-library/jest-dom` | понятные проверки: `toBeInTheDocument()`, `toHaveTextContent()` |
| `msw` | перехватывает `fetch` и отдаёт заготовленный ответ |

Скрипт в `package.json`:

```json
"scripts": {
  "test": "vitest"
}
```

`npm test` — режим слежения: тесты перезапускаются при сохранении файла. `npx vitest run` — один прогон (так запускают в CI).

### Конфиг

`vite.config.ts`

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // «браузер» внутри Node
    setupFiles: ['./src/test/setup.ts'], // выполняется перед каждым файлом тестов
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
```

> `defineConfig` теперь импортируем из `vitest/config` — он знает про раздел `test`.

### Подготовка перед тестами

`src/test/setup.ts`

```ts
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';
import { server } from './server';

// MSW перехватывает fetch. Запрос без обработчика — ошибка: так не пропустим «живой» запрос
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));

afterEach(() => {
  cleanup(); // убираем отрисованное из document
  server.resetHandlers(); // убираем обработчики, добавленные внутри теста
  localStorage.clear(); // токены одного теста не должны попасть в другой
});

afterAll(() => server.close());
```

> В MSW 2 опция называлась `onUnhandledRequest`, в MSW 3 — `onUnhandledFrame`.

---

## 11.5. Анатомия теста

```ts
describe('что тестируем', () => {      // группа тестов
  it('что должно происходить', () => {  // один тест (синоним — test)
    // Arrange — подготовили данные
    // Act     — выполнили действие
    // Assert  — проверили результат
    expect(факт).toBe(ожидание);
  });
});
```

Самые нужные проверки:

| Проверка | Когда |
|---|---|
| `toBe(x)` | примитивы: числа, строки, `true` |
| `toEqual({...})` | объекты и массивы — сравнивает содержимое |
| `toBeNull()`, `toBeTruthy()` | `null`, «что-то есть» |
| `toHaveBeenCalledWith(...)` | функцию-шпион вызвали с такими аргументами |
| `not.` | отрицание: `expect(x).not.toBe(0)` |

Файл теста лежит **рядом** с тем, что тестирует, и называется `*.test.ts(x)`.

---

## 11.6. Модульный тест: функция

Тестируем `buildQs` из главы 7 — чистая функция: на вход данные, на выходе строка. Идеальный кандидат.

`src/shared/build-qs.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { buildQs } from './build-qs';

describe('buildQs', () => {
  it('без параметров возвращает адрес как есть', () => {
    expect(buildQs('/posts')).toBe('/posts');
  });

  it('добавляет параметры через ? и &', () => {
    expect(buildQs('/posts', { limit: 10, offset: 20 })).toBe('/posts?limit=10&offset=20');
  });

  it('выбрасывает null, но оставляет 0', () => {
    expect(buildQs('/posts', { search: null, offset: 0 })).toBe('/posts?offset=0');
  });
});
```

Запускаем `npm test`:

```
 ✓ src/shared/build-qs.test.ts (3 tests)
 Test Files  1 passed (1)
```

**Попробуйте сломать:** в `build-qs.ts` уберите `skipNull: true` — третий тест покраснеет и покажет разницу «ожидали / получили». Верните обратно.

> Что ещё в проекте хорошо тестируется так же: `decodeJwt` / `isTokenExpired`, reducers (`reducer(state, likePostById(1))` — обычная функция), `getServerErrors`. Для времени — `vi.useFakeTimers()` и `vi.setSystemTime(...)`.

---

## 11.7. Тестирование React-компонентов

Главная идея React Testing Library:

> **Тестируем то, что видит пользователь, а не внутренности компонента.**

Не проверяем `useState` и имена классов. Проверяем: «на экране есть кнопка "Войти"», «после клика появилась ошибка». Тогда рефакторинг не ломает тесты, а баги — ломают.

### Как искать элементы

`screen.<запрос>` — ищем по всей странице. В порядке приоритета:

1. `getByRole('button', { name: 'Войти' })` — как видит пользователь и скринридер. **Используйте в первую очередь.**
2. `getByLabelText('Email')` — поля формы по подписи.
3. `getByText('Нет аккаунта?')` — обычный текст.
4. `getByTestId('...')` — крайний случай, если иначе никак.

| Префикс | Не нашёл | Когда |
|---|---|---|
| `getBy…` | ошибка | элемент должен быть сейчас |
| `queryBy…` | `null` | проверить, что элемента **нет** |
| `findBy…` | ждёт (до 1 с), потом ошибка | элемент появится позже: после запроса, таймера |

### Пример: `ProtectedRoute`

Компоненту нужен роутер. В тестах вместо `BrowserRouter` берём `MemoryRouter`: адрес хранится в памяти, начальный задаём сами.

`src/components/ProtectedRoute/ProtectedRoute.test.tsx`

```tsx
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { ProtectedRoute } from './ProtectedRoute';

// Заглушка страницы логина: показывает, откуда нас прислали
const LoginStub = () => {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  return <h1>Login, from: {from}</h1>;
};

const renderAt = (route: string, isAllowed: boolean) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route element={<ProtectedRoute isAllowed={isAllowed} />}>
          <Route path="/posts" element={<h1>Секретные посты</h1>} />
        </Route>
        <Route path="/login" element={<LoginStub />} />
      </Routes>
    </MemoryRouter>,
  );

describe('ProtectedRoute', () => {
  it('пускает, если можно', () => {
    renderAt('/posts', true);

    expect(screen.getByRole('heading', { name: 'Секретные посты' })).toBeInTheDocument();
  });

  it('гостя отправляет на /login и запоминает адрес вместе с query', () => {
    renderAt('/posts?search=react', false);

    expect(screen.queryByText('Секретные посты')).not.toBeInTheDocument();
    expect(screen.getByRole('heading')).toHaveTextContent('Login, from: /posts?search=react');
  });
});
```

Второй тест проверяет баг T10 из `BUGS.md` (терялся `?search=...`). Такой тест называют **регрессионным**: баг починили — тест не даст ему вернуться.

---

## 11.8. Интеграционный тест: страница + store + запрос

`LoginPage` использует Redux, RTK Query, `AuthProvider` и роутер. Отрисовать её «голой» не получится — нужны те же провайдеры, что в `main.tsx`.

### Свой store на каждый тест

Если все тесты делят один `store`, лайки и кэш запросов «перетекают» из теста в тест. Поэтому в `store.ts` делаем фабрику:

`src/store/store.ts`

```ts
// логгер только при разработке и не в тестах — иначе он засыпет вывод Vitest
const useLogger = import.meta.env.DEV && import.meta.env.MODE !== 'test';

// Фабрика: каждый вызов — новый store. Приложению нужен один, тестам — свой на каждый тест
export const setupStore = () => configureStore({
  reducer: {
    selectedPost: selectedPostReducer,
    fetchedPosts: postsReducer,
    [baseApi.reducerPath]: baseApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware, ...(useLogger ? [logger] : [])),
})

export const store = setupStore();

export type AppStore = ReturnType<typeof setupStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
```

### Помощник `renderWithProviders`

`src/test/render.tsx`

```tsx
import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { setupStore } from '../store/store';
import { AuthProvider } from '../context/AuthContext';

interface Options {
  route?: string; // с какого адреса «открыта» страница
  store?: ReturnType<typeof setupStore>;
}

export const renderWithProviders = (ui: ReactNode, { route = '/', store = setupStore() }: Options = {}) => ({
  store,
  ...render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <AuthProvider>{ui}</AuthProvider>
      </MemoryRouter>
    </Provider>,
  ),
});
```

### Подменяем сервер: MSW

В тестах **не ходим на настоящий сервер**: он может лежать, данные на нём меняются, а тест должен давать один и тот же результат. MSW перехватывает `fetch` и отвечает тем, что мы скажем. Компонент и RTK Query ничего не замечают.

`src/test/server.ts`

```ts
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

export const API = 'https://studapi.teachmeskills.by';

// Обработчики «по умолчанию» — общие для всех тестов
export const handlers = [
  http.get(`${API}/blog/posts/`, () =>
    HttpResponse.json({ count: 0, next: null, previous: null, results: [] }),
  ),
];

export const server = setupServer(...handlers);
```

### Тест

`src/pages/LoginPage/LoginPage.test.tsx`

```tsx
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { LoginPage } from '.';
import { API, server } from '../../test/server';
import { renderWithProviders } from '../../test/render';

describe('LoginPage', () => {
  it('неверный пароль — показывает ошибку', async () => {
    // сервер «ответит» 401 — настоящий запрос не уходит
    server.use(
      http.post(`${API}/auth/jwt/create/`, () =>
        HttpResponse.json({ detail: 'No active account' }, { status: 401 }),
      ),
    );

    const user = userEvent.setup();
    renderWithProviders(<LoginPage />, { route: '/login' });

    await user.clear(screen.getByLabelText('Пароль'));
    await user.type(screen.getByLabelText('Пароль'), 'wrong');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    // findBy* ждёт, пока элемент появится
    expect(await screen.findByRole('alert')).toHaveTextContent('Неверный email или пароль');
  });
});
```

Что здесь проверено одним тестом: форма → `useAuthJwtCreateCreateMutation` → `baseApi` (на `/auth/jwt/` не пытается обновлять токен, баг T4) → `isError` → `<Alert>` на экране.

> **Задание.** Напишите тест успешного входа: MSW отвечает `{ access, refresh }`, после клика страница уходит на `/`. Подсказка: `AuthProvider` проверяет срок `refresh`, поэтому токен нужен «настоящего» вида — `header.<base64url(JSON с exp)>.signature`.

---

## 11.9. Моки: `vi.fn` и `vi.spyOn`

**Мок** — подделка, которая стоит вместо настоящей функции и запоминает, как её вызвали.

```ts
import { vi, expect, it } from 'vitest';
import { AUTH_CHANGE_EVENT, tokens } from './tokens';

it('save сообщает приложению, что токены поменялись', () => {
  const listener = vi.fn(); // функция-«шпион»
  window.addEventListener(AUTH_CHANGE_EVENT, listener);

  tokens.save('acc', 'ref');

  expect(listener).toHaveBeenCalledTimes(1);
});

// spyOn — следим за существующим методом (и можем подменить ответ)
const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
// ... кликаем Delete в DeleteButton ...
expect(confirm).toHaveBeenCalledWith('Удалить пост?');
```

> Не увлекайтесь моками: чем больше подделано, тем меньше тест говорит о настоящем приложении. Сеть — подменяем через MSW, а свои компоненты и store — используем настоящие.

---

## 11.10. E2E: Playwright

E2E-тест открывает **собранное приложение в настоящем браузере** и действует как пользователь. Здесь проверяется то, чего не видит jsdom: настоящая вёрстка, роутинг по адресной строке, `localStorage` браузера.

```bash
npm init playwright@latest   # спросит папку (e2e) и скачает браузеры
```

`playwright.config.ts` (главное)

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:5173' },
  // Playwright сам запустит dev-сервер перед тестами
  webServer: { command: 'npm run dev', url: 'http://localhost:5173', reuseExistingServer: true },
});
```

`e2e/auth.spec.ts`

```ts
import { test, expect } from '@playwright/test';

test('гость попадает на вход при открытии постов', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Посты' }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('heading', { name: 'Вход' })).toBeVisible();
});

test('неверный пароль', async ({ page }) => {
  // подменяем ответ сервера прямо в браузере
  await page.route('**/auth/jwt/create/', (route) =>
    route.fulfill({ status: 401, json: { detail: 'No active account' } }),
  );

  await page.goto('/login');
  await page.getByLabel('Пароль').fill('wrong');
  await page.getByRole('button', { name: 'Войти' }).click();

  await expect(page.getByRole('alert')).toContainText('Неверный email или пароль');
});
```

```bash
npx playwright test        # прогон в фоне
npx playwright test --ui   # окно с шагами, снимками и «машиной времени»
```

> Запросы к серверу в E2E можно оставить настоящими (тестовый стенд и тестовый пользователь) или подменить через `page.route`, как выше. Настоящие — ближе к правде, подменённые — стабильнее.

---

## 11.11. E2E: Cypress

Тот же сценарий на Cypress — для сравнения. Идеи те же, синтаксис — цепочки команд:

```bash
npm i -D cypress
npx cypress open   # мастер создаст cypress.config.ts и папку cypress/
```

`cypress/e2e/auth.cy.ts`

```ts
describe('Авторизация', () => {
  it('гость попадает на вход при открытии постов', () => {
    cy.visit('http://localhost:5173/');
    cy.contains('a', 'Посты').click();

    cy.location('pathname').should('eq', '/login');
    cy.contains('h4', 'Вход').should('be.visible');
  });

  it('неверный пароль', () => {
    cy.intercept('POST', '**/auth/jwt/create/', {
      statusCode: 401,
      body: { detail: 'No active account' },
    });

    cy.visit('http://localhost:5173/login');
    cy.get('input[type=password]').clear().type('wrong');
    cy.contains('button', 'Войти').click();

    cy.get('[role=alert]').should('contain', 'Неверный email или пароль');
  });
});
```

| | Playwright | Cypress |
|---|---|---|
| Синтаксис | `async/await` | цепочки `cy.…`, ждёт сам |
| Браузеры | Chromium, Firefox, WebKit (Safari) | Chromium-семейство, Firefox |
| Параллельно | из коробки, бесплатно | через платный Cloud или сторонние решения |
| Отладка | `--ui`, trace viewer | интерактивный раннер с «машиной времени» |
| Подмена запросов | `page.route` | `cy.intercept` |

Перед запуском Cypress dev-сервер (`npm run dev`) должен работать в соседнем терминале.

---

## 11.12. Проверяем

1. `npm test` — в терминале 3 файла, 6 тестов, всё зелёное. Vitest остаётся в режиме слежения.
2. В `ProtectedRoute.tsx` замените `location.pathname + location.search` на `location.pathname` и сохраните — тест «запоминает адрес вместе с query» покраснел. Верните.
3. В `LoginPage` удалите строку `{isError && <Alert ...>}` — тест `LoginPage` упадёт по таймауту `findByRole`. Верните.
4. В `src/test/server.ts` временно уберите обработчик `/blog/posts/` и отрисуйте в тесте `HomePage` — MSW сообщит о запросе без обработчика. Так тесты никогда не стучатся на настоящий сервер.

---

## 11.13. Итоговая структура

```
vite.config.ts                       # + раздел test: jsdom, setupFiles
package.json                         # + "test": "vitest", devDependencies
src/
├── test/
│   ├── setup.ts                     # jest-dom, MSW listen/reset/close, cleanup
│   ├── server.ts                    # MSW: адрес API и обработчики по умолчанию
│   └── render.tsx                   # renderWithProviders: store + MemoryRouter + AuthProvider
├── store/
│   └── store.ts                     # setupStore() — новый store для каждого теста
├── shared/
│   └── build-qs.test.ts             # unit
├── components/ProtectedRoute/
│   └── ProtectedRoute.test.tsx      # компонент + роутер
└── pages/LoginPage/
    └── LoginPage.test.tsx           # интеграция: страница + Redux + RTK Query + MSW
```

---

## 11.14. Частые ошибки

- **Тестируем реализацию, а не поведение** — проверяем `useState` или CSS-классы. Любой рефакторинг ломает тесты, хотя для пользователя ничего не изменилось.
- **`getBy` для элемента, который появится после запроса** — тест падает сразу. Нужен `findBy` (и `await`).
- **`getBy` для проверки, что элемента нет** — он бросает ошибку. Для «нет» — `queryBy… + not.toBeInTheDocument()`.
- **Забыли `await` перед `user.click` / `findBy`** — тест проходит «случайно» или падает через раз.
- **Один store на все тесты** — состояние из прошлого теста влияет на следующий. `setupStore()` в каждом тесте.
- **Тест ходит на настоящий сервер** — сегодня зелёный, завтра красный, потому что кто-то удалил пост. Сеть — через MSW.
- **`BrowserRouter` в тестах** — адрес не задать. Берём `MemoryRouter initialEntries={['/login']}`.
- **Тест, который никогда не падал** — возможно, он ничего не проверяет. Сломайте код и убедитесь, что тест покраснел.
- **E2E на всё подряд** — медленно и хрупко. Логику — unit, экраны — интеграционные, E2E — только главные сценарии.

---

# Глава 12. Vite.js: сборка, настройка и запуск в контейнере

## 12.1. Что такое Vite

С первой главы мы запускаем проект командой `npm run dev` и почти не думаем, что за ней стоит. Стоит **Vite** (читается «вит», с французского — «быстро») — инструмент сборки фронтенда. Его создал Эван Ю, автор Vue, но Vite не привязан к Vue: на нём работают проекты на React, Vue, Svelte, Solid и на чистом JS.

Vite делает две разные работы:

| Команда | Что делает | Для кого |
|---|---|---|
| `npm run dev` | **dev-сервер**: отдаёт файлы браузеру, на лету превращает TS/JSX/SCSS в JS/CSS, обновляет страницу при сохранении | для нас, пока пишем код |
| `npm run build` | **сборщик**: склеивает и сжимает всё в несколько файлов в папке `dist/` | для пользователей, на сервер |

### Почему dev-сервер быстрый

Старые инструменты (Webpack, Create React App) перед запуском **собирали весь проект в один бандл** — и только потом открывали страницу. Чем больше проект, тем дольше ждём старта и каждой пересборки.

Vite опирается на то, что современный браузер сам понимает `import` (ES-модули, `<script type="module">`). Поэтому собирать заранее ничего не нужно:

```
Webpack / CRA:   все файлы → сборка бандла (секунды…минуты) → сервер готов → браузер

Vite (dev):      сервер готов (~0,2 с) → браузер просит main.tsx → Vite отдаёт его
                 → браузер видит import App → просит App.tsx → … только то, что нужно странице
```

- **Свой код** (`src/`) Vite отдаёт по запросу и на лету убирает из него типы и JSX — через Oxc, компилятор на Rust.
- **Зависимости** (`react`, `@mui/material`) — тысячи файлов. Их Vite один раз **предсобирает** (pre-bundling) в `node_modules/.vite` и дальше отдаёт из кеша.
- **HMR** (Hot Module Replacement) — при сохранении файла браузер получает только этот модуль. React-компонент перерисовывается **без перезагрузки страницы**, состояние (`useState`, введённый текст) сохраняется. Скорость HMR не зависит от размера проекта.

### А для production — бандл

В production тысячи отдельных запросов были бы медленными, поэтому `vite build` всё-таки собирает бандл: склеивает модули, выкидывает неиспользуемый код (tree-shaking), сжимает, добавляет хеш в имена файлов (`index-D_op5el3.js`), чтобы браузер не держал старую версию в кеше.

В Vite 8 (он у нас в проекте) сборкой занимается **Rolldown** — сборщик на Rust. В Vite 5–7 то же делала пара esbuild + Rollup, поэтому в старых статьях вы встретите эти названия.

> Vite **не проверяет типы**. Он просто вырезает их из кода. Поэтому в `package.json` сборка выглядит как `tsc -b && vite build`: сначала TypeScript проверяет типы, потом Vite собирает. В dev ошибки типов видны только в редакторе.

---

## 12.2. Преимущества Vite перед другими инструментами

| | Create React App | Webpack (свой конфиг) | Parcel | **Vite** |
|---|---|---|---|---|
| Статус | **устарел** с 2025 года, не поддерживается | жив, много старых проектов | жив, нишевый | стандарт для новых SPA |
| Старт dev-сервера | долго, растёт с проектом | долго, растёт с проектом | средне | почти мгновенно |
| Обновление при сохранении | пересборка бандла | пересборка бандла | быстро | HMR одного модуля |
| TS, JSX, CSS Modules, SCSS | да, конфиг спрятан (`eject`) | через loaders, настраиваем сами | из коробки | из коробки (для SCSS — `npm i -D sass`) |
| Конфиг | скрыт | большой `webpack.config.js` | почти нет | короткий `vite.config.ts` |
| Тесты | Jest отдельно | Jest отдельно | отдельно | **Vitest** читает тот же конфиг |

Коротко, что даёт Vite:

- **Быстрый старт и HMR** — меньше ждём, больше пишем.
- **Минимум настройки** — TypeScript, JSX, CSS Modules, SCSS, картинки, JSON работают без конфига.
- **Один конфиг на всё** — dev-сервер, сборка и тесты (глава 11) берут настройки из `vite.config.ts`.
- **Плагины** — официальные (`@vitejs/plugin-react`) и совместимые с Rollup: PWA, SVG как компоненты, проверка типов в браузере.
- **Экосистема** — на Vite построены Vitest, React Router (режим фреймворка), Astro, Nuxt, SvelteKit.

Честно о минусах:

- **dev и build работают по-разному** (отдельные модули против бандла). Изредка в dev всё хорошо, а в сборке — нет. Поэтому перед выкладкой проверяем `npm run build && npm run preview`.
- **Типы не проверяются** при `npm run dev` (см. выше).
- **Next.js и подобные фреймворки** решают другую задачу — серверный рендеринг, маршруты по файлам. Vite — это сборка SPA или основа для таких фреймворков, а не их замена.

> Встретите Webpack — не пугайтесь: идеи те же (точка входа, загрузчики файлов, плагины, dev-сервер), просто всё настраивается руками. Его быстрые наследники — **Rspack** и **Turbopack**.

---

## 12.3. Установка и настройка окружения

### Node.js

Vite 8 требует Node.js **20.19+ или 22.12+**:

```bash
node -v   # v22.x — отлично; v18 — Vite не запустится
npm -v
```

Обновить Node проще всего через [nodejs.org](https://nodejs.org) (версия LTS) или менеджер версий `nvm` (`nvm install 22 && nvm use 22`), если на компьютере нужны разные версии.

### Новый проект

```bash
npm create vite@latest react-blog -- --template react-ts
cd react-blog
npm install
npm run dev
```

Без `--template` Vite спросит фреймворк и вариант в терминале. Самые нужные шаблоны:

| Шаблон | Что внутри |
|---|---|
| `react-ts` | React + TypeScript — наш вариант |
| `react` | React на чистом JS |
| `vanilla-ts` | без фреймворка, только TypeScript |
| `vue-ts`, `svelte-ts` | другие фреймворки |

### Скрипты

`package.json`

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "test": "vitest"
}
```

| Команда | Что происходит | Адрес |
|---|---|---|
| `npm run dev` | dev-сервер с HMR | http://localhost:5173 |
| `npm run build` | проверка типов + сборка в `dist/` | — |
| `npm run preview` | раздаёт **уже собранный** `dist/` — так проверяем сборку перед выкладкой | http://localhost:4173 |

Параметры можно передать прямо в команде — после `--`:

```bash
npm run dev -- --port 3000 --open   # другой порт и сразу открыть браузер
npm run dev -- --host               # доступ из локальной сети (с телефона)
```

Пока dev-сервер работает, в его терминале есть горячие клавиши: `o` — открыть в браузере, `r` — перезапустить сервер, `c` — очистить консоль, `q` — выйти, `h` — список всех.

---

## 12.4. Как устроен проект на Vite

```
react-blog/
├── index.html          # точка входа — в корне, а не в public/
├── public/             # файлы «как есть»: favicon.svg, robots.txt
├── src/
│   ├── main.tsx        # первый модуль: createRoot(...).render(<App />)
│   └── assets/         # картинки, которые импортируем в коде
├── vite.config.ts      # настройки Vite (и Vitest)
├── .env                # переменные окружения
└── dist/               # результат npm run build (в git не кладём)
```

**`index.html` — главный файл.** Vite читает его и идёт по ссылкам. Отсюда начинается весь проект:

```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

**`public/` или `src/assets/`?**

| | `public/favicon.svg` | `src/assets/logo.svg` |
|---|---|---|
| Как подключаем | по абсолютному пути: `<img src="/favicon.svg">` | через импорт: `import logo from './assets/logo.svg'` |
| Что делает сборка | копирует без изменений | добавляет хеш в имя, маленькие файлы вшивает в JS |
| Если файла нет | 404 в браузере | ошибка ещё при сборке |
| Когда брать | favicon, `robots.txt`, файлы с фиксированным именем | всё остальное |

Что ещё умеет `import` в Vite без настройки:

```ts
import styles from './Card.module.scss';   // CSS Modules: styles.card
import logo from './logo.svg';              // строка-адрес файла
import text from './README.md?raw';         // содержимое файла строкой
import data from './posts.json';            // JSON сразу объектом
```

---

## 12.5. Настройка проекта: `vite.config.ts`

Сейчас конфиг почти пустой: плагин React и раздел `test` из главы 11. Добавим то, что пригодится и в работе, и для Docker.

`vite.config.ts`

```ts
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    // import Card from '@/components/Card/Card' вместо '../../components/Card/Card'
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },

  server: {
    host: true, // слушать 0.0.0.0, а не только localhost: нужно для Docker и для телефона в той же Wi-Fi
    port: 5173,
    strictPort: true, // порт занят — ошибка, а не тихий переход на 5174
    watch: {
      // в Docker изменения файлов с хоста иногда не доходят — тогда включаем опрос
      usePolling: process.env.VITE_WATCH_POLLING === 'true',
    },
  },

  preview: {
    host: true,
    port: 4173,
  },

  test: {
    environment: 'jsdom', // «браузер» внутри Node
    setupFiles: ['./src/test/setup.ts'], // выполняется перед каждым файлом тестов
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
```

| Раздел | Зачем |
|---|---|
| `plugins` | что Vite умеет сверх стандартного. `react()` — JSX и Fast Refresh (HMR без потери состояния) |
| `resolve.alias` | короткие пути `@/…` вместо `../../../` |
| `server` | dev-сервер: порт, доступ по сети, слежение за файлами, прокси |
| `preview` | то же для `npm run preview` |
| `build` | сборка: папка, sourcemap, размер чанков (ниже) |
| `test` | настройки Vitest (глава 11) |

### Алиас `@`

Vite знает алиас из `vite.config.ts`, а TypeScript и VS Code — нет. Добавляем тот же путь в `tsconfig.app.json`, иначе редактор подчеркнёт импорт красным:

`tsconfig.app.json`

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

Теперь из любого места:

```ts
import { buildQs } from '@/shared/build-qs';
```

> Старые импорты переписывать не обязательно — оба вида работают вместе. Новые удобнее писать через `@`.

### Прокси: обходим CORS в разработке

Если сервер API не разрешает запросы с `localhost` (ошибка CORS в консоли), dev-сервер Vite может сходить на API **сам** и вернуть ответ браузеру. Для браузера запрос уходит на тот же адрес, откуда пришла страница, — и CORS не мешает:

```ts
server: {
  proxy: {
    // fetch('/api/blog/posts/') → https://studapi.teachmeskills.by/blog/posts/
    '/api': {
      target: 'https://studapi.teachmeskills.by',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
},
```

> Наш учебный API разрешает CORS, поэтому прокси в проект не добавляем. И помните: прокси работает **только** в `npm run dev`. В production такую же переадресацию настраивают на сервере (например, в nginx).

### Сборка

При `npm run build` вы видели предупреждение:

```
(!) Some chunks are larger than 500 kB after minification.
```

Весь проект попал в один JS-файл на ~760 КБ. Это не ошибка, а подсказка: страницы можно грузить по требованию (`React.lazy` + `import()`), тогда Vite разрежет бандл на части. Остальные полезные настройки сборки:

```ts
build: {
  outDir: 'dist',            // куда складывать результат (по умолчанию dist)
  sourcemap: true,           // карты кода: в DevTools видны исходные .tsx, а не сжатый JS
  chunkSizeWarningLimit: 1000, // порог предупреждения о размере, КБ
},
```

---

## 12.6. Переменные окружения и режимы

Адрес API у нас записан прямо в коде — в трёх местах (`baseApi.ts`, `useGetPosts.ts`, `src/test/server.ts`). Когда появится тестовый сервер или production с другим адресом, придётся искать и менять руками. Выносим адрес в **переменную окружения**.

### Файлы `.env`

| Файл | Когда читается | В git |
|---|---|---|
| `.env` | всегда | да — общие значения по умолчанию |
| `.env.local` | всегда, перекрывает `.env` | **нет** — ваши личные настройки |
| `.env.development` | только `npm run dev` | да |
| `.env.production` | только `npm run build` | да |
| `.env.[режим].local` | в этом режиме, перекрывает всё | нет |

Режим (`mode`) — `development` для `vite`, `production` для `vite build`, `test` для Vitest. Свой режим: `vite build --mode staging` прочитает `.env.staging`.

> `.env.local` и `*.local` уже есть в `.gitignore` шаблона Vite — личные настройки не уедут в репозиторий.

`.env`

```bash
# Общие настройки для всех режимов. Попадают в код только переменные с префиксом VITE_.
# Секреты сюда не кладём: всё с VITE_ окажется в собранном JS и видно любому.
VITE_API_URL=https://studapi.teachmeskills.by
```

`.env.example` — подсказка для команды, какие переменные бывают:

```bash
# Скопируйте в .env.local и поменяйте под себя (.env.local в git не попадает)
VITE_API_URL=https://studapi.teachmeskills.by
```

### `import.meta.env`

В коде переменные доступны через `import.meta.env`. **Только с префиксом `VITE_`** — остальное Vite не пропускает, чтобы случайно не отдать в браузер пароль от базы.

| Переменная | Значение |
|---|---|
| `import.meta.env.VITE_API_URL` | наша, из `.env` |
| `import.meta.env.MODE` | `'development'`, `'production'`, `'test'` |
| `import.meta.env.DEV` / `PROD` | `true` / `false` — dev-сервер или сборка |
| `import.meta.env.BASE_URL` | базовый путь сайта (`/`) |

Один из них мы уже используем — `redux-logger` включается только в разработке (`src/store/store.ts`):

```ts
const useLogger = import.meta.env.DEV && import.meta.env.MODE !== 'test';
```

### Типы

Чтобы TypeScript знал про нашу переменную и подсказывал её:

`src/vite-env.d.ts`

```ts
/// <reference types="vite/client" />

// Типы для import.meta.env: без них VITE_API_URL — просто string | undefined без подсказок
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### Подставляем в проект

`src/store/api/baseApi.ts`

```ts
const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL, // из .env: свой адрес для dev / prod
  // ...
});
```

`src/api/useGetPosts.ts`

```ts
return fetch(`${import.meta.env.VITE_API_URL}/blog/posts?limit=10&offset=100`)
```

`src/test/server.ts` — тесты должны перехватывать запросы на **тот же** адрес, что использует приложение. Vitest читает `.env` так же, как Vite:

```ts
export const API = import.meta.env.VITE_API_URL; // тот же адрес, что у приложения (из .env)
```

> Значения **вшиваются в JS во время сборки**: в `dist/` вместо `import.meta.env.VITE_API_URL` будет написана строка с адресом. Поменяли `.env` — пересоберите проект. В dev, если значение не подхватилось, перезапустите `npm run dev`.

---

## 12.7. Docker: зачем и основные понятия

У одного студента Node 18 и Vite не запускается, у другого Windows и `sass-embedded` ставится с ошибкой, у третьего всё работает. **Docker** решает эту проблему: приложение запускается в **контейнере** — изолированном Linux-окружении, где версии Node и всех пакетов заданы в файле и одинаковы у всех.

Что это даёт:

- **Одинаковое окружение** у всей команды и на сервере — «у меня работает» значит «работает везде».
- **Запуск одной командой** — новичку не нужно ставить нужную версию Node: `docker compose up`.
- **Тот же образ на сервер** — что проверили у себя, то и выкладываем.

| Понятие | Что это | Аналогия |
|---|---|---|
| **Образ** (image) | готовый «снимок»: ОС + Node + зависимости + код. Только для чтения | установочный диск |
| **Контейнер** (container) | запущенный экземпляр образа. Их может быть несколько из одного образа | установленная и запущенная программа |
| **Dockerfile** | рецепт, по которому собирается образ: шаг за шагом | инструкция по сборке |
| **Слой** (layer) | результат одного шага Dockerfile. Неизменённые слои берутся из кеша | — |
| **Том** (volume) | папка, которая живёт вне контейнера или связана с папкой компьютера | флешка, вставленная в контейнер |
| **Порт** `5173:5173` | `порт_на_компьютере:порт_в_контейнере` — как попасть внутрь снаружи | дверь в контейнер |
| **Docker Compose** | файл `docker-compose.yml`: какие контейнеры запустить и с какими настройками | пульт управления |

### Установка

- **macOS / Windows** — [Docker Desktop](https://www.docker.com/products/docker-desktop/). На Windows при установке включите WSL 2.
- **Linux** — Docker Engine и плагин Compose из репозитория вашего дистрибутива.

После установки запустите Docker Desktop и проверьте:

```bash
docker --version          # Docker version 28.x
docker compose version    # Docker Compose version v2.x
docker run --rm hello-world   # скачает тестовый образ и выведет приветствие
```

---

## 12.8. Запуск контейнера и разработка

Создадим в `react-blog/` четыре файла: `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `nginx.conf` (он понадобится для production в 12.9).

### Dockerfile

Один Dockerfile с несколькими **стадиями** (multi-stage): из него собирается и образ для разработки, и образ для production.

`Dockerfile`

```dockerfile
# ---------- 1. deps: ставим зависимости (слой кешируется, пока не меняется package-lock.json)
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---------- 2. dev: контейнер для разработки (docker compose up)
FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---------- 3. build: собираем production-версию
FROM deps AS build
# VITE_-переменные вшиваются в JS во время сборки, поэтому передаём их как ARG
ARG VITE_API_URL=https://studapi.teachmeskills.by
ENV VITE_API_URL=$VITE_API_URL
COPY . .
RUN npm run build

# ---------- 4. prod: только статика + nginx, без Node и node_modules
FROM nginx:1.29-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

| Инструкция | Что делает |
|---|---|
| `FROM node:22-alpine AS deps` | берём готовый образ с Node 22 на лёгком Linux Alpine и называем стадию `deps` |
| `WORKDIR /app` | рабочая папка внутри контейнера |
| `COPY package.json package-lock.json ./` | **сначала только** файлы зависимостей |
| `RUN npm ci` | ставим зависимости строго по `package-lock.json` |
| `COPY . .` | теперь весь код |
| `EXPOSE 5173` | документирует, какой порт слушает приложение |
| `CMD [...]` | команда при запуске контейнера |

> Почему `package.json` копируем отдельно от кода? Docker кеширует каждый шаг. Пока `package-lock.json` не менялся, слой с `npm ci` берётся из кеша — пересборка после правки кода занимает секунды, а не минуты.

### .dockerignore

То, что **не надо** отправлять в Docker при сборке. Особенно `node_modules`: они собраны под macOS/Windows, а в контейнере Linux.

`.dockerignore`

```
node_modules
dist
test-results
playwright-report
.git
.env.local
.env.*.local
*.log
```

### docker-compose.yml

Писать каждый раз `docker build ... && docker run -p ... -v ...` неудобно. Compose хранит все параметры в файле.

`docker-compose.yml`

```yaml
services:
  # Разработка: docker compose up
  web:
    build:
      context: .
      target: dev
    ports:
      - "5173:5173"
    volumes:
      - .:/app # код с компьютера виден в контейнере — правки подхватывает HMR
      - /app/node_modules # node_modules остаются свои, из контейнера (Linux), а не с хоста
    environment:
      - VITE_WATCH_POLLING=true

  # Production-сборка: docker compose --profile prod up --build prod
  prod:
    profiles: [prod]
    build:
      context: .
      target: prod
      args:
        VITE_API_URL: https://studapi.teachmeskills.by
    ports:
      - "8080:80"
```

Разберём то, что важно для разработки:

- **`target: dev`** — собираем образ только до стадии `dev`, сборка и nginx не нужны.
- **`.:/app`** — папка проекта на компьютере «подключена» внутрь контейнера. Правите файл в VS Code — Vite в контейнере видит изменение и шлёт HMR в браузер. Пересобирать образ не нужно.
- **`/app/node_modules`** — отдельный том поверх `node_modules`. Без него папка с компьютера закрыла бы собой зависимости из образа. А они **должны быть свои**: Rolldown, Lightning CSS и `sass-embedded` содержат бинарники под конкретную ОС, и macOS-версия в Linux не запустится.
- **`VITE_WATCH_POLLING=true`** — включает `usePolling` из `vite.config.ts`. На некоторых системах (особенно Windows) события об изменении файлов не доходят в контейнер, и Vite опрашивает файлы сам.

И ещё одна настройка из `vite.config.ts` — **`server.host: true`**. По умолчанию Vite слушает только `localhost`, а `localhost` внутри контейнера — это сам контейнер. Запрос с компьютера до такого сервера не дойдёт, браузер покажет «Соединение сброшено».

### Запускаем

```bash
cd react-blog
docker compose up --build    # первый раз: соберёт образ и запустит; логи Vite — в терминале
```

```
web-1  |   VITE v8.3.5  ready in 143 ms
web-1  |   ➜  Local:   http://localhost:5173/
web-1  |   ➜  Network: http://172.18.0.2:5173/
```

Открываем http://localhost:5173 — это наш блог, но Node и зависимости работают внутри контейнера. Правим любой компонент — в логах появляется `hmr update`, страница обновляется сама.

Нужные команды:

| Команда | Что делает |
|---|---|
| `docker compose up --build` | собрать образ (если что-то поменялось) и запустить |
| `docker compose up -d` | запустить в фоне, терминал свободен |
| `docker compose logs -f web` | смотреть логи фонового контейнера |
| `docker compose ps` | какие контейнеры запущены |
| `docker compose exec web sh` | зайти в терминал внутри контейнера |
| `docker compose exec web npx vitest run` | прогнать тесты внутри контейнера |
| `docker compose down` | остановить и удалить контейнеры |

### Новая зависимость

Ставим пакет как обычно — на компьютере, чтобы обновились `package.json` и `package-lock.json`:

```bash
npm i dayjs
docker compose up --build -V
```

`--build` пересоберёт образ с новым `npm ci`, а `-V` (`--renew-anon-volumes`) создаст том `node_modules` заново. Без `-V` Compose подключит **старый** том, и в контейнере пакета не окажется — ошибка `Failed to resolve import "dayjs"`.

---

## 12.9. Production-сборка в контейнере

Для пользователей dev-сервер не нужен: после `npm run build` приложение — это просто статические файлы `index.html`, JS и CSS. Их отдаёт веб-сервер **nginx**. Стадии `build` и `prod` в Dockerfile делают именно это:

1. **`build`** — от `deps` (зависимости уже стоят) копирует код и выполняет `npm run build`.
2. **`prod`** — новый маленький образ `nginx:alpine`, куда из `build` копируется **только** `dist/`. Node, `node_modules` и исходники в итоговый образ не попадают.

Разница в размере (у нас получилось так):

| Образ | Что внутри | Размер |
|---|---|---|
| `react-blog-web` (dev) | Node + все зависимости + код | ~1,25 ГБ |
| `react-blog-prod` | nginx + `dist/` | ~93 МБ |

### nginx.conf

`nginx.conf`

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;

  # SPA: любой адрес, которого нет среди файлов (/posts/5, /login), отдаём index.html —
  # дальше разберётся React Router. Без этого обновление страницы даёт 404.
  location / {
    try_files $uri $uri/ /index.html;
  }

  # файлы из assets/ с хешем в имени можно кешировать «навсегда»
  location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}
```

> Почему без `try_files` будет 404? На сервере нет файла `/login` — есть только `index.html`. Пока мы ходим по ссылкам, адрес меняет React Router в браузере, сервер не участвует. Но при обновлении страницы браузер честно просит у сервера `/login`. `try_files` отвечает: «такого файла нет — вот `index.html`», и React Router показывает нужную страницу.

### Адрес API для production

`VITE_API_URL` вшивается в JS во время `npm run build`, то есть при сборке **образа**, а не при запуске контейнера. Поэтому в Dockerfile это `ARG`, а значение передаём в `build.args` в `docker-compose.yml` или в команде:

```bash
docker build --target prod --build-arg VITE_API_URL=https://api.example.com -t react-blog .
```

> Переменная окружения при **запуске** (`docker run -e VITE_API_URL=...`) на готовый образ не повлияет: JS уже собран.

### Запускаем

Через Compose (сервис `prod` в профиле `prod`, поэтому обычный `docker compose up` его не трогает):

```bash
docker compose --profile prod up --build prod
```

Или без Compose:

```bash
docker build --target prod -t react-blog .
docker run --rm -p 8080:80 react-blog
```

Открываем http://localhost:8080 — production-версия блога. Этот же образ можно запустить на любом сервере с Docker.

---

## 12.10. Проверяем

1. `npm run dev` — в терминале, кроме `Local`, появилась строка `Network: http://192.168.…:5173`. Откройте этот адрес с телефона в той же Wi-Fi — блог открывается.
2. Создайте `.env.local` с `VITE_API_URL=https://example.com`, перезапустите `npm run dev` — посты не загрузились, а во вкладке Network DevTools запросы уходят на `example.com`. Удалите `.env.local`.
3. `npm test` — всё зелёное: тесты берут адрес API из того же `.env`.
4. `npm run build && npm run preview` — сборка открывается на http://localhost:4173.
5. `docker compose up --build` — блог на http://localhost:5173. Поменяйте текст в `AboutPage` — страница обновилась без перезагрузки, в логах `hmr update`.
6. `docker compose down`, затем `docker compose --profile prod up --build prod` — блог на http://localhost:8080. Откройте http://localhost:8080/login и обновите страницу — не 404.
7. `docker image ls` — сравните размер образов `react-blog-web` и `react-blog-prod`.

---

## 12.11. Итоговая структура

```
react-blog/
├── .env                      # VITE_API_URL — общий адрес API
├── .env.example              # подсказка: какие переменные бывают
├── .dockerignore             # что не отправлять в Docker: node_modules, dist, .git
├── Dockerfile                # стадии deps → dev / build → prod (nginx)
├── docker-compose.yml        # web (разработка, HMR) и prod (профиль prod)
├── nginx.conf                # SPA-fallback и кеш для assets/
├── vite.config.ts            # + resolve.alias, server, preview
├── tsconfig.app.json         # + paths: @/* → src/*
└── src/
    ├── vite-env.d.ts         # типы для import.meta.env
    ├── api/useGetPosts.ts    # адрес API из import.meta.env
    ├── store/api/baseApi.ts  # baseUrl из import.meta.env
    └── test/server.ts        # MSW слушает тот же адрес
```

---

## 12.12. Частые ошибки

- **Переменная без префикса `VITE_`** — `import.meta.env.API_URL` всегда `undefined`. Vite пропускает в код только `VITE_…`.
- **Секрет в `.env` с `VITE_`** — ключ API или пароль окажется в собранном JS, и его увидит любой в DevTools. На фронтенде секретов не бывает.
- **Поменяли `.env` и ждём изменений в собранном проекте** — значения вшиваются при сборке. Нужен новый `npm run build` (или новый Docker-образ).
- **`process.env.X` в коде приложения** — в браузере `process` нет. В приложении — `import.meta.env`; `process.env` — только в `vite.config.ts`, он выполняется в Node.
- **Алиас только в `vite.config.ts`** — проект собирается, но VS Code и `tsc` подчёркивают импорт `@/…`. Нужен и `paths` в `tsconfig.app.json`.
- **Файл в `public/` импортируем через `import`** — или наоборот, из `src/assets` пишем `src="/assets/logo.svg"`. `public/` — по абсолютному пути, `src/` — через `import`.
- **В контейнере сайт не открывается** — Vite слушает только `localhost` внутри контейнера. Нужен `server.host: true` (или `vite --host`).
- **HMR в Docker не срабатывает** — изменения файлов не доходят в контейнер. Включаем `server.watch.usePolling` (у нас — `VITE_WATCH_POLLING=true`).
- **Копируем `node_modules` с компьютера в контейнер** — бинарники Rolldown и `sass-embedded` собраны под другую ОС, ошибка при старте. `node_modules` — в `.dockerignore` и отдельный том в compose.
- **Добавили пакет, а в контейнере его нет** — Compose подключил старый том `node_modules`. `docker compose up --build -V`.
- **Production-образ с dev-сервером** — `npm run dev` на сервере: медленно, лишний гигабайт и исходники наружу. В production — `dist/` + nginx.
- **404 при обновлении страницы в production** — сервер ищет файл `/login`. Нужен `try_files ... /index.html` в nginx.

---

# Глава 13. Промпты и AI-инструменты

## 13.1. Как работает LLM

ChatGPT, DeepSeek, Qwen, Copilot, Cursor — внутри у всех одна и та же технология: **LLM** (Large Language Model, большая языковая модель). Чтобы пользоваться ими хорошо, достаточно понять, что LLM делает на самом деле.

### Модель продолжает текст

LLM обучили на огромном объёме текстов и кода. Она умеет одно: **предсказывать, какой кусочек текста вероятнее всего идёт дальше**. Ответ собирается по кусочку:

```
Промпт:  "export const Button = ("
Модель:  что вероятнее дальше?   props → 62%   {  → 31%   )  → 4%   …
         → выбирает "props" → дописывает → снова предсказывает → … → ответ готов
```

Модель не ищет ответ в базе и не запускает ваш код. Она генерирует **самое правдоподобное продолжение**. Отсюда и её сила (пишет код, объясняет, переводит), и главные проблемы (уверенно ошибается).

### Токены

Модель видит текст не буквами и не словами, а **токенами** — кусочками по 2–5 символов. `useEffect` — это 2–3 токена, русское слово обычно дробится на большее число токенов, чем английское. Лимиты, скорость и цена считаются в токенах.

### Как модель учится

1. **Предобучение** — читает тексты и код из интернета, книг, GitHub и учится предсказывать продолжение.
2. **Дообучение на диалогах** — учится отвечать как ассистент и выполнять инструкции.
3. **Обратная связь от людей** — люди оценивают ответы, модель учится давать полезные.

Многие современные модели умеют **рассуждать** (режимы reasoning / thinking, DeepThink): сначала пишут черновик решения, потом ответ. На сложных задачах это заметно лучше, но медленнее и дороже. Для «переименуй переменную» не нужно, для «найди баг в авторизации» — полезно.

### Что из этого следует для нас

| Свойство | Что это значит | Что делаем |
|---|---|---|
| **Контекстное окно** | Модель видит ограниченный объём: промпт + история чата + приложенные файлы. Чего нет в окне — того для неё не существует | Даём нужный код и детали прямо в запросе. Длинный чат начинаем заново |
| **Нет памяти между чатами** | Новый чат — с чистого листа | Правила проекта храним в файле (13.6) |
| **Дата обучения** | Знания заканчиваются на какой-то дате, новые версии библиотек модель может не знать | Указываем версии: «React 19, MUI 9, React Router 8» |
| **Галлюцинации** | Уверенно выдумывает несуществующие пропсы, функции, npm-пакеты | Проверяем по документации и запуском |
| **Случайность** | На один и тот же промпт — разные ответы | Не понравилось — перегенерируйте или уточните |
| **Угодливость** | Склонна соглашаться с вами, даже если вы неправы | Спрашиваем нейтрально: «есть ли тут ошибка?», а не «тут ведь всё правильно?» |

Пара реальных галлюцинаций для нашего стека:

- `<Grid item xs={6}>` — синтаксис старых версий MUI. В MUI 9 у `Grid` нет `item`, размер задаётся через `size={6}`.
- `import { Link } from 'react-router-dom'` — так было до React Router 7. У нас всё импортируется из `react-router`.

> Модель не знает ваш проект. Она не видела ваш `theme.ts`, `paths.ts` и типы постов. Если их не показать — она их додумает.

---

## 13.2. Анатомия хорошего промпта

**Промпт** — это задание для модели. Хороший промпт отвечает на вопросы, которые задал бы новый коллега, впервые открывший проект.

- **Контекст** — что за проект, стек и версии.
- **Задача** — что конкретно сделать. Одна задача на промпт.
- **Входные данные** — код, ошибка целиком, скриншот, тип данных.
- **Ограничения** — что можно и нельзя: «без новых библиотек», «только MUI + SCSS Modules», «не трогай API».
- **Формат ответа** — только код, diff, список, таблица, «сначала план».
- **Критерий готовности** — как понять, что сделано: «работает в тёмной теме», «на 360px без горизонтального скролла».

Шаблон, который можно копировать:

```
Контекст: React 19 + TypeScript + Vite, MUI 9, стили — SCSS Modules,
Redux Toolkit + RTK Query, React Router 8 (импорт из 'react-router').

Задача: …

Код / ошибка / данные:
"""
…
"""

Ограничения: …
Формат ответа: …
Готово, если: …
```

### Приёмы, которые работают

| Приём | Как выглядит |
|---|---|
| **Пример (few-shot)** | «Оформи так же, как этот компонент: <код Card.tsx>» |
| **Сначала план** | «Сначала опиши план по шагам, код пока не пиши» |
| **Разрешите спросить** | «Если чего-то не хватает — сначала задай вопросы» |
| **Итерации** | Первый ответ — черновик. «Сделай карточку ниже на 20%, убери тень» |
| **Разделители** | Код и логи отделяйте от инструкций: тройными обратными кавычками, `"""` или тегами `<code>…</code>` |
| **Роль** | «Ты senior React-разработчик, проверь код» — задаёт уровень ответа, но не заменяет контекст |

> Пишите на том языке, на котором удобно. Русский модели понимают хорошо. Термины (props, hook, slice) оставляйте как есть.

---

## 13.3. Хороший и плохой промпты: разбор примеров

### Пример 1. Новый компонент

**Плохо:**

```
Сделай карточку поста
```

Какой стек? Какие поля у поста? Чем стилизуем? Модель решит сама: возможно, JavaScript вместо TypeScript, Tailwind вместо SCSS, свой тип `Post` и `react-router-dom`.

**Хорошо:**

```
Проект: React 19 + TypeScript, MUI 9, стили — SCSS Modules.
Сделай компонент PostPreview для ленты постов.

Данные — тип Post (src/types/post.ts):
"""
<вставить тип>
"""

Нужно:
- картинка сверху (16:9, object-fit: cover), под ней дата, заголовок
  (не больше 2 строк, дальше «…»), кнопка «Читать»;
- кнопка — MUI Button, ведёт на PATHS.post(String(id)) через Link из 'react-router';
- стили в PostPreview.module.scss, цвета — только CSS-переменные темы MUI
  (--mui-palette-…), без хардкода.

Ответ: два файла целиком, PostPreview.tsx и PostPreview.module.scss, без пояснений.
```

### Пример 2. Ошибка

**Плохо:**

```
не работает страница поста, почини
```

**Хорошо:**

```
При открытии /posts/5 страница падает, в консоли:

TypeError: Cannot read properties of undefined (reading 'title')
    at PostPage (PostPage.tsx:18:32)

Код PostPage.tsx:
"""
<вставить файл целиком>
"""

Пост загружается через RTK Query (useGetPostQuery).
Ожидаю: пока грузится — спиннер, потом пост.
Объясни причину и предложи минимальное исправление.
```

Ошибку копируем **целиком и текстом**, а не скриншотом половины экрана. Говорим, что ожидали, и что уже пробовали.

### Пример 3. Объяснение

**Плохо:**

```
Что такое useEffect?
```

Получим лекцию из документации, которую можно прочитать и так.

**Хорошо:**

```
Объясни на примере этого кода, почему в консоли эффект срабатывает два раза.
Я знаю useState, про StrictMode не слышал.
Ответ — до 10 предложений, без кода, если он не нужен.
"""
<код компонента>
"""
```

### Пример 4. Код-ревью

**Плохо:**

```
Проверь код
```

Типичный ответ: «Код выглядит хорошо! Можно добавить комментарии».

**Хорошо:**

```
Найди в компоненте ошибки и проблемы с производительностью.
Для каждой: строка, что не так, чем грозит, как исправить.
Стиль и форматирование не обсуждай.
Если серьёзных проблем нет — так и скажи, не придумывай.
"""
<код>
"""
```

### Пример 5. Тесты

**Плохо:**

```
Напиши тесты для логина
```

**Хорошо:**

```
Напиши тест на Vitest + Testing Library для LoginPage.
Сценарии:
1. пустая форма → видны ошибки валидации;
2. верный логин и пароль → переход на /posts;
3. сервер вернул 401 → сообщение «Неверный логин или пароль».

Рендер — renderWithProviders из src/test/render.tsx,
сеть мокаем через MSW (server из src/test/server.ts).
Элементы ищем по роли и тексту, не по классам.
"""
<код LoginPage>
"""
```

### Итог

| | Плохой промпт | Хороший промпт |
|---|---|---|
| Контекст | нет, модель угадывает стек | стек, версии, нужные файлы |
| Задача | размытая или сразу пять | одна, конкретная |
| Данные | «не работает» | код, ошибка целиком, тип данных |
| Ограничения | нет | что можно и нельзя использовать |
| Формат | любой | «два файла целиком», «список», «сначала план» |
| Результат | красиво, но не подходит проекту | можно вставить и проверить |

---

## 13.4. ChatGPT, DeepSeek, Qwen, Copilot как ассистенты разработчика

| Ассистент | Кто делает | Сильные стороны | О чём помнить |
|---|---|---|---|
| **ChatGPT** — chatgpt.com | OpenAI | Универсальный: код, объяснения, скриншоты и файлы, поиск в интернете | Бесплатный тариф ограничен по числу запросов к сильным моделям |
| **DeepSeek** — chat.deepseek.com | DeepSeek (Китай) | Хорошо пишет код и рассуждает (режим DeepThink), бесплатный чат, дешёвый API, открытые модели | Данные хранятся на серверах в Китае — рабочий код и личные данные не отправляем. В часы пик бывает перегружен |
| **Qwen** — chat.qwen.ai | Alibaba | Семейство моделей: **Qwen-Turbo** — быстрая и дешёвая для простых задач, есть отдельные модели для кода, открытые веса | Turbo заметно слабее старших моделей на сложных задачах |
| **GitHub Copilot** | GitHub / Microsoft | Живёт в редакторе: видит проект, дополняет код на лету, правит файлы в режиме агента. Можно выбрать модель (GPT, Claude, Gemini) | Бесплатный тариф с лимитом. Студентам — бесплатно через GitHub Education |

> Названия моделей, лимиты и тарифы меняются каждые несколько месяцев — актуальное смотрите на сайтах. Принципы работы с ними не меняются.

### Чат в браузере или ассистент в редакторе?

| Чат в браузере | Ассистент в редакторе |
|---|---|
| Вопросы, объяснения, разбор ошибки, кусочек кода. Видит **только то, что вы вставили** — контекст собираем руками. | Видит файлы проекта, дополняет код по мере набора, сам правит несколько файлов и запускает команды. |

### Copilot в VS Code

Ставим расширение **GitHub Copilot** и входим через аккаунт GitHub.

| Возможность | Как вызвать | Для чего |
|---|---|---|
| Автодополнение | просто печатаем: `Tab` — принять, `Esc` — отклонить | шаблонный и повторяющийся код |
| Правка на месте | выделить код → `Ctrl+I` / `Cmd+I` | «добавь типы», «вынеси в хук», «переведи на SCSS-модуль» |
| Чат | `Ctrl+Alt+I` / `Ctrl+Cmd+I` | вопросы по коду и проекту |
| Режим агента | в чате переключить на **Agent** | многошаговые задачи: правит несколько файлов, запускает `npm run build` |
| Контекст | `#` в чате: `#file`, `#codebase`, выделенный код | показываем, какие файлы смотреть |

Комментарий тоже работает как промпт. Пишем его — и Copilot предлагает реализацию:

```ts
// Хук useDebounce: возвращает value, но обновляет его не чаще, чем раз в delay мс
export const useDebounce = <T,>(value: T, delay = 300) => {
  // ← здесь Copilot предложит useState + useEffect с setTimeout
```

> Не вставляйте в чаты `.env`, токены, пароли, данные пользователей и код работодателя, если это не разрешено. Всё, что отправлено, уходит на чужой сервер и, в зависимости от тарифа и настроек, может использоваться для обучения моделей.

---

## 13.5. Современные AI IDE: Cursor, Windsurf, Lovable

**AI IDE** — редактор, в который AI встроен глубже, чем плагин: он индексирует весь проект, сам правит несколько файлов, запускает команды в терминале, видит ошибки TypeScript и линтера и исправляет их.

### Cursor

- **Форк VS Code**: при первом запуске переносит расширения, настройки и горячие клавиши.
- **Tab** — предсказывает не только продолжение строки, но и следующую правку: поменяли пропс в одном месте — предложит поменять и в остальных.
- `Ctrl+K` / `Cmd+K` — правка выделенного кода по инструкции.
- `Ctrl+L` / `Cmd+L` — панель чата и **агента**: план, правки в нескольких файлах, diff с кнопками Accept / Reject, запуск команд.
- `@` — подключить контекст: файл, папку, документацию, поиск в интернете.
- Правила проекта — `.cursor/rules/` или `AGENTS.md` (13.6).

### Windsurf

- Тоже **форк VS Code** с похожими возможностями: дополнения, агент **Cascade**, который сам ищет нужные файлы, правит код и запускает команды.
- Умеет запоминать договорённости между сессиями (memories), правила проекта — в `.windsurf/rules/`.
- Альтернатива Cursor — выбирайте по удобству и тарифу.

### Lovable

- **Не редактор, а сервис в браузере**: описываем приложение текстом (можно приложить скриншот) — получаем работающий сайт с превью.
- Генерирует **React + TypeScript + Vite + Tailwind CSS + shadcn/ui**, подключает Supabase (база данных, авторизация).
- Код синхронизируется с GitHub — его можно забрать и продолжить в обычном редакторе.
- Похожие сервисы: **v0** (Vercel), **Bolt.new**.

### Сравнение

| | Copilot в VS Code | Cursor | Windsurf | Lovable |
|---|---|---|---|---|
| Что это | плагин к редактору | редактор (форк VS Code) | редактор (форк VS Code) | конструктор в браузере |
| Работает с вашим проектом | да | да | да | создаёт свой, можно выгрузить в GitHub |
| Стек | любой | любой | любой | свой: Tailwind + shadcn/ui |
| Лучше всего для | дополнения и чат в привычном редакторе | ежедневной разработки с агентом | то же, альтернатива Cursor | прототипов и MVP за минуты |
| Нужно уметь программировать | да | да | да | для старта — нет, для доработки — да |

> Есть и консольные агенты — **Claude Code**, **Codex CLI**, **Gemini CLI**. Идея та же, только работают в терминале и встраиваются в любой редактор.

### Как работает агент

```
Задача → читает файлы проекта → составляет план → правит файлы
       → запускает команды (npm run build, npm test) → видит ошибки → исправляет
       → показывает diff → вы принимаете или отклоняете
```

> Агент может переписать больше, чем нужно. Работаем через git: **перед задачей — коммит**, после — смотрим `git diff`. Команды в терминале подтверждаем вручную, не включаем «разрешить всё».

---

## 13.6. Правила проекта: чтобы AI писал «как у нас»

Каждый раз писать «у нас MUI 9 и SCSS Modules» надоедает. Правила кладут в файл в корне проекта — инструмент сам добавляет его в каждый запрос.

| Инструмент | Файл правил |
|---|---|
| Многие агенты (Copilot, Cursor, Codex и др.) | `AGENTS.md` — общий формат |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Cursor | `.cursor/rules/*.mdc` |
| Windsurf | `.windsurf/rules/*.md` |
| Claude Code | `CLAUDE.md` |

Пример для нашего блога:

```md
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
```

> Пишите правила коротко и конкретно. «Пиши хороший код» — бесполезно. «Импорт из `react-router`, не `react-router-dom`» — работает.

---

## 13.7. Как ускорить вёрстку и стилизацию

Порядок работы:

1. **Источник** — скриншот, макет из Figma или текстовое описание.
2. **Промпт** с контекстом. Правила проекта подхватятся сами.
3. **Коммит перед генерацией** — чтобы было куда откатиться.
4. **Проверка в браузере** — светлая и тёмная тема, ширина 360, 768 и 1280px.
5. **Доработка маленькими промптами** — по одному изменению.

### Пример: страница «О проекте» по скриншоту

Прикладываем скриншот макета в чат Copilot или Cursor и пишем:

```
[прикреплён скриншот макета]

Сверстай страницу AboutPage (src/pages/AboutPage/AboutPage.tsx) по скриншоту.
Блоки: заголовок и подзаголовок, три карточки «что умеет блог» с иконками,
кнопка «На главную».

- Компоненты MUI 9: Typography, Card, Button, иконки из @mui/icons-material.
- Раскладка карточек — CSS grid в AboutPage.module.scss: 3 колонки,
  уже md (900px) — одна колонка.
- Цвета — только CSS-переменные темы MUI, страница должна нормально
  выглядеть в тёмной теме.
- Кнопка ведёт на "/" через Link из 'react-router'.

Ответ: два файла целиком.
```

Примерно такой результат стоит ожидать:

```tsx
// src/pages/AboutPage/AboutPage.tsx
import { Link } from 'react-router';
import { Button, Card, CardContent, Typography } from '@mui/material';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import styles from './AboutPage.module.scss';

const FEATURES = [
  { icon: <ArticleOutlinedIcon />, title: 'Посты', text: 'Лента, страница поста, создание и редактирование с картинкой.' },
  { icon: <LockOutlinedIcon />, title: 'Авторизация', text: 'Регистрация, вход по JWT, защищённые страницы.' },
  { icon: <DarkModeOutlinedIcon />, title: 'Две темы', text: 'Светлая и тёмная, переключатель в шапке.' },
];

export const AboutPage = () => (
  <section className={styles.about}>
    <Typography variant="h3" component="h1">О проекте</Typography>
    <Typography variant="h6" color="text.secondary" className={styles.lead}>
      Учебный блог на React 19, TypeScript, MUI и Redux Toolkit.
    </Typography>

    <div className={styles.features}>
      {FEATURES.map(({ icon, title, text }) => (
        <Card key={title} variant="outlined" className={styles.card}>
          <CardContent>
            <span className={styles.icon}>{icon}</span>
            <Typography variant="h6" component="h2" gutterBottom>{title}</Typography>
            <Typography variant="body2" color="text.secondary">{text}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>

    <Button component={Link} to="/" variant="contained" size="large">
      На главную
    </Button>
  </section>
);
```

```scss
// src/pages/AboutPage/AboutPage.module.scss
.about {
  display: grid;
  gap: 24px;
  justify-items: start;
  padding-block: 32px;
}

.lead {
  max-width: 640px;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: 100%;

  // md в теме MUI — 900px
  @media (max-width: 899.98px) {
    grid-template-columns: 1fr;
  }
}

.card {
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--mui-shadows-4);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}

.icon {
  display: inline-grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 12px;
  border-radius: 50%;
  color: var(--mui-palette-primary-main);
  background: rgba(var(--mui-palette-primary-mainChannel) / 0.12);
}
```

Переменные `--mui-palette-…` и `--mui-shadows-…` есть, потому что в `theme.ts` включено `cssVariables`. В тёмной теме они меняются сами.

Дальше — **доработки маленькими шагами**, по одной в промпте:

- «Иконки 40px, круг на 8px больше иконки»
- «Добавь плавное появление карточек по очереди, учти `prefers-reduced-motion`»
- «Сравни результат со скриншотом: что отличается? Только список, без кода»

### Полезные запросы для стилизации

| Задача | Промпт |
|---|---|
| Адаптив | «Сделай блок адаптивным: на 360px без горизонтального скролла, брейкпоинты из темы MUI» |
| Тёмная тема | «Найди в этих стилях захардкоженные цвета и замени на переменные темы MUI» |
| Переезд стилей | «Перенеси стили из `sx` в SCSS-модуль» (или наоборот) |
| Анимации | «Hover-эффект: подъём на 4px и тень, transition 200ms, учти prefers-reduced-motion» |
| CSS-загадки | «Почему длинный заголовок вылезает за карточку? <код>» — частый ответ: `min-width: 0` у flex-элемента |
| Доступность | «Проверь разметку: alt у картинок, aria-label у кнопок-иконок, фокус с клавиатуры, контраст» |
| Вёрстка из таблицы | «Вот JSON с данными — сделай таблицу на MUI Table с сортировкой по дате» |

### Макет в Figma

Если дизайн в Figma, у агента может быть прямой доступ к макету через **Figma MCP**: вставляем ссылку на фрейм, и агент сам читает размеры, цвета, шрифты и тексты. Без него — скриншот плюс значения из режима Dev Mode (цвета, отступы, размеры шрифтов) текстом.

---

## 13.8. Прототипирование с AI

Прототип нужен, чтобы **быстро проверить идею**: показать заказчику, сравнить два варианта интерфейса, понять, нужна ли фича. Прототип — не production-код.

### Шаг 1. Прототип в Lovable (или v0, Bolt)

```
Сделай прототип блога для разработчиков.
Страницы: лента постов (карточки с картинкой, датой, заголовком, тегами),
страница поста, форма входа, форма создания поста с загрузкой картинки.
Стиль: светлая и тёмная тема, акцентный цвет #1976d2, шрифт Golos Text.
Данные пока моковые, без бэкенда.
```

Через пару минут — работающий сайт с превью. Дорабатываем в том же чате: «добавь поиск по ленте», «сделай карточки компактнее», «на мобильном меню — в бургер».

### Шаг 2. Решаем, что дальше

| Прототип | Production |
|---|---|
| Быстро, «лишь бы работало». Свой стек (Tailwind + shadcn/ui), моковые данные. Хорош, чтобы показать и обсудить. | Наш стек и правила, настоящий API, тесты, обработка ошибок. Код, за который вы отвечаете. |

Понравившиеся экраны **переносим в свой проект через AI IDE**:

```
Вот компонент из прототипа (React + Tailwind):
"""
<код>
"""
Перепиши его под наш проект по правилам из AGENTS.md:
MUI 9 + SCSS Modules, тип Post из src/types/post.ts.
Логику и разметку сохрани, Tailwind-классы убери.
```

### Новая фича в своём проекте: план → шаги

Большую задачу агенту даём не целиком, а через план:

```
Хочу добавить страницу «Избранное»: кнопка-сердечко на карточке поста,
список избранного на /favorites, хранение в localStorage.

Сначала изучи проект и предложи план: какие файлы создашь, какие изменишь.
Код пока не пиши.
```

Читаем план, правим («slice для избранного не нужен, хватит хука») и дальше: «делай шаг 1» → проверяем → коммит → «шаг 2» → …

---

## 13.9. Проверяем код от AI

Код от AI — как код от нового коллеги: скорее всего рабочий, но проверить нужно.

1. **Прочитайте diff целиком.** Непонятная строка — спросите «объясни эту строку» или не принимайте.
2. `npm run build` — типы сходятся.
3. `npm run lint` — линтер доволен.
4. `npm test` — старые тесты не сломались.
5. **Браузер** — обе темы, мобильная ширина, консоль без ошибок и предупреждений.
6. **Незнакомые API и пакеты** — проверяем по документации. Пакет вообще существует? Сколько у него скачиваний?
7. **Коммит маленькими порциями** — одна задача, один коммит.

> Модели иногда выдумывают названия npm-пакетов, а злоумышленники регистрируют такие имена с вредоносным кодом (это называют slopsquatting). Перед `npm install` незнакомого пакета откройте его страницу на npmjs.com.

> Отвечаете за код вы, а не AI. На ревью и на собеседовании «так сгенерировал Copilot» — не аргумент.

---

## 13.10. Практика

1. Перепишите промпт «сделай форму регистрации» по шаблону из 13.2. Отправьте его в два ассистента (например, ChatGPT и DeepSeek) и сравните ответы.
2. Создайте в `react-blog` файл `AGENTS.md` (или `.github/copilot-instructions.md`) по примеру из 13.6. Попросите ассистента сделать любой маленький компонент и проверьте, соблюдает ли он правила.
3. С помощью Copilot или Cursor сверстайте страницу `AboutPage` по 13.7. Проверьте в тёмной теме и на ширине 360px.
4. Поймайте галлюцинацию: спросите ассистента, как сделать сетку на `Grid` в MUI 9 и ссылку в React Router 8. Сверьте ответ с документацией.
5. Сделайте прототип блога в Lovable по промпту из 13.8 и перенесите один экран в свой проект.

---

## 13.11. Частые ошибки

- **Промпт без контекста** — «сделай карточку». Модель додумывает стек: Tailwind вместо SCSS, JS вместо TS, `react-router-dom` вместо `react-router`.
- **Принимаем код, не читая** — через неделю в проекте код, который никто не понимает, и баги, которые никто не может найти.
- **Один гигантский промпт** — «сделай весь блог». Модель теряется, код не собирается. Маленькие шаги и план.
- **Бесконечный чат** — через пару часов модель «забывает» начало и путается. Новая задача — новый чат, постоянные договорённости — в правила проекта.
- **Спорим вместо того, чтобы дать данные** — «нет, не так» десять раз подряд. Лучше показать ошибку целиком, пример нужного кода или ссылку на документацию.
- **Секреты в чате** — `.env`, токены, пароли, данные пользователей уходят на чужой сервер.
- **Верим на слово** — несуществующие пропсы, устаревший синтаксис, выдуманные пакеты. Проверяем документацией и запуском.
- **Агенту разрешили всё** — без коммита перед задачей и без просмотра команд. Если что-то пошло не так, откатиться некуда.
- **Скриншот кода вместо текста** — модель распознаёт его хуже. Код и ошибки — текстом, скриншот — для вёрстки.
- **Учимся только через AI** — копируем, не понимая. Просите объяснить, а не только сделать. AI ускоряет того, кто понимает, что делает, — и запутывает того, кто не понимает.

---

# Глава 14. AI в работе: баги, тесты, чужой код, документация и моки

В главе 13 учились писать промпты. Теперь — пять задач, на которые у разработчика уходит много времени: найти баг и понять причину, написать тесты, разобраться в чужом коде, написать документацию и сделать моковые данные. Все примеры — на коде нашего блога.

## 14.1. Как найти баг с AI и объяснить, почему он возникает

Самый частый промпт при отладке — «почини». Модель почти всегда что-то поменяет, и ошибка пропадёт. Но пропасть она может по-разному: причину устранили, или её просто спрятали. Поэтому сначала просим **объяснить причину**, и только потом — исправить.

### Алгоритм

1. **Воспроизвести.** Найти точные шаги, после которых баг появляется каждый раз. Не воспроизводится — сначала ищем, при каких условиях он случается.
2. **Собрать улики** (таблица ниже).
3. **Спросить причину**, а не исправление: «код пока не меняй, объясни, почему так происходит».
4. **Проверить гипотезу** — `console.log`, точка останова, вкладка Network. Объяснение от AI — это гипотеза, а не факт.
5. **Минимальное исправление** — меняем ровно то, что вызывает баг.
6. **Закрепить тестом**, который падал до исправления. Баг не вернётся незамеченным.

### Что собрать перед вопросом

| Улика | Где взять |
|---|---|
| Текст ошибки и stack trace | Console — целиком и текстом, не скриншотом |
| Запрос и ответ сервера | DevTools → Network: адрес, статус, тело ответа |
| Состояние | React DevTools (props, state), Redux DevTools (actions, store) |
| Шаги воспроизведения | «открыть /posts → ввести "react" → перейти на страницу 2» |
| Ожидание и факт | «ожидал 10 постов, вижу 0» |
| Что изменилось | `git diff`, `git log -p` — с момента, когда работало |
| Что уже пробовали | чтобы AI не предлагал то же самое |

### Пример 1. Ошибки нет, но работает неправильно

На странице `/posts` нет 10 самых новых постов: лента начинается с 11-го, а на последней странице пусто. В консоли чисто. В коде `PostsPage` кто-то написал:

```tsx
const { data, isLoading } = useBlogPostsListQuery({
  limit: LIMIT,
  offset: LIMIT * page, // ← баг
  search: debounced,
  ordering,
});
```

Промпт:

```
Проект: React 19 + TypeScript, RTK Query, React Router 8.

Баг: на /posts первая страница начинается с 11-го поста,
на последней странице список пустой. Ошибок в консоли нет.
В Network: GET /blog/posts/?limit=10&offset=10&ordering=-date

Код PostsPage.tsx:
"""
<файл целиком>
"""

Код пока не исправляй. Объясни причину на конкретных числах:
что придёт на страницах 1, 2 и 3. Потом предложи минимальное исправление.
```

Хороший ответ выглядит примерно так:

```
page = 1 → offset = 10 · 1 = 10 → сервер пропускает посты 1–10
page = 2 → offset = 20          → пропускает 1–20
page = 3 → offset = 30          → постов 25, пропускает все → пусто

Причина: страницы считаются с 1, а offset — с 0.
Исправление: offset: LIMIT * (page - 1)
```

Просьба «на конкретных числах» заставляет модель пройти по коду, а не угадывать. Проверяем сами: в Network на первой странице должен уйти `offset=0`.

### Пример 2. Бесконечные запросы

Страница «Мои посты» без RTK Query, на `fetch`. Во вкладке Network — сотни одинаковых запросов, вентилятор ноутбука взлетает:

```tsx
export const MyPostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState('');
  const params = { limit: 10, search };

  useEffect(() => {
    fetch(buildQs(`${API}/blog/posts/`, params))
      .then((res) => res.json())
      .then((data) => setPosts(data.results));
  }, [params]);

  // …
};
```

```
Компонент шлёт запросы без остановки (Network: сотни GET /blog/posts/).
Объясни по шагам, почему эффект срабатывает снова и снова.
Предложи два способа исправить и скажи, какой лучше и почему.
"""
<код компонента>
"""
```

Суть ответа:

```
1. Рендер → создаётся НОВЫЙ объект params
2. React сравнивает зависимости через Object.is: {…} !== {…} → эффект запускается
3. Ответ пришёл → setPosts(новый массив) → новый рендер → шаг 1

Исправление А: собрать params внутри эффекта, в зависимостях — [search]
Исправление Б: const params = useMemo(() => ({ limit: 10, search }), [search])
А проще: меньше кода, зависимость видна сразу.
```

> Линтер (`react-hooks/exhaustive-deps`) пишет об этом сам: «The 'params' object makes the dependencies of useEffect Hook change on every render». В нашем блоге запросы идут через RTK Query — он сравнивает аргументы по значению, поэтому такой проблемы нет.

### Приёмы для отладки

| Приём | Промпт |
|---|---|
| Сначала причина | «Код пока не меняй. Объясни, почему так происходит» |
| Несколько гипотез | «Назови 3 возможные причины, от самой вероятной. Для каждой — как проверить: какой `console.log` или breakpoint поставить» |
| Пройти по коду | «Пройди по коду построчно при `page = 1`: какие значения у переменных?» |
| Разница окружений | «Почему работает локально, но не в production?», «Почему ломается только после F5?» |
| Что изменилось | «Вот `git diff` с момента, когда работало. Какое изменение могло вызвать баг?» |
| Такие же ошибки | «Где ещё в проекте может быть такая же ошибка?» — агенту, который видит весь проект |

### Исправление или маскировка

Модель любит «чинить» так, чтобы ошибка просто перестала быть видна. Такие правки отклоняем и спрашиваем причину:

| AI предлагает | Что на самом деле |
|---|---|
| `post?.title ?? ''` везде подряд | ошибка исчезла, но пост так и не загрузился. Почему данных нет? |
| `as any`, `// @ts-ignore` | TypeScript предупреждал о настоящей проблеме |
| `// eslint-disable-next-line react-hooks/exhaustive-deps` | эффект будет работать со старыми данными |
| пустой `catch {}` | ошибка по-прежнему случается, но мы о ней не узнаем |
| `setTimeout(…, 100)`, «чтобы успело» | гонка, которая вернётся на медленном интернете |
| `key={Math.random()}` | компонент пересоздаётся на каждом рендере: теряет состояние и фокус |

### Отладка с агентом

Агент в Cursor, Copilot или Claude Code сам читает файлы и запускает команды. Даём ему задачу по шагам:

```
Баг: на /posts первая страница начинается с 11-го поста.
1. Найди причину и объясни её. Код пока не меняй.
2. Напиши тест, который воспроизводит баг. Запусти — он должен упасть.
3. Исправь код минимально. Запусти все тесты — должны пройти.
```

Тест, который получается на шаге 2 (лежит в проекте; `makePosts` — фабрика моковых постов из 14.5):

```tsx
// src/pages/PostsPage/PostsPage.test.tsx
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { PostsPage } from './PostsPage';
import { API, server } from '../../test/server';
import { renderWithProviders } from '../../test/render';
import { makePosts } from '../../test/factories';

// «Сервер» с 25 постами: честно режет список по limit и offset из адреса
const mockPostsServer = () => {
  const posts = makePosts(25);

  server.use(
    http.get(`${API}/blog/posts/`, ({ request }) => {
      const url = new URL(request.url);
      const limit = Number(url.searchParams.get('limit') ?? 10);
      const offset = Number(url.searchParams.get('offset') ?? 0);

      return HttpResponse.json({
        count: posts.length,
        next: null,
        previous: null,
        results: posts.slice(offset, offset + limit),
      });
    }),
  );

  return posts;
};

describe('PostsPage: пагинация', () => {
  it('первая страница начинается с первого поста', async () => {
    const posts = mockPostsServer();
    renderWithProviders(<PostsPage />, { route: '/posts' });

    expect(await screen.findByText(posts[0].title)).toBeInTheDocument();
    expect(screen.queryByText(posts[10].title)).not.toBeInTheDocument();
  });

  it('вторая страница начинается с 11-го поста', async () => {
    const posts = mockPostsServer();
    renderWithProviders(<PostsPage />, { route: '/posts?page=2' });

    expect(await screen.findByText(posts[10].title)).toBeInTheDocument();
    expect(screen.queryByText(posts[0].title)).not.toBeInTheDocument();
  });
});
```

С `offset: LIMIT * page` оба теста падают, с `LIMIT * (page - 1)` — проходят.

> Если раньше работало, а теперь нет и непонятно, какой коммит виноват, поможет `git bisect`: git сам перебирает коммиты половинным делением, вы только отвечаете «хороший» или «плохой». Diff найденного коммита отдаём AI с вопросом «что здесь могло вызвать баг?».

---

## 14.2. AI пишет unit-тесты

Писать тесты — та работа, которую AI делает хорошо: шаблонный код, много похожих сценариев. Но и ошибается он здесь незаметно: тест зелёный, а проверяет не то.

### Порядок работы

1. **Сначала список сценариев**, без кода. Его легко прочитать и поправить.
2. **Потом код** — по утверждённому списку.
3. **Запускаем:** `npx vitest run`.
4. **Ломаем код** и убеждаемся, что тест падает. Не упал — тест ничего не проверяет.
5. **Читаем тесты** так же внимательно, как любой код от AI.

### Пример: функции из `src/shared/jwt.ts`

```
Напиши unit-тесты на Vitest для src/shared/jwt.ts.
Сначала только список сценариев: что проверяем и почему. Код пока не пиши.
Обязательно: граничные случаи и испорченные данные.
"""
<код jwt.ts>
"""
```

Ответ — список, который мы проверяем глазами:

```
decodeJwt
  1. корректный токен → payload
  2. кириллица в payload (ради неё в коде TextDecoder)
  3. строка без точек → null
  4. payload не base64 → null
  5. payload — base64, но не JSON → null
isTokenExpired
  6. токен живёт ещё час → false
  7. токен уже истёк → true
  8. до конца 5 секунд, запас по умолчанию 10 → true
  9. тот же токен, запас 0 → false
  10. мусор вместо токена → true
```

Сценарии хорошие. Даём ещё два указания и просим код:

```
Сценарии подходят, пиши код.
- Время замораживай через vi.useFakeTimers и vi.setSystemTime.
- Токены собирай вспомогательной функцией прямо в тесте, без библиотек.
```

```ts
// src/shared/jwt.test.ts
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { decodeJwt, isTokenExpired } from './jwt';

// Собираем токен: header.payload.signature, части — в base64url.
// Подпись не настоящая: decodeJwt её не проверяет
const toBase64Url = (data: object) => {
  const bytes = new TextEncoder().encode(JSON.stringify(data)); // UTF-8, чтобы работала кириллица
  const base64 = btoa(String.fromCharCode(...bytes));
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const makeToken = (payload: object) =>
  `${toBase64Url({ alg: 'HS256', typ: 'JWT' })}.${toBase64Url(payload)}.signature`;

const NOW = new Date('2026-01-01T12:00:00Z');
const nowSec = NOW.getTime() / 1000;

describe('decodeJwt', () => {
  it('возвращает payload корректного токена', () => {
    const payload = { token_type: 'access', exp: 2000, iat: 1000, jti: 'abc', user_id: 7 };

    expect(decodeJwt(makeToken(payload))).toEqual(payload);
  });

  it('читает кириллицу в payload', () => {
    const token = makeToken({ user_id: 1, name: 'Иван' });

    expect(decodeJwt(token)).toMatchObject({ name: 'Иван' });
  });

  it('возвращает null для строки без точек', () => {
    expect(decodeJwt('not-a-token')).toBeNull();
  });

  it('возвращает null, если payload не base64', () => {
    expect(decodeJwt('aaa.%%%.bbb')).toBeNull();
  });

  it('возвращает null, если payload не JSON', () => {
    expect(decodeJwt(`aaa.${btoa('hello')}.bbb`)).toBeNull();
  });
});

describe('isTokenExpired', () => {
  // «замораживаем» Date.now(), иначе результат зависит от того, когда запущен тест
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('false, если токен живёт ещё час', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec + 3600 }))).toBe(false);
  });

  it('true, если токен уже истёк', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec - 1 }))).toBe(true);
  });

  it('true, если до конца меньше запаса в 10 секунд', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec + 5 }))).toBe(true);
  });

  it('false для того же токена при запасе 0', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec + 5 }), 0)).toBe(false);
  });

  it('true для испорченного токена', () => {
    expect(isTokenExpired('garbage')).toBe(true);
  });
});
```

### Проверяем, что тест ловит баги

В `jwt.ts` временно уберём запас:

```ts
// было:  return payload.exp * 1000 < Date.now() + marginSec * 1000;
return payload.exp * 1000 < Date.now();
```

`npx vitest run src/shared/jwt` → тест «true, если до конца меньше запаса в 10 секунд» падает. Значит, тест действительно проверяет запас. Возвращаем код обратно.

> Этот приём называется **мутационным тестированием**: портим код и смотрим, заметят ли тесты. Для больших проектов есть инструменты, которые делают это автоматически, например Stryker.

### Тесты для компонентов

Промпт для компонента — с рендером через `renderWithProviders` и сетью через MSW — разобран в главе 13 (13.3, пример 5). Главное: перечислить сценарии и попросить искать элементы **по роли и тексту**, как их видит пользователь.

### Что не так с тестами от AI

| Признак | Пример | Чем плохо |
|---|---|---|
| Тест проверяет мок | замокали `decodeJwt`, проверяем, что `decodeJwt` вернул то, что замокали | настоящий код не выполняется вообще |
| Слабая проверка | `expect(result).toBeDefined()` | пройдёт почти с любым результатом |
| Повторяет реализацию | `expect(offset).toBe(LIMIT * (page - 1))` | ошибка в формуле повторится в тесте. Пишите готовые числа: `toBe(10)` |
| Ищет по классам и `data-testid` | `container.querySelector('.card')` | ломается при смене вёрстки, хотя для пользователя всё работает |
| Снимок всего подряд | `toMatchSnapshot()` на всю страницу | любое изменение ломает снимок, его обновляют не глядя |
| Зависит от времени и порядка | `new Date()` без фейковых таймеров, общий `let` между тестами | сегодня проходит, завтра нет |
| «Починил» тест | тест упал — AI ослабил проверку или поменял ожидаемое значение | спрятал баг в коде |

Если тест упал, не просите «почини тест». Спросите:

```
Тест падает с этой ошибкой. Ни тест, ни код пока не меняй.
Скажи, кто прав — тест или код — и почему.
"""
<вывод vitest>
"""
```

---

## 14.3. AI объясняет чужой код

Новый проект, код коллеги, библиотека, свой код полугодовой давности — AI экономит часы на чтении. Чем точнее сказать, **что вы уже знаете** и **что именно непонятно**, тем полезнее ответ.

### Пример: `baseApi.ts`

В `src/store/api/baseApi.ts` — функция `baseQueryWithReauth`: обновление токена под mutex. Без подготовки читать тяжело.

```
Я знаю React и fetch, но не знаю RTK Query и async-mutex.
Объясни код src/store/api/baseApi.ts:
1. В трёх предложениях: зачем этот файл.
2. По шагам: что происходит, когда два запроса одновременно получают 401.
3. Что сломается, если убрать mutex?
Ссылайся на имена функций и переменных.
"""
<код baseApi.ts>
"""
```

Суть ответа на пункты 2 и 3:

```
Запрос A → 401 → mutex свободен, токен тот же → runExclusive(refreshTokens)
Запрос B → 401 → mutex занят → waitForUnlock() … ждёт A
                 ↓
refreshTokens сохранил новый access → mutex свободен → A и B повторяются с новым токеном

Без mutex оба запроса отправят refresh одновременно. Если сервер выдаёт
новый refresh и отзывает старый, второй запрос получит 401 → tokens.clear()
→ пользователя выкинет на /login, хотя он ничего не делал.
```

Объяснение — гипотеза, пока вы её не проверили. Поставьте `console.log` в `refreshTokens` и откройте две вкладки с протухшим токеном: refresh должен уйти один раз.

### Полезные вопросы

| Задача | Вопрос |
|---|---|
| Первое знакомство | «Объясни в трёх предложениях, потом подробно» |
| Поток данных | «Пройди по сценарию: пользователь нажал "Лайк" — какие файлы и функции срабатывают по порядку?» Лучше агенту, который видит весь проект |
| Зачем этот код | «Что сломается, если убрать эту строку?» |
| Сложные связи | «Нарисуй схему в Mermaid» — такие схемы показывают GitHub и VS Code |
| Регулярки | «Разбери регулярное выражение по символам»: `/-/g`, `/=+$/`, `/^\d{4}-\d{2}-\d{2}$/` |
| Перед правкой | «Какие тут неочевидные места и подводные камни?» |
| Новые слова | «Объясни термины: mutex, race condition» |

### Знакомство с проектом целиком

Агенту в редакторе можно дать весь проект:

```
Изучи проект и опиши его для нового разработчика:
- точки входа и провайдеры;
- маршруты и какие страницы защищены;
- где хранится состояние и как идут запросы к API;
- как устроена авторизация.
Для каждого пункта — пути к файлам. Если что-то не нашёл — так и напиши.
```

Получится хороший черновик для `AGENTS.md` / `CLAUDE.md` (13.6) и раздела «Структура» в README.

> AI видит код, но не знает историю: **почему** сделано именно так, он может только угадывать. Историю смотрите в `git log -p -- путь/к/файлу`, `git blame` и описаниях pull request. Уверенный тон ответа — не доказательство: спросите «в каком месте кода это видно?».

---

## 14.4. Техническая документация

Документацию не любят писать, а AI пишет её быстро и аккуратно. Но фактов о проекте и причин решений он не знает — их даёте вы.

| Что | Для кого | Что попросить у AI |
|---|---|---|
| JSDoc над функцией | тот, кто её вызывает. VS Code показывает при наведении | «Напиши JSDoc: что делает, параметры, что возвращает, пример» |
| Комментарий в коде | тот, кто будет править | «Объясни в комментарии, **почему** так, а не что делает» |
| README | новый разработчик, проверяющий | «README по фактам из файлов проекта» |
| `AGENTS.md` / `CLAUDE.md` | AI-ассистенты и люди | см. 13.6 |
| Сообщение коммита, описание PR | ревьюер и вы через полгода | «по этому diff» |
| CHANGELOG | команда и пользователи | «по списку коммитов между двумя версиями» |

### JSDoc

```
Напиши JSDoc для хука useDebounce: что делает, когда использовать,
параметры, что возвращает, короткий пример. На русском.
"""
<код useBebounce.ts>
"""
```

```ts
/**
 * Возвращает `value` с задержкой: новое значение появляется, только когда
 * `value` не менялось `delay` мс. Подходит для поиска — запрос уходит
 * после паузы в наборе, а не на каждую букву.
 *
 * @param value — значение, которое нужно «притормозить», обычно текст из поля ввода
 * @param delay — пауза в мс, по умолчанию 500
 * @returns последнее значение, которое продержалось `delay` мс
 *
 * @example
 * const [search, setSearch] = useState('');
 * const debounced = useDebounce(search, 300);
 * useBlogPostsListQuery({ search: debounced });
 */
export const useDebounce = <T>(value: T, delay = 500): T => {
```

Пример хорошей JSDoc в проекте уже есть — над `buildQs` в `src/shared/build-qs.ts`.

### Комментарии: «почему», а не «что»

```ts
// ❌ «Что» — и так видно из кода
// увеличиваем лайки на 1
state.reactions[id].likes += 1;

// ✅ «Почему» — этого из кода не понять
// Протухший токен не шлём: simplejwt отвечает 401 даже на публичные ручки
if (access && !isTokenExpired(access, 0)) {
```

Попросите AI «прокомментировать код» — получите первый вариант на каждой строке. Просите только неочевидные места и причины.

### README

```
Напиши README.md для проекта react-blog.
Факты бери только из файлов: package.json, vite.config.ts, .env.example,
Dockerfile, docker-compose.yml, src/App.tsx.
Разделы: о проекте (2–3 предложения), стек, запуск локально, переменные окружения,
команды npm, запуск в Docker, структура папок, тесты.
Чего нет в файлах — не придумывай, пиши «TODO: уточнить».
```

После генерации **выполните каждую команду из README**. Выдуманная команда или переменная окружения в документации хуже, чем её отсутствие.

### Сообщение коммита и описание PR

```bash
git diff --staged   # что попадёт в коммит
```

```
Напиши сообщение коммита по этому diff.
Первая строка — до 72 символов, что сделано.
Ниже списком — что изменено и зачем.
"""
<вывод git diff --staged>
"""
```

```
Исправить смещение пагинации в ленте постов

- offset считался как LIMIT * page, и первая страница пропускала
  10 постов; теперь LIMIT * (page - 1)
- добавлен тест на первую и вторую страницу ленты
```

В VS Code с Copilot сообщение генерирует кнопка со звёздочками в поле коммита (Source Control). **Зачем** сделано изменение, AI из diff не узнает — допишите сами.

### Правила

- Документация меняется вместе с кодом. Поменяли поведение — «обнови README и JSDoc под этот diff».
- Причины решений и договорённости команды знаете только вы — дайте их в промпте.
- Каждый факт проверяем: команды запускаем, пути открываем.
- Короче — лучше. Три точных абзаца полезнее трёх страниц общих слов.

---

## 14.5. Моковые данные и JSON

**Моки** — ненастоящие данные, которые выглядят как настоящие. Нужны, чтобы:

- верстать, пока бэкенд не готов;
- писать тесты без сервера;
- проверить крайние случаи: длинный заголовок, пустой список, пост без картинки;
- показать прототип.

### Способ 1. JSON по типу

```
Сгенерируй JSON-массив из 6 постов по этому типу:
"""
export type PostRead = {
  id: number;
  image: string;
  text: string;
  date?: string;
  lesson_num: number;
  title: string;
  description: string;
  author: number;
};
"""
Требования:
- темы постов — фронтенд-разработка, тексты на русском;
- id уникальные, date — YYYY-MM-DD, 2025–2026 год;
- image — https://picsum.photos/seed/<id>/640/360;
- среди постов: один с заголовком длиннее 150 символов, один с пустым
  description, один без поля date, один с эмодзи в заголовке;
- только валидный JSON: без комментариев и висящих запятых.
```

```json
[
  {
    "id": 1,
    "image": "https://picsum.photos/seed/1/640/360",
    "text": "Разбираем, как работает useEffect и почему эффект срабатывает дважды в режиме разработки.",
    "date": "2026-03-12",
    "lesson_num": 3,
    "title": "useEffect без магии",
    "description": "Жизненный цикл компонента на примерах",
    "author": 4
  },
  {
    "id": 2,
    "image": "https://picsum.photos/seed/2/640/360",
    "text": "Короткая заметка о том, как настроить алиас @ в Vite и TypeScript.",
    "lesson_num": 12,
    "title": "🚀 Алиасы в Vite за пять минут",
    "description": "",
    "author": 2
  }
]
```

Вставляем в `.ts`-файл с `satisfies` — TypeScript проверит каждое поле:

```ts
// src/mocks/posts.ts
import type { Post } from '../types/post';

export const MOCK_POSTS = [
  // … JSON от AI
] satisfies Post[];
```

Если модель напишет `lessonNum` вместо `lesson_num` или забудет поле, сборка покажет ошибку: `'lessonNum' does not exist in type 'PostRead'. Did you mean to write 'lesson_num'?`

### Способ 2. Фабрика для тестов

Для тестов удобнее не готовый JSON, а **функция, которая создаёт объект**. В тесте задаём только то, что для него важно:

```
Напиши фабрику makePost(overrides) для тестов по типу Post (src/types/post.ts):
правдоподобные значения по умолчанию, id растёт автоматически,
поля из overrides перекрывают значения по умолчанию.
И makePosts(count, overrides). Без сторонних библиотек.
```

```ts
// src/test/factories.ts
import type { Post } from '../types/post';

let nextId = 1;

// Пост с правдоподобными значениями по умолчанию. В тесте задаём только то, что важно:
// makePost({ title: 'Очень длинный заголовок…' })
export const makePost = (overrides: Partial<Post> = {}): Post => {
  const id = nextId++;

  return {
    id,
    title: `Пост №${id}`,
    text: `Текст поста №${id}`,
    description: '',
    image: `https://picsum.photos/seed/post-${id}/640/360`,
    date: '2026-01-15',
    lesson_num: id,
    author: 1,
    ...overrides,
  };
};

export const makePosts = (count: number, overrides: Partial<Post> = {}) =>
  Array.from({ length: count }, () => makePost(overrides));
```

```ts
makePost({ title: 'А'.repeat(200) }); // очень длинный заголовок
makePost({ date: undefined });        // пост без даты
makePosts(25);                        // 25 постов для пагинации — см. тест в 14.1
```

> Нужны правдоподобные имена, тексты и даты в больших количествах — есть библиотека `@faker-js/faker`. Для наших задач хватает фабрики.

### Способ 3. Моковый сервер

Мок ответа API с поиском и пагинацией — обработчик MSW. Пример — `mockPostsServer` в тесте из 14.1. Промпт:

```
Напиши обработчик MSW для GET ${API}/blog/posts/.
Ответ — { count, next, previous, results }, как в PaginatedPostList.
Учитывай limit, offset и search (поиск по title без учёта регистра).
Данные — makePosts(25) из src/test/factories.ts.
```

> Тот же обработчик работает и в браузере (`msw/browser`): можно делать интерфейс, пока бэкенд не готов.

### Подводные камни

| Проблема | Как выглядит | Как поймать |
|---|---|---|
| Невалидный JSON | комментарии, висящие запятые, одинарные кавычки, `undefined` | VS Code подсветит ошибку в `.json`-файле, или `node -e "JSON.parse(require('fs').readFileSync('posts.json', 'utf8'))"` |
| Поля не по типу | `lessonNum` вместо `lesson_num`, строка вместо числа | `satisfies Post[]` |
| Дубли id | два поста с `id: 3` | попросите проверить или используйте фабрику |
| Сбой на объёме | просили 100 записей — пришло 37, записи повторяются | не JSON в чате, а фабрика или скрипт: `makePosts(100)` |
| Битые картинки | выдуманные ссылки | `picsum.photos`, `placehold.co` или файлы в `public/` |
| Реальные люди | настоящие имена, телефоны, email | только вымышленные данные, email — на `example.com` |
| Разные форматы дат | `2026-01-15` и `15.01.2026` вперемешку | укажите формат в промпте |

### Полезные запросы

| Задача | Промпт |
|---|---|
| Тип по JSON | «Вот ответ сервера из Network — сделай TypeScript-тип. Какие поля могут быть `null` или отсутствовать?» |
| JSON по типу | «Сделай 5 объектов по этому типу, включая крайние случаи» |
| Конвертация | «Преврати эту CSV-таблицу в JSON-массив», «сделай из JSON таблицу Markdown» |
| Пустые и ошибочные ответы | «Какие ответы может вернуть этот эндпоинт? Сделай мок для пустого списка, 401 и 500» |

> В нашем проекте типы ответов уже есть — их генерирует `npm run api:generate` из Swagger. Тип, который AI сделал по одному примеру ответа, может не знать про `null` и необязательные поля. Когда есть схема API — берём типы из неё.

---

## 14.6. Практика

1. **Найдите баг с AI.** Таймер останавливается на 1:

   ```tsx
   const [seconds, setSeconds] = useState(0);

   useEffect(() => {
     const id = setInterval(() => setSeconds(seconds + 1), 1000);
     return () => clearInterval(id);
   }, []);
   ```

   Попросите сначала объяснить причину, потом два способа исправить. Спросите, какой лучше и почему.

2. **Тесты.** Попросите AI тесты для `useCounter` (`src/hooks/index.ts`, понадобится `renderHook` из Testing Library). Сначала список сценариев. Потом сломайте проверку `max` и убедитесь, что тесты падают.
3. **Чужой код.** Попросите объяснить `src/store/api/baseApi.ts` по промпту из 14.3. Проверьте одно утверждение из ответа с помощью `console.log` или breakpoint.
4. **Документация.** Сгенерируйте JSDoc для `decodeJwt` и `useCounter`. Сгенерируйте README по промпту из 14.4 и выполните каждую команду из него.
5. **Моки.** Сгенерируйте 6 постов по промпту из 14.5, вставьте в `src/mocks/posts.ts` с `satisfies Post[]` и выведите в ленте. Какой пост ломает вёрстку?
6. **Тест ловит баг.** Запустите `npx vitest run src/pages/PostsPage`, затем замените в `PostsPage.tsx` `LIMIT * (page - 1)` на `LIMIT * page`. Отдайте вывод упавшего теста AI и попросите объяснить, что он означает. Верните код обратно.

**Решение задачи 1 (для самопроверки):**

Функция внутри `setInterval` создана при первом рендере и навсегда «запомнила» `seconds = 0`. Каждую секунду она вызывает `setSeconds(0 + 1)`. Это называется **устаревшее замыкание** (stale closure).

```tsx
// Лучше: функциональное обновление — React передаёт актуальное значение
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id);
}, []);
```

Вариант с `[seconds]` в зависимостях тоже работает, но каждую секунду удаляет и создаёт интервал заново.

---

## 14.7. Частые ошибки

- **«Почини» без «почему»** — AI прячет симптом: `?.`, `as any`, пустой `catch`. Баг остаётся и возвращается в другом месте.
- **Спрашиваем, не воспроизведя баг** — без точных шагов и улик модель гадает.
- **Кусок кода без контекста** — ошибка часто в другом файле: в хуке, slice, ответе API. Покажите связанные файлы или дайте задачу агенту.
- **Первая гипотеза — сразу в код** — сначала проверьте её `console.log`, breakpoint или вкладкой Network.
- **Тест «починили», ослабив проверку** — тест зелёный, баг на месте. Спрашиваем «кто прав: тест или код?».
- **Тесты, которые не падают** — не проверили, что тест ловит поломку. Ломаем код — тест должен упасть.
- **Тесты повторяют реализацию** — ожидаемое значение считается той же формулой, что и в коде. Пишите готовые числа.
- **Объяснению верим на слово** — AI уверенно объясняет и неправильно. Ищем подтверждение в коде и запуском.
- **Выдуманные факты в документации** — команды, переменные окружения, пути, которых нет. Каждую команду выполняем.
- **Комментарий к каждой строке** — шум. Комментируем только «почему».
- **Невалидный JSON и сотни записей через чат** — проверяем `JSON.parse` и `satisfies`, большие объёмы делаем фабрикой.
- **Реальные данные в чате и моках** — данные пользователей и рабочие токены не отправляем. Моки — только вымышленные.

---

# Глава 15. Структуры данных и алгоритмы

Один и тот же список из миллиона товаров можно обрабатывать долю секунды, а можно несколько часов. Разница — в том, как хранить данные и как по ним ходить. В этой главе разберём основные структуры данных, научимся оценивать скорость кода и решим 13 задач из реальной жизни: от списка гостей до маршрута в метро.

## 15.1. Big O: как оценить скорость кода

Секундомером скорость кода измерить трудно: на разных компьютерах получится разное время. Поэтому считают иначе: **как растёт число действий, когда данных становится больше**. Эту запись называют Big O, `n` в ней — количество данных.

Представьте, что ищете номер друга в телефонной книге:

- друг записан на быстром наборе — одно действие, сколько бы ни было контактов: **O(1)**;
- книга по алфавиту, открываем посередине и отбрасываем лишнюю половину: **O(log n)**;
- контакты вперемешку, читаем подряд: **O(n)**;
- сравниваем каждый контакт с каждым, чтобы найти дубли: **O(n²)**.

| Сложность | Название | Действий при n = 1 000 000 | Пример |
|---|---|---|---|
| `O(1)` | константная | 1 | `arr[5]`, `map.get(key)` |
| `O(log n)` | логарифмическая | ≈ 20 | бинарный поиск |
| `O(n)` | линейная | 1 000 000 | один цикл, `find`, `includes` |
| `O(n log n)` | линейно-логарифмическая | ≈ 20 000 000 | сортировка |
| `O(n²)` | квадратичная | 1 000 000 000 000 | цикл внутри цикла |

Если компьютер делает 100 миллионов простых действий в секунду, `O(n)` на миллионе элементов займёт сотую долю секунды, а `O(n²)` — почти три часа.

### Как считать

```js
// O(n): один проход
const sum = (prices) => {
  let total = 0;
  for (const price of prices) total += price;
  return total;
};

// O(n²): для каждого элемента снова проходим массив
const hasDuplicatesSlow = (items) =>
  items.some((item, i) => items.indexOf(item) !== i);

// O(n): Set помнит, что уже видели
const hasDuplicates = (items) => new Set(items).size !== items.length;
```

1. **Циклы друг за другом складываем**, оставляем самый медленный: `O(n) + O(n²)` → `O(n²)`.
2. **Циклы друг в друге умножаем**: `O(n)` внутри `O(n)` → `O(n²)`.
3. **Числа отбрасываем**: `O(2n)` → `O(n)`. Важен рост, а не точное количество.
4. **Ищем скрытые циклы**: `includes`, `indexOf`, `find`, `filter`, `[...arr]` — каждый проходит массив.

> Память считают так же. `hasDuplicates` быстрее, но хранит `Set` размером до `n` — это `O(n)` памяти. Частый обмен: тратим память, чтобы выиграть время.

---

## 15.2. Список (List): массив и связный список

**Список** — данные, которые идут по порядку. Хранить их можно двумя способами.

**Массив** — места в кинотеатре: все рядом и пронумерованы. Место № 50 находим сразу. Но чтобы вставить кого-то в начало ряда, пересесть должны все.

**Связный список** — квест с записками: в каждой записке сказано, где лежит следующая. Чтобы дойти до пятой, нужно прочитать первые четыре. Зато добавить записку в начало легко: старые трогать не нужно.

```
Массив:          [ A ][ B ][ C ][ D ]
                   0    1    2    3

Связный список:  A → B → C → D → null
```

| Действие | Массив | Связный список |
|---|---|---|
| Взять элемент по номеру | `O(1)` | `O(n)` |
| Добавить в начало | `O(n)` — `unshift` | `O(1)` |
| Удалить из начала | `O(n)` — `shift` | `O(1)` |
| Добавить в конец | `O(1)` — `push` | `O(1)`, если помним последний |
| Найти по значению | `O(n)` | `O(n)` |

Связного списка в JavaScript нет, но его легко собрать из объектов:

```js
const list = { value: 'A', next: { value: 'B', next: { value: 'C', next: null } } };

let node = list;
while (node) {
  console.log(node.value); // A, B, C
  node = node.next;
}
```

> В обычном коде почти всегда берём массив. Связный список нужен как деталь других структур — например, очереди из следующего раздела.

---

## 15.3. Стек и очередь

Обе структуры ограничивают, **откуда можно взять элемент**.

- **Стек** — стопка тарелок. Положили сверху, взяли сверху: последним пришёл — первым ушёл (LIFO, last in — first out).
- **Очередь** — касса в магазине. Кто раньше встал, того раньше обслужат: первым пришёл — первым ушёл (FIFO, first in — first out).

### Стек

Подходит обычный массив: `push` и `pop` работают за `O(1)`.

```js
const actions = [];
actions.push('написал текст');
actions.push('сделал жирным');
actions.push('удалил абзац');

actions.pop();   // 'удалил абзац' — это Ctrl+Z
actions.at(-1);  // 'сделал жирным' — посмотреть верхний, не доставая
```

Где встречается: `Ctrl+Z`, кнопка «Назад» в браузере, стек вызовов функций (call stack) — его мы видим в stack trace ошибки.

### Очередь

Массив с `push` и `shift` работает, но `shift` в общем случае сдвигает все оставшиеся элементы — это `O(n)`. Для коротких очередей не страшно, для длинных лучше очередь на связном списке:

```js
// algorithms/structures.mjs
export class Queue {
  #head = null; // кто первый
  #tail = null; // кто последний
  size = 0;

  // Встать в конец очереди
  enqueue(value) {
    const node = { value, next: null };
    if (this.#tail) this.#tail.next = node;
    else this.#head = node;
    this.#tail = node;
    this.size++;
  }

  // Забрать первого
  dequeue() {
    if (!this.#head) return undefined;
    const { value, next } = this.#head;
    this.#head = next;
    if (!next) this.#tail = null;
    this.size--;
    return value;
  }
}
```

Где встречается: печать документов, отправка сообщений в чате, очередь задач в event loop.

---

## 15.4. Хэш-таблица, Map и Set

**Хэш-таблица** — гардероб в театре. Отдали куртку — получили номерок. Обратно гардеробщик не перебирает все куртки, а сразу идёт к нужному крючку.

Вместо номерка у хэш-таблицы **хэш-функция**: превращает ключ в номер ячейки.

```
'яблоко' → хэш-функция → 2
'молоко' → хэш-функция → 0

ячейки:  0: молоко → 90   1: пусто   2: яблоко → 45
```

Два ключа могут попасть в одну ячейку — это **коллизия**. Тогда в ячейке хранится несколько пар, и среди них ищут нужную. При хорошей хэш-функции такое случается редко, поэтому поиск, добавление и удаление в среднем занимают `O(1)`.

Свою хэш-таблицу писать не нужно: в JavaScript есть `Map` и `Set`.

### Map: ключ → значение

```js
const prices = new Map([['яблоко', 45], ['молоко', 90]]);

prices.set('хлеб', 60);
prices.get('молоко'); // 90
prices.get('сыр');    // undefined
prices.has('хлеб');   // true
prices.delete('хлеб');
prices.size;          // 2

for (const [name, price] of prices) console.log(name, price);
```

| | Обычный объект | `Map` |
|---|---|---|
| Ключи | строки и символы | любые: числа, объекты, функции |
| Размер | `Object.keys(obj).length` | `map.size` |
| Порядок | числовые ключи идут первыми | порядок добавления |
| JSON | сразу | через `Object.fromEntries(map)` |
| Когда брать | объект с известными полями: `user.name` | словарь, где ключи появляются по ходу работы |

### Set: только уникальные значения

```js
const tags = new Set(['react', 'css', 'react']);

tags.size;         // 2 — дубль не добавился
tags.has('css');   // true, O(1). У массива includes — O(n)
tags.add('vite');
const list = [...tags]; // обратно в массив
```

> Объекты `Map` и `Set` сравнивают по ссылке, а не по содержимому: `new Set([{ id: 1 }, { id: 1 }]).size` равно 2. Чтобы убрать дубли объектов, кладите в `Set` их `id`.

---

## 15.5. WeakMap

`Map` держит свои ключи крепко: пока объект лежит в `Map`, сборщик мусора его не удалит. `WeakMap` держит слабо: если на объект больше никто не ссылается, его можно удалить из памяти вместе с записью.

Жизненный пример — стикер на коробке. Коробку выбросили — стикер ушёл вместе с ней, отдельно убирать его не нужно.

```js
const notes = new WeakMap();
let box = { title: 'Зимние вещи' };

notes.set(box, 'Шапки на дне');
notes.get(box); // 'Шапки на дне'

box = null; // объект больше не нужен — запись тоже может исчезнуть
```

| | `Map` | `WeakMap` |
|---|---|---|
| Ключи | любые | объекты (и незарегистрированные символы), но не строки и числа |
| Перебор и `size` | есть | нет |
| Удаляет ненужные записи | нет, только вручную | да, вместе с ключом |
| Когда брать | обычный словарь | данные «в придачу» к объекту: кэш, метки, приватная информация |

> Когда именно сработает сборщик мусора, предсказать нельзя. Поэтому у `WeakMap` нет ни `size`, ни перебора.

---

## 15.6. Деревья

**Дерево** — структура, где у каждого элемента (узла) могут быть «дети». Самый верхний узел — **корень**, узлы без детей — **листья**.

Деревья вокруг нас: папки на диске, DOM-разметка, комментарии с ответами, меню с подменю, компоненты React.

```js
const folder = {
  name: 'Проект',
  children: [
    { name: 'src', children: [
      { name: 'App.tsx', children: [] },
      { name: 'main.tsx', children: [] },
    ] },
    { name: 'package.json', children: [] },
  ],
};
```

### Обход в глубину (DFS)

Идём по ветке до конца, потом возвращаемся. Удобно писать рекурсией: функция делает работу для узла и вызывает себя для детей.

```js
const printTree = (node, level = 0) => {
  console.log('  '.repeat(level) + node.name);
  for (const child of node.children) printTree(child, level + 1);
};

printTree(folder);
// Проект
//   src
//     App.tsx
//     main.tsx
//   package.json
```

### Обход в ширину (BFS)

Идём по уровням: сначала корень, затем все его дети, затем внуки. Нужна очередь.

```js
const listByLevels = (root) => {
  const names = [];
  const queue = new Queue(); // из 15.3
  queue.enqueue(root);

  while (queue.size > 0) {
    const node = queue.dequeue();
    names.push(node.name);
    for (const child of node.children) queue.enqueue(child);
  }
  return names;
};

listByLevels(folder);
// ['Проект', 'src', 'package.json', 'App.tsx', 'main.tsx']
```

Оба обхода заходят в каждый узел один раз — `O(n)`.

### Двоичное дерево поиска

У каждого узла не больше двух детей: **слева меньше, справа больше**. На каждом шаге поиска отбрасываем половину дерева.

```
        50
      /    \
    30      70
   /  \    /  \
  20  40  60  80

Ищем 60: 50 → больше, вправо → 70 → меньше, влево → 60. Три шага
```

Поиск занимает `O(log n)`, если дерево сбалансировано. Если добавлять числа по возрастанию, дерево вытянется в цепочку, и поиск станет `O(n)`.

---

## 15.7. Куча (Heap)

**Куча** — дерево, в котором самый важный элемент всегда наверху. Работает как приёмный покой: первым идёт не тот, кто раньше пришёл, а тот, кому срочнее нужна помощь. Очередь с таким правилом называют **очередью с приоритетом**.

Правило min-кучи: **родитель не больше своих детей**. Порядок между соседями не важен, поэтому поддерживать кучу дешевле, чем полностью отсортированный массив.

```
        1
      /   \
     3     2          в массиве: [1, 3, 2, 7, 5]
    / \
   7   5

дети элемента i:     2i + 1 и 2i + 2
родитель элемента i: (i - 1) / 2, округляем вниз
```

| Действие | Отсортированный массив | Куча |
|---|---|---|
| Посмотреть самый важный | `O(1)` | `O(1)` |
| Добавить | `O(n)` | `O(log n)` |
| Забрать самый важный | `O(1)` с конца | `O(log n)` |

```js
// algorithms/structures.mjs
export class Heap {
  #items = [];
  #compare;

  // compare как в sort: отрицательное число — a важнее b
  constructor(compare = (a, b) => a - b) {
    this.#compare = compare;
  }

  get size() {
    return this.#items.length;
  }

  peek() {
    return this.#items[0];
  }

  // Кладём в конец и поднимаем, пока элемент важнее родителя
  push(value) {
    this.#items.push(value);
    let i = this.#items.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.#compare(this.#items[i], this.#items[parent]) >= 0) break;
      this.#swap(i, parent);
      i = parent;
    }
  }

  // Забираем верхний, на его место ставим последний и опускаем
  pop() {
    if (this.size === 0) return undefined;
    const top = this.#items[0];
    const last = this.#items.pop();
    if (this.size === 0) return top;

    this.#items[0] = last;
    let i = 0;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let best = i;
      if (left < this.size && this.#compare(this.#items[left], this.#items[best]) < 0) best = left;
      if (right < this.size && this.#compare(this.#items[right], this.#items[best]) < 0) best = right;
      if (best === i) return top;
      this.#swap(i, best);
      i = best;
    }
  }

  #swap(a, b) {
    [this.#items[a], this.#items[b]] = [this.#items[b], this.#items[a]];
  }
}
```

```js
const heap = new Heap();
[5, 1, 8, 3].forEach((n) => heap.push(n));
heap.pop(); // 1
heap.pop(); // 3
```

> Не путайте: «кучей» (heap) называют ещё и область памяти, где JavaScript хранит объекты. С этой структурой данных она никак не связана.

---

## 15.8. Базовые алгоритмы

### Линейный и бинарный поиск

**Линейный поиск** проверяет всё подряд: `find`, `includes`, `indexOf`. Работает на любых данных за `O(n)`.

**Бинарный поиск** — игра «угадай число от 1 до 100». Называем 50, слышим «больше» — и половина чисел отпала. Хватит 7 попыток. Условие одно: **данные отсортированы**.

```js
const binarySearch = (sorted, target) => {
  let left = 0;
  let right = sorted.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (sorted[middle] === target) return middle;
    if (sorted[middle] < target) left = middle + 1; // ищем справа
    else right = middle - 1;                        // ищем слева
  }
  return -1;
};

binarySearch([10, 20, 30, 40, 50], 40); // 3
```

### Сортировка

**Пузырьком** — сравниваем соседей и меняем местами, если стоят неправильно. Просто понять, но медленно: `O(n²)`.

```js
const bubbleSort = (items) => {
  const result = [...items]; // исходный массив не меняем
  for (let end = result.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (result[i] > result[i + 1]) {
        [result[i], result[i + 1]] = [result[i + 1], result[i]];
      }
    }
  }
  return result;
};
```

**Быстрая** — выбираем опорный элемент, раскладываем остальные на «меньше» и «не меньше», с каждой частью повторяем то же самое. В среднем `O(n log n)`, в худшем случае `O(n²)`.

```js
const quickSort = (items) => {
  if (items.length <= 1) return items;
  const [pivot, ...rest] = items;
  const smaller = rest.filter((x) => x < pivot);
  const others = rest.filter((x) => x >= pivot);
  return [...quickSort(smaller), pivot, ...quickSort(others)];
};
```

В работе пользуемся встроенной сортировкой, она работает за `O(n log n)`:

```js
[10, 9, 1].sort();                    // [1, 10, 9] — сравнил как строки!
[10, 9, 1].sort((a, b) => a - b);     // [1, 9, 10]
const sorted = [10, 9, 1].toSorted((a, b) => a - b); // новый массив, исходный цел
```

### Два указателя

Идём по данным с двух мест сразу. Например, проверяем палиндром: один указатель с начала, другой с конца.

```js
const isPalindrome = (word) => {
  let left = 0;
  let right = word.length - 1;
  while (left < right) {
    if (word[left] !== word[right]) return false;
    left++;
    right--;
  }
  return true;
};

isPalindrome('шалаш'); // true
```

---

## 15.9. Что выбрать

| Задача | Структура |
|---|---|
| Хранить по порядку, брать по номеру | массив |
| Убрать дубли, быстро проверить «есть или нет» | `Set` |
| Найти по ключу, посчитать количество | `Map` |
| Кэш или метки для объектов | `WeakMap` |
| Отменить последнее действие, вложенность | стек |
| Обработать в порядке поступления | очередь |
| Всё время брать самое важное | куча |
| Данные с вложенностью | дерево |
| Поиск в отсортированных данных | бинарный поиск |

---

## 15.10. Практика

Заготовки и тесты уже лежат в папке `algorithms` в корне репозитория. Пишите решения в `tasks.mjs`, затем запускайте проверку:

```bash
cd algorithms
node --test                                # все задачи
node --test --test-name-pattern="Задача 1:"  # только первая
```

Сначала все тесты красные — так и должно быть. Классы `Queue` и `Heap` уже готовы, они лежат в `structures.mjs`.

**Порядок работы:** прочитать условие → разобрать пример на бумаге → решить как получится → оценить Big O → подумать, можно ли быстрее.

### Уровень 1. Разминка

#### Задача 1: Гости на вечеринке

Вы пригласили друзей на день рождения. На входе каждого отмечают, но некоторые выходили подышать, и их записали дважды. Верните список приглашённых, которые **так и не пришли**, в порядке приглашения.

```js
missingGuests(['Аня', 'Борис', 'Вера', 'Глеб'], ['Вера', 'Аня', 'Вера']);
// ['Борис', 'Глеб']
```

**Тема:** `Set`. **Цель:** `O(n + m)`, где `n` — приглашённые, `m` — записи на входе.

**Подсказка:** `includes` внутри `filter` — это цикл в цикле.

#### Задача 2: Чек из магазина

Кассир пробивает товары по одному. Соберите чек: сколько раз пробит каждый товар.

```js
countItems(['молоко', 'хлеб', 'молоко', 'яблоко', 'молоко']);
// Map { 'молоко' → 3, 'хлеб' → 1, 'яблоко' → 1 }
```

**Тема:** `Map`. **Цель:** `O(n)`.

**Подсказка:** если товара ещё нет, `get` вернёт `undefined`. Поможет `?? 0`.

#### Задача 3: Горка в аквапарке

Дети стоят в очереди на горку, каждый хочет прокатиться несколько раз. Прокатился — встаёт **в конец очереди**, если ещё хочет. Верните имена в том порядке, в котором дети накатались и ушли. Каждый хочет прокатиться хотя бы раз.

```js
slideOrder([
  { name: 'Аня', rides: 2 },
  { name: 'Борис', rides: 1 },
  { name: 'Вера', rides: 3 },
]);
// ['Борис', 'Аня', 'Вера']
```

**Тема:** очередь. **Цель:** `O(k)`, где `k` — общее число спусков.

**Подсказка:** исходные объекты не меняйте, кладите в очередь новый с `rides - 1`.

### Уровень 2. Уже интереснее

#### Задача 4: Скобки в редакторе кода

VS Code подчёркивает код, если скобка не закрыта. Напишите такую проверку для `()`, `[]` и `{}`. Остальные символы пропускаем.

```js
isBalanced('const a = [1, (2 + 3)];'); // true
isBalanced('foo(bar[0)]');             // false — закрыты не в том порядке
isBalanced('if (a) {');                // false — не закрыта
```

**Тема:** стек. **Цель:** `O(n)`.

**Подсказка:** закрывающая скобка должна подходить к **последней** открытой.

#### Задача 5: Кнопки «Назад» и «Вперёд»

Сделайте историю браузера. `visit` открывает страницу, `back` и `forward` возвращают адрес, на котором мы оказались. Если идти некуда, остаёмся на месте. После `visit` история «вперёд» стирается — проверьте в настоящем браузере.

```js
const history = new BrowserHistory('ya.ru');
history.visit('habr.com');
history.visit('github.com');
history.back();      // 'habr.com'
history.back();      // 'ya.ru'
history.forward();   // 'habr.com'
history.visit('mdn.io');
history.forward();   // 'mdn.io' — вперёд идти некуда
```

**Тема:** два стека. **Цель:** `O(1)` на каждое действие.

**Подсказка:** один стек для «назад», другой для «вперёд», текущая страница — отдельно.

#### Задача 6: Подарочный сертификат

У вас сертификат, который нужно потратить **целиком** ровно на два товара. Верните номера (индексы) двух товаров, которые вместе стоят ровно столько, сколько на сертификате, меньший индекс первым. Если такой пары нет — `null`. Подходящая пара не больше одной.

```js
findPair([700, 1200, 300, 1800], 1500); // [1, 2] → 1200 + 300
findPair([500, 900], 1000);             // null — один товар дважды брать нельзя
```

**Тема:** `Map`. **Цель:** `O(n)`.

**Подсказка:** для товара за 300 нужен товар за `1500 - 300`. Видели ли мы его раньше?

#### Задача 7: В какой версии сломали

Вышло `total` версий приложения, с номерами от 1. С какой-то версии появился баг, и во всех следующих он тоже есть. В последней версии баг точно есть. Проверка одной версии занимает полчаса, поэтому проверок должно быть как можно меньше. Найдите **первую** сломанную версию.

```js
firstBadVersion(100, (version) => version >= 73); // 73, не больше 7 проверок
```

**Тема:** бинарный поиск. **Цель:** `O(log n)`.

**Подсказка:** если версия сломана, она сама может быть первой — отбрасывать её нельзя. Так же работает `git bisect` из главы 14.

#### Задача 8: Общая лента двух блогов

Есть посты двух блогов. В каждом они уже отсортированы: **новые сверху**. Соберите общую ленту в том же порядке. Если даты совпали, первым идёт пост из первого блога.

```js
mergeFeeds(
  [{ title: 'React 19', date: '2026-03-10' }, { title: 'CSS Grid', date: '2026-01-05' }],
  [{ title: 'Vite 8', date: '2026-02-20' }],
);
// React 19, Vite 8, CSS Grid
```

**Тема:** два указателя. **Цель:** `O(n + m)`, без `sort`.

**Подсказка:** сравнивайте верхние посты двух лент. Даты в формате `ГГГГ-ММ-ДД` можно сравнивать как строки.

#### Задача 9: Не считать корзину дважды

Функция считает сумму корзины долго: скидки, доставка, налоги. Напишите `memoizeByObject(fn)`: она возвращает новую функцию, которая для **того же самого объекта** отдаёт готовый результат, а не считает заново. Когда корзина больше не нужна, кэш не должен держать её в памяти.

```js
const getTotal = memoizeByObject((cart) => {
  console.log('считаю…');
  return cart.items.reduce((sum, item) => sum + item.price, 0);
});

const cart = { items: [{ price: 100 }, { price: 250 }] };
getTotal(cart); // считаю… 350
getTotal(cart); // 350 — без пересчёта
```

**Тема:** `WeakMap`. **Цель:** `O(1)` на повторный вызов.

**Подсказка:** результат может быть `0` или `undefined`, поэтому проверяйте через `has`. Приём подходит для данных, которые не мутируют, — как в Redux.

### Уровень 3. Как на собеседовании

#### Задача 10: Комментарии с ответами

Сервер присылает комментарии плоским списком, а показать нужно деревом: ответы под своим комментарием. У каждого комментария в результате есть массив `replies`. Порядок сохраняем. Ответ может прийти **раньше** комментария, на который отвечают.

```js
buildCommentTree([
  { id: 1, parentId: null, text: 'Отличная статья!' },
  { id: 2, parentId: 1, text: 'Согласен' },
  { id: 3, parentId: null, text: 'А где код?' },
  { id: 4, parentId: 2, text: 'И я' },
]);
// 1 «Отличная статья!»
//   2 «Согласен»
//     4 «И я»
// 3 «А где код?»
```

**Тема:** дерево и `Map`. **Цель:** `O(n)`.

**Подсказка:** два прохода. Первый кладёт все комментарии в `Map` по `id`, второй раскладывает их по родителям.

#### Задача 11: Недавно просмотренные товары

В интернет-магазине есть блок «Вы недавно смотрели»: не больше `limit` товаров, новые первыми. Если товар открыли снова, он поднимается наверх, а не дублируется. Если места нет, исчезает тот, который не открывали дольше всех.

```js
const recent = new RecentlyViewed(3);
recent.view('чайник');
recent.view('лампа');
recent.view('плед');
recent.view('чайник'); // уже был — поднимаем наверх
recent.view('кружка'); // места нет — исчезает лампа
recent.list();         // ['кружка', 'чайник', 'плед']
```

**Тема:** `Set` или `Map`. **Цель:** `view` за `O(1)`.

**Подсказка:** `Set` помнит порядок добавления, самый старый элемент — `set.values().next().value`. По этому же принципу работает LRU-кэш, частый гость на собеседованиях.

#### Задача 12: Приёмный покой

В больнице пациентов принимают по срочности: 1 — критично, 5 — может подождать. При одинаковой срочности раньше идёт тот, кто раньше пришёл. `next` возвращает имя следующего пациента или `null`, если никого нет.

```js
const room = new EmergencyRoom();
room.arrive('Иван, насморк', 5);
room.arrive('Ольга, перелом', 2);
room.arrive('Пётр, ожог', 2);
room.arrive('Анна, сердце', 1);

room.next(); // 'Анна, сердце'
room.next(); // 'Ольга, перелом' — пришла раньше Петра
room.next(); // 'Пётр, ожог'
```

**Тема:** куча. **Цель:** `arrive` и `next` за `O(log n)`.

**Подсказка:** куча сама не помнит, кто пришёл раньше. Дайте каждому номерок и сравнивайте сначала срочность, потом номерок.

#### Задача 13: Маршрут в метро

Дана схема метро: для каждой станции — список соседних. Найдите маршрут с **наименьшим числом перегонов** и верните список станций вместе с первой и последней. Если проехать нельзя — `null`. Если маршрутов одинаковой длины несколько, подойдёт любой.

```js
const metro = {
  Парк: ['Музей', 'Стадион'],
  Музей: ['Парк', 'Театр'],
  Стадион: ['Парк', 'Рынок'],
  Рынок: ['Стадион', 'Вокзал'],
  Театр: ['Музей', 'Вокзал'],
  Вокзал: ['Театр', 'Рынок', 'Аэропорт'],
  Аэропорт: ['Вокзал'],
  Депо: [],
};

findRoute(metro, 'Парк', 'Театр'); // ['Парк', 'Музей', 'Театр']
findRoute(metro, 'Парк', 'Депо');  // null
```

**Тема:** граф, обход в ширину. **Цель:** `O(V + E)`, где `V` — станции, `E` — перегоны.

**Подсказка:** граф — это «дерево», в котором можно вернуться туда, где уже были. Поэтому запоминайте посещённые станции. А если для каждой хранить, **откуда** мы пришли, маршрут восстановится с конца.

---

## 15.11. Решения

Открывайте после того, как попробовали сами. Застряли — вернитесь к подсказке и дайте себе ещё 15 минут.

<details>
<summary>Решение 1: Гости на вечеринке</summary>

```js
const missingGuests = (invited, came) => {
  const present = new Set(came);
  return invited.filter((name) => !present.has(name));
};
```

`O(n + m)`: один раз собрали `Set`, один раз прошли по приглашённым. Вариант с `came.includes(name)` — `O(n · m)`.

</details>

<details>
<summary>Решение 2: Чек из магазина</summary>

```js
const countItems = (items) => {
  const receipt = new Map();
  for (const item of items) {
    receipt.set(item, (receipt.get(item) ?? 0) + 1);
  }
  return receipt;
};
```

`O(n)`: один проход, `get` и `set` — `O(1)`.

</details>

<details>
<summary>Решение 3: Горка в аквапарке</summary>

```js
const slideOrder = (children) => {
  const queue = new Queue();
  for (const child of children) queue.enqueue(child);

  const finished = [];
  while (queue.size > 0) {
    const { name, rides } = queue.dequeue();
    if (rides === 1) finished.push(name);
    else queue.enqueue({ name, rides: rides - 1 });
  }
  return finished;
};
```

`O(k)`: одно действие на каждый спуск. По такому же кругу операционная система делит процессор между программами (алгоритм round-robin).

</details>

<details>
<summary>Решение 4: Скобки в редакторе кода</summary>

```js
const isBalanced = (code) => {
  const pairs = new Map([[')', '('], [']', '['], ['}', '{']]);
  const opening = new Set(pairs.values());
  const stack = [];

  for (const char of code) {
    if (opening.has(char)) stack.push(char);
    else if (pairs.has(char) && stack.pop() !== pairs.get(char)) return false;
  }
  return stack.length === 0;
};
```

`O(n)`. Последняя строка ловит скобки, которые открыли и забыли закрыть. Если стек пуст, `pop` вернёт `undefined` — лишняя закрывающая скобка тоже найдётся.

</details>

<details>
<summary>Решение 5: Кнопки «Назад» и «Вперёд»</summary>

```js
class BrowserHistory {
  #back = [];
  #forward = [];
  #current;

  constructor(homepage) {
    this.#current = homepage;
  }

  visit(url) {
    this.#back.push(this.#current);
    this.#current = url;
    this.#forward = [];
  }

  back() {
    if (this.#back.length > 0) {
      this.#forward.push(this.#current);
      this.#current = this.#back.pop();
    }
    return this.#current;
  }

  forward() {
    if (this.#forward.length > 0) {
      this.#back.push(this.#current);
      this.#current = this.#forward.pop();
    }
    return this.#current;
  }
}
```

Каждое действие — `O(1)`. Так же устроены `Ctrl+Z` и `Ctrl+Shift+Z`.

</details>

<details>
<summary>Решение 6: Подарочный сертификат</summary>

```js
const findPair = (prices, amount) => {
  const seen = new Map(); // цена → индекс
  for (const [i, price] of prices.entries()) {
    const rest = amount - price;
    if (seen.has(rest)) return [seen.get(rest), i];
    seen.set(price, i);
  }
  return null;
};
```

`O(n)` вместо `O(n²)` с двумя циклами. Сначала проверяем, потом записываем — иначе товар нашёл бы в пару сам себя. На собеседованиях эта задача называется Two Sum.

</details>

<details>
<summary>Решение 7: В какой версии сломали</summary>

```js
const firstBadVersion = (total, isBad) => {
  let left = 1;
  let right = total;
  while (left < right) {
    const middle = Math.floor((left + right) / 2);
    if (isBad(middle)) right = middle; // middle может быть первой сломанной
    else left = middle + 1;            // middle точно рабочая
  }
  return left;
};
```

`O(log n)`: для 100 версий — не больше 7 проверок, то есть 3,5 часа вместо двух суток.

</details>

<details>
<summary>Решение 8: Общая лента двух блогов</summary>

```js
const mergeFeeds = (first, second) => {
  const feed = [];
  let i = 0;
  let j = 0;
  while (i < first.length && j < second.length) {
    if (first[i].date >= second[j].date) feed.push(first[i++]);
    else feed.push(second[j++]);
  }
  // Одна лента закончилась — остаток другой добавляем как есть
  return [...feed, ...first.slice(i), ...second.slice(j)];
};
```

`O(n + m)`: каждый пост берём один раз. Это главный шаг сортировки слиянием (merge sort).

</details>

<details>
<summary>Решение 9: Не считать корзину дважды</summary>

```js
const memoizeByObject = (fn) => {
  const cache = new WeakMap();
  return (obj) => {
    if (!cache.has(obj)) cache.set(obj, fn(obj));
    return cache.get(obj);
  };
};
```

Повторный вызов — `O(1)`. С обычным `Map` все старые корзины остались бы в памяти, пока жива сама функция.

</details>

<details>
<summary>Решение 10: Комментарии с ответами</summary>

```js
const buildCommentTree = (comments) => {
  const byId = new Map();
  for (const comment of comments) {
    byId.set(comment.id, { ...comment, replies: [] });
  }

  const roots = [];
  for (const comment of byId.values()) {
    if (comment.parentId === null) roots.push(comment);
    else byId.get(comment.parentId).replies.push(comment);
  }
  return roots;
};
```

`O(n)`: два прохода. Если для каждого комментария искать ответы через `filter`, получится `O(n²)`. Копия `{ ...comment }` нужна, чтобы не менять данные с сервера.

</details>

<details>
<summary>Решение 11: Недавно просмотренные товары</summary>

```js
class RecentlyViewed {
  #items = new Set(); // от старых к новым
  #limit;

  constructor(limit) {
    this.#limit = limit;
  }

  view(product) {
    this.#items.delete(product); // был раньше — уберём со старого места
    this.#items.add(product);    // и добавим в конец
    if (this.#items.size > this.#limit) {
      this.#items.delete(this.#items.values().next().value);
    }
  }

  list() {
    return [...this.#items].reverse();
  }
}
```

`view` — `O(1)`, `list` — `O(limit)`. С массивом каждый просмотр искал бы товар через `indexOf` за `O(limit)`.

</details>

<details>
<summary>Решение 12: Приёмный покой</summary>

```js
class EmergencyRoom {
  #ticket = 0;
  #heap = new Heap((a, b) => a.priority - b.priority || a.ticket - b.ticket);

  arrive(name, priority) {
    this.#heap.push({ name, priority, ticket: this.#ticket++ });
  }

  next() {
    return this.#heap.pop()?.name ?? null;
  }
}
```

`arrive` и `next` — `O(log n)`. Если срочность одинаковая, разность равна `0`, и `||` переходит к сравнению номерков.

</details>

<details>
<summary>Решение 13: Маршрут в метро</summary>

```js
const findRoute = (metro, from, to) => {
  const cameFrom = new Map([[from, null]]); // станция → откуда приехали
  const queue = new Queue();
  queue.enqueue(from);

  while (queue.size > 0) {
    const station = queue.dequeue();

    if (station === to) {
      const route = [];
      for (let s = to; s !== null; s = cameFrom.get(s)) route.push(s);
      return route.reverse();
    }

    for (const next of metro[station]) {
      if (cameFrom.has(next)) continue; // уже были
      cameFrom.set(next, station);
      queue.enqueue(next);
    }
  }
  return null;
};
```

`O(V + E)`: каждую станцию обрабатываем один раз и один раз смотрим её соседей. Обход в ширину идёт по уровням, поэтому первый найденный маршрут — самый короткий. Если у перегонов разное время в пути, понадобится алгоритм Дейкстры: та же идея, но вместо очереди — куча.

</details>

---

## 15.12. Частые ошибки

- **`includes` или `find` внутри цикла** — незаметный `O(n²)`. На 10 элементах не видно, на 100 000 страница зависает. Сначала соберите `Set` или `Map`.
- **`sort()` без функции сравнения** — числа сравниваются как строки: `[1, 10, 9]`. Пишем `(a, b) => a - b`.
- **`sort` меняет исходный массив** — для state в React и Redux это мутация. Берём `toSorted` или копию.
- **Бинарный поиск по неотсортированным данным** — ошибки не будет, будет неправильный ответ.
- **Записали в `Map` как в объект** — `map['ключ'] = 1` создаёт обычное свойство, и `map.get('ключ')` его не видит. Только `set` и `get`.
- **`if (map.get(key))` вместо `has`** — значение `0` или пустая строка примут за «нет в словаре».
- **Рекурсия без условия выхода** — `Maximum call stack size exceeded`. Первой строкой пишем, когда остановиться.
- **Обход графа без списка посещённых** — ходим по кругу бесконечно.
- **Оптимизируем заранее** — для списка из 20 элементов понятный код важнее быстрого. Ускоряем там, где данных много или действительно тормозит.
