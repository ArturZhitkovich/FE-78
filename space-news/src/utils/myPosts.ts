import type { PostModel } from '../types';

export type MyPostsSort = 'newest' | 'oldest' | 'title';

const timestamp = (date: string): number => {
  const value = Date.parse(date);
  return Number.isNaN(value) ? 0 : value;
};

/**
 * Case-insensitive search over the fields that are visible/useful for a post.
 * Pure function, covered by unit tests (lesson 54).
 */
export const filterMyPosts = (posts: PostModel[], query: string): PostModel[] => {
  const term = query.trim().toLowerCase();

  if (!term) {
    return posts;
  }

  return posts.filter((post) =>
    [post.title, post.text, post.description ?? ''].some((field) => field.toLowerCase().includes(term)),
  );
};

export const sortMyPosts = (posts: PostModel[], sort: MyPostsSort): PostModel[] => {
  const sorted = [...posts];

  if (sort === 'title') {
    return sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sort === 'oldest') {
    return sorted.sort((a, b) => timestamp(a.date) - timestamp(b.date) || a.id - b.id);
  }

  return sorted.sort((a, b) => timestamp(b.date) - timestamp(a.date) || b.id - a.id);
};

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  total: number;
}

export const paginate = <T,>(items: T[], requestedPage: number, pageSize: number): Page<T> => {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page,
    totalPages,
    total: items.length,
  };
};
