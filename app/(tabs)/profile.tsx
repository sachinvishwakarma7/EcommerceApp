import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ProfileItem = {
  id: string;
  title: string;
  subTitle: string;
  icon: ImageSourcePropType;
};

const profileData = [
  {
    id: "1",
    title: "My orders",
    subTitle: "Already have 12 orders",
    icon: require("../../assets/images/baselineKeyboardArrowRight.png"),
  },
  {
    id: "2",
    title: "Shipping addresses",
    subTitle: "3 ddresses",
    icon: require("../../assets/images/baselineKeyboardArrowRight.png"),
  },
  {
    id: "3",
    title: "Payment methods",
    subTitle: "Visa  **34",
    icon: require("../../assets/images/baselineKeyboardArrowRight.png"),
  },
  {
    id: "4",
    title: "Promocodes",
    subTitle: "You have special promocodes",
    icon: require("../../assets/images/baselineKeyboardArrowRight.png"),
  },
  {
    id: "5",
    title: "My reviews",
    subTitle: "Reviews for 4 items",
    icon: require("../../assets/images/baselineKeyboardArrowRight.png"),
  },
  {
    id: "6",
    title: "Settings",
    subTitle: "Notifications, password",
    icon: require("../../assets/images/baselineKeyboardArrowRight.png"),
  },
];

const Profile = () => {
  const navigationHandler = (id: string) => {
    switch (id) {
      case "1":
        router.push("/(app)/myOrders");
        break;
      case "2":
        router.push("/(app)/shippingAddress");
        break;
      case "3":
        router.push("/(app)/paymentCard");
        break;
      case "4":
        null;
        break;
      case "5":
        router.push("/(app)/ratingAndReview");
        break;
      case "6":
        router.push("/(app)/settings");
        break;
      default:
        null;
        break;
    }
  };

  const profileRenderItem = ({ item }: { item: ProfileItem }) => {
    return (
      <TouchableOpacity
        onPress={() => navigationHandler(item.id)}
        style={styles.cardView}
        activeOpacity={0.6}
      >
        <View>
          <Text style={styles.titleText}>{item.title}</Text>
          <Text style={styles.subTitleText}>{item.subTitle}</Text>
        </View>
        <View>
          <Image
            resizeMode="contain"
            style={styles.iconImage}
            source={item.icon}
          />
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        component={styles.component}
        isBackIcon={false}
        isRightIcon={true}
      />
      <View style={styles.titleView}>
        <Text style={styles.title}>My profile</Text>
      </View>
      <View style={styles.profileImageWrapper}>
        <View style={styles.profileImageView}>
          <Image
            resizeMode="cover"
            style={styles.profileImage}
            source={require("../../assets/images/smallBanner.png")}
          />
        </View>
        <View style={styles.profileView}>
          <Text style={styles.name}>Matilda Brown</Text>
          <Text style={styles.email}>matildabrown@mail.com</Text>
        </View>
      </View>
      <View>
        <FlatList
          keyExtractor={(item) => item.id}
          data={profileData}
          renderItem={profileRenderItem}
        />
      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  component: {
    padding: 20,
  },
  title: {
    color: Colors.light.black,
    fontSize: 34,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 16,
  },
  profileView: {
    paddingHorizontal: 16,
  },
  titleView: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  name: {
    fontSize: 18,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
  },
  email: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.icon,
  },
  profileImageWrapper: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  profileImageView: {
    height: 50,
    width: 50,
    borderRadius: 25,
    overflow: "hidden",
  },
  profileImage: {
    height: 50,
    width: 50,
  },
  cardView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  titleText: {
    fontSize: 16,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
    paddingBottom: 4,
  },
  subTitleText: {
    fontSize: 11,
    fontFamily: "MetropolisRegular",
    color: Colors.light.icon,
    paddingBottom: 4,
  },
  iconImage: {
    height: 24,
    width: 24,
  },
});
