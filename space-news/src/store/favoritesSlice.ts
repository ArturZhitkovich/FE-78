import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PostModel } from '../types';

interface FavoritesState {
  posts: PostModel[];
}

const initialState: FavoritesState = {
  posts: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<PostModel>) {
      const index = state.posts.findIndex((post) => post.id === action.payload.id);

      if (index === -1) {
        state.posts.unshift(action.payload);
      } else {
        state.posts.splice(index, 1);
      }
    },
    removeFavorite(state, action: PayloadAction<number>) {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
    },
    clearFavorites(state) {
      state.posts = [];
    },
  },
});

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
