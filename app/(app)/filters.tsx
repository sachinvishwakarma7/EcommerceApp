import Button from "@/components/Button";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ColorOptions = [
  { id: "1", name: "Black", code: "#000000", selected: true },
  { id: "2", name: "Blue", code: "#0000FF", selected: false },
  { id: "3", name: "Green", code: "#008000", selected: false },
  { id: "4", name: "Red", code: "#FF0000", selected: false },
  { id: "5", name: "White", code: "#FFFFFF", selected: false },
  { id: "6", name: "Yellow", code: "#FFFF00", selected: false },
];

const SizeOptions = [
  { id: "1", size: "XS", selected: false },
  { id: "2", size: "S", selected: true },
  { id: "3", size: "M", selected: true },
  { id: "4", size: "L", selected: false },
  { id: "5", size: "XL", selected: false },
];

const CategoryOptions = [
  { id: "1", category: "All", selected: true },
  { id: "2", category: "Women", selected: false },
  { id: "3", category: "Men", selected: true },
  { id: "4", category: "Boys", selected: false },
  { id: "5", category: "Girls", selected: false },
];

const Filters = () => {
  const [range, setRange] = useState([0, 100]);
  const [sizeOptions, setSizeOptions] = useState(SizeOptions);
  const [categoryOptions, setCategoryOptions] = useState(CategoryOptions);

  const handleSelectSize = (id: string) => {
    const updatedList = sizeOptions.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    );
    setSizeOptions(updatedList);
  };

  const handleSelectCategory = (id: string) => {
    const updatedList = categoryOptions.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    );
    setCategoryOptions(updatedList);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={false} title={"Filters"} />
      <ScrollView
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.optionView}>
          <View style={styles.rangeContainer}>
            <Text style={styles.labelText}>Price range</Text>
            <View style={styles.rangeSlider}>
              <Text>{`$${range[0]}`}</Text>
              <Text>{`$${range[1]}`}</Text>
            </View>
            <View style={styles.slider}>
              <MultiSlider
                values={[range[0], range[1]]}
                sliderLength={300}
                onValuesChange={(values) => setRange(values)}
                min={0}
                max={100}
                step={1}
                selectedStyle={styles.selectedStyle}
                unselectedStyle={styles.unselectedStyle}
                markerStyle={styles.selectedStyle}
                containerStyle={{ alignSelf: "center" }}
              />
            </View>
          </View>
          <View style={styles.rangeContainer}>
            <Text style={styles.labelText}>Colors</Text>
            <View style={styles.colorContainer}>
              {ColorOptions.map((item) => (
                <TouchableOpacity key={item.id}>
                  <View
                    style={[styles.colorView, { backgroundColor: item.code }]}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.rangeContainer}>
            <Text style={styles.labelText}>Sizes</Text>
            <View style={styles.sizeContainer}>
              {sizeOptions.map((item) => (
                <TouchableOpacity
                  onPress={() => handleSelectSize(item.id)}
                  key={item.id}
                >
                  <View
                    style={[
                      styles.sizeView,
                      {
                        backgroundColor: item.selected
                          ? Colors.light.primary
                          : Colors.light.background,
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeText,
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
          </View>
          <View style={styles.rangeContainer}>
            <Text style={styles.labelText}>Category</Text>
            <View style={styles.sizeContainer}>
              {categoryOptions.map((item) => (
                <TouchableOpacity
                  onPress={() => handleSelectCategory(item.id)}
                  key={item.id}
                >
                  <View
                    style={[
                      styles.categoryView,
                      {
                        backgroundColor: item.selected
                          ? Colors.light.primary
                          : Colors.light.background,
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        {
                          color: item.selected
                            ? Colors.light.background
                            : Colors.light.black,
                        },
                      ]}
                    >
                      {item.category}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.rangeContainer}>
            <TouchableOpacity
              style={styles.brandContainer}
              onPress={() => router.push("/(app)/brand")}
            >
              <Image
                resizeMode="contain"
                style={styles.arrowIcon}
                source={require("../../assets/images/baselineKeyboardArrowRight.png")}
              />
              <Text style={styles.brandlabel}>Brand</Text>
              <Text style={styles.brandText}>
                adidas Originals, Jack & Jones, s.Oliver
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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

export default Filters;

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
  rangeSlider: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    alignItems: "center",
  },
  optionView: {
    width: "100%",
    padding: 16,
  },
  slider: {
    width: "100%",
  },
  selectedStyle: {
    backgroundColor: Colors.light.primary,
  },
  unselectedStyle: {
    backgroundColor: Colors.light.icon,
  },
  labelText: {
    fontSize: 16,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
    paddingBottom: 20,
  },
  arrowIcon: {
    width: 20,
    height: 20,
    position: "absolute",
    right: 10,
    top: 0,
    bottom: 0,
    alignSelf: "center",
    zIndex: 1,
    tintColor: Colors.light.icon,
  },
  colorContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: 8,
  },
  colorView: {
    width: 30,
    height: 30,
    borderRadius: 25,
    margin: 5,
    marginBottom: 20,
  },
  sizeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  sizeView: {
    width: 40,
    height: 40,
    borderRadius: 8,
    margin: 5,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.icon,
  },
  categoryView: {
    borderRadius: 8,
    margin: 5,
    width: 90,
    padding: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.icon,
  },
  sizeText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
  },
  brandContainer: {
    width: "100%",
    height: 50,
    borderRadius: 8,
    marginTop: 16,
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
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
  },
  applyButtonText: {
    fontSize: 14,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.background,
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
  rangeContainer: {
    marginBottom: 4,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.lightGray,
  },
  brandlabel: {
    fontSize: 16,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  brandText: {
    fontSize: 11,
    fontFamily: "MetropolisRegular",
    color: Colors.light.icon,
  },
});
