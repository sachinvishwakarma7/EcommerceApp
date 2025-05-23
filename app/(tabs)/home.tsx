import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.component}>
        <ImageBackground
          source={require("../../assets/images/smallBanner.png")}
          style={styles.background}
          resizeMode="cover"
        >
          <Text>Home</Text>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({});
