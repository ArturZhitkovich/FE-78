const ACCESS_TOKEN_KEY = 'access';
const REFRESH_TOKEN_KEY = 'refresh';

const readToken = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const getAccessToken = (): string | null => readToken(ACCESS_TOKEN_KEY);
export const getRefreshToken = (): string | null => readToken(REFRESH_TOKEN_KEY);

export const saveTokens = (access: string, refresh?: string | null): void => {
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, access);
    if (refresh) {
      localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
    }
  } catch {
    // Storage may be unavailable (private mode); the in-memory session will
    // still work until the page is reloaded.
  }
};

export const clearTokens = (): void => {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  } catch {
    // ignore
  }
};

export const refreshAccessToken = async (): Promise<string | null> => {
  const refresh = getRefreshToken();

  if (!refresh) {
    return null;
  }

  try {
    const response = await fetch('/api/auth/jwt/refresh/', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh }),
    });

    if (!response.ok) {
      clearTokens();
      return null;
    }

    const data = (await response.json()) as { access?: string };

    if (!data.access) {
      clearTokens();
      return null;
    }

    saveTokens(data.access);
    return data.access;
  } catch {
    return null;
  }
};

/**
 * Fetch with the JWT access token. When the token has expired, tries to get a
 * new one with the refresh token and repeats the request once.
 */
export const authFetch = async (input: string, init: RequestInit = {}): Promise<Response> => {
  const request = (token: string | null): Promise<Response> => {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return fetch(input, { ...init, headers });
  };

  let response = await request(getAccessToken());

  if (response.status === 401) {
    const newAccess = await refreshAccessToken();
    if (newAccess) {
      response = await request(newAccess);
    }
  }

  return response;
};
