import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

export const API = import.meta.env.VITE_API_URL; // тот же адрес, что у приложения (из .env)

// Обработчики «по умолчанию» — общие для всех тестов
export const handlers = [
  http.get(`${API}/blog/posts/`, () =>
    HttpResponse.json({ count: 0, next: null, previous: null, results: [] }),
  ),
];

export const server = setupServer(...handlers);