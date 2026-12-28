import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import SettingsScreen from "@/containers/auth/settingsTab/settings/SettingsScreen";
import RouteEnum from "@/navigation/RouteEnum";

type SettingsTabStackParamList = {
  [RouteEnum.SETTINGS]: undefined;
};

const Stack = createNativeStackNavigator<SettingsTabStackParamList>();

/**
 * Settings tab stack navigator.
 */
const SettingsTabStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteEnum.SETTINGS}
      screenOptions={{
        contentStyle: { backgroundColor: "transparent", flex: 1 },
        headerShown: false,
      }}
    >
      <Stack.Screen name={RouteEnum.SETTINGS} component={SettingsScreen} />
    </Stack.Navigator>
  );
};

export default SettingsTabStack;
