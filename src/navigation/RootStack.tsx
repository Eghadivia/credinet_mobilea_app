import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import AuthStack from "@/navigation/AuthStack";
import RouteNames from "@/navigation/RouteNames";
import type { RootStackParamList } from "@/navigation/RouteTypes";
import UnAuthStack from "@/navigation/UnAuthStack";

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root navigation stack for the app.
 */
const RootStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteNames.splash.name}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name={RouteNames.splash.name}
        component={RouteNames.splash.component}
      />
      <Stack.Screen name={RouteNames.auth.name} component={AuthStack} />
      <Stack.Screen name={RouteNames.unAuth.name} component={UnAuthStack} />
    </Stack.Navigator>
  );
};

export default RootStack;
