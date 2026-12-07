import { describe, expect, it } from "vitest";
import { buildQs } from "./build-qs";

describe('buildQs', () => {
  it('без параметров возвращает адрес как есть', () => {
    expect(buildQs('/posts')).toBe('/posts');
  });

  it('добавляет параметры через ? и &', () => {
    expect(buildQs('/posts', { limit: 10, offset: 20 })).toBe('/posts?limit=10&offset=20');
  });

  it('выбрасывает null, но оставляет 0', () => {
    expect(buildQs('/posts', { search: null, offset: 0 })).toBe('/posts?offset=0');
  });
})