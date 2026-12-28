import { ClipboardList, Landmark, QrCode, Tv, Wifi } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { AirTimeIcon, OnboardingStepSixIcon } from "@/assets/svg";
import { OnboardingSideLabel } from "@/components/common";
import { useTranslation } from "@/localization";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const SCREEN_SIDE_PADDING = scaleSize(18);
const CENTER_WIDTH = scaleSize(240);
const CENTER_HEIGHT = scaleSize(370);
const SIDE_ICON_SIZE = scaleSize(51);
const INNER_ICON_SIZE = scaleSize(22);
const SIDE_VERTICAL_GAP = scaleSize(14);

type SideServiceItemProps = {
  icon: React.ReactNode;
  label: string;
};

/** Renders one side service badge with label beneath the icon. */
const SideServiceItem = ({ icon, label }: SideServiceItemProps) => (
  <View style={styles.sideItem}>
    {icon}
    <OnboardingSideLabel
      style={styles.sideLabel}
      text={label}
      textAlign="center"
    />
  </View>
);

/** Lucide icon inside the onboarding side badge ring (matches air-time.svg size). */
const SideLucideBadge = ({
  Icon,
}: {
  Icon: React.ComponentType<{
    color: string;
    size: number;
    strokeWidth?: number;
  }>;
}) => {
  const { colors } = useTheme();
  const lightRedBgColor = "rgba(252, 72, 76, 0.1)";

  return (
    <View
      style={[
        styles.sideIconRing,
        {
          backgroundColor: lightRedBgColor,
          borderColor: colors.primary,
        },
      ]}
    >
      <Icon color={colors.primary} size={INNER_ICON_SIZE} strokeWidth={2} />
    </View>
  );
};

/**
 * Final onboarding hero — center portrait with three service badges per side.
 */
const OnboardingFinalIllustration = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.row}>
      <View style={styles.sideColumn}>
        <SideServiceItem
          icon={<AirTimeIcon height={SIDE_ICON_SIZE} width={SIDE_ICON_SIZE} />}
          label={t("onboardingSideAirTime")}
        />
        <SideServiceItem
          icon={<SideLucideBadge Icon={Wifi} />}
          label={t("onboardingSideData")}
        />
        <SideServiceItem
          icon={<SideLucideBadge Icon={ClipboardList} />}
          label={t("onboardingSideBills")}
        />
      </View>
      <OnboardingStepSixIcon height={CENTER_HEIGHT} width={CENTER_WIDTH} />
      <View style={styles.sideColumn}>
        <SideServiceItem
          icon={<SideLucideBadge Icon={Landmark} />}
          label={t("onboardingSideBankTransfer")}
        />
        <SideServiceItem
          icon={<SideLucideBadge Icon={Tv} />}
          label={t("onboardingSideCableTv")}
        />
        <SideServiceItem
          icon={<SideLucideBadge Icon={QrCode} />}
          label={t("onboardingSideQrPay")}
        />
      </View>
    </View>
  );
};

export default memo(OnboardingFinalIllustration);

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: SCREEN_SIDE_PADDING,
    width: "100%",
  },
  sideColumn: {
    gap: SIDE_VERTICAL_GAP,
    justifyContent: "center",
    marginBottom: scaleSize(130),
  },
  sideIconRing: {
    alignItems: "center",
    borderRadius: SIDE_ICON_SIZE / 2,
    borderWidth: 1,
    height: SIDE_ICON_SIZE,
    justifyContent: "center",
    width: SIDE_ICON_SIZE,
  },
  sideItem: {
    alignItems: "center",
    maxWidth: scaleSize(68),
  },
  sideLabel: {
    marginTop: scaleSize(4),
  },
});
