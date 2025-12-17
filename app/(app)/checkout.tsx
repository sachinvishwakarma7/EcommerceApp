import Button from "@/components/Button";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Checkout = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={false} title={"Checkout"} />
      <ScrollView
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View>
          <Text style={styles.title}>Shipping address</Text>
        </View>
        <View style={styles.shippingCard}>
          <TouchableOpacity
            onPress={() => router.push("/(app)/shippingAddress")}
            style={styles.changeView}
            activeOpacity={0.6}
          >
            <Text style={styles.changeText}>Change</Text>
          </TouchableOpacity>
          <Text style={styles.nameText}>Jane Doe</Text>
          <Text style={styles.addressText}>
            3 Newbridge Court Chino Hills, CA 91709, United States
          </Text>
        </View>

        <View style={styles.paymentCard}>
          <View style={styles.paymentHeader}>
            <Text style={styles.title}>Payment</Text>
            <TouchableOpacity activeOpacity={0.6}>
              <Text style={styles.paymentChangeText}>Change</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rowView}>
            {/* <Image
              resizeMode="contain"
              style={styles.cardIcon}
              source={require("../../assets/images/card.png")}
            /> */}
            <View style={styles.cardIcon}></View>
            <Text style={styles.nameText}>**** **** **** 3947</Text>
          </View>
          <View>
            <Text style={styles.title}>Delivery method</Text>
          </View>
          <View style={styles.deliveryView}>
            <View style={styles.deliveryCard}>
              <Image
                resizeMode="contain"
                style={styles.deliveryCardIcon}
                source={require("../../assets/images/fedex.png")}
              />
              <Text style={styles.deliveryText}>2-3 days</Text>
            </View>
            <View style={styles.deliveryCard}>
              <Image
                resizeMode="contain"
                style={styles.deliveryCardIcon}
                source={require("../../assets/images/usps.png")}
              />
              <Text style={styles.deliveryText}>2-3 days</Text>
            </View>
            <View style={styles.deliveryCard}>
              <Image
                resizeMode="contain"
                style={styles.deliveryCardIcon}
                source={require("../../assets/images/dhl.png")}
              />
              <Text style={styles.deliveryText}>2-3 days</Text>
            </View>
          </View>
        </View>
        <View>
          <View style={styles.orderView}>
            <Text style={styles.orderTitleText}>Order:</Text>
            <Text style={styles.orderText}>112$</Text>
          </View>
          <View style={styles.orderView}>
            <Text style={styles.orderTitleText}>Delivery:</Text>
            <Text style={styles.orderText}>15$</Text>
          </View>
          <View style={styles.orderView}>
            <Text style={styles.orderTitleText}>Summary:</Text>
            <Text style={styles.orderText}>127$</Text>
          </View>
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="SUBMIT ORDER"
            onPress={() => {
              Alert.alert(
                "Order Placed",
                "Your order has been submitted successfully!",
                [
                  {
                    text: "OK",
                    onPress: () => router.replace("/(tabs)/home"), // Go to home screen
                  },
                ],
                { cancelable: false }
              );
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 140,
  },
  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  paymentChangeText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.primary,
    paddingRight: 16,
  },
  changeView: {
    position: "absolute",
    zIndex: 1,
    top: 20,
    right: 20,
  },
  changeText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.primary,
  },
  rowView: {
    flexDirection: "row",
    alignItems: "center",
  },
  nameText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
  },
  cardIcon: {
    height: 50,
    width: 50,
    margin: 16,
    borderRadius: 10,
    backgroundColor: "whitesmoke",
  },
  addressText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingVertical: 10,
    width: "70%",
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
  paymentCard: {
    borderRadius: 14,
    margin: 14,
    backgroundColor: Colors.light.white,
    elevation: 2,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  deliveryView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  deliveryCard: {
    width: "30%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.white,
    elevation: 4,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    paddingTop: 10,
  },
  deliveryCardIcon: {
    height: 20,
    width: 60,
  },
  deliveryTitleText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  orderTitleText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  deliveryText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  orderText: {
    fontSize: 16,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  orderView: {
    paddingHorizontal: 16,
    paddingVertical: 2,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonWrapper: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
});
