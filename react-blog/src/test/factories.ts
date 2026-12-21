import type { Post } from '../types/post';

let nextId = 1;

// Пост с правдоподобными значениями по умолчанию. В тесте задаём только то, что важно:
// makePost({ title: 'Очень длинный заголовок…' })
export const makePost = (overrides: Partial<Post> = {}): Post => {
  const id = nextId++;

  return {
    id,
    title: `Пост №${id}`,
    text: `Текст поста №${id}`,
    description: '',
    image: `https://picsum.photos/seed/post-${id}/640/360`,
    date: '2026-01-15',
    lesson_num: id,
    author: 1,
    ...overrides,
  };
};

export const makePosts = (count: number, overrides: Partial<Post> = {}) =>
  Array.from({ length: count }, () => makePost(overrides));
