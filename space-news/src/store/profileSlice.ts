import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { UserProfile } from '../types';

interface ProfileState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
}

// The `/auth/users/me/` endpoint is protected by a JWT. Until the project has
// a real sign-in flow, the demo profile from the course mock is shown instead;
// if an access token is present it is used for the real request.
const DEMO_PROFILE: UserProfile = {
  id: 1,
  username: 'artem',
  email: 'artemm@gmail.com',
  fullName: 'Artem Milkin',
  courseGroup: 1,
};

const readAccessToken = (): string | null => {
  try {
    return localStorage.getItem('access');
  } catch {
    return null;
  }
};

export const fetchProfile = createAsyncThunk<UserProfile, void, { rejectValue: string }>(
  'profile/fetchProfile',
  async (_, { rejectWithValue }) => {
    const token = readAccessToken();

    if (!token) {
      return DEMO_PROFILE;
    }

    try {
      const response = await fetch('/api/auth/users/me/', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as {
        id: number;
        username: string;
        email: string;
        course_group?: number | null;
      };

      return {
        id: data.id,
        username: data.username,
        email: data.email,
        courseGroup: data.course_group ?? null,
      };
    } catch (error: unknown) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to load profile');
    }
  },
);

const initialState: ProfileState = {
  user: null,
  loading: false,
  error: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},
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
      });
  },
});

export default profileSlice.reducer;
