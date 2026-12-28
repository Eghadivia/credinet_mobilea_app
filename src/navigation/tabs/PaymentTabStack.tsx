import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import PaymentScreen from "@/containers/auth/paymentTab/payment/PaymentScreen";
import RouteEnum from "@/navigation/RouteEnum";
import type { PaymentTabStackParamList } from "@/navigation/RouteTypes";

const Stack = createNativeStackNavigator<PaymentTabStackParamList>();

/**
 * Payment tab stack navigator.
 */
const PaymentTabStack = () => {
  return (
    <Stack.Navigator
      initialRouteName={RouteEnum.PAYMENT}
      screenOptions={{
        contentStyle: { backgroundColor: "transparent", flex: 1 },
        headerShown: false,
      }}
    >
      <Stack.Screen name={RouteEnum.PAYMENT} component={PaymentScreen} />
    </Stack.Navigator>
  );
};

export default PaymentTabStack;
