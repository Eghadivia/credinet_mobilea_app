import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import {
  loadPersistedSliceState,
  persistKeys,
} from "../persist/mmkvStorage";

export type User = {
  id: string;
  name: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  profileImage?: string | null;
  role?: string;
  status?: string;
  isVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
  termsAccepted?: boolean;
  rememberMe?: boolean;
};

export type UserState = {
  user: User | null;
};

const initialState: UserState = loadPersistedSliceState(persistKeys.user, {
  user: null,
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    /**
     * Save the authenticated user profile.
     */
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    /**
     * Clear the stored user profile.
     */
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export const userReducer = userSlice.reducer;
