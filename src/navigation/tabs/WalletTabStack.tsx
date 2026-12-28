import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import WalletScreen from "@/containers/auth/walletTab/wallet/WalletScreen";
import RouteEnum from "@/navigation/RouteEnum";
import type { WalletTabStackParamList } from "@/navigation/RouteTypes";

const Stack = createNativeStackNavigator<WalletTabStackParamList>();

/**
 * Wallet tab stack navigator.
 */
const WalletTabStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteEnum.WALLET}
      screenOptions={{
        contentStyle: { backgroundColor: "transparent", flex: 1 },
        headerShown: false,
      }}
    >
      <Stack.Screen name={RouteEnum.WALLET} component={WalletScreen} />
    </Stack.Navigator>
  );
};

export default WalletTabStack;
