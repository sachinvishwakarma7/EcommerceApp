import { Colors } from "@/constants/Colors";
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
    title: "Accesories",
    image: require("../assets/images/shop4.png"),
  },
];

const Men = () => {
  return (
    <View style={styles.cardwrapper}>
      <FlatList
        data={rowData}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.6} style={styles.cardContainer}>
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
        )}
      />
    </View>
  );
};

export default memo(Men);

const styles = StyleSheet.create({
  cardwrapper: {
    flex: 1,
  },
  contentContainerStyle: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  titleText: {
    fontSize: 20,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
  },
  cardContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: Colors.light.white,
    shadowColor: Colors.light.black,
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 10,
  },
  titleContainer: {
    width: "50%",
    padding: 10,
  },
  image: {
    flex: 1,
    width: "100%",
    height: 100,
  },
  imageContainer: {
    overflow: "hidden",
    width: "50%",
  },
});
