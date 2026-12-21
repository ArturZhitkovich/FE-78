import { describe, expect, it } from 'vitest';
import { filterMyPosts, paginate, sortMyPosts } from './myPosts';
import type { PostModel } from '../types';

const post = (overrides: Partial<PostModel>): PostModel => ({
  id: 1,
  image: 'image.jpg',
  text: 'text',
  date: '2024-01-01',
  lesson_num: 1,
  title: 'Title',
  author: 1,
  ...overrides,
});

describe('filterMyPosts', () => {
  const posts = [
    post({ id: 1, title: 'Black Holes', text: 'Space objects' }),
    post({ id: 2, title: 'React hooks', text: 'UseState and useEffect' }),
    post({ id: 3, title: 'Vite', text: 'Fast build tool', description: 'Bundler for the web' }),
  ];

  it('returns all posts for an empty query', () => {
    expect(filterMyPosts(posts, '   ')).toBe(posts);
  });

  it('searches titles case-insensitively', () => {
    expect(filterMyPosts(posts, 'black').map((item) => item.id)).toEqual([1]);
  });

  it('searches text and description as well', () => {
    expect(filterMyPosts(posts, 'usestate').map((item) => item.id)).toEqual([2]);
    expect(filterMyPosts(posts, 'bundler').map((item) => item.id)).toEqual([3]);
  });

  it('returns an empty array when nothing matches', () => {
    expect(filterMyPosts(posts, 'no-such-post')).toEqual([]);
  });
});

describe('sortMyPosts', () => {
  const posts = [
    post({ id: 1, title: 'Beta', date: '2024-01-01' }),
    post({ id: 2, title: 'Alpha', date: '2025-05-10' }),
    post({ id: 3, title: 'Gamma', date: '2023-12-31' }),
  ];

  it('sorts newest first by default', () => {
    expect(sortMyPosts(posts, 'newest').map((item) => item.id)).toEqual([2, 1, 3]);
  });

  it('sorts oldest first', () => {
    expect(sortMyPosts(posts, 'oldest').map((item) => item.id)).toEqual([3, 1, 2]);
  });

  it('sorts by title', () => {
    expect(sortMyPosts(posts, 'title').map((item) => item.title)).toEqual(['Alpha', 'Beta', 'Gamma']);
  });

  it('does not mutate the original array', () => {
    const original = posts.map((item) => item.id);
    sortMyPosts(posts, 'newest');
    expect(posts.map((item) => item.id)).toEqual(original);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 13 }, (_, index) => index + 1);

  it('returns the requested page', () => {
    expect(paginate(items, 2, 6)).toMatchObject({ items: [7, 8, 9, 10, 11, 12], page: 2, totalPages: 3, total: 13 });
  });

  it('returns the remainder on the last page', () => {
    expect(paginate(items, 3, 6)).toMatchObject({ items: [13], page: 3, totalPages: 3 });
  });

  it('clamps out-of-range pages', () => {
    expect(paginate(items, 99, 6).page).toBe(3);
    expect(paginate(items, 0, 6).page).toBe(1);
    expect(paginate([], 1, 6)).toMatchObject({ items: [], page: 1, totalPages: 1, total: 0 });
  });
});
