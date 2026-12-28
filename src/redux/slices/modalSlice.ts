import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import {
  type AppModalState,
  INITIAL_MODAL_STATE,
  type ShowAppModalPayload,
} from "./modalSlice.types";

const modalSlice = createSlice({
  name: "modal",
  initialState: INITIAL_MODAL_STATE,
  reducers: {
    /**
     * Shows the global app modal with the given message and optional title/variant.
     */
    showAppModal: (state, action: PayloadAction<ShowAppModalPayload>) => {
      state.visible = true;
      state.message = action.payload.message;
      state.title = action.payload.title ?? "";
      state.variant = action.payload.variant ?? "error";
    },
    /**
     * Hides the global app modal and clears its content.
     */
    hideAppModal: (state) => {
      state.visible = false;
      state.title = "";
      state.message = "";
      state.variant = "error";
    },
  },
});

export const { showAppModal, hideAppModal } = modalSlice.actions;

export const modalReducer = modalSlice.reducer;

export type { AppModalState };
