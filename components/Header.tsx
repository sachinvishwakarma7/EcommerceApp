import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  title?: string;
  onRightPress?: () => void;
  isRightIcon?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  title,
  onRightPress,
  isRightIcon = false,
}) => {
  return (
    <View style={styles.component}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.IconComponent}
      >
        <Image
          resizeMode="contain"
          style={styles.icon}
          source={require("../assets/images/backIcon.png")}
        />
      </TouchableOpacity>
      {isRightIcon && (
        <TouchableOpacity onPress={onRightPress} style={styles.rightIconStyle}>
          <Image
            resizeMode="contain"
            style={styles.rightIconImage}
            source={require("../assets/images/search.png")}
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
    paddingVertical: 20,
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
    left: 0,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  titleText: {
    fontSize: 18,
    color: Colors.light.black,
    fontFamily: "MetropolisSemiBold",
  },
  rightIconStyle: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 4,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
});
