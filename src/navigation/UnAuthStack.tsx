import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import RouteNames from "@/navigation/RouteNames";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";

const Stack = createNativeStackNavigator<UnAuthStackParamList>();

/**
 * Unauthenticated navigation stack.
 */
const UnAuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteNames.login.name}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name={RouteNames.onboarding.name}
        component={RouteNames.onboarding.component}
      />
      <Stack.Screen
        name={RouteNames.login.name}
        component={RouteNames.login.component}
      />
      <Stack.Screen
        name={RouteNames.register.name}
        component={RouteNames.register.component}
      />
      <Stack.Screen
        name={RouteNames.forgotPassword.name}
        component={RouteNames.forgotPassword.component}
      />
      <Stack.Screen
        name={RouteNames.otpVerification.name}
        component={RouteNames.otpVerification.component}
      />
      <Stack.Screen
        name={RouteNames.resetPassword.name}
        component={RouteNames.resetPassword.component}
      />
      <Stack.Screen
        name={RouteNames.legalContent.name}
        component={RouteNames.legalContent.component}
      />
    </Stack.Navigator>
  );
};

export default UnAuthStack;
