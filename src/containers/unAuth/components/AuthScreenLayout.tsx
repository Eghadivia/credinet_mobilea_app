import React from "react";
import {
  KeyboardAvoidingView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { AppStatusBar } from "@/components/common";
import ScreenProvider from "@/providers/ScreenProvider";
import { isIOS } from "@/utils/platform";

type AuthScreenLayoutProps = {
  scrollContentStyle: StyleProp<ViewStyle>;
  header?: React.ReactNode;
  children: React.ReactNode;
};

/** Top / sides only — bottom gap is owned by each screen. */
const AUTH_SAFE_AREA_EDGES = ["top", "left", "right"] as const;

/**
 * Shared authentication screen layout.
 */
export const AuthScreenLayout = ({
  scrollContentStyle,
  header,
  children,
}: AuthScreenLayoutProps) => {
  return (
    <ScreenProvider edges={[...AUTH_SAFE_AREA_EDGES]}>
      <AppStatusBar />
      <View style={styles.flex}>
        {header ?? null}

        <KeyboardAvoidingView
          behavior={isIOS ? "padding" : undefined}
          style={styles.flex}
        >
          <KeyboardAwareScrollView
            bounces={false}
            contentContainerStyle={[styles.scrollContent, scrollContentStyle]}
            enableAutomaticScroll
            enableOnAndroid
            extraHeight={120}
            extraScrollHeight={30}
            keyboardOpeningTime={0}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.content}>{children}</View>
          </KeyboardAwareScrollView>
        </KeyboardAvoidingView>
      </View>
    </ScreenProvider>
  );
};

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    width: "100%",
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
