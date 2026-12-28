import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useCallback, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Video } from "react-native-video";

import { AnimatedSplashVideo } from "@/assets/videos";
import { AppStatusBar } from "@/components/common";
import { splashStyles } from "@/containers/splash/components";
import RouteEnum from "@/navigation/RouteEnum";
import type { RootParamList } from "@/navigation/RouteTypes";
import { clearAuthenticatedSession, setSession, useAppDispatch } from "@/redux";
import { refreshAccessToken } from "@/services";
import {
  clearTokens,
  getAuthSession,
  isAccessTokenExpired,
  isOnboardingCompleted,
  isRefreshTokenExpired,
} from "@/storage";
import { useTheme } from "@/theme";

type SplashNavigationProp = NativeStackNavigationProp<
  RootParamList,
  typeof RouteEnum.SPLASH
>;

const SPLASH_DURATION = 7; // Navigate after 7 seconds

/**
 * App launch gate: restore session, refresh if needed, then Auth or Login.
 * UI matches `.cursor/ui-reference/app-redesign/splash.png`.
 */
const SplashScreen = () => {
  const navigation = useNavigation<SplashNavigationProp>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const hasNavigated = useRef(false);
  const authDestination = useRef<"AUTH" | "LOGIN" | null>(null);

  /**
   * Runs background auth check immediately so destination
   * is ready by the time splash finishes.
   */
  useEffect(() => {
    let alive = true;

    /**
     * Navigate to the authenticated (Home) stack.
     *  */
    const checkAuthStatus = async () => {
      const session = getAuthSession();

      if (!session) {
        clearTokens();
        if (alive) authDestination.current = "LOGIN";
        return;
      }

      if (isRefreshTokenExpired()) {
        clearAuthenticatedSession(dispatch);
        if (alive) authDestination.current = "LOGIN";
        return;
      }

      dispatch(
        setSession({
          accessToken: session.accessToken,
          refreshToken: session.refreshToken,
          role: null,
        }),
      );

      if (!isAccessTokenExpired()) {
        if (alive) authDestination.current = "AUTH";
        return;
      }

      const ok = await refreshAccessToken();
      if (alive) {
        authDestination.current = ok ? "AUTH" : "LOGIN";
      }
    };

    void checkAuthStatus();

    return () => {
      alive = false;
    };
  }, [dispatch]);

  /**
   * Executes navigation once.
   */
  const navigateToDestination = useCallback(() => {
    if (hasNavigated.current) return;
    hasNavigated.current = true;

    if (authDestination.current === "AUTH") {
      navigation.replace(RouteEnum.AUTH);
    } else {
      const nextScreen = isOnboardingCompleted()
        ? RouteEnum.LOGIN
        : RouteEnum.ONBOARDING;
      navigation.replace(RouteEnum.UN_AUTH, {
        screen: nextScreen,
      });
    }
  }, [navigation]);

  /**
   * Backup timer in case onProgress/onEnd doesn't fire.
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      navigateToDestination();
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigateToDestination]);

  return (
    <View
      style={[
        splashStyles.root,
        {
          backgroundColor: colors.splashBase,
        },
      ]}
    >
      <AppStatusBar />

      <Video
        source={AnimatedSplashVideo}
        style={[StyleSheet.absoluteFill, splashStyles.video]}
        resizeMode="cover"
        controls={false}
        muted
        paused={false}
        repeat={false}
        shutterColor="transparent"
        onProgress={({ currentTime }) => {
          if (currentTime >= SPLASH_DURATION && !hasNavigated.current) {
            navigateToDestination();
          }
        }}
        onEnd={navigateToDestination}
      />
    </View>
  );
};

export default SplashScreen;
