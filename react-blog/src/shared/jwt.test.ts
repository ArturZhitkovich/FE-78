import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { decodeJwt, isTokenExpired } from './jwt';

// Собираем токен: header.payload.signature, части — в base64url.
// Подпись не настоящая: decodeJwt её не проверяет
const toBase64Url = (data: object) => {
  const bytes = new TextEncoder().encode(JSON.stringify(data)); // UTF-8, чтобы работала кириллица
  const base64 = btoa(String.fromCharCode(...bytes));
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const makeToken = (payload: object) =>
  `${toBase64Url({ alg: 'HS256', typ: 'JWT' })}.${toBase64Url(payload)}.signature`;

const NOW = new Date('2026-01-01T12:00:00Z');
const nowSec = NOW.getTime() / 1000;

describe('decodeJwt', () => {
  it('возвращает payload корректного токена', () => {
    const payload = { token_type: 'access', exp: 2000, iat: 1000, jti: 'abc', user_id: 7 };

    expect(decodeJwt(makeToken(payload))).toEqual(payload);
  });

  it('читает кириллицу в payload', () => {
    const token = makeToken({ user_id: 1, name: 'Иван' });

    expect(decodeJwt(token)).toMatchObject({ name: 'Иван' });
  });

  it('возвращает null для строки без точек', () => {
    expect(decodeJwt('not-a-token')).toBeNull();
  });

  it('возвращает null, если payload не base64', () => {
    expect(decodeJwt('aaa.%%%.bbb')).toBeNull();
  });

  it('возвращает null, если payload не JSON', () => {
    expect(decodeJwt(`aaa.${btoa('hello')}.bbb`)).toBeNull();
  });
});

describe('isTokenExpired', () => {
  // «замораживаем» Date.now(), иначе результат зависит от того, когда запущен тест
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('false, если токен живёт ещё час', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec + 3600 }))).toBe(false);
  });

  it('true, если токен уже истёк', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec - 1 }))).toBe(true);
  });

  it('true, если до конца меньше запаса в 10 секунд', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec + 5 }))).toBe(true);
  });

  it('false для того же токена при запасе 0', () => {
    expect(isTokenExpired(makeToken({ exp: nowSec + 5 }), 0)).toBe(false);
  });

  it('true для испорченного токена', () => {
    expect(isTokenExpired('garbage')).toBe(true);
  });
});
