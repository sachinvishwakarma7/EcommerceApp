import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { memo } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const rowData = [
  {
    id: "1",
    title: "New",
    image: require("../assets/images/shop1.png"),
  },
  {
    id: "2",
    title: "Clothes",
    image: require("../assets/images/shop2.png"),
  },
  {
    id: "3",
    title: "Shoes",
    image: require("../assets/images/shop3.png"),
  },
  {
    id: "4",
    title: "Accessories",
    image: require("../assets/images/shop4.png"),
  },
];

const ListHeader = () => (
  <View style={styles.promoCard}>
    <Text style={styles.promoTitle}>SUMMER SALES</Text>
    <Text style={styles.promoSubtitle}>Up to 50% off</Text>
  </View>
);

const Women = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={rowData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        ListHeaderComponent={ListHeader}
        renderItem={({ item }) => (
          <View style={styles.shadowWrapper}>
            <TouchableOpacity
              onPress={() => router.push("/(app)/category")}
              activeOpacity={0.6}
              style={styles.cardContainer}
            >
              <View style={styles.titleContainer}>
                <Text style={styles.titleText}>{item.title}</Text>
              </View>
              <View style={styles.imageContainer}>
                <Image
                  source={item.image}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default memo(Women);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 150,
  },
  shadowWrapper: {
    marginBottom: 16,
    marginHorizontal: 12,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    borderRadius: 8,
    backgroundColor: "transparent",
  },
  cardContainer: {
    flexDirection: "row",
    backgroundColor: Colors.light.white,
    borderRadius: 8,
    overflow: "hidden",
  },
  titleContainer: {
    width: "50%",
    padding: 12,
    justifyContent: "center",
  },
  titleText: {
    fontSize: 18,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
  },
  imageContainer: {
    width: "50%",
    height: 100,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  promoCard: {
    marginHorizontal: 12,
    marginBottom: 20,
    paddingVertical: 24,
    borderRadius: 8,
    backgroundColor: Colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  promoTitle: {
    fontSize: 22,
    fontFamily: "MetropolisBold",
    color: Colors.light.white,
  },
  promoSubtitle: {
    fontSize: 16,
    fontFamily: "MetropolisRegular",
    color: Colors.light.white,
    marginTop: 4,
  },
});
