import Button from "@/components/Button";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type BrandDataType = {
  id: string;
  title: string;
  selected: boolean;
};

const BrandData = [
  {
    id: "1",
    title: "adidas",
    selected: true,
  },
  {
    id: "2",
    title: "adidas Originals",
    selected: false,
  },
  {
    id: "3",
    title: "Blend",
    selected: false,
  },
  {
    id: "4",
    title: "Boutique Moschino",
    selected: false,
  },
  {
    id: "5",
    title: "Champion",
    selected: false,
  },
  {
    id: "6",
    title: "Diesel",
    selected: false,
  },
  {
    id: "7",
    title: "Jack & Jones",
    selected: false,
  },
  {
    id: "8",
    title: "Naf Naf",
    selected: false,
  },
  {
    id: "9",
    title: "Red Valentino",
    selected: false,
  },
  {
    id: "10",
    title: "s.Oliver",
    selected: false,
  },
];

const Brand = () => {
  const [brandList, setBrandList] = useState<BrandDataType[]>(BrandData);
  const [text, onChangeText] = useState<string>("");

  const handleToggleBrand = (id: string) => {
    const updatedList = brandList.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    );
    setBrandList(updatedList);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={false} title={"Brand"} />
      <ScrollView
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.searchIconContainer}>
          <View style={styles.searchIconView}>
            <Image
              resizeMode="contain"
              style={styles.searchIcon}
              source={require("../../assets/images/search.png")}
            />
          </View>
          <TextInput
            placeholder="Search"
            style={styles.input}
            onChangeText={onChangeText}
            value={text}
          />
        </View>
        {brandList.map((item) => (
          <TouchableOpacity
            onPress={() => handleToggleBrand(item.id)}
            activeOpacity={0.6}
            key={item.id}
            style={styles.brandContainer}
          >
            <Text
              style={[
                styles.brandText,
                {
                  color: item.selected
                    ? Colors.light.primary
                    : Colors.light.text,
                },
              ]}
            >
              {item.title}
            </Text>
            {item.selected ? (
              <View style={styles.selectedBox}>
                <Image
                  resizeMode="contain"
                  style={styles.arrowIcon}
                  source={require("../../assets/images/checkIcon.png")}
                />
              </View>
            ) : (
              <View style={styles.unSelectedBox} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.buttonWrapper}>
        <Button
          buttonContainer={styles.discardButtonContainer}
          buttonText={styles.discardButtonText}
          isFilled={false}
          title="Discard"
          onPress={() => {
            router.back();
          }}
        />
        <Button
          buttonContainer={styles.applyButtonContainer}
          buttonText={styles.applyButtonText}
          isFilled={true}
          title="Apply"
          onPress={() => {
            router.back();
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Brand;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollView: {
    flex: 1,
  },
  searchIconContainer: {
    position: "relative",
  },
  searchIconView: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 30,
    zIndex: 1,
    alignSelf: "center",
    justifyContent: "center",
  },
  searchIcon: {
    height: 16,
    width: 16,
    tintColor: Colors.light.icon,
  },
  input: {
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.white,
    paddingHorizontal: 16,
    paddingLeft: 40,
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.text,
    margin: 16,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 140,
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
  applyButtonContainer: {
    width: "48%",
    padding: 12,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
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
  brandContainer: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandText: {
    fontSize: 16,
    fontFamily: "MetropolissemiBold",
  },
  arrowIcon: {
    height: 16,
    width: 16,
    tintColor: Colors.light.white,
  },
  selectedBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: Colors.light.primary,
    marginTop: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  unSelectedBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.light.icon,
  },
});
