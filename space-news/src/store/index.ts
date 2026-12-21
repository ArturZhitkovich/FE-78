import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './postsSlice';
import favoritesReducer from './favoritesSlice';
import previewReducer from './previewSlice';
import profileReducer from './profileSlice';
import myPostsReducer from './myPostsSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    favorites: favoritesReducer,
    preview: previewReducer,
    profile: profileReducer,
    myPosts: myPostsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
