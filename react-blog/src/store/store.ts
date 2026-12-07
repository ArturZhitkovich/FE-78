import { configureStore } from "@reduxjs/toolkit";
import selectedPostReducer from './selectedPostSlice';
import { createLogger } from 'redux-logger'; // 1. Используем именованный импорт
import postsReducer from './postsSlice';
import { baseApi } from "./api/baseApi";

const logger = createLogger();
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