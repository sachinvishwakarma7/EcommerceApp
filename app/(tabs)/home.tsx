import Button from "@/components/Button";
import ShoppingCard from "@/components/ShoppingCard";
import { Colors } from "@/constants/Colors";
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
        <ImageBackground
          source={require("../../assets/images/bigBanner.png")}
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.streetView}>
            <Text style={styles.streetText}>{`Fashion \nsale`}</Text>
            <View style={styles.buttonView}>
              <Button
                buttonContainer={{ padding: 10 }}
                title="Check"
                onPress={() => {}}
              />
            </View>
          </View>
        </ImageBackground>
      </View>

      <ShoppingCard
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
    height: 400,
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
    fontSize: 48,
    fontFamily: "MetropolisBold",
    marginBottom: 10,
  },
  buttonView: {
    width: "40%",
  },
});
