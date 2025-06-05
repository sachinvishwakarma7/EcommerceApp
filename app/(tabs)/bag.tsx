import BottomSheetModal from "@/components/BottomSheetModal";
import Button from "@/components/Button";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const screenWidth = Dimensions.get("window").width;
const cardMargin = 12;
const cardWidth = (screenWidth - cardMargin * 3) / 3;

const rowData = [
  {
    id: "1",
    title: "Evening Dress",
    type: "Dorothy Perkins",
    discount: "15",
    price: "12",
    size: "XL",
    color: "blue",
    rating: [0, 1, 2, 3, 4],
    image: [require("../../assets/images/dress.png")],
  },
  {
    id: "2",
    title: "Sport Dress",
    type: "Sitlly",
    discount: "15",
    price: "12",
    size: "XL",
    color: "blue",
    rating: [0, 1, 2, 3, 4],
    image: [require("../../assets/images/sportDress.png")],
  },
  {
    id: "3",
    title: "Evening Dress",
    type: "Dorothy Perkins",
    discount: "15",
    price: "12",
    size: "XL",
    color: "blue",
    rating: [0, 1, 2, 3, 4],
    image: [require("../../assets/images/smallBanner.png")],
  },
];

const promoCodes = [
  {
    id: "1",
    discount: "10%",
    title: "Personal offer",
    code: "mypromocode2020",
    daysRemaining: "6 days remaining",
    bgColor: Colors.light.primary,
  },
  {
    id: "2",
    discount: "15%",
    title: "Summer Sale",
    code: "summer2020",
    daysRemaining: "23 days remaining",
    bgImage: require("../../assets/images/smallBanner.png"),
  },
  {
    id: "3",
    discount: "22%",
    title: "Personal offer",
    code: "mypromocode2020",
    daysRemaining: "6 days remaining",
    bgColor: Colors.light.black,
  },
];

