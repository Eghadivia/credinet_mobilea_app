import dayjs from "dayjs";
import React, { useCallback, useMemo } from "react";
import { Text, type TextStyle } from "react-native";
import type {
  CalendarComponents,
  CalendarWeek,
  DateType,
  Styles,
} from "react-native-ui-datepicker";

import { fontFamily, radius, textStyles } from "@/theme";
import type { ThemeColors } from "@/theme/types";
import { scaleSize } from "@/utils/responsiveSize";

/** Fixed size for selected / today day markers so the fill renders as a true circle. */
const DAY_CIRCLE_SIZE = scaleSize(36);

/** Shared layout for circular selected and today day cells. */
const dayCircleStyle = {
  alignItems: "center" as const,
  alignSelf: "center" as const,
  borderRadius: radius.full,
  flex: 0,
  height: DAY_CIRCLE_SIZE,
  justifyContent: "center" as const,
  overflow: "hidden" as const,
  width: DAY_CIRCLE_SIZE,
};

/** Options for configuring a single date picker instance. */
export type UseDatePickerOptions = {
  /** Current value in YYYY-MM-DD format. Empty string uses the fallback date in the picker. */
  value?: string;
  /** Date shown in the picker when `value` is empty. Defaults to today. */
  fallbackDate?: string;
  /** Called when the user selects a date (YYYY-MM-DD). */
  onChange?: (date: string) => void;
};

/** Result returned by `useDatePicker`. */
export type UseDatePickerResult = {
  /** Display / API value in YYYY-MM-DD format. */
  dateString: string;
  /** Value passed to `DateTimePicker`. */
  pickerDate: DateType;
  handlePickerChange: (params: { date: DateType }) => void;
};

/**
 * Maps app theme colors onto react-native-ui-datepicker styles.
 */
export const getThemedDatePickerStyles = (
  colors: ThemeColors,
  base: Styles,
): Styles => {
  const styles = Object.assign({}, base) as Styles;

  styles.button_next_image = Object.assign({}, base.button_next_image, {
    tintColor: colors.white,
  });
  styles.button_prev_image = Object.assign({}, base.button_prev_image, {
    tintColor: colors.white,
  });

  styles.day_label = Object.assign({}, base.day_label, { color: colors.white });
  styles.month_label = Object.assign({}, base.month_label, {
    color: colors.white,
  });
  styles.month_selector_label = Object.assign({}, base.month_selector_label, {
    color: colors.white,
  });
  styles.year_label = Object.assign({}, base.year_label, {
    color: colors.white,
  });
  styles.year_selector_label = Object.assign({}, base.year_selector_label, {
    color: colors.white,
  });
  styles.weekday_label = Object.assign({}, base.weekday_label, {
    color: colors.white,
  });
  styles.selected_label = Object.assign({}, base.selected_label, {
    color: colors.white,
  });
  styles.selected_month_label = Object.assign({}, base.selected_month_label, {
    color: colors.white,
  });
  styles.selected_year_label = Object.assign({}, base.selected_year_label, {
    color: colors.white,
  });
  styles.active_year_label = Object.assign({}, base.active_year_label, {
    color: colors.white,
  });

  styles.disabled_label = Object.assign({}, base.disabled_label, {
    color: colors.textSecondary,
  });
  styles.outside_label = Object.assign({}, base.outside_label, {
    color: colors.textSecondary,
  });

  styles.month = Object.assign({}, base.month, {
    borderColor: colors.cardBorder,
  });
  styles.year = Object.assign({}, base.year, {
    borderColor: colors.cardBorder,
  });

  styles.selected = Object.assign({}, base.selected, dayCircleStyle, {
    backgroundColor: colors.primary,
  });
  styles.selected_month = Object.assign({}, base.selected_month, {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  });
  styles.selected_year = Object.assign({}, base.selected_year, {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  });

  styles.today = Object.assign({}, base.today, dayCircleStyle, {
    backgroundColor: colors.selectedBackground,
    borderColor: colors.primary,
    borderWidth: 1,
  });
  styles.today_label = Object.assign({}, base.today_label, {
    color: colors.primary,
  });

  styles.active_year = Object.assign({}, base.active_year, {
    backgroundColor: colors.selectedBackground,
    borderColor: colors.selectedBorder,
  });

  return styles;
};

const weekdayLabelBaseStyle: TextStyle = {
  fontFamily: fontFamily.medium,
  fontSize: textStyles.label.fontSize,
  lineHeight: textStyles.label.lineHeight,
  textAlign: "center",
  textTransform: "uppercase",
};

/**
 * Date picker component overrides — Sunday weekday label in red, others white.
 */
export const getThemedDatePickerComponents = (
  colors: ThemeColors,
): CalendarComponents => ({
  /**
   * Renders one weekday header cell (SUN…SAT); Sunday uses danger red.
   */
  Weekday: (weekday: CalendarWeek) => (
    <Text
      style={[
        weekdayLabelBaseStyle,
        {
          color: weekday.index === 0 ? colors.danger : colors.white,
        },
      ]}
    >
      {weekday.name.short.toUpperCase()}
    </Text>
  ),
});

/**
 * Formats a Date as YYYY-MM-DD.
 */
export const formatDateToApiString = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

/**
 * Returns today's date formatted as YYYY-MM-DD.
 */
export const getTodayApiDateString = (): string =>
  formatDateToApiString(new Date());

/**
 * Converts a YYYY-MM-DD string to a dayjs instance, falling back to today.
 */
export const toPickerDate = (
  value?: string,
  fallbackDate?: string,
): DateType => {
  const resolved =
    value?.trim() || fallbackDate?.trim() || getTodayApiDateString();

  return dayjs(resolved);
};

/**
 * Reusable date picker state for a single date field.
 */
export const useDatePicker = ({
  value = "",
  fallbackDate = getTodayApiDateString(),
  onChange,
}: UseDatePickerOptions = {}): UseDatePickerResult => {
  const dateString = value.trim() || fallbackDate;

  const pickerDate = useMemo(
    () => toPickerDate(value, fallbackDate),
    [fallbackDate, value],
  );

  /**
   * Updates the selected date from the calendar picker.
   */
  const handlePickerChange = useCallback(
    ({ date }: { date: DateType }) => {
      if (!date) {
        return;
      }

      const formatted = dayjs(date).format("YYYY-MM-DD");
      onChange?.(formatted);
    },
    [onChange],
  );

  return {
    dateString,
    pickerDate,
    handlePickerChange,
  };
};

// Transaction list item date time format
export interface FormattedDateTime {
  date: string;
  time: string;
}

/**
 * Formats a date time string as MM/DD/YYYY hh:mm AM/PM.
 */
export const formatTransactionDateTime = (
  dateTime: string,
): FormattedDateTime => ({
  date: dayjs(dateTime).format("MMM DD, YYYY"),
  time: dayjs(dateTime).format("hh:mm A"),
});
