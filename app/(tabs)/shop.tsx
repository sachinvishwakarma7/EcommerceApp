import { Colors } from "@/constants/Colors";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const Shop = () => {
  return (
    <View style={styles.component}>
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/smallBanner.png")}
          style={styles.background}
          resizeMode="cover"
        />
        <Text style={styles.streetText}>Street clothes</Text>
      </View>

      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "black" }}>Shop</Text>
      </View>
    </View>
  );
};

export default Shop;

const styles = StyleSheet.create({
  component: {
    flex: 1,
    // padding: 16,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  background: {
    flex: 1,
    width: "100%",
  },
  imageContainer: {
    overflow: "hidden",
    height: "30%",
  },
  streetText: {
    color: Colors.light.white,
    fontSize: 40,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    textAlign: "center",
    fontFamily: "MetropolisSemiBold",
    paddingVertical: 20,
  },
});
