import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MyTutorProfileResponse } from "@/features/onboarding/types";
import { logout } from "./auth-slice";

export type TutorProfileLoadStatus = "idle" | "loading" | "ready" | "error";

export interface TutorProfileState {
  /** Cached `GET /tutors/me/profile` payload. */
  data: MyTutorProfileResponse | null;
  /** Owner of the cached row — cleared when auth user changes. */
  userId: number | null;
  status: TutorProfileLoadStatus;
  error: string | null;
  /** Epoch ms of the last successful fetch. */
  fetchedAt: number | null;
}

const initialState: TutorProfileState = {
  data: null,
  userId: null,
  status: "idle",
  error: null,
  fetchedAt: null,
};

interface SetTutorProfilePayload {
  data: MyTutorProfileResponse;
  userId: number;
  fetchedAt?: number;
}

/**
 * In-memory Redux cache for `GET /tutors/me/profile`.
 * Not persisted — cleared on logout and after profile writes.
 */
const tutorProfileSlice = createSlice({
  name: "tutorProfile",
  initialState,
  reducers: {
    tutorProfileLoading(state, action: PayloadAction<{ userId: number }>) {
      state.status = "loading";
      state.error = null;
      state.userId = action.payload.userId;
    },
    setTutorProfile(state, action: PayloadAction<SetTutorProfilePayload>) {
      state.data = action.payload.data;
      state.userId = action.payload.userId;
      state.status = "ready";
      state.error = null;
      state.fetchedAt = action.payload.fetchedAt ?? Date.now();
    },
    tutorProfileError(
      state,
      action: PayloadAction<{ message: string; userId: number }>,
    ) {
      state.status = "error";
      state.error = action.payload.message;
      state.userId = action.payload.userId;
    },
    clearTutorProfile() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout, () => initialState);
  },
});

export const {
  tutorProfileLoading,
  setTutorProfile,
  tutorProfileError,
  clearTutorProfile,
} = tutorProfileSlice.actions;

export default tutorProfileSlice.reducer;
