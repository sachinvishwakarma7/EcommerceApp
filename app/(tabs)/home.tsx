import ShoppingCard from "@/components/ShoppingCard";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const Home = () => {
  return (
    <ScrollView
      bounces={false}
      style={styles.scrollView}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.imageContainer}>
        <StatusBar
          animated
          style="auto"
          backgroundColor={Colors.light.background}
        />
        <ImageBackground
          source={require("../../assets/images/smallBanner.png")}
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.streetView}>
            <Text style={styles.streetText}>{`Street clothes`}</Text>
          </View>
        </ImageBackground>
      </View>

      <ShoppingCard
        onPressCard={() => {
          const item = { id: 1, name: "Sample Product" };
          router.push({
            pathname: "/(app)/productCard",
            params: { item: item },
          });
        }}
        cardHeaderText={"Sale"}
        cardHeaderSubText={"Super summer sale"}
      />
      <ShoppingCard isNew={true} cardHeaderText={"New"} />
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 140,
  },
  imageContainer: {
    height: 200,
    width: "100%",
    overflow: "hidden",
  },
  background: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
  },
  streetView: {
    padding: 20,
  },
  streetText: {
    color: Colors.light.white,
    fontSize: 34,
    fontFamily: "MetropolisBold",
    marginBottom: 10,
  },
  buttonView: {
    width: "40%",
  },
});
