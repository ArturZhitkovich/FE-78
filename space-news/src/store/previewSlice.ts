import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PreviewItem } from '../types';

interface PreviewState {
  open: boolean;
  items: PreviewItem[];
  index: number;
}

const initialState: PreviewState = {
  open: false,
  items: [],
  index: 0,
};

const previewSlice = createSlice({
  name: 'preview',
  initialState,
  reducers: {
    openPreview(state, action: PayloadAction<{ items: PreviewItem[]; index: number }>) {
      const { items, index } = action.payload;

      if (items.length === 0) {
        return;
      }

      state.items = items;
      state.index = Math.min(Math.max(index, 0), items.length - 1);
      state.open = true;
    },
    closePreview(state) {
      state.open = false;
    },
    showNextImage(state) {
      if (state.items.length > 1) {
        state.index = (state.index + 1) % state.items.length;
      }
    },
    showPreviousImage(state) {
      if (state.items.length > 1) {
        state.index = (state.index - 1 + state.items.length) % state.items.length;
      }
    },
  },
});

export const { openPreview, closePreview, showNextImage, showPreviousImage } = previewSlice.actions;
export default previewSlice.reducer;
