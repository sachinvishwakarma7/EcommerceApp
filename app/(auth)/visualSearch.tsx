import Button from "@/components/Button";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { requestPermission } from "@/utils/PermissionsHelper";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const VisualSearchScreen = () => {
  const [permission, setPermission] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const requestFun = async () => {
        try {
          const getPermission = await requestPermission("camera");
          setPermission(getPermission);
        } catch (err) {
          console.log("err", err);
        }
      };
      requestFun();
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.component}>
        <Header title={"Visual search"} />
        <ImageBackground
          source={require("../../assets/images/visualSearchBackground.png")}
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.overlay}>
            <Text style={styles.text}>
              Search for an outfit by taking a photo or uploading an image
            </Text>
            <View>
              <Button title="TAKE A PHOTO" onPress={() => {}} />
            </View>
            <View>
              <Button
                isFilled={false}
                title="UPLOAD AN IMAGE"
                onPress={() => {}}
              />
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default VisualSearchScreen;

const styles = StyleSheet.create({
  component: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  overlay: {
    padding: 20,
    borderRadius: 8,
  },
  text: {
    fontSize: 24,
    color: Colors.light.white,
    paddingVertical: 20,
    fontFamily: "MetropolisSemiBold",
  },
});
