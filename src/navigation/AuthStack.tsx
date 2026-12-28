import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import { useRefreshToken } from "@/hooks/useRefreshToken";
import BottomNavigator from "@/navigation/BottomNavigator";
import RouteNames from "@/navigation/RouteNames";
import type { AuthStackParamList } from "@/navigation/RouteTypes";

const Stack = createNativeStackNavigator<AuthStackParamList>();

/**
 * Authenticated app navigation stack.
 */
const AuthStack = () => {
  useRefreshToken();

  return (
    <Stack.Navigator
      initialRouteName={RouteNames.tabs.name}
      screenOptions={{
        headerShown: false,
        // Let ScreenProvider `AppBgImage` show through (default stack fill is white).
        contentStyle: { backgroundColor: "transparent", flex: 1 },
      }}
    >
      <Stack.Screen name={RouteNames.tabs.name} component={BottomNavigator} />
      <Stack.Screen
        name={RouteNames.home.name}
        component={RouteNames.home.component}
      />
      <Stack.Screen
        name={RouteNames.history.name}
        component={RouteNames.history.component}
      />
      <Stack.Screen
        name={RouteNames.payment.name}
        component={RouteNames.payment.component}
      />
      <Stack.Screen
        name={RouteNames.settings.name}
        component={RouteNames.settings.component}
      />
      <Stack.Screen
        name={RouteNames.wallet.name}
        component={RouteNames.wallet.component}
      />
      <Stack.Screen
        name={RouteNames.transactionHistory.name}
        component={RouteNames.transactionHistory.component}
      />

      <Stack.Screen
        name={RouteNames.networkProvider.name}
        component={RouteNames.networkProvider.component}
      />
      <Stack.Screen
        name={RouteNames.dataProvider.name}
        component={RouteNames.dataProvider.component}
      />
      <Stack.Screen
        name={RouteNames.meterDetail.name}
        component={RouteNames.meterDetail.component}
      />
      <Stack.Screen
        name={RouteNames.cableProvider.name}
        component={RouteNames.cableProvider.component}
      />
      <Stack.Screen
        name={RouteNames.cableValidate.name}
        component={RouteNames.cableValidate.component}
      />
      <Stack.Screen
        name={RouteNames.cablePlan.name}
        component={RouteNames.cablePlan.component}
      />
      <Stack.Screen
        name={RouteNames.educationService.name}
        component={RouteNames.educationService.component}
      />
      <Stack.Screen
        name={RouteNames.pricingDetails.name}
        component={RouteNames.pricingDetails.component}
      />
      <Stack.Screen
        name={RouteNames.selectRecharge.name}
        component={RouteNames.selectRecharge.component}
        options={{
          // Left Self Recharge segment sits in the iOS back-gesture zone.
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name={RouteNames.rechargeAmount.name}
        component={RouteNames.rechargeAmount.component}
      />
      <Stack.Screen
        name={RouteNames.paystackCheckout.name}
        component={RouteNames.paystackCheckout.component}
        options={{ gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
};

export default AuthStack;
