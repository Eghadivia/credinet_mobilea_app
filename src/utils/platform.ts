import { Platform } from "react-native";

/** `true` when running on iOS. */
export const isIOS = Platform.OS === "ios";

/** `true` when running on Android. */
export const isAndroid = Platform.OS === "android";

/** `true` when running on an iPad. */
export const isIPad = Platform.OS === "ios" && Platform.isPad;
