/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable indent */
import { Download } from "lucide-react-native";
import React, { memo, useCallback } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import DateTimePicker from "react-native-ui-datepicker";

import { PrimaryButton } from "@/components/common";
import {
  HistoryDateFilter,
  HistoryFilterChipGroup,
} from "@/containers/auth/historyTab/history/components";
import HistoryFilterHeader from "@/containers/auth/historyTab/history/components/HistoryFilterHeader";
import { type HistoryFilters } from "@/containers/auth/historyTab/history/history.types";
import { useBottomSheetAnimation } from "@/containers/auth/historyTab/history/hooks/useBottomSheetAnimation";
import { useHistoryFilterModal } from "@/containers/auth/historyTab/history/hooks/useHistoryFilterModal";
import { useTranslation } from "@/localization";
import { radius, spacing, textStyles, useTheme } from "@/theme";
import { HistoryDateField } from "@/utils/globalTypes";
import { isIOS, scaleSize } from "@/utils/responsiveSize";

export type HistoryFilterModalProps = {
  visible: boolean;
  filters: HistoryFilters;
  onClose: () => void;
  onApply: (filters: HistoryFilters) => void;
};

type HistoryFilterModalContentProps = {
  filters: HistoryFilters;
  onClose: () => void;
  onApply: (filters: HistoryFilters) => void;
};

/**
 * Filter sheet body — remounted on each open so draft state stays in sync.
 */
const HistoryFilterModalContent = ({
  filters,
  onClose,
  onApply,
}: HistoryFilterModalContentProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const { backdropOpacity, cardOpacity, cardTranslateY } =
    useBottomSheetAnimation();

  const {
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
  } = useHistoryFilterModal(filters);

  /**
   * Triggers export and safely dismisses the modal on iOS prior to launching
   * the native file previewer to avoid UI freezing.
   */
  const onExportPress = useCallback(async () => {
    if (isIOS) {
      onClose();
      setTimeout(async () => {
        await handleExportAll();
      }, 300);
    } else {
      await handleExportAll();
    }
  }, [handleExportAll, onClose]);

  return (
    <View style={styles.overlay}>
      <Animated.View
        style={[
          styles.backdrop,
          { backgroundColor: colors.modalBackdrop, opacity: backdropOpacity },
        ]}
      >
        <TouchableOpacity
          accessibilityLabel={t("cancel")}
          accessibilityRole="button"
          activeOpacity={0.7}
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            opacity: cardOpacity,
            shadowColor: colors.shadow,
            transform: [{ translateY: cardTranslateY }],
          },
        ]}
      >
        {/* Filter header and close button */}
        <HistoryFilterHeader onClose={onClose} />

        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          style={styles.scroll}
        >
          {/*History Date filter UI*/}
          <HistoryDateFilter
            activeDateField={activeDateField}
            fromPicker={fromPicker}
            toPicker={toPicker}
            onDateFieldPress={handleDateFieldPress}
          />

          {activeDateField === HistoryDateField.FROM.key ? (
            <View
              style={[
                styles.pickerCard,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <DateTimePicker
                components={pickerComponents}
                date={fromPicker.pickerDate}
                mode="single"
                maxDate={draft.to ? new Date(draft.to) : undefined}
                onChange={fromPicker.handlePickerChange}
                styles={pickerStyles}
              />
            </View>
          ) : null}

          {activeDateField === HistoryDateField.TO.key ? (
            <View
              style={[
                styles.pickerCard,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <DateTimePicker
                components={pickerComponents}
                date={toPicker.pickerDate}
                mode="single"
                minDate={draft.from ? new Date(draft.from) : undefined}
                onChange={toPicker.handlePickerChange}
                styles={pickerStyles}
              />
            </View>
          ) : null}

          {/* Render Service Type filter options */}
          <HistoryFilterChipGroup
            title={t("historyFilterServiceType")}
            options={typeOptions}
            selectedValue={draft.type}
            onSelect={(type) => setDraft((prev) => ({ ...prev, type }))}
            style={styles.sectionLabelSpaced}
          />

          {/* Render Status filter options */}
          <HistoryFilterChipGroup
            title={t("historyFilterStatus")}
            options={statusOptions}
            selectedValue={draft.status}
            onSelect={(status) => setDraft((prev) => ({ ...prev, status }))}
            style={styles.sectionLabelSpaced}
          />

          <PrimaryButton
            buttonStyle={styles.exportAllButton}
            disabled={isExporting}
            loading={isExporting}
            onPress={onExportPress}
            rightIcon={
              <Download
                color={colors.white}
                size={scaleSize(16)}
                strokeWidth={2.5}
              />
            }
            textStyle={styles.actionButtonTitle}
            title={t("historyFilterExportAll")}
          />
        </ScrollView>

        <View style={styles.actions}>
          <View style={styles.actionButtonWrap}>
            <PrimaryButton
              buttonStyle={[
                styles.actionButton,
                styles.clearButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.primary,
                },
              ]}
              onPress={() => handleClearFilters(onApply)}
              textStyle={[styles.actionButtonTitle, { color: colors.primary }]}
              title={t("historyFilterClear")}
            />
          </View>

          <View style={styles.actionButtonWrap}>
            <PrimaryButton
              buttonStyle={styles.actionButton}
              onPress={() => handleApply(onApply)}
              textStyle={styles.actionButtonTitle}
              title={t("historyFilterApply")}
            />
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

/**
 * Bottom-sheet style modal for History date, service type, and status filters.
 */
const HistoryFilterModal = ({
  visible,
  filters,
  onClose,
  onApply,
}: HistoryFilterModalProps) => (
  <Modal
    animationType="none"
    onRequestClose={onClose}
    transparent
    visible={visible}
  >
    {visible ? (
      <HistoryFilterModalContent
        filters={filters}
        onApply={onApply}
        onClose={onClose}
      />
    ) : null}
  </Modal>
);

export default memo(HistoryFilterModal);

const styles = StyleSheet.create({
  actionButton: {
    borderRadius: radius.full,
    height: scaleSize(40),
    maxWidth: "100%",
    width: "100%",
  },
  actionButtonTitle: {
    fontSize: textStyles.small.fontSize,
    lineHeight: textStyles.small.lineHeight,
  },
  actionButtonWrap: {
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  card: {
    borderTopLeftRadius: radius["2xl"],
    borderTopRightRadius: radius["2xl"],
    elevation: 12,
    maxHeight: "82%",
    paddingBottom: spacing["2xl"],
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    shadowOffset: { height: scaleSize(-4), width: 0 },
    shadowOpacity: 0.12,
    shadowRadius: scaleSize(16),
  },
  clearButton: {
    borderWidth: 1.5,
  },

  exportAllButton: {
    borderRadius: radius.full,
    height: scaleSize(40),
    marginBottom: spacing.md,
    maxWidth: "100%",
    width: "100%",
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  pickerCard: {
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.md,
    overflow: "hidden",
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
  },
  scroll: {
    flexGrow: 0,
  },
  sectionLabelSpaced: {
    marginTop: spacing.none,
  },
});
