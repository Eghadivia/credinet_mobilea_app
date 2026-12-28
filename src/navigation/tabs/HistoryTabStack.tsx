import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import HistoryScreen from "@/containers/auth/historyTab/history/HistoryScreen";
import RouteEnum from "@/navigation/RouteEnum";

type HistoryTabStackParamList = {
  [RouteEnum.HISTORY]: undefined;
};

const Stack = createNativeStackNavigator<HistoryTabStackParamList>();

/**
 * History tab stack navigator.
 */
const HistoryTabStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteEnum.HISTORY}
      screenOptions={{
        contentStyle: { backgroundColor: "transparent", flex: 1 },
        headerShown: false,
      }}
    >
      <Stack.Screen name={RouteEnum.HISTORY} component={HistoryScreen} />
    </Stack.Navigator>
  );
};

export default HistoryTabStack;
