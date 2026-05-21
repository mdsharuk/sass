import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { UserProfile, AuthStatus } from "@/types/auth.types";

interface AuthState {
  user: UserProfile | null;
  accessToken: string | null;
  permissions: string[];
  status: AuthStatus;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  permissions: [],
  status: "idle",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(
      state,
      action: PayloadAction<{ user: UserProfile; accessToken?: string }>,
    ) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken ?? state.accessToken;
      state.permissions = action.payload.user.permissions ?? [];
      state.status = "authenticated";
    },
    setAccessToken(state, action: PayloadAction<string | null>) {
      state.accessToken = action.payload;
    },
    clearAuth(state) {
      state.user = null;
      state.accessToken = null;
      state.permissions = [];
      state.status = "unauthenticated";
    },
    setStatus(state, action: PayloadAction<AuthStatus>) {
      state.status = action.payload;
    },
  },
});

export const { setAuth, setAccessToken, clearAuth, setStatus } =
  authSlice.actions;
export default authSlice.reducer;
