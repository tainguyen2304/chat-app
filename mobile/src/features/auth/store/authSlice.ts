import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { PersistedSession, UserId } from '@/features/auth/auth.types';
import { authStorage } from '@/features/auth/services/authStorage';

type AuthStatus = 'unknown' | 'authenticated' | 'unauthenticated';

export type AuthState = {
  status: AuthStatus;
  userId: UserId | null;
  accessToken: string | null;
};

const initialState: AuthState = {
  status: 'unknown',
  userId: null,
  accessToken: null,
};

export const bootstrapAuth = createAsyncThunk<PersistedSession | null>(
  'auth/bootstrap',
  // Bootstraps auth synchronously from MMKV at app start to enable
  // "persist login" without a blank screen or a navigation flicker.
  async () => authStorage.getSession(),
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: { payload: PersistedSession }) {
      // Keep only minimal, frequently-used auth state in Redux.
      // Long-lived token persistence lives in MMKV to survive app restarts.
      state.status = 'authenticated';
      state.userId = action.payload.userId;
      state.accessToken = action.payload.tokens.accessToken;
      authStorage.setSession(action.payload);
    },
    logout(state) {
      state.status = 'unauthenticated';
      state.userId = null;
      state.accessToken = null;
      authStorage.clearSession();
    },
  },
  extraReducers: (builder) => {
    builder.addCase(bootstrapAuth.fulfilled, (state, action) => {
      if (!action.payload) {
        state.status = 'unauthenticated';
        return;
      }

      state.status = 'authenticated';
      state.userId = action.payload.userId;
      state.accessToken = action.payload.tokens.accessToken;
    });
  },
});

export const authActions = authSlice.actions;
export const authReducer = authSlice.reducer;
