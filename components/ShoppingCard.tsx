import { Colors } from "@/constants/Colors";
import React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from "react-native";

const CARD_WIDTH = Dimensions.get("window").width * 0.4;

type ItemType = {
  id: string;
  title: string;
  type: string;
  discount: string;
  price: string;
  rating: number[];
  image: any;
};

type ShoppingCardProps = {
  cardHeaderText?: string;
  cardHeaderSubText?: string;
  rightText?: string;
  cardHeaderTextStyle?: StyleProp<TextStyle>;
  data?: ItemType[];
  onPressCard?: (item: ItemType) => void;
  onPressRight?: () => void;
  isNew?: boolean;
};

const rowData = [
  {
    id: "1",
    title: "Evening Dress",
    type: "Dorothy Perkins",
    discount: "15",
    price: "12",
    rating: [0, 1, 2, 3, 4],
    image: require("../assets/images/dress.png"),
  },
  {
    id: "2",
    title: "Sport Dress",
    type: "Sitlly",
    discount: "15",
    price: "12",
    rating: [0, 1, 2, 3, 4],
    image: require("../assets/images/sportDress.png"),
  },
  {
    id: "3",
    title: "Evening Dress",
    type: "Dorothy Perkins",
    discount: "15",
    price: "12",
    rating: [0, 1, 2, 3, 4],
    image: require("../assets/images/smallBanner.png"),
  },
];

const ShoppingCard: React.FC<ShoppingCardProps> = ({
  cardHeaderText,
  cardHeaderTextStyle,
  cardHeaderSubText,
  data,
  onPressCard,
  onPressRight,
  rightText = "View all",
  isNew = false,
}) => {
  return (
    <View>
      <View style={styles.cardHeader}>
        <View>
          <Text style={[styles.cardHeaderTextStyle, cardHeaderTextStyle]}>
            {cardHeaderText}
          </Text>
          {cardHeaderSubText && (
            <Text style={styles.cardHeaderSubTextStyle}>
              {cardHeaderSubText}
            </Text>
          )}
        </View>
        <TouchableOpacity onPress={onPressRight} activeOpacity={0.6}>
          <Text style={styles.viewAllText}>{rightText}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 10 }}
        data={rowData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onPressCard && onPressCard(item)}
            activeOpacity={0.6}
            key={item.id}
            style={styles.cardWrapper}
          >
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />
              {item.discount && (
                <View
                  style={isNew ? styles.discountNewView : styles.discountView}
                >
                  <Text style={styles.discountText}>
                    {isNew ? `New` : `-${item.discount}%`}
                  </Text>
                </View>
              )}
            </View>
            <View style={styles.starView}>
              {item.rating.map((_, index) => (
                <Image
                  key={index}
                  source={require("../assets/images/Star.png")}
                  style={styles.star}
                  resizeMode="cover"
                />
              ))}
              <Text style={styles.starText}>{`(10)`}</Text>
            </View>
            <View>
              <Text style={[styles.cardArtistText]} numberOfLines={1}>
                {item.type}
              </Text>
              <Text style={[styles.cardTitleText]} numberOfLines={1}>
                {item.title}
              </Text>
            </View>
            <View style={styles.priceTextView}>
              <Text style={styles.discountedText} numberOfLines={1}>
                {`$${item.price}`}{" "}
                <Text style={styles.priceText}>{`$${item.price}`}</Text>
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default ShoppingCard;

const styles = StyleSheet.create({
  cardWrapper: {
    paddingLeft: 10,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.4,
    borderRadius: 12,
    marginRight: 16,
    overflow: "hidden",
    backgroundColor: Colors.light.white,
  },
  cardTitleText: {
    width: "90%",
    color: Colors.light.black,
    fontSize: 18,
    fontFamily: "MetropolisBold",
  },
  cardArtistText: {
    color: Colors.light.black,
    fontSize: 12,
    paddingVertical: 6,
    fontFamily: "MetropolisRegular",
  },
  image: {
    flex: 1,
    width: "100%",
  },
  cardHeaderTextStyle: {
    color: Colors.light.black,
    fontSize: 34,
    fontFamily: "MetropolisBold",
  },
  cardHeaderSubTextStyle: {
    color: Colors.light.icon,
    fontSize: 14,
    fontFamily: "MetropolisRegular",
  },
  viewAllText: {
    color: Colors.light.black,
    fontSize: 14,
    paddingRight: 10,
    fontFamily: "MetropolisRegular",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingVertical: 24,
  },
  priceTextView: {
    paddingVertical: 6,
  },
  priceText: {
    color: Colors.light.primary,
    fontSize: 18,
    fontFamily: "MetropolisRegular",
    textDecorationLine: "none",
  },
  discountedText: {
    color: Colors.light.icon,
    fontSize: 18,
    fontFamily: "MetropolisRegular",
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
  },
  starView: {
    flexDirection: "row",
    alignItems: "center",
  },
  discountView: {
    position: "absolute",
    left: 0,
    top: 10,
    zIndex: 1,
    backgroundColor: Colors.light.primary,
    borderRadius: 20,
    padding: 5,
    marginLeft: 10,
  },
  discountNewView: {
    position: "absolute",
    left: 0,
    top: 10,
    zIndex: 1,
    backgroundColor: Colors.light.black,
    borderRadius: 20,
    padding: 5,
    marginLeft: 10,
  },
  discountText: {
    color: Colors.light.white,
    fontSize: 14,
    fontFamily: "MetropolisBold",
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
});
