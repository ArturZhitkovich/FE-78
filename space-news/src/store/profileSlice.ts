import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { UserProfile } from '../types';
import { authFetch, clearTokens, getAccessToken, saveTokens } from '../api/auth';

interface ProfileState {
  user: UserProfile | null;
  loading: boolean;
  loginLoading: boolean;
  error: string | null;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface UserResponse {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  course_group?: number | null;
}

const toProfile = (data: UserResponse): UserProfile => {
  const composedName = [data.first_name, data.last_name].filter(Boolean).join(' ');
  const fullName = data.full_name?.trim() || composedName.trim();

  return {
    id: data.id,
    username: data.username,
    email: data.email,
    fullName: fullName || undefined,
    courseGroup: data.course_group ?? null,
  };
};

export const fetchProfile = createAsyncThunk<UserProfile | null, void, { rejectValue: string }>(
  'profile/fetchProfile',
  async (_, { rejectWithValue }) => {
    if (!getAccessToken()) {
      return null;
    }

    try {
      const response = await authFetch('/api/auth/users/me/');

      if (response.status === 401) {
        clearTokens();
        return null;
      }

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      return toProfile((await response.json()) as UserResponse);
    } catch (error: unknown) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to load profile');
    }
  },
);

export const login = createAsyncThunk<void, LoginCredentials, { rejectValue: string }>(
  'profile/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/jwt/create/', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
        const details = data ? Object.values(data).flat().filter((item): item is string => typeof item === 'string') : [];
        throw new Error(details.join(' ') || `Error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as { access?: string; refresh?: string };

      if (!data.access) {
        throw new Error('The server did not return an access token');
      }

      saveTokens(data.access, data.refresh);
    } catch (error: unknown) {
      return rejectWithValue(error instanceof Error ? error.message : 'Login failed');
    }
  },
);

const initialState: ProfileState = {
  user: null,
  loading: false,
  loginLoading: false,
  error: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error.message ?? 'Failed to load profile';
      })
      .addCase(login.pending, (state) => {
        state.loginLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state) => {
        state.loginLoading = false;
      })
      .addCase(login.rejected, (state, action) => {
        state.loginLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Login failed';
      });
  },
});

export const { logout } = profileSlice.actions;
export default profileSlice.reducer;
