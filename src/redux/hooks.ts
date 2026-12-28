import { type TypedUseSelectorHook,useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "./store";

/** Typed dispatch hook bound to the app store. */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
