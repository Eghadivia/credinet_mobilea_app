import React, {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type {
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";

type TabBarScrollContextValue = {
  isScrolling: boolean;
  setIsScrolling: (scrolling: boolean) => void;
};

const TabBarScrollContext = createContext<TabBarScrollContextValue | null>(
  null,
);

/**
 * Provides floating tab bar scroll state to tab screens and BottomNavigator.
 */
export const TabBarScrollProvider = ({ children }: PropsWithChildren) => {
  const [isScrolling, setIsScrollingState] = useState(false);

  /** Updates whether a tab screen is currently scrolling. */
  const setIsScrolling = useCallback((scrolling: boolean) => {
    setIsScrollingState(scrolling);
  }, []);

  const value = useMemo(
    () => ({ isScrolling, setIsScrolling }),
    [isScrolling, setIsScrolling],
  );

  return (
    <TabBarScrollContext.Provider value={value}>
      {children}
    </TabBarScrollContext.Provider>
  );
};

/**
 * Reads floating tab bar scroll state (must be under TabBarScrollProvider).
 */
export const useTabBarScroll = (): TabBarScrollContextValue => {
  const context = useContext(TabBarScrollContext);

  if (!context) {
    throw new Error("useTabBarScroll must be used within TabBarScrollProvider");
  }

  return context;
};

export type TabBarScrollHandlers = {
  onScrollBeginDrag: () => void;
  onMomentumScrollBegin: () => void;
  onScrollEndDrag: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onMomentumScrollEnd: () => void;
};

/**
 * Scroll handlers that switch the floating tab bar to translucent while scrolling.
 */
export const useTabBarScrollHandlers = (): TabBarScrollHandlers => {
  const { setIsScrolling } = useTabBarScroll();

  return useMemo(
    () => ({
      /** Marks the tab bar as scrolling when the user starts dragging. */
      onScrollBeginDrag: () => {
        setIsScrolling(true);
      },
      /** Keeps the tab bar translucent during momentum scroll. */
      onMomentumScrollBegin: () => {
        setIsScrolling(true);
      },
      /**
       * Clears scrolling when drag ends with no remaining momentum.
       */
      onScrollEndDrag: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const velocityY = event.nativeEvent.velocity?.y ?? 0;

        if (Math.abs(velocityY) < 0.01) {
          setIsScrolling(false);
        }
      },
      /** Clears scrolling when momentum finishes. */
      onMomentumScrollEnd: () => {
        setIsScrolling(false);
      },
    }),
    [setIsScrolling],
  );
};
