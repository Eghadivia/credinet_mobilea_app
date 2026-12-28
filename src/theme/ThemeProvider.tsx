import type { PropsWithChildren } from "react";

/**
 * Theme state is managed by Redux (`theme` slice).
 * This wrapper is kept for app structure consistency.
 */
export const ThemeProvider = ({ children }: PropsWithChildren) => children;
