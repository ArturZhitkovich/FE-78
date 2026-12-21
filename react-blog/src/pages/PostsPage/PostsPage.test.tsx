import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { PostsPage } from './PostsPage';
import { API, server } from '../../test/server';
import { renderWithProviders } from '../../test/render';
import { makePosts } from '../../test/factories';

// «Сервер» с 25 постами: честно режет список по limit и offset из адреса
const mockPostsServer = () => {
  const posts = makePosts(25);

  server.use(
    http.get(`${API}/blog/posts/`, ({ request }) => {
      const url = new URL(request.url);
      const limit = Number(url.searchParams.get('limit') ?? 10);
      const offset = Number(url.searchParams.get('offset') ?? 0);

      return HttpResponse.json({
        count: posts.length,
        next: null,
        previous: null,
        results: posts.slice(offset, offset + limit),
      });
    }),
  );

  return posts;
};

describe('PostsPage: пагинация', () => {
  it('первая страница начинается с первого поста', async () => {
    const posts = mockPostsServer();
    renderWithProviders(<PostsPage />, { route: '/posts' });

    expect(await screen.findByText(posts[0].title)).toBeInTheDocument();
    expect(screen.queryByText(posts[10].title)).not.toBeInTheDocument();
  });

  it('вторая страница начинается с 11-го поста', async () => {
    const posts = mockPostsServer();
    renderWithProviders(<PostsPage />, { route: '/posts?page=2' });

    expect(await screen.findByText(posts[10].title)).toBeInTheDocument();
    expect(screen.queryByText(posts[0].title)).not.toBeInTheDocument();
  });
});
