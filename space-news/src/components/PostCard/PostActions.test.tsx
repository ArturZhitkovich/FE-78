import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PostActions } from './PostActions';

describe('PostActions', () => {
  it('gives every icon button an accessible name', () => {
    render(<PostActions showMore />);

    expect(screen.getByRole('button', { name: 'Add to favorites' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Comments' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add to bookmarks' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
  });

  it('calls onFavoriteToggle when the heart is clicked', async () => {
    const user = userEvent.setup();
    const onFavoriteToggle = vi.fn();
    render(<PostActions onFavoriteToggle={onFavoriteToggle} />);

    await user.click(screen.getByRole('button', { name: 'Add to favorites' }));

    expect(onFavoriteToggle).toHaveBeenCalledTimes(1);
  });

  it('calls onFavoriteToggle when the bookmark is clicked', async () => {
    const user = userEvent.setup();
    const onFavoriteToggle = vi.fn();
    render(<PostActions onFavoriteToggle={onFavoriteToggle} />);

    await user.click(screen.getByRole('button', { name: 'Add to bookmarks' }));

    expect(onFavoriteToggle).toHaveBeenCalledTimes(1);
  });

  it('reflects the favorite state via aria-pressed and the label', () => {
    const { rerender } = render(<PostActions isFavorite={false} />);
    expect(screen.getByRole('button', { name: 'Add to favorites' })).toHaveAttribute('aria-pressed', 'false');

    rerender(<PostActions isFavorite />);

    const button = screen.getByRole('button', { name: 'Remove from favorites' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Remove from bookmarks' })).toHaveAttribute('aria-pressed', 'true');
  });
});
