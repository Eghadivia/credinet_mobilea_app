import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import HomeScreen from "@/containers/auth/homeTab/home/HomeScreen";
import RouteEnum from "@/navigation/RouteEnum";
import type { HomeTabStackParamList } from "@/navigation/RouteTypes";

const Stack = createNativeStackNavigator<HomeTabStackParamList>();

/**
 * Home tab stack navigator.
 */
const HomeTabStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteEnum.HOME}
      screenOptions={{
        contentStyle: { backgroundColor: "transparent", flex: 1 },
        headerShown: false,
      }}
    >
      <Stack.Screen name={RouteEnum.HOME} component={HomeScreen} />
    </Stack.Navigator>
  );
};

export default HomeTabStack;
