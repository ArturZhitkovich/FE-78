import {
  createApi,
  fetchBaseQuery,
  type BaseQueryApi,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import { tokens } from "../../shared/tokens";
import { isTokenExpired } from "../../shared/jwt";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL, // из .env: свой адрес для dev / prod
  // перед каждым запросом: если есть ЖИВОЙ токен, добавляем заголовок.
  // Протухший токен не шлём: simplejwt отвечает 401 даже на публичные ручки
  // (логин, регистрация, список постов), если в заголовке испорченный токен
  prepareHeaders: (headers) => {
    const access = tokens.getAccess();
    if (access && !isTokenExpired(access, 0)) {
      headers.set('Authorization', `Bearer ${access}`);
    }
    return headers;
  },
});

const mutex = new Mutex();

const getUrl = (args: string | FetchArgs) => (typeof args === 'string' ? args : args.url);

// Ручки получения/обновления токенов: на их 401 обновлять токен бессмысленно
// (401 на логине — это «неверный пароль», а не «протух токен»)
const isAuthTokenUrl = (url: string) => url.startsWith('/auth/jwt/');

// Обновляем access по refresh. Вызывать только под замком mutex
const refreshTokens = async (api: BaseQueryApi, extraOptions: object) => {
  const refresh = tokens.getRefresh();

  if (!refresh || isTokenExpired(refresh, 0)) {
    tokens.clear(); // refresh нет или он истёк → AuthProvider отправит на /login
    return;
  }

  const result = await rawBaseQuery(
    { url: '/auth/jwt/refresh/', method: 'POST', body: { refresh } },
    api,
    extraOptions,
  );

  const data = result.data as { access?: string; refresh?: string } | undefined;

  if (data?.access) {
    // если сервер ротирует refresh-токены — сохраняем и новый refresh
    tokens.save(data.access, data.refresh);
    return;
  }

  // Разлогиниваем, только если сервер ЯВНО отверг refresh (400/401).
  // Сеть упала или 5xx — токены не трогаем, пользователь остаётся залогинен
  const status = result.error?.status;
  if (status === 400 || status === 401) {
    tokens.clear();
  }
};

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  // если кто-то прямо сейчас обновляет токен — ждём, иначе уйдём со старым
  await mutex.waitForUnlock();

  const url = getUrl(args);
  const skipReauth = isAuthTokenUrl(url);

  // Проактивно: access протух, а refresh есть — обновляем ДО запроса, без лишнего 401
  const access = tokens.getAccess();
  if (!skipReauth && access && isTokenExpired(access) && tokens.getRefresh()) {
    if (mutex.isLocked()) {
      await mutex.waitForUnlock();
    } else {
      await mutex.runExclusive(() => refreshTokens(api, extraOptions));
    }
  }

  // запоминаем, с каким токеном ушёл запрос
  const accessUsed = tokens.getAccess();
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401 || skipReauth) return result;

  if (mutex.isLocked()) {
    // токен уже обновляет другой запрос — ждём его и повторяем со свежим токеном
    await mutex.waitForUnlock();
  } else if (tokens.getAccess() === accessUsed) {
    // мы первые: обновляем токен под замком
    await mutex.runExclusive(() => refreshTokens(api, extraOptions));
  }
  // иначе токен уже обновил кто-то другой, пока наш запрос летел, — просто повторяем

  // повторяем, только если есть новый токен; иначе возвращаем исходный 401
  const newAccess = tokens.getAccess();
  if (newAccess && newAccess !== accessUsed) {
    result = await rawBaseQuery(args, api, extraOptions);
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  // «ярлыки» для кэша: по ним RTK Query понимает, что пора перезапросить
  tagTypes: ['blog', 'auth'],
  endpoints: () => ({}),
});
