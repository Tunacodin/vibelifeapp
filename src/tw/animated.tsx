// Animated wrappers - lazy import to avoid Expo Go crash
// Only import this file when using dev builds with reanimated support
import * as TW from "./index";

export function createAnimatedView() {
  const RNAnimated = require("react-native-reanimated").default;
  return RNAnimated.createAnimatedComponent(TW.View);
}
