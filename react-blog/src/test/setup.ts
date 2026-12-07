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