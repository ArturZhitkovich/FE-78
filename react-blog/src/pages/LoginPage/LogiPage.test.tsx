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