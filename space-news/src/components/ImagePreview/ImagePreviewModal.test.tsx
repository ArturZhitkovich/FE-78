import { describe, expect, it } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ImagePreviewModal } from './ImagePreviewModal';
import previewReducer, { openPreview } from '../../store/previewSlice';

const items = [
  { image: 'https://example.com/a.jpg', title: 'First' },
  { image: 'https://example.com/b.jpg', title: 'Second' },
  { image: 'https://example.com/c.jpg', title: 'Third' },
];

const renderModal = () => {
  const store = configureStore({ reducer: { preview: previewReducer } });

  store.dispatch(openPreview({ items, index: 0 }));

  render(
    <Provider store={store}>
      <ImagePreviewModal />
    </Provider>,
  );

  return store;
};

describe('ImagePreviewModal', () => {
  it('shows the image selected in Redux', async () => {
    renderModal();

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('img', { name: 'First' })).toHaveAttribute('src', items[0].image);
    expect(dialog).toHaveTextContent('1 / 3');
  });

  it('switches to the next image and updates Redux', async () => {
    const user = userEvent.setup();
    const store = renderModal();
    const dialog = await screen.findByRole('dialog');

    await user.click(within(dialog).getByRole('button', { name: 'Next image' }));

    expect(within(dialog).getByRole('img', { name: 'Second' })).toHaveAttribute('src', items[1].image);
    expect(store.getState().preview.index).toBe(1);
  });

  it('supports keyboard navigation and closing', async () => {
    const store = renderModal();
    await screen.findByRole('dialog');

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(store.getState().preview.index).toBe(1);

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(store.getState().preview.index).toBe(0);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(store.getState().preview.open).toBe(false);
  });
});
