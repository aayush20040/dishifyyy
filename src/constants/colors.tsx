import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "white",
    text: "black",
  },
  images: {
    logo: require("../assets/WhiteLogo.png"),
  },
};

const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "black",
    text: "white",
  },
  images: {
    logo: require("../assets/BlackLogo.png"),
  },
};
export { LightTheme, DarkTheme };
