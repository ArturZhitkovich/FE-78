import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { tokens } from "../../shared/tokens";
import { Mutex } from "async-mutex";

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
  })

const mutex = new Mutex();

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  await mutex.waitForUnlock();

  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) return result;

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
  }
 
  result = await rawBaseQuery(args, api, extraOptions);
  return result
}
 

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
   // «ярлыки» для кэша: по ним RTK Query понимает, что пора перезапросить
  tagTypes: ['blog', 'auth'],
  endpoints: () => ({})
})


