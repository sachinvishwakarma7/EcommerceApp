import BottomSheetModal from "@/components/BottomSheetModal";
import Button from "@/components/Button";
import Header from "@/components/Header";
import ImageCarousel from "@/components/ImageCarousel";
import ShoppingCard from "@/components/ShoppingCard";
import { Colors } from "@/constants/Colors";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SizeOptionsType = {
  id: string;
  size: string;
  selected: boolean;
};

const data = {
  id: "1",
  title: "Evening Dress",
  type: "Dorothy Perkins",
  discount: "15",
  price: "12",
  rating: [0, 1, 2, 3, 4],
  image: [
    require("../../assets/images/dress.png"),
    require("../../assets/images/dress.png"),
  ],
};

const SizeOptions = [
  { id: "1", size: "XS", selected: false },
  { id: "2", size: "S", selected: true },
  { id: "3", size: "M", selected: true },
  { id: "4", size: "L", selected: false },
  { id: "5", size: "XL", selected: false },
];

const width = Dimensions.get("window").width;

const ProductCard = () => {
  const { item } = useLocalSearchParams();
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [sizeOptions, setSizeOptions] =
    useState<SizeOptionsType[]>(SizeOptions);

  const handleSizeSelect = (selectedItem: SizeOptionsType) => {
    const updated = sizeOptions.map((item) => ({
      ...item,
      selected: item.id === selectedItem.id,
    }));
    setSizeOptions(updated);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isShareIcon={true} isRightIcon={false} title={"Short dress"} />
      <ScrollView
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View>
          <ImageCarousel images={data.image} />
        </View>
        <View style={styles.sizeWrapper}>
          <TouchableOpacity
            onPress={() => setIsVisible(true)}
            activeOpacity={0.6}
            style={styles.sizeContainer}
          >
            <Text style={styles.sizeText}>Size</Text>
            <Image
              resizeMode="contain"
              style={styles.dropdownIcon}
              source={require("../../assets/images/dropdownIcon.png")}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.6} style={styles.sizeContainer}>
            <Text style={styles.sizeText}>Black</Text>
            <Image
              resizeMode="contain"
              style={styles.dropdownIcon}
              source={require("../../assets/images/dropdownIcon.png")}
            />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.listFavoriteWrapper}
          >
            <View style={styles.listFavoriteView}>
              <Image
                source={require("../../assets/images/materialSymbolsFavorite.png")}
                style={styles.favoriteIcon}
                resizeMode="cover"
              />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.titleWrapper}>
          <TouchableOpacity
            onPress={() => router.push("/(app)/ratingAndReview")}
            activeOpacity={0.6}
          >
            <Text style={styles.titleText}>H&M</Text>
            <Text style={styles.typeText}>Short black dress</Text>
            <View style={styles.starView}>
              {[0, 1, 2, 3].map((_, index) => (
                <Image
                  key={index}
                  source={require("../../assets/images/Star.png")}
                  style={styles.star}
                  resizeMode="cover"
                />
              ))}
              <Text style={styles.starText}>{`(10)`}</Text>
            </View>
          </TouchableOpacity>
          <View>
            <Text style={styles.priceText}>$19.99</Text>
          </View>
        </View>
        <Text style={styles.detailsText}>
          Short dress in soft cotton jersey with decorative buttons down the
          front and a wide, frill-trimmed square neckline with concealed
          elastication. Elasticated seam under the bust and short puff sleeves
          with a small frill trim.
        </Text>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.shippingView}>
          <Text style={styles.shippingText}>Shipping info</Text>
          <Image
            source={require("../../assets/images/baselineKeyboardArrowRight.png")}
            style={styles.star}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.shippingView}>
          <Text style={styles.shippingText}>Support</Text>
          <Image
            source={require("../../assets/images/baselineKeyboardArrowRight.png")}
            style={styles.star}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <View style={styles.divider} />
        <ShoppingCard
          onPressCard={() => {
            const item = { id: 1, name: "Sample Product" };
            router.push({
              pathname: "/(app)/productCard",
              params: { item: JSON.stringify(item) },
            });
          }}
          rightText={"12 items"}
          cardHeaderTextStyle={styles.cardHeaderTextStyle}
          cardHeaderText={"You can also like this"}
        />
      </ScrollView>
      <View style={styles.buttonWrapper}>
        <Button
          isFilled={true}
          title="ADD TO CART"
          onPress={() => {
            Alert.alert(
              "Success",
              "Your item has been added to the cart successfully!",
              [
                {
                  text: "OK",
                  onPress: () => router.back(),
                },
              ],
              { cancelable: false }
            );
          }}
        />
      </View>
      <BottomSheetModal onClose={() => setIsVisible(false)} visible={isVisible}>
        <>
          <Text style={styles.bottomSheetTitle}>Select size</Text>
          <View style={styles.sizeOptionsContainer}>
            {sizeOptions?.map((item) => (
              <TouchableOpacity
                onPress={() => handleSizeSelect(item)}
                key={item.id}
              >
                <View
                  style={[
                    styles.sizeOptionsView,
                    {
                      backgroundColor: item.selected
                        ? Colors.light.primary
                        : Colors.light.background,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.sizeOptionsText,
                      {
                        color: item.selected
                          ? Colors.light.background
                          : Colors.light.black,
                      },
                    ]}
                  >
                    {item.size}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.divider} />
          <TouchableOpacity style={[styles.shippingView, styles.sizeInfo]}>
            <Text style={styles.shippingText}>Size info</Text>
            <Image
              source={require("../../assets/images/baselineKeyboardArrowRight.png")}
              style={styles.star}
              resizeMode="cover"
            />
          </TouchableOpacity>
          <View style={styles.addButtonWrapper}>
            <Button
              isFilled={true}
              title="ADD TO CART"
              onPress={() => setIsVisible(false)}
            />
          </View>
        </>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default ProductCard;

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
  titleWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  titleText: {
    fontSize: 24,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  sizeView: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    margin: 5,
    width: 90,
    padding: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.icon,
  },
  priceText: {
    fontSize: 24,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.lightGray,
    marginVertical: 16,
  },
  sizeInfo: {
    paddingHorizontal: 30,
    paddingBottom: 20,
  },
  shippingView: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  shippingText: {
    fontSize: 16,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
  },
  detailsText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  typeText: {
    fontSize: 11,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
  },
  starView: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    height: 14,
    width: 14,
    marginRight: 5,
    marginVertical: 6,
  },
  starText: {
    color: Colors.light.icon,
    fontSize: 12,
    fontFamily: "MetropolisRegular",
  },
  addButtonWrapper: {
    width: "100%",
    backgroundColor: Colors.light.white,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    paddingBottom: 20,
  },
  buttonWrapper: {
    width: "100%",
    backgroundColor: Colors.light.white,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    paddingBottom: 50,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  bottomSheetTitle: {
    fontSize: 18,
    color: Colors.light.black,
    alignSelf: "center",
    fontFamily: "MetropolisBold",
    marginBottom: 30,
  },
  sizeWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    paddingVertical: 20,
  },
  sizeContainer: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    margin: 5,
    backgroundColor: Colors.light.background,
    borderWidth: 1,
    borderColor: Colors.light.icon,
    justifyContent: "space-between",
    paddingHorizontal: 20,
    alignItems: "center",
    flexDirection: "row",
  },
  sizeText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
  },
  dropdownIcon: {
    height: 10,
    width: 10,
    alignSelf: "center",
    marginLeft: 10,
  },
  listFavoriteWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  listFavoriteView: {
    backgroundColor: Colors.light.white,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    borderRadius: 40,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  favoriteIcon: {
    height: 20,
    width: 20,
    tintColor: Colors.light.primary,
  },
  sizeOptionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "center",
    gap: 15,
    marginTop: 8,
    paddingHorizontal: 8,
    marginHorizontal: 20,
  },
  sizeOptionsView: {
    borderRadius: 8,
    // marginBottom: 10,
    width: width / 4,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.light.icon,
    alignItems: "center",
    backgroundColor: Colors.light.background,
  },
  sizeOptionsText: {
    fontSize: 16,
    fontFamily: "MetropolisRegular",
    color: Colors.light.background,
    textAlign: "center",
  },
  cardHeaderTextStyle: {
    fontSize: 16,
  },
});
