import { Colors } from "@/constants/Colors";
import { Tabs } from "expo-router";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function TabLayout() {
  const getIcon = (routeName: string, focused: boolean) => {
    switch (routeName) {
      case "home":
        return focused
          ? require("../../assets/images/materialSymbolsHome.png")
          : require("../../assets/images/materialSymbolsHomeOutline.png");
      case "shop":
        return focused
          ? require("../../assets/images/mdiCart.png")
          : require("../../assets/images/mdiCartOutline.png");
      case "bag":
        return focused
          ? require("../../assets/images/solarBagBold.png")
          : require("../../assets/images/solarBagLinear.png");
      case "favorites":
        return focused
          ? require("../../assets/images/materialSymbolsFavorite.png")
          : require("../../assets/images/materialSymbolsFavoriteOutline.png");
      case "profile":
        return focused
          ? require("../../assets/images/iconamoonProfileFill.png")
          : require("../../assets/images/iconamoonProfileLight.png");
      default:
        return require("../../assets/images/materialSymbolsHome.png");
    }
  };

  return (
    <Tabs
      initialRouteName="home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarButton: ({
          onPress,
          onLongPress,
          accessibilityState,
          style,
          children,
        }) => (
          <Pressable
            onPress={onPress}
            onLongPress={onLongPress}
            accessibilityState={accessibilityState}
            android_ripple={null}
            style={({ pressed }) => [style, { opacity: pressed ? 1 : 1 }]}
          >
            {children}
          </Pressable>
        ),
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 90,
          zIndex: 1,
          paddingBottom: Platform.OS === "android" ? 110 : 80,
          backgroundColor: Colors.light.white,
          borderTopRightRadius: 10,
          borderTopLeftRadius: 10,
          shadowColor: Colors.light.black,
          shadowOffset: {
            width: 0,
            height: -3,
          },
          shadowOpacity: 0.1,
          shadowRadius: 6,
          elevation: 10,
        },
        tabBarIcon: ({ focused, size }) => (
          <View style={styles.iconContainer}>
            <Image
              source={getIcon(route.name, focused)}
              style={{
                width: 28,
                height: 28,
                resizeMode: "contain",
                tintColor: focused ? Colors.light.primary : Colors.light.icon,
              }}
            />
            <Text
              style={[
                styles.title,
                {
                  color: focused ? Colors.light.primary : Colors.light.icon,
                },
              ]}
            >
              {route.name.charAt(0).toUpperCase() + route.name.slice(1)}
            </Text>
          </View>
        ),
      })}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="shop" />
      <Tabs.Screen name="bag" />
      <Tabs.Screen name="favorites" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  component: {
    flex: 1,
    // padding: 16,
  },
  iconContainer: {
    alignItems: "center",
    height: 50,
    marginTop: 40,
    backgroundColor: Colors.light.white,
  },
  title: {
    fontSize: 12,
    width: "100%",
    fontFamily: "MetropolisRegular",
  },
});
