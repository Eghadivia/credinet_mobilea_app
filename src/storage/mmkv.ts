import { createMMKV } from "react-native-mmkv";

/**
 * Shared MMKV instance for the app.
 */
export const mmkv = createMMKV({
  id: "credinet-app-storage",
});
