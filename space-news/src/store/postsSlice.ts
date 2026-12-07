import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { FetchPostsArgs, PostModel, PostsResponse, PostsState } from '../types';

export const COURSE_GROUP = 1;
export const POSTS_LIMIT = 12;

const buildPostsUrl = ({ page = 1, limit = POSTS_LIMIT, search }: FetchPostsArgs): string => {
  const safePage = Math.max(1, Math.trunc(page));
  const safeLimit = Math.max(1, Math.trunc(limit));

  const params = new URLSearchParams({
    author__course_group: String(COURSE_GROUP),
    limit: String(safeLimit),
    offset: String((safePage - 1) * safeLimit),
    ordering: '-date',
  });

  const term = search?.trim();
  if (term) {
    params.set('search', term);
  }

  return `/api/blog/posts/?${params.toString()}`;
};

export const fetchPosts = createAsyncThunk<
  PostsResponse,
  FetchPostsArgs | undefined,
  { rejectValue: string }
>('posts/fetchPosts', async (args = {}, { rejectWithValue }) => {
  try {
    const response = await fetch(buildPostsUrl(args), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as PostsResponse;

    return {
      count: data.count ?? 0,
      results: data.results ?? [],
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('Неизвестная ошибка при загрузке постов');
  }
});

export const fetchPostById = createAsyncThunk<PostModel, number, { rejectValue: string }>(
  'posts/fetchPostById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/blog/posts/${id}/`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      return (await response.json()) as PostModel;
    } catch (error: unknown) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Неизвестная ошибка при загрузке поста');
    }
  },
);

const initialState: PostsState = {
  posts: [],
  count: 0,
  page: 1,
  limit: POSTS_LIMIT,
  loading: false,
  error: null,
  latestRequestId: null,
  currentPost: null,
  currentPostLoading: false,
  currentPostError: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.page = action.meta.arg?.page ?? 1;
        state.limit = action.meta.arg?.limit ?? POSTS_LIMIT;
        state.latestRequestId = action.meta.requestId;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        // Ignore responses of outdated requests: comparing only the page number
        // is not enough when the same page is requested twice in a row.
        if (action.meta.requestId !== state.latestRequestId) {
          return;
        }

        state.loading = false;
        state.posts = action.payload.results;
        state.count = action.payload.count;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        if (action.meta.requestId !== state.latestRequestId) {
          return;
        }

        state.loading = false;
        state.error = action.payload ?? action.error.message ?? 'Failed to fetch posts';
      })
      .addCase(fetchPostById.pending, (state) => {
        state.currentPostLoading = true;
        state.currentPostError = null;
        state.currentPost = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.currentPostLoading = false;
        state.currentPost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.currentPostLoading = false;
        state.currentPostError = action.payload ?? action.error.message ?? 'Failed to fetch post';
      });
  },
});

export default postsSlice.reducer;
