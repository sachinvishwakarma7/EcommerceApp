import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const orderData = [
  {
    id: "1",
    orderNumber: "1947034",
    trackingNumber: "IW3475453455",
    quantity: "3",
    totalAmount: "112",
    date: "05-12-2019",
    status: "Delivered",
    shippingAddress: "3 Newbridge Court ,Chino Hills, CA 91709, United States",
    paymentMethod: "**** **** **** 3947",
    deliveryMethod: "FedEx, 3 days, 15$",
    discount: "10%, Personal promo code",
    items: [
      {
        id: "1",
        title: "Pullover",
        brand: "Mango",
        color: "Blue",
        size: "XL",
        unit: "2",
        price: "112",
        image: [require("../../assets/images/smallBanner.png")],
      },
    ],
  },
  {
    id: "2",
    orderNumber: "1947034",
    trackingNumber: "IW3475453455",
    quantity: "3",
    totalAmount: "112",
    date: "05-12-2019",
    status: "Delivered",
    shippingAddress: "3 Newbridge Court ,Chino Hills, CA 91709, United States",
    paymentMethod: "**** **** **** 3947",
    deliveryMethod: "FedEx, 3 days, 15$",
    discount: "10%, Personal promo code",
    items: [
      {
        id: "1",
        title: "Pullover",
        brand: "Mango",
        color: "Blue",
        size: "XL",
        unit: "2",
        price: "112",
        image: [require("../../assets/images/smallBanner.png")],
      },
    ],
  },
  {
    id: "3",
    orderNumber: "1947034",
    trackingNumber: "IW3475453455",
    quantity: "3",
    totalAmount: "112",
    date: "05-12-2019",
    status: "Processing",
    shippingAddress: "3 Newbridge Court ,Chino Hills, CA 91709, United States",
    paymentMethod: "**** **** **** 3947",
    deliveryMethod: "FedEx, 3 days, 15$",
    discount: "10%, Personal promo code",
    items: [
      {
        id: "1",
        title: "Pullover",
        brand: "Mango",
        color: "Blue",
        size: "XL",
        unit: "2",
        price: "112",
        image: [require("../../assets/images/smallBanner.png")],
      },
    ],
  },
  {
    id: "4",
    orderNumber: "1947034",
    trackingNumber: "IW3475453455",
    quantity: "3",
    totalAmount: "112",
    date: "05-12-2019",
    status: "Cancelled",
    shippingAddress: "3 Newbridge Court ,Chino Hills, CA 91709, United States",
    paymentMethod: "**** **** **** 3947",
    deliveryMethod: "FedEx, 3 days, 15$",
    discount: "10%, Personal promo code",
    items: [
      {
        id: "1",
        title: "Pullover",
        brand: "Mango",
        color: "Blue",
        size: "XL",
        unit: "2",
        price: "112",
        image: [require("../../assets/images/avatar.png")],
      },
      {
        id: "2",
        title: "Pullover",
        brand: "Mango",
        color: "Blue",
        size: "XL",
        unit: "2",
        price: "112",
        image: [require("../../assets/images/smallBanner.png")],
      },
    ],
  },
  {
    id: "5",
    orderNumber: "1947034",
    trackingNumber: "IW3475453455",
    quantity: "3",
    totalAmount: "112",
    date: "05-12-2019",
    status: "Cancelled",
    shippingAddress: "3 Newbridge Court ,Chino Hills, CA 91709, United States",
    paymentMethod: "**** **** **** 3947",
    deliveryMethod: "FedEx, 3 days, 15$",
    discount: "10%, Personal promo code",
    items: [
      {
        id: "1",
        title: "Pullover",
        brand: "Mango",
        color: "Blue",
        size: "XL",
        unit: "2",
        price: "112",
        image: [require("../../assets/images/smallBanner.png")],
      },
    ],
  },
];

const OrderList = ({ status }: { status: string }) => {
  const filteredData = orderData.filter((item) => item.status === status);
  return (
    <FlatList
      data={filteredData}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.orderNumber}>Order №{item.orderNumber}</Text>
            <Text style={styles.dateText}>{item.date}</Text>
          </View>
          <View style={styles.trackingNumberView}>
            <Text style={styles.trackingNumberLabel}>Tracking number:</Text>
            <Text style={styles.trackingNumberText}>{item.trackingNumber}</Text>
          </View>
          <View style={styles.quantityView}>
            <View style={styles.quantityWrapper}>
              <Text style={styles.quantityLabel}>Quantity:</Text>
              <Text style={styles.quantityText}>{item.quantity}</Text>
            </View>
            <View style={styles.quantityWrapper}>
              <Text style={styles.quantityLabel}>Total Amount:</Text>
              <Text style={styles.quantityText}>${item.totalAmount}</Text>
            </View>
          </View>
          <View style={styles.buttonView}>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: "/(app)/orderDetails",
                  params: { item: JSON.stringify(item) },
                })
              }
              activeOpacity={0.6}
              style={styles.detailsView}
            >
              <Text>Details</Text>
            </TouchableOpacity>
            <Text
              style={{
                color:
                  item.status === "Delivered"
                    ? Colors.light.green
                    : item.status === "Processing"
                    ? Colors.light.yellow
                    : Colors.light.red,
              }}
            >
              {item.status}
            </Text>
          </View>
        </View>
      )}
    />
  );
};

const MyOrders = () => {
  const [activeTab, setActiveTab] = useState<string>("Delivered");
  const tabs = ["Delivered", "Processing", "Cancelled"];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        component={styles.component}
        isBackIcon={true}
        isRightIcon={true}
      />
      <View style={styles.titleView}>
        <Text style={styles.title}>My Orders</Text>
      </View>
      <View style={styles.tabWrapper}>
        {tabs.map((tab) => (
          <TouchableOpacity
            activeOpacity={0.6}
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tabView, activeTab === tab && styles.activeTabView]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.contentContainer}>
        <OrderList status={activeTab} />
      </View>
    </SafeAreaView>
  );
};

export default MyOrders;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  titleView: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    color: Colors.light.black,
    fontSize: 34,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 16,
  },
  component: {
    padding: 20,
  },
  tabWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  tabView: {
    width: "32%",
    paddingVertical: 6,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  tabText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
  },
  activeTabView: {
    backgroundColor: Colors.light.black,
  },
  activeTabText: {
    color: Colors.light.white,
    fontFamily: "MetropolisRegular",
  },
  contentContainer: {
    flex: 1,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  orderNumber: {
    fontSize: 16,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
  },
  dateText: {
    fontSize: 14,
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
  },
  trackingNumberView: {
    flexDirection: "row",
    paddingVertical: 4,
  },
  trackingNumberLabel: {
    fontSize: 14,
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
  },
  trackingNumberText: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: Colors.light.white,
    padding: 16,
    borderRadius: 6,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  quantityView: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  quantityWrapper: {
    flexDirection: "row",
  },
  quantityLabel: {
    fontSize: 14,
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
  },
  quantityText: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 6,
  },
  detailsView: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.light.black,
    paddingHorizontal: 20,
  },
  buttonView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
});
