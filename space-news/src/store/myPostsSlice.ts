import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { MyPostsState, PostModel, PostsResponse } from '../types';
import { authFetch, clearTokens } from '../api/auth';

export const AUTH_REQUIRED = 'AUTH_REQUIRED';

const PAGE_LIMIT = 100;
const MAX_PAGES = 20;

/**
 * Loads all posts of the current user. The endpoint is paginated, so the thunk
 * follows `next` pages until every post is collected; search, sorting and
 * pagination are then done on the client (lesson 53).
 */
export const fetchMyPosts = createAsyncThunk<PostsResponse, void, { rejectValue: string }>(
  'myPosts/fetchMyPosts',
  async (_, { rejectWithValue }) => {
    try {
      const all: PostModel[] = [];
      let count = 0;

      for (let page = 0; page < MAX_PAGES; page += 1) {
        const response = await authFetch(`/api/blog/posts/my_posts/?limit=${PAGE_LIMIT}&offset=${all.length}`);

        if (response.status === 401) {
          clearTokens();
          return rejectWithValue(AUTH_REQUIRED);
        }

        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }

        const data = (await response.json()) as {
          count?: number;
          next?: string | null;
          results?: PostModel[];
        };
        const results = data.results ?? [];

        count = data.count ?? count;
        all.push(...results);

        if (!data.next || results.length === 0 || all.length >= count) {
          break;
        }
      }

      return { count, results: all };
    } catch (error: unknown) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to load my posts');
    }
  },
);

const initialState: MyPostsState = {
  posts: [],
  count: 0,
  loading: false,
  error: null,
};

const myPostsSlice = createSlice({
  name: 'myPosts',
  initialState,
  reducers: {
    resetMyPosts(state) {
      state.posts = [];
      state.count = 0;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.results;
        state.count = action.payload.count;
      })
      .addCase(fetchMyPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error.message ?? 'Failed to load my posts';
      });
  },
});

export const { resetMyPosts } = myPostsSlice.actions;
export default myPostsSlice.reducer;
