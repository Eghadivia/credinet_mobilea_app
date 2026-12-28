import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AppState = {
  isAppReady: boolean;
};

const initialState: AppState = {
  isAppReady: false,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    /**
     * Mark the app bootstrap flow as ready.
     */
    setAppReady: (state, action: PayloadAction<boolean>) => {
      state.isAppReady = action.payload;
    },
  },
});

export const { setAppReady } = appSlice.actions;
export const appReducer = appSlice.reducer;
