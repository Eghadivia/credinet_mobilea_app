import React, { type FC } from "react";
import { StyleSheet, View } from "react-native";

import { LoginTerms, LoginTermsLink, TextLink } from "@/components/common";
import { useTranslation } from "@/localization";
import { scaleSize } from "@/utils";

interface ILegalContentSectionProps {
  onTermConditionClick: () => void;
  onPrivacyPolicyClick: () => void;
}
/**
 * Legal Content Section UI
 */
const LegalContentSection: FC<ILegalContentSectionProps> = ({
  onTermConditionClick,
  onPrivacyPolicyClick,
}) => {
  const { t } = useTranslation();
  return (
    <View style={styles.termsRow}>
      <LoginTerms textAlign="center" style={styles.description}>
        {t("termsPrefix")}
        <TextLink onPress={onTermConditionClick}>
          <LoginTermsLink style={styles.termsLink} text={t("terms")} />
        </TextLink>
        {t("termsAnd")}
        <TextLink onPress={onPrivacyPolicyClick}>
          <LoginTermsLink style={styles.termsLink} text={t("privacyPolicy")} />
        </TextLink>
      </LoginTerms>
    </View>
  );
};

export default LegalContentSection;

const styles = StyleSheet.create({
  description: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
  },
  termsLink: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    textDecorationLine: "underline",
  },
  termsRow: {
    alignItems: "center",
    paddingHorizontal: scaleSize(70),
  },
});
