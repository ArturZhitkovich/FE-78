import { describe, expect, it } from 'vitest';
import favoritesReducer, { clearFavorites, removeFavorite, toggleFavorite } from './favoritesSlice';
import type { PostModel } from '../types';

const post = (id: number): PostModel => ({
  id,
  image: 'image.jpg',
  text: 'text',
  date: '2024-01-01',
  lesson_num: 1,
  title: `Post ${id}`,
  author: 1,
});

describe('favoritesSlice', () => {
  const stateWith = (...posts: PostModel[]) => ({ posts });

  it('adds a post to favorites', () => {
    const state = favoritesReducer(undefined, toggleFavorite(post(1)));
    expect(state.posts).toHaveLength(1);
    expect(state.posts[0].id).toBe(1);
  });

  it('does not add the same post twice', () => {
    const first = favoritesReducer(undefined, toggleFavorite(post(1)));
    const second = favoritesReducer(first, toggleFavorite(post(1)));
    expect(second.posts).toEqual([]);
  });

  it('toggles a post independently of the others', () => {
    const state = favoritesReducer(stateWith(post(1), post(2)), toggleFavorite(post(1)));
    expect(state.posts.map((item) => item.id)).toEqual([2]);
  });

  it('removes a post by id', () => {
    const state = favoritesReducer(stateWith(post(1), post(2)), removeFavorite(1));
    expect(state.posts.map((item) => item.id)).toEqual([2]);
  });

  it('clears all favorites', () => {
    expect(favoritesReducer(stateWith(post(1)), clearFavorites()).posts).toEqual([]);
  });
});