const Bag = () => {
  const [items, setItems] = useState(
    rowData.map((item) => ({ ...item, qty: 1 }))
  );
  const [promo, setPromo] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const handleQtyChange = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const totalAmount = items.reduce(
    (sum, item) => sum + item.qty * parseFloat(item.price),
    0
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image[0]} style={styles.image} />
      <TouchableOpacity style={styles.more}>
        <Image
          resizeMode="contain"
          style={styles.moreicon}
          source={require("../../assets/images/more.png")}
        />
      </TouchableOpacity>
      <View style={styles.itemInfo}>
        <Text style={styles.title}>{item.title}</Text>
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
        <View style={styles.qtyContainer}>
          <TouchableOpacity
            onPress={() => handleQtyChange(item.id, -1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.qty}</Text>
          <TouchableOpacity
            onPress={() => handleQtyChange(item.id, 1)}
            style={styles.qtyBtn}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View>
        <Text style={styles.price}>
          {(item.qty * parseFloat(item.price)).toFixed(0)}$
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.searchHeader}>
        <TouchableOpacity activeOpacity={0.6}>
          <Image
            resizeMode="contain"
            style={styles.searchHeaderIcon}
            source={require("../../assets/images/search.png")}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bag</Text>
      </View>

      <View style={styles.flatListView}>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => setIsVisible(true)}
          style={styles.promoRow}
        >
          <TextInput
            style={styles.input}
            placeholder="Enter your promo code"
            placeholderTextColor={Colors.light.icon}
            value={promo}
            editable={false}
            onChangeText={setPromo}
          />
          <TouchableOpacity
            onPress={() => setIsVisible(true)}
            activeOpacity={0.6}
            style={styles.promoBtn}
          >
            <Image
              resizeMode="contain"
              style={styles.icon}
              source={require("../../assets/images/arrowForward.png")}
            />
          </TouchableOpacity>
        </TouchableOpacity>

        <View style={styles.totalRow}>
          <Text style={styles.totalText1}>Total amount:</Text>
          <Text style={styles.totalText2}>{totalAmount}$</Text>
        </View>

        <View>
          <Button
            isFilled={true}
            title="CHECK OUT"
            onPress={() => router.push("/(app)/checkout")}
          />
        </View>
      </View>
      <BottomSheetModal onClose={() => setIsVisible(false)} visible={isVisible}>
        <View style={styles.promoContainer}>
          <View style={styles.promoRow}>
            <TextInput
              style={styles.input}
              placeholder="Enter your promo code"
              placeholderTextColor={Colors.light.icon}
              value={promo}
              onChangeText={setPromo}
            />
            <TouchableOpacity
              onPress={() => setIsVisible(true)}
              style={styles.promoBtn}
            >
              <Image
                resizeMode="contain"
                style={styles.icon}
                source={require("../../assets/images/arrowForward.png")}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.titleBottomSheet}>Your Promo Codes</Text>
          <FlatList
            data={promoCodes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.promoCodesCard}>
                <View
                  style={[
                    styles.discountBox,
                    item.bgColor && { backgroundColor: item.bgColor },
                  ]}
                >
                  {item.bgImage ? (
                    <Image source={item.bgImage} style={styles.discountBgImg} />
                  ) : null}
                  <Text style={styles.discountText}>{item.discount}</Text>
                  <Text style={styles.offText}>off</Text>
                </View>
                <View style={styles.titleCodeView}>
                  <Text style={styles.offerTitle}>{item.title}</Text>
                  <Text style={styles.offerCode}>{item.code}</Text>
                </View>
                <View style={styles.rightSide}>
                  <Text style={styles.days}>{item.daysRemaining}</Text>
                  <TouchableOpacity style={styles.applyBtn}>
                    <Text style={styles.applyText}>Apply</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </View>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default Bag;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "MetropolisBold",
  },
  flatListView: {
    flex: 1,
  },
  list: {
    flex: 1,
    paddingBottom: 20,
    padding: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.white,
    // padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  image: {
    width: cardWidth,
    height: cardWidth,
    borderRadius: 10,
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontFamily: "MetropolisBold",
  },
  details: {
    color: Colors.light.icon,
    fontSize: 12,
    marginVertical: 4,
  },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    height: 30,
    width: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.white,
    marginHorizontal: 4,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  qtyText: {
    fontSize: 14,
    paddingHorizontal: 6,
    fontFamily: "MetropolisSemiBold",
  },
  price: {
    fontFamily: "MetropolisRegular",
    fontSize: 16,
    padding: 10,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 1,
    paddingTop: 10,
    paddingBottom: 130,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.light.white,
    backgroundColor: Colors.light.background,
  },
  promoContainer: {
    padding: 16,
  },
  promoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: Colors.light.white,
    marginRight: 8,
  },
  titleBottomSheet: {
    fontSize: 18,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
    paddingVertical: 20,
  },
  icon: {
    height: 20,
    width: 20,
    tintColor: Colors.light.white,
  },
  moreicon: {
    height: 20,
    width: 20,
    tintColor: Colors.light.icon,
  },
  searchHeaderIcon: {
    height: 20,
    width: 20,
    tintColor: Colors.light.black,
  },
  searchHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 10,
  },
  more: {
    position: "absolute",
    zIndex: 1,
    right: 0,
    top: 0,
    padding: 8,
  },
  promoBtn: {
    padding: 10,
    backgroundColor: Colors.light.black,
    borderRadius: 20,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  totalText1: {
    fontSize: 14,
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
  },
  totalText2: {
    fontSize: 18,
    color: Colors.light.black,
    fontFamily: "MetropolisBold",
  },
  colorSizeContainer: {
    flexDirection: "row",
    paddingVertical: 6,
    alignItems: "center",
  },
  colorTextWrapper: {
    color: Colors.light.black,
    fontSize: 12,
    fontFamily: "MetropolisBold",
  },
  colorText: {
    color: Colors.light.icon,
    fontFamily: "MetropolisRegular",
  },
  promoCodesCardContainer: {
    flex: 1,
  },
  promoCodesCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.white,
    borderRadius: 16,
    marginBottom: 12,
  },
  discountBox: {
    width: 70,
    height: 70,
    backgroundColor: Colors.light.primary,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    overflow: "hidden",
  },
  discountBgImg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 12,
    resizeMode: "cover",
  },
  discountText: {
    fontSize: 18,
    fontFamily: "MetropolisBold",
    color: Colors.light.white,
  },
  offText: {
    fontSize: 12,
    color: Colors.light.white,
  },
  titleCodeView: {
    flex: 1,
  },
  offerTitle: {
    fontFamily: "MetropolisBold",
    fontSize: 16,
  },
  offerCode: {
    color: Colors.light.icon,
    fontSize: 12,
    marginTop: 2,
  },
  rightSide: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 50,
  },
  days: {
    fontSize: 12,
    color: Colors.light.icon,
  },
  applyBtn: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 4,
  },
  applyText: {
    color: Colors.light.white,
    fontFamily: "MetropolisBold",
    fontSize: 12,
  },
});
