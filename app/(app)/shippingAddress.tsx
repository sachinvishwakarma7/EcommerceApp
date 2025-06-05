import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ShippingAddress = () => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={false} title="Shipping Addresses" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.shippingCard}>
          <TouchableOpacity
            onPress={() => router.push("/(app)/addingShippingAddress")}
            activeOpacity={0.6}
            style={styles.changeView}
          >
            <Text style={styles.changeText}>Edit</Text>
          </TouchableOpacity>
          <Text style={styles.nameText}>Jane Doe</Text>
          <Text style={styles.addressText}>
            3 Newbridge Court Chino Hills, CA 91709, United States
          </Text>
          <TouchableOpacity
            onPress={() => setIsChecked(!isChecked)}
            activeOpacity={0.6}
            style={styles.selectedView}
          >
            {isChecked ? (
              <View style={styles.selectedBox}>
                <Image
                  resizeMode="contain"
                  style={styles.arrowIcon}
                  source={require("../../assets/images/checkIcon.png")}
                />
              </View>
            ) : (
              <View style={styles.unSelectedBox} />
            )}
            <Text style={styles.defaultText}>Use as the shipping address</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.shippingCard}>
          <TouchableOpacity
            onPress={() => router.push("/(app)/addingShippingAddress")}
            activeOpacity={0.6}
            style={styles.changeView}
          >
            <Text style={styles.changeText}>Edit</Text>
          </TouchableOpacity>
          <Text style={styles.nameText}>Jane Doe</Text>
          <Text style={styles.addressText}>
            3 Newbridge Court Chino Hills, CA 91709, United States
          </Text>
          <TouchableOpacity
            onPress={() => setIsChecked(!isChecked)}
            activeOpacity={0.6}
            style={styles.selectedView}
          >
            {isChecked ? (
              <View style={styles.selectedBox}>
                <Image
                  resizeMode="contain"
                  style={styles.arrowIcon}
                  source={require("../../assets/images/checkIcon.png")}
                />
              </View>
            ) : (
              <View style={styles.unSelectedBox} />
            )}
            <Text style={styles.defaultText}>Use as the shipping address</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ShippingAddress;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
  },
  title: {
    fontSize: 16,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  shippingCard: {
    borderRadius: 14,
    padding: 20,
    margin: 14,
    elevation: 4,
    backgroundColor: Colors.light.white,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  changeView: {
    position: "absolute",
    top: 20,
    right: 20,
    zIndex: 1,
  },
  changeText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.primary,
  },
  nameText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
  },
  addressText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingVertical: 10,
    width: "70%",
  },
  selectedView: {
    flexDirection: "row",
    alignItems: "center",
  },
  selectedBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: Colors.light.black,
    justifyContent: "center",
    alignItems: "center",
  },
  unSelectedBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.light.icon,
  },
  arrowIcon: {
    height: 16,
    width: 16,
    tintColor: Colors.light.white,
  },
  defaultText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingHorizontal: 10,
  },
});
