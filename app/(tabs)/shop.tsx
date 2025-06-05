import Header from "@/components/Header";
import TopTab from "@/components/TopTab";
import { Colors } from "@/constants/Colors";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Shop = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Header isRightIcon={true} title={"Categories"} />
      </View>
      <View style={styles.tabWrapper}>
        <TopTab />
      </View>
    </SafeAreaView>
  );
};

export default Shop;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  headerContainer: {
    backgroundColor: Colors.light.white,
  },
  tabWrapper: {
    flex: 1,
    backgroundColor: Colors.light.white,
  },
});
