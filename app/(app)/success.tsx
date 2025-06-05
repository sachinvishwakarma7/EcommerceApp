import Button from "@/components/Button";
import { Colors } from "@/constants/Colors";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Success = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Image
          resizeMode="contain"
          style={styles.bagsImage}
          source={require("../../assets/images/bags.png")}
        />
        <Text style={styles.title}>Success!</Text>
        <Text style={styles.subTitle}>
          Your order will be delivered soon. Thank you for choosing our app!
        </Text>
      </View>

      <View style={styles.buttonView}>
        <Button isFilled={true} title="CONTINUE SHOPPING" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
};

export default Success;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  bagsImage: {
    height: 200,
    width: 200,
    margin: 24,
  },
  title: {
    fontSize: 34,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    textAlign: "center",
    paddingHorizontal: 16,
    width: "90%",
  },
  buttonView: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
});
