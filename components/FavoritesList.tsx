import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const cardMargin = 12;
const cardWidth = (screenWidth - cardMargin * 3) / 2;

type RowDataType = {
  id: string;
  title: string;
  type: string;
  discount: string;
  price: string;
  size: string;
  color: string;
  rating: number[];
  image: ImageSourcePropType[];
};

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
    image: [require("../assets/images/dress.png")],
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
    image: [require("../assets/images/sportDress.png")],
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
    image: [require("../assets/images/smallBanner.png")],
  },
];

const FavoritesList = ({
  isGrid,
  setIsGrid,
}: {
  isGrid: boolean;
  setIsGrid: () => void;
}) => {
  const renderItem = ({ item }: { item: RowDataType }) => (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/(app)/productCard",
          params: { item: item },
        })
      }
      activeOpacity={0.8}
      style={[
        styles.card,
        !isGrid && styles.fullWidthCard,
        !isGrid && styles.rowCardLayout,
      ]}
    >
      <TouchableOpacity activeOpacity={0.6} style={styles.crossIconView}>
        <Image
          source={require("../assets/images/crossIcon.png")}
          style={styles.crossIcon}
          resizeMode="cover"
        />
      </TouchableOpacity>
      <Image
        source={item.image[0]}
        style={[styles.image, !isGrid && styles.rowImage]}
        resizeMode="cover"
      />
      <View style={[styles.info, !isGrid && styles.rowInfo]}>
        {isGrid ? (
          <>
            <TouchableOpacity activeOpacity={0.6} style={styles.favoriteView}>
              <Image
                source={require("../assets/images/solarBagBold.png")}
                style={styles.favoriteIcon}
                resizeMode="cover"
              />
            </TouchableOpacity>
            <View style={styles.starView}>
              {item.rating.map((_, index) => (
                <Image
                  key={index}
                  source={require("../assets/images/Star.png")}
                  style={styles.star}
                  resizeMode="cover"
                />
              ))}
              <Text style={styles.starText}>(10)</Text>
            </View>
            <Text style={styles.type}>{item.type}</Text>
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
            <Text style={styles.price}>{item.price}$</Text>
          </>
        ) : (
          <>
            <TouchableOpacity
              activeOpacity={0.6}
              style={styles.listFavoriteView}
            >
              <Image
                source={require("../assets/images/solarBagBold.png")}
                style={styles.favoriteIcon}
                resizeMode="cover"
              />
            </TouchableOpacity>
            <Text style={styles.type}>{item.type}</Text>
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
            <View style={styles.priceStarView}>
              <Text style={styles.price}>{item.price}$</Text>
              <View style={styles.starView}>
                {item?.rating?.map((_, index) => (
                  <Image
                    key={index}
                    source={require("../assets/images/Star.png")}
                    style={styles.star}
                    resizeMode="cover"
                  />
                ))}
                <Text style={styles.starText}>(10)</Text>
              </View>
            </View>
          </>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={rowData}
        keyExtractor={(_, index) => index.toString()}
        key={isGrid ? "g" : "l"}
        numColumns={isGrid ? 2 : 1}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={isGrid && styles.row}
      />
    </View>
  );
};

export default FavoritesList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: cardMargin,
  },
  listContent: {
    paddingBottom: 120,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    width: cardWidth,
    marginBottom: cardMargin + 10,
    borderRadius: 10,
    overflow: "visible",
    backgroundColor: Colors.light.white,
  },
  fullWidthCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
  rowImage: {
    width: 120,
    height: 120,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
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
  type: {
    color: Colors.light.icon,
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
  },
  starView: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  favoriteView: {
    position: "absolute",
    bottom: "100%",
    right: 10,
    zIndex: 1,
    backgroundColor: Colors.light.primary,
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    borderRadius: 20,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  crossIconView: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    padding: 8,
  },
  listCrossIconView: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
    padding: 8,
  },
  listFavoriteView: {
    position: "absolute",
    bottom: -16,
    right: 10,
    zIndex: 1,
    backgroundColor: Colors.light.primary,
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    borderRadius: 20,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  star: {
    height: 10,
    width: 10,
    marginRight: 4,
  },
  starText: {
    color: Colors.light.icon,
    fontSize: 12,
    fontFamily: "MetropolisRegular",
    marginLeft: 4,
  },
  crossIcon: {
    height: 12,
    width: 12,
    tintColor: Colors.light.icon,
  },
  favoriteIcon: {
    height: 20,
    width: 20,
    tintColor: Colors.light.white,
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
  priceStarView: {
    flexDirection: "row",
    paddingVertical: 6,
    alignItems: "center",
    marginRight: 60,
    justifyContent: "space-between",
  },
});
