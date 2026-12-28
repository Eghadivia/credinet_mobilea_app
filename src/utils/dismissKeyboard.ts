import { Keyboard } from "react-native";

/**
 * Dismisses the on-screen keyboard.
 */
export const dismissKeyboard = (): void => {
  Keyboard.dismiss();
};
