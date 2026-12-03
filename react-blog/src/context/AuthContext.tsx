import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AUTH_CHANGE_EVENT, tokens } from '../shared/tokens';
import { decodeJwt, isTokenExpired } from '../shared/jwt';
import { useAppDispatch } from '../store/hooks';
import { baseApi } from '../store/api/baseApi';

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

// setTimeout не умеет задержки больше ~24.8 суток (2^31 - 1 мс)
const MAX_TIMEOUT = 2 ** 31 - 1;

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuth, setIsAuth] = useState(checkAuth);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const controller = new AbortController();
    const sync = () => setIsAuth(checkAuth());

    // токены поменялись в этой вкладке (логин, выход, refresh в baseApi)
    window.addEventListener(AUTH_CHANGE_EVENT, sync, { signal: controller.signal });
    // ...или в другой вкладке: событие storage приходит только в остальные вкладки
    window.addEventListener('storage', sync, { signal: controller.signal });

    return () => controller.abort();
  }, []);

  // refresh истекает, пока вкладка открыта, — без таймера isAuth так и остался бы true
  useEffect(() => {
    if (!isAuth) return;

    const refresh = tokens.getRefresh();
    const exp = refresh ? decodeJwt(refresh)?.exp : undefined;
    if (!exp) return;

    // checkAuth считает токен мёртвым за 10 секунд до exp
    const delay = Math.min(Math.max(exp * 1000 - 10_000 - Date.now(), 0), MAX_TIMEOUT);
    const timer = setTimeout(() => setIsAuth(checkAuth()), delay);

    return () => clearTimeout(timer);
  }, [isAuth]);

  // Сменился пользователь (вход, выход, refresh протух) — чистим кэш RTK Query:
  // в нём «Мои посты» и /me, загруженные от имени прошлого пользователя
  const prevIsAuth = useRef(isAuth);
  useEffect(() => {
    if (prevIsAuth.current === isAuth) return;
    prevIsAuth.current = isAuth;
    dispatch(baseApi.util.resetApiState());
  }, [isAuth, dispatch]);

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
