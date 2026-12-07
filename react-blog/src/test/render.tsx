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