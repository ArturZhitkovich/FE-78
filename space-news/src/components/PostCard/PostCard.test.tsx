import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { PostCard } from './PostCard';
import type { PostModel } from '../../types';

const post: PostModel = {
  id: 7,
  image: 'https://example.com/image.jpg',
  text: 'Some text',
  date: '2024-02-19',
  lesson_num: 52,
  title: 'Test title',
  author: 1,
};

describe('PostCard', () => {
  it('renders an accessible link to the post', () => {
    render(
      <MemoryRouter>
        <PostCard post={post} variant="medium" to="/post/7" />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'Open post: Test title' });
    expect(link).toHaveAttribute('href', '/post/7');
    expect(screen.getByText('Test title')).toBeInTheDocument();
  });

  it('opens the image preview instead of following the card link', async () => {
    const user = userEvent.setup();
    const onImageClick = vi.fn();

    render(
      <MemoryRouter>
        <PostCard post={post} variant="medium" to="/post/7" onImageClick={onImageClick} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('img', { name: 'Test title' }));

    expect(onImageClick).toHaveBeenCalledTimes(1);
  });

  it('toggles favorites without navigating', async () => {
    const user = userEvent.setup();
    const onFavoriteToggle = vi.fn();

    render(
      <MemoryRouter>
        <PostCard post={post} variant="medium" to="/post/7" onFavoriteToggle={onFavoriteToggle} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Add to favorites' }));

    expect(onFavoriteToggle).toHaveBeenCalledTimes(1);
  });

  it('renders the link in large and small variants too', () => {
    const { rerender } = render(
      <MemoryRouter>
        <PostCard post={post} variant="large" to="/post/7" />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Open post: Test title' })).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <PostCard post={post} variant="small" to="/post/7" />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Open post: Test title' })).toBeInTheDocument();
  });
});
