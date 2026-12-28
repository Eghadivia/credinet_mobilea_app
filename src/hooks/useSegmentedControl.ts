/* eslint-disable react-hooks/refs */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Animated, type LayoutChangeEvent } from "react-native";

import { scaleSize } from "@/utils/responsiveSize";

const TRACK_PADDING = scaleSize(3);
const TAB_GAP = scaleSize(4);

type Params<T extends string> = {
  tabs: { key: T }[];
  value: T;
  disabled: boolean;
  onChange: (key: T) => void;
};

/**
 * Handles segmented control sizing, animation and selection logic.
 */
const useSegmentedControl = <T extends string>({
  tabs,
  value,
  disabled,
  onChange,
}: Params<T>) => {
  const [trackWidth, setTrackWidth] = useState(0);

  const indicatorX = useRef(new Animated.Value(0)).current;
  const indicatorScale = useRef(new Animated.Value(1)).current;

  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.key === value),
  );

  const tabWidth = useMemo(() => {
    if (!trackWidth || tabs.length === 0) {
      return 0;
    }

    const innerWidth =
      trackWidth - TRACK_PADDING * 2 - TAB_GAP * (tabs.length - 1);

    return innerWidth / tabs.length;
  }, [tabs.length, trackWidth]);

  useEffect(() => {
    if (!tabWidth) {
      return;
    }

    const toValue = TRACK_PADDING + activeIndex * (tabWidth + TAB_GAP);

    Animated.parallel([
      Animated.spring(indicatorX, {
        toValue,
        tension: 72,
        friction: 11,
        velocity: 0.4,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(indicatorScale, {
          toValue: 0.96,
          duration: 90,
          useNativeDriver: true,
        }),
        Animated.spring(indicatorScale, {
          toValue: 1,
          tension: 120,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [activeIndex, indicatorScale, indicatorX, tabWidth]);

  /**
   * Measures the track so equal-width tabs and the sliding pill can be sized.
   */
  const handleTrackLayout = useCallback((event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  }, []);

  /**
   * Selects a tab when the control is enabled.
   */
  const handlePress = useCallback(
    (key: T) => {
      if (disabled || key === value) {
        return;
      }

      onChange(key);
    },
    [disabled, onChange, value],
  );

  return {
    indicatorScale,
    indicatorX,
    tabWidth,
    handleTrackLayout,
    handlePress,
  };
};

export default useSegmentedControl;
