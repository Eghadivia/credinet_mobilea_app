import { useCallback, useMemo, useState } from "react";
import { useDefaultStyles } from "react-native-ui-datepicker";

import {
  getThemedDatePickerComponents,
  getThemedDatePickerStyles,
  getTodayApiDateString,
  useDatePicker,
} from "@/hooks/useDatePicker";
import { useFileDownload } from "@/hooks/useFileDownload";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import {
  useGetAllReceiptsMutation,
  useGetEducationAvailabilityApiMeQuery,
} from "@/redux";
import { useTheme } from "@/theme";
import { type HistoryDateFieldKey } from "@/utils/globalTypes";

import {
  EMPTY_HISTORY_FILTERS,
  type HistoryFilters,
  type HistoryServiceType,
  type HistoryStatus,
} from "../history.types";

type ChipOption<T extends string> = {
  value: T;
  label: string;
};

/**
 * Manages the state and business logic for the History Filter modal.
 */
export const useHistoryFilterModal = (filters: HistoryFilters) => {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();

  const { showServerError, showServerSuccess } = useServerError();
  const { saveBase64File, isLoading: isSavingReceipt } = useFileDownload();

  const { data: educationAvailabilityData } =
    useGetEducationAvailabilityApiMeQuery();

  const [getAllReceipts, { isLoading: isFetchingReceipts }] =
    useGetAllReceiptsMutation();

  const defaultPickerStyles = useDefaultStyles(isDark ? "dark" : "light");

  const today = getTodayApiDateString();

  const isExporting = isFetchingReceipts || isSavingReceipt;

  const [draft, setDraft] = useState<HistoryFilters>(filters);

  const [activeDateField, setActiveDateField] =
    useState<HistoryDateFieldKey | null>(null);

  /**
   * Checks whether the selected "To" date is earlier than the "From" date.
   */
  const isToDateBeforeFromDate = useCallback((from: string, to: string) => {
    if (!from || !to) return false;

    return new Date(to).getTime() < new Date(from).getTime();
  }, []);

  /**
   * Updates the selected "From" date and closes the date picker.
   */
  const handleFromDateChange = useCallback((from: string) => {
    setDraft((prev) => {
      // If current To date is older than new From date,
      // reset To date to the new From date
      const nextTo =
        prev.to && new Date(prev.to).getTime() < new Date(from).getTime()
          ? from
          : prev.to;

      return {
        ...prev,
        from,
        to: nextTo,
      };
    });

    setActiveDateField(null);
  }, []);

  /**
   * Updates the selected "To" date and closes the date picker.
   */
  const handleToDateChange = useCallback(
    (to: string) => {
      setDraft((prev) => {
        if (
          prev.from &&
          new Date(to).getTime() < new Date(prev.from).getTime()
        ) {
          showServerError(t("historyFilterInvalidDate"));

          return prev;
        }

        return {
          ...prev,
          to,
        };
      });

      setActiveDateField(null);
    },
    [showServerError, t],
  );

  /**
   * Validates the selected date range before applying the filters.
   * Prevents applying filters when the "To" date is earlier than the "From" date.
   */
  const handleApply = useCallback(
    (onApply: (filters: HistoryFilters) => void) => {
      if (isToDateBeforeFromDate(draft.from, draft.to)) {
        showServerError(t("historyFilterInvalidDate"));
        return;
      }

      onApply(draft);
    },
    [draft, isToDateBeforeFromDate, showServerError, t],
  );

  const fromPicker = useDatePicker({
    value: draft.from,
    fallbackDate: today,
    onChange: handleFromDateChange,
  });

  const toPicker = useDatePicker({
    value: draft.to,
    fallbackDate: today,
    onChange: handleToDateChange,
  });

  /**
   * Creates themed styles for the date picker.
   */
  const pickerStyles = useMemo(
    () => getThemedDatePickerStyles(colors, defaultPickerStyles),
    [colors, defaultPickerStyles],
  );

  /**
   * Creates themed date picker components.
   */
  const pickerComponents = useMemo(
    () => getThemedDatePickerComponents(colors),
    [colors],
  );

  /**
   * Available service type filter options.
   * Includes "EDUCATION" conditionally based on API availability.
   */
  const typeOptions = useMemo<ChipOption<HistoryServiceType>[]>(() => {
    const options: ChipOption<HistoryServiceType>[] = [
      { value: "", label: t("historyFilterAll") },
      { value: "AIRTIME", label: t("homeAirtime") },
      { value: "DATA", label: t("homeData") },
      { value: "ELECTRICITY", label: t("homeElectricity") },
      { value: "CABLE", label: t("homeCable") },
    ];

    if (educationAvailabilityData?.educationAvailable === true) {
      options.push({ value: "EDUCATION", label: t("homeEducation") });
    }

    return options;
  }, [t, educationAvailabilityData?.educationAvailable]);

  /**
   * Available transaction status filter options.
   */
  const statusOptions = useMemo<ChipOption<HistoryStatus>[]>(
    () => [
      { value: "", label: t("historyFilterAll") },
      { value: "SUCCESS", label: t("historyFilterStatusSuccess") },
      { value: "PENDING", label: t("historyFilterStatusPending") },
      { value: "FAILED", label: t("historyFilterStatusFailed") },
      { value: "REFUNDED", label: t("historyFilterStatusRefunded") },
    ],
    [t],
  );

  /**
   * Toggles the active date picker field.
   */
  const handleDateFieldPress = useCallback((field: HistoryDateFieldKey) => {
    setActiveDateField((current) => (current === field ? null : field));
  }, []);

  /**
   * Downloads and saves all available transaction receipts as a PDF.
   */
  const handleExportAll = useCallback(async () => {
    if (isExporting) return;

    try {
      const response = await getAllReceipts().unwrap();

      if (!response.file) {
        showServerError(response.message || t("transactionReceiptMissing"));
        return;
      }

      const uniqueFileName = response.filename
        ? response.filename.replace(/\.pdf$/i, `-${Date.now()}.pdf`)
        : `credinet-receipts-all-${Date.now()}.pdf`;

      await saveBase64File({
        base64: response.file,
        fileName: uniqueFileName,
      });

      showServerSuccess(response.message);
    } catch (error) {
      showServerError(error);
    }
  }, [
    getAllReceipts,
    isExporting,
    saveBase64File,
    showServerError,
    showServerSuccess,
    t,
  ]);

  /**
   * Resets all filter values to defaults, closes date pickers,
   * and optionally executes the onApply callback with empty filters.
   */
  const handleClearFilters = useCallback(
    (onApply?: (filters: HistoryFilters) => void) => {
      setDraft(EMPTY_HISTORY_FILTERS);
      setActiveDateField(null);

      if (onApply) {
        onApply(EMPTY_HISTORY_FILTERS);
      }
    },
    [],
  );

  return {
    draft,
    setDraft,

    activeDateField,
    handleDateFieldPress,

    fromPicker,
    toPicker,

    pickerStyles,
    pickerComponents,

    typeOptions,
    statusOptions,

    handleClearFilters,

    handleExportAll,
    isExporting,

    handleApply,
  };
};
