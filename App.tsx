import "@/localization/i18n";

import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import React from "react";
import { LogBox } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";

import { NoInternetModal } from "@/components/modals";
import { navigationRef } from "@/navigation/navigationRef";
import RootStack from "@/navigation/RootStack";
import GlobalModal from "@/providers/GlobalModal";
import { NetworkProvider } from "@/providers/NetworkProvider";
import { store } from "@/redux/store";
import { ThemeProvider } from "@/theme";

/** Lets `ScreenProvider` `AppBgImage` show through stack/tab scenes (no white fill). */
const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "transparent",
  },
};

// only for development purpose
if (__DEV__) {
  LogBox.ignoreAllLogs();
}

/**
 * This is the main app
 */
const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <NetworkProvider>
            <NavigationContainer ref={navigationRef} theme={navigationTheme}>
              <RootStack />
            </NavigationContainer>
            <GlobalModal />
            <NoInternetModal />
          </NetworkProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
