/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    primary: "#DB3022",
    text: "#11181C",
    background: "#F9F9F9",
    tint: tintColorLight,
    icon: "#9B9B9B",
    tabIconDefault: "#687076",
    black: "#222222",
    white: "#fff",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: "#F9F9F9",
    tint: tintColorDark,
    icon: "#9B9B9B",
    tabIconDefault: "#9BA1A6",
    black: "#222222",
    white: "#fff",
    tabIconSelected: tintColorDark,
  },
};
