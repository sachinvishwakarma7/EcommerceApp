import Button from "@/components/Button";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const OrderDetails = () => {
  const { item } = useLocalSearchParams();
  const parsedItem =
    typeof item === "string" ? JSON.parse(item) : JSON.parse(item[0]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        component={styles.component}
        isBackIcon={true}
        title="Order Details"
        isShareIcon={false}
        isRightIcon={false}
      />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          <View style={styles.row}>
            <Text style={styles.orderNumber}>
              Order №{parsedItem.orderNumber}
            </Text>
            <Text style={styles.dateText}>{parsedItem.date}</Text>
          </View>
          <View style={styles.row}>
            <View style={styles.trackingNumberView}>
              <Text style={styles.trackingNumberLabel}>Tracking number:</Text>
              <Text style={styles.trackingNumberText}>
                {parsedItem.trackingNumber}
              </Text>
            </View>
            <View>
              <Text
                style={{
                  color:
                    parsedItem.status === "Delivered"
                      ? Colors.light.green
                      : parsedItem.status === "Processing"
                      ? Colors.light.yellow
                      : Colors.light.red,
                }}
              >
                {parsedItem.status}
              </Text>
            </View>
          </View>
        </View>
        <View>
          <Text
            style={styles.itemLengthText}
          >{`${parsedItem?.items?.length} items`}</Text>
          <FlatList
            data={parsedItem?.items}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.contentContainer}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.imageView}>
                  <Image
                    source={item.image[0]}
                    style={[styles.image]}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.wrapper}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.type}>{item.brand}</Text>
                  <View style={styles.colorSizeContainer}>
                    <Text style={styles.colorTextWrapper}>
                      <Text style={styles.colorText}>{`Color: `}</Text>
                      {item.color}
                      {"   "}
                    </Text>
                    <Text style={styles.colorTextWrapper}>
                      <Text style={styles.colorText}>{`Size: `}</Text>
                      {item.size}
                    </Text>
                  </View>
                  <View style={styles.priceStarView}>
                    <Text style={styles.unitLabel}>
                      {`Unit: `}
                      <Text style={styles.unit}>{item.unit}</Text>
                    </Text>
                    <Text style={styles.price}>{item.price}$</Text>
                  </View>
                </View>
              </View>
            )}
          />
        </View>
        <View style={styles.orderInformationWrapper}>
          <Text style={styles.orderInformationTitle}>Order information</Text>
          <View style={styles.orderRow}>
            <Text style={styles.orderInformationLabel}>Shipping Address:</Text>
            <Text style={styles.orderInformationText}>
              {parsedItem?.shippingAddress}
            </Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderInformationLabel}>Payment method:</Text>
            <Text style={styles.orderInformationText}>
              {parsedItem?.paymentMethod}
            </Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderInformationLabel}>Delivery method:</Text>
            <Text style={styles.orderInformationText}>
              {parsedItem?.deliveryMethod}
            </Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderInformationLabel}>Discount:</Text>
            <Text style={styles.orderInformationText}>
              {parsedItem?.discount}
            </Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderInformationLabel}>Total Amount:</Text>
            <Text style={styles.orderInformationText}>Order information</Text>
          </View>
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            buttonContainer={styles.discardButtonContainer}
            buttonText={styles.discardButtonText}
            isFilled={false}
            title="Reorder"
            onPress={() => {}}
          />
          <Button
            buttonContainer={styles.applyButtonContainer}
            buttonText={styles.applyButtonText}
            isFilled={true}
            title="Leave feedback"
            onPress={() => {}}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  component: {
    paddingTop: 20,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 60,
  },
  container: {
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  itemLengthText: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisRegular",
    padding: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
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
    alignItems: "center",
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
    marginLeft: 8,
  },
  buttonWrapper: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    paddingBottom: 50,
  },
  wrapper: {
    padding: 10,
    width: "70%",
  },
  discardButtonContainer: {
    width: "48%",
    padding: 12,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.light.icon,
  },
  discardButtonText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.icon,
  },
  applyButtonText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.background,
  },
  applyButtonContainer: {
    width: "48%",
    padding: 12,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: Colors.light.white,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    borderRadius: 8,
    marginBottom: 20,
    width: "100%",
  },
  listFavoriteView: {
    position: "absolute",
    bottom: 10,
    right: 10,
    zIndex: 1,
    backgroundColor: Colors.light.primary,
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    borderRadius: 20,
  },
  imageView: {
    overflow: "hidden",
    borderRadius: 8,
    width: "30%",
  },
  image: {
    flex: 1,
    width: 120,
    height: 120,
  },
  type: {
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
    fontSize: 11,
  },
  unitLabel: {
    fontSize: 11,
    fontFamily: "MetropolisRegular",
    color: Colors.light.icon,
  },
  unit: {
    fontSize: 11,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
  },
  price: {
    fontSize: 14,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  info: {
    padding: 10,
  },
  rowInfo: {
    flex: 1,
    paddingLeft: 10,
  },
  title: {
    fontSize: 16,
    fontFamily: "MetropolisSemiBold",
  },
  colorSizeContainer: {
    flexDirection: "row",
    paddingVertical: 6,
    alignItems: "center",
  },
  colorTextWrapper: {
    color: Colors.light.black,
    fontSize: 12,
    fontFamily: "MetropolisRegular",
  },
  colorText: {
    fontSize: 11,
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
  },
  priceStarView: {
    flexDirection: "row",
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "space-between",
  },
  orderInformationWrapper: {
    padding: 16,
  },
  orderRow: {
    flexDirection: "row",
    paddingVertical: 10,
  },
  orderInformationTitle: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
    paddingBottom: 16,
  },
  orderInformationLabel: {
    width: "40%",
    fontSize: 14,
    color: Colors.light.icon,
    fontFamily: "MetropolisSemiBold",
  },
  orderInformationText: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
    textAlign: "left",
    width: "60%",
  },
});
