import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  OrganizationOnboardingFlags,
  TutorOnboardingFlags,
} from "@/features/auth/types";

/** Public user fields kept in the auth store (matches backend `toPublicUser`). */
export interface AuthUserState {
  id: number;
  name: string;
  email: string;
  roles: string[];
  emailVerified: boolean;
  status: string;
  verificationStatus?: string | null;
  profileImage?: string | null;
  tutorProfile?: TutorOnboardingFlags | null;
  organization?: OrganizationOnboardingFlags | null;
}

export interface AuthState {
  user: AuthUserState | null;
  token: string | null;
  refreshToken: string | null;
  /** `true` until redux-persist rehydration finishes (or auth is marked ready). */
  isLoading: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isLoading: true,
};

interface SetLoginPayload {
  user: AuthUserState;
  token: string;
  refreshToken?: string | null;
}

interface SetTokensPayload {
  token?: string | null;
  refreshToken?: string | null;
}

/**
 * Auth slice — same shape/actions as the Admin panel (`setLogin`, `setTokens`,
 * `logout`, …). Tokens are persisted to localStorage via redux-persist.
 */
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLogin(state, action: PayloadAction<SetLoginPayload>) {
      const { user, token, refreshToken = null } = action.payload;
      state.user = user;
      state.token = token;
      state.refreshToken = refreshToken;
      state.isLoading = false;
    },
    setTokens(state, action: PayloadAction<SetTokensPayload>) {
      const { token, refreshToken } = action.payload;
      if (token !== undefined) {
        state.token = token;
      }
      if (refreshToken !== undefined) {
        state.refreshToken = refreshToken;
      }
    },
    setUser(state, action: PayloadAction<{ user: AuthUserState | null }>) {
      state.user = action.payload.user;
      state.isLoading = false;
    },
    setAuthReady(state) {
      state.isLoading = false;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isLoading = false;
    },
  },
});

export const { setLogin, setTokens, setUser, setAuthReady, logout } = authSlice.actions;
export default authSlice.reducer;
