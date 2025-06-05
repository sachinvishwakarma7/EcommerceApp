import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface HeaderProps {
  title?: string;
  onRightPress?: () => void;
  isRightIcon?: boolean;
  isShareIcon?: boolean;
  isBackIcon?: boolean;
  component?: StyleProp<ViewStyle>;
}

const Header: React.FC<HeaderProps> = ({
  title,
  onRightPress,
  isBackIcon = true,
  isRightIcon = false,
  isShareIcon = false,
  component,
}) => {
  return (
    <View style={[styles.component, component]}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => router.back()}
        style={styles.IconComponent}
      >
        {isBackIcon && (
          <Image
            resizeMode="contain"
            style={styles.icon}
            source={require("../assets/images/backIcon.png")}
          />
        )}
      </TouchableOpacity>
      {isRightIcon && (
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={onRightPress}
          style={styles.rightIconStyle}
        >
          <Image
            resizeMode="contain"
            style={styles.rightIconImage}
            source={require("../assets/images/search.png")}
          />
        </TouchableOpacity>
      )}
      {isShareIcon && (
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={onRightPress}
          style={styles.rightIconStyle}
        >
          <Image
            resizeMode="contain"
            style={styles.rightIconImage}
            source={require("../assets/images/baselineShare.png")}
          />
        </TouchableOpacity>
      )}
      {title && <Text style={styles.titleText}>{title}</Text>}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  component: {
    width: "100%",
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    height: 30,
    width: 30,
  },
  rightIconImage: {
    height: 22,
    width: 22,
  },
  IconComponent: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 6,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  titleText: {
    fontSize: 18,
    color: Colors.light.black,
    fontFamily: "MetropolisSemiBold",
  },
  rightIconStyle: {
    zIndex: 1,
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
});
