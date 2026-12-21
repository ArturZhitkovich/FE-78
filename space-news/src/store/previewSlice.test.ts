import { describe, expect, it } from 'vitest';
import previewReducer, {
  closePreview,
  openPreview,
  showNextImage,
  showPreviousImage,
} from './previewSlice';

const items = [
  { image: 'a.jpg', title: 'A' },
  { image: 'b.jpg', title: 'B' },
  { image: 'c.jpg', title: 'C' },
];

describe('previewSlice', () => {
  it('opens the preview on the selected image', () => {
    const state = previewReducer(undefined, openPreview({ items, index: 1 }));
    expect(state).toMatchObject({ open: true, index: 1 });
  });

  it('clamps the index to the available images', () => {
    expect(previewReducer(undefined, openPreview({ items, index: 99 })).index).toBe(2);
    expect(previewReducer(undefined, openPreview({ items, index: -5 })).index).toBe(0);
  });

  it('ignores opening with an empty list', () => {
    const state = previewReducer(undefined, openPreview({ items: [], index: 0 }));
    expect(state).toEqual({ open: false, items: [], index: 0 });
  });

  it('navigates to the next and previous image with wrap-around', () => {
    let state = previewReducer(undefined, openPreview({ items, index: 2 }));
    state = previewReducer(state, showNextImage());
    expect(state.index).toBe(0);
    state = previewReducer(state, showPreviousImage());
    expect(state.index).toBe(2);
  });

  it('does not navigate when there is only one image', () => {
    const state = previewReducer(undefined, openPreview({ items: [items[0]], index: 0 }));
    expect(previewReducer(state, showNextImage()).index).toBe(0);
    expect(previewReducer(state, showPreviousImage()).index).toBe(0);
  });

  it('closes the preview', () => {
    const opened = previewReducer(undefined, openPreview({ items, index: 0 }));
    expect(previewReducer(opened, closePreview()).open).toBe(false);
  });
});
