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